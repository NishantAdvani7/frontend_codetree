/* ========== STATE ========== */
let currentGame = 'css-quiz';
let score = 0;
let level = 1;
let timer = 0;
let timerInterval = null;
let gameData = {};

const drawer = document.getElementById('conceptDrawer');
const drawerToggle = document.getElementById('drawerToggle');
const closeDrawer = document.getElementById('closeDrawer');
const gameArea = document.getElementById('gameArea');
const gameTitle = document.getElementById('gameTitle');
const currentTopic = document.getElementById('currentTopic');
const conceptItems = document.querySelectorAll('.concept-item');

drawerToggle.addEventListener('click', () => drawer.classList.add('open'));
closeDrawer.addEventListener('click', () => drawer.classList.remove('open'));
document.addEventListener('click', (e) => {
  if (!drawer.contains(e.target) && !drawerToggle.contains(e.target)) drawer.classList.remove('open');
});

conceptItems.forEach(item => {
  item.addEventListener('click', () => {
    conceptItems.forEach(i => i.classList.remove('active'));
    item.classList.add('active');
    currentGame = item.dataset.game;
    drawer.classList.remove('open');
    loadGame(currentGame);
  });
});

function updateStats() {
  document.getElementById('score').textContent = score;
  document.getElementById('level').textContent = level;
  document.getElementById('timer').textContent = timer > 0 ? timer : '—';
  const t = document.getElementById('timer');
  if (timer > 0 && timer <= 10) t.classList.add('timer-warning');
  else t.classList.remove('timer-warning');
}

function startTimer(duration, onComplete) {
  timer = duration;
  updateStats();
  if (timerInterval) clearInterval(timerInterval);
  timerInterval = setInterval(() => {
    timer--;
    updateStats();
    if (timer <= 0) {
      clearInterval(timerInterval);
      if (onComplete) onComplete();
    }
  }, 1000);
}
function stopTimer() {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  timer = 0;
  updateStats();
}

function loadGame(gameType) {
  stopTimer();
  score = 0;
  level = 1;
  updateStats();
  switch (gameType) {
    case 'css-quiz': loadCSSQuiz(); break;
    case 'color-matcher': loadColorMatcher(); break;
    case 'selector-master': loadSelectorMaster(); break;
    case 'flexbox-froggy': loadFlexboxChallenge(); break;
    case 'grid-garden': loadGridGarden(); break;
    case 'specificity-duel': loadSpecificityDuel(); break;
    case 'final-test': loadFinalTest(); break;
    case 'animation-studio': loadAnimationStudio(); break;
  }
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

/* ========== 1. CSS QUIZ ========== */
function loadCSSQuiz() {
  gameTitle.innerHTML = '🧠 CSS <span>Quiz</span> Master';
  currentTopic.textContent = 'Test Your CSS Knowledge!';

  const easy = [
    { q: 'What does CSS stand for?', options: ['Cascading Style Sheets', 'Creative Style Sheets', 'Computer Style Sheets', 'Colorful Style Sheets'], correct: 0, explanation: 'CSS = Cascading Style Sheets.' },
    { q: 'Which property changes text color?', options: ['text-color', 'color', 'font-color', 'text-style'], correct: 1, explanation: 'Use the color property.' },
    { q: 'How do you set a background color?', options: ['bg-color', 'background-color', 'color-background', 'bgcolor'], correct: 1, explanation: 'background-color sets the background.' },
    { q: 'Which property controls text size?', options: ['text-size', 'font-size', 'text-style', 'size'], correct: 1, explanation: 'font-size sets the size of text.' },
    { q: 'How do you make text bold?', options: ['font-weight: bold', 'text-bold', 'font: bold', 'bold: true'], correct: 0, explanation: 'font-weight: bold.' },
    { q: 'Which property adds space inside an element?', options: ['margin', 'padding', 'spacing', 'border'], correct: 1, explanation: 'Padding is inside the border.' },
    { q: 'Which property adds space outside an element?', options: ['padding', 'spacing', 'margin', 'border'], correct: 2, explanation: 'Margin is outside the border.' },
    { q: 'How do you center text horizontally?', options: ['align: center', 'text-align: center', 'center: text', 'horizontal-align: center'], correct: 1, explanation: 'text-align: center.' },
    { q: 'Which property changes the font?', options: ['font-family', 'font-type', 'font-name', 'typeface'], correct: 0, explanation: 'font-family sets the typeface.' },
    { q: 'How do you make rounded corners?', options: ['corner-radius', 'border-radius', 'round-corner', 'radius'], correct: 1, explanation: 'border-radius.' }
  ];
  const medium = [
    { q: 'What is the CSS Box Model?', options: ['Box design pattern', 'Content + Padding + Border + Margin', 'Container element only', 'Only margin and padding'], correct: 1, explanation: 'Content, Padding, Border, Margin.' },
    { q: 'Which display value removes an element from the flow?', options: ['display: hidden', 'display: none', 'display: invisible', 'display: remove'], correct: 1, explanation: 'display: none removes it completely.' },
    { q: 'What does z-index control?', options: ['Element size', 'Stacking order', 'Zoom level', 'Font weight'], correct: 1, explanation: 'z-index controls stacking of positioned elements.' },
    { q: 'Which position value takes an element out of normal flow?', options: ['relative', 'static', 'absolute', 'sticky'], correct: 2, explanation: 'position: absolute (and fixed).' },
    { q: 'What is Flexbox mainly used for?', options: ['Animations', 'One-dimensional layout & alignment', 'Text styling', 'Color schemes'], correct: 1, explanation: 'Flexbox is for flexible 1D layouts.' },
    { q: 'How do you create a CSS Grid container?', options: ['layout: grid', 'display: grid', 'grid: true', 'position: grid'], correct: 1, explanation: 'display: grid.' },
    { q: 'What does opacity control?', options: ['Transparency (0–1)', 'Visibility only', 'Color hue', 'Size'], correct: 0, explanation: 'opacity: 0 is fully transparent, 1 is opaque.' },
    { q: 'How do you select a class in CSS?', options: ['#classname', '.classname', '*classname', 'classname'], correct: 1, explanation: 'Dot (.) for classes.' },
    { q: 'How do you select an ID in CSS?', options: ['.idname', '*idname', '#idname', 'idname'], correct: 2, explanation: 'Hash (#) for IDs.' },
    { q: 'What is a pseudo-class?', options: ['Fake CSS', 'Special state selector (e.g. :hover)', 'Class variant only', 'CSS error'], correct: 1, explanation: 'Pseudo-classes select states like :hover, :focus.' }
  ];
  const hard = [
    { q: 'What is CSS specificity?', options: ['CSS version number', 'Selector priority system', 'Style detail level', 'Browser support'], correct: 1, explanation: 'Specificity decides which rule wins when multiple match.' },
    { q: 'What does !important do?', options: ['Adds a comment', 'Overrides normal specificity', 'Makes CSS faster', 'Validates CSS'], correct: 1, explanation: '!important beats normal cascade/specificity.' },
    { q: 'What are CSS custom properties (variables)?', options: ['JavaScript in CSS', 'Reusable values with --name', 'Only used in frameworks', 'Style templates'], correct: 1, explanation: 'Defined with --name and used with var(--name).' },
    { q: 'What does :nth-child() select?', options: ['Only first child', 'Only last child', 'Child at a specific position', 'All children'], correct: 2, explanation: ':nth-child(n) selects by position among siblings.' },
    { q: 'What is a CSS transition?', options: ['Page navigation', 'Smooth change of a property over time', 'Layout shift', 'Style override'], correct: 1, explanation: 'Transitions animate property changes.' },
    { q: 'What is @keyframes used for?', options: ['Defining animation sequences', 'Media queries', 'Importing styles', 'Font loading'], correct: 0, explanation: '@keyframes defines the steps of an animation.' },
    { q: 'What does transform do?', options: ['Change color', 'Rotate, scale, skew, translate an element', 'Convert units', 'Compile CSS'], correct: 1, explanation: 'transform modifies visual appearance without reflow (in many cases).' },
    { q: 'What are viewport units (vw, vh)?', options: ['View settings', 'Relative to viewport width/height', 'Vertical values only', 'Variable width only'], correct: 1, explanation: '1vw = 1% of viewport width; 1vh = 1% of height.' },
    { q: 'What does calc() do?', options: ['Calculate specificity', 'Perform math in property values', 'Count elements', 'Validate numbers'], correct: 1, explanation: 'calc() allows expressions like 100% - 2rem.' },
    { q: 'What is border-box sizing?', options: ['Only border is sized', 'Width/height include padding and border', 'Margin is included in width', 'Content only'], correct: 1, explanation: 'box-sizing: border-box includes padding + border in the declared size.' }
  ];

  // Difficulty scales with level; questions reshuffled every run
  let pool;
  if (level === 1) pool = shuffle(easy);
  else if (level === 2) pool = shuffle([...medium, ...shuffle(easy).slice(0, 3)]);
  else if (level === 3) pool = shuffle([...hard, ...shuffle(medium).slice(0, 3)]);
  else pool = shuffle([...hard, ...medium]); // level 4+
  const count = level === 1 ? 5 : level === 2 ? 7 : level === 3 ? 9 : 10;
  gameData.questions = pool.slice(0, count);
  // Shuffle option order per question so same Q looks different
  gameData.questions = gameData.questions.map(q => {
    const opts = shuffle(q.options.map((o, i) => ({ o, i })));
    const correctText = q.options[q.correct];
    return {
      ...q,
      options: opts.map(x => x.o),
      correct: opts.findIndex(x => x.o === correctText)
    };
  });
  gameData.currentQuestion = 0;
  gameData.answers = [];
  gameData.correctAnswers = 0;
  gameData.totalQuestions = gameData.questions.length;
  const timeLimit = Math.max(45, 75 - level * 8);
  startTimer(timeLimit, showQuizResults);
  renderQuizQuestion();
}

function renderQuizQuestion() {
  const q = gameData.questions[gameData.currentQuestion];
  gameArea.innerHTML = `
    <div class="challenge-card">
      <div style="text-align:center;margin-bottom:12px;"><div class="test-progress" id="quizProgress"></div></div>
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;">
        <div style="font-size:13px;color:var(--sage);">Question ${gameData.currentQuestion + 1} of ${gameData.totalQuestions}</div>
        <div style="font-size:12px;color:var(--gold);padding:4px 12px;background:rgba(217,184,114,0.2);border-radius:6px;">Level ${level}</div>
      </div>
      <div class="challenge-question">${q.q}</div>
    </div>
    <div class="options-list" id="quizOptions"></div>
    <div id="quizFeedback"></div>
  `;
  const progress = document.getElementById('quizProgress');
  gameData.questions.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'progress-dot';
    if (i < gameData.currentQuestion) {
      dot.classList.add(gameData.answers[i] === gameData.questions[i].correct ? 'correct' : 'wrong');
    }
    if (i === gameData.currentQuestion) dot.classList.add('current');
    progress.appendChild(dot);
  });
  const opts = document.getElementById('quizOptions');
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.textContent = opt;
    btn.onclick = () => answerQuiz(i);
    opts.appendChild(btn);
  });
}

