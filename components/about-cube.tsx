"use client";

import { Edges, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const outcomes = [
  {
    title: "Learn Fundamentals",
    phrase: "Start with strong foundations",
    icon: "book",
  },
  {
    title: "Build Real Projects",
    phrase: "Turn knowledge into products",
    icon: "code",
  },
  {
    title: "Work With Modern Tools",
    phrase: "Learn today’s workflows",
    icon: "tools",
  },
  {
    title: "Get Mentor Guidance",
    phrase: "Progress with expert support",
    icon: "mentor",
  },
  {
    title: "Prepare for Careers",
    phrase: "Build job-ready confidence",
    icon: "career",
  },
  {
    title: "Grow With Confidence",
    phrase: "Keep learning and improving",
    icon: "growth",
  },
] as const;

const transforms: Array<{
  position: [number, number, number];
  rotation: [number, number, number];
}> = [
  { position: [0, 0, 1.31], rotation: [0, 0, 0] },
  { position: [1.31, 0, 0], rotation: [0, Math.PI / 2, 0] },
  { position: [0, 0, -1.31], rotation: [0, Math.PI, 0] },
  { position: [-1.31, 0, 0], rotation: [0, -Math.PI / 2, 0] },
  { position: [0, 1.31, 0], rotation: [-Math.PI / 2, 0, 0] },
  { position: [0, -1.31, 0], rotation: [Math.PI / 2, 0, 0] },
];

const orientations = [
  new THREE.Euler(0, 0, 0),
  new THREE.Euler(0, -Math.PI / 2, 0),
  new THREE.Euler(0, Math.PI, 0),
  new THREE.Euler(0, Math.PI / 2, 0),
  new THREE.Euler(Math.PI / 2, 0, 0),
  new THREE.Euler(-Math.PI / 2, 0, 0),
].map((rotation) => new THREE.Quaternion().setFromEuler(rotation));

function drawIcon(context: CanvasRenderingContext2D, icon: string) {
  context.strokeStyle = "#df7a0f";
  context.lineWidth = 8;
  context.lineCap = "round";
  context.lineJoin = "round";
  if (icon === "book") {
    context.strokeRect(92, 102, 112, 84);
    context.beginPath();
    context.moveTo(148, 104);
    context.lineTo(148, 186);
    context.stroke();
  }
  if (icon === "code") {
    context.beginPath();
    context.moveTo(120, 104);
    context.lineTo(82, 144);
    context.lineTo(120, 184);
    context.moveTo(176, 104);
    context.lineTo(214, 144);
    context.lineTo(176, 184);
    context.stroke();
  }
  if (icon === "tools") {
    context.beginPath();
    context.arc(148, 144, 44, 0, Math.PI * 2);
    context.moveTo(148, 88);
    context.lineTo(148, 108);
    context.moveTo(148, 180);
    context.lineTo(148, 200);
    context.moveTo(92, 144);
    context.lineTo(112, 144);
    context.moveTo(184, 144);
    context.lineTo(204, 144);
    context.stroke();
  }
  if (icon === "mentor") {
    context.beginPath();
    context.arc(148, 116, 28, 0, Math.PI * 2);
    context.moveTo(96, 194);
    context.quadraticCurveTo(148, 150, 200, 194);
    context.stroke();
  }
  if (icon === "career") {
    context.strokeRect(88, 120, 120, 76);
    context.beginPath();
    context.moveTo(122, 120);
    context.lineTo(122, 100);
    context.lineTo(174, 100);
    context.lineTo(174, 120);
    context.stroke();
  }
  if (icon === "growth") {
    context.beginPath();
    context.moveTo(88, 190);
    context.lineTo(124, 154);
    context.lineTo(150, 174);
    context.lineTo(210, 106);
    context.moveTo(174, 106);
    context.lineTo(210, 106);
    context.lineTo(210, 142);
    context.stroke();
  }
}

function useOutcomeTextures() {
  const [textures] = useState(() =>
    outcomes.map((outcome) => {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 512;
      const context = canvas.getContext("2d")!;
      context.fillStyle = "#160d1d";
      context.fillRect(0, 0, 512, 512);
      const plum = context.createRadialGradient(430, 360, 0, 390, 330, 330);
      plum.addColorStop(0, "rgba(108,45,94,.34)");
      plum.addColorStop(1, "rgba(108,45,94,0)");
      context.fillStyle = plum;
      context.fillRect(0, 0, 512, 512);
      const gradient = context.createRadialGradient(80, 70, 0, 80, 70, 260);
      gradient.addColorStop(0, "rgba(230,117,33,.2)");
      gradient.addColorStop(1, "rgba(230,117,33,0)");
      context.fillStyle = gradient;
      context.fillRect(0, 0, 512, 512);
      context.save();
      context.shadowColor = "rgba(241,92,31,.72)";
      context.shadowBlur = 18;
      context.strokeStyle = "rgba(238,93,34,.72)";
      context.lineWidth = 4;
      context.strokeRect(4, 4, 504, 504);
      context.restore();
      context.strokeStyle = "rgba(255,205,177,.32)";
      context.lineWidth = 1.5;
      context.strokeRect(7, 7, 498, 498);
      drawIcon(context, outcome.icon);
      context.fillStyle = "#ffffff";
      context.font = "600 32px Arial";
      context.fillText(outcome.title, 54, 294);
      context.fillStyle = "rgba(255,239,230,.64)";
      context.font = "20px Arial";
      context.fillText(outcome.phrase, 54, 338);
      context.fillStyle = "#df7a0f";
      context.fillRect(54, 380, 52, 5);
      const texture = new THREE.CanvasTexture(canvas);
      texture.colorSpace = THREE.SRGBColorSpace;
      texture.needsUpdate = true;
      return texture;
    }),
  );
  useEffect(
    () => () => textures.forEach((texture) => texture.dispose()),
    [textures],
  );
  return textures;
}

function OutcomeCube({
  faceIndex,
  reducedMotion,
  compact,
  hovered,
  pointer,
  scrollOffset,
  onFaceChange,
}: {
  faceIndex: number;
  reducedMotion: boolean;
  compact: boolean;
  hovered: boolean;
  pointer: React.MutableRefObject<{ x: number; y: number }>;
  scrollOffset: React.MutableRefObject<number>;
  onFaceChange: (face: number) => void;
}) {
  const cube = useRef<THREE.Group>(null);
  const visual = useRef<THREE.Group>(null);
  const target = useRef(orientations[faceIndex].clone());
  const spinAngle = useRef(0);
  const dragging = useRef(false);
  const last = useRef({ x: 0, y: 0 });
  const velocity = useRef({ x: 0, y: 0 });
  const textures = useOutcomeTextures();
  useEffect(() => {
    target.current.copy(orientations[faceIndex]);
  }, [faceIndex]);
  useFrame((state, delta) => {
    if (!cube.current || !visual.current) return;
    cube.current.quaternion.slerp(target.current, 1 - Math.exp(-delta * 5.25));
    const amplitude = reducedMotion ? 0 : hovered ? 0.006 : 0.018;
    const cursorStrength = compact ? 0.022 : 0.038;
    const presentationTiltX = compact ? 0.25 : 0.34;
    const presentationTiltY = compact ? -0.34 : -0.48;
    if (!reducedMotion) {
      spinAngle.current += Math.min(delta, 0.05) * (compact ? 0.085 : 0.065);
    }
    const continuousSpin = reducedMotion ? 0 : spinAngle.current;
    const scrollTilt =
      compact && !reducedMotion ? scrollOffset.current * 0.18 : 0;
    visual.current.rotation.x = THREE.MathUtils.damp(
      visual.current.rotation.x,
      presentationTiltX +
        pointer.current.y * -cursorStrength +
        scrollTilt +
        Math.sin(state.clock.elapsedTime * 0.32) * amplitude,
      3,
      delta,
    );
    visual.current.rotation.y = THREE.MathUtils.damp(
      visual.current.rotation.y,
      presentationTiltY +
        pointer.current.x * cursorStrength +
        continuousSpin +
        scrollTilt * 0.65 +
        Math.sin(state.clock.elapsedTime * 0.24) * amplitude * 1.35,
      3,
      delta,
    );
    visual.current.position.y = reducedMotion
      ? 0
      : Math.sin(state.clock.elapsedTime * 0.42) * 0.025;
  });
  const snap = () => {
    dragging.current = false;
    const momentum = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(
        velocity.current.y * 0.055,
        velocity.current.x * 0.055,
        0,
      ),
    );
    const projected = target.current.clone().premultiply(momentum);
    let closest = 0;
    let smallest = Infinity;
    orientations.forEach((orientation, index) => {
      const distance = projected.angleTo(orientation);
      if (distance < smallest) {
        smallest = distance;
        closest = index;
      }
    });
    target.current.copy(orientations[closest]);
    onFaceChange(closest);
    velocity.current = { x: 0, y: 0 };
  };
  return (
    <group
      ref={cube}
      scale={compact ? 0.9 : 1}
      onPointerDown={(event) => {
        event.stopPropagation();
        if (reducedMotion) return;
        dragging.current = true;
        last.current = { x: event.clientX, y: event.clientY };
        (event.target as Element).setPointerCapture?.(event.pointerId);
      }}
      onPointerMove={(event) => {
        if (!dragging.current || reducedMotion) return;
        const dx = THREE.MathUtils.clamp(
          event.clientX - last.current.x,
          -24,
          24,
        );
        const dy = THREE.MathUtils.clamp(
          event.clientY - last.current.y,
          -24,
          24,
        );
        velocity.current = { x: dx, y: dy };
        last.current = { x: event.clientX, y: event.clientY };
        target.current.premultiply(
          new THREE.Quaternion().setFromEuler(
            new THREE.Euler(dy * 0.006, dx * 0.006, 0),
          ),
        );
      }}
      onPointerUp={snap}
      onPointerCancel={snap}
    >
      <group ref={visual}>
        <RoundedBox args={[2.6, 2.6, 2.6]} radius={0.13} smoothness={7}>
          <meshStandardMaterial
            color="#0d0812"
            roughness={0.5}
            metalness={0.3}
          />
          <Edges scale={1.004} threshold={12} color="#ff6a2f" />
        </RoundedBox>
        {transforms.map((transform, index) => (
          <mesh
            key={outcomes[index].title}
            position={transform.position}
            rotation={transform.rotation}
          >
            <planeGeometry args={[2.32, 2.32]} />
            <meshStandardMaterial map={textures[index]} roughness={0.64} />
          </mesh>
        ))}
      </group>
    </group>
  );
}

