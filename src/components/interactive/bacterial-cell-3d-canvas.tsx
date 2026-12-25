"use client";

import * as React from "react";
import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import type { BacterialLayer, GramType } from "@/lib/bacterial-structures";

export interface BacterialCellCanvasProps {
  gramType: GramType;
  cutaway: boolean;
  autoRotate: boolean;
  visibleLayers: Record<BacterialLayer, boolean>;
  selectedId: string;
  onSelect: (structureId: string) => void;
  resetSignal: number;
  zoomDeltaSignal: { seq: number; factor: number };
  onWebglUnavailable: (reason: string) => void;
}

function disposeObject3D(root: THREE.Object3D) {
  root.traverse((obj) => {
    const mesh = obj as THREE.Mesh;
    if (mesh.geometry) {
      mesh.geometry.dispose();
    }
    const mat = mesh.material as THREE.Material | THREE.Material[] | undefined;
    if (Array.isArray(mat)) {
      mat.forEach((m) => m.dispose());
    } else if (mat) {
      mat.dispose();
    }
  });
}

function makeCapsuleShellGeometry(
  radius: number,
  bodyLength: number,
  openHalf: boolean
): THREE.BufferGeometry {
  // Lathe profile along Y axis so rotating around Z aligns it horizontally like a bacillus
  const pts: THREE.Vector2[] = [];
  const capSegs = 12;
  const halfLen = bodyLength / 2;

  for (let i = 0; i <= capSegs; i++) {
    const a = -Math.PI / 2 + (Math.PI / 2) * (i / capSegs);
    pts.push(new THREE.Vector2(Math.max(0.002, Math.cos(a) * radius), -halfLen + Math.sin(a) * radius));
  }
  for (let i = 0; i <= capSegs; i++) {
    const a = (Math.PI / 2) * (i / capSegs);
    pts.push(new THREE.Vector2(Math.max(0.002, Math.cos(a) * radius), halfLen + Math.sin(a) * radius));
  }

  const phiLength = openHalf ? Math.PI * 1.18 : Math.PI * 2;
  const phiStart = openHalf ? Math.PI * 0.42 : 0;
  const geo = new THREE.LatheGeometry(pts, 36, phiStart, phiLength);
  geo.rotateZ(Math.PI / 2);
  geo.computeVertexNormals();
  return geo;
}