function answerQuiz(selected) {
  const q = gameData.questions[gameData.currentQuestion];
  gameData.answers[gameData.currentQuestion] = selected;
  const feedback = document.getElementById('quizFeedback');
  const ok = selected === q.correct;
  if (ok) {
    gameData.correctAnswers++;
    score += 10;
    updateStats();
    feedback.innerHTML = `<div class="feedback correct">✓ Correct! +10<br><small style="opacity:0.85">${q.explanation}</small></div>`;
  } else {
    feedback.innerHTML = `<div class="feedback wrong">✗ Wrong<br><small style="opacity:0.85">Answer: ${q.options[q.correct]}<br>${q.explanation}</small></div>`;
  }
  document.querySelectorAll('.option-btn').forEach(b => { b.disabled = true; b.style.opacity = '0.65'; });
  setTimeout(() => {
    gameData.currentQuestion++;
    if (gameData.currentQuestion < gameData.questions.length) renderQuizQuestion();
    else { stopTimer(); showQuizResults(); }
  }, 2200);
}

function showQuizResults() {
  const pct = Math.round((gameData.correctAnswers / gameData.totalQuestions) * 100);
  const passed = pct >= 70;
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:72px;margin:12px 0;">${pct >= 90 ? '🏆' : pct >= 70 ? '🎉' : pct >= 50 ? '📚' : '💪'}</div>
      <div class="challenge-question">${passed ? '✓ PASSED!' : '✗ Keep practicing'}</div>
      <div style="font-size:56px;color:var(--gold);font-weight:700;margin:12px 0;">${pct}%</div>
      <div class="challenge-hint" style="font-size:15px;margin-bottom:20px;">
        ${pct >= 90 ? "Outstanding! You're a CSS master." : pct >= 70 ? 'Great job — you passed!' : 'Review the PDFs and try again.'}
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;max-width:360px;margin:0 auto 20px;">
        <div style="padding:14px;background:rgba(111,165,99,0.2);border-radius:12px;border:1px solid var(--success);">
          <div style="font-size:11px;color:var(--sage);">CORRECT</div>
          <div style="font-size:26px;color:var(--success);font-weight:600;">${gameData.correctAnswers}</div>
        </div>
        <div style="padding:14px;background:rgba(217,123,106,0.2);border-radius:12px;border:1px solid var(--error);">
          <div style="font-size:11px;color:rgba(246,243,231,0.6);">WRONG</div>
          <div style="font-size:26px;color:var(--error);font-weight:600;">${gameData.totalQuestions - gameData.correctAnswers}</div>
        </div>
      </div>
      <button class="submit-btn" onclick="nextQuizRound(${passed})">${passed ? 'Next Level →' : 'Try Again →'}</button>
    </div>
  `;
}
function nextQuizRound(passed) {
  if (passed) level++;
  loadCSSQuiz();
}

/* ========== 2. COLOR MATCHER ========== */
function loadColorMatcher() {
  gameTitle.innerHTML = '🌈 Color <span>Matcher</span>';
  currentTopic.textContent = `Level ${level} · Match HEX & RGB codes`;
  const basic = [
    { name: 'Red', hex: '#FF0000', rgb: 'rgb(255, 0, 0)' },
    { name: 'Blue', hex: '#0000FF', rgb: 'rgb(0, 0, 255)' },
    { name: 'Green', hex: '#00FF00', rgb: 'rgb(0, 255, 0)' },
    { name: 'Yellow', hex: '#FFFF00', rgb: 'rgb(255, 255, 0)' },
    { name: 'Purple', hex: '#800080', rgb: 'rgb(128, 0, 128)' },
    { name: 'Orange', hex: '#FFA500', rgb: 'rgb(255, 165, 0)' }
  ];
  const advanced = [
    { name: 'Pink', hex: '#FFC0CB', rgb: 'rgb(255, 192, 203)' },
    { name: 'Cyan', hex: '#00FFFF', rgb: 'rgb(0, 255, 255)' },
    { name: 'Gold', hex: '#D9B872', rgb: 'rgb(217, 184, 114)' },
    { name: 'Forest', hex: '#1F3A2C', rgb: 'rgb(31, 58, 44)' },
    { name: 'Teal', hex: '#008080', rgb: 'rgb(0, 128, 128)' },
    { name: 'Coral', hex: '#FF7F50', rgb: 'rgb(255, 127, 80)' },
    { name: 'Indigo', hex: '#4B0082', rgb: 'rgb(75, 0, 130)' },
    { name: 'Olive', hex: '#808000', rgb: 'rgb(128, 128, 0)' }
  ];
  gameData.colors = level <= 1 ? shuffle(basic) : shuffle([...basic, ...advanced]);
  gameData.colorCorrect = 0;
  gameData.colorTotal = 0;
  score = 0;
  updateStats();
  const timeLimit = Math.max(30, 70 - level * 10);
  startTimer(timeLimit, showColorResults);
  nextColorRound();
}

function nextColorRound() {
  const color = gameData.colors[Math.floor(Math.random() * gameData.colors.length)];
  // Higher level: more RGB, trickier distractors
  const useHex = level <= 1 ? Math.random() > 0.4 : Math.random() > 0.55;
  const correct = useHex ? color.hex : color.rgb;
  const wrongCount = Math.min(3 + Math.floor(level / 2), 5);
  const wrong = shuffle(gameData.colors.filter(c => c.name !== color.name))
    .slice(0, wrongCount)
    .map(c => useHex ? c.hex : c.rgb);
  const options = shuffle([correct, ...wrong]);
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div class="challenge-question">What is the ${useHex ? 'HEX' : 'RGB'} code? <span style="font-size:12px;color:var(--gold);">· Level ${level}</span></div>
      <div style="width:160px;height:160px;background:${color.hex};margin:20px auto;border-radius:16px;border:3px solid var(--glass-line);box-shadow:0 12px 40px -10px rgba(0,0,0,0.5);transform:perspective(400px) rotateY(-6deg);"></div>
      <div style="font-size:22px;color:var(--gold);">${color.name}</div>
    </div>
    <div class="options-list" id="colorOpts"></div>
    <div id="colorFb"></div>
  `;
  const div = document.getElementById('colorOpts');
  options.forEach(o => {
    const b = document.createElement('button');
    b.className = 'option-btn';
    b.textContent = o;
    b.onclick = () => {
      gameData.colorTotal++;
      const fb = document.getElementById('colorFb');
      if (o === correct) {
        gameData.colorCorrect++;
        score += 10 + level * 5;
        updateStats();
        fb.innerHTML = `<div class="feedback correct">✓ Perfect! +${10 + level * 5}</div>`;
      } else {
        fb.innerHTML = `<div class="feedback wrong">✗ Correct: ${correct}</div>`;
      }
      document.querySelectorAll('.option-btn').forEach(x => x.disabled = true);
      setTimeout(nextColorRound, 1400);
    };
    div.appendChild(b);
  });
}
function showColorResults() {
  const total = gameData.colorTotal || 1;
  const pct = Math.round((gameData.colorCorrect / total) * 100);
  const passed = pct >= 70 && gameData.colorCorrect >= 3;
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:64px;">🌈</div>
      <div class="challenge-question">${passed ? '✓ Level passed!' : '✗ Keep practicing'}</div>
      <div style="font-size:48px;color:var(--gold);font-weight:700;">${score}</div>
      <div class="challenge-hint">${gameData.colorCorrect}/${total} correct (${pct}%) · Level ${level}</div>
      <button class="submit-btn" style="margin-top:16px;" onclick="nextColorLevel(${passed})">${passed ? 'Next Level →' : 'Try Again →'}</button>
    </div>
  `;
}
function nextColorLevel(passed) {
  if (passed) level++;
  // Keep score if passed, reset if retry same level
  if (!passed) score = 0;
  loadColorMatcher();
}

/* ========== 3. SELECTOR MASTER ========== */
function loadSelectorMaster() {
  gameTitle.innerHTML = '🎯 Selector <span>Master</span>';
  currentTopic.textContent = `Level ${level} · Write the matching selector`;
  const easySel = [
    { html: `<div class="card">\n  <h2 class="title">Hello</h2>\n  <p>Text</p>\n</div>`, target: 'All elements with class "title"', answers: ['.title', 'h2.title'], hint: 'Class selector starts with a dot', difficulty: 1 },
    { html: `<div id="header">Header</div>`, target: 'Element with id header', answers: ['#header'], hint: 'ID selector starts with #', difficulty: 1 },
    { html: `<p>Hello</p>`, target: 'All paragraph elements', answers: ['p'], hint: 'Element selector is just the tag name', difficulty: 1 },
    { html: `<button class="btn">Click</button>`, target: 'Button on hover (pseudo-class)', answers: ['button:hover', '.btn:hover', 'button.btn:hover'], hint: ':hover pseudo-class', difficulty: 1 }
  ];
  const medSel = [
    { html: `<nav>\n  <a href="#">Home</a>\n  <a href="#">About</a>\n</nav>`, target: 'Direct child <a> of <nav>', answers: ['nav > a', 'nav>a'], hint: 'Child combinator is >', difficulty: 2 },
    { html: `<article>\n  <p>First</p>\n  <p>Second</p>\n</article>`, target: 'Any <p> inside <article>', answers: ['article p', 'article > p'], hint: 'Descendant or child of article', difficulty: 2 },
    { html: `<h2>Title</h2>\n<p>Next paragraph</p>`, target: 'Paragraph immediately after <h2>', answers: ['h2 + p', 'h2+p'], hint: 'Adjacent sibling is +', difficulty: 2 },
    { html: `<input type="email" />\n<input type="text" />`, target: 'Input with type email', answers: ['input[type="email"]', 'input[type=email]', '[type="email"]'], hint: 'Attribute selector [type="email"]', difficulty: 2 }
  ];
  const hardSel = [
    { html: `<ul class="menu">\n  <li>One</li>\n  <li>Two</li>\n  <li>Three</li>\n</ul>`, target: 'Second list item', answers: ['.menu li:nth-child(2)', 'li:nth-child(2)', 'ul li:nth-child(2)'], hint: ':nth-child(2)', difficulty: 3 },
    { html: `<div class="card">\n  <p class="note">A</p>\n  <p>B</p>\n</div>`, target: 'Paragraph with class note inside .card', answers: ['.card p.note', '.card .note', 'p.note'], hint: 'Combine class selectors', difficulty: 3 },
    { html: `<h2>Title</h2>\n<p>One</p>\n<p>Two</p>`, target: 'All paragraphs after h2 (general sibling)', answers: ['h2 ~ p', 'h2~p'], hint: 'General sibling combinator is ~', difficulty: 3 },
    { html: `<a href="https://x.com">Link</a>`, target: 'Links whose href starts with https', answers: ['a[href^="https"]', '[href^="https"]'], hint: 'Attribute prefix ^=', difficulty: 3 }
  ];
  let pool;
  if (level === 1) pool = shuffle(easySel);
  else if (level === 2) pool = shuffle([...medSel, ...shuffle(easySel).slice(0, 1)]);
  else pool = shuffle([...hardSel, ...shuffle(medSel).slice(0, 2)]);
  const count = Math.min(level === 1 ? 4 : level === 2 ? 5 : 6, pool.length);
  gameData.selectorLevels = pool.slice(0, count);
  gameData.currentLevel = 0;
  gameData.correctCount = 0;
  if (!gameData.keepScore) score = 0;
  gameData.keepScore = false;
  updateStats();
  renderSelectorLevel();
}

function renderSelectorLevel() {
  if (gameData.currentLevel >= gameData.selectorLevels.length) {
    showSelectorResults();
    return;
  }
  const L = gameData.selectorLevels[gameData.currentLevel];
  const progress = Math.round((gameData.currentLevel / gameData.selectorLevels.length) * 100);
  gameArea.innerHTML = `
    <div style="padding:14px 18px;background:rgba(10,22,15,0.85);border-radius:12px;border:1px solid var(--glass-line);">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <div><div style="font-size:10px;color:var(--sage);">LEVEL</div><div style="font-size:18px;color:var(--gold);font-weight:700;">${gameData.currentLevel + 1} / ${gameData.selectorLevels.length}</div></div>
        <div><div style="font-size:10px;color:var(--sage);">SCORE</div><div style="font-size:18px;color:var(--success);font-weight:700;">${score}</div></div>
      </div>
      <div style="height:6px;background:rgba(0,0,0,0.3);border-radius:8px;overflow:hidden;"><div style="height:100%;width:${progress}%;background:linear-gradient(90deg,var(--gold),var(--success));transition:width 0.4s;"></div></div>
    </div>
    <div class="challenge-card">
      <div style="font-size:11px;color:var(--gold);text-transform:uppercase;letter-spacing:0.08em;margin-bottom:6px;">TARGET</div>
      <div class="challenge-question" style="margin-bottom:8px;">${L.target}</div>
      <div class="challenge-hint">💡 ${L.hint}</div>
    </div>
    <div class="selector-playground" id="htmlPreview">${escapeHtml(L.html)}</div>
    <div class="input-area">
      <input type="text" id="selInput" class="code-input" placeholder="e.g. .title or nav > a" autocomplete="off">
      <button class="submit-btn" onclick="checkSelector()">✓ Check selector</button>
    </div>
    <div id="selFb"></div>
  `;
  document.getElementById('selInput').focus();
  document.getElementById('selInput').addEventListener('keydown', e => { if (e.key === 'Enter') checkSelector(); });
}

function escapeHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

function checkSelector() {
  const L = gameData.selectorLevels[gameData.currentLevel];
  const val = document.getElementById('selInput').value.trim().toLowerCase().replace(/\s+/g, ' ');
  const ok = L.answers.some(a => a.toLowerCase().replace(/\s+/g, ' ') === val);
  const fb = document.getElementById('selFb');
  if (ok) {
    gameData.correctCount++;
    score += 12;
    updateStats();
    fb.innerHTML = '<div class="feedback correct">✓ Perfect match! +12</div>';
    setTimeout(() => {
      gameData.currentLevel++;
      renderSelectorLevel();
    }, 1400);
  } else {
    fb.innerHTML = `<div class="feedback wrong">✗ Not quite. Hint: ${L.hint}<br><small>Example: ${L.answers[0]}</small></div>`;
  }
}

function showSelectorResults() {
  const total = gameData.selectorLevels.length || 1;
  const pct = Math.round((gameData.correctCount / total) * 100);
  const passed = pct >= 70;
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:64px;">🎯</div>
      <div class="challenge-question">${passed ? '✓ Level passed!' : '✗ Keep practicing'}</div>
      <div style="font-size:48px;color:var(--gold);font-weight:700;">${pct}%</div>
      <div class="challenge-hint">${gameData.correctCount} / ${total} correct · Level ${level}</div>
      <button class="submit-btn" style="margin-top:16px;" onclick="nextSelectorLevel(${passed})">${passed ? 'Next Level →' : 'Try Again →'}</button>
    </div>
  `;
}
function nextSelectorLevel(passed) {
  if (passed) { level++; gameData.keepScore = true; }
  else { score = 0; }
  loadSelectorMaster();
}

