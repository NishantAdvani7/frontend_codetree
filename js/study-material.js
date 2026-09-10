import { UserVerification } from "./userVerification.js"

// --- Auth check runs in the BACKGROUND, no longer blocks the page ---
// Page listeners (search, scroll hint, Sprout button) attach immediately.
// Only redirect happens once the check resolves.
const check = new UserVerification();
check.verifyToken().then((checkDone) => {
  if (checkDone === false) {
    window.location.href = "./login.html";
  }
});

// --- Socket.IO: created lazily, only when the user opens Sprout ---
// Change this URL to your real deployed backend (e.g. your Render Web
// Service URL), or use a relative path if Socket.IO is served same-origin.
const SOCKET_URL = "https://ai-backend-codetree.onrender.com"; // <-- update this
let socket = null;

function getSocket() {
  if (!socket) {
    socket = io(SOCKET_URL);

    socket.on("connect_error", (err) => {
      console.warn("Sprout connection failed:", err.message);
    });
  }
  return socket;
}

const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('open');
    navToggle.classList.toggle('open');
  });
}

// Hide scroll hint when user scrolls down, show when back at top
(function () {
  const hint = document.getElementById('scrollHint');
  if (!hint) return;
  window.addEventListener('scroll', () => {
    if (window.scrollY > 100) {
      hint.classList.add('hidden');
    } else {
      hint.classList.remove('hidden');
    }
  }, { passive: true });
})();

(function () {
  const input = document.getElementById('materialSearch');
  const clearBtn = document.getElementById('searchClear');
  const noResults = document.getElementById('noResults');
  const subjects = Array.from(document.querySelectorAll('.subject'));
  if (!input) return;

  function filter() {
    const q = input.value.trim().toLowerCase();
    clearBtn.classList.toggle('show', q.length > 0);
    let anyVisible = false;
    subjects.forEach((subject) => {
      const subjectName = (subject.dataset.subject || '').toLowerCase();
      const cards = Array.from(subject.querySelectorAll('.material-card'));
      let subjectHasMatch = false;
      cards.forEach((card) => {
        const haystack = (
          card.dataset.search ||
          (card.querySelector('h3') ? card.querySelector('h3').textContent : '')
        ).toLowerCase();
        const matches = q === '' || haystack.includes(q) || subjectName.includes(q);
        card.classList.toggle('hidden-by-search', !matches);
        if (matches) { subjectHasMatch = true; anyVisible = true; }
      });
      subject.classList.toggle('hidden-by-search', !subjectHasMatch);
    });
    noResults.classList.toggle('show', !anyVisible);
  }

  input.addEventListener('input', filter);
  clearBtn.addEventListener('click', () => {
    input.value = '';
    filter();
    input.focus();
  });
})();

(function () {
  const btn      = document.getElementById('sproutAi');
  const overlay  = document.getElementById('sproutOverlay');
  const closeBtn = document.getElementById('sproutClose');
  const form     = document.getElementById('sproutForm');
  const input    = document.getElementById('sproutInput');
  const chat     = document.getElementById('sproutChat');
  const heroMark = document.querySelector('.sprout-hero-mark');
  if (!btn || !overlay) return;

  let socketReady = false;

  /* ---- helpers ---- */
  function openSprout() {
    overlay.classList.remove('closing');
    overlay.classList.add('open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.classList.add('sprout-open');
    setTimeout(() => { if (input) input.focus(); }, 400);

    // Connect to Socket.IO only now, not at page load
    if (!socketReady) {
      const s = getSocket();
      s.on("message", (data) => {
        hideTyping();
        // Server sends { answer: "..." } — pull the text out instead of
        // stringifying the whole payload into the chat bubble.
        const text = (data && typeof data === 'object' && 'answer' in data)
          ? data.answer
          : String(data);
        addMsg(text, 'bot');
      });
      socketReady = true;
    }
  }

  function closeSprout() {
    if (!overlay.classList.contains('open')) return;
    overlay.classList.add('closing');
    overlay.classList.remove('open');
    document.body.classList.remove('sprout-open');
    const panel = overlay.querySelector('.sprout-panel');
    const onEnd = (e) => {
      if (e.target !== panel) return;
      overlay.classList.remove('closing');
      overlay.setAttribute('aria-hidden', 'true');
      panel.removeEventListener('transitionend', onEnd);
    };
    if (panel) panel.addEventListener('transitionend', onEnd);
    setTimeout(() => {
      overlay.classList.remove('closing');
      overlay.setAttribute('aria-hidden', 'true');
    }, 500);
  }

  function addMsg(text, who) {
    if (!chat) return;
    const row = document.createElement('div');
    row.className = 'sprout-msg' + (who === 'user' ? ' sprout-msg-user' : ' sprout-msg-bot');
    row.innerHTML =
      '<div class="sprout-msg-avatar" aria-hidden="true">' + (who === 'user' ? 'You' : '🌱') + '</div>' +
      '<div class="sprout-msg-bubble"></div>';
    row.querySelector('.sprout-msg-bubble').textContent = text;
    chat.appendChild(row);
    chat.scrollTop = chat.scrollHeight;
    return row;
  }

  /* ---- typing indicator (3 dots + tree growing) ---- */
  let typingEl = null;

  function showTyping() {
    if (typingEl) return;                   // already showing
    btn.classList.add('thinking');          // tree-grow animation on button
    if (heroMark) heroMark.classList.add('thinking'); // panel icon grows too

    typingEl = document.createElement('div');
    typingEl.className = 'sprout-typing';
    typingEl.innerHTML =
      '<div class="sprout-msg-avatar" aria-hidden="true">🌱</div>' +
      '<div class="sprout-typing-bubble">' +
        '<span class="sprout-typing-dot"></span>' +
        '<span class="sprout-typing-dot"></span>' +
        '<span class="sprout-typing-dot"></span>' +
      '</div>';
    if (chat) {
      chat.appendChild(typingEl);
      chat.scrollTop = chat.scrollHeight;
    }
  }

  function hideTyping() {
    btn.classList.remove('thinking');
    if (heroMark) heroMark.classList.remove('thinking');
    if (typingEl) {
      typingEl.remove();
      typingEl = null;
    }
  }

  /* ---- event listeners ---- */
  btn.addEventListener('click', openSprout);
  if (closeBtn) closeBtn.addEventListener('click', closeSprout);

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeSprout();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && overlay.classList.contains('open')) closeSprout();
  });

  document.querySelectorAll('.sprout-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      const prompt = chip.dataset.prompt || chip.textContent;
      addMsg(prompt, 'user');
      showTyping();
      getSocket().emit("message", {
        question: prompt
      });
    });
  });

  if (form && input) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      addMsg(q, 'user');
      showTyping();

      const s = getSocket();
      if (s.connected) {
        s.emit("message", { question: q });
      } else {
        setTimeout(() => {
          hideTyping();
          addMsg("I'm Sprout — your Codetree study AI. Ask about HTML tags, CSS layout, or anything from the materials here!", 'bot');
        }, 900);
      }
      input.value = '';
    });
  }
})();