export default function BacterialCell3DCanvas({
  gramType,
  cutaway,
  autoRotate,
  visibleLayers,
  selectedId,
  onSelect,
  resetSignal,
  zoomDeltaSignal,
  onWebglUnavailable,
}: BacterialCellCanvasProps) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const sceneRef = React.useRef<{
    renderer: THREE.WebGLRenderer;
    camera: THREE.PerspectiveCamera;
    controls: OrbitControls;
    envelopeGroup: THREE.Group;
    appendagesGroup: THREE.Group;
    internalGroup: THREE.Group;
    outerMembraneMesh: THREE.Mesh | null;
    cellWallMesh: THREE.Mesh | null;
    capsuleMesh: THREE.Mesh | null;
    plasmaMesh: THREE.Mesh | null;
    flagellumGroup: THREE.Group;
    cellRoot: THREE.Group;
    selectableMeshes: THREE.Object3D[];
    highlightMap: Map<string, THREE.MeshStandardMaterial[]>;
    flagellumMat: THREE.MeshStandardMaterial;
    autoRotateRef: boolean;
    reducedMotion: boolean;
  } | null>(null);

  const onSelectRef = React.useRef(onSelect);
  React.useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  // Mount Three.js scene once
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
    renderer.toneMappingExposure = 1.05;
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      onWebglUnavailable("WebGL rendering context was lost. Showing accessible summary.");
    };
    renderer.domElement.addEventListener("webglcontextlost", handleContextLost, false);

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      40,
      (container.clientWidth || 640) / Math.max(1, container.clientHeight || 420),
      0.1,
      60
    );
    camera.position.set(0.4, 2.2, 7.6);

    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 3.2;
    controls.maxDistance = 13;
    controls.target.set(0, 0, 0);
    controls.update();

    // Neutral medical-education studio lighting
    const hemi = new THREE.HemisphereLight(0xf8fafc, 0x334155, 1.15);
    const keyLight = new THREE.DirectionalLight(0xffffff, 1.45);
    keyLight.position.set(4, 6, 6);
    const rimLight = new THREE.DirectionalLight(0x99f6e4, 0.6);
    rimLight.position.set(-5, 2.5, -4);
    const fillLight = new THREE.DirectionalLight(0xe0f2fe, 0.5);
    fillLight.position.set(-2, -4, 4);
    scene.add(hemi, keyLight, rimLight, fillLight);

    const cellRoot = new THREE.Group();
    const envelopeGroup = new THREE.Group();
    const appendagesGroup = new THREE.Group();
    const internalGroup = new THREE.Group();
    cellRoot.add(envelopeGroup, appendagesGroup, internalGroup);
    scene.add(cellRoot);

    const selectableMeshes: THREE.Object3D[] = [];
    const highlightMap = new Map<string, THREE.MeshStandardMaterial[]>();
    const registerMat = (id: string, mat: THREE.MeshStandardMaterial) => {
      const list = highlightMap.get(id) ?? [];
      list.push(mat);
      highlightMap.set(id, list);
    };

    // ── Internal Structures ──────────────────────────────────
    // Nucleoid supercoiled DNA loop
    const nucleoidPts: THREE.Vector3[] = [];
    for (let i = 0; i <= 120; i++) {
      const t = (i / 120) * Math.PI * 2;
      const x = Math.cos(t) * 1.15 + Math.sin(t * 5) * 0.16;
      const y = Math.sin(t * 3) * 0.34;
      const z = Math.sin(t) * 0.42 + Math.cos(t * 4) * 0.16;
      nucleoidPts.push(new THREE.Vector3(x, y, z));
    }
    const nucleoidCurve = new THREE.CatmullRomCurve3(nucleoidPts, true);
    const nucleoidGeo = new THREE.TubeGeometry(nucleoidCurve, 128, 0.065, 10, true);
    const nucleoidMat = new THREE.MeshStandardMaterial({
      color: 0x0d9488,
      roughness: 0.35,
      metalness: 0.08,
    });
    const nucleoidMesh = new THREE.Mesh(nucleoidGeo, nucleoidMat);
    nucleoidMesh.userData.structureId = "nucleoid";
    internalGroup.add(nucleoidMesh);
    selectableMeshes.push(nucleoidMesh);
    registerMat("nucleoid", nucleoidMat);

    // Plasmid extrachromosomal ring
    const plasmidGeo = new THREE.TorusGeometry(0.28, 0.042, 12, 32);
    const plasmidMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      roughness: 0.3,
      metalness: 0.15,
    });
    const plasmidMesh = new THREE.Mesh(plasmidGeo, plasmidMat);
    plasmidMesh.position.set(1.22, -0.32, 0.35);
    plasmidMesh.rotation.set(0.6, 0.4, 0.2);
    plasmidMesh.userData.structureId = "plasmid";
    internalGroup.add(plasmidMesh);
    selectableMeshes.push(plasmidMesh);
    registerMat("plasmid", plasmidMat);

    // Second accessory plasmid
    const plasmidMesh2 = new THREE.Mesh(plasmidGeo, plasmidMat);
    plasmidMesh2.scale.setScalar(0.75);
    plasmidMesh2.position.set(-1.35, 0.38, -0.2);
    plasmidMesh2.rotation.set(-0.5, 0.8, 0.3);
    plasmidMesh2.userData.structureId = "plasmid";
    internalGroup.add(plasmidMesh2);
    selectableMeshes.push(plasmidMesh2);

    // 70S Ribosomes via InstancedMesh for optimal draw-call performance
    const riboCount = 46;
    const riboGeo = new THREE.SphereGeometry(0.065, 10, 10);
    const riboMat = new THREE.MeshStandardMaterial({
      color: 0x1e3a5f,
      roughness: 0.45,
      metalness: 0.12,
    });
    const riboInst = new THREE.InstancedMesh(riboGeo, riboMat, riboCount);
    riboInst.userData.structureId = "ribosomes";
    const dummy = new THREE.Object3D();
    for (let i = 0; i < riboCount; i++) {
      // Deterministic golden-angle scatter inside bacillus lumen
      const angle = i * 2.39996;
      const frac = ((i * 7) % riboCount) / riboCount;
      const r = 0.22 + (frac % 0.65) * 0.72;
      const x = (Math.sin(i * 1.7) * 1.6);
      const y = Math.cos(angle) * r * 0.72;
      const z = Math.sin(angle) * r * 0.72;
      dummy.position.set(x, y, z);
      dummy.scale.setScalar(0.85 + ((i * 3) % 4) * 0.1);
      dummy.updateMatrix();
      riboInst.setMatrixAt(i, dummy.matrix);
    }
    riboInst.instanceMatrix.needsUpdate = true;
    internalGroup.add(riboInst);
    selectableMeshes.push(riboInst);
    registerMat("ribosomes", riboMat);

    // ── Appendages (Flagellum + Pili/Fimbriae) ──────────────
    const flagellumGroup = new THREE.Group();
    const flagPoints: THREE.Vector3[] = [];
    for (let i = 0; i <= 32; i++) {
      const t = i / 32;
      flagPoints.push(
        new THREE.Vector3(
          2.95 + t * 3.1,
          Math.sin(t * Math.PI * 3.2) * (0.25 + t * 0.22),
          Math.cos(t * Math.PI * 3.2) * (0.18 + t * 0.18)
        )
      );
    }
    const flagCurve = new THREE.CatmullRomCurve3(flagPoints);
    const flagGeo = new THREE.TubeGeometry(flagCurve, 64, 0.055, 10, false);
    const flagellumMat = new THREE.MeshStandardMaterial({
      color: 0x14b8a6,
      roughness: 0.4,
      metalness: 0.1,
    });
    const flagMesh = new THREE.Mesh(flagGeo, flagellumMat);
    flagMesh.userData.structureId = "flagellum";
    const hookGeo = new THREE.SphereGeometry(0.11, 14, 14);
    const hookMesh = new THREE.Mesh(hookGeo, flagellumMat);
    hookMesh.position.set(2.92, 0, 0);
    hookMesh.userData.structureId = "flagellum";
    flagellumGroup.add(flagMesh, hookMesh);
    appendagesGroup.add(flagellumGroup);
    selectableMeshes.push(flagMesh, hookMesh);
    registerMat("flagellum", flagellumMat);

    // Pili / Fimbriae around the exterior surface using InstancedMesh
    const piliCount = 34;
    const piliGeo = new THREE.CylinderGeometry(0.014, 0.022, 0.46, 6);
    const piliMat = new THREE.MeshStandardMaterial({
      color: 0x64748b,
      roughness: 0.6,
      metalness: 0.05,
    });
    const piliInst = new THREE.InstancedMesh(piliGeo, piliMat, piliCount);
    piliInst.userData.structureId = "pili";
    const up = new THREE.Vector3(0, 1, 0);
    const dir = new THREE.Vector3();
    for (let i = 0; i < piliCount; i++) {
      const a = i * 2.39996;
      const x = ((i / (piliCount - 1)) - 0.5) * 3.1;
      const ny = Math.cos(a);
      const nz = Math.sin(a);
      dir.set(0, ny, nz).normalize();
      dummy.position.set(x, ny * 1.48, nz * 1.48);
      dummy.quaternion.setFromUnitVectors(up, dir);
      dummy.scale.set(1, 0.8 + ((i * 5) % 4) * 0.14, 1);
      dummy.updateMatrix();
      piliInst.setMatrixAt(i, dummy.matrix);
    }
    piliInst.instanceMatrix.needsUpdate = true;
    appendagesGroup.add(piliInst);
    selectableMeshes.push(piliInst);
    registerMat("pili", piliMat);

    sceneRef.current = {
      renderer,
      camera,
      controls,
      envelopeGroup,
      appendagesGroup,
      internalGroup,
      outerMembraneMesh: null,
      cellWallMesh: null,
      capsuleMesh: null,
      plasmaMesh: null,
      flagellumGroup,
      cellRoot,
      selectableMeshes,
      highlightMap,
      flagellumMat,
      autoRotateRef: autoRotate && !reducedMotion,
      reducedMotion,
    };

    // Raycaster pointer picking (only fires when user clicks, not drags)
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    let downX = 0;
    let downY = 0;
    const onPointerDown = (e: PointerEvent) => {
      downX = e.clientX;
      downY = e.clientY;
    };
    const onPointerUp = (e: PointerEvent) => {
      if (Math.hypot(e.clientX - downX, e.clientY - downY) > 6) return;
      const rect = renderer.domElement.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const isObjectVisibleInHierarchy = (obj: THREE.Object3D): boolean => {
        let cur: THREE.Object3D | null = obj;
        while (cur) {
          if (!cur.visible) return false;
          cur = cur.parent;
        }
        return true;
      };
      const targets = sceneRef.current?.selectableMeshes.filter(isObjectVisibleInHierarchy) ?? [];
      const hits = raycaster.intersectObjects(targets, false);
      const hitId = hits[0]?.object?.userData?.structureId as string | undefined;
      if (hitId) {
        onSelectRef.current(hitId);
      }
    };
    renderer.domElement.addEventListener("pointerdown", onPointerDown);
    renderer.domElement.addEventListener("pointerup", onPointerUp);

    // ResizeObserver for container-aware responsive canvas
    const resizeObs = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const w = Math.max(1, entry.contentRect.width);
      const h = Math.max(1, entry.contentRect.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObs.observe(container);

    // Pause animation when off-screen or tab hidden
    let isInView = true;
    let isTabVisible = !document.hidden;
    const intersectionObs = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObs.observe(container);
    const onVisChange = () => {
      isTabVisible = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisChange);

    // Imperative animation loop (zero React setState inside rAF)
    let rafId = 0;
    const startTime = performance.now();
    const tick = (now: number) => {
      rafId = requestAnimationFrame(tick);
      if (!isInView || !isTabVisible) return;

      const s = sceneRef.current;
      if (!s) return;

      const elapsed = (now - startTime) * 0.001;
      if (s.autoRotateRef && !s.reducedMotion) {
        s.cellRoot.rotation.y = Math.sin(elapsed * 0.25) * 0.35 + elapsed * 0.16;
      }
      if (!s.reducedMotion) {
        s.flagellumGroup.rotation.x = Math.sin(elapsed * 3.8) * 0.14;
      }

      controls.update();
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      resizeObs.disconnect();
      intersectionObs.disconnect();
      document.removeEventListener("visibilitychange", onVisChange);
      renderer.domElement.removeEventListener("pointerdown", onPointerDown);
      renderer.domElement.removeEventListener("pointerup", onPointerUp);
      renderer.domElement.removeEventListener("webglcontextlost", handleContextLost);
      controls.dispose();
      disposeObject3D(scene);
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
      sceneRef.current = null;
    };
  }, [onWebglUnavailable]); // eslint-disable-line react-hooks/exhaustive-deps

  // Rebuild envelope shells when gramType or cutaway changes
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;

    // Remove & dispose previous envelope meshes
    for (const id of ["capsule", "outer-membrane", "cell-wall", "plasma-membrane"]) {
      s.highlightMap.delete(id);
    }
    const oldMeshes = [s.capsuleMesh, s.outerMembraneMesh, s.cellWallMesh, s.plasmaMesh];
    oldMeshes.forEach((m) => {
      if (!m) return;
      s.envelopeGroup.remove(m);
      const idx = s.selectableMeshes.indexOf(m);
      if (idx >= 0) s.selectableMeshes.splice(idx, 1);
      m.geometry.dispose();
      (m.material as THREE.Material).dispose();
    });

    const addShell = (
      id: string,
      radius: number,
      length: number,
      color: number,
      opacity: number,
      roughness: number
    ) => {
      const geo = makeCapsuleShellGeometry(radius, length, cutaway);
      const mat = new THREE.MeshStandardMaterial({
        color,
        transparent: opacity < 1,
        opacity,
        roughness,
        metalness: 0.06,
        side: cutaway ? THREE.DoubleSide : THREE.FrontSide,
        depthWrite: opacity >= 0.85,
      });
      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.structureId = id;
      s.envelopeGroup.add(mesh);
      s.selectableMeshes.push(mesh);
      s.highlightMap.set(id, [mat]);
      return mesh;
    };

    // Plasma membrane (innermost)
    s.plasmaMesh = addShell("plasma-membrane", 0.94, 2.55, 0xf59e0b, cutaway ? 0.94 : 0.88, 0.45);

    // Peptidoglycan cell wall: thick purple (Gram+) vs thin violet-pink (Gram-)
    const wallRadius = gramType === "positive" ? 1.16 : 1.03;
    const wallColor = gramType === "positive" ? 0x7c3aed : 0xa78bfa;
    s.cellWallMesh = addShell("cell-wall", wallRadius, 2.58, wallColor, cutaway ? 0.92 : 0.65, 0.5);

    // Outer LPS membrane (Gram-negative only)
    s.outerMembraneMesh =
      gramType === "negative"
        ? addShell("outer-membrane", 1.17, 2.6, 0xec4899, cutaway ? 0.9 : 0.52, 0.42)
        : null;

    // Outer gelatinous capsule (translucent cyan halo)
    s.capsuleMesh = addShell("capsule", 1.32, 2.62, 0x38bdf8, 0.24, 0.25);

    // Adjust flagellum attachment slightly
    s.flagellumGroup.position.x = gramType === "positive" ? 0 : 0.02;
  }, [gramType, cutaway]);

  // Sync visibility, auto-rotate & selection highlight without recreating scene
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s) return;

    s.envelopeGroup.visible = visibleLayers.envelope;
    s.appendagesGroup.visible = visibleLayers.appendages;
    s.internalGroup.visible = visibleLayers.internal;
    s.autoRotateRef = autoRotate && !s.reducedMotion;

    for (const [id, mats] of s.highlightMap.entries()) {
      const isSelected = id === selectedId;
      for (const m of mats) {
        m.emissive.setHex(isSelected ? 0x14b8a6 : 0x000000);
        m.emissiveIntensity = isSelected ? 0.38 : 0;
      }
    }
  }, [visibleLayers, autoRotate, selectedId, gramType, cutaway]);

  // Camera reset
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || resetSignal === 0) return;
    s.camera.position.set(0.4, 2.2, 7.6);
    s.controls.target.set(0, 0, 0);
    s.cellRoot.rotation.set(0, 0, 0);
    s.controls.update();
  }, [resetSignal]);

  // Keyboard / button zoom
  React.useEffect(() => {
    const s = sceneRef.current;
    if (!s || zoomDeltaSignal.seq === 0) return;
    const offset = s.camera.position.clone().sub(s.controls.target);
    const nextLen = Math.min(13, Math.max(3.2, offset.length() * zoomDeltaSignal.factor));
    offset.setLength(nextLen);
    s.camera.position.copy(s.controls.target).add(offset);
    s.controls.update();
  }, [zoomDeltaSignal]);

  return (
    <div
      ref={containerRef}
      role="img"
      aria-label={`Interactive schematic 3D illustration of a ${gramType === "positive" ? "Gram-positive" : "Gram-negative"} bacillus showing cell envelope, flagella, pili, nucleoid, ribosomes, and plasmids.`}
      className="h-[380px] w-full cursor-grab active:cursor-grabbing sm:h-[430px]"
    />
  );
}
