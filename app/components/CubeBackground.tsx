"use client";

import { useEffect, useRef } from "react";

const BUCKETS = 48;
const STYLES = Array.from({ length: BUCKETS }, (_, i) => `rgba(117, 250, 246, ${(i / (BUCKETS - 1)).toFixed(3)})`);
const bucket = (a: number) => Math.round(Math.min(1, Math.max(0, a)) * (BUCKETS - 1));

const RING = Array.from({ length: 180 }, (_, i) => {
  const a = 2 * i;
  return { a, w: (6 * Math.min(Math.abs(a - 240) % 360, Math.abs(-a - 240) % 360)) / 360 };
});

export default function CubeBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const start = performance.now();
    const mouse = { x: 100, y: 100 };

    let W = 0, H = 0, lensX = 100, lensY = 100, centerY = 100, scrollY = 0, raf = 0;

    const N = 25;
    const P = new Float32Array(N * N * 18);
    {
      const lin = (i: number) => -1 + (2 * i) / (N - 1);
      let k = 0;
      const push = (x: number, y: number, z: number) => { P[k++] = x; P[k++] = y; P[k++] = z; };
      for (let i = 0; i < N; i++) for (let j = 0; j < N; j++) {
        const a = lin(i), b = lin(j);
        push(a, b, -1); push(a, b, 1); push(a, -1, b); push(a, 1, b); push(-1, a, b); push(1, a, b);
      }
    }

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
      lensX = W / 2;
      lensY = H / 3;
      centerY = H / 2;
    }

    function draw(time: number) {
      const lensD = Math.max(0, (mouse.y / centerY) * 2);
      const R = Math.min(100, 1 / lensD) * 180;
      const R2 = R * R;
      const F = mouse.x > lensX
        ? Math.min(((mouse.x - lensX) / lensX) ** 0.75, 1) * 600
        : Math.max(-(((lensX - mouse.x) / lensX) ** 0.75), -1) * 2000;
      const invF = 1 / F;

      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, W, H);

      const t = (time - start) * 0.00015;
      const cx = Math.cos(t), sx = Math.sin(t), cy = Math.cos(t * 0.7), sy = Math.sin(t * 0.7);
      const hw = W * 0.5, hh = H * 0.5 - scrollY * 0.25, dd = 4 + lensD;

      lensY = centerY - scrollY * 0.7;
      const alphaMult = Math.max(0.5, 1 - scrollY / H / 1.2);

      const paths: (Path2D | null)[] = new Array(BUCKETS).fill(null);
      const add = (x: number, y: number, r: number, a: number) => {
        const b = bucket(a);
        const p = paths[b] || (paths[b] = new Path2D());
        p.moveTo(x + r, y);
        p.arc(x, y, r, 0, Math.PI * 2);
      };

      let maxD = 0;
      for (let i = 0; i < P.length; i += 3) {
        const px = P[i], py = P[i + 1], pz = P[i + 2];
        const x = cy * px + sy * pz;
        let z = -sy * px + cy * pz;
        const y = cx * py - sx * z;
        z = sx * py + cx * z;

        const k = 400 / (z + dd);
        const oX = x * k + hw;
        const oY = y * k + hh;
        const Z = (z + 4) * 400;
        const ex = oX - lensX, ey = oY - lensY;

        if (ex * ex + ey * ey >= R2) {
          const n = 800 / Z;
          add(oX, oY, 2.8 * n, 0.8 * n * alphaMult);
        }

        const img = 1 / (invF - 1 / Z);
        const m = -img / Z;
        const nx = m * ex, ny = m * ey;
        const nd = Math.sqrt(nx * nx + ny * ny);
        if (nd < R) {
          const n = Math.abs(img / 1600);
          const r = 2.8 * n;
          if (nd <= R - r) {
            add(nx + lensX, ny + lensY, r, 0.8 * (n * alphaMult) ** 0.9);
            if (nd > maxD) maxD = nd;
          }
        }
      }
      for (let b = 1; b < BUCKETS; b++) {
        const p = paths[b];
        if (p) { ctx.fillStyle = STYLES[b]; ctx.fill(p); }
      }

      ctx.beginPath();
      ctx.arc(lensX, lensY, R, 0, Math.PI * 2.1);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(117, 250, 246, 0.7)";
      ctx.stroke();

      const light = `100%, ${80 * (maxD / R) ** 2 * alphaMult}%)`;
      const rad = Math.PI / 180;
      for (const s of RING) {
        ctx.beginPath();
        ctx.strokeStyle = `hsl(${s.a}, ${light}`;
        ctx.lineWidth = s.w;
        ctx.arc(lensX, lensY, R, (s.a - 2.1) * rad, s.a * rad);
        ctx.stroke();
      }

      ctx.globalAlpha = 0.7;
      ctx.font = "14px Arial";
      ctx.fillStyle = "white";
      ctx.textAlign = "center";
      ctx.fillText("Focal length: " + Math.round(F) / 100, hw, 0.2 * H - scrollY);
      ctx.fillText("Camera distance: " + Math.round(lensD * 100) / 100, hw, 0.2 * H + 20 - scrollY);
      ctx.globalAlpha = 1;

      raf = requestAnimationFrame(draw);
    }

    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onScroll = () => { scrollY = window.scrollY; };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
}