/* ========== 4. FLEXBOX ========== */
function loadFlexboxChallenge() {
  gameTitle.innerHTML = '🐸 Flexbox <span>Challenge</span>';
  currentTopic.textContent = `Level ${level} · Align frogs with Flexbox`;
  const easyFlex = [
    { instruction: 'Move frog to the right', hint: 'justify-content along main axis', answer: 'justify-content: flex-end;', property: 'justifyContent', value: 'flex-end', difficulty: 1 },
    { instruction: 'Center frog horizontally', hint: 'justify-content: center', answer: 'justify-content: center;', property: 'justifyContent', value: 'center', difficulty: 1 },
    { instruction: 'Move frog to the left', hint: 'justify-content: flex-start', answer: 'justify-content: flex-start;', property: 'justifyContent', value: 'flex-start', difficulty: 1 }
  ];
  const medFlex = [
    { instruction: 'Space frogs to both ends', hint: 'space-between', answer: 'justify-content: space-between;', property: 'justifyContent', value: 'space-between', frogs: 2, difficulty: 2 },
    { instruction: 'Center frog vertically', hint: 'align-items for cross axis', answer: 'align-items: center;', property: 'alignItems', value: 'center', tall: true, difficulty: 2 },
    { instruction: 'Even spacing', hint: 'space-evenly', answer: 'justify-content: space-evenly;', property: 'justifyContent', value: 'space-evenly', frogs: 3, difficulty: 2 },
    { instruction: 'Stack in a column', hint: 'flex-direction', answer: 'flex-direction: column;', property: 'flexDirection', value: 'column', frogs: 2, difficulty: 2 }
  ];
  const hardFlex = [
    { instruction: 'Bottom-right corner', hint: 'combine justify + align', answer: 'justify-content: flex-end; align-items: flex-end;', both: true, j: 'flex-end', a: 'flex-end', tall: true, difficulty: 3 },
    { instruction: 'Reverse the row', hint: 'row-reverse', answer: 'flex-direction: row-reverse;', property: 'flexDirection', value: 'row-reverse', frogs: 2, difficulty: 3 },
    { instruction: 'Center everything', hint: 'justify + align center', answer: 'justify-content: center; align-items: center;', both: true, j: 'center', a: 'center', tall: true, difficulty: 3 },
    { instruction: 'Column reverse', hint: 'flex-direction: column-reverse', answer: 'flex-direction: column-reverse;', property: 'flexDirection', value: 'column-reverse', frogs: 2, difficulty: 3 }
  ];
  let pool;
  if (level === 1) pool = shuffle(easyFlex);
  else if (level === 2) pool = shuffle([...medFlex, ...shuffle(easyFlex).slice(0, 1)]);
  else pool = shuffle([...hardFlex, ...shuffle(medFlex).slice(0, 2)]);
  gameData.flexLevels = pool.slice(0, level === 1 ? 4 : level === 2 ? 5 : 6);
  gameData.currentLevel = 0;
  gameData.correctCount = 0;
  if (!gameData.keepScore) score = 0;
  gameData.keepScore = false;
  updateStats();
  renderFlexIntro();
}

