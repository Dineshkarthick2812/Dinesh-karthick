"use client";

import React, { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { useReducedMotion } from "framer-motion";
import { Cpu } from "lucide-react";

/**
 * Interactive Three.js 3D Silicon Microchip with metallic pins, glowing die core,
 * orbiting telemetry rings, and floating particle nodes.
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

    const width = container.clientWidth || 440;
    const height = container.clientHeight || 440;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 1.5, 6.2);
    camera.lookAt(0, 0, 0);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x94a3b8, 1.15);
    scene.add(ambientLight);

    const cyanLight = new THREE.PointLight(0x22d3ee, 18, 18);
    cyanLight.position.set(3.2, 3.2, 3.5);
    scene.add(cyanLight);

    const purpleLight = new THREE.PointLight(0xa855f7, 15, 18);
    purpleLight.position.set(-3.4, -2.2, 2.8);
    scene.add(purpleLight);

    const blueLight = new THREE.DirectionalLight(0x60a5fa, 1.6);
    blueLight.position.set(0, 4, 4);
    scene.add(blueLight);

    // Master microchip assembly group
    const chipGroup = new THREE.Group();
    chipGroup.rotation.x = 0.42;
    chipGroup.rotation.y = -0.35;
    scene.add(chipGroup);

    // Outer PCB substrate
    const pcbGeo = new THREE.BoxGeometry(2.6, 0.12, 2.6);
    const pcbMat = new THREE.MeshStandardMaterial({
      color: 0x0b1736,
      metalness: 0.45,
      roughness: 0.4,
    });
    const pcbMesh = new THREE.Mesh(pcbGeo, pcbMat);
    chipGroup.add(pcbMesh);

    // Subtle PCB wireframe rim
    const pcbEdges = new THREE.EdgesGeometry(pcbGeo);
    const pcbEdgeMat = new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.45 });
    chipGroup.add(new THREE.LineSegments(pcbEdges, pcbEdgeMat));

    // Inner silicon package
    const pkgGeo = new THREE.BoxGeometry(1.75, 0.22, 1.75);
    const pkgMat = new THREE.MeshStandardMaterial({
      color: 0x111827,
      metalness: 0.75,
      roughness: 0.28,
    });
    const pkgMesh = new THREE.Mesh(pkgGeo, pkgMat);
    pkgMesh.position.y = 0.16;
    chipGroup.add(pkgMesh);

    // Glowing silicon die core
    const dieGeo = new THREE.BoxGeometry(0.95, 0.08, 0.95);
    const dieMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.85,
      metalness: 0.9,
      roughness: 0.15,
    });
    const dieMesh = new THREE.Mesh(dieGeo, dieMat);
    dieMesh.position.y = 0.28;
    chipGroup.add(dieMesh);

    // Die grid lines
    const dieEdges = new THREE.EdgesGeometry(new THREE.BoxGeometry(1.02, 0.1, 1.02));
    const dieLine = new THREE.LineSegments(
      dieEdges,
      new THREE.LineBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.85 })
    );
    dieLine.position.y = 0.29;
    chipGroup.add(dieLine);

    // Gold/copper IC pins on all 4 sides
    const pinGeo = new THREE.BoxGeometry(0.08, 0.07, 0.34);
    const pinMat = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0284c7,
      emissiveIntensity: 0.35,
      metalness: 0.92,
      roughness: 0.2,
    });

    const pinsPerSide = 7;
    for (let i = 0; i < pinsPerSide; i++) {
      const offset = -0.78 + i * 0.26;
      // Front & Back
      for (const zDir of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.position.set(offset, 0.09, zDir * 1.08);
        chipGroup.add(pin);
      }
      // Left & Right
      for (const xDir of [-1, 1]) {
        const pin = new THREE.Mesh(pinGeo, pinMat);
        pin.rotation.y = Math.PI / 2;
        pin.position.set(xDir * 1.08, 0.09, offset);
        chipGroup.add(pin);
      }
    }

    // Orbiting telemetry rings
    const ring1Geo = new THREE.TorusGeometry(2.15, 0.016, 12, 96);
    const ring1Mat = new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.48 });
    const ring1 = new THREE.Mesh(ring1Geo, ring1Mat);
    ring1.rotation.x = Math.PI / 2.2;
    scene.add(ring1);

    const ring2Geo = new THREE.TorusGeometry(2.45, 0.014, 12, 96);
    const ring2Mat = new THREE.MeshBasicMaterial({ color: 0xa855f7, transparent: true, opacity: 0.36 });
    const ring2 = new THREE.Mesh(ring2Geo, ring2Mat);
    ring2.rotation.x = Math.PI / 1.75;
    ring2.rotation.y = 0.5;
    scene.add(ring2);

    // Floating data nodes around microchip
    const nodeCount = 90;
    const positions = new Float32Array(nodeCount * 3);
    for (let i = 0; i < nodeCount; i++) {
      const radius = 2.1 + Math.random() * 1.8;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;
      positions[i * 3] = radius * Math.cos(theta) * Math.cos(phi);
      positions[i * 3 + 1] = radius * Math.sin(phi) * 0.75;
      positions[i * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);
    }
    const pointsGeo = new THREE.BufferGeometry();
    pointsGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const pointsMat = new THREE.PointsMaterial({
      color: 0x67e8f9,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
    });
    const nodeCloud = new THREE.Points(pointsGeo, pointsMat);
    scene.add(nodeCloud);

    // Mouse parallax target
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
      const h = container.clientHeight || 400;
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
        chipGroup.rotation.y += (pointer.x * 0.45 - 0.35 - chipGroup.rotation.y) * 0.04 + 0.0035;
        chipGroup.rotation.x += (0.42 + pointer.y * 0.25 - chipGroup.rotation.x) * 0.04;
        chipGroup.position.y = Math.sin(elapsed * 1.4) * 0.09;

        dieMat.emissiveIntensity = 0.7 + Math.sin(elapsed * 2.5) * 0.25;
        ring1.rotation.z = elapsed * 0.32;
        ring2.rotation.z = -elapsed * 0.24;
        nodeCloud.rotation.y = elapsed * 0.12;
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
      ring1Geo.dispose();
      ring1Mat.dispose();
      ring2Geo.dispose();
      ring2Mat.dispose();
      pointsGeo.dispose();
      pointsMat.dispose();
    };
  }, [prefersReducedMotion]);

  if (webglFailed) {
    return (
      <div className="glass-panel rounded-3xl p-10 flex flex-col items-center justify-center h-[360px] sm:h-[430px] border border-cyan-400/30 shadow-neon-cyan">
        <Cpu className="h-20 w-20 text-cyan-300 animate-pulse" />
        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-cyan-200">
          Embedded Silicon Core
        </p>
      </div>
    );
  }

  return (
    <div className="relative flex items-center justify-center">
      <div
        aria-hidden="true"
        className="absolute inset-6 rounded-full bg-gradient-radial from-cyan-500/20 via-blue-600/10 to-transparent blur-2xl"
      />
      <div
        ref={containerRef}
        aria-label="Interactive 3D Embedded Microchip Visualization"
        className="relative h-[340px] w-full sm:h-[420px] lg:h-[460px] cursor-grab active:cursor-grabbing"
      />
    </div>
  );
}
