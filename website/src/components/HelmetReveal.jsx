import { useEffect, useRef, useState } from "react";

/* The helmet dissolves like liquid around the pointer and closes up again.
   A small 2D canvas holds the fading pointer trail; the shader thresholds it
   into a liquid edge and mixes the two portraits. When nobody is pointing at
   the driver, a slow automatic sweep hints at the effect (and serves touch). */

const VERT = `attribute vec2 p; varying vec2 uv;
void main(){ uv = p * .5 + .5; gl_Position = vec4(p, 0., 1.); }`;

const FRAG = `precision mediump float;
varying vec2 uv;
uniform sampler2D face, helmet, mask;
uniform float time;
void main(){
  vec2 w = vec2(sin(uv.y * 21. + time * 1.7) + sin(uv.y * 43. - time),
                cos(uv.x * 19. - time * 1.4) + sin(uv.x * 37. + time)) * .009;
  float m = texture2D(mask, uv + w).a;
  float open = smoothstep(.36, .44, m);
  float edge = smoothstep(.26, .38, m) * (1. - smoothstep(.40, .56, m));
  vec2 bend = w * edge * 1.6;
  vec4 c = mix(texture2D(helmet, uv + bend), texture2D(face, uv + bend), open);
  c.rgb = mix(c.rgb, vec3(0., .82, .745) * c.a, edge * .75);
  gl_FragColor = c;
}`;

const MASK_W = 128;
const MASK_H = 160;

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = src;
  });
}

function createRenderer(canvas, face, helmet) {
  const gl = canvas.getContext("webgl", { alpha: true, premultipliedAlpha: true });
  if (!gl) return null;

  const program = gl.createProgram();
  for (const [type, source] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const shader = gl.createShader(type);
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

  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true);

  const upload = (source) =>
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);

  const mask = document.createElement("canvas");
  mask.width = MASK_W;
  mask.height = MASK_H;

  [["face", face], ["helmet", helmet], ["mask", mask]].forEach(([name, source], unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
    upload(source);
    gl.uniform1i(gl.getUniformLocation(program, name), unit);
  });

  const time = gl.getUniformLocation(program, "time");
  // unit 2 (the mask) stays active, so each frame only re-uploads the mask
  return {
    mask,
    draw(seconds) {
      upload(mask);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform1f(time, seconds);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    },
  };
}

export function HelmetReveal({ face, helmet, alt }) {
  const canvasRef = useRef(null);
  const [mode, setMode] = useState("helmet");

  useEffect(() => {
    const canvas = canvasRef.current;
    let frame = 0;
    let cancelled = false;
    let stop = () => {};

    // No sweep for reduced motion: show the person, not the helmet.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setMode("face");
      return undefined;
    }

    Promise.all([loadImage(face), loadImage(helmet)])
      .then(([faceImg, helmetImg]) => {
        if (cancelled) return;
        const renderer = createRenderer(canvas, faceImg, helmetImg);
        if (!renderer) {
          setMode("face");
          return;
        }

        const ctx = renderer.mask.getContext("2d");
        const pointer = { x: 0.5, y: 0.3, at: -Infinity };
        const blob = { x: 0.5, y: 0.3 };
        let last = 0;

        const resize = () => {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = Math.round(canvas.clientWidth * dpr);
          canvas.height = Math.round(canvas.clientHeight * dpr);
        };

        const onMove = (e) => {
          const r = canvas.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width;
          const y = (e.clientY - r.top) / r.height;
          if (x < 0 || x > 1 || y < 0 || y > 1) return;
          pointer.x = x;
          pointer.y = y;
          pointer.at = performance.now();
        };

        const stamp = (x, y, radius) => {
          const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
          g.addColorStop(0, "rgba(0,0,0,.5)");
          g.addColorStop(1, "rgba(0,0,0,0)");
          ctx.fillStyle = g;
          ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
        };

        const render = (now) => {
          frame = requestAnimationFrame(render);
          const dt = Math.min((now - last) / 1000, 0.05);
          last = now;
          const idle = now - pointer.at;

          ctx.globalCompositeOperation = "destination-out";
          ctx.fillStyle = `rgba(0,0,0,${Math.min(dt * 2.2, 0.2)})`;
          ctx.fillRect(0, 0, MASK_W, MASK_H);
          ctx.globalCompositeOperation = "source-over";

          // idle: sweep for ~3s, then leave the helmet closed for ~2s
          const s = now / 1000;
          const auto = idle > 2500 && s % 5 < 3;
          if (idle < 900 || auto) {
            const tx = auto ? 0.5 + Math.sin(s * 2.1) * 0.14 : pointer.x;
            const ty = auto ? 0.3 + Math.cos(s * 1.6) * 0.1 : pointer.y;
            const ease = 1 - Math.exp(-dt * 9);
            const fromX = blob.x;
            const fromY = blob.y;
            blob.x += (tx - blob.x) * ease;
            blob.y += (ty - blob.y) * ease;
            for (let i = 1; i <= 4; i += 1) {
              const k = i / 4;
              stamp((fromX + (blob.x - fromX) * k) * MASK_W, (fromY + (blob.y - fromY) * k) * MASK_H, 30);
            }
          }
          renderer.draw(s % 1000);
        };

        const sizes = new ResizeObserver(resize);
        const visible = new IntersectionObserver(([entry]) => {
          cancelAnimationFrame(frame);
          if (entry.isIntersecting) {
            last = performance.now();
            frame = requestAnimationFrame(render);
          }
        });

        resize();
        sizes.observe(canvas);
        visible.observe(canvas);
        window.addEventListener("pointermove", onMove, { passive: true });
        setMode("live");

        stop = () => {
          sizes.disconnect();
          visible.disconnect();
          window.removeEventListener("pointermove", onMove);
        };
      })
      .catch(() => {
        if (!cancelled) setMode("face");
      });

    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      stop();
    };
  }, [face, helmet]);

  return (
    <div className="pilot" role="img" aria-label={alt}>
      {mode !== "live" && <img src={mode === "face" ? face : helmet} alt="" />}
      <canvas ref={canvasRef} className={mode === "live" ? "is-live" : ""} aria-hidden="true" />
    </div>
  );
}
