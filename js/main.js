/**
 * main.js — 담당: 이해성 (feature/main-screen)
 */
'use strict';

/* ── CONSTANTS ── */
/** @type {string[]} */
const VILLAIN_LINES = [
  'office interface disconnected...',
  'firewall bypass completed...',
  'graffiti payload injected...',
  'rascals wanted access granted',
];
/** @type {string[]} */
const OFFICE_LINES = [
  'clearing classified data...',
  'restoring professional interface...',
  'office mode activated',
];
/** @type {string[]} */
const TYPEWRITER_LINES = [
  '평범한 회사인 척 위장한 비밀 조직.',
  '입단 테스트를 통과한 자만이 합류한다.',
  '전략, 잠입, 해킹, 심리전 — 뭐든 괜찮다.',
  '중요한 건 네가 여기 있다는 사실이다.',
];

/* ── STATE ── */
const MODE_STORAGE_KEY = 'rascals-mode';
const MODE_COOKIE_MAX_AGE = 60 * 60 * 24 * 365;

/** @type {boolean} */ let is_villain = false;
/** @type {number}  */ let tw_timer = 0;
/** @type {number}  */ let stat_timer = 0;

/* ══════════════════════════════════════
   CUSTOM CURSOR
══════════════════════════════════════ */
/**
 * 커스텀 커서를 초기화한다.
 * @returns {void}
 */
function init_cursor() {
  const ring = document.getElementById('cursor-ring');
  const dot  = document.getElementById('cursor-dot');
  if (!ring || !dot) return;

  let mx = 0, my = 0, rx = 0, ry = 0;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
    dot.style.left = mx + 'px';
    dot.style.top  = my + 'px';
  });

  /** @returns {void} */
  function animate_ring() {
    rx += (mx - rx) * 0.13;
    ry += (my - ry) *.13;
    ring.style.left = rx + 'px';
    ring.style.top  = ry + 'px';
    requestAnimationFrame(animate_ring);
  }
  animate_ring();

  /* hover 클래스 */
  document.querySelectorAll('a,button,input,select,textarea,.dept-card,.ben-card,.easter-egg').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('is-hovered'));
    el.addEventListener('mouseleave', () => ring.classList.remove('is-hovered'));
  });
}

/* ══════════════════════════════════════
   PARTICLE SYSTEM
══════════════════════════════════════ */
/**
 * villain 배경 파티클을 초기화한다.
 * @returns {void}
 */
function init_particles() {
  const canvas = /** @type {HTMLCanvasElement|null} */ (document.getElementById('v-particles'));
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const COLORS = ['#ff0082','#00b4ff','#00ff88','#ffe600'];

  /** @type {{x:number,y:number,vx:number,vy:number,r:number,color:string,life:number,max:number}[]} */
  const pts = [];

  /** @returns {void} */
  function resize() { canvas.width = window.innerWidth; canvas.height = window.innerHeight; }
  window.addEventListener('resize', resize, {passive:true});
  resize();

  let frame = 0;
  /** @returns {void} */
  function tick() {
    requestAnimationFrame(tick);
    if (!is_villain) { ctx.clearRect(0,0,canvas.width,canvas.height); return; }
    ctx.clearRect(0,0,canvas.width,canvas.height);
    frame++;
    if (frame % 7 === 0) {
      pts.push({
        x: Math.random() * canvas.width, y: canvas.height + 8,
        vx: (Math.random()-.5)*.7, vy: -(0.3 + Math.random()*.65),
        r: .8 + Math.random() * 2, color: COLORS[Math.floor(Math.random()*COLORS.length)],
        life: 0, max: 180 + Math.random()*200,
      });
    }
    for (let i = pts.length-1; i >= 0; i--) {
      const p = pts[i];
      p.x += p.vx; p.y += p.vy; p.life++;
      ctx.globalAlpha = Math.sin((p.life/p.max)*Math.PI)*.45;
      ctx.beginPath(); ctx.arc(p.x,p.y,p.r,0,Math.PI*2);
      ctx.fillStyle = p.color; ctx.fill();
      if (p.life >= p.max) pts.splice(i,1);
    }
    ctx.globalAlpha = 1;
  }
  tick();
}

/* ══════════════════════════════════════
   MODE TRANSITION — 4단계 시퀀스
   1) 글리치  2) 블랙아웃  3) 터미널 해킹  4) 그래피티 폭발
══════════════════════════════════════ */

