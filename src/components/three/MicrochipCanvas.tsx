"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { Cpu } from "lucide-react";

/**
 * Clean interactive Three.js 3D Silicon Microchip with brushed metallic pins,
 * matte slate PCB substrate, and calm Prime-blue telemetry ring (no neon colors).
 */
export default function MicrochipCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 360;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 1.65, 6.0);
    camera.lookAt(0, 0, 0);

    const ambientLight = new THREE.AmbientLight(0xdbeafe, 1.3);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 1.8);
    keyLight.position.set(3.5, 4.5, 4);
    scene.add(keyLight);

    const blueFill = new THREE.PointLight(0x00a8e1, 10, 16);
    blueFill.position.set(-3, 2, 3);
    scene.add(blueFill);

    const chipGroup = new THREE.Group();
    chipGroup.rotation.x = 0.42;
    chipGroup.rotation.y = -0.35;
    scene.add(chipGroup);

    // Matte navy PCB substrate
    const pcbGeo = new THREE.BoxGeometry(2.55, 0.12, 2.55);
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x162230,
      metalness: 0.35,
      roughness: 0.55,
    });
    chipGroup.add(new THREE.Mesh(pcbGeo, pcbMat));

    const pcbEdges = new THREE.EdgesGeometry(pcbGeo);
    const pcbEdgeMat = new THREE.LineBasicMaterial({ color: 0x00a8e1, transparent: true, opacity: 0.45 });
    chipGroup.add(new THREE.LineSegments(pcbEdges, pcbEdgeMat));

    // Matte dark silicon package
    const pkgGeo = new THREE.BoxGeometry(1.7, 0.22, 1.7);
    const pkgMat = new THREE.MeshStandardMaterial({
      color: 0x1e293b,
      metalness: 0.65,
      roughness: 0.35,
    });
    const pkgMesh = new THREE.Mesh(pkgGeo, pkgMat);
    pkgMesh.position.y = 0.16;
    chipGroup.add(pkgMesh);

    // Steel-blue silicon die core
    const dieGeo = new THREE.BoxGeometry(0.9, 0.08, 0.9);
    const dieMat = new THREE.MeshStandardMaterial({
      color: 0x0284c7,
      emissive: 0x00a8e1,
      emissiveIntensity: 0.3,
      metalness: 0.85,
      roughness: 0.22,
    });
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    dieMesh.position.y = 0.28;
    chipGroup.add(dieMesh);

    // Metallic brushed pins
    const pinGeo = new THREE.BoxGeometry(0.08, 0.06, 0.32);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0xcbd5e1,
      metalness: 0.9,
      roughness: 0.25,
    });

    const pinsPerSide = 7;
    for (let i = 0; i < pinsPerSide; i++) {
      const offset = -0.78 + i * 0.26;
      for (const zDir of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(offset, 0.09, zDir * 1.06);
        chipGroup.add(pin);
      }
      for (const xDir of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.rotation.y = Math.PI / 2;
        pin.position.set(xDir * 1.06, 0.09, offset);
        chipGroup.add(pin);
      }
    }

    // Subtle steel orbit ring
    const ringGeo = new THREE.TorusGeometry(2.1, 0.012, 12, 96);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00a8e1, transparent: true, opacity: 0.32 });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI / 2.2;
    scene.add(ring);

    const pointer = { x: 0, y: 0 };
    const handlePointerMove = (e: PointerEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    container.addEventListener("pointermove", handlePointerMove);

    const handleResize = () => {
      if (!container || !renderer) return;
      const w = container.clientWidth || 400;
      const h = container.clientHeight || 340;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", handleResize);

    let frameId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      if (!prefersReducedMotion) {
        chipGroup.rotation.y += (pointer.x * 0.35 - 0.35 - chipGroup.rotation.y) * 0.04 + 0.0025;
        chipGroup.rotation.x += (0.42 + pointer.y * 0.2 - chipGroup.rotation.x) * 0.04;
        chipGroup.position.y = Math.sin(elapsed * 1.2) * 0.06;
        ring.rotation.z = elapsed * 0.22;
      }

      renderer?.render(scene, camera);
      if (!prefersReducedMotion) {
        frameId = window.requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      container.removeEventListener("pointermove", handlePointerMove);
      if (frameId) window.cancelAnimationFrame(frameId);
      renderer?.dispose();
      pcbGeo.dispose();
      pcbMat.dispose();
      pkgGeo.dispose();
      pkgMat.dispose();
      dieGeo.dispose();
      dieMat.dispose();
      pinGeo.dispose();
      pinMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
    };
  }, [prefersReducedMotion]);

  if (webglFailed) {
    return (
      <div className="prime-panel rounded-2xl p-8 flex flex-col items-center justify-center h-[280px] sm:h-[340px]">
        <Cpu className="h-16 w-16 text-[#00A8E1]" />
        <p className="mt-3 text-xs font-mono uppercase tracking-widest text-slate-300">
          Embedded Silicon Architecture
        </p>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-label="Interactive 3D Embedded Microchip Model"
      className="relative h-[280px] w-full sm:h-[340px] cursor-grab active:cursor-grabbing"
    />
  );
}
