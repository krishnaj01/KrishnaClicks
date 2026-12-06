import React, { useContext, useState } from 'react'
import './Image.css';

import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import Loader from '../components/Loader';
import Lens from './ui/Lens';

import AppContext from '../contexts/AppContext.js';
import { formatDate } from '../utils/index.js';
import { axiosInstance } from '../lib/axios';

const Image = ({ image }) => {

    const [loading, setLoading] = useState(false);
    const [loaded, setLoaded] = useState(false);
    const location = useLocation();
    const { images, setImages } = useContext(AppContext);

    const navigate = useNavigate();

    const handleContextMenu = (e) => {
        e.preventDefault();
    };

    const handleDeleteImage = async (id) => {
        setLoading(true);
        try {
            const token = localStorage.getItem('token');

            if (!token) {
                toast.error('Session expired! Please login again.');
                return navigate('/secure-admin/login-access');
            }

            const { data } = await axiosInstance.post(`/api/images/delete-image/${id}`, {}, {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            });

            if (data.success) {
                toast.success('Image deleted successfully!');
                setImages(images.filter((img) => img.id !== id));
            } else {
                toast.error(data.message);
            }
        } catch (error) {
            toast.error(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div
            onContextMenu={handleContextMenu}
            className='relative w-full group rounded-xl overflow-hidden ring-1 ring-white/15 hover:ring-white/40 bg-zinc-900 transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(255,255,255,0.08)]'
        >
            <Lens
                zoomFactor={1.7}
                lensSize={150}
            >
                <img
                    src={image.img_url}
                    alt={`Photograph by Krishna Jhanwar, ${formatDate(image.date)}`}
                    loading="lazy"
                    draggable="false"
                    onLoad={() => setLoaded(true)}
                    className={`block w-full h-auto transition-[opacity,transform] duration-500 group-hover:scale-105 ${loaded ? 'opacity-100' : 'opacity-0 min-h-60'}`}
                />

                {localStorage.getItem('admin') === import.meta.env.VITE_ADMIN && location.pathname === '/secure-admin/dashboard' &&
                    <button
                        onClick={() => handleDeleteImage(image.id)}
                        className="cursor-pointer absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs md:text-sm hover:bg-red-500 transition"
                    >
                        {loading ? <Loader className='w-3' /> : 'Delete'}
                    </button>
                }

                <div className="absolute bottom-0 right-0 left-0 flex items-center justify-between gap-2 text-[0.7rem] md:text-xs text-neutral-100 bg-gradient-to-t from-black/80 via-black/50 to-transparent px-3 pt-6 pb-2">
                    <span>{formatDate(image.date)}</span>
                    <span className="opacity-90">&copy; {new Date().getFullYear()} Krishna Jhanwar</span>
                </div>
            </Lens>
        </div>
    )
}

export default Image
