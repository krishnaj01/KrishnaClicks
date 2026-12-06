import React, { useEffect, useState } from 'react';
import { motion } from 'motion/react'
import { Link } from 'react-router-dom';

import InteractiveHoverButton from './ui/HoverButton.jsx';
import { TypingAnimation } from './ui/TypingAnimation.jsx';
import Carousel from './ui/Carousel.jsx';
import Loader from '../components/Loader.jsx';

import { homeBackgroundImage } from '../assets/assets.js';
import { axiosInstance } from '../lib/axios.js';

const RecentCaptures = () => {
    const [latestImages, setLatestImages] = useState([]);
    const [loading, setLoading] = useState(true);

    const fetchLatestImages = async () => {
        setLoading(true);
        try {
            const { data } = await axiosInstance.get('/api/images/home-page-images');
            if (data.success) {
                setLatestImages(data.images);
            } else {
                console.error('Failed to fetch latest images:', data.message);
            }
        } catch (error) {
            console.error('Error fetching latest images:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchLatestImages();
    }, []);

    return (
        <section
            id='recent-captures'
            className='relative w-full min-h-screen flex flex-col justify-center pt-24 pb-64 bg-cover bg-center bg-no-repeat scroll-mt-0'
            style={{ backgroundImage: `url(${homeBackgroundImage})` }}
        >
            <motion.div
                initial={{ opacity: 0.2, y: 100 }}
                transition={{ duration: 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='flex flex-col items-center justify-center'
            >
                <TypingAnimation className='font-bold text-2xl md:text-4xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400'>
                    Explore My Recent Captures
                </TypingAnimation>
                <p className='text-neutral-400 text-sm md:text-base text-center mt-2 mb-10 px-6'>
                    The latest frames, fresh off the camera. Use the arrows or tap a photo to browse.
                </p>

                {loading ? (
                    <div className='h-[50vmin] flex items-center justify-center'>
                        <Loader />
                    </div>
                ) : latestImages.length > 0 ? (
                    <div className="relative overflow-hidden w-full h-full pb-15">
                        <Carousel slides={latestImages} />
                    </div>
                ) : (
                    <p className='text-neutral-400 font-medium text-lg text-center py-16'>
                        No new captures yet. Come back later!
                    </p>
                )}

                <Link to="/gallery" className='mt-5'>
                    <InteractiveHoverButton>
                        View Full Gallery
                    </InteractiveHoverButton>
                </Link>
            </motion.div>
        </section>
    )
}

export default RecentCaptures;
