import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { AnimatePresence, motion } from 'framer-motion';
import MagneticButton from '../ui/MagneticButton';
import { useLenis } from '../../context/SmoothScroll';
import { FaGithub } from "react-icons/fa";
gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        id: 1,
        title: 'NextBuy',
        category: 'Full Stack / MERN',
        description: 'A scalable shopping platform with inventory and payments.',
        fullDescription: 'Built a comprehensive e-commerce solution using MongoDB, Express, React, and Node.js. Features include secure Razorpay payment integration, Check order history, and a clean user dashboard.',
        tech: ['MongoDB', 'Express', 'React', 'Node.js'],
        githubLink: 'https://github.com/AbhinavDevasani/shopEasy',
        liveLink: 'https://shop-easy-seven-gamma.vercel.app/'
    },
    {
        id: 2,
        title: 'Sarkar Jobs',
        category: 'Full Stack / MERN',
        description: 'A scalable job portal platform with secure authentication and role-based job management.',
        fullDescription: 'Built a full-stack job portal using modern web technologies. Features include secure authentication and authorization, role-based access control, CRUD operations on job listings, and a responsive user interface with seamless frontend-backend integration.',
        tech: ['React', 'Node.js', 'Express.js', 'MongoDB'],
        githubLink: 'https://github.com/AbhinavDevasani/jobWeb',
        liveLink: 'https://sarkaar-jobs.vercel.app/'
    },
    {
        id: 3,
        title: 'BidHub',
        category: 'Next JS',
        description: 'A scalable online bidding platform with real-time auctions and secure user interactions.',
        fullDescription: 'Built a full-stack online auction platform that enables users to list items and participate in real-time bidding. Features include secure authentication and authorization, live bid updates, role-based access for sellers and bidders, and efficient bid tracking. Implemented CRUD operations for auction listings along with a responsive UI, ensuring seamless frontend-backend integration and a smooth user experience.',
        tech: ['Next JS'],
        githubLink: 'https://github.com/AbhinavDevasani/Auction/tree/main/my-app',
    }
];

const GithubIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={`lucide lucide-github-icon lucide-github ${className}`}><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
);

const ExternalLinkIcon = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
);

const Projects = () => {
    const containerRef = useRef(null);
    const cardsRef = useRef([]);
    const [selectedProject, setSelectedProject] = useState(null);
    const lenis = useLenis();

    useEffect(() => {
        const cards = cardsRef.current;

        cards.forEach((card, i) => {
            gsap.fromTo(card,
                { opacity: 0, y: 100, scale: 0.9 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        end: "top 50%",
                        scrub: false,
                        toggleActions: "play none none reverse"
                    }
                }
            );
        });

    }, []);

    // Lock body scroll when modal is open
    useEffect(() => {
        if (selectedProject) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = 'unset';
        }

        // Cleanup on unmount or when modal closes
        return () => {
            document.body.style.overflow = 'unset';
        };
    }, [selectedProject]);

    return (
        <section className="min-h-screen py-20 px-4 md:px-20 relative z-10 bg-transparent text-dark dark:text-light">
            <div ref={containerRef} className="max-w-6xl mx-auto">

                <h2 className="text-5xl md:text-7xl font-bold mb-20 text-center uppercase tracking-tight">
                    Selected Works
                </h2>

                <div className="flex flex-col gap-20">
                    {projects.map((p, i) => (
                        <div
                            key={p.id}
                            ref={el => cardsRef.current[i] = el}
                            className="group relative w-full h-[60vh] md:h-[80vh] bg-gray-200 dark:bg-gray-900 rounded-3xl overflow-hidden shadow-xl transition-all duration-500 hover:shadow-2xl perspective-1000"
                        >
                            {/* Image / Preview Placeholder */}
                            <div className={`absolute inset-0 bg-gradient-to-br transition-transform duration-700 group-hover:scale-105 ${i % 2 === 0 ? 'from-gray-800 to-black' : 'from-gray-900 to-gray-800'}`} />

                            {/* Content Overlay */}
                            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                                <div className="transform translate-y-10 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex justify-between items-end mb-6">
                                        <div>
                                            <span className="text-lg md:text-xl text-gray-300 font-mono mb-4 block border-l-2 border-white pl-4">
                                                0{i + 1} — {p.category}
                                            </span>
                                            <h3 className="text-3xl md:text-5xl font-bold text-white mb-4">
                                                {p.title}
                                            </h3>
                                        </div>

                                        <div className="flex gap-4 mb-4 md:mb-0">
                                            {p.githubLink && (
                                                <a href={p.githubLink} target="_blank" rel="noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/30 hover:scale-110 transition-all text-white">
                                                    <GithubIcon className="w-6 h-6" />
                                                </a>
                                            )}
                                            {p.liveLink && p.liveLink !== '#' && (
                                                <a href={p.liveLink} target="_blank" rel="noreferrer" className="p-3 bg-white/10 rounded-full hover:bg-white/30 hover:scale-110 transition-all text-white">
                                                    <ExternalLinkIcon className="w-6 h-6" />
                                                </a>
                                            )}
                                            {p.liveLink === '#' && (
                                                <div className="p-3 bg-white/10 rounded-full hover:bg-white/30 hover:scale-110 transition-all text-white/50 cursor-not-allowed" title="Link coming soon">
                                                    <ExternalLinkIcon className="w-6 h-6" />
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    <p className="text-gray-300 text-lg md:text-xl max-w-xl mb-8 opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
                                        {p.description}
                                    </p>

                                    <MagneticButton
                                        onClick={() => setSelectedProject(p)}
                                        className="inline-flex items-center gap-4 text-white uppercase tracking-widest text-sm font-bold border-b border-white pb-2 hover:border-gray-400 transition-colors cursor-pointer"
                                    >
                                        View Details
                                    </MagneticButton>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

            </div>

            {/* Project Details Modal */}
            <AnimatePresence>
                {selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"
                        onClick={() => setSelectedProject(null)}
                        data-lenis-prevent
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 50 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 50 }}
                            className="bg-white dark:bg-gray-900 w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl p-8 md:p-12 relative shadow-2xl overscroll-contain"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <button
                                onClick={() => setSelectedProject(null)}
                                className="absolute top-8 right-8 text-dark dark:text-light hover:scale-110 transition-transform"
                            >
                                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                            </button>

                            <span className="text-sm font-mono text-gray-500 dark:text-gray-400 mb-4 block">
                                {selectedProject.category}
                            </span>
                            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-dark dark:text-light">
                                {selectedProject.title}
                            </h2>

                            <div className="w-full h-64 bg-gray-200 dark:bg-gray-800 rounded-xl mb-8 flex items-center justify-center">
                                <span className="opacity-30 text-xl font-bold">PROJECT PREVIEW / VIDEO</span>
                            </div>

                            <p className="text-xl leading-relaxed text-gray-700 dark:text-gray-300 mb-8">
                                {selectedProject.fullDescription}
                            </p>

                            <div className="mb-8">
                                <h4 className="text-lg font-bold mb-4 uppercase tracking-wider opacity-70">Tech Stack</h4>
                                <div className="flex flex-wrap gap-3">
                                    {selectedProject.tech.map(t => (
                                        <span key={t} className="px-4 py-2 bg-gray-100 dark:bg-gray-800 rounded-full text-sm font-medium">
                                            {t}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
};

export default Projects;
