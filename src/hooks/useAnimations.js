import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
    pageLoad, 
    fadeInUp, 
    staggerCards, 
    hoverScale, 
    floatAnimation, 
    parallaxEffect 
} from '../utils/animations';

gsap.registerPlugin(ScrollTrigger);

export const usePageLoad = (containerRef) => {
    useEffect(() => {
        if (containerRef.current) {
            pageLoad(containerRef.current);
        }
    }, [containerRef]);
};

export const useFadeInUp = (elementRef, delay = 0) => {
    useEffect(() => {
        if (elementRef.current) {
            fadeInUp(elementRef.current, delay);
        }
    }, [elementRef, delay]);
};

export const useStaggerCards = (containerRef) => {
    useEffect(() => {
        if (containerRef.current) {
            staggerCards(containerRef.current);
        }
    }, [containerRef]);
};

export const useHoverScale = (elementRef, scale = 1.05) => {
    useEffect(() => {
        if (elementRef.current) {
            const elements = elementRef.current.querySelectorAll('.hover-scale') || [];
            elements.forEach(el => hoverScale(el, scale));
        }
    }, [elementRef, scale]);
};

export const useFloatAnimation = (elementRef, y = 10, duration = 3) => {
    useEffect(() => {
        if (elementRef.current) {
            const elements = elementRef.current.querySelectorAll('.float-animation') || [];
            elements.forEach(el => floatAnimation(el, y, duration));
        }
    }, [elementRef, y, duration]);
};

export const useParallax = (elementRef, speed = 1) => {
    useEffect(() => {
        if (elementRef.current) {
            const elements = elementRef.current.querySelectorAll('.parallax') || [];
            elements.forEach(el => parallaxEffect(el, speed));
        }
    }, [elementRef, speed]);
};
