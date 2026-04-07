import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const sectionRef = useRef(null);
    const contentRef = useRef(null);
    const educationRef = useRef(null);

    useEffect(() => {
        const section = sectionRef.current;

        // Create a timeline that spans the scroll distance of the section
        const tl = gsap.timeline({
            scrollTrigger: {
                trigger: section,
                start: 'top top',
                end: 'bottom bottom',
                scrub: 1,
            }
        });

        // Content fades in, stays, then fades out
        // Content fades in, stays, then fades out
        tl.fromTo(contentRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 2, ease: 'power2.out' })
            .to(contentRef.current, { opacity: 0, y: -50, duration: 2, ease: 'power2.in' }, "+=2")

        // Education fades in
        tl.fromTo(educationRef.current, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 2, ease: 'power2.out' }, "-=0.5");

    }, []);

    return (
        <section ref={sectionRef} className="relative h-[300vh] z-10">
            <div className="sticky top-0 h-screen flex flex-col items-center justify-center overflow-hidden">
                <div ref={contentRef} className="max-w-4xl px-6 text-center">
                    <h2 className="text-sm font-bold tracking-[0.5em] uppercase mb-8 opacity-50 text-primary-light dark:text-primary-dark">
                        Who I Am
                    </h2>
                    <p className="text-4xl md:text-6xl font-serif italic leading-tight text-primary-light dark:text-primary-dark drop-shadow-sm">
                        "Second-year NIAT student focused on full-stack development and problem-solving."
                    </p>
                </div>

                <div ref={educationRef} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-4xl px-6 text-center opacity-0">
                    <h2 className="text-sm font-bold tracking-[0.5em] uppercase mb-8 opacity-50 text-primary-light dark:text-primary-dark">
                        Education
                    </h2>
                    <div className="space-y-4 text-primary-light dark:text-primary-dark">
                        <div className="p-4 border border-white/10 rounded-lg backdrop-blur-sm bg-white/5">
                            <h3 className="text-2xl font-serif italic mb-2">[Bachelor of Technology]</h3>
                            <p className="text-sm tracking-widest opacity-70">[Chaitanya Deemed To Be University] | [2024]</p>
                        </div>
                        <div className="p-4 border border-white/10 rounded-lg backdrop-blur-sm bg-white/5">
                            <h3 className="text-2xl font-serif italic mb-2">[MPC]</h3>
                            <p className="text-sm tracking-widest opacity-70">[Sri Chaitanya Junior College] | [2022]</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
