import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Object3D, type InstancedMesh } from "three";

const PARTICLES_PER_RING = 16;
const RING_COUNT = 2;
const PARTICLE_COUNT = PARTICLES_PER_RING * RING_COUNT;

interface Particle {
  base: [number, number, number];
  phase: number;
  drift: number;
  size: number;
}

function seededValue(index: number, salt: number) {
  const value = Math.sin((index + 1) * 127.1 + salt * 311.7) * 43758.5453;
  return value - Math.floor(value);
}

export function ParticleField() {
  const meshRef = useRef<InstancedMesh>(null);
  const dummy = useMemo(() => new Object3D(), []);
  const particles = useMemo<Particle[]>(
    () => {
      return Array.from({ length: PARTICLE_COUNT }, (_, index) => {
        const ring = index % RING_COUNT;
        const point = Math.floor(index / RING_COUNT);
        const angle =
          (point / PARTICLES_PER_RING) * Math.PI * 2 + ring * 0.14;
        const jitter = seededValue(index, 1) - 0.5;
        const base: Particle["base"] = [
          Math.cos(angle) * (3.45 + ring * 0.48) + jitter * 0.12,
          2.2 + Math.sin(angle) * (1.8 + ring * 0.34) + jitter * 0.1,
          -2.45 - ring * 0.42 + (seededValue(index, 2) - 0.5) * 0.2,
        ];

        return {
          base,
          phase: seededValue(index, 3) * Math.PI * 2,
          drift: 0.05 + seededValue(index, 4) * 0.08,
          size: 0.014 + seededValue(index, 5) * 0.02,
        };
      });
    },
    [],
  );

  useFrame(({ clock }) => {
    const mesh = meshRef.current;
    if (!mesh) {
      return;
    }

    const time = clock.elapsedTime;
    particles.forEach((particle, index) => {
      const sway = time * (0.24 + particle.drift) + particle.phase;
      dummy.position.set(
        particle.base[0] + Math.sin(sway) * particle.drift,
        particle.base[1] + Math.sin(sway * 0.8) * particle.drift * 0.75,
        particle.base[2] + Math.cos(sway * 0.6) * particle.drift,
      );
      const twinkle = 0.8 + Math.sin(sway * 1.8) * 0.2;
      dummy.scale.setScalar(particle.size * twinkle);
      dummy.rotation.set(sway, sway * 0.7, 0);
      dummy.updateMatrix();
      mesh.setMatrixAt(index, dummy.matrix);
    });

    mesh.instanceMatrix.needsUpdate = true;
  });

  return (
    <instancedMesh
      ref={meshRef}
      args={[undefined, undefined, particles.length]}
      frustumCulled={false}
    >
      <sphereGeometry args={[1, 8, 8]} />
      <meshBasicMaterial
        color="#B9A5FF"
        depthWrite={false}
        opacity={0.82}
        toneMapped={false}
        transparent
      />
    </instancedMesh>
  );
}
