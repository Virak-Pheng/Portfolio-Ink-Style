"use client";

import { useEffect, useRef } from "react";
import { FRAGMENT, readFlood, VERTEX, type Flood } from "@/lib/ink/flood";
import { wind } from "@/lib/ink/wind";
import { readTheme, subscribeTheme } from "@/lib/theme";

const BLOTS = 14;
const FLIP_MS = 750;
const UNIFORMS = ["r", "a", "b", "p", "k", "d", "q"] as const;

function setup(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERTEX], [gl.FRAGMENT_SHADER, FRAGMENT]] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    gl.attachShader(program, shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const position = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(position);
  gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
  return Object.fromEntries(
    UNIFORMS.map((name) => [name, gl.getUniformLocation(program, name)]),
  ) as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
}

/** The ink that floods the page between blocks, plus the blots the pointer leaves. */
export function InkCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const root = document.documentElement;
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const gl = canvas.getContext("webgl", { antialias: false });
    const uniforms = gl && setup(gl);
    const listeners = new AbortController();
    const { signal } = listeners;
    const baseTone = () => (readTheme() === "dark" ? 1 : 0);

    if (!gl || !uniforms) {
      // Without WebGL the page simply switches between white and black.
      canvas.hidden = true;
      const paint = () => {
        const flood = readFlood(baseTone());
        root.style.background = (flood.progress > 0.5 ? flood.to : flood.from) ? "#000" : "#fff";
      };
      paint();
      window.addEventListener("scroll", paint, { passive: true, signal });
      const unsubscribe = subscribeTheme(paint);
      return () => {
        listeners.abort();
        unsubscribe();
        root.style.background = "";
      };
    }

    // x, y, radius, time of birth
    const blots = Array.from({ length: BLOTS }, () => [0, 0, 0, 0]);
    let nextBlot = 0;
    const addBlot = (x: number, y: number, radius: number) => {
      blots[nextBlot++ % BLOTS] = [x, y, radius, performance.now() / 1000];
    };
    let lastX = -99;
    let lastY = -99;
    window.addEventListener("pointermove", (event) => {
      wind.gust = Math.min(1, wind.gust + Math.abs(event.movementX || 0) / 400);
      if (calm.matches || event.pointerType !== "mouse") return;
      if (Math.hypot(event.clientX - lastX, event.clientY - lastY) > 46) {
        lastX = event.clientX;
        lastY = event.clientY;
        addBlot(lastX, lastY, 15 + Math.random() * 17);
      }
    }, { passive: true, signal });
    window.addEventListener("click", (event) => {
      const onControl = event.target instanceof Element && event.target.closest("a,button,input,textarea,label,[role=dialog]");
      if (!calm.matches && !onControl) addBlot(event.clientX, event.clientY, 95);
    }, { signal });

    let base = baseTone();
    let flipStart = -Infinity;
    const unsubscribe = subscribeTheme(() => {
      base = baseTone();
      if (!calm.matches) flipStart = performance.now();
    });

    let width = 0;
    let height = 0;
    let ratio = 1;
    let lastScroll = window.scrollY;
    let lastKey = "";
    let dirty = true;
    let frame = 0;
    const blotData = new Float32Array(BLOTS * 4);

    const tick = () => {
      frame = requestAnimationFrame(tick);
      if (document.hidden) return;
      wind.gust += Math.min(1, Math.abs(window.scrollY - lastScroll) / 160) * 0.12;
      wind.gust = Math.min(1, wind.gust) * 0.97;
      lastScroll = window.scrollY;

      if (window.innerWidth !== width || window.innerHeight !== height) {
        width = window.innerWidth;
        height = window.innerHeight;
        ratio = Math.min(1.5, window.devicePixelRatio || 1);
        canvas.width = width * ratio;
        canvas.height = height * ratio;
        gl.viewport(0, 0, canvas.width, canvas.height);
        dirty = true;
      }

      let flood: Flood = readFlood(base);
      const flip = (performance.now() - flipStart) / FLIP_MS;
      if (flip < 1 && flood.progress === 0) {
        // A theme change floods the page the same way a new block does.
        flood = { ...flood, from: 1 - flood.from, progress: Math.max(0.001, flip), block: flood.block + 7 };
      }
      if (calm.matches && flood.progress > 0) flood.progress = flood.progress > 0.5 ? 1 : 0;

      const now = performance.now() / 1000;
      let live = false;
      blots.forEach(([x, y, radius, born], i) => {
        const age = radius ? (now - born) / (radius > 60 ? 2.4 : 1.3) : 2;
        if (age < 1) live = true;
        blotData.set([x, y, radius, age], i * 4);
      });

      // Nothing moved, so skip the draw.
      const key = `${flood.from},${flood.to},${flood.progress},${flood.block}`;
      if (key === lastKey && !live && !dirty) return;
      dirty = live;
      lastKey = key;

      gl.uniform2f(uniforms.r, canvas.width, canvas.height);
      gl.uniform1f(uniforms.a, flood.from);
      gl.uniform1f(uniforms.b, flood.to);
      gl.uniform1f(uniforms.p, flood.progress);
      gl.uniform1f(uniforms.k, flood.block);
      gl.uniform1f(uniforms.d, ratio);
      gl.uniform4fv(uniforms.q, blotData);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      listeners.abort();
      unsubscribe();
    };
  }, []);

  return <canvas ref={ref} id="ink" aria-hidden="true" className="pointer-events-none fixed inset-0 size-full" />;
}
