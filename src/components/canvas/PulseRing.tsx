'use client';

import { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Billboard } from '@react-three/drei';
import * as THREE from 'three';

interface PulseRingProps {
    radius: number;   // radius of the body the ring surrounds
    color: string;
    boost?: boolean;  // brighter while the pointer is over the body
}

/**
 * A soft ring that expands and fades around a clickable body, like a sonar ping,
 * so it is obvious (also on touch screens, where there is no hover) that it can
 * be clicked. Always faces the camera and is skipped by raycasting, so it can
 * never intercept a click meant for the planet or a moon.
 */
export default function PulseRing({ radius, color, boost = false }: PulseRingProps) {
    const ringRef = useRef<THREE.Mesh>(null);
    const matRef = useRef<THREE.MeshBasicMaterial>(null);

    const reduceMotion = useMemo(
        () => typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches,
        [],
    );

    useFrame((state) => {
        if (!ringRef.current || !matRef.current) return;
        const strength = boost ? 1 : 0.7;
        if (reduceMotion) {
            // No movement: a faint static ring still marks the planet as clickable.
            ringRef.current.scale.setScalar(1.3);
            matRef.current.opacity = 0.35 * strength;
            return;
        }
        const phase = (state.clock.getElapsedTime() % 2.4) / 2.4; // 0 → 1, repeating
        ringRef.current.scale.setScalar(1.1 + phase * 0.6);
        matRef.current.opacity = 0.7 * strength * (1 - phase);
    });

    return (
        <Billboard>
            <mesh ref={ringRef} raycast={() => null}>
                <ringGeometry args={[radius, radius * 1.07, 64]} />
                <meshBasicMaterial
                    ref={matRef}
                    color={color}
                    transparent
                    opacity={0}
                    depthWrite={false}
                    toneMapped={false}
                    blending={THREE.AdditiveBlending}
                    side={THREE.DoubleSide}
                />
            </mesh>
        </Billboard>
    );
}
