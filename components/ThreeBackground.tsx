import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

const ThreeBackground: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mountRef.current) return;

    // 1. Scene Setup
    const width = window.innerWidth;
    const height = window.innerHeight;
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);

    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    camera.position.z = 45; // Camera closer for more immersive feel

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mountRef.current.appendChild(renderer.domElement);

    // 2. Geometry: Icosahedron for a structured "Brain/AI" look
    // This creates a nice geometric sphere surface
    const geometry = new THREE.IcosahedronGeometry(22, 2); 
    const wireframeGeometry = new THREE.WireframeGeometry(geometry);

    const group = new THREE.Group();
    scene.add(group);

    // Inner Dots
    const positions = geometry.attributes.position.array;
    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', geometry.attributes.position);

    const particlesMaterial = new THREE.PointsMaterial({
      color: 0x006cb7, // Leaders Blue
      size: 0.4,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true,
    });
    const points = new THREE.Points(particlesGeometry, particlesMaterial);
    group.add(points);

    // Connecting Lines (Wireframe)
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0x5bbae5, // Lighter Blue
      transparent: true,
      opacity: 0.15, // Subtle lines
    });
    const lines = new THREE.LineSegments(wireframeGeometry, lineMaterial);
    group.add(lines);

    // Outer Glow / Atmosphere particles (Floating around)
    const outerCount = 50;
    const outerGeo = new THREE.BufferGeometry();
    const outerPos = new Float32Array(outerCount * 3);
    for(let i=0; i<outerCount; i++) {
        outerPos[i*3] = (Math.random() - 0.5) * 80;
        outerPos[i*3+1] = (Math.random() - 0.5) * 80;
        outerPos[i*3+2] = (Math.random() - 0.5) * 60; // Spread in Z
    }
    outerGeo.setAttribute('position', new THREE.BufferAttribute(outerPos, 3));
    const outerMat = new THREE.PointsMaterial({
        color: 0x94a3b8, // Slate 400
        size: 0.2,
        transparent: true,
        opacity: 0.6
    });
    const outerPoints = new THREE.Points(outerGeo, outerMat);
    scene.add(outerPoints); // Add directly to scene to have different parallax

    // 3. Interaction State
    let mouseX = 0;
    let mouseY = 0;
    let targetRotationX = 0;
    let targetRotationY = 0;

    const windowHalfX = window.innerWidth / 2;
    const windowHalfY = window.innerHeight / 2;

    const onMouseMove = (event: MouseEvent) => {
      // Normalize mouse position (-1 to 1)
      mouseX = (event.clientX - windowHalfX) / 200; 
      mouseY = (event.clientY - windowHalfY) / 200;
    };
    document.addEventListener('mousemove', onMouseMove);

    // 4. Animation Loop
    const animate = () => {
      requestAnimationFrame(animate);

      // Smooth Rotation based ONLY on mouse position (No auto rotation)
      // Damping for smoothness
      targetRotationY = mouseX;
      targetRotationX = mouseY;

      group.rotation.y += 0.05 * (targetRotationY - group.rotation.y);
      group.rotation.x += 0.05 * (targetRotationX - group.rotation.x);

      // Parallax effect for outer particles (Depth)
      outerPoints.rotation.y += 0.02 * (mouseX - outerPoints.rotation.y);
      outerPoints.rotation.x += 0.02 * (mouseY - outerPoints.rotation.x);

      // Subtle breathing effect for the main sphere
      const time = Date.now() * 0.001;
      const scale = 1 + Math.sin(time) * 0.02;
      group.scale.set(scale, scale, scale);

      renderer.render(scene, camera);
    };

    animate();

    // Resize Handler
    const handleResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      const wHalfX = w / 2;
      const wHalfY = h / 2;
      
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      if (mountRef.current) mountRef.current.removeChild(renderer.domElement);
      document.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', handleResize);
      geometry.dispose();
      wireframeGeometry.dispose();
      particlesGeometry.dispose();
      outerGeo.dispose();
      particlesMaterial.dispose();
      lineMaterial.dispose();
      outerMat.dispose();
      renderer.dispose();
    };
  }, []);

  return <div ref={mountRef} className="absolute inset-0 z-0 pointer-events-none" />;
};

export default ThreeBackground;
