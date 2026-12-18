import { useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import type { PortfolioProfile } from "../config/profile";
import {
  createPassBackTexture,
  createPassFrontTexture,
  createStrapTexture,
} from "./passTextures";

const CARD_W = 2.04;
const CARD_H = 2.86;
const CARD_R = 0.14;
const CARD_D = 0.05;
const BEVEL = 0.012;
const CLASP_OFFSET_Y = CARD_H / 2 + 0.24;

const NODE_COUNT = 10;
const ANCHOR_Y = 3.95;
const REST_CLASP_Y = 1.62;
const TOTAL_LEN = ANCHOR_Y - REST_CLASP_Y;
const SEG_LEN = TOTAL_LEN / (NODE_COUNT - 1);

const RIBBON_SAMPLES = 28;
const RIBBON_HALF_WIDTH = 0.135;

function createRoundedCardShape(
  width: number,
  height: number,
  radius: number,
  withSlot: boolean,
): THREE.Shape {
  const hw = width / 2;
  const hh = height / 2;
  const shape = new THREE.Shape();

  shape.moveTo(-hw + radius, -hh);
  shape.lineTo(hw - radius, -hh);
  shape.quadraticCurveTo(hw, -hh, hw, -hh + radius);
  shape.lineTo(hw, hh - radius);
  shape.quadraticCurveTo(hw, hh, hw - radius, hh);
  shape.lineTo(-hw + radius, hh);
  shape.quadraticCurveTo(-hw, hh, -hw, hh - radius);
  shape.lineTo(-hw, -hh + radius);
  shape.quadraticCurveTo(-hw, -hh, -hw + radius, -hh);

  if (withSlot) {
    const sw = 0.16;
    const sh = 0.04;
    const sy = hh - 0.14;
    const sr = 0.036;
    const hole = new THREE.Path();
    hole.moveTo(-sw + sr, sy - sh);
    hole.lineTo(sw - sr, sy - sh);
    hole.quadraticCurveTo(sw, sy - sh, sw, sy - sh + sr);
    hole.lineTo(sw, sy + sh - sr);
    hole.quadraticCurveTo(sw, sy + sh, sw - sr, sy + sh);
    hole.lineTo(-sw + sr, sy + sh);
    hole.quadraticCurveTo(-sw, sy + sh, -sw, sy + sh - sr);
    hole.lineTo(-sw, sy - sh + sr);
    hole.quadraticCurveTo(-sw, sy - sh, -sw + sr, sy - sh);
    shape.holes.push(hole);
  }

  return shape;
}

function createNormalizedFaceGeometry(
  width: number,
  height: number,
  radius: number,
): THREE.ShapeGeometry {
  const shape = createRoundedCardShape(width, height, radius, true);
  const geo = new THREE.ShapeGeometry(shape, 24);
  const pos = geo.attributes.position;
  const uv = geo.attributes.uv;
  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const y = pos.getY(i);
    uv.setXY(i, (x + width / 2) / width, (y + height / 2) / height);
  }
  uv.needsUpdate = true;
  return geo;
}

interface LanyardRigProps {
  profile: PortfolioProfile;
  flipSignal: number;
  resetSignal: number;
  onFaceChange?: (isBack: boolean) => void;
}

