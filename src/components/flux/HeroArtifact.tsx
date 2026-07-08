import { Suspense, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  Environment,
  Float,
  Lightformer,
  MeshTransmissionMaterial,
} from "@react-three/drei";
import * as THREE from "three";
import { useHydrated, useFinePointer, usePrefersReducedMotion } from "./useHydrated";

/**
 * A refracting glass artifact that sits behind the hero text. Real WebGL with
 * physically-based transmission, soft ambient light from lightformers, and a
 * slow rotation that leans toward the cursor. Client-only; degrades to nothing
 * (the canvas gradient background carries the hero) on touch / reduced-motion.
 */
function Artifact({ reactive }: { reactive: boolean }) {
  const mesh = useRef<THREE.Mesh>(null);
  const { pointer } = useThree();

  useFrame((_, delta) => {
    const m = mesh.current;
    if (!m) return;
    m.rotation.y += delta * 0.18;
    m.rotation.x += delta * 0.05;
    if (reactive) {
      const tx = pointer.y * 0.35;
      const ty = pointer.x * 0.35;
      m.rotation.x += (tx - m.rotation.x * 0) * 0; // keep spin, add lean below
      m.position.x += (pointer.x * 0.6 - m.position.x) * 0.04;
      m.position.y += (pointer.y * 0.4 - m.position.y) * 0.04;
      m.rotation.z += (ty * 0.2 - m.rotation.z) * 0.03;
    }
  });

  return (
    <Float speed={1.1} rotationIntensity={0.4} floatIntensity={0.8}>
      <mesh ref={mesh} scale={2.1}>
        <icosahedronGeometry args={[1, 0]} />
        <MeshTransmissionMaterial
          samples={6}
          thickness={0.9}
          chromaticAberration={0.5}
          anisotropy={0.3}
          roughness={0.05}
          transmission={1}
          ior={1.4}
          distortion={0.35}
          distortionScale={0.4}
          temporalDistortion={0.15}
          color="#bfe9f5"
          attenuationColor="#57c7e3"
          attenuationDistance={2.4}
        />
      </mesh>
    </Float>
  );
}

export function HeroArtifact({ className = "" }: { className?: string }) {
  const hydrated = useHydrated();
  const fine = useFinePointer();
  const reduce = usePrefersReducedMotion();

  // Only mount the WebGL scene where it will look and perform its best.
  if (!hydrated || !fine || reduce) return null;

  return (
    <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 6], fov: 42 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <Suspense fallback={null}>
          <ambientLight intensity={0.6} />
          <pointLight position={[6, 6, 6]} intensity={1.2} color="#8fd8ec" />
          <pointLight position={[-6, -3, 2]} intensity={0.6} color="#5b7cff" />
          <Artifact reactive />
          <Environment resolution={128}>
            <Lightformer
              intensity={2}
              position={[0, 3, 4]}
              scale={[8, 3, 1]}
              color="#dff4fb"
            />
            <Lightformer
              intensity={1.4}
              position={[-4, -2, -2]}
              scale={[6, 6, 1]}
              color="#57c7e3"
            />
            <Lightformer
              intensity={1}
              position={[4, 1, -3]}
              scale={[4, 4, 1]}
              color="#3b5bff"
            />
          </Environment>
        </Suspense>
      </Canvas>
    </div>
  );
}