/**
 * 글리치 캔버스로 현재 화면을 흔든다.
 * @param {number} duration_ms
 * @param {Function} on_done
 * @returns {void}
 */
function run_glitch_phase(duration_ms, on_done) {
  const canvas = /** @type {HTMLCanvasElement|null} */ (document.getElementById('glitch-canvas'));
  if (!canvas) { on_done(); return; }

  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  canvas.classList.add('is-active');

  const start = performance.now();
  let frame_id = 0;

  /** @returns {void} */
  function draw_glitch() {
    const elapsed = performance.now() - start;
    const t = elapsed / duration_ms; // 0 → 1

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const w = canvas.width;
    const h = canvas.height;

    // ── RGB 색수차 띠 ──
    const num_bands = Math.floor(4 + t * 12);
    for (let i = 0; i < num_bands; i++) {
      const band_y     = Math.random() * h;
      const band_h     = 2 + Math.random() * (8 + t * 20);
      const shift_r    = (Math.random() - .5) * (6 + t * 20);
      const shift_b    = -shift_r * 1.5;
      const alpha      = .35 + t * .45;

      ctx.fillStyle = `rgba(255,0,100,${alpha})`;
      ctx.fillRect(shift_r, band_y, w, band_h);

      ctx.fillStyle = `rgba(0,180,255,${alpha * .8})`;
      ctx.fillRect(shift_b, band_y + band_h * .3, w, band_h * .6);
    }

    // ── 스캔라인 깜빡임 ──
    if (Math.random() < .4 + t * .4) {
      const scan_y = Math.random() * h;
      ctx.fillStyle = `rgba(0,255,136,${.06 + t * .1})`;
      ctx.fillRect(0, scan_y, w, 1 + Math.random() * 3);
    }

    // ── 랜덤 픽셀 블록 ──
    const num_blocks = Math.floor(t * 15);
    for (let i = 0; i < num_blocks; i++) {
      const bx = Math.random() * w;
      const by = Math.random() * h;
      const bw = 20 + Math.random() * 80;
      const bh = 2 + Math.random() * 12;
      ctx.fillStyle = `rgba(255,0,130,${.15 + Math.random() * .25})`;
      ctx.fillRect(bx, by, bw, bh);
    }

    // ── 화면 전체 흔들림 (후반부) ──
    if (t > .6) {
      const shake = (t - .6) * 20;
      ctx.fillStyle = `rgba(0,0,0,${(t - .6) * .8})`;
      ctx.fillRect(0, 0, w, h);
    }

    if (elapsed < duration_ms) {
      frame_id = requestAnimationFrame(draw_glitch);
    } else {
      cancelAnimationFrame(frame_id);
      ctx.clearRect(0, 0, w, h);
      canvas.classList.remove('is-active');
      on_done();
    }
  }

  frame_id = requestAnimationFrame(draw_glitch);
}

/**
 * 터미널 해킹 텍스트를 타이핑한다.
 * @param {string[]} lines
 * @param {HTMLElement} output_el
 * @param {HTMLElement} bar_el
 * @param {Function} on_done
 * @returns {void}
 */
function run_terminal_phase(lines, output_el, bar_el, on_done) {
  let idx = 0;

  /** @returns {void} */
  function type_line() {
    if (idx >= lines.length) { setTimeout(on_done, 320); return; }

    const span = document.createElement('span');
    span.className = 'ov-output-line';
    output_el.appendChild(span);

    const line_text = lines[idx];
    let char_idx = 0;

    const char_timer = setInterval(() => {
      span.textContent = line_text.slice(0, char_idx + 1);
      char_idx++;
      if (char_idx >= line_text.length) {
        clearInterval(char_timer);
        span.classList.add('done');
        idx++;
        bar_el.style.width = `${(idx / lines.length) * 100}%`;
        setTimeout(type_line, 180 + Math.random() * 120);
      }
    }, 28 + Math.random() * 18);
  }

  type_line();
}

/**
 * 그래피티 이미지들이 사방에서 팍 터지며 화면을 덮는다.
 * @param {HTMLElement} burst_el
 * @param {Function} on_done
 * @returns {void}
 */
