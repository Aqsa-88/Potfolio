import { Canvas } from '@react-three/fiber';
import { Environment, OrbitControls } from '@react-three/drei';
import Shapes from './Shapes';
import { Suspense } from 'react';

const Background3D = () => {
    return (
        <div className="absolute inset-0 pointer-events-none z-0">
            <Canvas camera={{ position: [0, 0, 5], fov: 75 }}>
                <Suspense fallback={null}>
                    {/* Lighting */}
                    <ambientLight intensity={0.5} />
                    <directionalLight position={[10, 10, 5]} intensity={1} />
                    <pointLight position={[-10, -10, -5]} color="red" intensity={0.5} />

                    {/* Environment for reflections */}
                    <Environment preset="city" />

                    {/* 3D Content */}
                    <Shapes />

                    {/* Interaction (optional, keeping it subtle so it doesn't hijack scroll) */}
                    {/* <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.5} /> */}
                </Suspense>
            </Canvas>
        </div>
    );
};

export default Background3D;
