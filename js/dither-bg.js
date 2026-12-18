function parseColor(input) {
  if (Array.isArray(input) && input.length >= 3) {
    return input.slice(0, 3).map((ch) => (ch > 1 ? Math.min(ch, 255) / 255 : Math.max(ch, 0)));
  }

  if (typeof input === 'string') {
    const hex = input.trim().replace(/^#/, '');
    if (/^[0-9a-fA-F]{3}$/.test(hex)) {
      return hex.split('').map((ch) => parseInt(ch + ch, 16) / 255);
    }
    if (/^[0-9a-fA-F]{6}$/.test(hex)) {
      return [
        parseInt(hex.slice(0, 2), 16) / 255,
        parseInt(hex.slice(2, 4), 16) / 255,
        parseInt(hex.slice(4, 6), 16) / 255
      ];
    }
  }

  return null;
}

export function initDitherBackground(canvas, options = {}) {
  if (!canvas) return null;

  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'low-power'
  });

  if (!gl) return null;

  const palette = getComputedStyle(document.documentElement);
  const colorBg = parseColor(options.colorBg) ?? parseColor(palette.getPropertyValue('--bg'));
  const colorWaveStart = parseColor(options.colorWaveStart) ?? parseColor(palette.getPropertyValue('--wave-start'));
  const colorWaveEnd = parseColor(options.colorWaveEnd) ?? parseColor(palette.getPropertyValue('--wave-end'));
  if (!colorBg || !colorWaveStart || !colorWaveEnd) return null;

  const config = {
    scale: options.scale ?? 0.25,
    fps: options.fps ?? 24,
    speed: options.speed ?? 0.35,
    colorBg,
    colorWaveStart,
    colorWaveEnd,
    gradientAngle: options.gradientAngle ?? 0,
    waveStrength: options.waveStrength ?? 0.65
  };

  const vertexSrc = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const fragmentSrc = `
    precision mediump float;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec3 u_bg;
    uniform vec3 u_waveStart;
    uniform vec3 u_waveEnd;
    uniform float u_angle;
    uniform float u_strength;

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
        p = p * 2.02 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }

    float bayer4x4(vec2 pos) {
      vec2 p = mod(floor(pos), 4.0);
      float x = p.x;
      float y = p.y;
      float index = 0.0;
      if (y < 0.5) {
        index = (x < 0.5) ? 0.0 : (x < 1.5) ? 8.0 : (x < 2.5) ? 2.0 : 10.0;
      } else if (y < 1.5) {
        index = (x < 0.5) ? 12.0 : (x < 1.5) ? 4.0 : (x < 2.5) ? 14.0 : 6.0;
      } else if (y < 2.5) {
        index = (x < 0.5) ? 3.0 : (x < 1.5) ? 11.0 : (x < 2.5) ? 1.0 : 9.0;
      } else {
        index = (x < 0.5) ? 15.0 : (x < 1.5) ? 7.0 : (x < 2.5) ? 13.0 : 5.0;
      }
      return (index + 0.5) / 16.0;
    }

    void main() {
      vec2 uv = gl_FragCoord.xy / u_res;
      float aspect = u_res.x / max(u_res.y, 1.0);
      vec2 p = vec2(uv.x * aspect, uv.y) * 2.6;

      float t = u_time;
      float n1 = fbm(p + vec2(t * 0.4, -t * 0.25));
      float n2 = fbm(p * 1.4 - vec2(t * 0.3, t * 0.2) + n1 * 1.2);

      float intensity = smoothstep(0.25, 0.78, n2);
      float threshold = bayer4x4(gl_FragCoord.xy);
      float dithered = step(threshold, intensity);

      vec2 centered = uv - 0.5;
      vec2 dir = vec2(cos(u_angle), sin(u_angle));
      float gradFactor = clamp(dot(centered, dir) + 0.5, 0.0, 1.0);
      vec3 waveColor = mix(u_waveStart, u_waveEnd, gradFactor);

      vec3 col = mix(u_bg, waveColor, dithered * u_strength);
      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compileShader(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    return shader;
  }

  const vs = compileShader(gl.VERTEX_SHADER, vertexSrc);
  const fs = compileShader(gl.FRAGMENT_SHADER, fragmentSrc);
  if (!vs || !fs) return null;

  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  gl.useProgram(program);

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, 'a_pos');
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(program, 'u_res');
  const uTime = gl.getUniformLocation(program, 'u_time');
  const uBg = gl.getUniformLocation(program, 'u_bg');
  const uWaveStart = gl.getUniformLocation(program, 'u_waveStart');
  const uWaveEnd = gl.getUniformLocation(program, 'u_waveEnd');
  const uAngle = gl.getUniformLocation(program, 'u_angle');
  const uStrength = gl.getUniformLocation(program, 'u_strength');

  gl.uniform3fv(uBg, config.colorBg);
  gl.uniform3fv(uWaveStart, config.colorWaveStart);
  gl.uniform3fv(uWaveEnd, config.colorWaveEnd);
  gl.uniform1f(uAngle, (config.gradientAngle * Math.PI) / 180);
  gl.uniform1f(uStrength, config.waveStrength);

  function resize() {
    const w = Math.max(1, Math.floor(window.innerWidth * config.scale));
    const h = Math.max(1, Math.floor(window.innerHeight * config.scale));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      gl.viewport(0, 0, w, h);
      gl.uniform2f(uRes, w, h);
    }
  }

  resize();
  window.addEventListener('resize', resize);

  let rafId = null;
  let lastFrameTime = 0;
  let elapsed = 0;
  const frameInterval = 1000 / config.fps;

  function render(now) {
    rafId = requestAnimationFrame(render);
    if (document.hidden) {
      lastFrameTime = now;
      return;
    }

    const delta = now - lastFrameTime;
    if (delta < frameInterval) return;

    lastFrameTime = now - (delta % frameInterval);
    elapsed += (delta / 1000) * config.speed;

    gl.uniform1f(uTime, elapsed);
    gl.drawArrays(gl.TRIANGLES, 0, 6);
  }

  rafId = requestAnimationFrame(render);

  return {
    destroy() {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    }
  };
}