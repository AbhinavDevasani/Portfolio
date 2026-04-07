import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

const CustomCursor = () => {
    const cursorRef = useRef(null);
    const followerRef = useRef(null);

    useEffect(() => {
        const moveCursor = (e) => {
            gsap.to(cursorRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.1,
            });
            gsap.to(followerRef.current, {
                x: e.clientX,
                y: e.clientY,
                duration: 0.3,
            });
        };

        const handleHover = () => {
            gsap.to(cursorRef.current, { scale: 0.5 });
            gsap.to(followerRef.current, { scale: 2, background: 'rgba(255, 255, 255, 0.1)', mixBlendMode: 'difference' });
        };

        const handleLeave = () => {
            gsap.to(cursorRef.current, { scale: 1 });
            gsap.to(followerRef.current, { scale: 1, background: 'transparent', mixBlendMode: 'normal' });
        };

        window.addEventListener('mousemove', moveCursor);

        // Naive implementation: add listeners to all buttons/links
        // In production, use a Context to register hover targets or delegators
        const targets = document.querySelectorAll('button, a, .hover-target');
        targets.forEach(t => {
            t.addEventListener('mouseenter', handleHover);
            t.addEventListener('mouseleave', handleLeave);
        });

        // Observer for new elements (like projects loaded later)
        const observer = new MutationObserver((mutations) => {
            const newTargets = document.querySelectorAll('button, a, .hover-target');
            newTargets.forEach(t => {
                // remove old to avoid dupes? simplified here
                t.removeEventListener('mouseenter', handleHover);
                t.removeEventListener('mouseleave', handleLeave);
                t.addEventListener('mouseenter', handleHover);
                t.addEventListener('mouseleave', handleLeave);
            });
        });
        observer.observe(document.body, { childList: true, subtree: true });

        return () => {
            window.removeEventListener('mousemove', moveCursor);
            observer.disconnect();
        };
    }, []);

    return (
        <>
            <div
                ref={cursorRef}
                className="fixed top-0 left-0 w-2 h-2 bg-white rounded-full pointer-events-none z-[100] mix-blend-difference -translate-x-1/2 -translate-y-1/2"
            />
            <div
                ref={followerRef}
                className="fixed top-0 left-0 w-8 h-8 border border-white rounded-full pointer-events-none z-[100] transition-colors duration-300 -translate-x-1/2 -translate-y-1/2"
            />
        </>
    );
};

export default CustomCursor;
