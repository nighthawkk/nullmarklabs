import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../lib/motion';

const VERTEX_SHADER = `#version 300 es
precision highp float;

const vec2 VERTS[3] = vec2[3](
  vec2(-1.0, -1.0),
  vec2( 3.0, -1.0),
  vec2(-1.0,  3.0)
);

void main() {
  gl_Position = vec4(VERTS[gl_VertexID], 0.0, 1.0);
}
`;

const FRAGMENT_SHADER = `#version 300 es
precision highp float;

uniform vec2 uResolution;
uniform float uTime;
uniform float uScroll;
uniform vec2 uPointer;

out vec4 fragColor;

float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  vec2 uv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
  float aspect = uResolution.x / max(uResolution.y, 1.0);

  vec2 p = (uv - 0.5) * vec2(aspect, 1.0);
  // Subtle scroll drift shifts the focal refraction plane vertically
  p.y -= (uScroll - 0.35) * 0.38;

  // Soft exponential pointer influence pulling caustic crest within wide radius
  vec2 ptr = (uPointer - 0.5) * vec2(aspect, 1.0);
  vec2 toPtr = p - ptr;
  float distSq = dot(toPtr, toPtr);
  p -= toPtr * exp(-distSq * 2.8) * 0.11;

  // Slow domain-warped cosine/sine interference field (smoked dark obsidian glass)
  float t = uTime * 0.22;
  vec2 q = p * 2.15;
  q.x += 0.36 * sin(q.y * 1.45 + t);
  q.y += 0.32 * cos(q.x * 1.28 - t * 0.85);

  vec2 r = q * 1.38;
  r.x += 0.24 * cos(r.y * 1.9 - t * 0.65);
  r.y += 0.22 * sin(r.x * 1.7 + t * 0.72);

  float waveA = sin(q.x * 1.7 + r.y * 1.4 + t * 0.55);
  float waveB = cos(q.y * 1.9 - r.x * 1.5 - t * 0.45);
  float field = 0.5 + 0.5 * sin((waveA + waveB) * 1.85);

  // Sharp optical caustic crest with tight power falloff
  float crest = pow(clamp(1.0 - abs(waveA * waveB) * 1.15, 0.0, 1.0), 4.2);
  float grazing = pow(crest, 2.2);

  // Soft radial vignette so the light breathes near upper-right specimen zone
  vec2 lensCenter = vec2(aspect * 0.24, 0.14 - uScroll * 0.18);
  float vignette = smoothstep(1.45, 0.18, length(p - lensCenter));

  // Strictly anchored to Nullmark Labs obsidian palette (<= 10% luminance lift)
  vec3 baseVoid = vec3(0.0353, 0.0392, 0.0510);   // #090A0D
  vec3 slateLift = vec3(0.0941, 0.1098, 0.1490);  // muted obsidian-slate (~#181C26)
  vec3 accentRim = vec3(1.0, 0.302, 0.0);         // #FF4D00

  vec3 color = mix(baseVoid, slateLift, (field * 0.48 + crest * 0.52) * vignette * 0.72);
  color += accentRim * grazing * vignette * 0.068;

  // High-frequency monochrome film dither (+-0.5 / 255) to eliminate 8-bit banding
  float dither = (hash12(gl_FragCoord.xy) - 0.5) / 255.0;
  color = clamp(color + dither, 0.0, 1.0);

  fragColor = vec4(color, 1.0);
}
`;

function compileShader(
  gl: WebGL2RenderingContext,
  type: number,
  source: string
): WebGLShader | null {
  const shader = gl.createShader(type);
  if (!shader) return null;
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    gl.deleteShader(shader);
    return null;
  }
  return shader;
}

