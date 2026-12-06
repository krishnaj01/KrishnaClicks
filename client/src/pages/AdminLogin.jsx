import React, { useState } from 'react'

import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

import { GridPattern } from '../components/ui/GridPattern';
import Loader from '../components/Loader';

import { IoEyeOutline, IoEyeOffOutline } from "react-icons/io5";
import { FiLock, FiUser } from 'react-icons/fi'

import { axiosInstance } from '../lib/axios.js';
import { cn } from '../lib/utils.js';

const AdminLogin = () => {

  const [password, setPassword] = useState('');
  const [username, setUsername] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const { data } = await axiosInstance.post(`/api/admin-login`, { username, password });
      if (data.success) {
        setPassword('');
        setUsername('');
        localStorage.setItem('admin', data.admin);
        localStorage.setItem('token', data.jwt);
        toast.success(data.message);
        navigate('/secure-admin/dashboard');
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const togglePasswordVisibility = () => {
    setShowPassword(showPassword => !showPassword);
  };

  return (
    <section className='flex flex-col items-center justify-center min-h-[63vh] text-gray-200 gap-6 pt-44 pb-56 px-4'>
      <GridPattern
        width={30}
        height={30}
        x={0}
        y={0}
        strokeDasharray={"4 2"}
        className={cn(
          "[mask-image:radial-gradient(1700px_circle_at_center,white,red)]",
        )}
      />
      <div className='z-10 w-full max-w-sm rounded-2xl border border-zinc-700 bg-zinc-900/80 backdrop-blur-sm p-6 sm:p-8 shadow-xl'>
        <h1 className='text-2xl font-semibold text-white text-center'>Admin Login</h1>
        <p className='text-sm text-zinc-400 text-center mt-1 mb-6'>Sign in to manage the gallery.</p>

        <form className='flex flex-col gap-4' onSubmit={handleLogin}>
          <label htmlFor='name' className='sr-only'>Username</label>
          <div className='border border-zinc-600 bg-zinc-800 px-4 py-2.5 flex items-center gap-2 rounded-full focus-within:ring-2 focus-within:ring-cyan-500/60 transition duration-150'>
            <FiUser className='text-zinc-400' />
            <input onChange={e => setUsername(e.target.value)} type="text" placeholder='Username' id='name' autoComplete='username' value={username} required className='outline-none bg-transparent text-sm flex-1 min-w-0 placeholder:text-zinc-500' />
          </div>

          <label htmlFor='password' className='sr-only'>Password</label>
          <div className='border border-zinc-600 bg-zinc-800 px-4 py-2.5 flex items-center gap-2 rounded-full focus-within:ring-2 focus-within:ring-cyan-500/60 transition duration-150'>
            <FiLock className='text-zinc-400' />
            <input onChange={e => setPassword(e.target.value)} type={`${!showPassword ? 'password' : 'text'}`} placeholder='Password' id='password' autoComplete='current-password' value={password} required className='flex-1 min-w-0 bg-transparent outline-none text-sm placeholder:text-zinc-500' />
            <button type='button' onClick={togglePasswordVisibility} aria-label={showPassword ? 'Hide password' : 'Show password'} className='cursor-pointer text-zinc-400 hover:text-white'>
              {!showPassword ? <IoEyeOffOutline /> : <IoEyeOutline />}
            </button>
          </div>

          <button disabled={loading} className='flex items-center justify-center bg-cyan-600 w-full text-white font-semibold py-2.5 mt-2 rounded-full cursor-pointer hover:bg-cyan-500 transition-colors duration-200 disabled:bg-zinc-600 disabled:cursor-not-allowed'>
            {!loading ? 'Login' : <Loader className='w-3' />}
          </button>
        </form>
      </div>
      <p className='z-10 text-zinc-500 text-sm text-center px-6'>
        If you're not the site admin, please avoid sending unnecessary requests. Thank you!
      </p>
    </section>
  )
}

export default AdminLogin