function renderFlexIntro() {
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div class="challenge-question">🐸 Flexbox Frog Challenge</div>
      <div style="font-size:48px;margin:16px 0;">🐸 🪷</div>
      <div class="challenge-hint" style="font-size:15px;margin-bottom:20px;">Help the frogs reach the lily pads by writing Flexbox CSS.</div>
      <button class="submit-btn" onclick="renderFlexLevel()">Start Challenge →</button>
    </div>
  `;
}

function renderFlexLevel() {
  if (gameData.currentLevel >= gameData.flexLevels.length) {
    showFlexResults();
    return;
  }
  const L = gameData.flexLevels[gameData.currentLevel];
  const n = L.frogs || 1;
  const progress = Math.round((gameData.currentLevel / gameData.flexLevels.length) * 100);
  let frogsHtml = '';
  for (let i = 0; i < n; i++) frogsHtml += `<div class="frog-item">🐸</div>`;
  gameArea.innerHTML = `
    <div style="padding:14px 18px;background:rgba(10,22,15,0.85);border-radius:12px;border:1px solid var(--glass-line);">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <div><div style="font-size:10px;color:var(--sage);">LEVEL</div><div style="font-size:18px;color:var(--gold);font-weight:700;">${gameData.currentLevel + 1} / ${gameData.flexLevels.length}</div></div>
        <div><div style="font-size:10px;color:var(--sage);">SCORE</div><div style="font-size:18px;color:var(--success);font-weight:700;">${score}</div></div>
      </div>
      <div style="height:6px;background:rgba(0,0,0,0.3);border-radius:8px;overflow:hidden;"><div style="height:100%;width:${progress}%;background:linear-gradient(90deg,var(--gold),var(--success));"></div></div>
    </div>
    <div class="challenge-card">
      <div style="font-size:11px;color:var(--gold);text-transform:uppercase;letter-spacing:0.08em;">TASK</div>
      <div class="challenge-question" style="margin-bottom:6px;">${L.instruction}</div>
      <div class="challenge-hint">💡 ${L.hint}</div>
    </div>
    <div class="flex-playground" id="flexBox" style="${L.tall ? 'min-height:220px;align-items:flex-start;' : ''}">
      ${frogsHtml}
    </div>
    <div class="input-area">
      <div style="font-size:12px;color:var(--sage);font-family:'Fira Code',monospace;">.container {</div>
      <input type="text" id="flexInput" class="code-input" placeholder="justify-content: center;" style="margin-left:12px;">
      <div style="font-size:12px;color:var(--sage);font-family:'Fira Code',monospace;">}</div>
      <button class="submit-btn" onclick="checkFlex()">✓ Apply CSS</button>
    </div>
    <div id="flexFb"></div>
  `;
  const input = document.getElementById('flexInput');
  input.focus();
  input.addEventListener('input', () => applyLiveFlex(input.value));
  input.addEventListener('keydown', e => { if (e.key === 'Enter') checkFlex(); });
}

function applyLiveFlex(css) {
  const box = document.getElementById('flexBox');
  if (!box) return;
  box.querySelectorAll('.frog-item').forEach(f => f.classList.add('jump'));
  setTimeout(() => box.querySelectorAll('.frog-item').forEach(f => f.classList.remove('jump')), 700);
  box.style.display = 'flex';
  css.split(';').forEach(rule => {
    const [p, v] = rule.split(':').map(s => s && s.trim());
    if (p && v) {
      const camel = p.replace(/-([a-z])/g, g => g[1].toUpperCase());
      try { box.style[camel] = v; } catch (e) {}
    }
  });
}

function checkFlex() {
  const L = gameData.flexLevels[gameData.currentLevel];
  const val = document.getElementById('flexInput').value.trim().toLowerCase();
  let ok = false;
  if (L.both) {
    ok = val.includes('justify-content') && val.includes(L.j) && val.includes('align-items') && val.includes(L.a);
  } else {
    ok = val.includes(L.property.replace(/([A-Z])/g, '-$1').toLowerCase()) && val.includes(L.value);
  }
  const fb = document.getElementById('flexFb');
  if (ok) {
    gameData.correctCount++;
    score += 10;
    updateStats();
    applyLiveFlex(L.answer);
    fb.innerHTML = '<div class="feedback correct">✓ Frogs landed! +10</div>';
    setTimeout(() => {
      gameData.currentLevel++;
      renderFlexLevel();
    }, 1600);
  } else {
    fb.innerHTML = `<div class="feedback wrong">✗ Try again<br><small>${L.answer}</small></div>`;
  }
}

function showFlexResults() {
  const total = gameData.flexLevels.length || 1;
  const pct = Math.round((gameData.correctCount / total) * 100);
  const passed = pct >= 70;
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:64px;">🐸</div>
      <div class="challenge-question">${passed ? '✓ Level passed!' : '✗ Keep practicing'}</div>
      <div style="font-size:48px;color:var(--gold);font-weight:700;">${pct}%</div>
      <div class="challenge-hint">${gameData.correctCount}/${total} · Level ${level}</div>
      <button class="submit-btn" style="margin-top:16px;" onclick="nextFlexLevel(${passed})">${passed ? 'Next Level →' : 'Try Again →'}</button>
    </div>
  `;
}
function nextFlexLevel(passed) {
  if (passed) { level++; gameData.keepScore = true; }
  else score = 0;
  loadFlexboxChallenge();
}

