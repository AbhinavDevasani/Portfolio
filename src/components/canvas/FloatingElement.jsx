import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, Icosahedron, MeshTransmissionMaterial } from '@react-three/drei';
import { useTheme } from '../../context/ThemeContext';
import * as THREE from 'three';

const FloatingElement = () => {
    const meshRef = useRef();
    const matRef = useRef();
    const { theme } = useTheme();

    useFrame((state, delta) => {
        if (!meshRef.current) return;
        const t = state.clock.getElapsedTime();
        meshRef.current.rotation.x = Math.sin(t / 4);
        meshRef.current.rotation.y = Math.sin(t / 2);

        if (matRef.current) {
            const targetColor = new THREE.Color(theme === 'dark' ? '#222' : '#ffffff');
            matRef.current.color.lerp(targetColor, delta * 2);
        }
    });

    return (
        <Float speed={1.5} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={meshRef} scale={1.5}>
                <icosahedronGeometry args={[1, 0]} />
                <MeshTransmissionMaterial
                    ref={matRef}
                    backside
                    backsideThickness={5}
                    thickness={2}
                    roughness={0}
                    transmission={1}
                    ior={1.5}
                    chromaticAberration={0.5}
                    anisotropy={0.5}
                    distortion={0.5}
                    distortionScale={0.5}
                    temporalDistortion={0.5}
                />
            </mesh>
        </Float>
    );
};

export default FloatingElement;
