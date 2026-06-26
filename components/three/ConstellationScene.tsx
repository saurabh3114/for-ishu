"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Stars } from "@react-three/drei";
import { useMemo, useRef } from "react";
import * as THREE from "three";




function StarField() {
    const pointsRef = useRef<THREE.Points>(null);
    const positions = useMemo(() => {
        const arr = new Float32Array(600 * 3);
        for (let i = 0; i < 600; i++) {
            const angle = (i / 600) * Math.PI * 2;
            const radius = 0.7 + (i % 9) * 0.18;
            arr[i * 3] = Math.sin(angle) * radius + ((i % 11) - 5) * 0.08;
            arr[i * 3 + 1] = ((i * 37) % 17 - 8.5) * 0.25;
            arr[i * 3 + 2] = Math.cos(angle) * radius + ((i % 7) - 3) * 0.06;
        }
        return arr;
    }, []);

    useFrame(({ clock }) => {
        if (pointsRef.current) {
            pointsRef.current.rotation.y = clock.getElapsedTime() * 0.02;
        }
    });

    return (
        <points ref={pointsRef}>
            <bufferGeometry>
                <bufferAttribute attach="attributes-position" count={positions.length / 3} array={positions} itemSize={3} />
            </bufferGeometry>
            <pointsMaterial size={0.08} color="#f6d6ff" transparent opacity={0.75} sizeAttenuation />
        </points>
    );
}

function HeartGlow() {
    const mesh = useRef<THREE.Mesh>(null);

    useFrame(({ clock }) => {
        if (mesh.current) {
            mesh.current.rotation.y = clock.getElapsedTime() * 0.4;
            mesh.current.scale.setScalar(1 + Math.sin(clock.getElapsedTime() * 1.8) * 0.06);
        }
    });

    return (
        <mesh ref={mesh} position={[0, 1.1, 0]}>
            <torusKnotGeometry args={[0.75, 0.22, 128, 26]} />
            <meshStandardMaterial emissive="#ff97db" emissiveIntensity={1.3} metalness={0.3} roughness={0.4} color="#fe8cdb" transparent opacity={0.88} />
        </mesh>
    );
}

export function ConstellationScene() {
    return (
        <div className="relative h-[420px] w-full overflow-hidden rounded-[36px] border border-white/10 bg-midnight/80 shadow-soft backdrop-blur-2xl">
            <Canvas camera={{ position: [0, 1.2, 7], fov: 45 }}>
                <ambientLight intensity={0.45} />
                <directionalLight color="#ff9cf9" intensity={0.8} position={[3, 4, 2]} />
                <directionalLight color="#7da9ff" intensity={0.5} position={[-3, -1, -2]} />
                <StarField />
                <Stars radius={80} depth={30} count={300} factor={6} fade speed={1} saturation={0.4} />
                <HeartGlow />
                {/* OrbitControls removed to avoid undefined export/runtime issues */}

            </Canvas>
            <div className="pointer-events-none absolute inset-x-0 bottom-6 mx-auto w-fit rounded-full bg-white/5 px-5 py-2 text-xs uppercase tracking-[0.35em] text-white/80 backdrop-blur">
                Promises glowing in the starfield
            </div>
        </div>
    );
}