function LanyardRig({
  profile,
  flipSignal,
  resetSignal,
  onFaceChange,
}: LanyardRigProps) {
  const { camera, gl } = useThree();
  const [hovered, setHovered] = useState(false);
  const [dragging, setDragging] = useState(false);

  const cardPivotRef = useRef<THREE.Group>(null);
  const ribbonGeoRef = useRef<THREE.BufferGeometry>(null);

  const [portraitImg, setPortraitImg] = useState<HTMLImageElement | null>(null);

  useEffect(() => {
    if (!profile.portraitUrl) {
      setPortraitImg(null);
      return;
    }
    let active = true;
    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      if (active) setPortraitImg(img);
    };
    img.onerror = () => {
      if (active) setPortraitImg(null);
    };
    img.src = profile.portraitUrl;
    return () => {
      active = false;
    };
  }, [profile.portraitUrl]);

  const frontTexture = useMemo(
    () => createPassFrontTexture(profile, portraitImg),
    [profile, portraitImg],
  );
  const backTexture = useMemo(() => createPassBackTexture(profile), [profile]);
  const strapTexture = useMemo(() => createStrapTexture(profile), [profile]);

  useEffect(() => {
    return () => {
      frontTexture.dispose();
      backTexture.dispose();
      strapTexture.dispose();
    };
  }, [frontTexture, backTexture, strapTexture]);

  const slabGeometry = useMemo(() => {
    const shape = createRoundedCardShape(CARD_W, CARD_H, CARD_R, true);
    const geo = new THREE.ExtrudeGeometry(shape, {
      depth: CARD_D,
      bevelEnabled: true,
      bevelSegments: 4,
      steps: 1,
      bevelSize: BEVEL,
      bevelThickness: BEVEL,
      curveSegments: 24,
    });
    geo.translate(0, 0, -CARD_D / 2);
    geo.computeVertexNormals();
    return geo;
  }, []);

  const faceGeometry = useMemo(
    () => createNormalizedFaceGeometry(CARD_W, CARD_H, CARD_R),
    [],
  );

  // Build reusable ribbon BufferGeometry
  const ribbonGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    const vertexCount = RIBBON_SAMPLES * 2;
    const positions = new Float32Array(vertexCount * 3);
    const uvs = new Float32Array(vertexCount * 2);
    const indices: number[] = [];

    for (let i = 0; i < RIBBON_SAMPLES; i++) {
      const v = i / (RIBBON_SAMPLES - 1);
      uvs[i * 4 + 0] = 0;
      uvs[i * 4 + 1] = v;
      uvs[i * 4 + 2] = 1;
      uvs[i * 4 + 3] = v;
      if (i < RIBBON_SAMPLES - 1) {
        const a = i * 2;
        const b = a + 1;
        const c = a + 2;
        const d = a + 3;
        indices.push(a, b, c, b, d, c);
      }
    }

    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("uv", new THREE.BufferAttribute(uvs, 2));
    geo.setIndex(indices);
    return geo;
  }, []);

  // Verlet + rigid-body state
  const physics = useRef({
    nodes: Array.from({ length: NODE_COUNT }, (_, i) =>
      new THREE.Vector3(0, ANCHOR_Y - i * SEG_LEN, 0),
    ),
    prevNodes: Array.from({ length: NODE_COUNT }, (_, i) =>
      new THREE.Vector3(0, ANCHOR_Y - i * SEG_LEN, 0),
    ),
    rotX: 0.04,
    velX: 0,
    rotY: -0.18,
    velY: 0.4,
    rotZ: 0.02,
    velZ: 0,
    dragActive: false,
    dragTarget: new THREE.Vector3(0, REST_CLASP_Y, 0),
    prevPointerWorld: new THREE.Vector3(),
    grabOffsetLocalX: 0,
    targetYawOffset: 0,
    reportedBack: false,
  });

  // Trigger manual flip
  const lastFlipSignal = useRef(flipSignal);
  useEffect(() => {
    if (flipSignal !== lastFlipSignal.current) {
      lastFlipSignal.current = flipSignal;
      physics.current.velY += 13.5;
      physics.current.velX += 1.6;
    }
  }, [flipSignal]);

  // Trigger reset
  const lastResetSignal = useRef(resetSignal);
  useEffect(() => {
    if (resetSignal !== lastResetSignal.current) {
      lastResetSignal.current = resetSignal;
      const p = physics.current;
      for (let i = 0; i < NODE_COUNT; i++) {
        p.nodes[i].set(0, ANCHOR_Y - i * SEG_LEN, 0);
        p.prevNodes[i].set(0, ANCHOR_Y - i * SEG_LEN, 0);
      }
      p.rotX = 0.04;
      p.velX = 0;
      p.rotY = 0;
      p.velY = 0;
      p.rotZ = 0;
      p.velZ = 0;
    }
  }, [resetSignal]);

  // Cursor feedback
  useEffect(() => {
    const dom = gl.domElement;
    dom.style.cursor = dragging ? "grabbing" : hovered ? "grab" : "default";
    return () => {
      dom.style.cursor = "default";
    };
  }, [dragging, hovered, gl.domElement]);

  // Pointer drag handling on window so release outside mesh works cleanly
  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const dragPlane = useMemo(
    () => new THREE.Plane(new THREE.Vector3(0, 0, 1), 0),
    [],
  );
  const ndc = useMemo(() => new THREE.Vector2(), []);
  const intersectPt = useMemo(() => new THREE.Vector3(), []);

  useEffect(() => {
    if (!dragging) return;

    const projectPointer = (clientX: number, clientY: number) => {
      const rect = gl.domElement.getBoundingClientRect();
      ndc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      ndc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      raycaster.ray.intersectPlane(dragPlane, intersectPt);
      return intersectPt;
    };

    const onMove = (e: PointerEvent) => {
      const pt = projectPointer(e.clientX, e.clientY);
      const p = physics.current;
      const dx = pt.x - p.prevPointerWorld.x;
      const dy = pt.y - p.prevPointerWorld.y;

      p.dragTarget.set(
        THREE.MathUtils.clamp(pt.x, -3.4, 3.4),
        THREE.MathUtils.clamp(pt.y + CLASP_OFFSET_Y * 0.55, -0.4, 3.7),
        0.25,
      );

      // Impart realistic angular impulse from drag velocity & grab leverage
      p.velY += dx * 22;
      p.velX -= dy * 10;
      p.velZ -= dx * 6;
      p.prevPointerWorld.copy(pt);
    };

    const onUp = () => {
      physics.current.dragActive = false;
      setDragging(false);
    };

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);
    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
    };
  }, [dragging, camera, gl.domElement, raycaster, dragPlane, ndc, intersectPt]);

  // Temp vectors to avoid per-frame allocations
  const tmpDiff = useMemo(() => new THREE.Vector3(), []);
  const tmpCurvePts = useMemo(
    () => Array.from({ length: NODE_COUNT }, () => new THREE.Vector3()),
    [],
  );
  const tmpCurve = useMemo(
    () => new THREE.CatmullRomCurve3(tmpCurvePts),
    [tmpCurvePts],
  );
  const tmpPos = useMemo(() => new THREE.Vector3(), []);
  const tmpTan = useMemo(() => new THREE.Vector3(), []);
  const tmpSide = useMemo(() => new THREE.Vector3(), []);
  const tmpCardSide = useMemo(() => new THREE.Vector3(), []);
  const tmpTopSide = useMemo(() => new THREE.Vector3(1, 0, 0), []);
  const tmpNormal = useMemo(() => new THREE.Vector3(), []);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 1 / 30);
    const t = state.clock.elapsedTime;
    const p = physics.current;

    // 1. Verlet integration for lanyard nodes
    const gravityY = -24;
    const damping = 0.965;

    for (let i = 1; i < NODE_COUNT; i++) {
      const curr = p.nodes[i];
      const prev = p.prevNodes[i];
      const vx = (curr.x - prev.x) * damping;
      const vy = (curr.y - prev.y) * damping;
      const vz = (curr.z - prev.z) * damping;
      prev.copy(curr);

      const breezeX = !p.dragActive ? Math.sin(t * 1.15 + i * 0.25) * 0.0022 : 0;
      const breezeZ = !p.dragActive ? Math.cos(t * 0.9 + i * 0.2) * 0.0014 : 0;

      curr.x += vx + breezeX;
      curr.y += vy + gravityY * dt * dt;
      curr.z += vz + breezeZ;
    }

    // Pull tip node toward drag target if dragging
    if (p.dragActive) {
      const tip = p.nodes[NODE_COUNT - 1];
      tip.lerp(p.dragTarget, 0.45);
    }

    // 2. Distance constraints
    for (let iter = 0; iter < 12; iter++) {
      p.nodes[0].set(0, ANCHOR_Y, 0);
      for (let i = 0; i < NODE_COUNT - 1; i++) {
        const a = p.nodes[i];
        const b = p.nodes[i + 1];
        tmpDiff.subVectors(b, a);
        const dist = tmpDiff.length() || 0.0001;
        const diff = (dist - SEG_LEN) / dist;
        if (i === 0) {
          b.addScaledVector(tmpDiff, -diff);
        } else {
          a.addScaledVector(tmpDiff, diff * 0.5);
          b.addScaledVector(tmpDiff, -diff * 0.5);
        }
      }
      if (p.dragActive) {
        p.nodes[NODE_COUNT - 1].lerp(p.dragTarget, 0.22);
      }
    }

    const tipNode = p.nodes[NODE_COUNT - 1];
    const prevNode = p.nodes[NODE_COUNT - 2];

    // 3. Card pendulum & spin dynamics
    const strapAngleZ = Math.atan2(
      tipNode.x - prevNode.x,
      Math.max(0.05, prevNode.y - tipNode.y),
    );
    const tipVelX = (tipNode.x - p.prevNodes[NODE_COUNT - 1].x) / Math.max(dt, 0.001);
    const tipVelZ = (tipNode.z - p.prevNodes[NODE_COUNT - 1].z) / Math.max(dt, 0.001);

    const targetZ = strapAngleZ * 0.9 - tipVelX * 0.035;
    const targetX = 0.04 + tipVelZ * 0.04 + (p.dragActive ? 0.08 : 0);

    // Critically damped springs for pitch & roll
    p.velZ += (targetZ - p.rotZ) * 42 * dt;
    p.velZ *= Math.exp(-7.5 * dt);
    p.rotZ += p.velZ * dt;

    p.velX += (targetX - p.rotX) * 38 * dt;
    p.velX *= Math.exp(-7.5 * dt);
    p.rotX += p.velX * dt;

    // Yaw spin with magnetic detent toward 0 (front) or PI (back)
    if (!p.dragActive) {
      const nearestHalfTurn = Math.round(p.rotY / Math.PI) * Math.PI;
      const detentPull = (nearestHalfTurn - p.rotY) * 6.5;
      p.velY += detentPull * dt;
      p.velY *= Math.exp(-2.8 * dt);

      // Gentle idle micro-sway when settled
      if (Math.abs(p.velY) < 0.08 && Math.abs(nearestHalfTurn - p.rotY) < 0.08) {
        p.rotY += Math.sin(t * 0.85) * 0.0008;
      }
    } else {
      p.velY *= Math.exp(-3.5 * dt);
    }
    p.rotY += p.velY * dt;

    // Notify UI whether back face is currently visible
    const normalizedYaw = Math.abs(((p.rotY % (Math.PI * 2)) + Math.PI * 2) % (Math.PI * 2));
    const isBack = normalizedYaw > Math.PI * 0.5 && normalizedYaw < Math.PI * 1.5;
    if (isBack !== p.reportedBack) {
      p.reportedBack = isBack;
      onFaceChange?.(isBack);
    }

    if (cardPivotRef.current) {
      cardPivotRef.current.position.copy(tipNode);
      cardPivotRef.current.rotation.set(p.rotX, p.rotY, p.rotZ);
    }

    // 4. Update lanyard ribbon mesh geometry
    for (let i = 0; i < NODE_COUNT; i++) {
      tmpCurvePts[i].copy(p.nodes[i]);
    }
    const geo = ribbonGeoRef.current ?? ribbonGeometry;
    const posAttr = geo.attributes.position as THREE.BufferAttribute;
    const arr = posAttr.array as Float32Array;

    tmpCardSide.set(Math.cos(p.rotY), 0, -Math.sin(p.rotY)).normalize();

    for (let i = 0; i < RIBBON_SAMPLES; i++) {
      const u = i / (RIBBON_SAMPLES - 1);
      tmpCurve.getPoint(u, tmpPos);
      tmpCurve.getTangent(u, tmpTan);

      // Smoothly twist ribbon lateral vector from fixed top anchor to card's current yaw
      tmpSide.copy(tmpTopSide).lerp(tmpCardSide, Math.pow(u, 1.35)).normalize();
      // Keep ribbon perpendicular to tangent
      tmpNormal.crossVectors(tmpTan, tmpSide).normalize();
      tmpSide.crossVectors(tmpNormal, tmpTan).normalize();

      const idx = i * 6;
      arr[idx + 0] = tmpPos.x - tmpSide.x * RIBBON_HALF_WIDTH;
      arr[idx + 1] = tmpPos.y - tmpSide.y * RIBBON_HALF_WIDTH;
      arr[idx + 2] = tmpPos.z - tmpSide.z * RIBBON_HALF_WIDTH;

      arr[idx + 3] = tmpPos.x + tmpSide.x * RIBBON_HALF_WIDTH;
      arr[idx + 4] = tmpPos.y + tmpSide.y * RIBBON_HALF_WIDTH;
      arr[idx + 5] = tmpPos.z + tmpSide.z * RIBBON_HALF_WIDTH;
    }

    posAttr.needsUpdate = true;
    geo.computeVertexNormals();
  });

  return (
    <>
      {/* Lanyard Strap Ribbon */}
      <mesh geometry={ribbonGeometry}>
        <meshStandardMaterial
          map={strapTexture}
          roughness={0.62}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>

      {/* Card Pivot at Clasp Connection */}
      <group
        ref={cardPivotRef}
        position={[0, REST_CLASP_Y, 0]}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
        }}
        onPointerOut={() => setHovered(false)}
        onPointerDown={(e) => {
          e.stopPropagation();
          const p = physics.current;
          p.dragActive = true;
          p.prevPointerWorld.copy(e.point);
          p.dragTarget.copy(p.nodes[NODE_COUNT - 1]);
          p.grabOffsetLocalX = e.point.x - p.nodes[NODE_COUNT - 1].x;
          setDragging(true);
        }}
        onDoubleClick={(e) => {
          e.stopPropagation();
          physics.current.velY += 13.5;
        }}
      >
        {/* Metallic Swivel Clasp Assembly */}
        <group position={[0, -0.02, 0]}>
          {/* Strap crimp clip */}
          <mesh position={[0, 0.04, 0]}>
            <boxGeometry args={[0.31, 0.14, 0.09]} />
            <meshStandardMaterial color="#c9d0c7" metalness={0.92} roughness={0.22} />
          </mesh>
          {/* Swivel barrel */}
          <mesh position={[0, -0.06, 0]}>
            <cylinderGeometry args={[0.042, 0.042, 0.1, 20]} />
            <meshStandardMaterial color="#d8ded6" metalness={0.95} roughness={0.16} />
          </mesh>
          {/* Split ring linking through card punch slot */}
          <mesh position={[0, -0.2, 0]} rotation={[0, Math.PI / 2, 0]}>
            <torusGeometry args={[0.145, 0.022, 16, 36]} />
            <meshStandardMaterial color="#eef2ec" metalness={0.95} roughness={0.14} />
          </mesh>
        </group>

        {/* Acrylic Pass Body (offset downward from clasp) */}
        <group position={[0, -CLASP_OFFSET_Y, 0]}>
          {/* Smoked Translucent Extruded Acrylic Slab */}
          <mesh geometry={slabGeometry}>
            <meshPhysicalMaterial
              color="#141a12"
              roughness={0.14}
              metalness={0.08}
              clearcoat={1}
              clearcoatRoughness={0.08}
              reflectivity={0.95}
              ior={1.49}
              transparent
              opacity={0.9}
            />
          </mesh>

          {/* Front Printed Acrylic Face */}
          <mesh
            geometry={faceGeometry}
            position={[0, 0, CARD_D / 2 + BEVEL + 0.002]}
          >
            <meshPhysicalMaterial
              map={frontTexture}
              roughness={0.18}
              metalness={0.05}
              clearcoat={1}
              clearcoatRoughness={0.07}
              reflectivity={0.92}
              transparent
              opacity={0.97}
            />
          </mesh>

          {/* Back High-Contrast Electric Lime Face */}
          <mesh
            geometry={faceGeometry}
            position={[0, 0, -(CARD_D / 2 + BEVEL + 0.002)]}
            rotation={[0, Math.PI, 0]}
          >
            <meshPhysicalMaterial
              map={backTexture}
              roughness={0.32}
              metalness={0.04}
              clearcoat={0.45}
              clearcoatRoughness={0.2}
            />
          </mesh>
        </group>
      </group>
    </>
  );
}

