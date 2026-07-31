import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

export const GlobeCanvas: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene, Camera, Renderer
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 240;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Globe Group
    const globeGroup = new THREE.Group();
    scene.add(globeGroup);

    // Globe Sphere Base Wireframe
    const radius = 70;
    const sphereGeo = new THREE.IcosahedronGeometry(radius, 12);
    const sphereMat = new THREE.MeshBasicMaterial({
      color: 0x0284c7, // Sky blue
      wireframe: true,
      transparent: true,
      opacity: 0.15,
    });
    const globeMesh = new THREE.Mesh(sphereGeo, sphereMat);
    globeGroup.add(globeMesh);

    // Inner Glowing Core
    const coreGeo = new THREE.SphereGeometry(radius * 0.95, 32, 32);
    const coreMat = new THREE.MeshBasicMaterial({
      color: 0x0369a1,
      transparent: true,
      opacity: 0.08,
    });
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    globeGroup.add(coreMesh);

    // Particle Dots on Globe surface (representing AI nodes & data hubs)
    const particleCount = 1200;
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);

    const cyan = new THREE.Color(0x38bdf8);
    const violet = new THREE.Color(0x818cf8);
    const emerald = new THREE.Color(0x34d399);

    for (let i = 0; i < particleCount; i++) {
      const phi = Math.acos(-1 + (2 * i) / particleCount);
      const theta = Math.sqrt(particleCount * Math.PI) * phi;

      const r = radius + (Math.random() * 2 - 1);
      const x = r * Math.cos(theta) * Math.sin(phi);
      const y = r * Math.sin(theta) * Math.sin(phi);
      const z = r * Math.cos(phi);

      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = z;

      const rand = Math.random();
      const col = rand > 0.6 ? cyan : rand > 0.3 ? violet : emerald;
      colors[i * 3] = col.r;
      colors[i * 3 + 1] = col.g;
      colors[i * 3 + 2] = col.b;
    }

    const dotsGeo = new THREE.BufferGeometry();
    dotsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    dotsGeo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const dotsMat = new THREE.PointsMaterial({
      size: 2.2,
      vertexColors: true,
      transparent: true,
      opacity: 0.85,
    });

    const dots = new THREE.Points(dotsGeo, dotsMat);
    globeGroup.add(dots);

    // Major AI Hub Coordinates (SF, NYC, London, Tokyo, Bangalore, Zurich)
    const hubCoordinates = [
      { name: "San Francisco (Aether AI)", lat: 37.7749, lon: -122.4194, col: 0x38bdf8 },
      { name: "San Jose (MLOps Center)", lat: 37.3382, lon: -121.8863, col: 0x34d399 },
      { name: "Stanford / Palo Alto Lab", lat: 37.4275, lon: -122.1697, col: 0xc084fc },
      { name: "London AI Hub", lat: 51.5074, lon: -0.1278, col: 0x818cf8 },
      { name: "Tokyo Research Node", lat: 35.6762, lon: 139.6503, col: 0xf472b6 },
      { name: "Bangalore Innovation Center", lat: 12.9716, lon: 77.5946, col: 0xfbbf24 }
    ];

    const hubGroup = new THREE.Group();
    globeGroup.add(hubGroup);

    const latLonToVector3 = (lat: number, lon: number, r: number) => {
      const phi = (90 - lat) * (Math.PI / 180);
      const theta = (lon + 180) * (Math.PI / 180);
      const x = -(r * Math.sin(phi) * Math.cos(theta));
      const z = r * Math.sin(phi) * Math.sin(theta);
      const y = r * Math.cos(phi);
      return new THREE.Vector3(x, y, z);
    };

    hubCoordinates.forEach((hub) => {
      const pos = latLonToVector3(hub.lat, hub.lon, radius + 1);
      const pinGeo = new THREE.SphereGeometry(2.5, 16, 16);
      const pinMat = new THREE.MeshBasicMaterial({ color: hub.col });
      const pinMesh = new THREE.Mesh(pinGeo, pinMat);
      pinMesh.position.copy(pos);
      hubGroup.add(pinMesh);

      // Outer Pulsing Ring
      const ringGeo = new THREE.RingGeometry(3, 5, 32);
      const ringMat = new THREE.MeshBasicMaterial({
        color: hub.col,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.6,
      });
      const ringMesh = new THREE.Mesh(ringGeo, ringMat);
      ringMesh.position.copy(pos);
      ringMesh.lookAt(new THREE.Vector3(0, 0, 0));
      hubGroup.add(ringMesh);
    });

    // Orbital Satellite Rings
    const createArc = (radiusOffset: number, rotX: number, rotY: number, color: number) => {
      const curve = new THREE.EllipseCurve(0, 0, radius + radiusOffset, radius + radiusOffset, 0, 2 * Math.PI, false, 0);
      const points = curve.getPoints(100);
      const arcGeo = new THREE.BufferGeometry().setFromPoints(points.map((p) => new THREE.Vector3(p.x, p.y, 0)));
      const arcMat = new THREE.LineBasicMaterial({
        color,
        transparent: true,
        opacity: 0.35,
      });
      const arcMesh = new THREE.Line(arcGeo, arcMat);
      arcMesh.rotation.x = rotX;
      arcMesh.rotation.y = rotY;
      return arcMesh;
    };

    const arc1 = createArc(12, Math.PI / 3, Math.PI / 6, 0x38bdf8);
    const arc2 = createArc(18, -Math.PI / 4, Math.PI / 3, 0xc084fc);
    globeGroup.add(arc1);
    globeGroup.add(arc2);

    // Interactive Drag Rotation
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };

    const onMouseDown = (e: MouseEvent) => {
      isDragging = true;
      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseMove = (e: MouseEvent) => {
      if (!isDragging) return;
      const deltaX = e.clientX - previousMousePosition.x;
      const deltaY = e.clientY - previousMousePosition.y;

      globeGroup.rotation.y += deltaX * 0.005;
      globeGroup.rotation.x += deltaY * 0.005;

      previousMousePosition = { x: e.clientX, y: e.clientY };
    };

    const onMouseUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    // Resize Handler
    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth;
      const h = container.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);

      if (!isDragging) {
        globeGroup.rotation.y += 0.0025;
      }

      arc1.rotation.z += 0.005;
      arc2.rotation.z -= 0.004;

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      if (renderer.domElement && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
    };
  }, []);

  return (
    <div className="relative w-full h-[380px] sm:h-[460px] md:h-[500px] flex items-center justify-center cursor-grab active:cursor-grabbing select-none">
      <div ref={mountRef} className="w-full h-full" />
      
      {/* Overlay Badge */}
      <div className="absolute bottom-3 left-3 right-3 sm:left-6 sm:bottom-6 pointer-events-none flex items-center justify-between">
        <div className="glass-panel px-3 py-1.5 rounded-full text-xs font-mono text-cyan-300 flex items-center gap-2 border border-cyan-500/20">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span>GLOBAL AI NETWORK NODE — 6 ACTIVE HUBS</span>
        </div>
        <div className="hidden sm:block text-[10px] font-mono text-slate-400 glass-panel px-2.5 py-1 rounded-md">
          DRAG TO ROTATE 3D GLOBE
        </div>
      </div>
    </div>
  );
};