export default function AboutCube() {
  const rootRef = useRef<HTMLDivElement>(null);
  const pointer = useRef({ x: 0, y: 0 });
  const scrollOffset = useRef(0);
  const [faceIndex, setFaceIndex] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [visible, setVisible] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [compact, setCompact] = useState(
    () => window.matchMedia("(max-width: 1023px)").matches,
  );
  const [webgl] = useState(() => {
    try {
      const canvas = document.createElement("canvas");
      return Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
    } catch {
      return false;
    }
  });
  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const tablet = window.matchMedia("(max-width: 1023px)");
    const update = () => {
      setReducedMotion(motion.matches);
      setCompact(tablet.matches);
    };
    motion.addEventListener("change", update);
    tablet.addEventListener("change", update);
    return () => {
      motion.removeEventListener("change", update);
      tablet.removeEventListener("change", update);
    };
  }, []);
  useEffect(() => {
    if (!rootRef.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.isIntersecting),
      { rootMargin: "100px" },
    );
    observer.observe(rootRef.current);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (!compact || reducedMotion) {
      scrollOffset.current = 0;
      return;
    }
    const updateFromScroll = () => {
      if (!rootRef.current) return;
      const bounds = rootRef.current.getBoundingClientRect();
      const center = bounds.top + bounds.height / 2;
      scrollOffset.current = THREE.MathUtils.clamp(
        (window.innerHeight / 2 - center) / window.innerHeight,
        -1,
        1,
      );
    };
    updateFromScroll();
    window.addEventListener("scroll", updateFromScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateFromScroll);
  }, [compact, reducedMotion]);
  const current = outcomes[faceIndex];
  return (
    <div
      ref={rootRef}
      className="relative aspect-square w-full max-w-[300px] touch-pan-y opacity-100 sm:max-w-[350px] md:max-w-[380px]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => {
        setHovered(false);
        pointer.current = { x: 0, y: 0 };
      }}
      onMouseMove={(event) => {
        if (reducedMotion) return;
        const bounds = event.currentTarget.getBoundingClientRect();
        pointer.current = {
          x: ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
          y: ((event.clientY - bounds.top) / bounds.height) * 2 - 1,
        };
      }}
      aria-label="Interactive cube showing Codit learning outcomes"
    >
      <div
        className="absolute inset-x-0 top-0 h-[92%] cursor-grab overflow-hidden active:cursor-grabbing"
        role="img"
        aria-label={`Learning outcome: ${current.title}. The cube rotates automatically while this section is visible${compact ? " and responds as you scroll." : "; drag it to inspect other outcomes."}`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              "radial-gradient(ellipse at 50% 51%, rgba(235,91,28,.38) 0%, rgba(145,40,25,.2) 30%, rgba(75,20,35,.1) 52%, transparent 73%)",
            filter: "blur(20px)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[7%] left-1/2 h-[18%] w-[58%] -translate-x-1/2 rounded-full bg-[#e35f20]/35 blur-2xl"
        />
        {webgl ? (
          <Canvas
            dpr={[1, 1.5]}
            camera={{ position: [0, 0.15, compact ? 6.9 : 6.5], fov: 40 }}
            frameloop={visible ? "always" : "never"}
            gl={{
              antialias: true,
              alpha: true,
              powerPreference: "high-performance",
            }}
          >
            <ambientLight intensity={1.05} color="#fff4ee" />
            <directionalLight
              position={[-3, 4, 4]}
              intensity={compact ? 1.25 : 1.7}
              color="#f8eaff"
            />
            <pointLight
              position={[3, 1, 4]}
              intensity={compact ? 8 : 11.5}
              distance={9}
              color="#ff642f"
            />
            <pointLight
              position={[-4, -2, 3]}
              intensity={compact ? 2.2 : 3.6}
              distance={11}
              color="#7b315e"
            />
            <OutcomeCube
              faceIndex={faceIndex}
              reducedMotion={reducedMotion}
              compact={compact}
              hovered={hovered}
              pointer={pointer}
              scrollOffset={scrollOffset}
              onFaceChange={setFaceIndex}
            />
          </Canvas>
        ) : (
          <div className="absolute inset-[10%] rounded-[18px] border border-[#ffd8c2]/20 bg-[#160d1d] p-5 shadow-[0_20px_45px_rgba(0,0,0,.4)]">
            <div className="flex size-11 items-center justify-center rounded-lg border border-[#df7a0f]/35 text-xl text-[#df7a0f]">
              &lt;/&gt;
            </div>
            <p className="mt-5 font-heading text-base font-semibold text-white">
              {current.title}
            </p>
            <p className="mt-2 text-xs text-white/55">{current.phrase}</p>
          </div>
        )}
      </div>
    </div>
  );
}