function run_burst_phase(burst_el, on_done) {
  const imgs = burst_el.querySelectorAll('.bi');

  /* 각 이미지의 시작점 (화면 바깥) */
  const origins = [
    { tx:'-120%', ty:'-80%',  rot:'-25deg', scale:.2 },
    { tx:'120%',  ty:'80%',   rot:'15deg',  scale:.2 },
    { tx:'100%',  ty:'-100%', rot:'30deg',  scale:.3 },
    { tx:'-100%', ty:'80%',   rot:'-20deg', scale:.25 },
    { tx:'80%',   ty:'-50%',  rot:'25deg',  scale:.2 },
    { tx:'-80%',  ty:'60%',   rot:'-15deg', scale:.25 },
    { tx:'0%',    ty:'-130%', rot:'10deg',  scale:.3 },
    { tx:'30%',   ty:'130%',  rot:'-5deg',  scale:.25 },
  ];

  /* 시작 상태 세팅 */
  imgs.forEach((img, i) => {
    const o = origins[i] || origins[0];
    const el = /** @type {HTMLElement} */ (img);
    el.style.transition = 'none';
    el.style.opacity    = '0';
    el.style.transform  = `translate(${o.tx},${o.ty}) scale(${o.scale}) rotate(${o.rot})`;
  });

  /* 1프레임 뒤에 폭발 */
  requestAnimationFrame(() => requestAnimationFrame(() => {
    imgs.forEach((img, i) => {
      const delay = i * 55;
      setTimeout(() => {
        const el = /** @type {HTMLElement} */ (img);
        el.style.transition =
          `opacity .35s ease ${delay}ms, transform .5s cubic-bezier(.34,1.4,.64,1) ${delay}ms`;
        el.style.opacity   = '1';
        el.style.transform = 'translate(0,0) scale(1) rotate(0deg)';
      }, delay);
    });

    /* 모든 이미지 착지 후 완료 */
    setTimeout(on_done, imgs.length * 55 + 600);
  }));
}

/**
 * 그래피티가 흩어지며 사라진다.
 * @param {HTMLElement} burst_el
 * @param {Function} on_done
 * @returns {void}
 */
function run_scatter_phase(burst_el, on_done) {
  const imgs = burst_el.querySelectorAll('.bi');
  const exits = [
    'translate(-120%,-100%) rotate(-30deg) scale(.1)',
    'translate(130%,90%) rotate(20deg) scale(.1)',
    'translate(110%,-110%) rotate(35deg) scale(.1)',
    'translate(-110%,100%) rotate(-25deg) scale(.1)',
    'translate(90%,-60%) rotate(30deg) scale(.1)',
    'translate(-90%,70%) rotate(-20deg) scale(.1)',
    'translate(10%,-140%) rotate(15deg) scale(.1)',
    'translate(40%,140%) rotate(-10deg) scale(.1)',
  ];

  imgs.forEach((img, i) => {
    const el = /** @type {HTMLElement} */ (img);
    el.style.transition = `opacity .4s ease ${i*30}ms, transform .5s ease ${i*30}ms`;
    el.style.opacity    = '0';
    el.style.transform  = exits[i] || exits[0];
  });

  setTimeout(on_done, imgs.length * 30 + 500);
}

/**
 * 전체 모드 전환 시퀀스를 실행한다.
 * @param {boolean} to_villain
 * @returns {void}
 */
function show_overlay(to_villain) {
  const overlay    = document.getElementById('mode-overlay');
  const ov_term    = document.getElementById('ov-terminal');
  const ov_burst   = document.getElementById('ov-burst');
  const output_el  = document.getElementById('ov-output');
  const bar_el     = document.getElementById('ov-bar');
  if (!overlay || !ov_term || !ov_burst || !output_el || !bar_el) return;

  const lines = to_villain ? VILLAIN_LINES : OFFICE_LINES;

  /* 초기화 */
  output_el.innerHTML = '';
  bar_el.style.width  = '0%';
  ov_term.classList.remove('is-visible');
  const burst_imgs = ov_burst.querySelectorAll('.bi');
  burst_imgs.forEach((el) => {
    /** @type {HTMLElement} */ (el).style.cssText = '';
  });

  /* ── PHASE 1: 글리치 (800ms) ── */
  run_glitch_phase(800, () => {

    /* ── PHASE 2: 블랙아웃 + 오버레이 등장 ── */
    overlay.classList.add('is-active');

    setTimeout(() => {
      /* ── PHASE 3: 터미널 해킹 ── */
      ov_term.classList.add('is-visible');

      run_terminal_phase(lines, output_el, bar_el, () => {

        /* ── PHASE 4: 그래피티 폭발 ── */
        run_burst_phase(/** @type {HTMLElement} */ (ov_burst), () => {

          /* 모드 적용 */
          apply_mode(to_villain);

          /* ── PHASE 5: 그래피티 흩어짐 + 오버레이 해제 ── */
          run_scatter_phase(/** @type {HTMLElement} */ (ov_burst), () => {
            overlay.classList.remove('is-active');
            ov_term.classList.remove('is-visible');
          });
        });
      });
    }, 200);
  });
}

