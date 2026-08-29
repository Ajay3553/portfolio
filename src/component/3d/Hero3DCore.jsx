import React, { useEffect, useRef } from "react";
import * as THREE from "three";

function Hero3DCore() {
  const mountRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 360;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 5.5;

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Group for the 3D core
    const coreGroup = new THREE.Group();

    // 1. Inner glowing icosahedron wireframe
    const icoGeo = new THREE.IcosahedronGeometry(1.4, 2);
    const icoMat = new THREE.MeshStandardMaterial({
      color: 0x06b6d4,
      wireframe: true,
      emissive: 0x0891b2,
      emissiveIntensity: 0.5,
      roughness: 0.2,
      metalness: 0.8,
    });
    const icoMesh = new THREE.Mesh(icoGeo, icoMat);
    coreGroup.add(icoMesh);

    // 2. Outer rotating Torus Knot
    const knotGeo = new THREE.TorusKnotGeometry(1.9, 0.08, 120, 16, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      wireframe: true,
      emissive: 0x7c3aed,
      emissiveIntensity: 0.6,
      roughness: 0.3,
      metalness: 0.7,
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    coreGroup.add(knotMesh);

    // 3. Orbital Particles around the core
    const particleCount = 180;
    const orbitalGeo = new THREE.BufferGeometry();
    const orbitalPos = new Float32Array(particleCount * 3);

    for (let i = 0; i < particleCount; i++) {
      const theta = (i / particleCount) * Math.PI * 2;
      const radius = 2.6 + Math.sin(i * 3) * 0.4;
      orbitalPos[i * 3] = Math.cos(theta) * radius;
      orbitalPos[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
      orbitalPos[i * 3 + 2] = Math.sin(theta) * radius;
    }

    orbitalGeo.setAttribute("position", new THREE.BufferAttribute(orbitalPos, 3));
    const orbitalMat = new THREE.PointsMaterial({
      size: 0.06,
      color: 0x38bdf8,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const orbitalParticles = new THREE.Points(orbitalGeo, orbitalMat);
    coreGroup.add(orbitalParticles);

    scene.add(coreGroup);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.8);
    scene.add(ambientLight);

    const cyanPoint = new THREE.PointLight(0x06b6d4, 4, 15);
    cyanPoint.position.set(4, 3, 3);
    scene.add(cyanPoint);

    const violetPoint = new THREE.PointLight(0xec4899, 4, 15);
    violetPoint.position.set(-4, -3, 3);
    scene.add(violetPoint);

    // Interaction
    let mouseX = 0;
    let mouseY = 0;
    let targetX = 0;
    let targetY = 0;

    const handlePointerMove = (e) => {
      const rect = container.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      mouseX = x * 2;
      mouseY = y * 2;
    };

    window.addEventListener("pointermove", handlePointerMove);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 360;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("resize", handleResize);

    let animId;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      targetX += (mouseX - targetX) * 0.05;
      targetY += (mouseY - targetY) * 0.05;

      coreGroup.rotation.y = elapsed * 0.4 + targetX * 0.8;
      coreGroup.rotation.x = elapsed * 0.25 - targetY * 0.8;
      icoMesh.rotation.z = -elapsed * 0.3;
      orbitalParticles.rotation.y = -elapsed * 0.6;

      // Breathing scale oscillation
      const scale = 1 + Math.sin(elapsed * 1.5) * 0.04;
      coreGroup.scale.set(scale, scale, scale);

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("resize", handleResize);

      if (container && renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }

      icoGeo.dispose();
      icoMat.dispose();
      knotGeo.dispose();
      knotMat.dispose();
      orbitalGeo.dispose();
      orbitalMat.dispose();
      renderer.dispose();
    };
  }, []);

  return (
    <div
      ref={mountRef}
      className="w-full h-full min-h-[300px] sm:min-h-[360px] md:min-h-[420px] flex items-center justify-center relative cursor-grab active:cursor-grabbing"
    />
  );
}

export default Hero3DCore;
