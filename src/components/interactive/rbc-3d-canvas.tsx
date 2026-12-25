"use client";

import * as React from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { RbcMorphologyId } from "@/lib/rbc-morphologies";

export interface Rbc3DCanvasProps {
  morphology: RbcMorphologyId;
  cutaway: boolean;
  showNormalGhost: boolean;
  sickleSeverity: number; // 0 (oxygenated disc) to 1 (fully deoxygenated crescent)
  autoRotate: boolean;
  resetSignal: number;
  zoomSignal: { seq: number; factor: number };
  onWebglUnavailable: (reason: string) => void;
}

function disposeMeshResources(mesh: THREE.Object3D) {
  mesh.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    const mat = m.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
    else if (mat) mat.dispose();
  });
}

/**
 * Generates a realistic biconcave/target/hypochromic/macro-ovalocyte/spherocyte geometry
 * via Evans-Fung style radial thickness profile spun with LatheGeometry.
 */
function buildLatheRbcGeometry(
  type: RbcMorphologyId,
  cutaway: boolean
): THREE.BufferGeometry {
  const segs = 40;
  const pts: THREE.Vector2[] = [];

  // Default disc radius and thickness profile coefficients
  let radius = 1.65;
  let scaleZ = 1.0;

  const thicknessAt = (rn: number): number => {
    const r2 = rn * rn;
    const r4 = r2 * r2;
    if (type === "spherocyte") {
      // Nearly spherical — complete loss of central concavity
      return Math.sqrt(Math.max(0, 1 - r2)) * 1.15;
    }
    if (type === "ida") {
      // Smaller, flatter center → exaggerated central pallor
      return Math.sqrt(Math.max(0, 1 - r2)) * (0.04 + 0.56 * r2 + 0.1 * r4);
    }
    if (type === "megaloblastic") {
      // Larger, plumper ovalocyte with reduced central concavity
      return Math.sqrt(Math.max(0, 1 - r2)) * (0.34 + 0.36 * r2 + 0.1 * r4);
    }
    if (type === "target") {
      // Codocyte ("Mexican hat"): raised central dome, thin mid-ring, thick outer rim
      const base = Math.sqrt(Math.max(0, 1 - r2));
      const dome = 0.34 * Math.exp(-r2 * 10.5);
      const rim = 0.62 * Math.exp(-Math.pow(rn - 0.78, 2) * 16.0);
      return base * (0.1 + rim) + dome;
    }
    // Normal Evans-Fung biconcave disc
    return Math.sqrt(Math.max(0, 1 - r2)) * (0.11 + 0.72 * r2 - 0.14 * r4);
  };

  if (type === "spherocyte") {
    radius = 1.24;
  } else if (type === "ida") {
    radius = 1.32;
  } else if (type === "megaloblastic") {
    radius = 2.02;
    scaleZ = 0.78;
  } else if (type === "target") {
    radius = 1.7;
  }

  // Top surface from center -> rim -> bottom surface back to center
  for (let i = 0; i <= segs; i++) {
    const rn = i / segs;
    const x = Math.max(0.002, rn * radius);
    const y = thicknessAt(rn);
    pts.push(new THREE.Vector2(x, y));
  }
  for (let i = segs; i >= 0; i--) {
    const rn = i / segs;
    const x = Math.max(0.002, rn * radius);
    const y = -thicknessAt(rn);
    pts.push(new THREE.Vector2(x, y));
  }

  const phiLength = cutaway ? Math.PI * 1.15 : Math.PI * 2;
  const phiStart = cutaway ? Math.PI * 0.42 : 0;
  const geo = new THREE.LatheGeometry(pts, 56, phiStart, phiLength);
  if (scaleZ !== 1.0) {
    geo.scale(1, 1, scaleZ);
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Generates an interactive Sickle Cell (drepanocyte) transitioning smoothly
 * from a plump disc (severity=0) to a rigid curved crescent (severity=1).
 */
function buildSickleGeometry(severity: number, cutaway: boolean): THREE.BufferGeometry {
  const s = Math.min(1, Math.max(0, severity));
  if (s < 0.08) {
    return buildLatheRbcGeometry("normal", cutaway);
  }

  const arcSpan = 0.5 + s * 1.65;
  const curvePts: THREE.Vector3[] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps - 0.5;
    const angle = t * arcSpan;
    const arcR = 2.05 - s * 0.25;
    const x = Math.sin(angle) * arcR * (0.75 + s * 0.4);
    const z = (Math.cos(angle) - 1) * arcR * (0.28 + s * 0.58);
    curvePts.push(new THREE.Vector3(x, 0, z));
  }

  const curve = new THREE.CatmullRomCurve3(curvePts);
  const radialSegs = 16;
  const tubularSegs = 40;
  const geo = new THREE.TubeGeometry(curve, tubularSegs, 0.46, radialSegs, false);

  // Taper tips sharply into classic pointed drepanocyte ends
  const pos = geo.attributes.position as THREE.BufferAttribute;
  const tmp = new THREE.Vector3();
  const center = new THREE.Vector3();
  for (let i = 0; i <= tubularSegs; i++) {
    const u = i / tubularSegs;
    curve.getPointAt(u, center);
    const taper = Math.sin(u * Math.PI);
    const widthScale = Math.max(0.06, Math.pow(taper, 0.65 + s * 0.4));
    const heightScale = widthScale * (0.55 - s * 0.14);
    for (let j = 0; j <= radialSegs; j++) {
      const idx = i * (radialSegs + 1) + j;
      tmp.fromBufferAttribute(pos, idx).sub(center);
      tmp.y *= heightScale;
      tmp.x *= widthScale;
      tmp.z *= widthScale;
      tmp.add(center);
      pos.setXYZ(idx, tmp.x, tmp.y, tmp.z);
    }
  }

  // Optional cutaway slice for inspecting rigid HbS polymerization core
  if (cutaway) {
    for (let i = 0; i < pos.count; i++) {
      if (pos.getY(i) > 0.08 && Math.abs(pos.getX(i)) < 1.35) {
        pos.setY(i, 0.08);
      }
    }
  }

  pos.needsUpdate = true;
  geo.computeVertexNormals();
  return geo;
}

export default function Rbc3DCanvas({
  morphology,
  cutaway,
  showNormalGhost,
  sickleSeverity,
  autoRotate,
  resetSignal,
  zoomSignal,
  onWebglUnavailable,
}: Rbc3DCanvasProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const sceneRef = React.useRef<{
    renderer: THREE.WebGLRenderer;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    root: THREE.Group;
    cellMesh: THREE.Mesh | null;
    ghostMesh: THREE.Mesh;
    polymerGroup: THREE.Group;
    autoRotateRef: boolean;
    reducedMotion: boolean;
  } | null>(null);

  // Initialize WebGL scene once
  React.useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebglUnavailable("WebGL is unavailable on this browser or device.");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 410);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onWebglUnavailable("WebGL context lost — displaying accessible haematology reference.");
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      38,
      (container.clientWidth || 640) / Math.max(1, container.clientHeight || 410),
      0.1,
      50
    );
    camera.position.set(0.4, 2.7, 5.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.6;
    controls.maxDistance = 11;
    controls.update();

    // Soft studio medical lighting
    const hemi = new THREE.HemisphereLight(0xfff1f2, 0x334155, 1.1);
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(4, 6, 5);
    const rim = new THREE.DirectionalLight(0x99f6e4, 0.55);
    rim.position.set(-5, 2, -4);
    const under = new THREE.DirectionalLight(0xfecdd3, 0.45);
    under.position.set(0, -5, 3);
    scene.add(hemi, key, rim, under);

    const root = new THREE.Group();
    scene.add(root);

    // Subtle 7.2 µm reference scale ring under the cell
    const ringGeo = new THREE.RingGeometry(1.62, 1.66, 64);
    ringGeo.rotateX(-Math.PI / 2);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0d9488,
      transparent: true,
      opacity: 0.35,
      side: THREE.DoubleSide,
    });
    const refRing = new THREE.Mesh(ringGeo, ringMat);
    refRing.position.y = -1.25;
    scene.add(refRing);

    // Optional wireframe normal discocyte ghost for direct visual size comparison
    const ghostGeo = buildLatheRbcGeometry("normal", false);
    const ghostMat = new THREE.MeshBasicMaterial({
      color: 0x0d9488,
      wireframe: true,
      transparent: true,
      opacity: 0.18,
    });
    const ghostMesh = new THREE.Mesh(ghostGeo, ghostMat);
    ghostMesh.visible = showNormalGhost;
    root.add(ghostMesh);

    // Schematic HbS tactoid fiber bundle (shown inside sickle cutaway)
    const polymerGroup = new THREE.Group();
    const fiberGeo = new THREE.CylinderGeometry(0.032, 0.032, 2.35, 8);
    fiberGeo.rotateZ(Math.PI / 2);
    const fiberMat = new THREE.MeshStandardMaterial({
      color: 0xfbbf24,
      roughness: 0.35,
      metalness: 0.15,
    });
    for (let i = 0; i < 6; i++) {
      const f = new THREE.Mesh(fiberGeo, fiberMat);
      f.position.set(0, 0.02, -0.18 + i * 0.072);
      f.rotation.y = (i - 2.5) * 0.06;
      polymerGroup.add(f);
    }
    polymerGroup.visible = false;
    root.add(polymerGroup);

    sceneRef.current = {
      renderer,
      camera,
      controls,
      root,
      cellMesh: null,
      ghostMesh,
      polymerGroup,
      autoRotateRef: autoRotate && !reducedMotion,
      reducedMotion,
    };

    const motionQuery =
      typeof window !== "undefined"
        ? window.matchMedia?.("(prefers-reduced-motion: reduce)")
        : undefined;
    let isReducedMotion = Boolean(motionQuery?.matches);

    const resizeObs = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      renderer.render(scene, camera);
    });
    resizeObs.observe(container);

    let inView = true;
    let tabVisible = !document.hidden;
    const renderOnce = () => {
      controls.update();
      renderer.render(scene, camera);
    };

    let rafId = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      if (isReducedMotion) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
      if (!inView || !tabVisible) return;
      const s = sceneRef.current;
      if (!s) return;
      if (s.autoRotateRef && !s.reducedMotion) {
        const dt = (now - t0) * 0.001;
        s.root.rotation.y = dt * 0.34;
        s.root.rotation.x = Math.sin(dt * 0.45) * 0.08;
      }
      controls.update();
      renderer.render(scene, camera);
    };

    const startOrRender = () => {
      if (isReducedMotion) {
        if (rafId) {
          cancelAnimationFrame(rafId);
          rafId = 0;
        }
        renderOnce();
      } else if (!rafId) {
        rafId = requestAnimationFrame(tick);
      }
    };

    controls.addEventListener("change", () => {
      if (isReducedMotion) renderer.render(scene, camera);
    });

    const onMotionChange = (e: MediaQueryListEvent) => {
      isReducedMotion = e.matches;
      if (sceneRef.current) sceneRef.current.reducedMotion = isReducedMotion;
      startOrRender();
    };
    motionQuery?.addEventListener?.("change", onMotionChange);

    const io = new IntersectionObserver(
      (entries) => {
        inView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    io.observe(container);
    const onVis = () => {
      tabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    startOrRender();

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      motionQuery?.removeEventListener?.("change", onMotionChange);
      resizeObs.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      controls.dispose();
      disposeMeshResources(scene);
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
    };
  }, [onWebglUnavailable]); // eslint-disable-line react-hooks/exhaustive-deps

  // Rebuild erythrocyte geometry on morphology / cutaway / sickleSeverity change
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;

    if (s.cellMesh) {
      s.root.remove(s.cellMesh);
      s.cellMesh.geometry.dispose();
      (s.cellMesh.material as THREE.Material).dispose();
    }

    const palette: Record<RbcMorphologyId, number> = {
      normal: 0xdc2626,
      ida: 0xfb7185,
      megaloblastic: 0xb91c1c,
      sickle: 0x991b1b,
      spherocyte: 0x9f1239,
      target: 0xe11d48,
    };

    const geo =
      morphology === "sickle"
        ? buildSickleGeometry(sickleSeverity, cutaway)
        : buildLatheRbcGeometry(morphology, cutaway);

    const mat = new THREE.MeshPhysicalMaterial({
      color: palette[morphology],
      roughness: morphology === "ida" ? 0.42 : 0.32,
      metalness: 0.04,
      clearcoat: 0.35,
      clearcoatRoughness: 0.25,
      side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
    });

    const mesh = new THREE.Mesh(geo, mat);
    s.root.add(mesh);
    s.cellMesh = mesh;

    s.polymerGroup.visible = morphology === "sickle" && cutaway && sickleSeverity > 0.35;
  }, [morphology, cutaway, sickleSeverity]);

  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;
    s.ghostMesh.visible = showNormalGhost && morphology !== "normal";
    s.autoRotateRef = autoRotate && !s.reducedMotion;
  }, [showNormalGhost, morphology, autoRotate]);

  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || resetSignal === 0) return;
    s.camera.position.set(0.4, 2.7, 5.8);
    s.controls.target.set(0, 0, 0);
    s.root.rotation.set(0, 0, 0);
    s.controls.update();
  }, [resetSignal]);

  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || zoomSignal.seq === 0) return;
    const offset = s.camera.position.clone().sub(s.controls.target);
    const nextLen = Math.min(11, Math.max(2.6, offset.length() * zoomSignal.factor));
    offset.setLength(nextLen);
    s.camera.position.copy(s.controls.target).add(offset);
    s.controls.update();
  }, [zoomSignal]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`Interactive schematic 3D illustration of a ${morphology} red blood cell${cutaway ? " in cross-section cutaway view" : ""}.`}
      className="h-[360px] w-full cursor-grab active:cursor-grabbing sm:h-[420px]"
    />
  );
}
