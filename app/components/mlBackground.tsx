"use client";

import { useEffect, useRef } from "react";

const clampAbs = (x: number, l: number) => (x > l ? l : x < -l ? -l : x);

class PredictionPoint {
  params: number[];
  labels: string[];
  mag: number;
  weight = 1;
  result = 0;
  resultSet = false;
  lastProj = 0.01;
  lastProjIndex = 0;

  constructor(pos: number, v: number, a: number, vCov: number, aCov: number) {
    const k = 1000 / 800;
    this.params = [
      pos / 1000,
      clampAbs((v * k) / 400, 10),
      Math.min((vCov * k) / 500, 10),
      clampAbs((a * k) / 80000, 10),
      Math.min((aCov * k) / 40000, 10),
    ];
    this.labels = this.params.map((p) => p.toFixed(2));
    this.mag = Math.hypot(...this.params);
  }

  setResult(r: number) {
    this.result = r;
    this.resultSet = true;
  }

  project(o: PredictionPoint) {
    if (this.mag < 0.01) return 0.01;
    const a = this.params, b = o.params;
    return (this.weight * (a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] + a[4] * b[4])) / this.mag;
  }

  bestMatch(others: PredictionPoint[]) {
    let best = 0, idx = 0;
    for (let i = 0; i < others.length; i++) {
      const o = others[i];
      if (o.resultSet && o !== this) {
        const p = this.project(o);
        if (p > best) { best = p; idx = i; }
      }
    }
    this.lastProj = best;
    this.lastProjIndex = idx;
    return others[idx];
  }

  updateWeight(diff: number) {
    return (this.weight *= Math.min(5 / (diff + 0.1) ** 0.5, 10));
  }
}

type Sample = { x: number; y: number; vx: number; vy: number; ax: number; ay: number; vxCov: number; vyCov: number; axCov: number; ayCov: number };

function std(l: number[]) {
  let m = 0;
  for (const v of l) m += v;
  m /= l.length;
  let s = 0;
  for (const v of l) s += (v - m) ** 2;
  return Math.sqrt(s / l.length);
}

