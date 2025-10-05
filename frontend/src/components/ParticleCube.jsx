import React, { useEffect, useRef } from "react";

// Lightweight 2D canvas animation that simulates moving particles inside a rotating wireframe cube.
// Respects prefers-reduced-motion and auto-scales to parent size.
export const ParticleCube = ({ className = "", particleCount = 80 }) => {
  const canvasRef = useRef(null);
  const rafRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    let w = (canvas.width = canvas.offsetWidth);
    let h = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      w = canvas.width = canvas.offsetWidth;
      h = canvas.height = canvas.offsetHeight;
    };
    const mediaReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    // 3D helpers
    const project = (p, angle) => {
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      // rotate around Y then X
      const x = p.x * cos - p.z * sin;
      const z = p.x * sin + p.z * cos;
      const xr = x;
      const yr = p.y * cos - z * sin * 0.2; // slight tilt
      const zr = z * cos + p.y * sin * 0.2;
      const scale = 300 / (300 + zr) ;
      return {
        x: w / 2 + xr * scale,
        y: h / 2 + yr * scale,
      };
    };

    // Cube vertices and edges
    const size = 120;
    const verts = [
      { x: -size, y: -size, z: -size },
      { x: size, y: -size, z: -size },
      { x: size, y: size, z: -size },
      { x: -size, y: size, z: -size },
      { x: -size, y: -size, z: size },
      { x: size, y: -size, z: size },
      { x: size, y: size, z: size },
      { x: -size, y: size, z: size },
    ];
    const edges = [
      [0,1],[1,2],[2,3],[3,0],
      [4,5],[5,6],[6,7],[7,4],
      [0,4],[1,5],[2,6],[3,7]
    ];

    // Particles inside cube
    const parts = new Array(particleCount).fill(0).map((_, i) => ({
      x: (Math.random()*2-1)*size*0.9,
      y: (Math.random()*2-1)*size*0.9,
      z: (Math.random()*2-1)*size*0.9,
      vx: (Math.random()*2-1)*0.6,
      vy: (Math.random()*2-1)*0.6,
      vz: (Math.random()*2-1)*0.6,
      hue: 260 + Math.random()*60, // violet to pink band
    }));

    let t = 0;
    const loop = () => {
      ctx.clearRect(0,0,w,h);

      // soft background glow
      const grad = ctx.createRadialGradient(w*0.7,h*0.3,50,w*0.5,h*0.5,Math.max(w,h)*0.7);
      grad.addColorStop(0, "rgba(139,92,246,0.08)");
      grad.addColorStop(1, "rgba(255,255,255,0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0,0,w,h);

      const angle = t*0.0012; // slow rotation

      // draw cube
      ctx.lineWidth = 1.1;
      ctx.strokeStyle = "rgba(139,92,246,0.35)";
      edges.forEach(([a,b]) => {
        const pa = project(verts[a], angle);
        const pb = project(verts[b], angle);
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      // update particles
      parts.forEach(p => {
        // curved path: small steering via sin
        p.vx += Math.sin(t*0.002 + p.y*0.01)*0.02;
        p.vy += Math.cos(t*0.002 + p.x*0.01)*0.02;
        p.vz += Math.sin(t*0.0016 + p.z*0.008)*0.015;
        // limit velocity
        p.vx *= 0.98; p.vy *= 0.98; p.vz *= 0.985;
        p.x += p.vx; p.y += p.vy; p.z += p.vz;
        // bounce at cube bounds
        ["x","y","z"].forEach(k => {
          const lim = size*0.95;
          if (p[k] > lim || p[k] < -lim) { p[k] = Math.max(Math.min(p[k], lim), -lim); const vk = 'v'+k; p[vk] *= -0.9; }
        });
        // draw
        const sp = project(p, angle);
        ctx.fillStyle = `hsla(${p.hue}, 80%, 70%, 0.9)`;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, 2, 0, Math.PI*2);
        ctx.fill();
      });

      t += 16;
      rafRef.current = requestAnimationFrame(loop);
    };

    const start = () => {
      if (mediaReduced) return; // respect reduced motion
      cancelAnimationFrame(rafRef.current);
      rafRef.current = requestAnimationFrame(loop);
    };

    const stop = () => cancelAnimationFrame(rafRef.current);

    window.addEventListener('resize', onResize);
    start();
    return () => { stop(); window.removeEventListener('resize', onResize); };
  }, [particleCount]);

  return <canvas ref={canvasRef} className={className} style={{ width: "100%", height: "100%", display: "block" }} aria-hidden="true" />;
};

export default ParticleCube;