import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';


gsap.registerPlugin(ScrollTrigger);


export const pageLoad = (container) => {
    gsap.from(container, {
        opacity: 0,
        duration: 0.5,
        ease: 'power2.out'
    });
};


export const fadeInUp = (element, delay = 0) => {
    gsap.from(element, {
        y: 50,
        opacity: 0,
        duration: 0.8,
        delay,
        ease: 'power3.out',
        stagger: 0.1
    });
};




export const hoverScale = (element, scale = 1.05) => {
    gsap.to(element, {
        scale: scale,
        duration: 0.3,
        ease: 'power1.inOut',
        paused: true
    });

    element.addEventListener('mouseenter', () => {
        gsap.to(element, { scale: scale, duration: 0.3 });
    });

    element.addEventListener('mouseleave', () => {
        gsap.to(element, { scale: 1, duration: 0.3 });
    });
};


export const floatAnimation = (element, y = 10, duration = 3) => {
    gsap.to(element, {
        y: y,
        duration: duration,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
    });
};


export const parallaxEffect = (element, speed = 1) => {
    gsap.to(element, {
        y: 100 * speed,
        scrollTrigger: {
            trigger: element,
            scrub: true
        }
    });
};
