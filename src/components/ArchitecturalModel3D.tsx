"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import * as THREE from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import Image from "next/image";
import { Sun, Sunset, Moon, Compass } from "lucide-react";

type LightingMode = "day" | "golden" | "night";
type CameraPresetKey = "overview" | "gate" | "clubhouse" | "villas";

interface CameraPreset {
  label: string;
  position: [number, number, number];
  target: [number, number, number];
}

const CAMERA_PRESETS: Record<CameraPresetKey, CameraPreset> = {
  overview: {
    label: "Overview",
    position: [13.5, 9.5, 13.5],
    target: [0, 0.4, 0],
  },
  gate: {
    label: "Entrance Gate",
    position: [0.6, 2.7, 10.6],
    target: [0, 0.9, 4.2],
  },
  clubhouse: {
    label: "Clubhouse",
    position: [9.4, 4.2, 6.2],
    target: [4.8, 0.5, 1.4],
  },
  villas: {
    label: "Villas",
    position: [-7.2, 4.4, 6.4],
    target: [-2.8, 0.7, -1.2],
  },
};

const LIGHTING_CONFIG: Record<
  LightingMode,
  {
    label: string;
    bg: string;
    ambientIntensity: number;
    ambientColor: string;
    sunPosition: [number, number, number];
    sunIntensity: number;
    sunColor: string;
    hemiSky: string;
    hemiGround: string;
    hemiIntensity: number;
    windowEmissive: string;
    windowEmissiveIntensity: number;
    archGlowIntensity: number;
  }
> = {
  day: {
    label: "Day",
    bg: "#F7F2EC",
    ambientIntensity: 0.72,
    ambientColor: "#FFFDF9",
    sunPosition: [12, 16, 10],
    sunIntensity: 1.55,
    sunColor: "#FFF9F0",
    hemiSky: "#FFFDF9",
    hemiGround: "#DCD2C6",
    hemiIntensity: 0.65,
    windowEmissive: "#2D2824",
    windowEmissiveIntensity: 0,
    archGlowIntensity: 0.08,
  },
  golden: {
    label: "Golden Hour",
    bg: "#F1E5D6",
    ambientIntensity: 0.55,
    ambientColor: "#FFE8CF",
    sunPosition: [-14, 5.8, 9],
    sunIntensity: 1.85,
    sunColor: "#FFB673",
    hemiSky: "#FFD8B0",
    hemiGround: "#B79B82",
    hemiIntensity: 0.55,
    windowEmissive: "#F2B872",
    windowEmissiveIntensity: 0.45,
    archGlowIntensity: 0.45,
  },
  night: {
    label: "Night",
    bg: "#23201D",
    ambientIntensity: 0.28,
    ambientColor: "#9BAEC4",
    sunPosition: [-10, 14, -8],
    sunIntensity: 0.55,
    sunColor: "#9AB2CC",
    hemiSky: "#434E5E",
    hemiGround: "#1F1C19",
    hemiIntensity: 0.4,
    windowEmissive: "#F5C482",
    windowEmissiveIntensity: 1.45,
    archGlowIntensity: 1.65,
  },
};

function CameraRig({
  preset,
  userInteractingRef,
}: {
  preset: CameraPresetKey;
  userInteractingRef: React.MutableRefObject<boolean>;
}) {
  const { camera } = useThree();
  const controlsRef = useRef<OrbitControlsImpl | null>(null);
  const animatingRef = useRef(true);
  const targetPos = useMemo(() => new THREE.Vector3(), []);
  const targetLook = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    const cfg = CAMERA_PRESETS[preset];
    targetPos.set(...cfg.position);
    targetLook.set(...cfg.target);
    animatingRef.current = true;
  }, [preset, targetPos, targetLook]);

  useFrame((_, delta) => {
    if (!controlsRef.current) return;
    if (userInteractingRef.current) {
      animatingRef.current = false;
      return;
    }
    if (!animatingRef.current) return;

    const alpha = 1 - Math.exp(-delta * 4.5);
    camera.position.lerp(targetPos, alpha);
    controlsRef.current.target.lerp(targetLook, alpha);
    controlsRef.current.update();

    if (
      camera.position.distanceTo(targetPos) < 0.03 &&
      controlsRef.current.target.distanceTo(targetLook) < 0.03
    ) {
      animatingRef.current = false;
    }
  });

  return (
    <OrbitControls
      ref={controlsRef}
      makeDefault
      enablePan={false}
      enableDamping
      dampingFactor={0.07}
      minDistance={5.2}
      maxDistance={23}
      minPolarAngle={0.22}
      maxPolarAngle={Math.PI / 2 - 0.08}
      onStart={() => {
        userInteractingRef.current = true;
        animatingRef.current = false;
      }}
      onEnd={() => {
        userInteractingRef.current = false;
      }}
    />
  );
}

