"use client";

import { useEffect, useRef } from "react";

interface ShaderCardProps {
  children: React.ReactNode;
  className?: string;
}

/**
 * Luminous rising-flame shader card inspired by React Bits Pro Shader Card.
 * Renders a smooth WebGL2/WebGL1 fractional-Brownian-motion flame behind a
 * frosted Liquid Glass container.
 */
export function ShaderCard({ children, className = "" }: ShaderCardProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", { alpha: true, antialias: false });
    if (!gl) return;

    const vsSource = `
      attribute vec2 a_position;
      varying vec2 v_uv;
      void main() {
        v_uv = a_position * 0.5 + 0.5;
        gl_Position = vec4(a_position, 0.0, 1.0);
      }
    `;

    const fsSource = `
      precision mediump float;
      varying vec2 v_uv;
      uniform float u_time;

      float hash(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      float fbm(vec2 p) {
        float v = 0.0;
        float a = 0.5;
        for (int i = 0; i < 4; i++) {
          v += a * noise(p);
          p *= 2.02;
          a *= 0.5;
        }
        return v;
      }

      void main() {
        vec2 uv = v_uv;
        float t = u_time * 0.45;

        // Rising flame turbulence
        vec2 q = vec2(uv.x * 3.2, uv.y * 2.4 - t);
        float n = fbm(q + fbm(q * 1.4 - vec2(0.0, t * 0.8)));

        // Concentrate luminous glow from bottom-center rising upward
        float centerMask = 1.0 - smoothstep(0.0, 0.72, abs(uv.x - 0.5));
        float verticalMask = pow(1.0 - uv.y, 1.35);
        float flame = clamp((n * 1.15 + verticalMask * 0.65) * centerMask, 0.0, 1.0);

        vec3 deepCrimson = vec3(0.24, 0.05, 0.06);
        vec3 terracotta = vec3(0.72, 0.22, 0.13);
        vec3 champagneGold = vec3(0.96, 0.72, 0.42);

        vec3 col = mix(deepCrimson, terracotta, smoothstep(0.15, 0.6, flame));
        col = mix(col, champagneGold, smoothstep(0.58, 0.95, flame));

        float alpha = smoothstep(0.08, 0.75, flame) * 0.72;
        gl_FragColor = vec4(col, alpha);
      }
    `;

    function compile(type: number, source: string) {
      if (!gl) return null;
      const shader = gl.createShader(type);
      if (!shader) return null;
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      return shader;
    }

    const vs = compile(gl.VERTEX_SHADER, vsSource);
    const fs = compile(gl.FRAGMENT_SHADER, fsSource);
    if (!vs || !fs) return;

    const program = gl.createProgram();
    if (!program) return;
    gl.attachShader(program, vs);
    gl.attachShader(program, fs);
    gl.linkProgram(program);
    gl.useProgram(program);

    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );

    const posLoc = gl.getAttribLocation(program, "a_position");
    gl.enableVertexAttribArray(posLoc);
    gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

    const timeLoc = gl.getUniformLocation(program, "u_time");
    let raf = 0;
    const start = performance.now();

    function resize() {
      if (!canvas || !gl) return;
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      gl.viewport(0, 0, canvas.width, canvas.height);
    }

    resize();
    window.addEventListener("resize", resize);

    function render(now: number) {
      if (!gl) return;
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);
      gl.uniform1f(timeLoc, (now - start) / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      raf = requestAnimationFrame(render);
    }

    raf = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className={`relative rounded-[32px] p-[1.5px] overflow-hidden ${className}`}>
      {/* Luminous Rising Flame Shader Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 w-full h-full"
      />

      {/* Frosted Liquid Glass Content Surface */}
      <div className="relative z-10 rounded-[30.5px] bg-white/82 backdrop-blur-2xl backdrop-saturate-[180%] border border-white/80 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.95),0_20px_50px_-18px_rgba(36,22,18,0.18)]">
        {children}
      </div>
    </div>
  );
}
