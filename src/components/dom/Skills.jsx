import React, { useRef, useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Skills = ({ setRef, scrollProgress }) => {
    const sectionRef = useRef(null);
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const listRef = useRef(null);

    const skills = [
        "JavaScript", "React.js", "Node.js", "Express.js",
        "MongoDB", "Python", "HTML / CSS","MySQL","Next.JS"
    ];

    // Pass ref up for View tracking
    useEffect(() => {
        if (setRef && containerRef.current) setRef(containerRef.current);
    }, [setRef]);

    useEffect(() => {
        const section = sectionRef.current;

        // Animate the scrollProgress object from 0 to 1 over the duration of the section
        gsap.to(scrollProgress, {
            current: 1,
            ease: 'none',
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 0.5,
            }
        });

        // Fade out title, fade in list
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'center top',
                scrub: 1
            }
        });

        tl.to(textRef.current, { opacity: 0, y: -50, duration: 1 })
            .fromTo(listRef.current,
                { opacity: 0, y: 50 },
                { opacity: 1, y: 0, duration: 1 },
                "-=0.5"
            );

    }, [scrollProgress]);

    return (
        <section ref={sectionRef} className="relative h-[500vh] z-10">
            {/* Sticky Container */}
            <div className="sticky top-0 h-screen w-full overflow-hidden">

                {/* 3D View Container */}
                <div className="absolute inset-0 w-full h-full pointer-events-none">
                    <div ref={containerRef} className="w-full h-full" />
                </div>

                {/* Overlay Title */}
                <div ref={textRef} className="absolute top-20 w-full text-center z-20 pointer-events-none">
                    <h2 className="text-4xl md:text-6xl font-bold text-white opacity-100 tracking-widest uppercase font-mono drop-shadow-lg">
                        Skills
                    </h2>
                    <p className="text-sm mt-2 opacity-80 text-white font-mono drop-shadow-md">
                        // Technical Proficiency
                    </p>
                </div>

                {/* Skills List (DOM Fallback/Enhancement) */}
                <div ref={listRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl px-6 z-20 pointer-events-none text-center">
                    <div className="flex flex-wrap justify-center gap-4">
                        {skills.map((skill, index) => (
                            <span key={index} className="text-xl md:text-3xl font-serif italic text-white/80 border border-white/20 px-6 py-3 rounded-full backdrop-blur-sm bg-black/20">
                                {skill}
                            </span>
                        ))}
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Skills;