/* ══════════════════════════════════════
   APPLY MODE
══════════════════════════════════════ */
/** @returns {boolean} */
function get_saved_mode() {
  let mode = '';
  try {
    const url_mode = new URLSearchParams(window.location.search).get('mode');
    if (url_mode === 'villain' || url_mode === 'office') return url_mode === 'villain';
  } catch (_) {}
  try {
    mode = localStorage.getItem(MODE_STORAGE_KEY) || '';
  } catch (_) {}
  if (!mode) {
    try {
      const match = document.cookie.match(new RegExp(`(?:^|; )${MODE_STORAGE_KEY}=([^;]*)`));
      mode = match ? decodeURIComponent(match[1]) : '';
    } catch (_) {}
  }
  return mode === 'villain';
}

/**
 * @param {boolean} to_villain
 * @returns {void}
 */
function save_mode(to_villain) {
  const mode = to_villain ? 'villain' : 'office';
  try {
    localStorage.setItem(MODE_STORAGE_KEY, mode);
  } catch (_) {}
  try {
    document.cookie = `${MODE_STORAGE_KEY}=${encodeURIComponent(mode)}; path=/; max-age=${MODE_COOKIE_MAX_AGE}; SameSite=Lax`;
  } catch (_) {}
}

/**
 * 모드를 DOM에 적용한다.
 * @param {boolean} to_villain
 * @param {boolean} should_save
 * @param {boolean} skip_transition
 * @returns {void}
 */
function apply_mode(to_villain, should_save = true, skip_transition = false) {
  is_villain = to_villain;
  const body = document.getElementById('main-body');
  if (!body) return;
  if (skip_transition) body.classList.add('mode-no-transition');
  body.classList.toggle('villain-mode', to_villain);
  body.classList.toggle('office-mode', !to_villain);
  if (skip_transition) {
    const clear_transition_skip = () => body.classList.remove('mode-no-transition');
    void body.offsetHeight;
    requestAnimationFrame(clear_transition_skip);
    setTimeout(clear_transition_skip, 80);
  }
  if (should_save) save_mode(to_villain);
  update_dual_text();
  if (to_villain) { start_typewriter(); start_stat_flicker(); }
  else { clearInterval(tw_timer); clearInterval(stat_timer); }
}

/**
 * data-office / data-villain 텍스트를 모드에 맞게 교체한다.
 * @returns {void}
 */
function update_dual_text() {
  const key = is_villain ? 'villain' : 'office';
  document.querySelectorAll('[data-office][data-villain]').forEach((el) => {
    const val = /** @type {HTMLElement} */ (el).dataset[key];
    if (val !== undefined) el.textContent = val;
  });
}

/* ══════════════════════════════════════
   TYPEWRITER
══════════════════════════════════════ */
/**
 * 타이피스트 애니메이션을 시작한다.
 * @returns {void}
 */
function start_typewriter() {
  const el = document.getElementById('tw-text');
  if (!el) return;
  clearInterval(tw_timer);
  el.textContent = '';
  let li = 0, ci = 0, deleting = false;

  /** @returns {void} */
  function tick() {
    if (!is_villain) { el.textContent = ''; return; }
    const line = TYPEWRITER_LINES[li];
    if (!deleting) {
      el.textContent = line.slice(0, ci+1);
      ci++;
      if (ci >= line.length) { deleting = true; clearInterval(tw_timer); setTimeout(start_del, 1500); }
    }
  }
  /** @returns {void} */
  function start_del() {
    if (!is_villain) return;
    tw_timer = setInterval(() => {
      el.textContent = el.textContent.slice(0,-1);
      if (!el.textContent.length) {
        clearInterval(tw_timer);
        li = (li+1) % TYPEWRITER_LINES.length; ci = 0; deleting = false;
        setTimeout(start_typewriter, 250);
      }
    }, 26);
  }
  tw_timer = setInterval(tick, 52);
}

/* ══════════════════════════════════════
   STAT FLICKER
══════════════════════════════════════ */
/**
 * villain 통계 숫자를 랜덤하게 깜빡인다.
 * @returns {void}
 */
