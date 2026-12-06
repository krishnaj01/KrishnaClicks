import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const ImagesSlider = ({
    images,
    children,
    overlay = true,
    overlayClassName,
    className,
    style,
    autoplay = true,
    direction = "up",
}) => {
    // Images are shown as soon as each one loads instead of waiting for all of
    // them, so the hero never sits on a black screen and one broken URL can't
    // block the rest.
    const [loadedImages, setLoadedImages] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const handleNext = () => {
        setCurrentIndex((prevIndex) => prevIndex + 1);
    };

    const handlePrevious = () => {
        setCurrentIndex((prevIndex) => prevIndex - 1);
    };

    useEffect(() => {
        let cancelled = false;
        // Start from a random image, then load the rest in order after it.
        const start = Math.floor(Math.random() * images.length);
        const ordered = images.map((_, i) => images[(start + i) % images.length]);
        ordered.forEach((src) => {
            const img = new Image();
            img.src = src;
            img.onload = () => {
                if (!cancelled) setLoadedImages((prev) => (prev.includes(src) ? prev : [...prev, src]));
            };
            img.onerror = () => console.error("Failed to load hero image", src);
        });
        return () => { cancelled = true; };
    }, [images]);

    useEffect(() => {
        const handleKeyDown = (event) => {
            if (event.key === "ArrowRight") {
                handleNext();
            } else if (event.key === "ArrowLeft") {
                handlePrevious();
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        let interval;
        if (autoplay) {
            interval = setInterval(() => {
                handleNext();
            }, 5000);
        }

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
            clearInterval(interval);
        };
    }, [autoplay]);

    const slideVariants = {
        initial: {
            scale: 0,
            opacity: 0,
            rotateX: 45,
        },
        visible: {
            scale: 1,
            rotateX: 0,
            opacity: 1,
            transition: {
                duration: 0.5,
                ease: [0.645, 0.045, 0.355, 1.0],
            },
        },
        upExit: {
            opacity: 1,
            y: "-150%",
            transition: {
                duration: 1,
            },
        },
        downExit: {
            opacity: 1,
            y: "150%",
            transition: {
                duration: 1,
            },
        },
    };

    const areImagesLoaded = loadedImages.length > 0;
    const count = loadedImages.length || 1;
    const activeIndex = ((currentIndex % count) + count) % count;

    return (
        <div
            className={`overflow-hidden w-full relative flex items-center justify-center ${className}`}
            style={{ perspective: "1000px", ...style }}
        >
            {children}
            {overlay && (
                <div
                    className={`absolute inset-0 z-40 ${overlayClassName ?? "bg-black/60"}`}
                />
            )}
            {areImagesLoaded && (
                <AnimatePresence>
                    <motion.img
                        key={activeIndex}
                        src={loadedImages[activeIndex]}
                        initial="initial"
                        animate="visible"
                        exit={direction === "up" ? "upExit" : "downExit"}
                        variants={slideVariants}
                        className="image h-full w-full absolute inset-0 object-cover object-center"
                    />
                </AnimatePresence>
            )}
        </div>
    );
};

export default ImagesSlider;