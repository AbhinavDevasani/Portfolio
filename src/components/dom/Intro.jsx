import React, { useEffect, useRef, useState, useMemo } from 'react';
import gsap from 'gsap';

const Intro = ({ onComplete }) => {
    const containerRef = useRef(null);
    const textRef = useRef(null);
    const [complete, setComplete] = useState(false);
    const [quote, setQuote] = useState("");

    const quotes = useMemo(() => [
        "Code is like humor. When you have to explain it, it’s bad.",
        "First, solve the problem. Then, write the code.",
        "Simplicity is the soul of efficiency.",
        "Make it work, make it right, make it fast.",
        "Creativity is intelligence having fun.",
        "The only way to do great work is to love what you do.",
        "It’s not a bug; it’s an undocumented feature.",
        "Talk is cheap. Show me the code.",
        "Digital design is like painting, except the paint never dries.",
        "Design is not just what it looks like and feels like. Design is how it works."
    ], []);

    useEffect(() => {
        setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    }, [quotes]);

    useEffect(() => {
        const tl = gsap.timeline({
            onComplete: () => {
                setComplete(true);
                if (onComplete) onComplete();
            }
        });

        // Initial delay/black screen
        tl.to(containerRef.current, { opacity: 1, duration: 0.5 })
            .fromTo(textRef.current,
                { opacity: 0, y: 20, filter: 'blur(10px)' },
                { opacity: 1, y: 0, filter: 'blur(0px)', duration: 1.5, ease: "power2.out" }
            )
            .to(textRef.current, {
                opacity: 0,
                y: -20,
                filter: 'blur(10px)',
                duration: 1,
                delay: 1.5,
                ease: "power2.in"
            })
            .to(containerRef.current, {
                opacity: 0,
                duration: 1.5,
                ease: "power2.inOut",
                pointerEvents: 'none'
            });

    }, [onComplete]);

    if (complete) return null;

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 z-[100] bg-black flex items-center justify-center pointer-events-none"
        >
            <div className="overflow-hidden">
                <h1
                    ref={textRef}
                    className="text-white text-xl md:text-3xl font-light tracking-widest text-center px-4 font-serif italic"
                >
                    {quote}
                </h1>
            </div>
        </div>
    );
};

export default Intro;
