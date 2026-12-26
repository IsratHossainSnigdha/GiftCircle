import {
  Suspense,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  type RefObject,
} from "react";
import type { MotionValue } from "framer-motion";
import { ContactShadows } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ACESFilmicToneMapping,
  MathUtils,
  PerspectiveCamera,
  type Group,
  Vector3,
} from "three";
import { FloatingElements } from "./FloatingElements";
import { GiftBox } from "./GiftBox";
import { ParticleField } from "./ParticleField";

export interface GiftSceneProps {
  className?: string;
  transparent?: boolean;
  horizontalFraming?: number;
  mobileFov?: number;
  reducedMotion?: boolean;
  scrollProgress?: MotionValue<number>;
}

function CameraRig({
  horizontalFraming,
  mobileFov,
  reducedMotion,
  scrollProgress,
  sceneRef,
}: {
  horizontalFraming: number;
  mobileFov: number;
  reducedMotion: boolean;
  scrollProgress?: MotionValue<number>;
  sceneRef: RefObject<Group | null>;
}) {
  const { camera, pointer, size } = useThree();
  const targetPosition = useMemo(() => new Vector3(), []);
  const lookAt = useMemo(() => new Vector3(), []);
  const scenePosition = useMemo(() => new Vector3(), []);
  const screenPosition = useMemo(() => new Vector3(), []);
  const rayDirection = useMemo(() => new Vector3(), []);
  const heroScreenAnchor = useRef({ x: 0.72, y: 0.52 });
  const pointerPosition = useRef({ x: 0, y: 0 });
  const initialized = useRef(false);

  useEffect(() => {
    if (!scrollProgress) {
      return;
    }

    const updatePointer = (event: PointerEvent) => {
      pointerPosition.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointerPosition.current.y = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener("pointermove", updatePointer, { passive: true });
    return () => window.removeEventListener("pointermove", updatePointer);
  }, [scrollProgress]);

  useLayoutEffect(() => {
    if (initialized.current || !sceneRef.current) {
      return;
    }

    const portrait = size.width / Math.max(size.height, 1) < 0.82;
    const scrollDriven = Boolean(scrollProgress);
    const initialFov = portrait ? mobileFov : 36;
    sceneRef.current.position.set(
      scrollDriven ? (portrait ? 0 : 1.35) : 0,
      scrollDriven ? (portrait ? -3.7 : 0.05) : 0,
      0,
    );
    sceneRef.current.scale.setScalar(
      scrollDriven ? (portrait ? 0.64 : 0.72) : 1,
    );
    lookAt.set(portrait ? 0 : horizontalFraming, 1.35, 0);
    camera.position.set(
      portrait ? 3 : 4.25,
      portrait ? 3.6 : 3.05,
      portrait ? 10.2 : 7.8,
    );
    if (camera instanceof PerspectiveCamera) {
      camera.fov = initialFov;
      camera.updateProjectionMatrix();
    }
    camera.lookAt(lookAt);
    camera.updateMatrixWorld();
    const heroCenter = sceneRef.current.localToWorld(new Vector3(0, 1.08, 0));
    heroCenter.project(camera);
    heroScreenAnchor.current = {
      x: (heroCenter.x + 1) / 2 - (portrait ? 0 : 0.04),
      y: (1 - heroCenter.y) / 2,
    };
    initialized.current = true;
  }, [
    camera,
    horizontalFraming,
    lookAt,
    mobileFov,
    sceneRef,
    size.height,
    size.width,
  ]);

  useFrame((state, delta) => {
    const portrait = size.width / Math.max(size.height, 1) < 0.82;
    const compact = size.width < 1200;
    const scrollDriven = Boolean(scrollProgress);
    const progress = reducedMotion
      ? 0
      : MathUtils.clamp(scrollProgress?.get() ?? 0, 0, 1);
    const easedProgress = progress * progress * (3 - 2 * progress);
    const endFov = portrait ? 54 : compact ? 49 : 42;
    const fov = portrait
      ? MathUtils.lerp(mobileFov, endFov, easedProgress)
      : MathUtils.lerp(36, endFov, easedProgress);

    if (camera instanceof PerspectiveCamera && camera.fov !== fov) {
      camera.fov = MathUtils.damp(camera.fov, fov, 2.4, delta);
      camera.updateProjectionMatrix();
    }

    const pointerX = scrollProgress ? pointerPosition.current.x : pointer.x;
    const pointerY = scrollProgress ? pointerPosition.current.y : pointer.y;
    const cameraX = portrait ? 3 : 4.25;
    const cameraY = portrait ? 3.6 : 3.05;
    const cameraZ = portrait ? 10.2 : 7.8;
    const cameraTargetX = portrait ? 0 : horizontalFraming;
    lookAt.set(
      MathUtils.lerp(
        cameraTargetX,
        portrait ? 0 : compact ? 0.1 : 0.02,
        easedProgress,
      ),
      MathUtils.lerp(1.35, portrait ? 1.12 : compact ? 1.35 : 1.25, easedProgress),
      0,
    );
    targetPosition.set(
      MathUtils.lerp(
        cameraX,
        cameraX + (portrait ? 0.22 : compact ? 0 : -0.2),
        easedProgress,
      ) + pointerX * (portrait ? 0.16 : 0.28),
      MathUtils.lerp(
        cameraY,
        cameraY - (portrait ? 0.05 : 0.15),
        easedProgress,
      ) +
        pointerY * (portrait ? 0.12 : 0.2),
      MathUtils.lerp(
        cameraZ,
        cameraZ + (portrait ? 0.2 : compact ? 0.2 : 0),
        easedProgress,
      ),
    );
    camera.position.lerp(targetPosition, 1 - Math.exp(-delta * 2.2));
    camera.lookAt(lookAt);

    const scene = sceneRef.current;
    if (!scene) {
      return;
    }

    const animationSpeed = scrollDriven
      ? MathUtils.lerp(0.82, 1.18, easedProgress)
      : 1;
    const bob = !scrollDriven || reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 0.34 * animationSpeed) * 0.035;
    const initialScale = scrollDriven ? (portrait ? 0.64 : 0.72) : 1;
    const transition = MathUtils.smoothstep(progress, 0, 1);
    const targetX = MathUtils.lerp(
      heroScreenAnchor.current.x,
      portrait ? 0.36 : 0.24,
      transition,
    );

    screenPosition.set(
      targetX * 2 - 1,
      1 - heroScreenAnchor.current.y * 2,
      0.5,
    );
    camera.updateMatrixWorld();
    screenPosition.unproject(camera);
    rayDirection.copy(screenPosition).sub(camera.position).normalize();
    const sceneDepth = -camera.position.z / rayDirection.z;
    scenePosition
      .copy(camera.position)
      .addScaledVector(rayDirection, sceneDepth);
    scenePosition.y -= 1.08 * scene.scale.x;
    scenePosition.y += bob;

    scene.position.lerp(scenePosition, 1 - Math.exp(-delta * 3));
    scene.scale.setScalar(
      MathUtils.damp(
        scene.scale.x,
        scrollDriven
          ? MathUtils.lerp(initialScale, portrait ? 0.64 : 0.82, transition)
          : initialScale,
        3,
        delta,
      ),
    );
    scene.rotation.x = MathUtils.damp(
      scene.rotation.x,
      MathUtils.lerp(0, portrait ? -0.04 : -0.08, transition),
      3,
      delta,
    );
    scene.rotation.y =
      MathUtils.lerp(0, portrait ? 0.28 : 0.48, transition) +
      (!scrollDriven || reducedMotion
        ? 0
        : Math.sin(state.clock.elapsedTime * 0.24 * animationSpeed) * 0.025);
    scene.rotation.z = MathUtils.damp(
      scene.rotation.z,
      MathUtils.lerp(0, portrait ? 0 : 0.025, transition),
      3,
      delta,
    );

  });

  return null;
}

