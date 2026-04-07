import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text, Float } from '@react-three/drei';
import * as THREE from 'three';
import { useTheme } from '../../context/ThemeContext';

const skillsList = [
    {name:'Next JS',level:75},
    { name: 'JavaScript', level: 90 },
    { name: 'React.js', level: 85 },
    { name: 'Node.js', level: 75 },
    { name: 'Express.js', level: 70 },
    { name: 'MongoDB', level: 65 },
    { name: 'Python', level: 60 },
    { name: 'HTML / CSS', level: 95 },
    {name:"MySQL",level:90}
];

const SkillsScene = ({ scrollProgress }) => {
    const groupRef = useRef();
    const { theme } = useTheme();

    const items = useMemo(() => {
        return skillsList.map((skill, i) => {
            const z = -i * 5;
            const x = (i % 2 === 0 ? -1.8 : 1.8);
            const y = Math.sin(i) * 0.5;

            return {
                ...skill,
                position: [x, y, z],
                color: new THREE.Color().setHSL(0.5 + Math.random() * 0.2, 0.6, 0.5),
            };
        });
    }, []);

    useFrame(() => {
        if (!groupRef.current) return;
        const progress = scrollProgress.current;
        const totalDist = items.length * 5 + 10;
        const currentZ = progress * totalDist;
        groupRef.current.position.z = THREE.MathUtils.lerp(groupRef.current.position.z, currentZ, 0.08);
    });

    return (
        <group ref={groupRef}>
            <ambientLight intensity={0.5} />
            <pointLight position={[0, 0, 5]} intensity={1} color="#ffffff" />
            <pointLight position={[0, 5, -10]} intensity={2} color="#00ffff" />

            {items.map((item, i) => (
                <TechStrip key={i} item={item} theme={theme} />
            ))}
        </group>
    );
};

const TechStrip = ({ item }) => {
    const meshRef = useRef();

    // Calculate bar width based on level (scaled relative to total strip width of 4)
    // Max width 3.8 to fit inside 4
    const progressWidth = (item.level / 100) * 3.8;

    return (
        <group position={item.position}>
            <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>

                {/* Main Glass Strip */}
                <mesh ref={meshRef}>
                    <boxGeometry args={[4, 1.2, 0.1]} />
                    <meshPhysicalMaterial
                        color={'#111'}
                        roughness={0.2}
                        metalness={0.8}
                        transmission={0.5}
                        thickness={0.5}
                        clearcoat={1}
                        transparent
                        opacity={0.8}
                    />
                </mesh>

                {/* Progress Bar Background (Track) */}
                <mesh position={[0, -0.3, 0.06]}>
                    <planeGeometry args={[3.8, 0.15]} />
                    <meshBasicMaterial color="#333" />
                </mesh>

                {/* Progress Bar Fill */}
                {/* Position needs to be offset to start from left: x = -1.9 + width/2 */}
                <mesh position={[-1.9 + (progressWidth / 2), -0.3, 0.07]}>
                    <planeGeometry args={[progressWidth, 0.15]} />
                    <meshBasicMaterial color={item.color} toneMapped={false} />
                </mesh>

                {/* Outline Glow */}
                <mesh scale={[1.02, 1.1, 1]}>
                    <boxGeometry args={[4, 1.2, 0.08]} />
                    <meshBasicMaterial
                        color={item.color}
                        wireframe
                        transparent
                        opacity={0.2}
                    />
                </mesh>

                {/* Skill Name */}
                <Text
                    position={[-1.8, 0.2, 0.08]}
                    fontSize={0.35}
                    color={'#fff'}
                    anchorX="left"
                    anchorY="middle"
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                >
                    {item.name}
                </Text>

                {/* Percentage Text */}
                <Text
                    position={[1.8, 0.2, 0.08]}
                    fontSize={0.35}
                    color={item.color} // Match progress color
                    anchorX="right"
                    anchorY="middle"
                    font="https://fonts.gstatic.com/s/inter/v12/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hjp-Ek-_EeA.woff"
                >
                    {item.level}%
                </Text>
            </Float>
        </group>
    );
};

export default SkillsScene;
