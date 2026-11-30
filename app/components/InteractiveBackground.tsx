"use client";

import { useEffect, useRef } from "react";

const BUCKETS = 32;
const STYLES = Array.from({ length: BUCKETS }, (_, i) => `rgba(117, 250, 246, ${(i / (BUCKETS - 1)).toFixed(3)})`);

export default function InteractiveBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const start = performance.now();
    const mouse = { x: -9999, y: -9999 };
    const ball = { x: 200, y: 200, vx: 90, vy: 120, ax: 0, ay: 0, r: 5 };

    const spacing = 80;
    const influenceRadius = 140;
    const ballInfRad = 80;
    const gStrength = 10;
    const ballMove = 0.3;
    const wavePeriod = 12000;
    const waveSpeed = 1.4;
    const waveWidth = 100;
    const waveStrength = 20;
    const waveOffset = 200;
    const mouseMove = 0.5;
    const root2 = Math.SQRT2;
    const waveCut = 4 * waveWidth;

    let W = 0, H = 0, count = 0, raf = 0, last = performance.now();
    let X0 = new Float32Array(0), Y0 = X0, S = X0, XT = X0, YT = X0;
    let edges = new Uint32Array(0);

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const vSpacing = (spacing * Math.sqrt(3)) / 2;
      const cols = Math.floor((W + spacing - 1e-9) / spacing) + 1;
      const rows = Math.floor((H + spacing - 1e-9) / vSpacing) + 1;
      count = rows * cols;
      X0 = new Float32Array(count); Y0 = new Float32Array(count); S = new Float32Array(count);
      XT = new Float32Array(count); YT = new Float32Array(count);
      for (let r = 0; r < rows; r++) {
        const y = r * vSpacing;
        const off = r % 2 ? spacing / 2 : 0;
        for (let c = 0; c < cols; c++) {
          const i = r * cols + c;
          X0[i] = c * spacing + off;
          Y0[i] = y;
          S[i] = (X0[i] + y) / root2;
        }
      }

      const lim = spacing ** 2 * 1.1;
      const e: number[] = [];
      const link = (i: number, r: number, c: number) => {
        if (r >= rows || c < 0 || c >= cols) return;
        const j = r * cols + c;
        const dx = X0[i] - X0[j], dy = Y0[i] - Y0[j];
        if (dx * dx + dy * dy < lim) e.push(i, j);
      };
      for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
        const i = r * cols + c;
        link(i, r, c + 1); link(i, r + 1, c - 1); link(i, r + 1, c); link(i, r + 1, c + 1);
      }
      edges = new Uint32Array(e);
    }

    function updateBall(dt: number) {
      const b = ball;
      b.x += b.vx * dt;
      b.y += b.vy * dt;
      if (b.x < b.r) { b.x = b.r; b.vx *= -1; }
      if (b.x > W - b.r) { b.x = W - b.r; b.vx *= -1; }
      if (b.y < b.r) { b.y = b.r; b.vy *= -1; }
      if (b.y > H - b.r) { b.y = H - b.r; b.vy *= -1; }

      const dxm = (b.x - mouse.x) / influenceRadius / 8;
      const dym = (b.y - mouse.y) / influenceRadius / 8;
      const d = Math.sqrt(dxm * dxm + dym * dym);
      const g = -gStrength / (d * d * d);
      b.ax = g * dxm;
      b.ay = g * dym;

      const speed = Math.sqrt(b.vx * b.vx + b.vy * b.vy);
      if (speed > 1000) {
        b.vx = (b.vx * 700) / speed;
        b.vy = (b.vy * 700) / speed;
      } else {
        b.vx += b.ax * dt;
        b.vy += b.ay * dt;
      }
      if (Math.abs(b.ax) > 100000 || Math.abs(b.ay) > 100000) {
        b.x = Math.random() * 400;
        b.y = Math.random() * 400;
        b.vx = Math.random() * 500 - 250;
        b.vy = Math.random() * 500 - 250;
        b.ax = 0;
        b.ay = 0;
      }
    }

    function draw(time: number) {
      const dt = Math.min((time - last) / 1000, 0.1);
      last = time;

      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, W, H);

      const phase = ((time - start) % wavePeriod) / wavePeriod;
      const waveCenter = phase * ((W + H) / root2) * waveSpeed * 1.1 - waveOffset;
      const wk = waveStrength / root2;

      updateBall(dt);
      const b = ball;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(255,255,255,0.8)";
      ctx.fill();

      const mx = mouse.x, my = mouse.y;
      const paths: (Path2D | null)[] = new Array(BUCKETS).fill(null);

      for (let i = 0; i < count; i++) {
        const x0 = X0[i], y0 = Y0[i];
        const dxm = x0 - mx, dym = y0 - my;
        const mouseT = Math.max(0, 1 - Math.sqrt(dxm * dxm + dym * dym) / influenceRadius);
        const dxb = x0 - b.x, dyb = y0 - b.y;
        const ballT = Math.max(0, 1 - Math.sqrt(dxb * dxb + dyb * dyb) / ballInfRad);
        const ds = S[i] - waveCenter;
        const waveAmp = ds > waveCut || ds < -waveCut ? 0 : Math.exp(-(ds * ds) / (2 * waveWidth * waveWidth));

        const x = x0 + waveAmp * wk - dxm * mouseT * mouseMove - dxb * ballT * ballMove;
        const y = y0 - waveAmp * wk - dym * mouseT * mouseMove - dyb * ballT * ballMove;
        XT[i] = x;
        YT[i] = y;

        const r = Math.min(1.6 + mouseT * 2.8 + waveAmp + ballT * 2.8, 4.4);
        const a = Math.min(1, 0.25 + mouseT * 0.6 + waveAmp * 0.4 + ballT * 0.4);
        const k = Math.round(a * (BUCKETS - 1));
        const p = paths[k] || (paths[k] = new Path2D());
        p.moveTo(x + r, y);
        p.arc(x, y, r, 0, Math.PI * 2);
      }
      for (let k = 0; k < BUCKETS; k++) {
        const p = paths[k];
        if (p) { ctx.fillStyle = STYLES[k]; ctx.fill(p); }
      }

      ctx.beginPath();
      for (let e = 0; e < edges.length; e += 2) {
        const i = edges[e], j = edges[e + 1];
        ctx.moveTo(XT[i], YT[i]);
        ctx.lineTo(XT[j], YT[j]);
      }
      ctx.strokeStyle = "rgba(150, 170, 255, 0.15)";
      ctx.lineWidth = 1;
      ctx.stroke();

      raf = requestAnimationFrame(draw);
    }

    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
}