function start_stat_flicker() {
  const ops = document.getElementById('stat-ops');
  const mem = document.getElementById('stat-mem');
  clearInterval(stat_timer);
  stat_timer = setInterval(() => {
    if (!is_villain) return;
    if (Math.random() < .3 && ops) ops.textContent = String(240 + Math.floor(Math.random()*18));
    if (Math.random() < .15 && mem) mem.textContent = (1090 + Math.floor(Math.random()*10)).toLocaleString();
  }, 1900);
}

/* ══════════════════════════════════════
   SCROLL / REVEAL / PARALLAX
══════════════════════════════════════ */
/** @returns {void} */
function handle_scroll() {
  const hdr = document.getElementById('site-header');
  if (hdr) hdr.classList.toggle('is-scrolled', window.scrollY > 60);
  const bgw = /** @type {HTMLElement|null} */ (document.querySelector('.v-bg-word'));
  if (bgw) bgw.style.transform = `translate(-50%, calc(-50% + ${window.scrollY*.2}px))`;
}

/** @returns {void} */
function init_reveal() {
  const obs = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-revealed');
      e.target.querySelectorAll('.reveal-card').forEach((c) => c.classList.add('is-revealed'));
    }),
    {threshold:.1, rootMargin:'0px 0px -70px 0px'}
  );
  document.querySelectorAll('.reveal-section').forEach((el) => obs.observe(el));

  /* heading 등장 */
  const style = document.createElement('style');
  style.textContent = '@keyframes h-in{to{opacity:1;transform:none}}';
  document.head.appendChild(style);
  const obs2 = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return;
      /** @type {HTMLElement} */ (e.target).style.animation='h-in .75s cubic-bezier(.22,1,.36,1) forwards';
      obs2.unobserve(e.target);
    }),
    {threshold:.2}
  );
  document.querySelectorAll('.sec-heading,.sec-heading-c,.cta-title').forEach((el) => {
    const h = /** @type {HTMLElement} */ (el);
    h.style.opacity='0'; h.style.transform='translateY(26px)'; obs2.observe(el);
  });
}

/* ══════════════════════════════════════
   EASTER EGG
══════════════════════════════════════ */
/** @returns {void} */
function init_easter_egg() {
  const egg = document.getElementById('easter-egg');
  if (egg) egg.addEventListener('click', () => { if (!is_villain) show_overlay(true); });
}

/* ══════════════════════════════════════
   INIT
══════════════════════════════════════ */
/** @returns {void} */
function init() {
  const btn = document.getElementById('btn-toggle');
  if (btn) btn.addEventListener('click', () => show_overlay(!is_villain));
  apply_mode(get_saved_mode(), false, true);

  window.addEventListener('scroll', handle_scroll, {passive:true});
  init_cursor();
  init_reveal();
  init_easter_egg();
  init_particles();
  handle_scroll();
}

document.addEventListener('DOMContentLoaded', init);

