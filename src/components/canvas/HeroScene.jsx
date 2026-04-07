import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const createStarTexture = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');

    // Draw a radial gradient (glowing star)
    const gradient = ctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, 'rgba(255, 255, 255, 1)'); // Center bright
    gradient.addColorStop(0.2, 'rgba(255, 255, 255, 0.8)');
    gradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(0, 0, 0, 0)'); // Edge transparent

    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, 32, 32);

    const texture = new THREE.CanvasTexture(canvas);
    return texture;
};

const HeroScene = ({ introFinished }) => {
    const points = useRef();
    const { theme } = useTheme();

    // Memoize the texture so we don't recreate it every render
    const starTexture = useMemo(() => createStarTexture(), []);

    const particlesPosition = useMemo(() => {
        const count = 400; // Number of particles
        const positions = new Float32Array(count * 3);
        const radius = 6;

        for (let i = 0; i < count; i++) {
            const r = radius * Math.cbrt(Math.random());
            const theta = Math.random() * 2 * Math.PI;
            const phi = Math.acos(2 * Math.random() - 1);

            const x = r * Math.sin(phi) * Math.cos(theta);
            const y = r * Math.sin(phi) * Math.sin(theta);
            const z = r * Math.cos(phi);

            positions[i * 3] = x;
            positions[i * 3 + 1] = y;
            positions[i * 3 + 2] = z;
        }

        return positions;
    }, []);

    useFrame((state) => {
        if (!points.current) return;

        // Standard ambient rotation
        points.current.rotation.y = state.clock.getElapsedTime() * 0.05;
        points.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.1) * 0.1;

        // "Dive In" Effect on Scroll
        // We read window.scrollY to create a warp effect as user leaves Hero
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        // Normalize scroll: 0 at top, 1 when Hero is fully scrolled out
        const scrollProgress = Math.min(scrollY / windowHeight, 1);

        // Move particles towards camera (Z-axis)
        // Lerp for smoothness
        const targetZ = scrollProgress * 15; // Zoom amount
        points.current.position.z = THREE.MathUtils.lerp(points.current.position.z, targetZ, 0.1);

        // Fade out as they get close/pass
        const targetOpacity = Math.max(0, 0.8 - scrollProgress * 1.5);
        if (points.current.material) {
            points.current.material.opacity = THREE.MathUtils.lerp(points.current.material.opacity, targetOpacity, 0.1);
        }
    });

    return (
        <group>
            {/* Ambient Float */}
            <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>

                {/* Particle Cloud */}
                <points ref={points}>
                    <bufferGeometry>
                        <bufferAttribute
                            attach="attributes-position"
                            count={particlesPosition.length / 3}
                            array={particlesPosition}
                            itemSize={3}
                        />
                    </bufferGeometry>
                    <pointsMaterial
                        size={0.15} // Increased size slightly for glow visibility
                        color={'#ffffff'}
                        map={starTexture} // Apply the star texture
                        transparent
                        alphaTest={0.01} // Helps with transparency
                        opacity={0.8}
                        sizeAttenuation={true}
                        depthWrite={false} // Important for blending overlapping stars
                        blending={THREE.AdditiveBlending} // Makes them glow when overlapping
                    />
                </points>

                {/* Geometric Core structure for aesthetic */}
                <group scale={[0.8, 0.8, 0.8]}>
                    <mesh>
                        <icosahedronGeometry args={[4, 1]} />
                        <meshBasicMaterial
                            color={'#ffffff'}
                            wireframe
                            transparent
                            opacity={0.03}
                        />
                    </mesh>
                </group>

            </Float>
        </group>
    );
};

export default HeroScene;