/** Stylized architectural gable roof block */
function GableRoof({
  width,
  depth,
  height = 0.28,
  position,
  color = "#3B3531",
}: {
  width: number;
  depth: number;
  height?: number;
  position: [number, number, number];
  color?: string;
}) {
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-width / 2, 0);
    shape.lineTo(0, height);
    shape.lineTo(width / 2, 0);
    shape.closePath();

    const extrude = new THREE.ExtrudeGeometry(shape, {
      depth,
      bevelEnabled: false,
    });
    extrude.translate(0, 0, -depth / 2);
    return extrude;
  }, [width, depth, height]);

  useEffect(() => {
    return () => geometry.dispose();
  }, [geometry]);

  return (
    <mesh geometry={geometry} position={position} castShadow receiveShadow>
      <meshStandardMaterial color={color} roughness={0.85} metalness={0.05} />
    </mesh>
  );
}

/** Minimalist white-and-terracotta architectural scale model villa */
function ScaleVilla({
  position,
  rotationY = 0,
  stories = 2,
  windowEmissive,
  windowEmissiveIntensity,
}: {
  position: [number, number, number];
  rotationY?: number;
  stories?: 2 | 3;
  windowEmissive: string;
  windowEmissiveIntensity: number;
}) {
  const bodyHeight = stories === 3 ? 1.15 : 0.82;
  const upperBrickHeight = stories === 3 ? 0.56 : 0.4;

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Plot garden base (front & back lawn) */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <boxGeometry args={[1.18, 0.04, 2.05]} />
        <meshStandardMaterial color="#8B9E78" roughness={0.95} />
      </mesh>

      {/* Main matte alabaster plaster volume */}
      <mesh position={[0, bodyHeight / 2 + 0.04, -0.05]} castShadow receiveShadow>
        <boxGeometry args={[0.98, bodyHeight, 1.24]} />
        <meshStandardMaterial color="#F6F2EC" roughness={0.88} />
      </mesh>

      {/* Upper terracotta brick accent facade */}
      <mesh
        position={[0.08, bodyHeight - upperBrickHeight / 2 + 0.04, 0.1]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.72, upperBrickHeight, 1.02]} />
        <meshStandardMaterial color="#B66E43" roughness={0.82} />
      </mesh>

      {/* Architectural sloping gable roof */}
      <GableRoof
        width={0.78}
        depth={1.08}
        height={0.3}
        position={[0.08, bodyHeight + 0.04, 0.1]}
        color="#38332F"
      />

      {/* Side flat parapet block */}
      <mesh
        position={[-0.31, bodyHeight + 0.1, -0.06]}
        castShadow
        receiveShadow
      >
        <boxGeometry args={[0.32, 0.12, 1.2]} />
        <meshStandardMaterial color="#433D39" roughness={0.85} />
      </mesh>

      {/* Front balcony glass parapet */}
      <mesh position={[0.08, bodyHeight * 0.52 + 0.06, 0.62]}>
        <boxGeometry args={[0.64, 0.14, 0.04]} />
        <meshStandardMaterial
          color="#C9BEB3"
          transparent
          opacity={0.75}
          roughness={0.2}
        />
      </mesh>

      {/* Recessed windows (warm night glow) */}
      <mesh position={[0.08, 0.36, 0.58]}>
        <boxGeometry args={[0.42, 0.24, 0.03]} />
        <meshStandardMaterial
          color="#2E2926"
          emissive={windowEmissive}
          emissiveIntensity={windowEmissiveIntensity}
          roughness={0.3}
        />
      </mesh>
      <mesh position={[0.08, bodyHeight - 0.16, 0.62]}>
        <boxGeometry args={[0.44, 0.24, 0.03]} />
        <meshStandardMaterial
          color="#2E2926"
          emissive={windowEmissive}
          emissiveIntensity={windowEmissiveIntensity}
          roughness={0.3}
        />
      </mesh>

      {/* Front boundary compound wall */}
      <mesh position={[0, 0.11, 0.96]} castShadow receiveShadow>
        <boxGeometry args={[1.14, 0.14, 0.06]} />
        <meshStandardMaterial color="#504944" roughness={0.9} />
      </mesh>
    </group>
  );
}

