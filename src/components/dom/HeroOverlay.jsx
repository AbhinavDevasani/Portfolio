import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = ["Student Developer", "Aspiring Full-Stack", "Creative Learner"];

const HeroOverlay = ({ show }) => {
    const [roleIndex, setRoleIndex] = useState(0);

    useEffect(() => {
        if (!show) return;
        const interval = setInterval(() => {
            setRoleIndex((prev) => (prev + 1) % roles.length);
        }, 3000);
        return () => clearInterval(interval);
    }, [show]);

    if (!show) return null;

    return (
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none flex flex-col justify-center items-start p-8 md:p-24 z-10 text-white drop-shadow-md">
            <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                className="overflow-hidden"
            >
                <h1 className="text-6xl md:text-9xl font-bold tracking-tighter text-white drop-shadow-2xl">
                    ABHINAV
                </h1>
                {/* Replace with user actual name if known, using placeholder for now */}
            </motion.div>

            <div className="h-12 md:h-16 overflow-hidden mt-4">
                <AnimatePresence mode="wait">
                    <motion.p
                        key={roles[roleIndex]}
                        initial={{ y: 40, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -40, opacity: 0 }}
                        transition={{ duration: 0.5, ease: "easeInOut" }}
                        className="text-xl md:text-3xl font-light tracking-wide uppercase"
                    >
                        {roles[roleIndex]}
                    </motion.p>
                </AnimatePresence>
            </div>
        </div>
    );
};

export default HeroOverlay;
