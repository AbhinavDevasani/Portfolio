import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';

const MagneticButton = ({ children, className = '', onClick }) => {
    const btnRef = useRef(null);

    useEffect(() => {
        const btn = btnRef.current;
        if (!btn) return;

        const mouseMove = (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            gsap.to(btn, {
                x: x * 0.3,
                y: y * 0.3,
                duration: 0.3,
                ease: 'power2.out'
            });
        };

        const mouseLeave = () => {
            gsap.to(btn, { x: 0, y: 0, duration: 1, ease: 'elastic.out(1, 0.3)' });
        };

        btn.addEventListener('mousemove', mouseMove);
        btn.addEventListener('mouseleave', mouseLeave);

        return () => {
            btn.removeEventListener('mousemove', mouseMove);
            btn.removeEventListener('mouseleave', mouseLeave);
        };
    }, []);

    return (
        <button onClick={onClick} ref={btnRef} className={className}>
            {children}
        </button>
    );
};

export default MagneticButton;