/* ========== 5. GRID GARDEN ========== */
function loadGridGarden() {
  gameTitle.innerHTML = '🪴 Grid <span>Garden</span>';
  currentTopic.textContent = `Level ${level} · Place items with CSS Grid`;
  const easyGrid = [
    { instruction: 'Make a 3-column grid', hint: 'grid-template-columns', answer: 'grid-template-columns: 1fr 1fr 1fr;', check: (s) => s.includes('grid-template-columns') && (s.includes('1fr') || s.includes('repeat')), difficulty: 1 },
    { instruction: 'Set gap between cells', hint: 'gap or grid-gap', answer: 'gap: 16px;', check: (s) => s.includes('gap'), difficulty: 1 },
    { instruction: 'Make a 2-column grid', hint: 'grid-template-columns: 1fr 1fr', answer: 'grid-template-columns: 1fr 1fr;', check: (s) => s.includes('grid-template-columns'), difficulty: 1 }
  ];
  const medGrid = [
    { instruction: 'Make a 2-row grid with equal rows', hint: 'grid-template-rows', answer: 'grid-template-rows: 1fr 1fr;', check: (s) => s.includes('grid-template-rows'), difficulty: 2 },
    { instruction: 'Place item in column 2', hint: 'grid-column', answer: 'grid-column: 2;', check: (s) => s.includes('grid-column'), difficulty: 2 },
    { instruction: 'Use repeat for 4 columns', hint: 'repeat(4, 1fr)', answer: 'grid-template-columns: repeat(4, 1fr);', check: (s) => s.includes('repeat') || (s.includes('grid-template-columns') && s.includes('1fr')), difficulty: 2 }
  ];
  const hardGrid = [
    { instruction: 'Span 2 columns', hint: 'grid-column: span 2', answer: 'grid-column: span 2;', check: (s) => s.includes('grid-column') && s.includes('span'), difficulty: 3 },
    { instruction: 'Center content in a cell', hint: 'place-items or justify/align', answer: 'place-items: center;', check: (s) => s.includes('place-items') || s.includes('justify-items') || s.includes('align-items'), difficulty: 3 },
    { instruction: 'Named areas (concept)', hint: 'grid-template-areas', answer: 'grid-template-areas: "a b";', check: (s) => s.includes('grid-template-areas') || s.includes('areas'), difficulty: 3 }
  ];
  let pool;
  if (level === 1) pool = shuffle(easyGrid);
  else if (level === 2) pool = shuffle([...medGrid, ...shuffle(easyGrid).slice(0, 1)]);
  else pool = shuffle([...hardGrid, ...shuffle(medGrid).slice(0, 2)]);
  gameData.gridLevels = pool.slice(0, level === 1 ? 3 : level === 2 ? 4 : 5);
  gameData.currentLevel = 0;
  gameData.correctCount = 0;
  if (!gameData.keepScore) score = 0;
  gameData.keepScore = false;
  updateStats();
  renderGridLevel();
}

function renderGridLevel() {
  if (gameData.currentLevel >= gameData.gridLevels.length) {
    showGridResults();
    return;
  }
  const L = gameData.gridLevels[gameData.currentLevel];
  const progress = Math.round((gameData.currentLevel / gameData.gridLevels.length) * 100);
  gameArea.innerHTML = `
    <div style="padding:14px 18px;background:rgba(10,22,15,0.85);border-radius:12px;border:1px solid var(--glass-line);">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <div><div style="font-size:10px;color:var(--sage);">LEVEL</div><div style="font-size:18px;color:var(--gold);font-weight:700;">${gameData.currentLevel + 1} / ${gameData.gridLevels.length}</div></div>
        <div><div style="font-size:10px;color:var(--sage);">SCORE</div><div style="font-size:18px;color:var(--success);font-weight:700;">${score}</div></div>
      </div>
      <div style="height:6px;background:rgba(0,0,0,0.3);border-radius:8px;overflow:hidden;"><div style="height:100%;width:${progress}%;background:linear-gradient(90deg,var(--gold),var(--success));"></div></div>
    </div>
    <div class="challenge-card">
      <div style="font-size:11px;color:var(--gold);text-transform:uppercase;letter-spacing:0.08em;">TASK</div>
      <div class="challenge-question" style="margin-bottom:6px;">${L.instruction}</div>
      <div class="challenge-hint">💡 ${L.hint}</div>
    </div>
    <div class="grid-playground" id="gridBox">
      <div class="grid-cell">🌱</div>
      <div class="grid-cell">🪴</div>
      <div class="grid-cell">🌿</div>
      <div class="grid-cell">🍃</div>
      <div class="grid-cell">🌾</div>
      <div class="grid-cell">🌻</div>
    </div>
    <div class="input-area">
      <div style="font-size:12px;color:var(--sage);font-family:'Fira Code',monospace;">.garden {</div>
      <input type="text" id="gridInput" class="code-input" placeholder="display: grid; grid-template-columns: 1fr 1fr 1fr;" style="margin-left:12px;">
      <div style="font-size:12px;color:var(--sage);font-family:'Fira Code',monospace;">}</div>
      <button class="submit-btn" onclick="checkGrid()">✓ Apply Grid</button>
    </div>
    <div id="gridFb"></div>
  `;
  const input = document.getElementById('gridInput');
  input.focus();
  input.addEventListener('input', () => {
    const box = document.getElementById('gridBox');
    if (!box) return;
    box.style.display = 'grid';
    input.value.split(';').forEach(rule => {
      const [p, v] = rule.split(':').map(s => s && s.trim());
      if (p && v) {
        const camel = p.replace(/-([a-z])/g, g => g[1].toUpperCase());
        try { box.style[camel] = v; } catch (e) {}
      }
    });
  });
  input.addEventListener('keydown', e => { if (e.key === 'Enter') checkGrid(); });
}

function checkGrid() {
  const L = gameData.gridLevels[gameData.currentLevel];
  const val = document.getElementById('gridInput').value.trim().toLowerCase();
  const ok = L.check(val);
  const fb = document.getElementById('gridFb');
  if (ok) {
    gameData.correctCount++;
    score += 12;
    updateStats();
    fb.innerHTML = '<div class="feedback correct">✓ Grid looks good! +12</div>';
    setTimeout(() => {
      gameData.currentLevel++;
      renderGridLevel();
    }, 1400);
  } else {
    fb.innerHTML = `<div class="feedback wrong">✗ Not quite<br><small>${L.answer}</small></div>`;
  }
}

