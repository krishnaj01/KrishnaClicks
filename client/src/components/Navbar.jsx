import React, { useState, useEffect, useRef } from 'react'
import "./Navbar.css"

import { NavLink, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'motion/react';
import { GiHamburgerMenu } from "react-icons/gi";
import { IoClose } from "react-icons/io5";

import { assets } from '../assets/assets'

const mobileLinks = [
    { to: '/', label: 'Home' },
    { to: '/gallery', label: 'Gallery' },
    { to: '/about-me', label: 'About Me' },
];

const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);
    const menuRef = useRef(null);
    const location = useLocation();

    // Close the mobile menu whenever the route changes (i.e. after tapping a link).
    useEffect(() => {
        setShowMenu(false);
    }, [location.pathname]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target)) {
                setShowMenu(false);
            }
        };
        const handleEscape = (event) => {
            if (event.key === 'Escape') setShowMenu(false);
        };
        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
        };
    }, []);

    return (
        <nav className='flex items-center justify-evenly h-28 mb-5'>
            <div className='hidden sm:block hover:scale-105 transition-all font-semibold duration-200 text-white text-xl'>
                <NavLink to='/gallery' className={(e) => { return e.isActive ? "nav-link active" : "nav-link" }}>
                    Gallery
                </NavLink>
            </div>

            <NavLink to='/' aria-label='KrishnaClicks home' className='hover:scale-105 transition-all duration-200'>
                <img src={assets.logo} alt="KrishnaClicks" className='w-64 sm:w-80 lg:w-90 invert' />
            </NavLink>

            <div className='hidden sm:block hover:scale-105 transition-all font-semibold duration-200 text-white text-xl'>
                <NavLink to='/about-me' className={(e) => { return e.isActive ? "nav-link active" : "nav-link" }}>
                    About Me
                </NavLink>
            </div>

            <div ref={menuRef} className='sm:hidden relative flex items-center'>
                <button
                    type='button'
                    onClick={() => setShowMenu((open) => !open)}
                    aria-label={showMenu ? 'Close menu' : 'Open menu'}
                    aria-expanded={showMenu}
                    className='p-1 text-white text-3xl cursor-pointer'
                >
                    {showMenu ? <IoClose /> : <GiHamburgerMenu />}
                </button>
                <AnimatePresence>
                    {showMenu && (
                        <motion.div
                            initial={{ opacity: 0, y: -8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -8, scale: 0.97 }}
                            transition={{ duration: 0.15 }}
                            className='absolute top-12 right-0 z-10 w-44 origin-top-right rounded-xl border border-white/15 bg-zinc-900/90 backdrop-blur-md p-1.5 shadow-xl'
                        >
                            {mobileLinks.map(({ to, label }) => (
                                <NavLink
                                    key={to}
                                    to={to}
                                    end
                                    className={({ isActive }) =>
                                        `block rounded-lg px-3 py-2 font-medium transition-colors ${isActive ? 'bg-white/15 text-white' : 'text-zinc-300 hover:bg-white/10 hover:text-white'}`
                                    }
                                >
                                    {label}
                                </NavLink>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    )
}

export default Navbar
