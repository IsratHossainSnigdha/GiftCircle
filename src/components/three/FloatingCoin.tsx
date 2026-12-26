import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import {
  ExtrudeGeometry,
  Shape,
  type Group,
} from "three";

type Position3 = [number, number, number];
export type CoinFinish = "champagne" | "gold" | "lavender";

export interface FloatingCoinProps {
  center: Position3;
  orbit: Position3;
  phase: number;
  speed: number;
  finish?: CoinFinish;
  scale?: number;
}

const finishes: Record<
  CoinFinish,
  { face: string; edge: string; emblem: string }
> = {
  champagne: {
    face: "#C8B89A",
    edge: "#F0E0C0",
    emblem: "#FFF5DF",
  },
  gold: {
    face: "#B89658",
    edge: "#E4CA91",
    emblem: "#FFF0C9",
  },
  lavender: {
    face: "#8D7AC8",
    edge: "#C7B7FF",
    emblem: "#F5B8D0",
  },
};

function createTokenGeometry() {
  const face = new Shape();
  face.absarc(0, 0, 0.27, 0, Math.PI * 2, false);
  face.closePath();

  const geometry = new ExtrudeGeometry(face, {
    bevelEnabled: true,
    bevelSegments: 4,
    bevelSize: 0.018,
    bevelThickness: 0.018,
    curveSegments: 64,
    depth: 0.075,
    steps: 1,
  });
  geometry.center();
  return geometry;
}

export function FloatingCoin({
  center,
  orbit,
  phase,
  speed,
  finish = "champagne",
  scale = 1,
}: FloatingCoinProps) {
  const groupRef = useRef<Group>(null);
  const tokenGeometry = useMemo(createTokenGeometry, []);
  const colors = finishes[finish];

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!group) {
      return;
    }

    const angle = clock.elapsedTime * speed + phase;
    group.position.set(
      center[0] + Math.cos(angle) * orbit[0],
      center[1] + Math.sin(angle) * orbit[1],
      center[2] + Math.sin(angle * 0.7) * orbit[2],
    );
    group.rotation.set(
      Math.sin(angle * 0.34) * 0.16,
      Math.sin(angle * 0.48) * 0.34,
      Math.cos(angle * 0.42) * 0.05,
    );
  });

  return (
    <group ref={groupRef} scale={scale}>
      <mesh castShadow geometry={tokenGeometry} receiveShadow>
        <meshPhysicalMaterial
          color={colors.face}
          clearcoat={0.52}
          clearcoatRoughness={0.25}
          metalness={0.82}
          roughness={0.24}
        />
      </mesh>

      <mesh position={[0, 0, 0.056]}>
        <torusGeometry args={[0.232, 0.012, 8, 56]} />
        <meshStandardMaterial
          color={colors.edge}
          metalness={0.86}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0, 0.057]}>
        <torusGeometry args={[0.153, 0.006, 8, 48]} />
        <meshStandardMaterial
          color={colors.edge}
          metalness={0.8}
          roughness={0.24}
        />
      </mesh>
      <mesh position={[0, 0, -0.056]} rotation={[Math.PI, 0, 0]}>
        <torusGeometry args={[0.232, 0.012, 8, 56]} />
        <meshStandardMaterial
          color={colors.edge}
          metalness={0.86}
          roughness={0.2}
        />
      </mesh>

      <mesh position={[0, 0, 0.066]}>
        <octahedronGeometry args={[0.052, 0]} />
        <meshPhysicalMaterial
          color={colors.emblem}
          clearcoat={0.42}
          metalness={0.74}
          roughness={0.2}
        />
      </mesh>
      <mesh position={[0, 0.112, 0.065]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial
          color={colors.emblem}
          metalness={0.76}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[-0.097, -0.056, 0.065]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial
          color={colors.emblem}
          metalness={0.76}
          roughness={0.22}
        />
      </mesh>
      <mesh position={[0.097, -0.056, 0.065]}>
        <sphereGeometry args={[0.018, 12, 12]} />
        <meshStandardMaterial
          color={colors.emblem}
          metalness={0.76}
          roughness={0.22}
        />
      </mesh>
    </group>
  );
}
