(function () {
  const canvas = document.getElementById("eclipse");
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const coarse = window.matchMedia("(pointer: coarse)").matches;
  if (reduced) document.documentElement.classList.add("reduced");

  const gl = canvas.getContext("webgl", {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: "low-power",
  });

  if (!gl) {
    document.documentElement.classList.add("no-webgl");
    return;
  }

  const vert = `
    attribute vec2 a_pos;
    void main() {
      gl_Position = vec4(a_pos, 0.0, 1.0);
    }
  `;

  const frag = `
    precision highp float;
    uniform vec2 u_res;
    uniform float u_time;
    uniform vec2 u_pointer;
    uniform vec2 u_pull;
    uniform float u_scroll;
    uniform float u_intro;
    uniform float u_flare;
    uniform float u_quality;
    uniform float u_hold;
    uniform vec2 u_center;
    uniform float u_radius;

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      vec2 u = f * f * (3.0 - 2.0 * f);
      return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
    }

    float fbm(vec2 p) {
      float v = 0.0;
      float a = 0.5;
      for (int i = 0; i < 5; i++) {
        if (float(i) >= 2.0 + u_quality) break;
        v += a * noise(p);
        p = p * 2.03 + vec2(1.7, 9.2);
        a *= 0.5;
      }
      return v;
    }

    void main() {
      vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / min(u_res.x, u_res.y);
      vec2 p = uv - u_center;
      p -= u_pull * 0.11;
      p -= (u_pointer - u_center) * 0.02;

      float radius = u_radius * (1.0 + 0.01 * sin(u_time * 0.33));
      float dist = length(p);
      float angle = atan(p.y, p.x);

      float n = fbm(vec2(angle * 2.4, u_time * 0.045) + u_pull * 1.6);
      float n2 = noise(vec2(angle * 5.5 - u_time * 0.03, dist * 3.0));
      float uneven = (n - 0.5) * 0.028 + (n2 - 0.5) * 0.01;
      float d = dist - radius - uneven;
      float hot = exp(-pow(d / 0.0038, 2.0));
      float bloom = exp(-pow(d / 0.022, 2.0));
      float corona = (hot * 1.25 + bloom * 0.38) * (0.18 + 0.82 * n * n2);
      corona *= u_intro * (1.0 - u_scroll * 0.86);
      corona += u_flare * (hot + bloom * 0.5) * (0.45 + 0.55 * n2);

      vec2 smokeUv = p * 2.8 + vec2(u_time * 0.025, -u_time * 0.018);
      smokeUv += (u_pointer - u_center) * 0.35 + u_pull * 1.1;
      float smoke = fbm(smokeUv + vec2(n, n2));
      float smokeMask = smoothstep(radius + 0.28, radius + 0.01, dist) * smoothstep(radius - 0.05, radius + 0.03, dist);
      smoke = smoothstep(0.32, 0.68, smoke) * smokeMask * u_intro * (1.0 - u_scroll * 0.55);
      smoke *= 1.35;
      smoke += u_hold * smokeMask * 0.22;

      float disc = 1.0 - smoothstep(radius - 0.012, radius + 0.002, dist);
      vec3 voidCol = vec3(0.018, 0.014, 0.012);
      vec3 ember = vec3(0.78, 0.24, 0.12);
      vec3 ash = vec3(0.34, 0.29, 0.25);
      vec3 col = voidCol;
      col += ash * smoke * 0.7;
      col += ember * corona;
      col = mix(col, vec3(0.008, 0.006, 0.005), disc);

      float glow = exp(-max(dist - radius, 0.0) * 6.0) * 0.12 * u_intro * (1.0 - disc);
      col += ember * glow * (1.0 - u_scroll * 0.6);

      gl_FragColor = vec4(col, 1.0);
    }
  `;

  function compile(type, source) {
    const shader = gl.createShader(type);
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      throw new Error(gl.getShaderInfoLog(shader) || "shader");
    }
    return shader;
  }

  let program;
  try {
    program = gl.createProgram();
    gl.attachShader(program, compile(gl.VERTEX_SHADER, vert));
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, frag));
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      throw new Error(gl.getProgramInfoLog(program) || "link");
    }
  } catch (err) {
    document.documentElement.classList.add("no-webgl");
    return;
  }

  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(program, "a_pos");
  gl.useProgram(program);
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uniforms = {
    res: gl.getUniformLocation(program, "u_res"),
    time: gl.getUniformLocation(program, "u_time"),
    pointer: gl.getUniformLocation(program, "u_pointer"),
    pull: gl.getUniformLocation(program, "u_pull"),
    scroll: gl.getUniformLocation(program, "u_scroll"),
    intro: gl.getUniformLocation(program, "u_intro"),
    flare: gl.getUniformLocation(program, "u_flare"),
    quality: gl.getUniformLocation(program, "u_quality"),
    hold: gl.getUniformLocation(program, "u_hold"),
    center: gl.getUniformLocation(program, "u_center"),
    radius: gl.getUniformLocation(program, "u_radius"),
  };

  const state = {
    pointer: { x: 0, y: 0 },
    target: { x: 0, y: 0 },
    pull: { x: 0, y: 0 },
    pullTarget: { x: 0, y: 0 },
    dragging: false,
    hold: 0,
    holdTarget: 0,
    intro: reduced ? 1 : 0,
    flare: 0,
    quality: 0.4,
    scroll: 0,
    running: true,
    visible: true,
    last: performance.now(),
    frames: 0,
    slow: 0,
    nextFlare: 9000 + Math.random() * 8000,
  };

  function resize() {
    const maxEdge = state.quality < 0.5 ? 640 : 900;
    const scale = Math.min(1, maxEdge / Math.max(window.innerWidth, window.innerHeight));
    const width = Math.max(1, Math.floor(window.innerWidth * scale));
    const height = Math.max(1, Math.floor(window.innerHeight * scale));
    if (canvas.width !== width || canvas.height !== height) {
      canvas.width = width;
      canvas.height = height;
      gl.viewport(0, 0, width, height);
    }
  }

  function toNdc(clientX, clientY) {
    const min = Math.min(window.innerWidth, window.innerHeight);
    return {
      x: (clientX - window.innerWidth / 2) / min,
      y: (window.innerHeight / 2 - clientY) / min,
    };
  }

  function isUi(target) {
    return Boolean(target.closest("a, button, input, textarea, select, .project, .interest, .site-header, .site-footer"));
  }

  function draw(now) {
    resize();
    const t = reduced ? 0 : now * 0.001;
    gl.uniform2f(uniforms.res, canvas.width, canvas.height);
    gl.uniform1f(uniforms.time, t);
    gl.uniform2f(uniforms.pointer, state.pointer.x, state.pointer.y);
    gl.uniform2f(uniforms.pull, state.pull.x, state.pull.y);
    gl.uniform1f(uniforms.scroll, state.scroll);
    gl.uniform1f(uniforms.intro, state.intro);
    gl.uniform1f(uniforms.flare, state.flare);
    gl.uniform1f(uniforms.quality, state.quality);
    gl.uniform1f(uniforms.hold, state.hold);
    const wide = window.innerWidth >= 860;
    const cx = wide ? 0.28 + state.scroll * 0.18 : 0.0;
    const cy = wide ? 0.06 - state.scroll * 0.55 : 0.16 - state.scroll * 0.7;
    const radius = (wide ? 0.4 : 0.42) * (1.0 - state.scroll * 0.55);
    gl.uniform2f(uniforms.center, cx, cy);
    gl.uniform1f(uniforms.radius, radius);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  function frame(now) {
    if (!state.running) return;
    const dt = Math.min(40, now - state.last);
    state.last = now;

    if (!reduced) {
      state.intro = Math.min(1, state.intro + dt / 1600);
      state.pointer.x += (state.target.x - state.pointer.x) * 0.045;
      state.pointer.y += (state.target.y - state.pointer.y) * 0.045;
      state.pull.x += (state.pullTarget.x - state.pull.x) * 0.08;
      state.pull.y += (state.pullTarget.y - state.pull.y) * 0.08;
      if (!state.dragging) {
        state.pullTarget.x *= 0.92;
        state.pullTarget.y *= 0.92;
      }
      state.hold += (state.holdTarget - state.hold) * 0.06;
      state.flare *= 0.96;
      state.nextFlare -= dt;
      if (state.nextFlare <= 0) {
        state.flare = 0.85;
        state.nextFlare = 10000 + Math.random() * 9000;
      }
      if (coarse) {
        state.target.x = Math.sin(now * 0.00021) * 0.18;
        state.target.y = Math.cos(now * 0.00017) * 0.12;
      }
    }

    const projects = document.getElementById("projects");
    if (projects) {
      const top = projects.getBoundingClientRect().top;
      state.scroll = Math.min(1, Math.max(0, 1 - top / window.innerHeight));
    }

    if (state.visible && !document.hidden) draw(now);

    state.frames += 1;
    if (dt > 22) state.slow += 1;
    if (state.frames === 90) {
      if (state.slow > 12) state.quality = 0;
      else if (state.slow < 4) state.quality = 1;
      state.frames = 0;
      state.slow = 0;
    }

    if (!reduced) requestAnimationFrame(frame);
  }

  window.addEventListener("resize", () => {
    resize();
    if (reduced) draw(performance.now());
  });

  window.addEventListener(
    "pointermove",
    (event) => {
      if (coarse || reduced) return;
      state.target = toNdc(event.clientX, event.clientY);
      if (state.dragging) {
        const point = toNdc(event.clientX, event.clientY);
        state.pullTarget.x = point.x - state.dragOrigin.x;
        state.pullTarget.y = point.y - state.dragOrigin.y;
      }
    },
    { passive: true }
  );

  window.addEventListener("pointerdown", (event) => {
    if (reduced || isUi(event.target)) return;
    state.dragging = true;
    state.dragOrigin = toNdc(event.clientX, event.clientY);
    state.holdTarget = 1;
    document.body.style.userSelect = "none";
    canvas.setPointerCapture?.(event.pointerId);
  });

  window.addEventListener("pointerup", (event) => {
    if (!state.dragging) return;
    const point = toNdc(event.clientX, event.clientY);
    const moved = Math.hypot(point.x - state.dragOrigin.x, point.y - state.dragOrigin.y);
    state.dragging = false;
    state.holdTarget = 0;
    document.body.style.userSelect = "";
    if (moved < 0.03) state.flare = 1;
  });

  canvas.addEventListener("keydown", (event) => {
    if (reduced) return;
    const step = 0.08;
    if (event.key === "ArrowLeft") state.pullTarget.x -= step;
    else if (event.key === "ArrowRight") state.pullTarget.x += step;
    else if (event.key === "ArrowUp") state.pullTarget.y += step;
    else if (event.key === "ArrowDown") state.pullTarget.y -= step;
    else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      state.flare = 1;
    } else return;
    event.preventDefault();
    if (reduced) draw(performance.now());
  });

  document.addEventListener("visibilitychange", () => {
    state.visible = !document.hidden;
    if (state.visible && !reduced) {
      state.last = performance.now();
    }
  });

  window.jarenEclipse = {
    sampleFps(ms) {
      return new Promise((resolve) => {
        let frames = 0;
        const start = performance.now();
        function tick(now) {
          frames += 1;
          if (now - start >= ms) resolve((frames * 1000) / (now - start));
          else requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
      });
    },
  };

  resize();
  if (reduced) draw(performance.now());
  else requestAnimationFrame(frame);
})();
