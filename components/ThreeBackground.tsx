import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

export const ThreeBackground: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // --- Scene Setup ---
    const scene = new THREE.Scene();
    // Light Blue Shade Background
    const bgCol = new THREE.Color('#eff6ff'); // blue-50 (Lighter blue shade)
    scene.background = bgCol; 
    scene.fog = new THREE.FogExp2(0xeff6ff, 0.02); 

    // Initial size from container
    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 20;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    containerRef.current.appendChild(renderer.domElement);

    // --- Particles (The Data Nodes) ---
    const geometry = new THREE.BufferGeometry();
    const count = 1500; // Number of particles
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);
    
    // Brand Colors
    const teal = new THREE.Color('#4A9CA8');    
    const midBlue = new THREE.Color('#3D5085'); 
    const deepPurple = new THREE.Color('#3E2F6C'); 

    for (let i = 0; i < count * 3; i += 3) {
      // Create a cloud of points
      positions[i] = (Math.random() - 0.5) * 60;     // x
      positions[i + 1] = (Math.random() - 0.5) * 40; // y
      positions[i + 2] = (Math.random() - 0.5) * 40; // z

      // Assign random brand colors to particles
      const rand = Math.random();
      const finalColor = rand > 0.6 ? teal : (rand > 0.3 ? midBlue : deepPurple);
      
      colors[i] = finalColor.r;
      colors[i + 1] = finalColor.g;
      colors[i + 2] = finalColor.b;
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const material = new THREE.PointsMaterial({
      size: 0.15,
      vertexColors: true,
      transparent: true,
      opacity: 0.9, 
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // --- Connections (The Network Lines) ---
    const lineGeometry = new THREE.BufferGeometry();
    const lineCount = 400;
    const linePositions = new Float32Array(lineCount * 6); 
    
    for (let i = 0; i < lineCount * 6; i += 6) {
       const x = (Math.random() - 0.5) * 50;
       const y = (Math.random() - 0.5) * 30;
       const z = (Math.random() - 0.5) * 30;
       
       linePositions[i] = x;
       linePositions[i+1] = y;
       linePositions[i+2] = z;
       
       linePositions[i+3] = x + (Math.random() - 0.5) * 8;
       linePositions[i+4] = y + (Math.random() - 0.5) * 8;
       linePositions[i+5] = z + (Math.random() - 0.5) * 8;
    }
    
    lineGeometry.setAttribute('position', new THREE.BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({
       color: 0x64748b,
       transparent: true,
       opacity: 0.15, 
    });
    const lines = new THREE.LineSegments(lineGeometry, lineMaterial);
    scene.add(lines);

    // --- Interaction & Animation ---
    let mouseX = 0;
    let mouseY = 0;
    
    const handleMouseMove = (event: MouseEvent) => {
      mouseX = (event.clientX / window.innerWidth) * 2 - 1;
      mouseY = -(event.clientY / window.innerHeight) * 2 + 1;
    };
    document.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      requestAnimationFrame(animate);

      particles.rotation.y += 0.0008;
      particles.rotation.z += 0.0002;
      lines.rotation.y += 0.0008;
      lines.rotation.z += 0.0002;

      camera.position.x += (mouseX * 2 - camera.position.x) * 0.05;
      camera.position.y += (mouseY * 2 - camera.position.y) * 0.05;
      
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const newWidth = containerRef.current.clientWidth;
      const newHeight = containerRef.current.clientHeight;
      
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };
    window.addEventListener('resize', handleResize);
    
    // Also use ResizeObserver for more robust container changes
    const resizeObserver = new ResizeObserver(() => handleResize());
    resizeObserver.observe(containerRef.current);

    return () => {
      window.removeEventListener('resize', handleResize);
      resizeObserver.disconnect();
      document.removeEventListener('mousemove', handleMouseMove);
      if (containerRef.current && renderer.domElement) {
        containerRef.current.removeChild(renderer.domElement);
      }
      geometry.dispose();
      material.dispose();
      lineGeometry.dispose();
      lineMaterial.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={containerRef} className="absolute inset-0 z-0 w-full h-full" />;
};