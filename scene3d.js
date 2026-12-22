/* ============================================================
   SRI SAI DURGA CATERING — ZERO-DEPENDENCY REAL-TIME 3D ENGINE
   Renders:
   - Scroll-scrubbed 3D Royal Golden Torus Mandala
   - 3D Wireframe Temple Rings & Geometric Chandelier
   - 220+ Depth-Sorted Saffron Embers & Golden Spice Bokeh
   - Subtle Rising Aromatic Steam Ribbons
   - Dynamic Chapter Ambient Color & Camera Dolly
   ============================================================ */

(function () {
  const canvas = document.getElementById('scene3d');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: true });

  let width = 0;
  let height = 0;
  let dpr = Math.min(window.devicePixelRatio || 1, 2);

  // Smooth state
  let scrollProgress = 0;
  let targetScroll = 0;
  let mouseX = 0;
  let mouseY = 0;
  let targetMouseX = 0;
  let targetMouseY = 0;
  let scrollVelocity = 0;
  let lastScrollY = window.scrollY || 0;
  let time = 0;

  // Color themes per scroll chapter (RGB glows)
  const CHAPTER_GLOWS = [
    [232, 178, 72],  // Hero: Royal Gold
    [20, 130, 82],   // PQR Promise: Emerald Gold
    [245, 198, 86],  // Owner Sathish: Warm Spotlight Gold
    [195, 58, 42],   // Menu: Sindoor & Saffron
    [216, 169, 68],  // Events: Champagne Gold
    [182, 122, 54],  // Archive: Bronze
    [238, 152, 56],  // Contact: Diya Amber
  ];

  let curR = 232, curG = 178, curB = 72;

  function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  resize();
  window.addEventListener('resize', resize);

  // Track pointer for 3D camera parallax
  window.addEventListener('mousemove', (e) => {
    targetMouseX = (e.clientX / width) * 2 - 1;
    targetMouseY = (e.clientY / height) * 2 - 1;
  }, { passive: true });

  window.addEventListener('scroll', () => {
    const sy = window.scrollY || 0;
    const maxS = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    targetScroll = Math.min(1, Math.max(0, sy / maxS));
    scrollVelocity = Math.min(28, Math.max(-28, (sy - lastScrollY) * 0.45));
    lastScrollY = sy;
  }, { passive: true });

  // 3D Geometry Generators
  const torusPoints = [];
  const MAJOR_R = 260;
  const MINOR_R = 72;
  const U_STEPS = 42;
  const V_STEPS = 14;
  for (let i = 0; i < U_STEPS; i++) {
    const u = (i / U_STEPS) * Math.PI * 2;
    for (let j = 0; j < V_STEPS; j++) {
      const v = (j / V_STEPS) * Math.PI * 2;
      const x = (MAJOR_R + MINOR_R * Math.cos(v)) * Math.cos(u);
      const y = (MAJOR_R + MINOR_R * Math.cos(v)) * Math.sin(u);
      const z = MINOR_R * Math.sin(v);
      torusPoints.push({ x, y, z, u, v, shimmer: Math.random() });
    }
  }

  // Ornate concentric 3D lotus/mandala rings
  const ringSpecs = [
    { r: 340, count: 56, tiltX: 1.05, tiltZ: 0.2, speed: 0.14, size: 2.2 },
    { r: 440, count: 64, tiltX: 0.65, tiltZ: -0.35, speed: -0.09, size: 1.9 },
    { r: 175, count: 32, tiltX: 1.4, tiltZ: 0.5, speed: 0.26, size: 2.4 },
  ];

  // Golden Saffron Ember & Bokeh Particle Cloud (3D cube)
  const PARTICLE_COUNT = 165;
  const particles = [];
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const isBokeh = Math.random() < 0.16;
    particles.push({
      x: (Math.random() - 0.5) * 1800,
      y: (Math.random() - 0.5) * 1400,
      z: (Math.random() - 0.5) * 1200,
      vy: -(0.22 + Math.random() * 0.72),
      vx: (Math.random() - 0.5) * 0.22,
      size: isBokeh ? 7 + Math.random() * 14 : 1.1 + Math.random() * 2.5,
      alpha: isBokeh ? 0.08 + Math.random() * 0.12 : 0.35 + Math.random() * 0.6,
      phase: Math.random() * Math.PI * 2,
      hue: Math.random() < 0.72 ? 'gold' : (Math.random() < 0.6 ? 'saffron' : 'ivory'),
      isBokeh
    });
  }

  // Soft aromatic steam ribbons rising gently in background
  const steamWisps = Array.from({ length: 7 }, (_, i) => ({
    xRatio: 0.12 + (i / 6) * 0.76,
    phase: Math.random() * Math.PI * 2,
    amp: 28 + Math.random() * 34,
    speed: 0.35 + Math.random() * 0.25,
    width: 80 + Math.random() * 90,
  }));

  function rotate3D(x, y, z, rx, ry, rz) {
    // Rotate X
    const cosX = Math.cos(rx), sinX = Math.sin(rx);
    let y1 = y * cosX - z * sinX;
    let z1 = y * sinX + z * cosX;
    let x1 = x;
    // Rotate Y
    const cosY = Math.cos(ry), sinY = Math.sin(ry);
    let x2 = x1 * cosY + z1 * sinY;
    let z2 = -x1 * sinY + z1 * cosY;
    let y2 = y1;
    // Rotate Z
    const cosZ = Math.cos(rz), sinZ = Math.sin(rz);
    let x3 = x2 * cosZ - y2 * sinZ;
    let y3 = x2 * sinZ + y2 * cosZ;
    return { x: x3, y: y3, z: z2 };
  }

  function project(p, fov, camZ, cx, cy) {
    const depth = camZ - p.z;
    if (depth < 80) return null;
    const scale = fov / depth;
    return {
      x: cx + p.x * scale,
      y: cy + p.y * scale,
      scale,
      z: p.z,
    };
  }

  function render() {
    time += 0.012;
    scrollProgress += (targetScroll - scrollProgress) * 0.065;
    mouseX += (targetMouseX - mouseX) * 0.05;
    mouseY += (targetMouseY - mouseY) * 0.05;
    scrollVelocity *= 0.9;

    // Smooth ambient chapter color blending
    const chapterIdx = scrollProgress * (CHAPTER_GLOWS.length - 1);
    const i0 = Math.floor(chapterIdx);
    const i1 = Math.min(CHAPTER_GLOWS.length - 1, i0 + 1);
    const frac = chapterIdx - i0;
    const tr = CHAPTER_GLOWS[i0][0] + (CHAPTER_GLOWS[i1][0] - CHAPTER_GLOWS[i0][0]) * frac;
    const tg = CHAPTER_GLOWS[i0][1] + (CHAPTER_GLOWS[i1][1] - CHAPTER_GLOWS[i0][1]) * frac;
    const tb = CHAPTER_GLOWS[i0][2] + (CHAPTER_GLOWS[i1][2] - CHAPTER_GLOWS[i0][2]) * frac;
    curR += (tr - curR) * 0.05;
    curG += (tg - curG) * 0.05;
    curB += (tb - curB) * 0.05;

    ctx.clearRect(0, 0, width, height);

    const cx = width * (0.52 + Math.sin(scrollProgress * Math.PI * 2) * 0.14) - mouseX * 34;
    const cy = height * 0.48 - mouseY * 24;
    const fov = Math.min(width, height) * 1.15 + 220;
    const camZ = 980 - Math.sin(scrollProgress * Math.PI) * 160;

    // 1. Dynamic Radial Ambient Aura
    const grad = ctx.createRadialGradient(cx, cy, 40, cx, cy, Math.max(width, height) * 0.62);
    grad.addColorStop(0, `rgba(${curR | 0}, ${curG | 0}, ${curB | 0}, 0.14)`);
    grad.addColorStop(0.45, `rgba(${curR | 0}, ${(curG * 0.65) | 0}, ${(curB * 0.4) | 0}, 0.045)`);
    grad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    // 2. Subtle Rising Aromatic Steam Wisps
    ctx.save();
    for (let i = 0; i < steamWisps.length; i++) {
      const w = steamWisps[i];
      const baseX = width * w.xRatio + Math.sin(time * w.speed + w.phase) * w.amp;
      const sg = ctx.createRadialGradient(baseX, height * 0.72, 10, baseX, height * 0.55, w.width * 2.2);
      sg.addColorStop(0, `rgba(250, 224, 165, 0.025)`);
      sg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = sg;
      ctx.fillRect(baseX - w.width * 2.4, 0, w.width * 4.8, height);
    }
    ctx.restore();

    // 3. 3D Rotating Royal Golden Torus Mandala (morphs with scroll!)
    const rotX = 0.78 + scrollProgress * Math.PI * 1.65 + mouseY * 0.25 + time * 0.08;
    const rotY = time * 0.22 + scrollProgress * Math.PI * 2.4 + mouseX * 0.3;
    const rotZ = scrollProgress * Math.PI * 0.75 + time * 0.05;
    const morphWave = 1 + Math.sin(scrollProgress * Math.PI * 3) * 0.14;

    const projectedTorus = [];
    for (let i = 0; i < torusPoints.length; i++) {
      const pt = torusPoints[i];
      const petal = 1 + Math.sin(pt.u * 8 + time * 0.8) * 0.08 * morphWave;
      const r3 = rotate3D(pt.x * petal, pt.y * petal, pt.z, rotX, rotY, rotZ);
      const pr = project(r3, fov, camZ, cx, cy);
      if (pr) projectedTorus.push({ pr, shimmer: pt.shimmer, idx: i });
    }

    // Subtle golden wireframe filaments connecting ring latitudes
    ctx.beginPath();
    ctx.strokeStyle = `rgba(228, 182, 82, 0.075)`;
    ctx.lineWidth = 0.9;
    for (let i = 0; i < projectedTorus.length; i++) {
      const a = projectedTorus[i];
      if ((i + 1) % V_STEPS !== 0) {
        const b = projectedTorus[i + 1];
        if (b && a.pr.z > -200 && b.pr.z > -200) {
          ctx.moveTo(a.pr.x, a.pr.y);
          ctx.lineTo(b.pr.x, b.pr.y);
        }
      }
    }
    ctx.stroke();

    // Specular Golden Vertices
    for (let i = 0; i < projectedTorus.length; i++) {
      const item = projectedTorus[i];
      const { x, y, scale, z } = item.pr;
      if (x < -20 || x > width + 20 || y < -20 || y > height + 20) continue;
      const depthNorm = Math.min(1, Math.max(0.08, (z + 320) / 620));
      const twinkle = 0.65 + 0.35 * Math.sin(time * 2.4 + item.shimmer * 20);
      const r = Math.max(0.7, 2.2 * scale * depthNorm);
      const alpha = depthNorm * twinkle * 0.38;
      ctx.fillStyle = `rgba(248, 220, 138, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Concentric 3D Orbiting Temple Rings
    for (let ri = 0; ri < ringSpecs.length; ri++) {
      const rs = ringSpecs[ri];
      const rrx = rs.tiltX + scrollProgress * 0.8 + mouseY * 0.14;
      const rry = time * rs.speed + scrollProgress * Math.PI * (ri % 2 === 0 ? 1 : -1) + mouseX * 0.18;
      const rrz = rs.tiltZ + time * rs.speed * 0.4;

      ctx.beginPath();
      let started = false;
      for (let k = 0; k <= rs.count; k++) {
        const ang = (k / rs.count) * Math.PI * 2;
        const p3 = rotate3D(Math.cos(ang) * rs.r, Math.sin(ang) * rs.r, 0, rrx, rry, rrz);
        const pr = project(p3, fov, camZ, cx, cy);
        if (!pr) continue;
        if (!started) { ctx.moveTo(pr.x, pr.y); started = true; }
        else ctx.lineTo(pr.x, pr.y);

        if (k % 4 === 0 && k < rs.count) {
          ctx.fillStyle = `rgba(252, 228, 152, 0.36)`;
          ctx.fillRect(pr.x - rs.size * 0.6, pr.y - rs.size * 0.6, rs.size * 1.2, rs.size * 1.2);
        }
      }
      ctx.strokeStyle = ri === 1 ? 'rgba(180, 72, 52, 0.14)' : 'rgba(232, 182, 74, 0.17)';
      ctx.lineWidth = ri === 2 ? 1.4 : 1;
      ctx.stroke();
    }

    // 5. 3D Saffron Embers & Golden Bokeh Cloud
    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      p.y += p.vy - scrollVelocity * 0.35;
      p.x += p.vx + Math.sin(time + p.phase) * 0.28;
      if (p.y < -700) { p.y = 700; p.x = (Math.random() - 0.5) * 1800; }
      if (p.y > 700) { p.y = -700; }

      const pRot = rotate3D(p.x, p.y, p.z, mouseY * 0.08, mouseX * 0.12 + scrollProgress * 0.6, 0);
      const pr = project(pRot, fov, camZ + 260, width * 0.5, height * 0.5);
      if (!pr) continue;
      if (pr.x < -40 || pr.x > width + 40 || pr.y < -40 || pr.y > height + 40) continue;

      const twinkle = p.isBokeh ? 0.8 + 0.2 * Math.sin(time + p.phase) : 0.55 + 0.45 * Math.sin(time * 3.1 + p.phase);
      const rad = Math.max(0.8, p.size * pr.scale);
      const a = Math.min(0.85, p.alpha * twinkle * Math.min(1.1, pr.scale * 1.2));

      let color = `248, 218, 128`;
      if (p.hue === 'saffron') color = `242, 138, 48`;
      else if (p.hue === 'ivory') color = `255, 245, 220`;

      if (p.isBokeh) {
        const bg = ctx.createRadialGradient(pr.x, pr.y, 0, pr.x, pr.y, rad);
        bg.addColorStop(0, `rgba(${color}, ${a.toFixed(3)})`);
        bg.addColorStop(1, `rgba(${color}, 0)`);
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, rad, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = `rgba(${color}, ${a.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(pr.x, pr.y, rad, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    requestAnimationFrame(render);
  }

  requestAnimationFrame(render);
})();