function showGridResults() {
  const total = gameData.gridLevels.length || 1;
  const pct = Math.round((gameData.correctCount / total) * 100);
  const passed = pct >= 70;
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:64px;">🪴</div>
      <div class="challenge-question">${passed ? '✓ Level passed!' : '✗ Keep practicing'}</div>
      <div style="font-size:48px;color:var(--gold);font-weight:700;">${pct}%</div>
      <div class="challenge-hint">${gameData.correctCount}/${total} · Level ${level}</div>
      <button class="submit-btn" style="margin-top:16px;" onclick="nextGridLevel(${passed})">${passed ? 'Next Level →' : 'Try Again →'}</button>
    </div>
  `;
}
function nextGridLevel(passed) {
  if (passed) { level++; gameData.keepScore = true; }
  else score = 0;
  loadGridGarden();
}

/* ========== 6. SPECIFICITY DUEL ========== */

function loadSpecificityDuel() {
  gameTitle.innerHTML = '⚔️ Specificity <span>Duel</span>';
  currentTopic.textContent = `Level ${level} · Which selector wins?`;
  const allSpec = [
    {
      question: 'Which rule wins for <code>&lt;p class="note"&gt;</code>?',
      options: [
        { sel: 'p { color: red; }', score: '0,0,1' },
        { sel: '.note { color: blue; }', score: '0,1,0' },
        { sel: 'p.note { color: green; }', score: '0,1,1' }
      ],
      winner: 2,
      explanation: 'p.note (0,1,1) beats .note (0,1,0) and p (0,0,1).',
      difficulty: 1
    },
    {
      question: 'Which has higher specificity?',
      options: [
        { sel: '#header', score: '1,0,0' },
        { sel: '.nav .link', score: '0,2,0' },
        { sel: 'div.nav a', score: '0,1,2' }
      ],
      winner: 0,
      explanation: 'ID (#header = 1,0,0) beats any number of classes/elements under normal rules.',
      difficulty: 1
    },
    {
      question: 'For <code>&lt;a id="home" class="btn"&gt;</code>, which wins?',
      options: [
        { sel: 'a.btn', score: '0,1,1' },
        { sel: '#home', score: '1,0,0' },
        { sel: '.btn', score: '0,1,0' }
      ],
      winner: 1,
      explanation: '#home has the highest specificity.',
      difficulty: 2
    },
    {
      question: 'Inline style vs class — who wins?',
      options: [
        { sel: 'style="color:red"', score: '1,0,0,0 (inline)' },
        { sel: '.text { color: blue; }', score: '0,1,0' },
        { sel: 'p { color: green; }', score: '0,0,1' }
      ],
      winner: 0,
      explanation: 'Inline styles beat classes and elements (unless !important).',
      difficulty: 2
    },
    {
      question: 'Two same-specificity rules — who wins?',
      options: [
        { sel: 'First in stylesheet', score: 'order' },
        { sel: 'Last in stylesheet', score: 'order' },
        { sel: 'Always the ID', score: 'n/a' }
      ],
      winner: 1,
      explanation: 'When specificity is equal, the last rule in the source order wins.',
      difficulty: 2
    },
    {
      question: 'With !important on a class vs normal ID?',
      options: [
        { sel: '.btn { color: red !important; }', score: '0,1,0 + !important' },
        { sel: '#main { color: blue; }', score: '1,0,0' },
        { sel: 'button { color: green; }', score: '0,0,1' }
      ],
      winner: 0,
      explanation: '!important overrides normal specificity (except another !important with higher specificity).',
      difficulty: 3
    },
    {
      question: 'Universal * vs element p?',
      options: [
        { sel: '* { color: red; }', score: '0,0,0' },
        { sel: 'p { color: blue; }', score: '0,0,1' },
        { sel: 'They tie', score: '—' }
      ],
      winner: 1,
      explanation: 'Element (0,0,1) beats universal (0,0,0).',
      difficulty: 3
    }
  ];
  let pool;
  if (level === 1) pool = shuffle(allSpec.filter(x => x.difficulty === 1));
  else if (level === 2) pool = shuffle(allSpec.filter(x => x.difficulty <= 2));
  else pool = shuffle(allSpec);
  // Fix winner indices after option shuffle? Don't shuffle options for specificity - order maps to winner index
  gameData.specLevels = pool.slice(0, level === 1 ? 3 : level === 2 ? 4 : 5);
  gameData.currentLevel = 0;
  gameData.correctCount = 0;
  if (!gameData.keepScore) score = 0;
  gameData.keepScore = false;
  updateStats();
  renderSpecLevel();
}

function renderSpecLevel() {
  if (gameData.currentLevel >= gameData.specLevels.length) {
    showSpecResults();
    return;
  }
  const L = gameData.specLevels[gameData.currentLevel];
  const progress = Math.round((gameData.currentLevel / gameData.specLevels.length) * 100);
  gameArea.innerHTML = `
    <div style="padding:14px 18px;background:rgba(10,22,15,0.85);border-radius:12px;border:1px solid var(--glass-line);">
      <div style="display:flex;justify-content:space-between;margin-bottom:8px;">
        <div><div style="font-size:10px;color:var(--sage);">ROUND</div><div style="font-size:18px;color:var(--gold);font-weight:700;">${gameData.currentLevel + 1} / ${gameData.specLevels.length}</div></div>
        <div><div style="font-size:10px;color:var(--sage);">SCORE</div><div style="font-size:18px;color:var(--success);font-weight:700;">${score}</div></div>
      </div>
      <div style="height:6px;background:rgba(0,0,0,0.3);border-radius:8px;overflow:hidden;"><div style="height:100%;width:${progress}%;background:linear-gradient(90deg,var(--gold),var(--success));"></div></div>
    </div>
    <div class="challenge-card">
      <div class="challenge-question">${L.question}</div>
      <div class="challenge-hint">Click the selector that wins</div>
    </div>
    <div class="spec-bars" id="specOpts"></div>
    <div id="specFb"></div>
  `;
  const div = document.getElementById('specOpts');
  L.options.forEach((o, i) => {
    const b = document.createElement('div');
    b.className = 'spec-bar';
    b.innerHTML = `<div>${o.sel}</div><div style="font-size:11px;color:var(--sage);margin-top:4px;">${o.score}</div>`;
    b.onclick = () => {
      document.querySelectorAll('.spec-bar').forEach(x => x.style.pointerEvents = 'none');
      const fb = document.getElementById('specFb');
      if (i === L.winner) {
        b.classList.add('winner');
        gameData.correctCount++;
        score += 15;
        updateStats();
        fb.innerHTML = `<div class="feedback correct">✓ Correct! +15<br><small>${L.explanation}</small></div>`;
      } else {
        b.classList.add('wrong');
        document.querySelectorAll('.spec-bar')[L.winner].classList.add('winner');
        fb.innerHTML = `<div class="feedback wrong">✗ Wrong<br><small>${L.explanation}</small></div>`;
      }
      setTimeout(() => {
        gameData.currentLevel++;
        renderSpecLevel();
      }, 2200);
    };
    div.appendChild(b);
  });
}

function showSpecResults() {
  const total = gameData.specLevels.length || 1;
  const pct = Math.round((gameData.correctCount / total) * 100);
  const passed = pct >= 70;
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:64px;">⚔️</div>
      <div class="challenge-question">${passed ? '✓ Level passed!' : '✗ Keep practicing'}</div>
      <div style="font-size:48px;color:var(--gold);font-weight:700;">${pct}%</div>
      <div class="challenge-hint">${gameData.correctCount}/${total} · Level ${level}</div>
      <button class="submit-btn" style="margin-top:16px;" onclick="nextSpecLevel(${passed})">${passed ? 'Next Level →' : 'Try Again →'}</button>
    </div>
  `;
}
function nextSpecLevel(passed) {
  if (passed) { level++; gameData.keepScore = true; }
  else score = 0;
  loadSpecificityDuel();
}

