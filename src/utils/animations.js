import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { TextPlugin } from 'gsap/TextPlugin';


gsap.registerPlugin(ScrollTrigger, TextPlugin);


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


export const textReveal = (element) => {
    gsap.to(element, {
        backgroundSize: '100% 100%',
        duration: 1.5,
        ease: 'power3.out'
    });
};


export const staggerCards = (container) => {
    gsap.utils.toArray(container).forEach(section => {
        gsap.from(section.querySelectorAll('.card'), {
            scrollTrigger: {
                trigger: section,
                start: 'top 80%',
                toggleActions: 'play none none none'
            },
            y: 100,
            opacity: 0,
            duration: 0.8,
            stagger: 0.1,
            ease: 'back.out(1.7)'
        });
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