/** Iconic 5-chevron multi-arch entrance pergola matching hero-gate.jpeg */
function ChevronEntranceGate({
  archGlowIntensity,
  isNight,
}: {
  archGlowIntensity: number;
  isNight: boolean;
}) {
  const archGeometry = useMemo(() => {
    const outer = new THREE.Shape();
    outer.moveTo(-1.35, 0);
    outer.lineTo(-1.35, 1.25);
    outer.lineTo(0, 2.05);
    outer.lineTo(1.35, 1.25);
    outer.lineTo(1.35, 0);
    outer.lineTo(1.12, 0);
    outer.lineTo(1.12, 1.14);
    outer.lineTo(0, 1.82);
    outer.lineTo(-1.12, 1.14);
    outer.lineTo(-1.12, 0);
    outer.closePath();

    const geom = new THREE.ExtrudeGeometry(outer, {
      depth: 0.16,
      bevelEnabled: false,
    });
    geom.translate(0, 0, -0.08);
    return geom;
  }, []);

  useEffect(() => {
    return () => archGeometry.dispose();
  }, [archGeometry]);

  const archOffsets = [4.9, 4.3, 3.7, 3.1, 2.5];

  return (
    <group>
      {/* Circular entrance roundabout plaza */}
      <mesh position={[0, 0.025, 6.2]} receiveShadow>
        <cylinderGeometry args={[1.5, 1.5, 0.03, 32]} />
        <meshStandardMaterial color="#CFC6BA" roughness={0.92} />
      </mesh>
      <mesh position={[0, 0.03, 6.2]} receiveShadow>
        <cylinderGeometry args={[0.55, 0.55, 0.04, 24]} />
        <meshStandardMaterial color="#8B9E78" roughness={0.95} />
      </mesh>

      {/* 5 sequential chevron portal frames */}
      {archOffsets.map((z, idx) => (
        <group key={z} position={[0, 0.03, z]} scale={1 - idx * 0.025}>
          <mesh geometry={archGeometry} castShadow receiveShadow>
            <meshStandardMaterial color="#423B36" roughness={0.82} />
          </mesh>
          {/* Subtle inner warm light strip */}
          <mesh position={[-1.12, 0.6, 0]}>
            <boxGeometry args={[0.03, 1.15, 0.18]} />
            <meshStandardMaterial
              color="#FFF0D6"
              emissive="#F6BE7A"
              emissiveIntensity={archGlowIntensity}
            />
          </mesh>
          <mesh position={[1.12, 0.6, 0]}>
            <boxGeometry args={[0.03, 1.15, 0.18]} />
            <meshStandardMaterial
              color="#FFF0D6"
              emissive="#F6BE7A"
              emissiveIntensity={archGlowIntensity}
            />
          </mesh>
        </group>
      ))}

      {/* Security gatehouse cabin */}
      <group position={[-1.5, 0.03, 4.5]}>
        <mesh position={[0, 0.38, 0]} castShadow receiveShadow>
          <boxGeometry args={[0.62, 0.72, 1.1]} />
          <meshStandardMaterial color="#524A44" roughness={0.85} />
        </mesh>
        <GableRoof width={0.68} depth={1.16} height={0.22} position={[0, 0.74, 0]} />
      </group>

      {isNight && (
        <pointLight
          position={[0, 1.4, 3.8]}
          intensity={1.6}
          distance={6}
          color="#F7C27D"
        />
      )}
    </group>
  );
}

