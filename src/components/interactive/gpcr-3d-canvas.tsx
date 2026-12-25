"use client";

import * as React from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { GpcrLayer, LigandMode } from "@/lib/gpcr-states";

export interface Gpcr3DCanvasProps {
  mode: LigandMode;
  visibleLayers: Record<GpcrLayer, boolean>;
  selectedPartId: string;
  onSelectPart: (partId: string) => void;
  autoRotate: boolean;
  resetSignal: number;
  zoomSignal: { seq: number; factor: number };
  onWebglUnavailable: (reason: string) => void;
}

function disposeScene(root: THREE.Object3D) {
  root.traverse((obj) => {
    const m = obj as THREE.Mesh;
    if (m.geometry) m.geometry.dispose();
    const mat = m.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) mat.forEach((x) => x.dispose());
    else if (mat) mat.dispose();
  });
}

export default function Gpcr3DCanvas({
  mode,
  visibleLayers,
  selectedPartId,
  onSelectPart,
  autoRotate,
  resetSignal,
  zoomSignal,
  onWebglUnavailable,
}: Gpcr3DCanvasProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const modeRef = React.useRef<LigandMode>(mode);
  const autoRotateRef = React.useRef<boolean>(autoRotate);
  const onSelectRef = React.useRef(onSelectPart);

  const sceneRef = React.useRef<{
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    root: THREE.Group;
    membraneGroup: THREE.Group;
    receptorGroup: THREE.Group;
    gproteinGroup: THREE.Group;
    tm6Pivot: THREE.Group;
    orthostericMesh: THREE.Mesh;
    orthostericMat: THREE.MeshStandardMaterial;
    allostericMesh: THREE.Mesh;
    galphaGroup: THREE.Group;
    gbgGroup: THREE.Group;
    nucleotideMat: THREE.MeshStandardMaterial;
    signalPulse: THREE.Mesh;
    signalMat: THREE.MeshStandardMaterial;
    highlightMap: Map<string, THREE.MeshStandardMaterial[]>;
    selectable: THREE.Object3D[];
    reducedMotion: boolean;
    // Imperative animation progress (no React setState in rAF!)
    anim: {
      tm6Angle: number;
      ligandY: number;
      galphaX: number;
      galphaY: number;
      effectorGlow: number;
    };
  } | null>(null);

  React.useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  React.useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  React.useEffect(() => {
    onSelectRef.current = onSelectPart;
  }, [onSelectPart]);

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
      onWebglUnavailable("WebGL is unavailable in this browser or device.");
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 420);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.06;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onWebglUnavailable("WebGL context lost — displaying accessible pharmacodynamics guide.");
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 640) / Math.max(1, container.clientHeight || 420),
      0.1,
      60
    );
    camera.position.set(1.6, 1.4, 8.8);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 4.2;
    controls.maxDistance = 14;
    controls.target.set(0.4, -0.35, 0);
    controls.update();

    // Neutral medical-education lighting
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x1e293b, 1.15);
    const key = new THREE.DirectionalLight(0xffffff, 1.45);
    key.position.set(5, 7, 6);
    const rim = new THREE.DirectionalLight(0x99f6e4, 0.55);
    rim.position.set(-6, 3, -4);
    const under = new THREE.DirectionalLight(0xe0e7ff, 0.45);
    under.position.set(0, -5, 4);
    scene.add(hemi, key, rim, under);

    const root = new THREE.Group();
    const membraneGroup = new THREE.Group();
    const receptorGroup = new THREE.Group();
    const gproteinGroup = new THREE.Group();
    root.add(membraneGroup, receptorGroup, gproteinGroup);
    scene.add(root);

    const selectable: THREE.Object3D[] = [];
    const highlightMap = new Map<string, THREE.MeshStandardMaterial[]>();
    const regMat = (id: string, mat: THREE.MeshStandardMaterial) => {
      const arr = highlightMap.get(id) ?? [];
      arr.push(mat);
      highlightMap.set(id, arr);
    };

    // ── Phospholipid Bilayer (InstancedMesh heads + tails) ───
    const lipidCount = 156;
    const headGeo = new THREE.SphereGeometry(0.145, 10, 10);
    const headMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.55,
      metalness: 0.08,
      transparent: true,
      opacity: 0.65,
    });
    const tailGeo = new THREE.CylinderGeometry(0.025, 0.025, 0.72, 6);
    const tailMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      roughness: 0.75,
      metalness: 0.02,
      transparent: true,
      opacity: 0.42,
    });

    const headPositions: THREE.Vector3[] = [];
    for (let ix = -6; ix <= 7; ix++) {
      for (let iz = -3; iz <= 3; iz++) {
        const x = ix * 0.68 + (iz % 2 === 0 ? 0.14 : -0.14);
        const z = iz * 0.64;
        // Leave cavity for 7-TM receptor at (0, z=0) and effector at (2.8, z=0)
        if (Math.hypot(x, z) < 1.15) continue;
        if (Math.hypot(x - 2.85, z) < 0.78) continue;
        headPositions.push(new THREE.Vector3(x, 0.85, z));
        headPositions.push(new THREE.Vector3(x, -0.85, z));
      }
    }
    const usedCount = Math.min(lipidCount, headPositions.length);
    const headsInst = new THREE.InstancedMesh(headGeo, headMat, usedCount);
    const tailsInst = new THREE.InstancedMesh(tailGeo, tailMat, usedCount);
    headsInst.userData.partId = "membrane";
    tailsInst.userData.partId = "membrane";
    const dummy = new THREE.Object3D();
    for (let i = 0; i < usedCount; i++) {
      const p = headPositions[i];
      dummy.position.copy(p);
      dummy.rotation.set(0, 0, 0);
      dummy.scale.setScalar(1);
      dummy.updateMatrix();
      headsInst.setMatrixAt(i, dummy.matrix);

      dummy.position.set(p.x, p.y > 0 ? p.y - 0.46 : p.y + 0.46, p.z);
      dummy.updateMatrix();
      tailsInst.setMatrixAt(i, dummy.matrix);
    }
    headsInst.instanceMatrix.needsUpdate = true;
    tailsInst.instanceMatrix.needsUpdate = true;
    membraneGroup.add(headsInst, tailsInst);
    selectable.push(headsInst);
    regMat("membrane", headMat);

    // ── 7-TM Serpentine GPCR Bundle ──────────────────────────
    const helixGeo = new THREE.CylinderGeometry(0.24, 0.24, 2.35, 18);
    const receptorMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      roughness: 0.36,
      metalness: 0.14,
    });
    const tm6Mat = new THREE.MeshStandardMaterial({
      color: 0x0f766e,
      roughness: 0.32,
      metalness: 0.16,
    });
    regMat("receptor", receptorMat);
    regMat("receptor", tm6Mat);

    const tmAngles = [0, 0.9, 1.8, 2.7, 3.6, 4.5, 5.4];
    const tm6Pivot = new THREE.Group();
    tm6Pivot.position.set(Math.cos(4.5) * 0.72, 0.95, Math.sin(4.5) * 0.72);
    receptorGroup.add(tm6Pivot);

    tmAngles.forEach((a, idx) => {
      const r = idx === 2 || idx === 6 ? 0.66 : 0.74;
      const isTm6 = idx === 5;
      const hMesh = new THREE.Mesh(helixGeo, isTm6 ? tm6Mat : receptorMat);
      hMesh.userData.partId = "receptor";
      if (isTm6) {
        // Pivot around extracellular end so intracellular end swings outward!
        hMesh.position.set(0, -0.95, 0);
        tm6Pivot.add(hMesh);
      } else {
        hMesh.position.set(Math.cos(a) * r, (idx % 2 === 0 ? 0.08 : -0.06), Math.sin(a) * r);
        hMesh.rotation.z = Math.cos(a) * 0.09;
        hMesh.rotation.x = Math.sin(a) * 0.09;
        receptorGroup.add(hMesh);
      }
      selectable.push(hMesh);
    });

    // Subtle extracellular loop rim
    const loopGeo = new THREE.TorusGeometry(0.7, 0.075, 10, 32);
    loopGeo.rotateX(Math.PI / 2);
    const topLoop = new THREE.Mesh(loopGeo, receptorMat);
    topLoop.position.y = 1.18;
    topLoop.userData.partId = "receptor";
    receptorGroup.add(topLoop);
    selectable.push(topLoop);

    // ── Orthosteric Ligand (top pocket) ──────────────────────
    const orthoGeo = new THREE.OctahedronGeometry(0.36, 1);
    const orthostericMat = new THREE.MeshStandardMaterial({
      color: 0x0d9488,
      roughness: 0.28,
      metalness: 0.16,
    });
    const orthostericMesh = new THREE.Mesh(orthoGeo, orthostericMat);
    orthostericMesh.position.set(0, 2.35, 0);
    orthostericMesh.userData.partId = "ligand";
    receptorGroup.add(orthostericMesh);
    selectable.push(orthostericMesh);
    regMat("ligand", orthostericMat);

    // ── Allosteric Modulator (side pocket) ───────────────────
    const alloGeo = new THREE.DodecahedronGeometry(0.28, 0);
    const alloMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      roughness: 0.3,
      metalness: 0.16,
    });
    const allostericMesh = new THREE.Mesh(alloGeo, alloMat);
    allostericMesh.position.set(-1.12, 0.65, 0.55);
    allostericMesh.visible = false;
    allostericMesh.userData.partId = "allosteric-ligand";
    receptorGroup.add(allostericMesh);
    selectable.push(allostericMesh);
    regMat("allosteric-ligand", alloMat);

    // ── Heterotrimeric G-Protein (Gα + GDP/GTP, Gβγ) ─────────
    const galphaGroup = new THREE.Group();
    const galphaGeo = new THREE.SphereGeometry(0.54, 24, 20);
    galphaGeo.scale(1.18, 0.85, 0.92);
    const galphaMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      roughness: 0.38,
      metalness: 0.1,
    });
    const galphaMesh = new THREE.Mesh(galphaGeo, galphaMat);
    galphaMesh.userData.partId = "galpha";
    galphaGroup.add(galphaMesh);
    selectable.push(galphaMesh);
    regMat("galpha", galphaMat);

    // Bound GDP (slate) / GTP (bright green-teal) nucleotide sphere
    const nucGeo = new THREE.SphereGeometry(0.18, 16, 16);
    const nucleotideMat = new THREE.MeshStandardMaterial({
      color: 0x94a3b8,
      roughness: 0.3,
      metalness: 0.15,
    });
    const nucMesh = new THREE.Mesh(nucGeo, nucleotideMat);
    nucMesh.position.set(0.32, -0.34, 0.34);
    nucMesh.userData.partId = "galpha";
    galphaGroup.add(nucMesh);
    galphaGroup.position.set(0.18, -1.78, 0.05);
    gproteinGroup.add(galphaGroup);

    // Gβγ dimer
    const gbgGroup = new THREE.Group();
    const gbGeo = new THREE.SphereGeometry(0.38, 18, 16);
    const gbMat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      roughness: 0.4,
      metalness: 0.1,
    });
    const gbMesh = new THREE.Mesh(gbGeo, gbMat);
    gbMesh.position.set(-0.68, -1.68, -0.18);
    gbMesh.userData.partId = "gbg";
    const ggGeo = new THREE.CapsuleGeometry(0.16, 0.34, 6, 12);
    const ggMesh = new THREE.Mesh(ggGeo, gbMat);
    ggMesh.position.set(-0.98, -1.96, 0.12);
    ggMesh.rotation.z = 0.65;
    ggMesh.userData.partId = "gbg";
    gbgGroup.add(gbMesh, ggMesh);
    gproteinGroup.add(gbgGroup);
    selectable.push(gbMesh, ggMesh);
    regMat("gbg", gbMat);

    // ── Effector Enzyme (Adenylyl Cyclase / PLCβ) ────────────
    const effGeo = new THREE.CylinderGeometry(0.55, 0.65, 2.55, 20);
    const effMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      roughness: 0.38,
      metalness: 0.12,
    });
    const effMesh = new THREE.Mesh(effGeo, effMat);
    effMesh.position.set(2.85, -0.22, 0);
    effMesh.userData.partId = "effector";
    gproteinGroup.add(effMesh);
    selectable.push(effMesh);
    regMat("effector", effMat);

    // Second-messenger signal burst ring beneath effector
    const pulseGeo = new THREE.TorusGeometry(0.55, 0.06, 10, 32);
    pulseGeo.rotateX(Math.PI / 2);
    const signalMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x14b8a6,
      emissiveIntensity: 0.9,
      transparent: true,
      opacity: 0,
    });
    const signalPulse = new THREE.Mesh(pulseGeo, signalMat);
    signalPulse.position.set(2.85, -1.65, 0);
    gproteinGroup.add(signalPulse);

    sceneRef.current = {
      camera,
      controls,
      root,
      membraneGroup,
      receptorGroup,
      gproteinGroup,
      tm6Pivot,
      orthostericMesh,
      orthostericMat,
      allostericMesh,
      galphaGroup,
      gbgGroup,
      nucleotideMat,
      signalPulse,
      signalMat,
      highlightMap,
      selectable,
      reducedMotion,
      anim: {
        tm6Angle: 0,
        ligandY: 2.35,
        galphaX: 0.18,
        galphaY: -1.78,
        effectorGlow: 0,
      },
    };

    // Raycaster pointer picking
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    const onDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const isVisibleInTree = (obj: THREE.Object3D): boolean => {
        let cur: THREE.Object3D | null = obj;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      };
      const hits = raycaster.intersectObjects(selectable, false);
      const hit = hits.find((h) => isVisibleInTree(h.object));
      const id = hit?.object.userData?.partId as string | undefined;
      if (id) onSelectRef.current(id);
    };
    renderer.domElement.addEventListener("pointerdown", onDown);
    renderer.domElement.addEventListener("pointerup", onUp);

    const resizeObs = new ResizeObserver((entries) => {
      const e = entries[0];
      if (!e) return;
      const w = Math.max(1, e.contentRect.width);
      const h = Math.max(1, e.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObs.observe(container);

    let inView = true;
    let tabVisible = !document.hidden;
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

    let rafId = 0;
    const t0 = performance.now();
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!inView || !tabVisible) return;
      const s = sceneRef.current;
      if (!s) return;

      const m = modeRef.current;
      const t = (now - t0) * 0.001;
      const lerp = s.reducedMotion ? 1 : 0.09;

      // Target conformational state per pharmacodynamic mode
      const targetTm6 =
        m === "full_agonist"
          ? 0.44
          : m === "allosteric"
            ? 0.54
            : m === "partial_agonist"
              ? 0.22
              : 0;
      const targetLigY = m === "basal" ? 2.55 : 1.38;
      const targetGaX =
        m === "full_agonist" || m === "allosteric"
          ? 1.92
          : m === "partial_agonist"
            ? 1.05
            : 0.18;
      const targetGaY =
        m === "full_agonist" || m === "allosteric"
          ? -1.48
          : m === "partial_agonist"
            ? -1.62
            : -1.78;
      const targetGlow =
        m === "full_agonist" || m === "allosteric"
          ? 0.85
          : m === "partial_agonist"
            ? 0.35
            : 0;

      s.anim.tm6Angle += (targetTm6 - s.anim.tm6Angle) * lerp;
      s.anim.ligandY += (targetLigY - s.anim.ligandY) * lerp;
      s.anim.galphaX += (targetGaX - s.anim.galphaX) * lerp;
      s.anim.galphaY += (targetGaY - s.anim.galphaY) * lerp;
      s.anim.effectorGlow += (targetGlow - s.anim.effectorGlow) * lerp;

      // TM6 outward swing
      s.tm6Pivot.rotation.z = -s.anim.tm6Angle;

      // Ligand appearance & position
      s.orthostericMesh.visible = m !== "basal";
      s.orthostericMesh.position.y = s.anim.ligandY;
      s.orthostericMat.color.setHex(
        m === "antagonist"
          ? 0xe11d48
          : m === "partial_agonist"
            ? 0xd97706
            : 0x0d9488
      );
      s.allostericMesh.visible = m === "allosteric";

      // Gα–GDP/GTP sliding toward effector enzyme
      s.galphaGroup.position.set(s.anim.galphaX, s.anim.galphaY, 0.05);
      const isGtpBound =
        m === "full_agonist" || m === "partial_agonist" || m === "allosteric";
      s.nucleotideMat.color.setHex(isGtpBound ? 0x10b981 : 0x94a3b8);

      // Effector second-messenger ring pulse
      const pulsePhase = s.reducedMotion ? 0.5 : (Math.sin(t * 3.8) + 1) * 0.5;
      s.signalMat.opacity = s.anim.effectorGlow * (0.35 + pulsePhase * 0.55);
      const ringScale = 0.85 + pulsePhase * (m === "allosteric" ? 0.72 : 0.45);
      s.signalPulse.scale.set(ringScale, ringScale, 1);

      if (autoRotateRef.current && !s.reducedMotion) {
        s.root.rotation.y = Math.sin(t * 0.25) * 0.28;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      renderer.domElement.removeEventListener("pointerdown", onDown);
      renderer.domElement.removeEventListener("pointerup", onUp);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      controls.dispose();
      disposeScene(scene);
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
    };
  }, [onWebglUnavailable]);

  // Sync layers & selection highlights
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;
    s.membraneGroup.visible = visibleLayers.membrane;
    s.receptorGroup.visible = visibleLayers.receptor;
    s.gproteinGroup.visible = visibleLayers.gprotein;

    for (const [id, mats] of s.highlightMap.entries()) {
      const active = id === selectedPartId;
      for (const m of mats) {
        m.emissive.setHex(active ? 0x14b8a6 : 0x000000);
        m.emissiveIntensity = active ? 0.35 : 0;
      }
    }
  }, [visibleLayers, selectedPartId]);

  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || resetSignal === 0) return;
    s.camera.position.set(1.6, 1.4, 8.8);
    s.controls.target.set(0.4, -0.35, 0);
    s.root.rotation.set(0, 0, 0);
    s.controls.update();
  }, [resetSignal]);

  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || zoomSignal.seq === 0) return;
    const offset = s.camera.position.clone().sub(s.controls.target);
    const nextLen = Math.min(14, Math.max(4.2, offset.length() * zoomSignal.factor));
    offset.setLength(nextLen);
    s.camera.position.copy(s.controls.target).add(offset);
    s.controls.update();
  }, [zoomSignal]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`Interactive schematic 3D illustration of a 7-transmembrane G-protein coupled receptor (GPCR) in ${mode.replace("_", " ")} state.`}
      className="h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[430px]"
    />
  );
}