/* ========== 8. FINAL TEST ========== */
function loadFinalTest() {
  gameTitle.innerHTML = '🏆 Final <span>Challenge</span>';
  currentTopic.textContent = 'Mixed advanced CSS quiz';
  const finalQ = [
    { q: 'What does box-sizing: border-box do?', options: ['Ignores border', 'Includes padding & border in width/height', 'Removes margin', 'Only affects flex'], correct: 1, explanation: 'border-box makes sizing more predictable for components.' },
    { q: 'Best practice for design tokens?', options: ['Hardcode hex everywhere', 'Use :root custom properties', 'Only use Tailwind', 'Inline styles'], correct: 1, explanation: 'Tokens in :root give a single source of truth.' },
    { q: 'What is a cascade layer used for?', options: ['Animations only', 'Explicit cascade order (reset, base, components…)', 'Media queries', 'Grid only'], correct: 1, explanation: '@layer reduces specificity wars.' },
    { q: 'Which combinator is the general sibling?', options: ['>', '+', '~', ' '], correct: 2, explanation: '~ selects later siblings of the same parent.' },
    { q: 'How do you define a keyframe animation?', options: ['@media', '@keyframes', '@import', '@font-face'], correct: 1, explanation: '@keyframes name { ... }' },
    { q: 'What does place-items: center do on a grid?', options: ['Centers the grid itself', 'Centers items in their cells', 'Adds gap', 'Changes columns'], correct: 1, explanation: 'Shorthand for justify-items + align-items.' },
    { q: 'Semantic token vs raw palette?', options: ['Same thing', 'Semantic = role (action, text); palette = raw colors', 'Only used in JS', 'Deprecated'], correct: 1, explanation: 'Components should use semantic tokens.' },
    { q: 'What is margin collapsing?', options: ['Margins never add', 'Vertical margins of blocks can combine', 'Only flex collapses', 'Border collapses'], correct: 1, explanation: 'Adjacent vertical margins can collapse into one.' },
    { q: 'Preferred way to add CSS for maintainability?', options: ['Inline only', 'External stylesheet', 'Only internal <style>', 'JS style'], correct: 1, explanation: 'External CSS is reusable and cacheable.' },
    { q: 'What does inherit do?', options: ['Resets to initial', 'Takes parent computed value', 'Removes property', 'Only works on color'], correct: 1, explanation: 'inherit forces the parent’s value.' }
  ];
  // Always shuffle questions and option order each run
  gameData.questions = shuffle(finalQ).map(q => {
    const opts = shuffle(q.options.map((o, i) => ({ o, i })));
    const correctText = q.options[q.correct];
    return {
      ...q,
      options: opts.map(x => x.o),
      correct: opts.findIndex(x => x.o === correctText)
    };
  });
  gameData.currentQuestion = 0;
  gameData.answers = [];
  gameData.correctAnswers = 0;
  gameData.totalQuestions = gameData.questions.length;
  // Final challenge stays at high difficulty; pass is for "mastery" message only
  if (level < 3) level = 3;
  updateStats();
  startTimer(Math.max(90, 160 - (level - 3) * 10), showFinalResults);
  renderFinalQuestion();
}

function renderFinalQuestion() {
  const q = gameData.questions[gameData.currentQuestion];
  gameArea.innerHTML = `
    <div class="challenge-card">
      <div style="text-align:center;margin-bottom:12px;"><div class="test-progress" id="finalProg"></div></div>
      <div style="font-size:13px;color:var(--sage);margin-bottom:8px;">Question ${gameData.currentQuestion + 1} of ${gameData.totalQuestions}</div>
      <div class="challenge-question">${q.q}</div>
    </div>
    <div class="options-list" id="finalOpts"></div>
    <div id="finalFb"></div>
  `;
  const prog = document.getElementById('finalProg');
  gameData.questions.forEach((_, i) => {
    const d = document.createElement('div');
    d.className = 'progress-dot';
    if (i < gameData.currentQuestion) d.classList.add(gameData.answers[i] === gameData.questions[i].correct ? 'correct' : 'wrong');
    if (i === gameData.currentQuestion) d.classList.add('current');
    prog.appendChild(d);
  });
  const opts = document.getElementById('finalOpts');
  q.options.forEach((o, i) => {
    const b = document.createElement('button');
    b.className = 'option-btn';
    b.textContent = o;
    b.onclick = () => {
      gameData.answers[gameData.currentQuestion] = i;
      const fb = document.getElementById('finalFb');
      const ok = i === q.correct;
      if (ok) {
        gameData.correctAnswers++;
        score += 15;
        updateStats();
        fb.innerHTML = `<div class="feedback correct">✓ +15<br><small>${q.explanation}</small></div>`;
      } else {
        fb.innerHTML = `<div class="feedback wrong">✗ ${q.options[q.correct]}<br><small>${q.explanation}</small></div>`;
      }
      document.querySelectorAll('.option-btn').forEach(x => { x.disabled = true; x.style.opacity = '0.65'; });
      setTimeout(() => {
        gameData.currentQuestion++;
        if (gameData.currentQuestion < gameData.questions.length) renderFinalQuestion();
        else { stopTimer(); showFinalResults(); }
      }, 2000);
    };
    opts.appendChild(b);
  });
}

