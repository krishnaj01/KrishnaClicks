import logo from './logo-svg.svg'
import image404 from './404image.png'
import camera from './camera.png'
import editing_logos from './editing_logos.png'
import car from './car.png'
import journey from './journey.png'
import cloud from './cloud.png'
import myself from './myself.jpg'
import no_images from './no-images.png'

export const assets = {
    logo,
    image404,
    myself,
    cloud,
    no_images,
}

export const homeHeroImages = import.meta.env.VITE_HOME_HERO_IMAGE_ARRAY.split(',');

export const homeBackgroundImage = import.meta.env.VITE_HOME_BACKGROUND_IMAGE;

export const profilePageGridContent = [
    {
        title: "My Gear",
        description: "I mostly shoot on my phone. My time with TPS also got me hands-on with proper cameras.",
        image: camera,
    },
    {
        title: "Editing Enthusiast",
        description: "Photography doesn't end with the shot. I love editing to bring out the color, contrast, and light.",
        image: editing_logos,
    },
    {
        title: "What Drives Me",
        description: "I like capturing the small moments people walk past, whether it's an object, a quiet bit of nature, or everyday life on the streets.",
        image: car,
    },
    {
        title: "My Journey",
        description: "A big part of my photography started at The Pixel Snappers (TPS), the photography club of IIT Bhilai, where I was a core member. Shooting street, nature, portraits, and events with the club taught me how to look for a frame and how to edit with intent. I've moved on since, but I owe TPS a lot for shaping the way I see and shoot. Today I keep exploring on my own, one photo at a time.",
        image: journey,
    }
]