export function AmbientCanvas({ scrollProgress }: { scrollProgress: number }) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const scrollRef = useRef(scrollProgress);

  useEffect(() => {
    scrollRef.current = scrollProgress;
  }, [scrollProgress]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrap = wrapRef.current;
    if (!canvas || !wrap || prefersReducedMotion()) {
      return;
    }

    let gl: WebGL2RenderingContext | null = null;
    try {
      gl = canvas.getContext('webgl2', {
        antialias: false,
        alpha: false,
        depth: false,
        stencil: false,
        powerPreference: 'low-power',
        preserveDrawingBuffer: false,
      });
    } catch {
      gl = null;
    }

    // Graceful static CSS radial-gradient fallback if WebGL2 unavailable
    if (!gl) {
      return;
    }

    const vert = compileShader(gl, gl.VERTEX_SHADER, VERTEX_SHADER);
    const frag = compileShader(gl, gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
    if (!vert || !frag) {
      if (vert) gl.deleteShader(vert);
      if (frag) gl.deleteShader(frag);
      return;
    }

    const program = gl.createProgram();
    if (!program) {
      gl.deleteShader(vert);
      gl.deleteShader(frag);
      return;
    }

    gl.attachShader(program, vert);
    gl.attachShader(program, frag);
    gl.linkProgram(program);

    gl.deleteShader(vert);
    gl.deleteShader(frag);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      gl.deleteProgram(program);
      return;
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    gl.useProgram(program);

    const uResolution = gl.getUniformLocation(program, 'uResolution');
    const uTime = gl.getUniformLocation(program, 'uTime');
    const uScroll = gl.getUniformLocation(program, 'uScroll');
    const uPointer = gl.getUniformLocation(program, 'uPointer');

    const pointerTarget = { x: 0.65, y: 0.62 };
    const pointerCurrent = { x: 0.65, y: 0.62 };
    let smoothScroll = scrollRef.current;
    let rafId = 0;
    let isVisible = true;
    let isContextLost = false;
    const startTime = performance.now();
    let pausedAt = 0;
    let accumulatedPause = 0;

    const resize = () => {
      if (!gl || isContextLost) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    const drawFrame = (now: number) => {
      if (!gl || isContextLost) return;
      const elapsed = (now - startTime - accumulatedPause) * 0.001;

      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * 0.06;
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * 0.06;
      smoothScroll += (scrollRef.current - smoothScroll) * 0.08;

      gl.useProgram(program);
      gl.uniform2f(uResolution, canvas.width, canvas.height);
      gl.uniform1f(uTime, elapsed);
      gl.uniform1f(uScroll, smoothScroll);
      gl.uniform2f(uPointer, pointerCurrent.x, pointerCurrent.y);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };

    const stopLoop = () => {
      if (rafId) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
        pausedAt = performance.now();
      }
    };

    const loop = (now: number) => {
      if (!isVisible || document.hidden || isContextLost) {
        rafId = 0;
        return;
      }
      drawFrame(now);
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (rafId || !isVisible || document.hidden || isContextLost) return;
      if (pausedAt > 0) {
        accumulatedPause += performance.now() - pausedAt;
        pausedAt = 0;
      }
      rafId = window.requestAnimationFrame(loop);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerTarget.x = e.clientX / Math.max(window.innerWidth, 1);
      pointerTarget.y = 1.0 - e.clientY / Math.max(window.innerHeight, 1);
    };

    const onVisibilityChange = () => {
      if (document.hidden) {
        stopLoop();
      } else {
        startLoop();
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      isContextLost = true;
      stopLoop();
    };

    const onContextRestored = () => {
      isContextLost = false;
      resize();
      startLoop();
    };

    const observer = new IntersectionObserver(
      (entries) => {
        isVisible = entries.some((entry) => entry.isIntersecting);
        if (isVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.01 }
    );

    resize();
    drawFrame(performance.now());
    canvas.classList.add('is-ready');
    observer.observe(wrap);
    startLoop();

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });
    document.addEventListener('visibilitychange', onVisibilityChange);
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);

    return () => {
      stopLoop();
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibilityChange);
      canvas.removeEventListener('webglcontextlost', onContextLost);
      canvas.removeEventListener('webglcontextrestored', onContextRestored);
      canvas.classList.remove('is-ready');
      if (vao) gl?.deleteVertexArray(vao);
      gl?.deleteProgram(program);
    };
  }, []);

  return (
    <>
      <div ref={wrapRef} className="nm-ambient-wrap" aria-hidden="true">
        <canvas ref={canvasRef} className="nm-ambient-canvas" />
      </div>
      <div className="nm-ambient-scrim" aria-hidden="true" />
    </>
  );
}
