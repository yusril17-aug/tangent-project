"use client";

import { Canvas } from "@react-three/fiber";
import { OrbitControls, Environment, Float } from "@react-three/drei";
import { Suspense } from "react";

/** Industrial geometric cluster — abstract machine-like sculpture */
function IndustrialGeometry() {
  return (
    <Float
      speed={1.5}
      rotationIntensity={0.4}
      floatIntensity={0.3}
      floatingRange={[-0.05, 0.05]}
    >
      <group rotation={[0.3, 0.4, 0]}>
        {/* Core block */}
        <mesh position={[0, 0, 0]} castShadow>
          <boxGeometry args={[1.6, 1.6, 1.6]} />
          <meshStandardMaterial
            color="#1D1807"
            metalness={0.85}
            roughness={0.2}
          />
        </mesh>

        {/* Top piston cylinder */}
        <mesh position={[0, 1.4, 0]} castShadow>
          <cylinderGeometry args={[0.3, 0.35, 1, 32]} />
          <meshStandardMaterial
            color="#D82626"
            metalness={0.9}
            roughness={0.15}
          />
        </mesh>

        {/* Side arm — right */}
        <mesh position={[1.3, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.2, 0.25, 1.2, 32]} />
          <meshStandardMaterial
            color="#F4F2F1"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Side arm — left */}
        <mesh position={[-1.3, 0, 0]} rotation={[0, 0, Math.PI / 2]} castShadow>
          <cylinderGeometry args={[0.2, 0.25, 1.2, 32]} />
          <meshStandardMaterial
            color="#F4F2F1"
            metalness={0.7}
            roughness={0.3}
          />
        </mesh>

        {/* Front plate */}
        <mesh position={[0, 0, 1]} castShadow>
          <boxGeometry args={[1.2, 1.2, 0.15]} />
          <meshStandardMaterial
            color="#D82626"
            metalness={0.6}
            roughness={0.35}
          />
        </mesh>

        {/* Sphere joint bottom */}
        <mesh position={[0, -1.2, 0]} castShadow>
          <sphereGeometry args={[0.4, 32, 32]} />
          <meshStandardMaterial
            color="#1D1807"
            metalness={0.95}
            roughness={0.1}
          />
        </mesh>

        {/* Small accent rings */}
        <mesh position={[0, 1.95, 0]} castShadow>
          <torusGeometry args={[0.25, 0.06, 16, 32]} />
          <meshStandardMaterial
            color="#EBDCD2"
            metalness={0.5}
            roughness={0.4}
          />
        </mesh>

        {/* Corner accent cubes */}
        {[
          [0.9, 0.9, 0.9],
          [-0.9, 0.9, 0.9],
          [0.9, -0.9, 0.9],
          [-0.9, -0.9, 0.9],
        ].map((pos, i) => (
          <mesh key={i} position={pos as [number, number, number]} castShadow>
            <boxGeometry args={[0.2, 0.2, 0.2]} />
            <meshStandardMaterial
              color="#EBDCD2"
              metalness={0.6}
              roughness={0.3}
            />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

/** Loading fallback inside Canvas */
function SceneLoader() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#1D1807" wireframe />
    </mesh>
  );
}

export function Scene() {
  return (
    <Canvas
      camera={{ position: [4, 3, 5], fov: 40 }}
      style={{ width: "100%", height: "100%" }}
      gl={{ antialias: true, alpha: true }}
    >
      {/* Lighting — studio retro setup */}
      <ambientLight intensity={0.4} />
      <directionalLight
        position={[5, 8, 5]}
        intensity={1.8}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
      />
      <directionalLight position={[-3, 2, -5]} intensity={0.5} color="#D82626" />
      <pointLight position={[0, -3, 3]} intensity={0.6} color="#EBDCD2" />

      <Suspense fallback={<SceneLoader />}>
        <IndustrialGeometry />
        <Environment preset="studio" />
      </Suspense>

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={1.2}
        minPolarAngle={Math.PI / 4}
        maxPolarAngle={Math.PI / 1.8}
      />
    </Canvas>
  );
}