function showFinalResults() {
  const pct = Math.round((gameData.correctAnswers / gameData.totalQuestions) * 100);
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:72px;">${pct >= 80 ? '🏆' : pct >= 60 ? '🎖️' : '📖'}</div>
      <div class="challenge-question">${pct >= 80 ? 'CSS Professional!' : pct >= 60 ? 'Solid Intermediate' : 'Keep studying the guides'}</div>
      <div style="font-size:56px;color:var(--gold);font-weight:700;">${pct}%</div>
      <div class="challenge-hint" style="margin-bottom:16px;">${gameData.correctAnswers} / ${gameData.totalQuestions} · Score ${score}</div>
      <button class="submit-btn" onclick="loadFinalTest()">Try again</button>
    </div>
  `;
}

/* ========== 8. ANIMATION STUDIO (final) ========== */
function loadAnimationStudio() {
  gameTitle.innerHTML = '🎬 Animation <span>Studio</span>';
  currentTopic.textContent = `Level ${level} · Code on the left · Live preview on the right`;

  const pool = [
    { instruction: 'Make the box spin forever', hint: 'Use animation with spin, a duration, linear, and infinite.', answer: 'animation: spin 1s linear infinite;', applyClass: 'spin', check: s => s.includes('animation') && s.includes('infinite') && (s.includes('spin') || s.includes('linear')), difficulty: 1 },
    { instruction: 'Bounce the box up and down forever', hint: 'animation: bounce 0.8s ease infinite', answer: 'animation: bounce 0.8s ease infinite;', applyClass: 'bounce', check: s => s.includes('animation') && s.includes('bounce') && s.includes('infinite'), difficulty: 1 },
    { instruction: 'Add a smooth transition for all changes', hint: 'transition: all 0.3s ease', answer: 'transition: all 0.3s ease;', applyClass: 'pulse-glow', check: s => s.includes('transition'), difficulty: 1 },
    { instruction: 'Slide the box left and right', hint: 'animation: slide 1s ease infinite', answer: 'animation: slide 1s ease infinite;', applyClass: 'slide', check: s => s.includes('animation') && (s.includes('slide') || s.includes('infinite')), difficulty: 2 },
    { instruction: 'Flip the box on the Y axis', hint: 'animation: flip 1s ease infinite', answer: 'animation: flip 1s ease infinite;', applyClass: 'flip', check: s => s.includes('animation') && (s.includes('flip') || s.includes('infinite')), difficulty: 2 },
    { instruction: 'Wobble the box', hint: 'animation: wobble 0.8s ease infinite', answer: 'animation: wobble 0.8s ease infinite;', applyClass: 'wobble', check: s => s.includes('animation') && (s.includes('wobble') || s.includes('infinite')), difficulty: 2 },
    { instruction: 'Grow and shrink the box', hint: 'animation: grow 1s ease infinite', answer: 'animation: grow 1s ease infinite;', applyClass: 'grow', check: s => s.includes('animation') && (s.includes('grow') || s.includes('infinite')), difficulty: 2 },
    { instruction: 'Fade pulse (opacity + scale)', hint: 'animation: fade-pulse 1.2s ease infinite', answer: 'animation: fade-pulse 1.2s ease infinite;', applyClass: 'fade-pulse', check: s => s.includes('animation') && (s.includes('fade') || s.includes('pulse')), difficulty: 3 },
    { instruction: 'Spin with linear timing and infinite loop', hint: 'Must include both linear and infinite', answer: 'animation: spin 1.2s linear infinite;', applyClass: 'spin', check: s => s.includes('animation') && s.includes('linear') && s.includes('infinite'), difficulty: 3 },
    { instruction: 'Transition only transform (not all)', hint: 'transition: transform 0.4s ease', answer: 'transition: transform 0.4s ease;', applyClass: 'pulse-glow', check: s => s.includes('transition') && s.includes('transform'), difficulty: 3 }
  ];

  let filtered;
  if (level === 1) filtered = pool.filter(x => x.difficulty === 1);
  else if (level === 2) filtered = pool.filter(x => x.difficulty <= 2);
  else filtered = pool.filter(x => x.difficulty >= 2);

  gameData.studioLevels = shuffle(filtered).slice(0, level === 1 ? 3 : level === 2 ? 4 : 5);
  gameData.currentLevel = 0;
  gameData.correctCount = 0;
  if (!gameData.keepScore) score = 0;
  gameData.keepScore = false;
  updateStats();
  renderStudioLevel();
}

function renderStudioLevel() {
  if (gameData.currentLevel >= gameData.studioLevels.length) {
    showStudioResults();
    return;
  }
  const L = gameData.studioLevels[gameData.currentLevel];
  const progress = Math.round((gameData.currentLevel / gameData.studioLevels.length) * 100);
  const diffLabel = L.difficulty === 1 ? 'Easy' : L.difficulty === 2 ? 'Medium' : 'Hard';

  gameArea.innerHTML = `
    <div style="padding:12px 16px;background:rgba(10,22,15,0.85);border-radius:12px;border:1px solid var(--glass-line);">
      <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;flex-wrap:wrap;gap:8px;">
        <div><div style="font-size:10px;color:var(--sage);">ROUND</div><div style="font-size:18px;color:var(--gold);font-weight:700;">${gameData.currentLevel + 1} / ${gameData.studioLevels.length}</div></div>
        <div style="font-size:12px;color:var(--gold);padding:4px 12px;border:1px solid var(--gold);border-radius:999px;">${diffLabel} · Level ${level}</div>
        <div><div style="font-size:10px;color:var(--sage);">SCORE</div><div style="font-size:18px;color:var(--success);font-weight:700;">${score}</div></div>
      </div>
      <div style="height:6px;background:rgba(0,0,0,0.3);border-radius:8px;overflow:hidden;"><div style="height:100%;width:${progress}%;background:linear-gradient(90deg,var(--gold),var(--success));"></div></div>
    </div>

    <div class="challenge-card">
      <div style="font-size:11px;color:var(--gold);text-transform:uppercase;letter-spacing:0.08em;">TASK</div>
      <div class="challenge-question" style="margin-bottom:0;">${L.instruction}</div>
    </div>

    <div class="studio-layout">
      <div class="studio-panel">
        <div class="studio-panel-header">
          <div class="studio-dots"><span class="r"></span><span class="y"></span><span class="g"></span></div>
          styles.css — VS Code
        </div>
        <textarea id="studioEditor" class="studio-editor" spellcheck="false" placeholder=".box {&#10;  /* type your CSS here */&#10;}"></textarea>
      </div>
      <div class="studio-panel">
        <div class="studio-panel-header">Live preview</div>
        <div class="studio-preview">
          <div class="studio-preview-label">localhost preview</div>
          <div class="studio-box" id="studioBox"></div>
        </div>
      </div>
    </div>

    <div class="studio-actions">
      <button class="submit-btn" onclick="checkStudio()">✓ Run &amp; Check</button>
      <button class="submit-btn" style="background:rgba(217,123,106,0.25);border:1px solid var(--error);" onclick="showStudioHint()">💡 Hint</button>
    </div>
    <div id="studioFb"></div>
  `;

  const editor = document.getElementById('studioEditor');
  editor.value = '.box {\n  \n}';
  editor.focus();
  // Place cursor inside braces
  setTimeout(() => {
    const pos = editor.value.indexOf('\n  ') + 3;
    editor.setSelectionRange(pos, pos);
  }, 50);

  editor.addEventListener('input', () => applyStudioLive(editor.value));
  editor.addEventListener('keydown', e => {
    if (e.key === 'Tab') {
      e.preventDefault();
      const start = editor.selectionStart;
      editor.value = editor.value.slice(0, start) + '  ' + editor.value.slice(editor.selectionEnd);
      editor.selectionStart = editor.selectionEnd = start + 2;
    }
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') checkStudio();
  });
}

function applyStudioLive(cssText) {
  const box = document.getElementById('studioBox');
  if (!box) return;
  // Reset classes
  box.className = 'studio-box';
  box.style.cssText = '';
  const inner = cssText.replace(/\.box\s*\{/, '').replace(/\}\s*$/, '');
  const rules = inner.split(';').map(r => r.trim()).filter(Boolean);
  const classMap = {
    spin: 'spin', bounce: 'bounce', 'pulse-glow': 'pulse-glow', slide: 'slide',
    flip: 'flip', wobble: 'wobble', grow: 'grow', 'fade-pulse': 'fade-pulse'
  };
  rules.forEach(rule => {
    const [prop, val] = rule.split(':').map(s => s && s.trim());
    if (!prop || !val) return;
    if (prop === 'animation' || prop === 'animation-name') {
      for (const key of Object.keys(classMap)) {
        if (val.toLowerCase().includes(key.replace('-', '')) || val.toLowerCase().includes(key)) {
          box.classList.add(classMap[key]);
          // still apply via style for duration etc if needed
          break;
        }
      }
      // Also try direct style
      try { box.style.animation = val; } catch (e) {}
    } else if (prop === 'transition') {
      try { box.style.transition = val; box.classList.add('pulse-glow'); } catch (e) {}
    } else {
      const camel = prop.replace(/-([a-z])/g, g => g[1].toUpperCase());
      try { box.style[camel] = val; } catch (e) {}
    }
  });
}

function checkStudio() {
  const L = gameData.studioLevels[gameData.currentLevel];
  const val = document.getElementById('studioEditor').value.trim().toLowerCase();
  const ok = L.check(val);
  const fb = document.getElementById('studioFb');
  const box = document.getElementById('studioBox');

  if (ok) {
    gameData.correctCount++;
    const pts = 10 + L.difficulty * 5;
    score += pts;
    updateStats();
    if (L.applyClass) {
      box.className = 'studio-box ' + L.applyClass;
    }
    fb.innerHTML = `<div class="feedback correct">✓ Perfect! Preview looks right · +${pts}</div>`;
    setTimeout(() => {
      gameData.currentLevel++;
      renderStudioLevel();
    }, 1600);
  } else {
    // Show dark overlay with running animation + correct code
    showStudioHint(true);
    fb.innerHTML = `<div class="feedback wrong">✗ Not quite — check the hint overlay</div>`;
  }
}

function showStudioHint(fromWrong) {
  const L = gameData.studioLevels[gameData.currentLevel];
  // Remove existing overlay if any
  const old = document.getElementById('hintOverlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'hintOverlay';
  overlay.className = 'hint-overlay';
  overlay.innerHTML = `
    <div class="hint-box">
      <button class="hint-close" id="hintClose" aria-label="Close">✕</button>
      <div class="hint-title">${fromWrong ? 'Not quite right' : 'Hint'}</div>
      <div class="hint-text">${L.hint}</div>
      <div class="hint-preview ${L.applyClass || 'pulse-glow'}" id="hintPreviewBox"></div>
      <div class="hint-code-label">Correct code</div>
      <div class="hint-code">.box {\n  ${L.answer}\n}</div>
    </div>
  `;
  document.body.appendChild(overlay);

  // Apply animation class to preview in overlay (reuse .anim-demo keyframes via studio-box classes)
  const prev = document.getElementById('hintPreviewBox');
  if (L.applyClass) {
    prev.classList.add(L.applyClass);
    // Map to anim-demo classes by copying animation from existing keyframes
    prev.style.animation = getComputedStyle(document.querySelector('.anim-demo') || document.body).animation;
    // Explicitly set known animations
    const animMap = {
      spin: 'spinBox 1.2s linear infinite',
      bounce: 'bounceBox 0.8s ease infinite',
      'pulse-glow': 'pulseGlow 1s ease infinite',
      slide: 'slideBox 1s ease infinite',
      flip: 'flipBox 1s ease infinite',
      wobble: 'wobbleBox 0.8s ease infinite',
      grow: 'growBox 1s ease infinite',
      'fade-pulse': 'fadePulse 1.2s ease infinite'
    };
    if (animMap[L.applyClass]) prev.style.animation = animMap[L.applyClass];
  }

  const close = () => overlay.remove();
  document.getElementById('hintClose').onclick = close;
  overlay.addEventListener('click', e => { if (e.target === overlay) close(); });
}

function showStudioResults() {
  const total = gameData.studioLevels.length || 1;
  const pct = Math.round((gameData.correctCount / total) * 100);
  const passed = pct >= 70;
  gameArea.innerHTML = `
    <div class="challenge-card" style="text-align:center;">
      <div style="font-size:64px;">🎬</div>
      <div class="challenge-question">${passed ? '✓ Level passed!' : '✗ Keep coding animations'}</div>
      <div style="font-size:48px;color:var(--gold);font-weight:700;">${pct}%</div>
      <div class="challenge-hint">${gameData.correctCount}/${total} · Level ${level} · Score ${score}</div>
      <button class="submit-btn" style="margin-top:16px;" onclick="nextStudioLevel(${passed})">${passed ? 'Next Level →' : 'Try Again →'}</button>
    </div>
  `;
}
function nextStudioLevel(passed) {
  if (passed) { level++; gameData.keepScore = true; }
  else score = 0;
  loadAnimationStudio();
}

/* Init */
loadGame('css-quiz');