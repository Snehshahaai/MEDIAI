"use client";

import * as React from "react";
import * as THREE from "three";

/**
 * Ambient 3D floating glass molecular / cellular lattice rendered behind the landing Hero.
 * Follows all Three.js guardrails: DPR <= 2, context-lost handler, visibility/intersection pause,
 * prefers-reduced-motion respect, zero setState in rAF, full resource disposal on unmount.
 */
export default function Hero3DScene() {
  const containerRef = React.useRef<HTMLDivElement | null>(null);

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
      return;
    }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(container.clientWidth || 800, container.clientHeight || 560);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      42,
      (container.clientWidth || 800) / Math.max(1, container.clientHeight || 560),
      0.1,
      50
    );
    camera.position.set(0, 0, 8.2);

    const hemi = new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.3);
    const key = new THREE.DirectionalLight(0x38bdf8, 1.8);
    key.position.set(5, 5, 6);
    const rim = new THREE.DirectionalLight(0x2dd4bf, 1.4);
    rim.position.set(-6, -2, 3);
    const iris = new THREE.DirectionalLight(0x818cf8, 1.1);
    iris.position.set(0, 6, -4);
    scene.add(hemi, key, rim, iris);

    const group = new THREE.Group();
    group.position.set(2.15, 0.1, -0.5);
    scene.add(group);

    // Outer translucent glass icosahedral lattice
    const shellGeo = new THREE.IcosahedronGeometry(2.35, 2);
    const wireGeo = new THREE.WireframeGeometry(shellGeo);
    const wireMat = new THREE.LineBasicMaterial({
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.19,
    });
    const wire = new THREE.LineSegments(wireGeo, wireMat);
    group.add(wire);

    // Inner glowing core glass orb
    const coreGeo = new THREE.IcosahedronGeometry(1.18, 4);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x0ea5e9,
      roughness: 0.16,
      metalness: 0.15,
      transparent: true,
      opacity: 0.18,
      clearcoat: 1.0,
      clearcoatRoughness: 0.1,
    });
    const core = new THREE.Mesh(coreGeo, coreMat);
    group.add(core);

    // Two tilted orbital rings (medical atom / precision emblem)
    const ringGeo1 = new THREE.TorusGeometry(2.95, 0.018, 12, 96);
    const ringMat1 = new THREE.MeshBasicMaterial({
      color: 0x14b8a6,
      transparent: true,
      opacity: 0.34,
    });
    const ring1 = new THREE.Mesh(ringGeo1, ringMat1);
    ring1.rotation.set(Math.PI * 0.34, 0.25, 0.2);
    group.add(ring1);

    const ringGeo2 = new THREE.TorusGeometry(3.35, 0.014, 12, 96);
    const ringMat2 = new THREE.MeshBasicMaterial({
      color: 0x6366f1,
      transparent: true,
      opacity: 0.28,
    });
    const ring2 = new THREE.Mesh(ringGeo2, ringMat2);
    ring2.rotation.set(-Math.PI * 0.28, -0.4, 0.6);
    group.add(ring2);

    // Instanced floating molecular nodes
    const nodeCount = 54;
    const nodeGeo = new THREE.SphereGeometry(0.065, 10, 10);
    const nodeMat = new THREE.MeshStandardMaterial({
      color: 0x2dd4bf,
      emissive: 0x0284c7,
      emissiveIntensity: 0.55,
      roughness: 0.25,
    });
    const nodes = new THREE.InstancedMesh(nodeGeo, nodeMat, nodeCount);
    const dummy = new THREE.Object3D();
    for (let i = 0; i < nodeCount; i++) {
      const phi = Math.acos(1 - (2 * (i + 0.5)) / nodeCount);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      const r = 2.35 + ((i * 7) % 5) * 0.24;
      dummy.position.set(
        r * Math.sin(phi) * Math.cos(theta),
        r * Math.sin(phi) * Math.sin(theta),
        r * Math.cos(phi)
      );
      dummy.scale.setScalar(0.65 + (i % 4) * 0.22);
      dummy.updateMatrix();
      nodes.setMatrixAt(i, dummy.matrix);
    }
    nodes.instanceMatrix.needsUpdate = true;
    group.add(nodes);

    // Subtle pointer parallax (no setState!)
    let targetRotX = 0;
    let targetRotY = 0;
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      targetRotY = ((e.clientX / window.innerWidth) - 0.5) * 0.45;
      targetRotX = ((e.clientY / window.innerHeight) - 0.5) * 0.25;
    };
    window.addEventListener("pointermove", onPointerMove, { passive: true });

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
      { threshold: 0.02 }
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
      const t = (now - t0) * 0.001;
      if (!reducedMotion) {
        group.rotation.y += (targetRotY + t * 0.14 - group.rotation.y) * 0.05;
        group.rotation.x += (targetRotX + Math.sin(t * 0.35) * 0.12 - group.rotation.x) * 0.05;
        ring1.rotation.z = t * 0.18;
        ring2.rotation.z = -t * 0.12;
        core.scale.setScalar(1 + Math.sin(t * 1.1) * 0.045);
      }
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      resizeObs.disconnect();
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      shellGeo.dispose();
      wireGeo.dispose();
      wireMat.dispose();
      coreGeo.dispose();
      coreMat.dispose();
      ringGeo1.dispose();
      ringMat1.dispose();
      ringGeo2.dispose();
      ringMat2.dispose();
      nodeGeo.dispose();
      nodeMat.dispose();
      nodes.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden opacity-85 dark:opacity-95"
    />
  );
}
