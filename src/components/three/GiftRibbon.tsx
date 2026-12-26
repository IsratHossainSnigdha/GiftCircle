import { useMemo } from "react";
import { RoundedBox } from "@react-three/drei";
import {
  BufferGeometry,
  CatmullRomCurve3,
  DoubleSide,
  ExtrudeGeometry,
  Float32BufferAttribute,
  Shape,
  Vector3,
} from "three";

export interface GiftRibbonProps {
  ribbonColor?: string;
  bowColor?: string;
}

function createBowLoopGeometry(side: -1 | 1) {
  const points =
    side === 1
      ? [
          [0.12, 0.02, 0.03],
          [0.34, 0.25, 0.13],
          [0.73, 0.41, 0.06],
          [1.02, 0.27, -0.13],
          [1.06, 0.02, -0.22],
          [0.82, -0.15, -0.05],
          [0.49, -0.15, 0.19],
          [0.14, -0.02, 0.3],
        ]
      : [
          [-0.12, 0.02, 0.03],
          [-0.33, 0.27, 0.12],
          [-0.76, 0.38, 0],
          [-1.04, 0.2, -0.15],
          [-1, -0.04, -0.23],
          [-0.78, -0.17, -0.04],
          [-0.46, -0.13, 0.21],
          [-0.14, -0.015, 0.32],
        ];
  const curve = new CatmullRomCurve3(
    points.map(([x, y, z]) => new Vector3(x * 0.8, y * 0.8, z * 0.8)),
    false,
    "centripetal",
  );
  const segments = 72;
  const widthSegments = 10;
  const columns = widthSegments + 1;
  const layerSize = (segments + 1) * columns;
  const positions = new Float32Array(layerSize * 2 * 3);
  const uvs = new Float32Array(layerSize * 2 * 2);
  const indices: number[] = [];
  const tangent = new Vector3();
  const center = new Vector3();
  const widthDirection = new Vector3();
  const surfaceNormal = new Vector3();
  const referenceNormal = new Vector3(0, 0, 1);

  for (let row = 0; row <= segments; row += 1) {
    const u = row / segments;
    curve.getPointAt(u, center);
    curve.getTangentAt(u, tangent).normalize();
    widthDirection.crossVectors(referenceNormal, tangent).normalize();
    const twist =
      Math.sin(u * Math.PI * 2 + side * 0.35) * 0.26 +
      Math.sin(u * Math.PI) * 0.34;
    widthDirection.applyAxisAngle(tangent, twist).normalize();
    surfaceNormal.crossVectors(tangent, widthDirection).normalize();

    const pinch = 0.34 + 0.66 * Math.sin(Math.PI * u) ** 0.72;

    for (let column = 0; column <= widthSegments; column += 1) {
      const v = (column / widthSegments) * 2 - 1;
      const index = row * columns + column;
      const fullness = Math.sin(Math.PI * u);
      const crown = Math.cos((v * Math.PI) / 2) * fullness * 0.025;
      const fold =
        Math.sin(v * Math.PI * 2.5 + u * Math.PI * 3) *
        Math.sin(Math.PI * u) *
        0.004;
      const relief = crown + fold;
      const ribbonPoint = center
        .clone()
        .addScaledVector(widthDirection, v * 0.224 * pinch)
        .addScaledVector(surfaceNormal, relief);
      const front = ribbonPoint
        .clone()
        .addScaledVector(surfaceNormal, 0.014);
      const back = ribbonPoint
        .clone()
        .addScaledVector(surfaceNormal, -0.014);

      positions.set(front.toArray(), index * 3);
      positions.set(back.toArray(), (index + layerSize) * 3);
      uvs.set([u, column / widthSegments], index * 2);
      uvs.set([u, column / widthSegments], (index + layerSize) * 2);
    }
  }

  for (let row = 0; row < segments; row += 1) {
    for (let column = 0; column < widthSegments; column += 1) {
      const a = row * columns + column;
      const b = (row + 1) * columns + column;
      const c = b + 1;
      const d = a + 1;
      indices.push(a, b, d, b, c, d);
      indices.push(
        a + layerSize,
        d + layerSize,
        b + layerSize,
        b + layerSize,
        d + layerSize,
        c + layerSize,
      );
    }
  }

  for (let row = 0; row < segments; row += 1) {
    for (const column of [0, widthSegments]) {
      const front = row * columns + column;
      const nextFront = (row + 1) * columns + column;
      const back = front + layerSize;
      const nextBack = nextFront + layerSize;
      indices.push(front, back, nextFront, nextFront, back, nextBack);
    }
  }

  for (const row of [0, segments]) {
    for (let column = 0; column < widthSegments; column += 1) {
      const front = row * columns + column;
      const nextFront = front + 1;
      const back = front + layerSize;
      const nextBack = nextFront + layerSize;
      indices.push(front, nextFront, back, nextFront, nextBack, back);
    }
  }

  const geometry = new BufferGeometry();
  geometry.setAttribute("position", new Float32BufferAttribute(positions, 3));
  geometry.setAttribute("uv", new Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  geometry.computeBoundingSphere();
  return geometry;
}

function createRibbonTailGeometry() {
  const tail = new Shape();
  tail.moveTo(-0.12, 0.18);
  tail.bezierCurveTo(-0.2, -0.05, -0.16, -0.36, -0.17, -0.57);
  tail.lineTo(0, -0.45);
  tail.lineTo(0.16, -0.58);
  tail.bezierCurveTo(0.18, -0.28, 0.2, -0.03, 0.12, 0.18);
  tail.closePath();

  return new ExtrudeGeometry(tail, {
    bevelEnabled: true,
    bevelSegments: 2,
    bevelSize: 0.018,
    bevelThickness: 0.012,
    curveSegments: 16,
    depth: 0.055,
    steps: 1,
  });
}

export function GiftRibbon({
  ribbonColor = "#B9A5FF",
  bowColor = "#F5B8D0",
}: GiftRibbonProps) {
  const leftLoopGeometry = useMemo(() => createBowLoopGeometry(-1), []);
  const rightLoopGeometry = useMemo(() => createBowLoopGeometry(1), []);
  const tailGeometry = useMemo(createRibbonTailGeometry, []);

  return (
    <group>
      <RoundedBox
        args={[0.36, 1.68, 0.045]}
        castShadow
        position={[0, 0.96, 1.19]}
        radius={0.025}
        receiveShadow
        smoothness={3}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.36, 1.68, 0.045]}
        castShadow
        position={[0, 0.96, -1.19]}
        radius={0.025}
        receiveShadow
        smoothness={3}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.045, 1.68, 0.36]}
        castShadow
        position={[1.4, 0.96, 0]}
        radius={0.025}
        receiveShadow
        smoothness={3}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.045, 1.68, 0.36]}
        castShadow
        position={[-1.4, 0.96, 0]}
        radius={0.025}
        receiveShadow
        smoothness={3}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.36, 0.055, 2.38]}
        castShadow
        position={[0, 1.81, 0]}
        radius={0.025}
        receiveShadow
        smoothness={3}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.78, 0.06, 0.36]}
        castShadow
        position={[0, 1.825, 0]}
        radius={0.025}
        receiveShadow
        smoothness={3}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
        />
      </RoundedBox>

      <mesh
        castShadow
        geometry={leftLoopGeometry}
        position={[0, 2.02, 0.18]}
        rotation={[-0.06, -0.12, -0.04]}
      >
        <meshPhysicalMaterial
          color={bowColor}
          clearcoat={0.3}
          clearcoatRoughness={0.36}
          metalness={0.025}
          roughness={0.38}
          sheen={0.9}
          sheenColor="#FFF1FA"
          sheenRoughness={0.32}
          side={DoubleSide}
        />
      </mesh>
      <mesh
        castShadow
        geometry={rightLoopGeometry}
        position={[0, 2.02, 0.18]}
        rotation={[0.08, 0.1, 0.06]}
      >
        <meshPhysicalMaterial
          color={bowColor}
          clearcoat={0.3}
          clearcoatRoughness={0.36}
          metalness={0.025}
          roughness={0.38}
          sheen={0.9}
          sheenColor="#FFF1FA"
          sheenRoughness={0.32}
          side={DoubleSide}
        />
      </mesh>

      <mesh
        castShadow
        geometry={tailGeometry}
        position={[-0.12, 1.96, 0.29]}
        rotation={[0.1, -0.08, -0.19]}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
          side={DoubleSide}
        />
      </mesh>
      <mesh
        castShadow
        geometry={tailGeometry}
        position={[0.14, 1.96, 0.27]}
        rotation={[-0.08, 0.12, 0.16]}
        scale={[0.86, 0.88, 1]}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.8}
          clearcoatRoughness={0.22}
          metalness={0.18}
          roughness={0.28}
          side={DoubleSide}
        />
      </mesh>

      <RoundedBox
        args={[0.32, 0.17, 0.25]}
        castShadow
        position={[0, 2.025, 0.34]}
        radius={0.045}
        smoothness={4}
      >
        <meshPhysicalMaterial
          color={bowColor}
          clearcoat={0.38}
          clearcoatRoughness={0.32}
          metalness={0.04}
          roughness={0.36}
          sheen={0.75}
          sheenColor="#FFF1FA"
          sheenRoughness={0.35}
        />
      </RoundedBox>
      <RoundedBox
        args={[0.045, 0.16, 0.02]}
        position={[0, 2.025, 0.476]}
        radius={0.012}
        smoothness={3}
      >
        <meshPhysicalMaterial
          color={ribbonColor}
          clearcoat={0.45}
          clearcoatRoughness={0.3}
          metalness={0.06}
          roughness={0.34}
          sheen={0.7}
          sheenColor="#F5EEFF"
          sheenRoughness={0.36}
        />
      </RoundedBox>
    </group>
  );
}