/** Central / East KingsVille Club pavilion, pool & sports courts */
function ClubhouseZone({
  windowEmissive,
  windowEmissiveIntensity,
  isNight,
}: {
  windowEmissive: string;
  windowEmissiveIntensity: number;
  isNight: boolean;
}) {
  return (
    <group position={[4.7, 0.03, 1.4]}>
      {/* Clubhouse landscaped turf & deck */}
      <mesh position={[0, 0.01, 0]} receiveShadow>
        <boxGeometry args={[4.4, 0.04, 4.4]} />
        <meshStandardMaterial color="#879C74" roughness={0.94} />
      </mesh>

      {/* Main brick-terracotta clubhouse building */}
      <mesh position={[0.4, 0.45, -1.2]} castShadow receiveShadow>
        <boxGeometry args={[3.2, 0.86, 1.3]} />
        <meshStandardMaterial color="#B66E43" roughness={0.82} />
      </mesh>

      {/* Iconic pitched centre gable */}
      <mesh position={[0.1, 0.56, -0.52]} castShadow receiveShadow>
        <boxGeometry args={[0.76, 1.08, 0.3]} />
        <meshStandardMaterial color="#423B36" roughness={0.85} />
      </mesh>
      <GableRoof
        width={0.84}
        depth={0.42}
        height={0.3}
        position={[0.1, 1.1, -0.52]}
        color="#423B36"
      />

      {/* Clubhouse glass window strip */}
      <mesh position={[0.4, 0.36, -0.53]}>
        <boxGeometry args={[2.9, 0.52, 0.04]} />
        <meshStandardMaterial
          color="#3A3531"
          emissive={windowEmissive}
          emissiveIntensity={windowEmissiveIntensity}
          roughness={0.2}
        />
      </mesh>

      {/* Timber pergola colonnade slats */}
      {[-0.9, -0.45, 0, 0.45, 0.9, 1.35, 1.8].map((x) => (
        <mesh key={x} position={[x, 0.62, -0.15]} castShadow>
          <boxGeometry args={[0.08, 0.06, 0.9]} />
          <meshStandardMaterial color="#C09468" roughness={0.78} />
        </mesh>
      ))}

      {/* Reflective Swimming Pool */}
      <mesh position={[-0.75, 0.04, 0.95]} receiveShadow>
        <boxGeometry args={[2.1, 0.05, 1.3]} />
        <meshStandardMaterial color="#DDD4C9" roughness={0.8} />
      </mesh>
      <mesh position={[-0.75, 0.065, 0.95]}>
        <boxGeometry args={[1.92, 0.02, 1.12]} />
        <meshStandardMaterial
          color="#5AA5AA"
          roughness={0.08}
          metalness={0.35}
        />
      </mesh>

      {/* Kids' Pool */}
      <mesh position={[0.68, 0.055, 0.95]}>
        <cylinderGeometry args={[0.42, 0.42, 0.03, 24]} />
        <meshStandardMaterial
          color="#76BCC0"
          roughness={0.1}
          metalness={0.3}
        />
      </mesh>

      {/* Multipurpose / Pickleball Court with markings */}
      <mesh position={[1.38, 0.035, 1.1]} receiveShadow>
        <boxGeometry args={[0.92, 0.03, 1.75]} />
        <meshStandardMaterial color="#9E6240" roughness={0.9} />
      </mesh>
      <mesh position={[1.38, 0.052, 1.1]}>
        <boxGeometry args={[0.78, 0.008, 1.56]} />
        <meshStandardMaterial color="#F7F2EC" roughness={0.8} />
      </mesh>
      <mesh position={[1.38, 0.056, 1.1]}>
        <boxGeometry args={[0.72, 0.008, 1.48]} />
        <meshStandardMaterial color="#9E6240" roughness={0.9} />
      </mesh>

      {isNight && (
        <pointLight
          position={[0.2, 1.2, 0.5]}
          intensity={1.4}
          distance={6}
          color="#F7C27D"
        />
      )}
    </group>
  );
}

