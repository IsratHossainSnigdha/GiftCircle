import { useRef } from "react";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import type { Group } from "three";
import { GiftRibbon } from "./GiftRibbon";

export type GiftBoxPalette = "midnight" | "lavender" | "pink";
type Position3 = [number, number, number];

export interface GiftBoxProps {
  palette?: GiftBoxPalette;
  position?: Position3;
  rotation?: Position3;
  scale?: number;
  animated?: boolean;
  animationPhase?: number;
}

const palettes: Record<
  GiftBoxPalette,
  { body: string; lid: string; trim: string; ribbon: string; bow: string }
> = {
  midnight: {
    body: "#38284F",
    lid: "#4A3568",
    trim: "#7555E8",
    ribbon: "#B9A5FF",
    bow: "#F5B8D0",
  },
  lavender: {
    body: "#74619E",
    lid: "#9681C7",
    trim: "#D9CEFF",
    ribbon: "#F5B8D0",
    bow: "#FAF8FF",
  },
  pink: {
    body: "#70445D",
    lid: "#98627D",
    trim: "#D9A5BC",
    ribbon: "#7555E8",
    bow: "#B9A5FF",
  },
};

export function GiftBox({
  palette = "midnight",
  position = [0, 0, 0],
  rotation = [0, 0, 0],
  scale = 1,
  animated = false,
  animationPhase = 0,
}: GiftBoxProps) {
  const groupRef = useRef<Group>(null);
  const colors = palettes[palette];

  useFrame(({ clock }) => {
    const group = groupRef.current;
    if (!animated || !group) {
      return;
    }

    const time = clock.elapsedTime + animationPhase;
    group.position.y = position[1] + Math.sin(time * 0.72) * 0.055;
    group.rotation.y = rotation[1] + Math.sin(time * 0.28) * 0.035;
  });

  return (
    <group
      ref={groupRef}
      position={position}
      rotation={rotation}
      scale={scale}
    >
      <RoundedBox
        args={[2.65, 1.38, 2.18]}
        castShadow
        position={[0, 0.79, 0]}
        radius={0.085}
        receiveShadow
        smoothness={5}
      >
        <meshPhysicalMaterial
          color={colors.body}
          clearcoat={0.24}
          clearcoatRoughness={0.38}
          metalness={0.12}
          roughness={0.34}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.5, 0.04, 2.03]}
        castShadow
        position={[0, 0.17, 0]}
        radius={0.018}
        smoothness={3}
      >
        <meshStandardMaterial
          color={colors.trim}
          metalness={0.48}
          roughness={0.34}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.78, 0.34, 2.3]}
        castShadow
        position={[0, 1.59, 0]}
        radius={0.08}
        receiveShadow
        smoothness={5}
      >
        <meshPhysicalMaterial
          color={colors.lid}
          clearcoat={0.32}
          clearcoatRoughness={0.3}
          metalness={0.16}
          roughness={0.3}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.67, 0.025, 2.19]}
        castShadow
        position={[0, 1.43, 0]}
        radius={0.012}
        smoothness={3}
      >
        <meshStandardMaterial
          color={colors.trim}
          metalness={0.42}
          roughness={0.36}
        />
      </RoundedBox>
      <GiftRibbon ribbonColor={colors.ribbon} bowColor={colors.bow} />
    </group>
  );
}
