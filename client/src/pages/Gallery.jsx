import React, { useContext, useEffect, useState } from 'react'
import { motion } from 'motion/react';

import Box from '@mui/material/Box';
import { IconArrowUp } from "@tabler/icons-react";

import { TextAnimate } from '../components/ui/TextAnimate.jsx';
import { GridPattern } from '../components/ui/GridPattern.jsx';
import GridSkeleton from '../components/GridSkeleton.jsx';
import AuroraText from '../components/ui/AuroraText.jsx';
import Image from '../components/Image.jsx';
import Masonry from '../components/Masonry.jsx';

import AppContext from '../contexts/AppContext.js';
import { axiosInstance } from '../lib/axios.js';
import { assets } from '../assets/assets.js';
import { cn } from '../lib/utils.js';
import { useLocation } from 'react-router-dom';

const Gallery = () => {

    const { images, setImages } = useContext(AppContext);

    const [loading, setLoading] = useState(true);

    const [showButton, setShowButton] = useState(false);

    const location = useLocation();

    const scrollToTop = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    useEffect(() => {
        const fetchImages = async () => {
            setLoading(true);
            try {
                const { data } = await axiosInstance.get('/api/images/all-images');
                if (data.success) {
                    setImages(data.images);
                }
            } catch (error) {
                console.error(error);
            } finally {
                setLoading(false);
            }
        }
        fetchImages();

        // Show button when scrolled down
        const handleScroll = () => {
            setShowButton(window.scrollY > 300);
        }
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);

    }, []);

    return (
        <main className='flex items-center relative justify-center pt-24 pb-40'>
            {location.pathname === '/gallery' &&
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
            }
            <motion.section
                initial={{ opacity: 0.2, y: 100 }}
                transition={{ duration: 1 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className='mt-10 mb-20 mx-10 max-w-[90vw] z-10'
            >
                <h1
                    className="font-bold mb-3 text-4xl md:text-5xl text-center bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-400">
                    <AuroraText>Frames</AuroraText> in Focus
                </h1>
                <p className='text-center text-neutral-400 text-sm md:text-base mb-10'>
                    {loading
                        ? 'Loading photographs…'
                        : images.length > 0
                            ? `${images.length} photograph${images.length === 1 ? '' : 's'} · newest first`
                            : '\u00a0'}
                </p>
                {loading ? (
                    <GridSkeleton />
                ) : images.length > 0 ?
                    <Box>
                        <Masonry
                            items={images}
                            gap={10}
                            renderItem={(item) => <Image key={item.id} image={item} />}
                        />
                    </Box>
                    :
                    <div className='flex flex-col items-center justify-center mt-[15vh]'>
                        <img src={assets.no_images} alt="" className='w-[30em]' />
                        <TextAnimate animation="slideLeft" by="character" className={"text-[#ffffffa3] font-semibold text-lg text-center mt-5 hidden md:block"}>
                            No images available. Come back later!
                        </TextAnimate>
                        <TextAnimate animation="slideLeft" by="character" className={"text-[#ffffffa3] font-semibold text-lg text-center mt-5 md:hidden"}>
                            No images available.
                        </TextAnimate>
                        <TextAnimate animation="slideLeft" by="character" className={"text-[#ffffffa3] font-semibold text-lg text-center md:hidden"}>
                            Come back later!
                        </TextAnimate>
                    </div>
                }
            </motion.section>
            {showButton && (
                <button
                    type='button'
                    onClick={scrollToTop}
                    aria-label='Back to top'
                    className='flex gap-1 justify-center items-center fixed bottom-8 right-8 bg-[#2727278e] text-white p-3 rounded-full shadow-lg hover:bg-[#272727ce] transition-all z-[60] cursor-pointer'
                >
                    <p className='hidden sm:block'>
                        Back to Top
                    </p>
                    <IconArrowUp />
                </button>
            )}
        </main >
    )
}

export default Gallery