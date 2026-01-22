import { useRef, useState } from 'react';
import { useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sphere } from '@react-three/drei';

const Shapes = () => {
    return (
        <>
            {/* Floating Sphere 1 (Left/Designer Side) - Warm/Yellow tone */}
            <Float speed={4} rotationIntensity={1} floatIntensity={2}>
                <Sphere args={[1, 100, 200]} position={[-2, 1, 0]} scale={2}>
                    <MeshDistortMaterial
                        color="#FBBF24" // Tailwind yellow-400
                        attach="material"
                        distort={0.5}
                        speed={2}
                        roughness={0.2}
                        metalness={0.8}
                    />
                </Sphere>
            </Float>

            {/* Floating Sphere 2 (Right/Coder Side) - Cool/Blue tone */}
            <Float speed={3} rotationIntensity={1.5} floatIntensity={2}>
                <Sphere args={[1, 100, 200]} position={[2, -1, -2]} scale={1.8}>
                    <MeshDistortMaterial
                        color="#3B82F6" // Tailwind blue-500
                        attach="material"
                        distort={0.4}
                        speed={1.5}
                        roughness={0.2}
                        metalness={0.8}
                    />
                </Sphere>
            </Float>

            {/* Smaller particles/shapes */}
            <Float speed={2} rotationIntensity={2} floatIntensity={1}>
                <mesh position={[1, 2, -1]} scale={0.5}>
                    <torusGeometry args={[0.5, 0.2, 16, 100]} />
                    <meshStandardMaterial color="#A855F7" roughness={0} metalness={1} />
                </mesh>
            </Float>
        </>
    );
};

export default Shapes;
