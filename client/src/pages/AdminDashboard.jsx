import React, { useContext, useRef, useState } from 'react';
import Gallery from './Gallery.jsx';

import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loader from '../components/Loader.jsx';

import AppContext from '../contexts/AppContext.js';
import { axiosInstance } from '../lib/axios.js';
import { GridPattern } from '../components/ui/GridPattern.jsx';
import { cn } from '../lib/utils.js';
import { IconLogout, IconUpload, IconX } from '@tabler/icons-react';

const createEmptyField = () => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  url: '',
  status: 'idle',
  error: '',
});

const AdminDashboard = () => {
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);
  const { setImages } = useContext(AppContext);
  const [fields, setFields] = useState([createEmptyField()]);
  const inputRefs = useRef({});
  const bottomAnchorRef = useRef(null);

  const handleLogout = async () => {
    localStorage.removeItem('admin');
    localStorage.removeItem('token');
    navigate('/secure-admin/login-access');
  };

  const duplicateCounts = fields.reduce((counts, field) => {
    const value = field.url.trim();
    if (!value) return counts;
    counts[value] = (counts[value] || 0) + 1;
    return counts;
  }, {});

  const readyCount = fields.filter((field) => field.url.trim()).length;

  const removeField = (id) => {
    setFields((prev) => {
      if (prev.length === 1) return [createEmptyField()];
      return prev.filter((field) => field.id !== id);
    });
  };

  const updateField = (id, nextValue) => {
    setFields((prev) => {
      const updated = prev.map((field) => {
        if (field.id !== id) return field;

        return {
          ...field,
          url: nextValue,
          status: nextValue.trim() ? 'loading' : 'idle',
          error: '',
        };
      });

      const currentField = updated.find((field) => field.id === id);
      const isLastField = updated[updated.length - 1]?.id === id;
      const alreadyHasTrailingBlank = updated.length > 1 && !updated[updated.length - 1]?.url.trim();

      if (isLastField && currentField?.url.trim() && !alreadyHasTrailingBlank) {
        const nextField = createEmptyField();

        window.requestAnimationFrame(() => {
          bottomAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'end' });
          inputRefs.current[nextField.id]?.focus();
        });

        return [...updated, nextField];
      }

      return updated;
    });
  };

  const markFieldPreviewStatus = (id, status, error = '') => {
    setFields((prev) => prev.map((field) => {
      if (field.id !== id) return field;

      return {
        ...field,
        status,
        error,
      };
    }));
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();

    const urls = fields.map((field) => field.url.trim()).filter(Boolean);

    if (!urls.length) {
      return toast.error('No image(s) provided');
    }

    const duplicateUrl = Object.entries(duplicateCounts).find(([, count]) => count > 1);
    if (duplicateUrl) {
      return toast.error(`Duplicate URL not allowed: ${duplicateUrl[0]}`);
    }

    const invalidField = fields.find((field) => field.url.trim() && field.status === 'error');
    if (invalidField) {
      return toast.error('Please fix invalid image URL previews before uploading');
    }

    setLoading(true);
    try {
      const token = localStorage.getItem('token');

      if (!token) {
        toast.error('Session expired! Please login again.');
        return navigate('/secure-admin/login-access');
      }

      const { data } = await axiosInstance.post('/api/images/add-image', { img_urls: urls }, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (data.success) {
        const inserted = data.inserted || data.image ? (data.inserted || [data.image]) : [];

        if (inserted.length) {
          toast.success(`${inserted.length} image(s) uploaded`);
          setImages((prev) => [...inserted, ...prev]);
        }

        if (data.skipped && data.skipped.length) {
          toast.info(`${data.skipped.length} URL(s) skipped (already exist)`);
        }

        setFields([createEmptyField()]);
      } else {
        toast.error(data.message || 'Upload failed');
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className='pt-24 relative'>
      <GridPattern
        width={30}
        height={30}
        x={0}
        y={0}
        strokeDasharray='4 2'
        className={cn('[mask-image:radial-gradient(1700px_circle_at_center,white,red)]')}
      />

      <section className='min-h-[63vh] px-4 sm:px-10 pt-14 pb-10 text-zinc-300 flex flex-col items-center'>
        <div className='z-10 w-full max-w-3xl flex items-center justify-between gap-4 mb-6'>
          <div>
            <h2 className='text-2xl font-bold text-white'>Admin Dashboard</h2>
            <p className='text-sm text-zinc-400'>Add new photos by pasting their image URLs.</p>
          </div>
          <button
            type='button'
            className='shrink-0 inline-flex items-center gap-2 bg-zinc-800 border border-zinc-600 text-white cursor-pointer px-4 py-2 rounded-lg hover:bg-zinc-700 transition duration-200'
            onClick={handleLogout}
          >
            <IconLogout className='w-4 h-4' />
            Logout
          </button>
        </div>

        <form
          onSubmit={handleFormSubmit}
          className='flex z-10 flex-col gap-5 border border-zinc-700 p-4 sm:p-6 rounded-2xl w-full max-w-3xl bg-zinc-900/80 backdrop-blur-sm shadow-lg mb-[-5em]'
        >
          <div className='flex items-center justify-between gap-3'>
            <label className='text-zinc-200 text-lg font-semibold'>Image URLs</label>
            <span className='text-xs text-zinc-400'>
              {readyCount} ready{fields.length > 1 ? ` · ${fields.length} fields` : ''}
            </span>
          </div>

          <div className='w-full flex flex-col gap-3'>
            {fields.map((field, index) => {
              const isDuplicate = field.url.trim() && duplicateCounts[field.url.trim()] > 1;

              return (
                <div
                  key={field.id}
                  className='grid grid-cols-[1fr_auto] sm:grid-cols-[1fr_120px_auto] items-start gap-3 rounded-xl border border-zinc-700 bg-zinc-950/50 p-3'
                >
                  <div className='flex flex-col gap-2 min-w-0'>
                    <input
                      type='url'
                      value={field.url}
                      onChange={(e) => updateField(field.id, e.target.value)}
                      ref={(el) => {
                        inputRefs.current[field.id] = el;
                      }}
                      aria-label={`Image URL ${index + 1}`}
                      placeholder='Paste image URL here...'
                      className={`p-2.5 rounded-lg w-full bg-zinc-800 text-white placeholder:text-zinc-500 focus:outline-none focus:ring-2 transition duration-200 ${isDuplicate || field.status === 'error' ? 'ring-1 ring-red-400 focus:ring-red-400' : 'focus:ring-cyan-500/70'}`}
                    />

                    {isDuplicate && <p className='text-sm text-red-300'>Duplicate URL is not allowed.</p>}

                    {field.error && !isDuplicate && <p className='text-sm text-red-300'>{field.error}</p>}
                  </div>

                  <button
                    type='button'
                    onClick={() => removeField(field.id)}
                    className='sm:order-last h-10 w-10 flex items-center justify-center rounded-lg bg-zinc-800 text-zinc-300 hover:bg-red-500/80 hover:text-white transition-colors cursor-pointer'
                    aria-label='Remove URL field'
                    title='Remove'
                  >
                    <IconX className='w-4 h-4' />
                  </button>

                  <div className='col-span-2 sm:col-span-1 flex items-center justify-center rounded-lg border border-zinc-800 bg-zinc-950/70 p-2 min-h-[96px]'>
                    {field.url.trim() ? (
                      <img
                        src={field.url.trim()}
                        alt='Preview'
                        className='max-h-40 sm:max-h-20 max-w-full object-contain'
                        onLoad={() => markFieldPreviewStatus(field.id, 'loaded')}
                        onError={() => markFieldPreviewStatus(field.id, 'error', 'Could not load image preview')}
                      />
                    ) : (
                      <span className='text-xs text-zinc-500'>Preview</span>
                    )}
                  </div>
                </div>
              );
            })}
            <div ref={bottomAnchorRef} />
          </div>

          <p className='text-sm text-zinc-400'>
            A new field appears automatically while typing in the last one. Keep every URL unique.
          </p>

          <button
            disabled={loading || readyCount === 0}
            className='self-center inline-flex items-center justify-center gap-2 min-w-40 bg-cyan-600 cursor-pointer text-white font-semibold px-6 py-2.5 rounded-lg hover:bg-cyan-500 transition duration-200 disabled:bg-zinc-700 disabled:text-zinc-400 disabled:cursor-not-allowed'
          >
            {loading ? <Loader className='w-4' /> : <><IconUpload className='w-4 h-4' />{`Upload${readyCount ? ` ${readyCount} image${readyCount === 1 ? '' : 's'}` : ''}`}</>}
          </button>
        </form>

        <Gallery />
      </section>
    </main>
  );
};

export default AdminDashboard;
