import React from 'react'
import { BentoGrid, BentoGridItem } from './ui/BentoGrid';
import { profilePageGridContent } from '../assets/assets.js'

const ProfilePageGrid = () => {
    return (
        <BentoGrid>
            {profilePageGridContent.map((item, i) => {
                // The journey card is the long, full-width one: below md it grows with
                // its text and stacks the image underneath; from md up it sits side by side.
                const isJourney = i === profilePageGridContent.length - 1;
                return (
                    <BentoGridItem
                        key={item.title}
                        title={item.title}
                        description={item.description}
                        image={item.image}
                        className={isJourney ? "h-auto sm:h-auto min-h-60 md:col-span-3" : ""}
                        divClassName={isJourney ? "md:flex md:items-center md:justify-center md:gap-4" : ""}
                        imageClassName={isJourney ? "mx-auto mt-4 h-36 w-auto object-contain md:mt-0 md:h-auto md:w-80" : ""}
                    />
                );
            })}
        </BentoGrid>
    )
}

export default ProfilePageGrid