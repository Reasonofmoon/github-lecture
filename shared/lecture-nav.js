/**
 * lecture-nav.js — top-right floating widget for inter-lecture navigation.
 *
 * Sits outside <deck-stage> in the light DOM, with a z-index above the
 * deck-stage shadow chrome (rail = 2147482500, overlay = 2147483000). The
 * widget hides automatically when the host posts {__omelette_presenting: true},
 * so it never appears in fullscreen presentation captures.
 *
 *   - Shift+ArrowLeft  → previous lecture
 *   - Shift+ArrowRight → next lecture
 *   - Click dropdown   → jump to any lecture
 *
 * deck-stage already owns ←/→ for slide navigation; we use Shift+arrows so
 * the two layers never fight for the same key.
 */
(() => {
  const LECTURES = [
    { file: '00-why-git.html',         num: '00', title: 'Git이 뭐예요?',           badge: '이론' },
    { file: '01-setup.html',           num: '01', title: '환경 만들기',              badge: '셋업' },
    { file: '02-first-commit.html',    num: '02', title: '첫 저장소, 첫 commit',     badge: '실습' },
    { file: '03-profile-readme.html',  num: '03', title: '마크다운으로 자기소개',     badge: '실습' },
    { file: '04-ai-log.html',          num: '04', title: 'AI 대화를 학습 일지로',    badge: '실습' },
    { file: '05-branch-pr.html',       num: '05', title: 'Branch와 Pull Request',   badge: '실습' },
    { file: '06-ai-review.html',       num: '06', title: 'AI에게 코드 리뷰 시키기',  badge: '실습' },
    { file: '07-issues-pm.html',       num: '07', title: 'Issue로 학습 PM',         badge: '실습' },
    { file: '08-conflicts.html',       num: '08', title: '충돌 만들고 풀기',         badge: '실습' },
    { file: '09-portfolio-pages.html', num: '09', title: 'GitHub Pages 포트폴리오', badge: '실습 ★' },
  ];
  const INDEX_HREF = 'index.html';

  // Resolve current lecture from URL pathname; bail silently on the index/unknown pages.
  const here = decodeURIComponent(location.pathname.split('/').pop() || '');
  const current = LECTURES.findIndex((l) => l.file === here);
  if (current === -1) return;

  const prev = current > 0 ? LECTURES[current - 1] : null;
  const next = current < LECTURES.length - 1 ? LECTURES[current + 1] : null;

  // Carry over the in-deck slide hash so deep links survive a manual reload,
  // but DROP it when crossing to another lecture — slide N in lecture A means
  // nothing in lecture B. Home button also drops the hash.
  const buildHref = (file) => file;

  const style = document.createElement('style');
  style.id = 'lecture-nav-style';
  style.textContent = `
    #lecture-nav {
      position: fixed;
      top: 14px;
      right: 14px;
      z-index: 2147483600;
      display: inline-flex;
      align-items: center;
      gap: 2px;
      padding: 4px;
      background: rgba(20, 20, 20, 0.78);
      backdrop-filter: blur(10px) saturate(140%);
      -webkit-backdrop-filter: blur(10px) saturate(140%);
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 999px;
      color: #fff;
      font: 500 12px/1 'Pretendard', 'Geist', -apple-system, BlinkMacSystemFont, system-ui, sans-serif;
      box-shadow: 0 6px 20px rgba(0,0,0,0.25), 0 1px 2px rgba(0,0,0,0.18);
      user-select: none;
      opacity: 0;
      transform: translateY(-6px);
      transition: opacity 220ms ease, transform 220ms cubic-bezier(.2,.8,.2,1);
    }
    #lecture-nav[data-ready] { opacity: 1; transform: translateY(0); }
    #lecture-nav[data-hidden] { opacity: 0 !important; pointer-events: none !important; }

    #lecture-nav button,
    #lecture-nav a {
      appearance: none;
      background: transparent;
      border: 0;
      margin: 0;
      padding: 0;
      color: rgba(255,255,255,0.78);
      font: inherit;
      text-decoration: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      height: 28px;
      min-width: 28px;
      border-radius: 999px;
      transition: background 140ms ease, color 140ms ease, opacity 140ms ease;
      -webkit-tap-highlight-color: transparent;
    }
    #lecture-nav button:hover:not(:disabled),
    #lecture-nav a:hover { background: rgba(255,255,255,0.12); color: #fff; }
    #lecture-nav button:active:not(:disabled),
    #lecture-nav a:active { background: rgba(255,255,255,0.18); }
    #lecture-nav button:disabled { opacity: 0.32; cursor: default; }
    #lecture-nav button:focus,
    #lecture-nav a:focus { outline: none; }
    #lecture-nav button:focus-visible,
    #lecture-nav a:focus-visible { outline: 2px solid rgba(217,119,87,0.7); outline-offset: 2px; }
    #lecture-nav button::-moz-focus-inner { border: 0; }
    #lecture-nav svg { width: 14px; height: 14px; display: block; }

    #lecture-nav .ln-counter {
      padding: 0 10px;
      gap: 6px;
      font-variant-numeric: tabular-nums;
      letter-spacing: 0.02em;
      color: #fff;
    }
    #lecture-nav .ln-counter .ln-cur { color: #fff; font-weight: 600; }
    #lecture-nav .ln-counter .ln-sep { color: rgba(255,255,255,0.4); }
    #lecture-nav .ln-counter .ln-tot { color: rgba(255,255,255,0.6); }
    #lecture-nav .ln-counter svg { opacity: 0.6; }

    #lecture-nav .ln-divider {
      width: 1px;
      height: 14px;
      background: rgba(255,255,255,0.18);
      margin: 0 2px;
    }

    /* Compact home glyph */
    #lecture-nav .ln-home { font-size: 14px; }

    /* Dropdown menu — positioned by JS relative to the counter button */
    #lecture-nav-menu {
      position: fixed;
      z-index: 2147483601;
      min-width: 280px;
      max-width: 360px;
      max-height: min(420px, 70vh);
      overflow-y: auto;
      padding: 6px;
      background: #1c1c1c;
      border: 1px solid rgba(255,255,255,0.12);
      border-radius: 12px;
      box-shadow: 0 12px 32px rgba(0,0,0,0.5), 0 2px 6px rgba(0,0,0,0.3);
      display: none;
      font: 500 13px/1.35 'Pretendard', 'Geist', -apple-system, system-ui, sans-serif;
      color: #e8e8e8;
      scrollbar-width: thin;
      scrollbar-color: rgba(255,255,255,0.22) transparent;
    }
    #lecture-nav-menu[data-open] { display: block; }
    #lecture-nav-menu a {
      display: grid;
      grid-template-columns: 32px 1fr auto;
      gap: 10px;
      align-items: center;
      padding: 9px 12px;
      border-radius: 7px;
      color: #e8e8e8;
      text-decoration: none;
      cursor: pointer;
    }
    #lecture-nav-menu a:hover { background: rgba(255,255,255,0.07); }
    #lecture-nav-menu a[data-current] { background: rgba(217,119,87,0.18); }
    #lecture-nav-menu a[data-current] .ln-mnum { color: #ffb494; }
    #lecture-nav-menu .ln-mnum {
      font-family: 'Geist', ui-monospace, monospace;
      font-weight: 700;
      font-size: 13px;
      color: rgba(255,255,255,0.55);
      text-align: right;
      font-variant-numeric: tabular-nums;
    }
    #lecture-nav-menu .ln-mtitle {
      color: #fff;
      font-weight: 500;
      letter-spacing: -0.005em;
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }
    #lecture-nav-menu .ln-mbadge {
      font-size: 10px;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      color: rgba(255,255,255,0.45);
      padding: 3px 8px;
      border-radius: 999px;
      border: 1px solid rgba(255,255,255,0.12);
    }

    /* Hide everything in print — the deck-stage print sheet is self-contained. */
    @media print {
      #lecture-nav, #lecture-nav-menu { display: none !important; }
    }
  `;
  document.head.appendChild(style);

  // ── Build the widget ──────────────────────────────────────────────────
  const nav = document.createElement('div');
  nav.id = 'lecture-nav';
  nav.setAttribute('role', 'toolbar');
  nav.setAttribute('aria-label', '강의 간 이동');

  const arrowL = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3L5 8l5 5"/></svg>';
  const arrowR = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3l5 5-5 5"/></svg>';
  const chevD  = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6l4 4 4-4"/></svg>';

  nav.innerHTML = `
    <button class="ln-prev" type="button" aria-label="이전 강의 (Shift+←)" title="이전 강의 (Shift+←)" ${prev ? '' : 'disabled'}>${arrowL}</button>
    <button class="ln-counter" type="button" aria-haspopup="menu" aria-expanded="false" aria-label="강의 선택">
      <span class="ln-cur">${current + 1}</span><span class="ln-sep">/</span><span class="ln-tot">${LECTURES.length}</span>${chevD}
    </button>
    <button class="ln-next" type="button" aria-label="다음 강의 (Shift+→)" title="다음 강의 (Shift+→)" ${next ? '' : 'disabled'}>${arrowR}</button>
    <span class="ln-divider"></span>
    <a class="ln-home" href="${INDEX_HREF}" aria-label="목차로 (Home)" title="목차로 (Home)">⌂</a>
  `;
  document.body.appendChild(nav);

  // Dropdown menu — kept outside the toolbar so its absolute scroll area
  // doesn't clip against the pill's border-radius / overflow.
  const menu = document.createElement('div');
  menu.id = 'lecture-nav-menu';
  menu.setAttribute('role', 'menu');
  menu.innerHTML = LECTURES.map((l, i) => `
    <a href="${buildHref(l.file)}" role="menuitem"${i === current ? ' data-current' : ''}>
      <span class="ln-mnum">${l.num}</span>
      <span class="ln-mtitle">${l.title}</span>
      <span class="ln-mbadge">${l.badge}</span>
    </a>
  `).join('');
  document.body.appendChild(menu);

  // Reveal once the DOM is laid out so the slide-down transition fires.
  requestAnimationFrame(() => nav.setAttribute('data-ready', ''));

  // ── Wire up navigation ────────────────────────────────────────────────
  const goPrev = () => { if (prev) location.href = buildHref(prev.file); };
  const goNext = () => { if (next) location.href = buildHref(next.file); };

  nav.querySelector('.ln-prev').addEventListener('click', goPrev);
  nav.querySelector('.ln-next').addEventListener('click', goNext);

  const counterBtn = nav.querySelector('.ln-counter');
  const openMenu = () => {
    const r = counterBtn.getBoundingClientRect();
    // Right-align under the counter, snap inside the viewport if needed.
    const w = Math.min(360, Math.max(280, menu.offsetWidth || 320));
    let left = r.right - w;
    if (left < 8) left = 8;
    if (left + w > window.innerWidth - 8) left = window.innerWidth - 8 - w;
    menu.style.left = left + 'px';
    menu.style.top = (r.bottom + 6) + 'px';
    menu.setAttribute('data-open', '');
    counterBtn.setAttribute('aria-expanded', 'true');
    // Scroll the current item into view so a 9-strong list opens centered on "you are here".
    const cur = menu.querySelector('a[data-current]');
    if (cur) cur.scrollIntoView({ block: 'nearest' });
  };
  const closeMenu = () => {
    menu.removeAttribute('data-open');
    counterBtn.setAttribute('aria-expanded', 'false');
  };
  counterBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (menu.hasAttribute('data-open')) closeMenu();
    else openMenu();
  });
  // Capture-phase outside-click close, but ignore clicks within the menu
  // itself so the link click still fires.
  document.addEventListener('click', (e) => {
    if (!menu.hasAttribute('data-open')) return;
    if (e.target === counterBtn || counterBtn.contains(e.target)) return;
    if (menu.contains(e.target)) return;
    closeMenu();
  }, true);
  window.addEventListener('resize', closeMenu);
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.hasAttribute('data-open')) {
      closeMenu();
      e.preventDefault();
    }
  });

  // Keyboard shortcuts: Shift+arrows. Don't fire when the user is typing
  // or when the modifiers we don't claim are held.
  window.addEventListener('keydown', (e) => {
    const t = e.target;
    if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))) return;
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (!e.shiftKey) return;
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goPrev(); }
    if (e.key === 'ArrowRight') { e.preventDefault(); goNext(); }
  });

  // Mirror deck-stage's hide-in-presenting behavior so the widget never
  // appears in fullscreen capture / presenter mode.
  window.addEventListener('message', (e) => {
    const d = e.data;
    if (!d || typeof d !== 'object') return;
    if (typeof d.__omelette_presenting === 'boolean') {
      if (d.__omelette_presenting) nav.setAttribute('data-hidden', '');
      else nav.removeAttribute('data-hidden');
    }
  });
})();