function SceneLighting() {
  return (
    <>
      <ambientLight intensity={0.55} />
      <hemisphereLight args={["#D8CCFF", "#160D2B", 1.15]} />
      <directionalLight
        color="#FFF2F8"
        intensity={2.6}
        position={[-3.5, 6.5, 5]}
      />
      <pointLight
        color="#B9A5FF"
        decay={2}
        distance={13}
        intensity={24}
        position={[4, 3.8, -3.5]}
      />
      <pointLight
        color="#F5B8D0"
        decay={2}
        distance={11}
        intensity={13}
        position={[-3.5, 2.2, 3.5]}
      />
      <spotLight
        angle={0.52}
        color="#7555E8"
        decay={2}
        distance={15}
        intensity={28}
        penumbra={0.8}
        position={[1.5, 6, -5]}
      />
    </>
  );
}

function SceneContents({
  transparent,
  horizontalFraming,
  mobileFov,
  reducedMotion,
  scrollProgress,
  sceneRef,
}: {
  transparent: boolean;
  horizontalFraming: number;
  mobileFov: number;
  reducedMotion: boolean;
  scrollProgress?: MotionValue<number>;
  sceneRef: RefObject<Group | null>;
}) {
  return (
    <>
      {!transparent && <color attach="background" args={["#160D2B"]} />}
      <fog attach="fog" args={["#160D2B", 9, 19]} />
      <CameraRig
        horizontalFraming={horizontalFraming}
        mobileFov={mobileFov}
        reducedMotion={reducedMotion}
        sceneRef={sceneRef}
        scrollProgress={scrollProgress}
      />
      <SceneLighting />

      <group ref={sceneRef}>
        <GiftBox animated animationPhase={0.2} position={[0, 0, 0]} />
        <FloatingElements />
        <ParticleField />

        <ContactShadows
          blur={2.2}
          color="#090611"
          far={3}
          frames={1}
          opacity={0.38}
          position={[0, -0.045, 0]}
          resolution={512}
          scale={18}
        />
      </group>
    </>
  );
}

export function GiftScene({
  className = "",
  transparent = false,
  horizontalFraming = 0,
  mobileFov = 36,
  reducedMotion = false,
  scrollProgress,
}: GiftSceneProps) {
  const sceneRef = useRef<Group>(null);

  return (
    <div
      aria-label="A softly floating GiftCircle composition with a wrapped gift, contribution coins, and ambient particles."
      aria-hidden={scrollProgress ? true : undefined}
      className={`relative h-full min-h-[32rem] w-full overflow-hidden ${
        transparent ? "bg-transparent" : "bg-midnight-purple"
      } ${className}`}
      role={scrollProgress ? undefined : "img"}
    >
      <Canvas
        camera={{ fov: 36, position: [4.25, 3.05, 7.8] }}
        dpr={[1, 1.5]}
        fallback={
          <div className="grid h-full min-h-[32rem] place-items-center bg-midnight-purple px-8 text-center text-off-white">
            <p className="max-w-md font-body text-sm leading-6 text-lavender">
              This 3D scene needs WebGL support, which is not available in this
              browser.
            </p>
          </div>
        }
        gl={{
          alpha: transparent,
          antialias: true,
          powerPreference: "high-performance",
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
        }}
      >
        <Suspense fallback={null}>
          <SceneContents
            horizontalFraming={horizontalFraming}
            mobileFov={mobileFov}
            reducedMotion={reducedMotion}
            sceneRef={sceneRef}
            scrollProgress={scrollProgress}
            transparent={transparent}
          />
        </Suspense>
      </Canvas>
    </div>
  );
}
