"use client";

import { useEffect } from "react";

interface NetworkNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  pulse: number;
  color: string;
}

/**
 * Firefly palette mirrors the frozen tokens in styles/theme.css. Canvas 2D
 * can't read CSS custom properties directly, so these values are duplicated
 * here intentionally — if the design tokens ever change, update both.
 */
const FIREFLY_COLORS = [
  "242,240,234", // ivory  (--text)
  "201,166,107", // muted gold
  "156,175,136", // sage   (--sage)
  "122,132,80", // olive  (--olive)
  "217,165,102", // soft amber
] as const;

const LINE_COLOR = "150,145,125"; // warm gray-olive connections
const CURSOR_GLOW_COLOR = "201,166,107"; // muted gold, mouse-proximity links

/**
 * Runs the "fireflies in a forest at night" background simulation on the
 * given canvas: drifting glowing nodes, thin low-opacity connections
 * between nearby nodes, and a soft gravity/glow effect around the cursor.
 * Chosen as plain Canvas 2D (an explicitly allowed alternative to React
 * Three Fiber) — a WebGL scene would be strictly heavier for what is,
 * geometrically, a 2D point simulation with no depth or lighting needs.
 */
export function useNeuralNetworkCanvas(canvasRef: React.RefObject<HTMLCanvasElement | null>) {
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let nodes: NetworkNode[] = [];
    let animationId = 0;
    const mouse = { x: -9999, y: -9999, active: false };
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function initNodes() {
      const count = Math.min(140, Math.max(60, Math.floor((width * height) / 16000)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        r: Math.random() * 1.4 + 0.6,
        pulse: Math.random() * Math.PI * 2,
        color: FIREFLY_COLORS[Math.floor(Math.random() * FIREFLY_COLORS.length)] ?? FIREFLY_COLORS[0],
      }));
    }

    function resize() {
      width = canvas!.width = window.innerWidth;
      height = canvas!.height = window.innerHeight;
      initNodes();
    }

    function onMouseMove(e: MouseEvent) {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    }

    function onMouseLeave() {
      mouse.active = false;
    }

    function draw() {
      ctx!.clearRect(0, 0, width, height);
      const linkDist = Math.min(160, width / 8);

      // Update positions, bounce off edges, apply gentle cursor gravity.
      for (const n of nodes) {
        n.x += n.vx;
        n.y += n.vy;
        n.pulse += 0.02;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 160) {
            const force = (1 - dist / 160) * 0.6;
            n.x -= dx * force * 0.02;
            n.y -= dy * force * 0.02;
          }
        }
      }

      // Connections between nearby nodes, and a soft link to the cursor.
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]!;
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]!;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < linkDist) {
            const alpha = (1 - dist / linkDist) * 0.35;
            ctx!.strokeStyle = `rgba(${LINE_COLOR},${alpha})`;
            ctx!.lineWidth = 1;
            ctx!.beginPath();
            ctx!.moveTo(a.x, a.y);
            ctx!.lineTo(b.x, b.y);
            ctx!.stroke();
          }
        }

        if (mouse.active) {
          const dx = mouse.x - a.x;
          const dy = mouse.y - a.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 180) {
            ctx!.strokeStyle = `rgba(${CURSOR_GLOW_COLOR},${(1 - dist / 180) * 0.4})`;
            ctx!.beginPath();
            ctx!.moveTo(mouse.x, mouse.y);
            ctx!.lineTo(a.x, a.y);
            ctx!.stroke();
          }
        }
      }

      // Nodes themselves, pulsing gently.
      for (const n of nodes) {
        const glow = (Math.sin(n.pulse) + 1) / 2;
        ctx!.beginPath();
        ctx!.fillStyle = `rgba(${n.color},${0.5 + glow * 0.4})`;
        ctx!.arc(n.x, n.y, n.r + glow * 0.6, 0, Math.PI * 2);
        ctx!.fill();
      }
    }

    function tick() {
      draw();
      if (!reduced) {
        animationId = requestAnimationFrame(tick);
      }
    }

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseleave", onMouseLeave);

    // Reduced motion: render a single static frame instead of animating.
    if (reduced) {
      draw();
    } else {
      animationId = requestAnimationFrame(tick);
    }

    return () => {
      cancelAnimationFrame(animationId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseleave", onMouseLeave);
    };
  }, [canvasRef]);
}
