'use client';

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

function createDashboardTexture(): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    // Base surface
    ctx.fillStyle = '#071124';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= canvas.width; x += 48) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, canvas.height);
      ctx.stroke();
    }
    for (let y = 0; y <= canvas.height; y += 48) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(canvas.width, y);
      ctx.stroke();
    }

    // Top bar
    ctx.fillStyle = '#0B1A34';
    ctx.fillRect(0, 0, canvas.width, 64);
    ctx.fillStyle = '#00D9FF';
    ctx.beginPath();
    ctx.arc(36, 32, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2563EB';
    ctx.beginPath();
    ctx.arc(60, 32, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 18px system-ui, sans-serif';
    ctx.fillText('KAAMANTI // INVENPRO & OPERATIONS CONSOLE', 88, 38);

    // Sidebar
    ctx.fillStyle = '#08152C';
    ctx.fillRect(0, 64, 190, canvas.height - 64);
    const navItems = ['Overview', 'Stock Ledger', 'Purchases', 'Billing', 'Low-Stock Alerts', 'Automation'];
    navItems.forEach((item, idx) => {
      const y = 104 + idx * 54;
      if (idx === 0) {
        ctx.fillStyle = 'rgba(0, 217, 255, 0.14)';
        ctx.fillRect(16, y - 22, 158, 36);
        ctx.fillStyle = '#00D9FF';
      } else {
        ctx.fillStyle = '#94A3B8';
      }
      ctx.font = '500 15px system-ui, sans-serif';
      ctx.fillText(item, 28, y);
    });

    // Top KPI cards
    const cards = [
      { title: 'STOCK MODULES', value: 'Real-Time Sync', color: '#00D9FF' },
      { title: 'BILLING FLOW', value: 'Automated PDF', color: '#2563EB' },
      { title: 'ALERTS ENGINE', value: 'Threshold Active', color: '#10B981' },
    ];
    cards.forEach((card, i) => {
      const x = 220 + i * 260;
      ctx.fillStyle = 'rgba(11, 22, 40, 0.95)';
      ctx.fillRect(x, 90, 240, 108);
      ctx.strokeStyle = 'rgba(255,255,255,0.1)';
      ctx.strokeRect(x, 90, 240, 108);
      ctx.fillStyle = card.color;
      ctx.font = '600 12px monospace';
      ctx.fillText(card.title, x + 20, 122);
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '700 22px system-ui, sans-serif';
      ctx.fillText(card.value, x + 20, 162);
    });

    // Main chart panel
    ctx.fillStyle = 'rgba(11, 22, 40, 0.95)';
    ctx.fillRect(220, 222, 495, 250);
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.22)';
    ctx.strokeRect(220, 222, 495, 250);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 16px system-ui, sans-serif';
    ctx.fillText('Operational Throughput & Automation Index', 244, 256);

    // Bars
    const heights = [74, 118, 92, 146, 126, 162, 138, 174];
    heights.forEach((h, i) => {
      const bx = 250 + i * 54;
      const by = 442 - h;
      const grad = ctx.createLinearGradient(0, by, 0, 442);
      grad.addColorStop(0, '#00D9FF');
      grad.addColorStop(1, '#2563EB');
      ctx.fillStyle = grad;
      ctx.fillRect(bx, by, 30, h);
    });

    // Right alert stack
    ctx.fillStyle = 'rgba(11, 22, 40, 0.95)';
    ctx.fillRect(738, 222, 260, 250);
    ctx.strokeStyle = 'rgba(255,255,255,0.1)';
    ctx.strokeRect(738, 222, 260, 250);
    ctx.fillStyle = '#00D9FF';
    ctx.font = '600 13px monospace';
    ctx.fillText('LIVE SYSTEM MODULES', 758, 254);

    const rows = [
      'Stock Ledger: Synced',
      'Purchase Orders: Ready',
      'Invoice Queue: Active',
      'Reorder Threshold: OK',
    ];
    rows.forEach((row, idx) => {
      const ry = 294 + idx * 42;
      ctx.fillStyle = 'rgba(255,255,255,0.04)';
      ctx.fillRect(756, ry - 18, 224, 30);
      ctx.fillStyle = '#E2E8F0';
      ctx.font = '500 13px system-ui, sans-serif';
      ctx.fillText(row, 768, ry + 1);
    });

    // Bottom status bar
    ctx.fillStyle = 'rgba(0, 217, 255, 0.08)';
    ctx.fillRect(220, 494, 778, 114);
    ctx.strokeStyle = 'rgba(0, 217, 255, 0.25)';
    ctx.strokeRect(220, 494, 778, 114);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 15px system-ui, sans-serif';
    ctx.fillText('Connected Ecosystem: Website + Custom ERP + InvenPro + Analytics', 244, 538);
    ctx.fillStyle = '#94A3B8';
    ctx.font = '400 14px system-ui, sans-serif';
    ctx.fillText('Edge-delivered interfaces • Automated workflows • Multi-user role control', 244, 572);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

function createMiniChartTexture(title: string, accent: string): THREE.CanvasTexture {
  const canvas = document.createElement('canvas');
  canvas.width = 420;
  canvas.height = 260;
  const ctx = canvas.getContext('2d');

  if (ctx) {
    ctx.fillStyle = '#09152B';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 3;
    ctx.strokeRect(2, 2, canvas.width - 4, canvas.height - 4);

    ctx.fillStyle = accent;
    ctx.font = '600 16px monospace';
    ctx.fillText(title, 24, 42);

    ctx.beginPath();
    const pts = [
      [24, 196],
      [92, 162],
      [158, 178],
      [226, 122],
      [298, 134],
      [388, 78],
    ];
    pts.forEach(([x, y], i) => {
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = accent;
    ctx.lineWidth = 4;
    ctx.stroke();

    pts.forEach(([x, y]) => {
      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.arc(x, y, 5, 0, Math.PI * 2);
      ctx.fill();
    });
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function FallbackStage() {
  return (
    <div className="relative w-full h-[380px] sm:h-[450px] lg:h-[520px] flex items-center justify-center perspective-stage">
      <div className="relative w-full max-w-[480px] rounded-2xl glass-panel p-5 shadow-2xl border border-[#00D9FF]/30">
        <div className="flex items-center justify-between border-b border-white/10 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#00D9FF]" />
            <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
            <span className="font-mono text-xs text-[#94A3B8]">KAAMANTI // ECOSYSTEM</span>
          </div>
          <span className="font-mono text-[11px] text-[#00D9FF]">INVENPRO + WEB + API</span>
        </div>
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="rounded-xl bg-[#050B18]/80 border border-white/10 p-3">
            <p className="font-mono text-[10px] text-[#00D9FF]">INVENTORY</p>
            <p className="text-sm font-semibold text-white mt-1">Stock Sync</p>
          </div>
          <div className="rounded-xl bg-[#050B18]/80 border border-white/10 p-3">
            <p className="font-mono text-[10px] text-[#2563EB]">BILLING</p>
            <p className="text-sm font-semibold text-white mt-1">Auto Invoices</p>
          </div>
          <div className="rounded-xl bg-[#050B18]/80 border border-white/10 p-3">
            <p className="font-mono text-[10px] text-emerald-400">ANALYTICS</p>
            <p className="text-sm font-semibold text-white mt-1">Live KPIs</p>
          </div>
        </div>
        <div className="h-36 rounded-xl bg-[#050B18]/80 border border-white/10 p-4 flex items-end justify-between gap-2">
          {[38, 62, 48, 76, 66, 88, 74, 96].map((h, i) => (
            <div
              key={i}
              className="flex-1 rounded-t-md"
              style={{
                height: `${h}%`,
                background: 'linear-gradient(180deg, #00D9FF 0%, #2563EB 100%)',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

export function HeroEcosystem3D() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [webglUnsupported, setWebglUnsupported] = useState(false);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // WebGL support verification
    const probeCanvas = document.createElement('canvas');
    const gl =
      probeCanvas.getContext('webgl2') ||
      probeCanvas.getContext('webgl') ||
      probeCanvas.getContext('experimental-webgl');

    if (!gl) {
      setWebglUnsupported(true);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;

    const scene = new THREE.Scene();
    const width = container.clientWidth || 560;
    const height = container.clientHeight || 480;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0.35, isMobile ? 7.4 : 6.4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isMobile,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnsupported(true);
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1 : 1.5));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.innerHTML = '';
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.75);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0x00d9ff, 1.9);
    keyLight.position.set(4, 5, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0x2563eb, 1.4);
    rimLight.position.set(-5, -2, 4);
    scene.add(rimLight);

    // Master ecosystem group
    const ecosystem = new THREE.Group();
    scene.add(ecosystem);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];
    const textures: THREE.Texture[] = [];

    // 1. Floating 3D Laptop Assembly
    const laptopGroup = new THREE.Group();
    laptopGroup.position.set(0, -0.15, 0);
    laptopGroup.rotation.set(0.18, -0.26, 0.02);
    ecosystem.add(laptopGroup);

    // Base chassis
    const baseGeo = new THREE.BoxGeometry(2.9, 0.1, 1.95);
    const bodyMat = new THREE.MeshStandardMaterial({
      color: 0x0b1628,
      metalness: 0.65,
      roughness: 0.28,
    });
    const baseMesh = new THREE.Mesh(baseGeo, bodyMat);
    baseMesh.position.set(0, -0.78, 0.45);
    baseMesh.rotation.x = 0.22;
    laptopGroup.add(baseMesh);
    geometries.push(baseGeo);
    materials.push(bodyMat);

    // Base glowing rim
    const baseEdgeGeo = new THREE.EdgesGeometry(baseGeo);
    const cyanEdgeMat = new THREE.LineBasicMaterial({
      color: 0x00d9ff,
      transparent: true,
      opacity: 0.45,
    });
    const baseEdges = new THREE.LineSegments(baseEdgeGeo, cyanEdgeMat);
    baseMesh.add(baseEdges);
    geometries.push(baseEdgeGeo);
    materials.push(cyanEdgeMat);

    // Screen frame
    const lidGeo = new THREE.BoxGeometry(2.9, 1.82, 0.08);
    const lidMesh = new THREE.Mesh(lidGeo, bodyMat);
    lidMesh.position.set(0, 0.18, -0.46);
    lidMesh.rotation.x = -0.08;
    laptopGroup.add(lidMesh);
    geometries.push(lidGeo);

    const lidEdgeGeo = new THREE.EdgesGeometry(lidGeo);
    const lidEdges = new THREE.LineSegments(lidEdgeGeo, cyanEdgeMat);
    lidMesh.add(lidEdges);
    geometries.push(lidEdgeGeo);

    // Screen display plane
    const screenTex = createDashboardTexture();
    textures.push(screenTex);
    const screenGeo = new THREE.PlaneGeometry(2.72, 1.66);
    const screenMat = new THREE.MeshBasicMaterial({ map: screenTex });
    const screenMesh = new THREE.Mesh(screenGeo, screenMat);
    screenMesh.position.set(0, 0, 0.045);
    lidMesh.add(screenMesh);
    geometries.push(screenGeo);
    materials.push(screenMat);

    // 2. Floating Satellite Analytics Card (top-right)
    const chartTex = createMiniChartTexture('ANALYTICS // GROWTH', '#00D9FF');
    textures.push(chartTex);
    const cardGeo = new THREE.PlaneGeometry(1.18, 0.74);
    const chartMat = new THREE.MeshBasicMaterial({
      map: chartTex,
      transparent: true,
      opacity: 0.94,
    });
    const chartCard = new THREE.Mesh(cardGeo, chartMat);
    chartCard.position.set(1.72, 0.86, 0.48);
    chartCard.rotation.set(-0.08, -0.35, 0.03);
    ecosystem.add(chartCard);
    geometries.push(cardGeo);
    materials.push(chartMat);

    // 3. Floating Inventory Card (bottom-left)
    const invTex = createMiniChartTexture('INVENPRO // ALERTS', '#2563EB');
    textures.push(invTex);
    const invMat = new THREE.MeshBasicMaterial({
      map: invTex,
      transparent: true,
      opacity: 0.92,
    });
    const invCard = new THREE.Mesh(cardGeo, invMat);
    invCard.position.set(-1.68, -0.52, 0.72);
    invCard.rotation.set(0.08, 0.34, -0.02);
    ecosystem.add(invCard);
    materials.push(invMat);

    // 4. Connected Data Nodes Network
    const nodePositions = [
      new THREE.Vector3(-2.1, 1.15, -0.6),
      new THREE.Vector3(-1.3, 1.48, -0.9),
      new THREE.Vector3(1.5, 1.45, -0.7),
      new THREE.Vector3(2.25, 0.12, -0.4),
      new THREE.Vector3(1.85, -1.05, 0.15),
      new THREE.Vector3(-2.15, -1.08, -0.25),
      new THREE.Vector3(0.15, 1.65, -1.0),
      new THREE.Vector3(-0.25, -1.38, -0.55),
    ];

    const nodeGeo = new THREE.IcosahedronGeometry(0.085, 1);
    const cyanNodeMat = new THREE.MeshStandardMaterial({
      color: 0x00d9ff,
      emissive: 0x00d9ff,
      emissiveIntensity: 0.7,
    });
    const blueNodeMat = new THREE.MeshStandardMaterial({
      color: 0x2563eb,
      emissive: 0x2563eb,
      emissiveIntensity: 0.7,
    });
    geometries.push(nodeGeo);
    materials.push(cyanNodeMat, blueNodeMat);

    const nodeMeshes: THREE.Mesh[] = [];
    nodePositions.forEach((pos, idx) => {
      const node = new THREE.Mesh(nodeGeo, idx % 2 === 0 ? cyanNodeMat : blueNodeMat);
      node.position.copy(pos);
      ecosystem.add(node);
      nodeMeshes.push(node);
    });

    // Network connections
    const lineVertices: number[] = [];
    for (let i = 0; i < nodePositions.length; i++) {
      const a = nodePositions[i];
      const b = nodePositions[(i + 1) % nodePositions.length];
      lineVertices.push(a.x, a.y, a.z, b.x, b.y, b.z);
      // Connect to core
      lineVertices.push(a.x, a.y, a.z, 0, 0.1, -0.3);
    }
    const lineGeo = new THREE.BufferGeometry();
    lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineVertices, 3));
    const lineMat = new THREE.LineBasicMaterial({
      color: 0x00d9ff,
      transparent: true,
      opacity: 0.22,
    });
    const networkLines = new THREE.LineSegments(lineGeo, lineMat);
    ecosystem.add(networkLines);
    geometries.push(lineGeo);
    materials.push(lineMat);

    // 5. Subtle Particle Field
    const particleCount = isMobile ? 42 : 95;
    const particlePositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      particlePositions[i * 3] = (Math.random() - 0.5) * 9;
      particlePositions[i * 3 + 1] = (Math.random() - 0.5) * 5.5;
      particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 4 - 0.8;
    }
    const particleGeo = new THREE.BufferGeometry();
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00d9ff,
      size: isMobile ? 0.045 : 0.035,
      transparent: true,
      opacity: 0.55,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);
    geometries.push(particleGeo);
    materials.push(particleMat);

    // Interactive cursor & scroll state
    let targetX = 0;
    let targetY = 0;
    let scrollFactor = 0;
    let isInView = true;
    let animationFrameId = 0;

    const handlePointerMove = (e: PointerEvent) => {
      if (isMobile || reducedMotion) return;
      const rect = container.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 2 - 1;
      const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1)) * 2 - 1;
      targetX = Math.max(-1, Math.min(1, nx));
      targetY = Math.max(-1, Math.min(1, ny));
    };

    const handleScroll = () => {
      if (reducedMotion) return;
      scrollFactor = Math.min(1, window.scrollY / 700);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });

    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const w = entry.contentRect.width;
        const h = entry.contentRect.height;
        if (w > 0 && h > 0) {
          camera.aspect = w / h;
          camera.updateProjectionMatrix();
          renderer.setSize(w, h);
        }
      }
    });
    resizeObserver.observe(container);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInView = entries[0]?.isIntersecting ?? true;
      },
      { threshold: 0.05 }
    );
    intersectionObserver.observe(container);

    const clock = new THREE.Clock();

    const renderFrame = () => {
      const elapsed = clock.getElapsedTime();

      if (!reducedMotion) {
        // Gentle float
        laptopGroup.position.y = -0.15 + Math.sin(elapsed * 1.1) * 0.08;
        chartCard.position.y = 0.86 + Math.cos(elapsed * 1.25) * 0.07;
        invCard.position.y = -0.52 + Math.sin(elapsed * 1.3 + 1.2) * 0.07;

        nodeMeshes.forEach((node, idx) => {
          node.rotation.y += 0.01;
          node.position.y = nodePositions[idx].y + Math.sin(elapsed * 1.4 + idx) * 0.05;
        });

        particles.rotation.y = elapsed * 0.03;

        // Smooth cursor parallax
        ecosystem.rotation.y += (targetX * 0.22 - ecosystem.rotation.y) * 0.05;
        ecosystem.rotation.x += (-targetY * 0.12 - ecosystem.rotation.x) * 0.05;

        // Scroll transition
        const baseZ = isMobile ? 7.4 : 6.4;
        camera.position.z += (baseZ + scrollFactor * 1.25 - camera.position.z) * 0.08;
      }

      renderer.render(scene, camera);
    };

    if (reducedMotion) {
      renderFrame();
    } else {
      const animate = () => {
        animationFrameId = requestAnimationFrame(animate);
        if (!isInView) return;
        renderFrame();
      };
      animate();
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('scroll', handleScroll);
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
      renderer.dispose();
    };
  }, []);

  if (webglUnsupported) {
    return <FallbackStage />;
  }

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[360px] sm:h-[440px] lg:h-[520px] select-none"
      aria-label="Interactive 3D showcase of Kaamanti Enterprises software, analytics, and inventory ecosystem"
      role="img"
    />
  );
}