/* ══════════════════════════════════════
   CTA 텍스트 효과 
══════════════════════════════════════ */
(function () {
  const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&!?<>';
  const LABEL_TEXT = 'ARE YOU RASCAL ENOUGH?';
  const TITLE_TEXT = '준비됐나?';
  const DESC_TEXT = '입단 테스트를 통과하고 라스칼의 신입이 되어라.';

  let timers = [];
  let is_running = false;

  const wait = (ms) => new Promise((r) => setTimeout(r, ms));

  function glitch_decode(el, text, delay_per_char) {
    return new Promise((resolve) => {
      el.textContent = '';

      const result = Array(text.length).fill('');
      let completed = 0;

      text.split('').forEach((char, i) => {
        const t1 = setTimeout(() => {
          if (!is_running) return;

          let tick = 0;

          const noise_timer = setInterval(() => {
            if (!is_running) {
              clearInterval(noise_timer);
              return;
            }

            result[i] =
              char === ' '
                ? ' '
                : CHARS[Math.floor(Math.random() * CHARS.length)];

            el.textContent = result.join('');
            tick++;

            if (tick >= 5) {
              clearInterval(noise_timer);

              result[i] = char;
              el.textContent = result.join('');
              completed++;

              if (completed >= text.length) {
                resolve();
              }
            }
          }, 40);

          timers.push(noise_timer);
        }, i * delay_per_char);

        timers.push(t1);
      });
    });
  }

  function glitch_title(el, text) {
    return new Promise((resolve) => {
      el.textContent = text;
      el.style.transition = 'none';

      const phases = [
        {
          shadow:
            '8px 0 0 rgba(255,0,130,1), -8px 0 0 rgba(0,180,255,1), 0 2px 20px rgba(0,0,0,1)',
          transform: 'translateX(-4px)',
        },
        {
          shadow:
            '-6px 0 0 rgba(255,0,130,1), 6px 0 0 rgba(0,180,255,1), 0 2px 20px rgba(0,0,0,1)',
          transform: 'translateX(4px)',
        },
        {
          shadow:
            '4px 0 0 rgba(255,0,130,.8), -4px 0 0 rgba(0,180,255,.6), 0 2px 20px rgba(0,0,0,1)',
          transform: 'translateX(-2px)',
        },
        {
          shadow:
            '4px 0 0 rgba(255,0,130,.7), -4px 0 0 rgba(0,180,255,.5), 0 2px 40px rgba(0,0,0,1)',
          transform: 'none',
        },
      ];

      let p = 0;

      const shake = setInterval(() => {
        if (!is_running || p >= phases.length) {
          clearInterval(shake);

          el.style.textShadow = phases[phases.length - 1].shadow;
          el.style.transform = 'none';

          resolve();
          return;
        }

        el.style.textShadow = phases[p].shadow;
        el.style.transform = phases[p].transform;
        p++;
      }, 80);

      timers.push(shake);
    });
  }

  function terminal_type(el, text) {
    return new Promise((resolve) => {
      el.textContent = '';

      let i = 0;

      const t = setInterval(() => {
        if (!is_running) {
          clearInterval(t);
          return;
        }

        i++;

        el.innerHTML =
          text.slice(0, i) +
          '<span style="color:var(--v-green);animation:blink .7s step-end infinite">▌</span>';

        if (i >= text.length) {
          clearInterval(t);

          setTimeout(() => {
            el.innerHTML =
              text +
              '<span style="color:var(--v-green);animation:blink .7s step-end infinite;opacity:.6">▌</span>';

            resolve();
          }, 300);
        }
      }, 45);

      timers.push(t);
    });
  }

  async function run_sequence() {
    if (is_running) return;

    const label_el = document.querySelector('#section-cta .sec-label');
    const title_el = document.querySelector('.cta-title');
    const desc_el = document.querySelector('.cta-desc');

    if (!label_el || !title_el || !desc_el) return;
    if (!document.body.classList.contains('villain-mode')) return;

    is_running = true;

    label_el.textContent = '';
    title_el.textContent = '';
    title_el.style.opacity = '1'; // init_reveal 충돌 방지
    title_el.style.transform = 'none';
    desc_el.textContent = '';

    await wait(150);
    await glitch_decode(label_el, LABEL_TEXT, 55);

    await wait(120);
    await glitch_title(title_el, TITLE_TEXT);

    await wait(200);
    await terminal_type(desc_el, DESC_TEXT);

    is_running = false;
  }

  function reset() {
    timers.forEach((t) => {
      clearTimeout(t);
      clearInterval(t);
    });

    timers = [];
    is_running = false;

    const label_el = document.querySelector('#section-cta .sec-label');
    const title_el = document.querySelector('.cta-title');
    const desc_el = document.querySelector('.cta-desc');
    const is_v = document.body.classList.contains('villain-mode');

    if (label_el) {
      label_el.textContent = is_v
        ? ''
        : label_el.dataset.office || '채용 중';
    }

    if (title_el) {
      title_el.textContent = is_v
        ? ''
        : title_el.dataset.office || '함께할 준비가 되셨나요?';

      title_el.style.opacity = '1';
      title_el.style.textShadow = '';
      title_el.style.transform = '';
    }

    if (desc_el) {
      desc_el.textContent = is_v ? '' : desc_el.dataset.office || '';
    }
  }

  const cta_el = document.getElementById('section-cta');

  if (cta_el) {
    new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (
            e.isIntersecting &&
            document.body.classList.contains('villain-mode')
          ) {
            reset();
            setTimeout(run_sequence, 200);
          } else if (!e.isIntersecting) {
            reset();
          }
        });
      },
      {
        threshold: 0.25,
      }
    ).observe(cta_el);
  }

  new MutationObserver(() => {
    if (document.body.classList.contains('villain-mode')) {
      const r = cta_el && cta_el.getBoundingClientRect();

      if (r && r.top < window.innerHeight && r.bottom > 0) {
        reset();
        setTimeout(run_sequence, 400);
      }
    } else {
      reset();
    }
  }).observe(document.body, {
    attributes: true,
    attributeFilter: ['class'],
  });
})();