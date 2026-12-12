import React from 'react';

import { motion } from "motion/react"
import { Link } from 'react-router-dom';
import { IconArrowRight } from '@tabler/icons-react';

import { FollowerPointerCard } from '../components/ui/FollowingPointer';
import ProfilePageGrid from '../components/ProfilePageGrid';
import { LampContainer } from '../components/ui/Lamp';
import ContactMe from '../components/ContactMe';

import { assets } from '../assets/assets.js';

const About = () => {
  return (
    <main className='flex flex-col lg:flex-row justify-center items-center gap-2 pt-20 pb-52 bg-slate-950'>
      <div className="flex items-center justify-center">
        <div className="max-w-3xl">
          <LampContainer>
            <motion.h1
              className="text-4xl font-bold text-gray-200 mb-4 text-center"
              initial={{ opacity: 0.4, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.3,
                duration: 0.5,
                ease: "easeInOut",
              }}
            >
              About Me
            </motion.h1>
            <motion.p
              className="z-20 text-lg text-cyan-100 leading-relaxed text-center mb-6 md:mb-11"
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                ease: "easeInOut",
              }}
            >
              Capturing Moments & Crafting Stories
            </motion.p>

            {/* The full portrait only fits beside the content on md and up, so
                smaller screens get a round avatar instead. */}
            <motion.img
              src={assets.myself}
              alt="Krishna Jhanwar"
              draggable={false}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="md:hidden mb-6 size-28 rounded-full object-cover object-[50%_6%] ring-2 ring-cyan-400/70 ring-offset-4 ring-offset-slate-950"
            />
            <motion.p
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.4,
                duration: 0.8,
                ease: "easeInOut",
              }}
              className="text-base text-center text-balance text-gray-300 leading-relaxed mb-8 md:mb-12 max-w-2xl"
            >
              Hi, I'm Krishna. I love telling stories through photos, from objects and nature
              to candid moments on the street.
            </motion.p>

            <ProfilePageGrid />

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6, ease: "easeInOut" }}
              className='mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 text-center'
            >
              <p className='text-gray-300'>Want to see what I've been shooting?</p>
              <Link
                to='/gallery'
                className='group inline-flex items-center gap-2 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white font-semibold px-5 py-2 transition-colors'
              >
                Explore the Gallery
                <IconArrowRight className='w-4 h-4 transition-transform group-hover:translate-x-1' />
              </Link>
            </motion.div>

            <div className='hidden lg:block'>
              <ContactMe />
            </div>

          </LampContainer>


        </div>
      </div>
      <motion.section
        initial={{ opacity: 0, y: 200 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          delay: 0.2,
          duration: 0.8,
          ease: "easeInOut",
        }}
        className='mt-[-2em] sm:mt-[-7em] lg:mt-0 mb-5 md:mb-10 lg:mb-0 flex justify-center items-center gap-10'
      >
        <div className='lg:hidden'>
          <ContactMe />
        </div>
        {/* The cloud is positioned relative to the portrait, so it sits at the
            same spot on the body at every screen width. */}
        <section
          className='hidden md:block relative group'>
          <FollowerPointerCard title="Krishna Jhanwar">
            <img src={assets.myself} draggable={false} className='w-[30vw] relative group-hover:scale-[1.02] duration-300' alt="Krishna Jhanwar" />
          </FollowerPointerCard>
          <img src={assets.cloud} alt="" draggable={false} className='absolute top-[78%] left-1/2 -translate-x-1/2 w-[117%] max-w-none pointer-events-none group-hover:scale-105 duration-300' />
        </section>
      </motion.section>

    </main>
  );
};

export default About;