export interface LanyardPassSceneProps {
  profile: PortfolioProfile;
  flipSignal: number;
  resetSignal: number;
  onFaceChange?: (isBack: boolean) => void;
}

export function LanyardPassScene({
  profile,
  flipSignal,
  resetSignal,
  onFaceChange,
}: LanyardPassSceneProps) {
  return (
    <Canvas
      dpr={[1, 2]}
      camera={{ position: [0, 0.25, 6.2], fov: 40 }}
      gl={{
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      }}
      className="h-full w-full touch-none"
    >
      <ambientLight intensity={0.65} />
      <directionalLight position={[4, 5, 5]} intensity={2.2} color="#f5ffe0" />
      <directionalLight position={[-5, 2, 4]} intensity={1.1} color="#c5e4ff" />
      <pointLight position={[3.2, 0.5, 2.2]} intensity={6} color="#d8ff3f" distance={10} />

      <Environment resolution={256}>
        <group rotation={[-Math.PI / 4, 0, 0]}>
          {/* Diagonal overhead acrylic specular glare strip */}
          <Lightformer
            form="rect"
            intensity={3.6}
            color="#ffffff"
            scale={[10, 1.4, 1]}
            position={[0, 3.5, 4]}
            rotation={[0, 0, -0.45]}
          />
          {/* Right electric-lime rim reflection */}
          <Lightformer
            form="rect"
            intensity={4.2}
            color="#d8ff3f"
            scale={[2.2, 8, 1]}
            position={[5, 0, 2]}
            rotation={[0, -Math.PI / 2, 0]}
          />
          {/* Left cool edge fill */}
          <Lightformer
            form="rect"
            intensity={1.6}
            color="#bfe4ff"
            scale={[2, 8, 1]}
            position={[-5, 0, 2]}
            rotation={[0, Math.PI / 2, 0]}
          />
        </group>
      </Environment>

      <LanyardRig
        profile={profile}
        flipSignal={flipSignal}
        resetSignal={resetSignal}
        onFaceChange={onFaceChange}
      />
    </Canvas>
  );
}
