import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { fadeInUp, staggerChildren } from '../../utils/animations';

const AnimatedPage = ({ children, className = '' }) => {
    const pageRef = useRef();
    const location = useLocation();

    useEffect(() => {
       
        window.scrollTo(0, 0);
        
       
        const page = pageRef.current;
        if (!page) return;

        
        const scrollY = window.scrollY;
        
        
        gsap.set(page, { autoAlpha: 0 });
        
        
        const tl = gsap.timeline({
            defaults: { ease: 'power3.out' },
            onComplete: () => {
               
                window.scrollTo(0, scrollY);
            }
        });

        tl.to(page, { 
            autoAlpha: 1, 
            duration: 0.6 
        });

        
        const content = page.querySelector('.animated-content');
        if (content) {
            fadeInUp(content, 0.2);
        }

        
        const animatedItems = page.querySelectorAll('.stagger-item');
        if (animatedItems.length > 0) {
            staggerChildren(animatedItems, 0.05, 0.3);
        }

       
        return () => {
            tl.kill();
        };
    }, [location.key]);

    return (
        <div 
            ref={pageRef} 
            className={`page-container ${className}`}
            style={{ opacity: 0 }}
        >
            <div className="animated-content">
                {children}
            </div>
        </div>
    );
};

export default AnimatedPage;