export default function MLBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current!;
    const ctx = canvas.getContext("2d", { alpha: false })!;
    const DPR = Math.min(window.devicePixelRatio || 1, 2);
    const mouse = { x: 10, y: 10 };

    const xs: number[] = [], ys: number[] = [], vxs: number[] = [], vys: number[] = [], axs: number[] = [], ays: number[] = [];
    const samples: Sample[] = [];
    let qX: PredictionPoint[] = [];
    let qY: PredictionPoint[] = [];

    let W = 0, H = 0, scrollY = 0, alpha = 1, head = 0, raf = 0, last = 0;
    let font = "", cellW = 0, cellH = 0, cols = 0, rows = 0, gx = 0, gy = 0, gw = 0, gh = 0;

    function resize() {
      W = window.innerWidth;
      H = window.innerHeight;
      canvas.width = W * DPR;
      canvas.height = H * DPR;
      canvas.style.width = "100%";
      canvas.style.height = "100%";
      ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

      gw = W * 0.9;
      gh = H * 0.9;
      gx = (W - gw) / 2;
      gy = (H - gh) / 2;
      const fs = Math.max(12, Math.min(W, H) * 0.025);
      font = `${fs}px monospace`;
      ctx.font = font;
      cellW = ctx.measureText("-1.23").width + fs * 0.6;
      cellH = fs * 1.6;
      cols = Math.floor(gw / cellW);
      rows = Math.floor(gh / cellH);
    }

    function drawMatrix(live: boolean) {
      ctx.font = font;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      const n = rows * cols, lenQ = qX.length, h = Math.round(head);
      const label = (i: number) => (live ? qX[Math.floor(i / 5) % lenQ].labels[i % 5] : "0.00");
      const cx = (i: number) => gx + (i % cols) * cellW + cellW / 2;
      const cy = (i: number) => gy + Math.floor(i / cols) * cellH + cellH / 2;

      ctx.fillStyle = `rgba(255,255,255,${alpha * 0.25})`;
      for (let i = 0; i < n; i++) {
        const d = i - h;
        if (d <= 0 && d > -10) continue;
        ctx.fillText(label(i), cx(i), cy(i));
      }
      for (let d = 0; d > -10; d--) {
        const i = h + d;
        if (i < 0 || i >= n) continue;
        ctx.fillStyle = `rgba(117,250,246,${((0.9 + d / 10) / 1.2) * alpha})`;
        ctx.fillText(label(i), cx(i), cy(i));
      }
      head = (head + 0.24) % (n + 20);

      ctx.strokeStyle = `rgba(255,255,255,${alpha * 0.8})`;
      ctx.lineWidth = 4;
      const l = gx - 20, r = gx + gw + 20, t = gy, b = gy + gh;
      ctx.beginPath();
      ctx.moveTo(l + 15, t); ctx.lineTo(l, t); ctx.lineTo(l, b); ctx.lineTo(l + 15, b);
      ctx.moveTo(r - 15, t); ctx.lineTo(r, t); ctx.lineTo(r, b); ctx.lineTo(r - 15, b);
      ctx.stroke();
    }

    function record(x: number, y: number) {
      xs.push(x);
      ys.push(y);
      const n = xs.length;
      if (n < 4) {
        vxs.push(0); vys.push(0); axs.push(0); ays.push(0);
      } else {
        vxs.push((xs[n - 1] - xs[n - 2]) / 0.03);
        vys.push((ys[n - 1] - ys[n - 2]) / 0.03);
        axs.push((vxs[n - 2] - vxs[n - 3]) / 0.03);
        ays.push((vys[n - 2] - vys[n - 3]) / 0.03);
      }
      if (n > 10) for (const l of [xs, ys, vxs, vys, axs, ays]) l.shift();
      const k = xs.length - 1;
      samples.push({
        x: xs[k], y: ys[k], vx: vxs[k], vy: vys[k], ax: axs[k], ay: ays[k],
        vxCov: std(vxs), vyCov: std(vys), axCov: std(axs), ayCov: std(ays),
      });
    }

    function step() {
      alpha = Math.max(0.3, 1 - scrollY / H);
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, W, H);

      const mx = mouse.x, my = mouse.y;
      record(mx, my);

      if (qX.length < 100) {
        drawMatrix(false);
        ctx.font = "20px monospace";
        ctx.fillStyle = `rgba(255,255,255,${alpha * 0.8})`;
        ctx.fillText(`Learning in progress: ${qX.length.toFixed(1)}%`, W / 2, H / 2);
      }
      if (samples.length <= 50) return;

      const s = samples.shift()!;
      const px = new PredictionPoint(s.x, s.vx, s.ax, s.vxCov, s.axCov);
      const py = new PredictionPoint(s.y, s.vy, s.ay, s.vyCov, s.ayCov);
      px.setResult(s.x - mx);
      py.setResult(s.y - my);
      qX.push(px);
      qY.push(py);

      if (qX.length > 100) {
        const bx = px.bestMatch(qX), by = py.bestMatch(qY);
        const nx = s.x - bx.result, ny = s.y - by.result;
        if (bx.updateWeight(Math.abs(mx - nx)) < 0.2) qX.splice(px.lastProjIndex, 1); else qX.shift();
        if (by.updateWeight(Math.abs(my - ny)) < 0.2) qY.splice(py.lastProjIndex, 1); else qY.shift();

        drawMatrix(true);
        ctx.beginPath();
        ctx.arc(nx, ny, 20, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(117,250,246,${alpha * 0.9})`;
        ctx.fill();
      }

      for (let j = 0; j < 10; j++) {
        const p = samples[samples.length - 1 - j];
        ctx.beginPath();
        ctx.arc(p.x, p.y, 20, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255,255,255,${alpha * (1 - j / 10)})`;
        ctx.fill();
      }
    }

    function loop(time: number) {
      raf = requestAnimationFrame(loop);
      if (time - last < 29) return;
      last = time;
      step();
    }

    const onMove = (e: MouseEvent) => { mouse.x = e.clientX; mouse.y = e.clientY; };
    const onScroll = () => { scrollY = window.scrollY; };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 -z-10" />;
}
