import { Float } from "@react-three/drei";
import { FloatingCoin } from "./FloatingCoin";
import { GiftBox } from "./GiftBox";

export function FloatingElements() {
  return (
    <group>
      <GiftBox
        animated
        animationPhase={1.4}
        palette="lavender"
        position={[-2.35, 1.35, -0.45]}
        rotation={[0.08, -0.32, -0.1]}
        scale={0.38}
      />
      <GiftBox
        animated
        animationPhase={3.1}
        palette="pink"
        position={[2.35, 2.15, -1.05]}
        rotation={[-0.08, 0.44, 0.08]}
        scale={0.32}
      />

      <FloatingCoin
        center={[-2.15, 2.55, 0.45]}
        orbit={[0.2, 0.32, 0.22]}
        finish="champagne"
        phase={0.5}
        scale={0.76}
        speed={0.32}
      />
      <FloatingCoin
        center={[2.05, 1.05, 0.25]}
        orbit={[0.24, 0.38, 0.18]}
        finish="lavender"
        phase={2.4}
        scale={0.88}
        speed={0.27}
      />
      <FloatingCoin
        center={[0.1, 3.2, -1.55]}
        orbit={[0.36, 0.14, 0.2]}
        finish="gold"
        phase={4.2}
        scale={0.62}
        speed={0.22}
      />

      <Float
        floatIntensity={0.28}
        rotationIntensity={0.35}
        speed={0.7}
      >
        <mesh position={[-3.05, 3.15, -1.65]} rotation={[0.7, 0.25, 0.8]}>
          <torusGeometry args={[0.22, 0.008, 8, 40]} />
          <meshBasicMaterial
            color="#B9A5FF"
            opacity={0.5}
            toneMapped={false}
            transparent
          />
        </mesh>
      </Float>
      <Float
        floatIntensity={0.2}
        rotationIntensity={0.25}
        speed={0.9}
      >
        <mesh position={[3.02, 0.95, -0.8]} rotation={[0.4, 0.7, 0.2]}>
          <octahedronGeometry args={[0.12, 0]} />
          <meshPhysicalMaterial
            color="#F5B8D0"
            emissive="#7555E8"
            emissiveIntensity={0.16}
            metalness={0.55}
            roughness={0.28}
          />
        </mesh>
      </Float>
    </group>
  );
}
