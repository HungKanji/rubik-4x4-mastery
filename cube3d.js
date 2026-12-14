// Engine đồ họa 3D Rubik 4x4 thuần Canvas 2D HiDPI (60fps, không phụ thuộc thư viện ngoài)
window.Cube4x4Engine = (function () {
  const COLORS = {
    Y: '#FACC15', // Vàng (U)
    W: '#F8FAFC', // Trắng (D)
    R: '#DC2626', // Đỏ (F)
    O: '#FB923C', // Cam (B)
    G: '#22C55E', // Xanh lá (R)
    B: '#2563EB', // Xanh dương (L)
    X: '#64748B', // Xám (Mảnh rác / Chưa quan tâm)
    SLOT: '#A855F7', // Tím sáng (Khe trống Yau / Vùng kho)
    DANGER: '#EF4444', // Đỏ cảnh báo (Bàn thớt tầng giữa)
    SAFE: '#10B981' // Xanh ngọc (Nhà kho an toàn)
  };

  const COORDS = [-1.5, -0.5, 0.5, 1.5];

  const MOVE_DEFS = {
    'R':  { axis: 0, cond: p => p[0] > 1.0, deg: -90 },
    'Rw': { axis: 0, cond: p => p[0] > 0.0, deg: -90 },
    '2R': { axis: 0, cond: p => p[0] > 0.0 && p[0] < 1.0, deg: -90 },
    'L':  { axis: 0, cond: p => p[0] < -1.0, deg: 90 },
    'Lw': { axis: 0, cond: p => p[0] < 0.0, deg: 90 },
    '2L': { axis: 0, cond: p => p[0] < 0.0 && p[0] > -1.0, deg: 90 },
    'M':  { axis: 0, cond: p => p[0] > -1.0 && p[0] < 1.0, deg: 90 },
    'U':  { axis: 1, cond: p => p[1] > 1.0, deg: -90 },
    'Uw': { axis: 1, cond: p => p[1] > 0.0, deg: -90 },
    '2U': { axis: 1, cond: p => p[1] > 0.0 && p[1] < 1.0, deg: -90 },
    'D':  { axis: 1, cond: p => p[1] < -1.0, deg: 90 },
    'Dw': { axis: 1, cond: p => p[1] < 0.0, deg: 90 },
    'F':  { axis: 2, cond: p => p[2] > 1.0, deg: -90 },
    'Fw': { axis: 2, cond: p => p[2] > 0.0, deg: -90 },
    'B':  { axis: 2, cond: p => p[2] < -1.0, deg: 90 },
    'Bw': { axis: 2, cond: p => p[2] < 0.0, deg: 90 },
    'x':  { axis: 0, cond: () => true, deg: -90 },
    'y':  { axis: 1, cond: () => true, deg: -90 },
    'z':  { axis: 2, cond: () => true, deg: -90 }
  };

  const BASE_FACES = [
    { n: [1,0,0],  u: [0,1,0], v: [0,0,1], col: 'G', cond: p => p[0] === 1.5 },
    { n: [-1,0,0], u: [0,1,0], v: [0,0,1], col: 'B', cond: p => p[0] === -1.5 },
    { n: [0,1,0],  u: [1,0,0], v: [0,0,1], col: 'Y', cond: p => p[1] === 1.5 },
    { n: [0,-1,0], u: [1,0,0], v: [0,0,1], col: 'W', cond: p => p[1] === -1.5 },
    { n: [0,0,1],  u: [1,0,0], v: [0,1,0], col: 'R', cond: p => p[2] === 1.5 },
    { n: [0,0,-1], u: [1,0,0], v: [0,1,0], col: 'O', cond: p => p[2] === -1.5 }
  ];

  function rotVec(p, axis, rad) {
    const c = Math.cos(rad), s = Math.sin(rad);
    const [x, y, z] = p;
    if (axis === 0) return [x, y * c - z * s, y * s + z * c];
    if (axis === 1) return [x * c + z * s, y, -x * s + z * c];
    return [x * c - y * s, x * s + y * c, z];
  }

  function parseMove(tok) {
    let mult = 1, base = tok;
    if (tok.endsWith("'")) { mult = -1; base = tok.slice(0, -1); }
    else if (tok.endsWith('2')) { mult = 2; base = tok.slice(0, -1); }
    const d = MOVE_DEFS[base];
    if (!d) throw new Error('Unknown move: ' + tok);
    return { axis: d.axis, cond: d.cond, rad: (d.deg * mult * Math.PI) / 180 };
  }

  function invertTok(tok) {
    if (tok.endsWith("'")) return tok.slice(0, -1);
    if (tok.endsWith('2')) return tok;
    return tok + "'";
  }

  class CubeViewer {
    constructor(canvas) {
      this.canvas = canvas;
      this.ctx = canvas.getContext('2d');
      this.cubies = [];
      this.yaw = -0.56;
      this.pitch = 0.48;
      this.anim = null;
      this.highlightCond = null;
      this._bindDrag();
    }

    _bindDrag() {
      let dragging = false, lx = 0, ly = 0;
      this.canvas.addEventListener('pointerdown', e => {
        dragging = true; lx = e.clientX; ly = e.clientY;
        this.canvas.setPointerCapture(e.pointerId);
      });
      this.canvas.addEventListener('pointermove', e => {
        if (!dragging) return;
        this.yaw += (e.clientX - lx) * 0.012;
        this.pitch = Math.max(-1.25, Math.min(1.25, this.pitch + (e.clientY - ly) * 0.012));
        lx = e.clientX; ly = e.clientY;
        this.draw();
      });
      this.canvas.addEventListener('pointerup', () => { dragging = false; });
    }

    setCamera(yaw, pitch) {
      this.yaw = yaw;
      this.pitch = pitch;
      this.draw();
    }

    applyInstant(tok) {
      const m = parseMove(tok);
      for (const cb of this.cubies) {
        if (m.cond(cb.pos)) {
          cb.pos = rotVec(cb.pos, m.axis, m.rad).map(v => Math.round(v * 2) / 2);
          for (const f of cb.faces) {
            f.n = rotVec(f.n, m.axis, m.rad).map(v => Math.round(v));
            f.u = rotVec(f.u, m.axis, m.rad).map(v => Math.round(v));
            f.v = rotVec(f.v, m.axis, m.rad).map(v => Math.round(v));
          }
        }
      }
    }

    loadScenario(cfg, targetStep) {
      this.anim = null;
      this.highlightCond = null;
      this.cubies = [];

      for (const x of COORDS) {
        for (const y of COORDS) {
          for (const z of COORDS) {
            if (Math.max(Math.abs(x), Math.abs(y), Math.abs(z)) === 1.5) {
              const orig = [x, y, z];
              const faces = BASE_FACES.map(f => ({
                n: [...f.n], u: [...f.u], v: [...f.v],
                rawCol: f.cond(orig) ? COLORS[f.col] : null,
                color: null
              }));
              this.cubies.push({ orig, pos: [...orig], faces });
            }
          }
        }
      }

      // Tiền xử lý xoay hệ trục (ví dụ xoay z cho Yau Method cầm Trắng bên trái)
      if (cfg.preMoves) {
        for (const pm of cfg.preMoves) this.applyInstant(pm);
      }

      // Gán màu theo colorFn(pos, orig)
      for (const cb of this.cubies) {
        const mode = cfg.colorFn ? cfg.colorFn(cb.pos, cb.orig) : 'real';
        for (const f of cb.faces) {
          if (!f.rawCol) { f.color = null; continue; }
          if (mode === 'real') f.color = f.rawCol;
          else if (mode === 'gray') f.color = COLORS.X;
          else if (COLORS[mode]) f.color = COLORS[mode];
          else f.color = mode;
        }
      }

      // Thiết lập trạng thái đầu bài: dùng setupMoves riêng hoặc tự động nghịch đảo alg
      const setup = cfg.setupMoves || [...(cfg.alg || [])].reverse().map(invertTok);
      for (const tok of setup) this.applyInstant(tok);

      // Chạy tới bước targetStep
      const alg = cfg.alg || [];
      for (let i = 0; i < targetStep; i++) this.applyInstant(alg[i]);
      this.draw();
    }

    animateMove(tok, baseDur, onDone) {
      if (this.anim) this.finishAnim();
      const m = parseMove(tok);
      this.highlightCond = m.cond;
      const dur = Math.abs(m.rad) > 2 ? baseDur * 1.25 : baseDur;
      this.anim = { ...m, start: performance.now(), dur, onDone };
      requestAnimationFrame(() => this._loop());
    }

    finishAnim() {
      if (!this.anim) return;
      const done = this.anim.onDone;
      for (const cb of this.cubies) {
        if (this.anim.cond(cb.pos)) {
          cb.pos = rotVec(cb.pos, this.anim.axis, this.anim.rad).map(v => Math.round(v * 2) / 2);
          for (const f of cb.faces) {
            f.n = rotVec(f.n, this.anim.axis, this.anim.rad).map(v => Math.round(v));
            f.u = rotVec(f.u, this.anim.axis, this.anim.rad).map(v => Math.round(v));
            f.v = rotVec(f.v, this.anim.axis, this.anim.rad).map(v => Math.round(v));
          }
        }
      }
      this.anim = null;
      this.draw();
      if (done) done();
    }

    _loop() {
      if (!this.anim) return;
      if (performance.now() - this.anim.start >= this.anim.dur) {
        this.finishAnim();
        return;
      }
      this.draw();
      requestAnimationFrame(() => this._loop());
    }

    draw() {
      const dpr = window.devicePixelRatio || 1;
      const W = 265, H = 265;
      if (this.canvas.width !== W * dpr) {
        this.canvas.width = W * dpr;
        this.canvas.height = H * dpr;
      }
      const ctx = this.ctx;
      ctx.save();
      ctx.scale(dpr, dpr);
      ctx.clearRect(0, 0, W, H);

      let prog = 0;
      if (this.anim) {
        const t = Math.min(1, (performance.now() - this.anim.start) / this.anim.dur);
        prog = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      }

      const camDist = 13.5, fov = 510;
      const cx = W / 2, cy = H / 2 + 2;
      const quads = [];
      const camXform = pt => rotVec(rotVec(pt, 1, this.yaw), 0, this.pitch);
      const proj = pt => {
        const s = fov / (camDist - pt[2]);
        return [cx + pt[0] * s, cy - pt[1] * s];
      };

      for (const cb of this.cubies) {
        const isRot = this.anim && this.anim.cond(cb.pos);
        const isHi = (isRot || (this.highlightCond && this.highlightCond(cb.pos)));
        const ang = isRot ? this.anim.rad * prog : 0;
        const pWorld = isRot ? rotVec(cb.pos, this.anim.axis, ang) : cb.pos;

        for (const f of cb.faces) {
          const nw = isRot ? rotVec(f.n, this.anim.axis, ang) : f.n;
          const fcw = [pWorld[0] + 0.48 * nw[0], pWorld[1] + 0.48 * nw[1], pWorld[2] + 0.48 * nw[2]];
          const fcc = camXform(fcw);
          const nc = camXform(nw);

          if (nc[0] * (-fcc[0]) + nc[1] * (-fcc[1]) + nc[2] * (camDist - fcc[2]) <= 0) continue;

          const uw = isRot ? rotVec(f.u, this.anim.axis, ang) : f.u;
          const vw = isRot ? rotVec(f.v, this.anim.axis, ang) : f.v;

          const makeQuad = r => [
            [-r, -r], [r, -r], [r, r], [-r, r]
          ].map(([a, b]) => proj(camXform([
            fcw[0] + a * uw[0] + b * vw[0],
            fcw[1] + a * uw[1] + b * vw[1],
            fcw[2] + a * uw[2] + b * vw[2]
          ])));

          const distSq = fcc[0] * fcc[0] + fcc[1] * fcc[1] + Math.pow(camDist - fcc[2], 2);
          quads.push({
            distSq,
            plastic: makeQuad(0.48),
            sticker: f.color ? makeQuad(0.41) : null,
            color: f.color,
            hi: isRot && f.color
          });
        }
      }

      quads.sort((a, b) => b.distSq - a.distSq);

      for (const q of quads) {
        ctx.beginPath();
        q.plastic.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
        ctx.closePath();
        ctx.fillStyle = q.hi ? '#363e4f' : '#181a20';
        ctx.fill();
        ctx.strokeStyle = '#0f1115';
        ctx.lineWidth = 0.65;
        ctx.stroke();

        if (q.sticker) {
          ctx.beginPath();
          q.sticker.forEach(([x, y], i) => i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y));
          ctx.closePath();
          ctx.fillStyle = q.color;
          ctx.fill();
          if (q.hi) {
            ctx.strokeStyle = '#ffffff';
            ctx.lineWidth = 1.6;
            ctx.stroke();
          }
        }
      }
      ctx.restore();
    }
  }

  return { CubeViewer, COLORS };
})();
