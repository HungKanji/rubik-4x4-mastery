// Điều khiển giao diện, phát từng bước, phím tắt bàn phím, lưu tiến độ & tính toán Splits
(function () {
  const STORAGE_DONE = 'rubik4x4_done_lessons_v1';
  const STORAGE_CHECKS = 'rubik4x4_roadmap_checks_v1';
  const STORAGE_THEME = 'rubik4x4_theme_v1';

  let doneLessons = new Set(JSON.parse(localStorage.getItem(STORAGE_DONE) || '[]'));
  let roadmapChecks = JSON.parse(localStorage.getItem(STORAGE_CHECKS) || '{}');

  // Theme init
  if (localStorage.getItem(STORAGE_THEME) === 'light') {
    document.documentElement.classList.add('light');
  }

  const allLessons = [];
  window.CURRICULUM.forEach(ch => {
    ch.lessons.forEach(ls => {
      ls.chapterTitle = ch.chapterTitle;
      allLessons.push(ls);
    });
  });

  const viewer = new window.Cube4x4Engine.CubeViewer(document.getElementById('cubeCanvas'));

  let currentLesson = allLessons[0];
  let variantIdx = 0;
  let stepIdx = 0;
  let playing = false;
  let searchQuery = '';

  function getActiveConfig() {
    if (currentLesson.variants && currentLesson.variants.length > 0) {
      const v = currentLesson.variants[variantIdx] || currentLesson.variants[0];
      return {
        ...currentLesson,
        ...v,
        alg: v.groups.flatMap(g => g.moves)
      };
    }
    return {
      ...currentLesson,
      alg: (currentLesson.groups || []).flatMap(g => g.moves)
    };
  }

  function saveDone() {
    localStorage.setItem(STORAGE_DONE, JSON.stringify([...doneLessons]));
    updateTopProgress();
    renderSidebar();
    updateMarkDoneBtn();
  }

  function updateTopProgress() {
    const pct = Math.round((doneLessons.size / allLessons.length) * 100);
    document.getElementById('prog-text').textContent = `${doneLessons.size}/${allLessons.length} bài (${pct}%)`;
    document.getElementById('prog-fill').style.width = pct + '%';
  }

  function renderSidebar() {
    const sb = document.getElementById('sidebar-nav');
    sb.innerHTML = '';
    const q = searchQuery.trim().toLowerCase();

    window.CURRICULUM.forEach(ch => {
      const matched = ch.lessons.filter(ls =>
        !q ||
        ls.title.toLowerCase().includes(q) ||
        ls.tag.toLowerCase().includes(q) ||
        ls.hold.toLowerCase().includes(q)
      );
      if (matched.length === 0) return;

      const grp = document.createElement('div');
      grp.className = 'chapter-group';
      const hd = document.createElement('div');
      hd.className = 'chapter-header';
      hd.textContent = ch.chapterTitle;
      grp.appendChild(hd);

      matched.forEach(ls => {
        const btn = document.createElement('button');
        const isAct = ls.id === currentLesson.id;
        const isDone = doneLessons.has(ls.id);
        btn.className = 'lesson-item' + (isAct ? ' active' : '');
        btn.innerHTML = `
          <span style="line-height:1.35">${ls.title}</span>
          <span class="lesson-done-dot ${isDone ? 'done' : ''}">${isDone ? '✓' : ''}</span>
        `;
        btn.addEventListener('click', () => selectLesson(ls));
        grp.appendChild(btn);
      });

      sb.appendChild(grp);
    });
  }

  function updateMarkDoneBtn() {
    const btn = document.getElementById('btn-mark-done');
    const isDone = doneLessons.has(currentLesson.id);
    btn.className = 'btn ' + (isDone ? 'btn-success' : '');
    btn.textContent = isDone ? '✓ Đã nắm vững bài này' : '○ Đánh dấu đã học xong';
  }

  function getStepNote(cfg, idx) {
    if (cfg.stepNotes && cfg.stepNotes[idx]) return cfg.stepNotes[idx];
    if (idx === 0) return cfg.startNote || '';
    if (idx >= cfg.alg.length) return cfg.endNote || '✅ Hoàn thành!';

    let cnt = 0;
    for (const g of cfg.groups) {
      if (idx <= cnt + g.moves.length) {
        const tok = cfg.alg[idx - 1];
        let tip = '';
        if (tok.startsWith('2R')) tip = ' (Chỉ xoay 1 lớp kẹp bên trong phía phải — mẹo: xoay Rw2 rồi trả R2\')';
        else if (tok.startsWith('M')) tip = ' (Đẩy cả 2 lớp ở giữa cùng lúc)';
        else if (tok.includes('w')) tip = ' (Xoay ôm cả 2 lớp cùng lúc)';
        else if (tok.startsWith('x')) tip = ' (Lật cả khối Rubik theo chiều R)';
        return `<b>${g.label}:</b> Vừa thực hiện bước <code style="font-weight:700;padding:1px 6px;border-radius:4px;background:var(--card)">${tok}</code>${tip}`;
      }
      cnt += g.moves.length;
    }
    return '';
  }

  function renderVariants() {
    const wrap = document.getElementById('variant-tabs');
    wrap.innerHTML = '';
    if (!currentLesson.variants || currentLesson.variants.length === 0) {
      wrap.style.display = 'none';
      return;
    }
    wrap.style.display = 'flex';
    currentLesson.variants.forEach((v, idx) => {
      const b = document.createElement('button');
      b.className = 'variant-tab' + (v.danger ? ' danger' : '') + (idx === variantIdx ? ' active' : '');
      b.textContent = v.label;
      b.addEventListener('click', () => {
        playing = false;
        variantIdx = idx;
        stepIdx = 0;
        const cfg = getActiveConfig();
        viewer.loadScenario(cfg, 0);
        renderVariants();
        updateLessonBody();
      });
      wrap.appendChild(b);
    });
  }

  function updateLessonBody() {
    const cfg = getActiveConfig();
    document.getElementById('ls-chapter').textContent = `${currentLesson.chapterTitle} • ${currentLesson.tag}`;
    document.getElementById('ls-title').textContent = currentLesson.title;
    document.getElementById('ls-hold').innerHTML = cfg.hold;
    document.getElementById('ls-step-count').textContent = `Bước ${stepIdx} / ${cfg.alg.length}`;
    document.getElementById('ls-note').innerHTML = getStepNote(cfg, stepIdx);
    updateMarkDoneBtn();

    // Render algorithm groups
    const algWrap = document.getElementById('ls-alg-groups');
    algWrap.innerHTML = '';
    let gIdx = 0;
    (cfg.groups || []).forEach(g => {
      const row = document.createElement('div');
      row.className = 'alg-group-row';
      const lb = document.createElement('span');
      lb.className = 'alg-group-label';
      lb.textContent = g.label + ':';
      row.appendChild(lb);

      g.moves.forEach(tok => {
        const myIdx = gIdx++;
        const b = document.createElement('button');
        b.className = 'tok-btn' + (myIdx === stepIdx - 1 ? ' cur' : (myIdx < stepIdx - 1 ? ' done' : ''));
        b.textContent = tok;
        b.addEventListener('click', () => {
          playing = false;
          stepIdx = myIdx + 1;
          viewer.loadScenario(cfg, stepIdx);
          updateLessonBody();
        });
        row.appendChild(b);
      });
      algWrap.appendChild(row);
    });

    document.getElementById('btn-play').textContent = playing
      ? '⏸ Tạm dừng'
      : (stepIdx >= cfg.alg.length ? '↻ Chạy lại' : '▶ Tự chạy');

    // Prev / Next lesson buttons
    const curPos = allLessons.findIndex(l => l.id === currentLesson.id);
    document.getElementById('btn-prev-lesson').disabled = curPos <= 0;
    document.getElementById('btn-next-lesson').disabled = curPos >= allLessons.length - 1;
  }

  function renderExtraPanel() {
    const extra = document.getElementById('extra-panel');
    extra.innerHTML = '';
    const type = currentLesson.extraType;
    if (!type) {
      extra.style.display = 'none';
      return;
    }
    extra.style.display = 'block';

    if (type === 'color_net') {
      const C = window.Cube4x4Engine.COLORS;
      const makeFace = (col, label) => {
        let cells = '';
        for (let i = 0; i < 16; i++) {
          const isCtr = [5, 6, 9, 10].includes(i);
          cells += `<div class="net-cell" style="background:${col};opacity:${isCtr ? 1 : 0.8}">${''}</div>`;
        }
        return `<div style="display:flex;flex-direction:column;align-items:center;gap:3px">
          <div class="net-face">${cells}</div>
          <span style="font-size:11px;color:var(--muted);font-family:monospace">${label}</span>
        </div>`;
      };
      extra.innerHTML = `
        <div class="info-label">Sơ đồ trải phẳng 6 mặt chuẩn quốc tế (BOY)</div>
        <div class="net-grid">
          <div></div>${makeFace(C.Y, 'U - Vàng')}<div></div><div></div>
          ${makeFace(C.B, 'L - Dương')}${makeFace(C.R, 'F - Đỏ')}${makeFace(C.G, 'R - Lá')}${makeFace(C.O, 'B - Cam')}
          <div></div>${makeFace(C.W, 'D - Trắng')}<div></div><div></div>
        </div>
      `;
    } else if (type === 'sandbox_pad') {
      const moves = ['R', "R'", 'U', "U'", 'F', "F'", 'Rw', "Rw'", 'Uw', "Uw'", 'Lw', '2R', '2R2', 'M2', 'x', 'x2', 'y', 'z'];
      extra.innerHTML = `
        <div class="info-label">
          <span>Bàn phím xoay tự do 3D Sandbox (Bấm nút bất kỳ để thử)</span>
          <button id="sandbox-reset" class="btn btn-sm">↺ Đặt lại khối chuẩn</button>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:8px" id="sandbox-btns"></div>
      `;
      const box = document.getElementById('sandbox-btns');
      moves.forEach(mv => {
        const b = document.createElement('button');
        b.className = 'tok-btn';
        b.textContent = mv;
        b.addEventListener('click', () => {
          playing = false;
          viewer.animateMove(mv, 340);
        });
        box.appendChild(b);
      });
      document.getElementById('sandbox-reset').addEventListener('click', () => {
        viewer.loadScenario(getActiveConfig(), 0);
      });
    } else if (type === 'roadmap_splits') {
      const stages = [
        {
          title: '🟢 Chặng 1 (Ngày 1–3): Cơ bản không mất cạnh',
          items: [
            ['c1_1', 'Thuộc hệ màu chuẩn BOY không cần soi góc'],
            ['c1_2', 'Ghép 12 cạnh bằng quy tắc 2 Nhà kho + Lấy rác thế mạng (0 lần vỡ cạnh cũ)'],
            ['c1_3', 'Giải hoàn chỉnh cục 4x4 dưới 3 phút']
          ]
        },
        {
          title: '🟡 Chặng 2 (Ngày 4–7): Thuộc lòng 2 Parity (Sub-2:00)',
          items: [
            ['c2_1', 'Thuộc tay PLL Parity (2R2 U2 2R2 Uw2 2R2 Uw2) không nhìn công thức'],
            ['c2_2', 'Thuộc tay Lucas OLL Parity bằng câu thần chú Lên - Lật - Lên Lên...'],
            ['c2_3', 'Xử lý mọi biến thể cạnh sát nhau / 2 góc sát nhau dưới 6 giây']
          ]
        },
        {
          title: '🟠 Chặng 3 (Tuần 2–3): Yau Method & 3-2-3 (Sub-1:15)',
          items: [
            ['c3_1', 'Cầm Trắng bên trái, ghép 3 cạnh Cross chừa khe trống giải 4 tâm giữa'],
            ['c3_2', 'Ghép 8 cạnh còn lại bằng dây chuyền 3-2-3 xoay đều không ngắt quãng'],
            ['c3_3', 'Đạt Average of 5 dưới 1 phút 15 giây']
          ]
        },
        {
          title: '🔴 Chặng 4 (Tuần 4+): Tối ưu Speedcubing (Sub-45s)',
          items: [
            ['c4_1', 'Nhìn trước trọn vẹn Tâm 1 (Trắng) trong 15s Inspection'],
            ['c4_2', 'Dùng Half-centers khi giải 4 tâm giữa & nhét F\' U F tránh Lật cạnh'],
            ['c4_3', 'Chinh phục mốc Sub-60s → Sub-45s!']
          ]
        }
      ];

      let cardsHtml = stages.map(st => {
        const rows = st.items.map(([id, text]) => `
          <label class="check-row">
            <input type="checkbox" data-chk="${id}" ${roadmapChecks[id] ? 'checked' : ''} style="margin-top:3px" />
            <span>${text}</span>
          </label>
        `).join('');
        return `<div class="roadmap-card"><div style="font-weight:700;font-size:13px">${st.title}</div>${rows}</div>`;
      }).join('');

      extra.innerHTML = `
        <div class="info-label">1. Bảng đánh dấu tiến độ 4 Chặng (Lưu tự động)</div>
        <div class="roadmap-grid">${cardsHtml}</div>

        <div style="margin-top:20px;padding-top:16px;border-top:1px solid var(--border)">
          <div class="info-label">
            <span>2. Máy tính chia thời gian chuẩn Yau Method (Target Splits)</span>
            <span id="target-readout" style="color:var(--primary);font-family:monospace;font-size:13px">Mục tiêu: 60 giây (1:00)</span>
          </div>
          <input id="target-slider" type="range" min="30" max="180" step="5" value="60" style="width:100%;margin-top:6px" />
          <div class="splits-bar">
            <div class="split-tile">
              <div style="font-size:11px;color:var(--muted)">2 Tâm + 3 Cross (22%)</div>
              <div id="sp-1" class="split-val">13.2s</div>
            </div>
            <div class="split-tile">
              <div style="font-size:11px;color:var(--muted)">4 Tâm + Cross cuối (25%)</div>
              <div id="sp-2" class="split-val">15.0s</div>
            </div>
            <div class="split-tile">
              <div style="font-size:11px;color:var(--muted)">Ghép cạnh 3-2-3 (23%)</div>
              <div id="sp-3" class="split-val">13.8s</div>
            </div>
            <div class="split-tile">
              <div style="font-size:11px;color:var(--muted)">Giai đoạn 3x3 + Parity (30%)</div>
              <div id="sp-4" class="split-val">18.0s</div>
            </div>
          </div>
        </div>
      `;

      extra.querySelectorAll('input[data-chk]').forEach(inp => {
        inp.addEventListener('change', () => {
          roadmapChecks[inp.dataset.chk] = inp.checked;
          localStorage.setItem(STORAGE_CHECKS, JSON.stringify(roadmapChecks));
        });
      });

      const slider = document.getElementById('target-slider');
      const updateSplits = () => {
        const total = parseInt(slider.value, 10);
        const mins = Math.floor(total / 60);
        const secs = String(total % 60).padStart(2, '0');
        document.getElementById('target-readout').textContent = `Mục tiêu: ${total} giây (${mins}:${secs})`;
        document.getElementById('sp-1').textContent = (total * 0.22).toFixed(1) + 's';
        document.getElementById('sp-2').textContent = (total * 0.25).toFixed(1) + 's';
        document.getElementById('sp-3').textContent = (total * 0.23).toFixed(1) + 's';
        document.getElementById('sp-4').textContent = (total * 0.30).toFixed(1) + 's';
      };
      slider.addEventListener('input', updateSplits);
    }
  }

  function selectLesson(ls) {
    playing = false;
    currentLesson = ls;
    variantIdx = 0;
    stepIdx = 0;
    const cfg = getActiveConfig();
    viewer.setCamera(cfg.yaw ?? -0.56, cfg.pitch ?? 0.48);
    viewer.loadScenario(cfg, 0);
    renderSidebar();
    renderVariants();
    updateLessonBody();
    renderExtraPanel();
  }

  function stepForward(onDone) {
    const cfg = getActiveConfig();
    if (viewer.anim || stepIdx >= cfg.alg.length) {
      playing = false;
      updateLessonBody();
      return;
    }
    const tok = cfg.alg[stepIdx];
    const dur = parseInt(document.getElementById('speed-select').value, 10);
    stepIdx++;
    updateLessonBody();
    viewer.animateMove(tok, dur, onDone);
  }

  function togglePlay() {
    const cfg = getActiveConfig();
    if (playing) {
      playing = false;
      updateLessonBody();
      return;
    }
    if (stepIdx >= cfg.alg.length) {
      stepIdx = 0;
      viewer.loadScenario(cfg, 0);
    }
    playing = true;
    updateLessonBody();
    const adv = () => {
      if (!playing) return;
      const curCfg = getActiveConfig();
      if (stepIdx >= curCfg.alg.length) {
        playing = false;
        updateLessonBody();
        return;
      }
      const delay = Math.round(parseInt(document.getElementById('speed-select').value, 10) * 0.28);
      setTimeout(() => { if (playing) stepForward(adv); }, delay);
    };
    stepForward(adv);
  }

  // Bind UI buttons
  document.getElementById('btn-start').addEventListener('click', () => {
    playing = false; stepIdx = 0;
    viewer.loadScenario(getActiveConfig(), 0);
    updateLessonBody();
  });
  document.getElementById('btn-prev').addEventListener('click', () => {
    playing = false;
    if (stepIdx > 0) stepIdx--;
    viewer.loadScenario(getActiveConfig(), stepIdx);
    updateLessonBody();
  });
  document.getElementById('btn-next').addEventListener('click', () => {
    playing = false;
    if (!viewer.anim) stepForward();
  });
  document.getElementById('btn-play').addEventListener('click', togglePlay);

  document.getElementById('btn-cam-reset').addEventListener('click', () => {
    const cfg = getActiveConfig();
    viewer.setCamera(cfg.yaw ?? -0.56, cfg.pitch ?? 0.48);
  });
  document.getElementById('btn-cam-back').addEventListener('click', () => {
    const cfg = getActiveConfig();
    viewer.setCamera((cfg.yaw ?? -0.56) + Math.PI, cfg.pitch ?? 0.48);
  });
  document.getElementById('btn-cam-bottom').addEventListener('click', () => {
    const cfg = getActiveConfig();
    viewer.setCamera(cfg.yaw ?? -0.56, -0.75);
  });

  document.getElementById('btn-copy').addEventListener('click', () => {
    const txt = getActiveConfig().alg.join(' ');
    navigator.clipboard?.writeText(txt);
    const b = document.getElementById('btn-copy');
    b.textContent = '✅ Đã copy';
    setTimeout(() => { b.textContent = '📋 Copy công thức'; }, 1400);
  });

  document.getElementById('btn-mark-done').addEventListener('click', () => {
    if (doneLessons.has(currentLesson.id)) doneLessons.delete(currentLesson.id);
    else doneLessons.add(currentLesson.id);
    saveDone();
  });

  document.getElementById('btn-prev-lesson').addEventListener('click', () => {
    const idx = allLessons.findIndex(l => l.id === currentLesson.id);
    if (idx > 0) selectLesson(allLessons[idx - 1]);
  });
  document.getElementById('btn-next-lesson').addEventListener('click', () => {
    const idx = allLessons.findIndex(l => l.id === currentLesson.id);
    if (idx < allLessons.length - 1) selectLesson(allLessons[idx + 1]);
  });

  document.getElementById('search-input').addEventListener('input', e => {
    searchQuery = e.target.value;
    renderSidebar();
  });

  document.getElementById('btn-theme').addEventListener('click', () => {
    const isLight = document.documentElement.classList.toggle('light');
    localStorage.setItem(STORAGE_THEME, isLight ? 'light' : 'dark');
    viewer.draw();
  });

  // Keyboard shortcuts while holding real 4x4 cube!
  window.addEventListener('keydown', e => {
    if (e.target && (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT')) return;
    if (e.code === 'ArrowRight') {
      e.preventDefault();
      playing = false;
      if (!viewer.anim) stepForward();
    } else if (e.code === 'ArrowLeft') {
      e.preventDefault();
      playing = false;
      if (stepIdx > 0) stepIdx--;
      viewer.loadScenario(getActiveConfig(), stepIdx);
      updateLessonBody();
    } else if (e.code === 'Space') {
      e.preventDefault();
      togglePlay();
    }
  });

  updateTopProgress();
  // Mở sẵn Bài 3.2 (Lấy Cạnh Rác Thế Mạng) hoặc Bài 1.1? Mở Bài 3.2 để Hùng thấy ngay phần vừa hỏi, hoặc Bài 1.1 — mở Bài 3.2 luôn thì quá tâm lý, nhưng người dùng có thể bấm Bài 1.1 ngay trên cùng sidebar! Hãy mở sẵn Bài 3.2 "Lấy Cạnh Rác Thế Mạng" để đập vào mắt ngay phần Hùng đặc biệt dặn!
  const trashLesson = allLessons.find(l => l.id === '3_2_trash_swap') || allLessons[0];
  selectLesson(trashLesson);
})();