/** Stylized tree cluster for avenues & perimeter gardens */
function MiniatureTree({ position, scale = 1 }: { position: [number, number, number]; scale?: number }) {
  return (
    <group position={position} scale={scale}>
      <mesh position={[0, 0.14, 0]} castShadow>
        <cylinderGeometry args={[0.035, 0.045, 0.28, 8]} />
        <meshStandardMaterial color="#6D5747" roughness={0.9} />
      </mesh>
      <mesh position={[0, 0.36, 0]} castShadow>
        <sphereGeometry args={[0.2, 12, 12]} />
        <meshStandardMaterial color="#738764" roughness={0.92} />
      </mesh>
    </group>
  );
}

function KingsVilleMaquette({
  lighting,
  preset,
  userInteractingRef,
}: {
  lighting: LightingMode;
  preset: CameraPresetKey;
  userInteractingRef: React.MutableRefObject<boolean>;
}) {
  const lightCfg = LIGHTING_CONFIG[lighting];
  const isNight = lighting === "night";

  const northRowX = [-5.8, -4.4, -3.0, -1.6, 1.6, 3.0];
  const southRowX = [-5.8, -4.4, -3.0, -1.6, 1.6];
  const rearRowX = [-5.8, -4.4, -3.0, -1.6, 0, 1.6, 3.0, 4.4, 5.8];

  return (
    <>
      <color attach="background" args={[lightCfg.bg]} />
      <fog attach="fog" args={[lightCfg.bg, 22, 42]} />

      <ambientLight
        intensity={lightCfg.ambientIntensity}
        color={lightCfg.ambientColor}
      />
      <hemisphereLight
        args={[lightCfg.hemiSky, lightCfg.hemiGround, lightCfg.hemiIntensity]}
      />
      <directionalLight
        position={lightCfg.sunPosition}
        intensity={lightCfg.sunIntensity}
        color={lightCfg.sunColor}
        castShadow
        shadow-mapSize-width={1024}
        shadow-mapSize-height={1024}
        shadow-camera-near={1}
        shadow-camera-far={40}
        shadow-camera-left={-12}
        shadow-camera-right={12}
        shadow-camera-top={10}
        shadow-camera-bottom={-10}
        shadow-bias={-0.0005}
      />

      <CameraRig preset={preset} userInteractingRef={userInteractingRef} />

      <group position={[0, -0.3, 0]}>
        {/* Architectural plinth base */}
        <mesh position={[0, -0.22, 0]} receiveShadow>
          <boxGeometry args={[17.2, 0.44, 13.6]} />
          <meshStandardMaterial color="#E6DED3" roughness={0.95} />
        </mesh>

        {/* Ground surface slab */}
        <mesh position={[0, 0.01, 0]} receiveShadow>
          <boxGeometry args={[16.8, 0.04, 13.2]} />
          <meshStandardMaterial color="#EFE9E0" roughness={0.95} />
        </mesh>

        {/* 18m Front Approach Avenue */}
        <mesh position={[0, 0.02, 5.75]} receiveShadow>
          <boxGeometry args={[16.8, 0.02, 1.4]} />
          <meshStandardMaterial color="#D5CCC2" roughness={0.92} />
        </mesh>

        {/* 9m Central Entrance Spine Road */}
        <mesh position={[0, 0.022, 1.2]} receiveShadow>
          <boxGeometry args={[2.1, 0.02, 8.8]} />
          <meshStandardMaterial color="#CEC4B8" roughness={0.92} />
        </mesh>

        {/* 7.5m Internal Horizontal Promenade */}
        <mesh position={[0, 0.022, -0.35]} receiveShadow>
          <boxGeometry args={[15.2, 0.02, 1.35]} />
          <meshStandardMaterial color="#CEC4B8" roughness={0.92} />
        </mesh>

        {/* West Corner Landscaped Garden & Amphitheatre Zone */}
        <group position={[-6.4, 0.03, 3.3]}>
          <mesh receiveShadow>
            <boxGeometry args={[2.8, 0.04, 2.2]} />
            <meshStandardMaterial color="#879C74" roughness={0.95} />
          </mesh>
          <mesh position={[0.4, 0.04, 0.2]} receiveShadow>
            <cylinderGeometry args={[0.65, 0.72, 0.06, 20, 1, false, 0, Math.PI]} />
            <meshStandardMaterial color="#D8CFC4" roughness={0.9} />
          </mesh>
        </group>

        {/* Entrance Chevron Pergola */}
        <ChevronEntranceGate
          archGlowIntensity={lightCfg.archGlowIntensity}
          isNight={isNight}
        />

        {/* Row 1: Front Avenue Villas (facing out toward main avenue) */}
        {southRowX.map((x, idx) => (
          <ScaleVilla
            key={`front-${x}`}
            position={[x, 0.03, 3.15]}
            stories={idx >= 4 ? 3 : 2}
            windowEmissive={lightCfg.windowEmissive}
            windowEmissiveIntensity={lightCfg.windowEmissiveIntensity}
          />
        ))}

        {/* Row 2: Internal Promenade South-Facing Villas */}
        {northRowX.map((x, idx) => (
          <ScaleVilla
            key={`mid-${x}`}
            position={[x, 0.03, 1.1]}
            rotationY={Math.PI}
            stories={idx % 2 === 0 ? 3 : 2}
            windowEmissive={lightCfg.windowEmissive}
            windowEmissiveIntensity={lightCfg.windowEmissiveIntensity}
          />
        ))}

        {/* Row 3: Rear Block Villas */}
        {rearRowX.map((x, idx) => (
          <ScaleVilla
            key={`rear-${x}`}
            position={[x, 0.03, -2.55]}
            stories={idx % 3 === 0 ? 3 : 2}
            windowEmissive={lightCfg.windowEmissive}
            windowEmissiveIntensity={lightCfg.windowEmissiveIntensity}
          />
        ))}

        {/* Row 4: Far North Rear Row */}
        {rearRowX.map((x) => (
          <ScaleVilla
            key={`north-${x}`}
            position={[x, 0.03, -4.85]}
            rotationY={Math.PI}
            stories={2}
            windowEmissive={lightCfg.windowEmissive}
            windowEmissiveIntensity={lightCfg.windowEmissiveIntensity}
          />
        ))}

        {/* KingsVille Club Zone */}
        <ClubhouseZone
          windowEmissive={lightCfg.windowEmissive}
          windowEmissiveIntensity={lightCfg.windowEmissiveIntensity}
          isNight={isNight}
        />

        {/* Avenue & Garden Trees */}
        {[
          [-7.4, 0.03, 3.8],
          [-6.1, 0.03, 4.1],
          [-4.9, 0.03, 4.6],
          [-2.2, 0.03, 4.6],
          [2.2, 0.03, 4.6],
          [3.6, 0.03, 4.3],
          [6.8, 0.03, 3.4],
          [7.1, 0.03, 0.8],
          [-7.4, 0.03, -0.35],
          [7.4, 0.03, -2.4],
        ].map((pos, idx) => (
          <MiniatureTree
            key={idx}
            position={pos as [number, number, number]}
            scale={idx % 2 === 0 ? 1 : 0.82}
          />
        ))}
      </group>
    </>
  );
}

