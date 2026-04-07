import React, { useState, useRef, Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { View } from '@react-three/drei';
import Intro from './components/dom/Intro';
import HeroOverlay from './components/dom/HeroOverlay';
import HeroScene from './components/canvas/HeroScene';
import About from './components/dom/About';
import Skills from './components/dom/Skills';
import Projects from './components/dom/Projects';
import Contact from './components/dom/Contact';
import SkillsScene from './components/canvas/SkillsScene';
import CustomCursor from './components/dom/CustomCursor';

function App() {
  const [introFinished, setIntroFinished] = useState(false);

  // Refs for tracking DOM elements in 3D Views
  const wrapperRef = useRef(null);
  const heroRef = useRef(null);
  const skillsRef = useRef(null);

  // Shared scroll progress for 3D/DOM sync
  const skillsScrollProgress = useRef({ current: 0 });

  return (
    <div ref={wrapperRef} className="relative w-full bg-black text-white cursor-none min-h-screen">

      <CustomCursor />

      {/* Intro Overlay - Fixed on top */}
      <Intro onComplete={() => setIntroFinished(true)} />

      {/* Main Content - Scrollable */}
      <div className="relative z-10 w-full">

        {/* Navigation / HUD - Minimal */}
        <div className={`fixed top-0 left-0 w-full p-8 z-50 flex justify-between items-center pointer-events-none transition-opacity duration-1000 ${introFinished ? 'opacity-100' : 'opacity-0'}`}>
          <h1 className="text-xl font-bold tracking-widest text-white/50">PORTFOLIO</h1>
        </div>

        {/* Hero Section */}
        <div ref={heroRef} className="w-full h-screen relative">
          <HeroOverlay show={introFinished} />
        </div>

        {/* About Section */}
        <About />

        {/* Skills Section (3D Container) */}
        <Skills
          setRef={(ref) => skillsRef.current = ref}
          scrollProgress={skillsScrollProgress.current}
        />

        {/* Projects Section */}
        <Projects />

        {/* Contact Section */}
        <Contact />

      </div>

      {/* GLOBAL CANVAS - Fixed Background */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <Canvas
          className="w-full h-full"
          shadows
          dpr={[1, 2]}
          eventSource={wrapperRef}
        >
          <Suspense fallback={null}>
            {/* Hero View - Attached to heroRef */}
            <View track={heroRef}>
              <HeroScene introFinished={introFinished} />
            </View>

            {/* Skills View - Attached to skillsRef */}
            <View track={skillsRef}>
              <SkillsScene scrollProgress={skillsScrollProgress.current} />
            </View>
          </Suspense>
        </Canvas>
      </div>

      {/* Film Grain & Vignette - Fixed Overlay */}
      <div className="fixed inset-0 pointer-events-none z-[60] opacity-20 mix-blend-overlay">
        <svg className='w-full h-full'>
          <filter id='noiseFilter'>
            <feTurbulence
              type='fractalNoise'
              baseFrequency='0.8'
              numOctaves='3'
              stitchTiles='stitch'
            />
          </filter>
          <rect width='100%' height='100%' filter='url(#noiseFilter)' />
        </svg>
      </div>
      <div className="fixed inset-0 pointer-events-none z-[60] bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,0.4)_100%)]" />

    </div>
  );
}

export default App;