function detectWebGLSupport(): boolean {
  if (typeof window === "undefined") return false;
  try {
    const canvas = document.createElement("canvas");
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext("webgl") || canvas.getContext("experimental-webgl"))
    );
  } catch {
    return false;
  }
}

function getInitialEnvState(): {
  dpr: number;
  fallbackReason: "webgl" | "reduced-motion" | null;
} {
  if (typeof window === "undefined") {
    return { dpr: 1, fallbackReason: null };
  }
  const prefersReducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;
  if (prefersReducedMotion) {
    return { dpr: 1, fallbackReason: "reduced-motion" };
  }
  if (!detectWebGLSupport()) {
    return { dpr: 1, fallbackReason: "webgl" };
  }
  return {
    dpr: Math.min(window.devicePixelRatio || 1, 1.5),
    fallbackReason: null,
  };
}

export default function ArchitecturalModel3D() {
  const [lighting, setLighting] = useState<LightingMode>("day");
  const [preset, setPreset] = useState<CameraPresetKey>("overview");
  const [envState, setEnvState] = useState(getInitialEnvState);
  const userInteractingRef = useRef(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const handleChange = () => {
      setEnvState(getInitialEnvState());
    };
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  const { dpr, fallbackReason } = envState;

  if (fallbackReason) {
    return (
      <div className="relative h-full w-full overflow-hidden bg-[#F7F2EC]">
        <Image
          src="/assets/hero-aerial.jpeg"
          alt="Darshanam KingsVille Phase 2 architectural aerial view"
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 1280px"
        />
        <div className="absolute inset-x-4 bottom-4 rounded-xl border border-[#1B1917]/10 bg-[#FFFCFA]/95 p-4 backdrop-blur-md sm:inset-x-auto sm:right-6 sm:bottom-6 sm:max-w-sm">
          <p className="text-xs font-medium uppercase tracking-[0.12em] text-[#B66E43]">
            Architectural 2D Preview
          </p>
          <p className="mt-1 text-xs leading-relaxed text-[#6E655D]">
            {fallbackReason === "reduced-motion"
              ? "Reduced motion is active on your device, displaying the static architectural aerial view."
              : "WebGL acceleration is unavailable in this browser; displaying the high-resolution aerial perspective."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative h-full w-full bg-[#F7F2EC]">
      <Canvas
        shadows
        dpr={dpr}
        camera={{ position: CAMERA_PRESETS.overview.position, fov: 40, near: 0.2, far: 80 }}
        gl={{ antialias: true, powerPreference: "high-performance" }}
      >
        <KingsVilleMaquette
          lighting={lighting}
          preset={preset}
          userInteractingRef={userInteractingRef}
        />
      </Canvas>

      {/* Top-right Lighting Controls */}
      <div
        role="group"
        aria-label="3D model lighting time of day"
        className="absolute top-4 right-4 z-10 flex items-center gap-1 rounded-full border border-[#1B1917]/10 bg-[#FFFCFA]/90 p-1 backdrop-blur-md"
      >
        <button
          type="button"
          onClick={() => setLighting("day")}
          className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors ${
            lighting === "day"
              ? "bg-[#1B1917] text-[#FFFCFA]"
              : "text-[#6E655D] hover:text-[#1B1917]"
          }`}
        >
          <Sun className="h-3.5 w-3.5" />
          <span>Day</span>
        </button>
        <button
          type="button"
          onClick={() => setLighting("golden")}
          className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors ${
            lighting === "golden"
              ? "bg-[#B66E43] text-[#FFFCFA]"
              : "text-[#6E655D] hover:text-[#1B1917]"
          }`}
        >
          <Sunset className="h-3.5 w-3.5" />
          <span className="hidden sm:inline">Golden Hour</span>
          <span className="sm:hidden">Golden</span>
        </button>
        <button
          type="button"
          onClick={() => setLighting("night")}
          className={`inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full px-3 text-xs font-medium transition-colors ${
            lighting === "night"
              ? "bg-[#1B1917] text-[#FFFCFA]"
              : "text-[#6E655D] hover:text-[#1B1917]"
          }`}
        >
          <Moon className="h-3.5 w-3.5" />
          <span>Night</span>
        </button>
      </div>

      {/* Bottom Camera Presets */}
      <div className="absolute inset-x-4 bottom-4 z-10 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div
          role="group"
          aria-label="Camera presets"
          className="no-scrollbar flex items-center gap-1.5 overflow-x-auto rounded-full border border-[#1B1917]/10 bg-[#FFFCFA]/90 p-1 backdrop-blur-md"
        >
          {(Object.keys(CAMERA_PRESETS) as CameraPresetKey[]).map((key) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              className={`inline-flex min-h-[44px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-3.5 text-xs font-medium transition-colors ${
                preset === key
                  ? "bg-[#1B1917] text-[#FFFCFA]"
                  : "text-[#6E655D] hover:text-[#1B1917]"
              }`}
            >
              {key === "overview" && <Compass className="h-3.5 w-3.5" />}
              <span>{CAMERA_PRESETS[key].label}</span>
            </button>
          ))}
        </div>

        <p className="hidden rounded-full border border-[#1B1917]/10 bg-[#FFFCFA]/90 px-3.5 py-2 text-[11px] font-medium text-[#6E655D] backdrop-blur-md lg:block">
          Drag to orbit · Scroll to zoom · Architectural Scale Maquette
        </p>
      </div>
    </div>
  );
}
