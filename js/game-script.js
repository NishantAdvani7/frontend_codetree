// Game State
let currentGame = 'html-quiz';
let score = 0;
let level = 1;
let timer = 30;
let timerInterval = null;
let gameData = {};

// DOM Elements
const drawer = document.getElementById('conceptDrawer');
const drawerToggle = document.getElementById('drawerToggle');
const closeDrawer = document.getElementById('closeDrawer');
const gameArea = document.getElementById('gameArea');
const gameTitle = document.getElementById('gameTitle');
const currentTopic = document.getElementById('currentTopic');
const conceptItems = document.querySelectorAll('.concept-item');

// Drawer Controls
drawerToggle.addEventListener('click', () => drawer.classList.add('open'));
closeDrawer.addEventListener('click', () => drawer.classList.remove('open'));
document.addEventListener('click', (e) => {
    if (!drawer.contains(e.target) && !drawerToggle.contains(e.target)) {
        drawer.classList.remove('open');
    }
});

// Game Selection
conceptItems.forEach(item => {
    item.addEventListener('click', () => {
        conceptItems.forEach(i => i.classList.remove('active'));
        item.classList.add('active');
        
        currentGame = item.dataset.game;
        drawer.classList.remove('open');
        
        loadGame(currentGame);
    });
});

// Update Stats
function updateStats() {
    document.getElementById('score').textContent = score;
    document.getElementById('level').textContent = level;
    document.getElementById('timer').textContent = timer;
    
    if (timer <= 10) {
        document.getElementById('timer').classList.add('timer-warning');
    } else {
        document.getElementById('timer').classList.remove('timer-warning');
    }
}

// Start Timer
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

// Stop Timer
function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Load Game
function loadGame(gameType) {
    stopTimer();
    score = 0;
    timer = 30;
    updateStats();
    
    switch(gameType) {
        case 'html-quiz':
            loadHTMLQuiz();
            break;
        case 'speed-typer':
            loadSpeedTyper();
            break;
        case 'match-master':
            loadMatchMaster();
            break;
        case 'code-breaker':
            loadCodeBreaker();
            break;
        case 'drag-drop':
            loadDragDrop();
            break;
        case 'final-test':
            loadFinalTest();
            break;
    }
}

// ===== GAME 1: HTML QUIZ MASTER (Replaces Tag Shooter) =====
function loadHTMLQuiz() {
    gameTitle.innerHTML = '🧠 HTML <span>Quiz</span> Master';
    currentTopic.textContent = 'Answer Questions & Level Up!';
    
    // Comprehensive HTML Questions Pool
    const easyQuestions = [
        {
            q: 'What does HTML stand for?',
            options: ['Hyper Text Markup Language', 'High Tech Modern Language', 'Home Tool Markup Language', 'Hyperlinks Text Mark Language'],
            correct: 0,
            explanation: 'HTML stands for Hyper Text Markup Language - it\'s the standard markup language for web pages.'
        },
        {
            q: 'Which tag is used to create a paragraph?',
            options: ['<p>', '<para>', '<paragraph>', '<pg>'],
            correct: 0,
            explanation: 'The <p> tag defines a paragraph in HTML.'
        },
        {
            q: 'What is the correct tag for the largest heading?',
            options: ['<h6>', '<h1>', '<head>', '<heading>'],
            correct: 1,
            explanation: '<h1> creates the largest heading. Headings range from <h1> (largest) to <h6> (smallest).'
        },
        {
            q: 'Which tag is used to create a line break?',
            options: ['<break>', '<br>', '<lb>', '<newline>'],
            correct: 1,
            explanation: 'The <br> tag inserts a single line break.'
        },
        {
            q: 'Which tag is used to create a hyperlink?',
            options: ['<link>', '<a>', '<href>', '<hyperlink>'],
            correct: 1,
            explanation: 'The <a> (anchor) tag creates hyperlinks.'
        },
        {
            q: 'What attribute is used to specify the URL in a link?',
            options: ['src', 'href', 'url', 'link'],
            correct: 1,
            explanation: 'The href attribute specifies the URL of the page the link goes to.'
        },
        {
            q: 'Which tag is used to insert an image?',
            options: ['<image>', '<img>', '<pic>', '<photo>'],
            correct: 1,
            explanation: 'The <img> tag is used to embed images in HTML.'
        },
        {
            q: 'What attribute specifies the image source?',
            options: ['href', 'link', 'src', 'source'],
            correct: 2,
            explanation: 'The src attribute specifies the path to the image.'
        },
        {
            q: 'Which tag creates an unordered list?',
            options: ['<ol>', '<ul>', '<list>', '<ulist>'],
            correct: 1,
            explanation: 'The <ul> tag creates an unordered (bulleted) list.'
        },
        {
            q: 'Which tag creates list items?',
            options: ['<item>', '<li>', '<list>', '<i>'],
            correct: 1,
            explanation: 'The <li> tag defines a list item in ordered or unordered lists.'
        }
    ];
    
    const mediumQuestions = [
        {
            q: 'Which HTML element is used to define important text?',
            options: ['<b>', '<strong>', '<important>', '<i>'],
            correct: 1,
            explanation: '<strong> indicates strong importance and is semantically meaningful.'
        },
        {
            q: 'What is the correct HTML for creating a text input field?',
            options: ['<textfield>', '<input type="text">', '<textbox>', '<text>'],
            correct: 1,
            explanation: '<input type="text"> creates a single-line text input field.'
        },
        {
            q: 'Which attribute provides alternative text for an image?',
            options: ['title', 'alt', 'text', 'description'],
            correct: 1,
            explanation: 'The alt attribute provides alternative text for accessibility.'
        },
        {
            q: 'Which tag is used to define a table row?',
            options: ['<row>', '<tr>', '<td>', '<table-row>'],
            correct: 1,
            explanation: 'The <tr> tag defines a table row.'
        },
        {
            q: 'What does the <div> element do?',
            options: ['Creates division', 'Defines a block-level container', 'Makes dividers', 'Creates divisions in text'],
            correct: 1,
            explanation: '<div> defines a division or section and is a block-level container.'
        },
        {
            q: 'Which tag defines a button?',
            options: ['<btn>', '<button>', '<input type="button">', 'Both B and C'],
            correct: 3,
            explanation: 'Both <button> and <input type="button"> create buttons.'
        },
        {
            q: 'What is the correct HTML for making a checkbox?',
            options: ['<checkbox>', '<input type="checkbox">', '<check>', '<input type="check">'],
            correct: 1,
            explanation: '<input type="checkbox"> creates a checkbox.'
        },
        {
            q: 'Which tag is used for creating a dropdown list?',
            options: ['<list>', '<dropdown>', '<select>', '<options>'],
            correct: 2,
            explanation: 'The <select> tag creates a dropdown list.'
        },
        {
            q: 'What is the purpose of the <span> element?',
            options: ['Creates space', 'Inline container', 'Spans text', 'Line separator'],
            correct: 1,
            explanation: '<span> is an inline container used to group elements for styling.'
        },
        {
            q: 'Which attribute makes an input field required?',
            options: ['required', 'mandatory', 'needed', 'must'],
            correct: 0,
            explanation: 'The required attribute makes an input field mandatory.'
        }
    ];
    
    const hardQuestions = [
        {
            q: 'Which semantic tag defines a navigation section?',
            options: ['<navigation>', '<nav>', '<menu>', '<links>'],
            correct: 1,
            explanation: 'The <nav> tag defines navigation links.'
        },
        {
            q: 'What is the purpose of the <article> tag?',
            options: ['Creates articles', 'Defines independent content', 'Makes text italic', 'Creates blog posts'],
            correct: 1,
            explanation: '<article> represents independent, self-contained content.'
        },
        {
            q: 'Which tag defines a section in a document?',
            options: ['<div>', '<section>', '<part>', '<segment>'],
            correct: 1,
            explanation: '<section> defines a thematic grouping of content.'
        },
        {
            q: 'What does the <aside> element represent?',
            options: ['Side content', 'Content indirectly related to main content', 'Sidebar', 'All of the above'],
            correct: 3,
            explanation: '<aside> represents content tangentially related to the main content.'
        },
        {
            q: 'Which attribute opens a link in a new tab?',
            options: ['newtab', 'target="_blank"', 'new="true"', 'window="new"'],
            correct: 1,
            explanation: 'target="_blank" opens the link in a new tab/window.'
        },
        {
            q: 'What is the correct HTML5 doctype?',
            options: ['<!DOCTYPE HTML>', '<!DOCTYPE html>', '<DOCTYPE>', 'Both A and B'],
            correct: 3,
            explanation: 'HTML5 doctype is case-insensitive: <!DOCTYPE html> or <!DOCTYPE HTML>.'
        },
        {
            q: 'Which tag embeds external content?',
            options: ['<embed>', '<iframe>', '<object>', 'All of the above'],
            correct: 3,
            explanation: 'All three can embed external content, each with different use cases.'
        },
        {
            q: 'What is the purpose of the data-* attribute?',
            options: ['Stores data', 'Stores custom data attributes', 'Database connection', 'Data validation'],
            correct: 1,
            explanation: 'data-* attributes store custom data private to the page.'
        },
        {
            q: 'Which input type is used for email addresses?',
            options: ['<input type="mail">', '<input type="email">', '<input type="e-mail">', '<email>'],
            correct: 1,
            explanation: '<input type="email"> validates email addresses.'
        },
        {
            q: 'What does the <meta> tag define?',
            options: ['Metadata about document', 'Meta information', 'Document properties', 'All of the above'],
            correct: 3,
            explanation: '<meta> provides metadata about the HTML document.'
        }
    ];
    
    // Select questions based on level difficulty
    let questionPool = [...easyQuestions];
    if (level >= 2) questionPool = [...questionPool, ...mediumQuestions];
    if (level >= 3) questionPool = [...questionPool, ...hardQuestions];
    
    // Shuffle and select questions
    const shuffled = questionPool.sort(() => Math.random() - 0.5);
    const questionsToAsk = level === 1 ? 5 : level === 2 ? 8 : 10;
    const selectedQuestions = shuffled.slice(0, questionsToAsk);
    
    gameData.questions = selectedQuestions;
    gameData.currentQuestion = 0;
    gameData.answers = [];
    gameData.correctAnswers = 0;
    gameData.totalQuestions = selectedQuestions.length;
    
    const timeLimit = level === 1 ? 60 : level === 2 ? 90 : 120;
    startTimer(timeLimit, () => showQuizResults());
    
    renderQuizQuestion();
}

function renderQuizQuestion() {
    const question = gameData.questions[gameData.currentQuestion];
    
    gameArea.innerHTML = `
        <div class="challenge-card">
            <div style="text-align: center; margin-bottom: 16px;">
                <div class="test-progress" id="quizProgress"></div>
            </div>
            <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                <div style="font-size: 13px; color: var(--sage);">
                    Question ${gameData.currentQuestion + 1} of ${gameData.totalQuestions}
                </div>
                <div style="font-size: 12px; color: var(--gold); padding: 4px 12px; background: rgba(217,184,114,0.2); border-radius: 6px;">
                    Level ${level}
                </div>
            </div>
            <div class="challenge-question">${question.q}</div>
        </div>
        
        <div class="options-list" id="quizOptions"></div>
        
        <div id="quizFeedback"></div>
    `;
    
    // Progress dots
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
    
    // Options
    const optionsDiv = document.getElementById('quizOptions');
    question.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = option;
        btn.addEventListener('click', () => answerQuiz(index));
        optionsDiv.appendChild(btn);
    });
}

function answerQuiz(selectedIndex) {
    const question = gameData.questions[gameData.currentQuestion];
    gameData.answers[gameData.currentQuestion] = selectedIndex;
    
    const feedback = document.getElementById('quizFeedback');
    const isCorrect = selectedIndex === question.correct;
    
    if (isCorrect) {
        gameData.correctAnswers++;
        score += 10;
        updateStats();
        feedback.innerHTML = `<div class="feedback correct">✓ Correct! +10 points<br><small style="font-size: 12px; opacity: 0.8;">${question.explanation}</small></div>`;
    } else {
        feedback.innerHTML = `<div class="feedback wrong">✗ Wrong<br><small style="font-size: 12px; opacity: 0.8;">Correct: ${question.options[question.correct]}<br>${question.explanation}</small></div>`;
    }
    
    // Disable all buttons
    document.querySelectorAll('.option-btn').forEach(btn => {
        btn.disabled = true;
        btn.style.opacity = '0.6';
        btn.style.cursor = 'not-allowed';
    });
    
    setTimeout(() => {
        gameData.currentQuestion++;
        
        if (gameData.currentQuestion < gameData.questions.length) {
            renderQuizQuestion();
        } else {
            stopTimer();
            showQuizResults();
        }
    }, 3000);
}

function showQuizResults() {
    const percentage = Math.round((gameData.correctAnswers / gameData.totalQuestions) * 100);
    const passed = percentage >= 70;
    
    let resultMessage = '';
    let emoji = '';
    
    if (percentage >= 90) {
        resultMessage = 'Outstanding! You\'re an HTML Master!';
        emoji = '🏆';
    } else if (percentage >= 70) {
        resultMessage = 'Great job! You passed!';
        emoji = '🎉';
    } else if (percentage >= 50) {
        resultMessage = 'Not bad! Keep practicing!';
        emoji = '📚';
    } else {
        resultMessage = 'Keep learning! Try again!';
        emoji = '💪';
    }
    
    gameArea.innerHTML = `
        <div class="challenge-card" style="text-align: center;">
            <div style="font-size: 80px; margin: 20px 0;">
                ${emoji}
            </div>
            <div class="challenge-question">${passed ? '✓ PASSED!' : '✗ FAILED'}</div>
            <div style="font-size: 64px; color: var(--gold); margin: 20px 0; font-weight: 700;">
                ${percentage}%
            </div>
            <div class="challenge-hint" style="font-size: 16px; margin-bottom: 24px;">
                ${resultMessage}
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; max-width: 400px; margin: 24px auto; text-align: left;">
                <div style="padding: 16px; background: rgba(111,165,99,0.2); border-radius: 12px; border: 1px solid var(--success);">
                    <div style="font-size: 12px; color: var(--sage); margin-bottom: 4px;">CORRECT</div>
                    <div style="font-size: 28px; color: var(--success); font-weight: 600;">${gameData.correctAnswers}</div>
                </div>
                <div style="padding: 16px; background: rgba(217,123,106,0.2); border-radius: 12px; border: 1px solid var(--error);">
                    <div style="font-size: 12px; color: rgba(246,243,231,0.6); margin-bottom: 4px;">WRONG</div>
                    <div style="font-size: 28px; color: var(--error); font-weight: 600;">${gameData.totalQuestions - gameData.correctAnswers}</div>
                </div>
            </div>
            
            <div style="margin-top: 24px;">
                <div style="font-size: 13px; color: var(--sage); margin-bottom: 12px;">
                    Current Level: <strong style="color: var(--gold);">${level}</strong>
                </div>
                ${passed ? '<div style="font-size: 14px; color: var(--success); margin-bottom: 16px;">🎊 Level Up! Difficulty increased!</div>' : ''}
            </div>
            
            <button class="submit-btn" onclick="nextQuizRound(${passed})" style="margin-top: 12px;">
                ${passed ? 'Next Level →' : 'Try Again →'}
            </button>
        </div>
    `;
}

function nextQuizRound(passed) {
    if (passed) {
        level++;
        updateStats();
    }
    loadHTMLQuiz();
}

// ===== GAME 2: TAG RAIN - INTERACTIVE TYPING GAME =====
function loadSpeedTyper() {
    gameTitle.innerHTML = '⚡ <span>Tag</span> Rain';
    currentTopic.textContent = 'Type falling tags before they hit the ground!';
    
    gameData.fallingWords = [];
    gameData.gameScore = 0;
    gameData.gameActive = true;
    gameData.spawnTimer = 0;
    gameData.currentInput = '';
    score = 0;
    updateStats();
    
    renderTagRainGame();
}

function renderTagRainGame() {
    gameArea.innerHTML = `
        <div style="position: relative; flex: 1; display: flex; flex-direction: column;">
            <!-- Score Header -->
            <div style="text-align: center; padding: 16px; background: rgba(10,22,15,0.8); border-radius: 12px; margin-bottom: 12px; border: 2px solid var(--glass-line);">
                <div style="font-size: 11px; color: var(--sage); margin-bottom: 4px;">SCORE</div>
                <div style="font-size: 32px; color: var(--gold); font-weight: 700;" id="rainScore">0</div>
            </div>
            
            <!-- Game Canvas -->
            <div style="flex: 1; position: relative; background: linear-gradient(180deg, rgba(13,27,19,0.7), rgba(31,58,44,0.5)); border: 2px solid var(--glass-line); border-radius: 16px; overflow: hidden; min-height: 400px;">
                <canvas id="rainCanvas" style="width: 100%; height: 100%; display: block;"></canvas>
            </div>
            
            <!-- Input Area -->
            <div style="margin-top: 12px;">
                <input type="text" id="rainInput" class="code-input" placeholder="Type the tags here..." autocomplete="off" style="text-align: center; font-size: 24px; font-family: 'Fira Code', monospace;">
            </div>
        </div>
    `;
    
    const canvas = document.getElementById('rainCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
    
    gameData.canvas = canvas;
    gameData.ctx = ctx;
    gameData.canvasWidth = canvas.width;
    gameData.canvasHeight = canvas.height;
    
    const input = document.getElementById('rainInput');
    input.focus();
    
    const tags = ['<h1>', '<p>', '<div>', '<span>', '<a>', '<img>', '<ul>', '<li>', '<form>', '<input>', '<button>', '<header>', '<nav>', '<footer>', '<section>', '<article>'];
    gameData.availableTags = tags;
    
    input.addEventListener('input', (e) => {
        const typed = e.target.value;
        
        // Check if typed matches any falling tag
        for (let i = gameData.fallingWords.length - 1; i >= 0; i--) {
            const word = gameData.fallingWords[i];
            if (word.text === typed) {
                // Match found!
                gameData.gameScore += 10;
                score += 10;
                updateStats();
                document.getElementById('rainScore').textContent = gameData.gameScore;
                
                // Create particle effect
                createTagRainParticles(word.x, word.y);
                
                // Remove the word
                gameData.fallingWords.splice(i, 1);
                
                // Clear input
                input.value = '';
                break;
            }
        }
    });
    
    startTimer(60, () => {
        gameData.gameActive = false;
        showTagRainResults();
    });
    
    tagRainLoop();
}

function tagRainLoop() {
    if (!gameData.gameActive) return;
    
    const ctx = gameData.ctx;
    const canvas = gameData.canvas;
    
    // Clear canvas
    ctx.fillStyle = 'rgba(13, 27, 19, 0.2)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Spawn new tags (slower spawn rate)
    gameData.spawnTimer++;
    if (gameData.spawnTimer > 90) { // Slower: was 60, now 90 frames
        const tag = gameData.availableTags[Math.floor(Math.random() * gameData.availableTags.length)];
        gameData.fallingWords.push({
            text: tag,
            x: Math.random() * (canvas.width - 100) + 50,
            y: 0,
            speed: 0.5 + Math.random() * 0.3 // Much slower: was 1+random, now 0.5+random*0.3
        });
        gameData.spawnTimer = 0;
    }
    
    // Update and draw falling tags
    for (let i = gameData.fallingWords.length - 1; i >= 0; i--) {
        const word = gameData.fallingWords[i];
        word.y += word.speed;
        
        // Check if hit ground
        if (word.y > canvas.height - 50) {
            gameData.fallingWords.splice(i, 1);
            continue;
        }
        
        // Draw tag
        ctx.fillStyle = 'rgba(217,184,114,0.9)';
        ctx.strokeStyle = '#d9b872';
        ctx.lineWidth = 2;
        ctx.font = 'bold 20px "Fira Code", monospace';
        
        const textWidth = ctx.measureText(word.text).width;
        const padding = 12;
        
        ctx.beginPath();
        ctx.roundRect(word.x - textWidth/2 - padding, word.y - 15, textWidth + padding * 2, 35, 8);
        ctx.fill();
        ctx.stroke();
        
        ctx.fillStyle = '#0d1b13';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(word.text, word.x, word.y);
    }
    
    // Draw ground line
    ctx.strokeStyle = '#d97b6a';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 5]);
    ctx.beginPath();
    ctx.moveTo(0, canvas.height - 50);
    ctx.lineTo(canvas.width, canvas.height - 50);
    ctx.stroke();
    ctx.setLineDash([]);
    
    requestAnimationFrame(tagRainLoop);
}

function createTagRainParticles(x, y) {
    // Visual feedback for correct typing
    const ctx = gameData.ctx;
    for (let i = 0; i < 5; i++) {
        setTimeout(() => {
            ctx.fillStyle = `rgba(111,165,99,${1 - i * 0.2})`;
            ctx.beginPath();
            ctx.arc(x + (Math.random() - 0.5) * 40, y + (Math.random() - 0.5) * 40, 8, 0, Math.PI * 2);
            ctx.fill();
        }, i * 50);
    }
}

function showTagRainResults() {
    const finalScore = gameData.gameScore;
    let grade = '';
    let emoji = '';
    
    if (finalScore >= 200) {
        grade = 'S+';
        emoji = '🏆';
    } else if (finalScore >= 150) {
        grade = 'A';
        emoji = '🌟';
    } else if (finalScore >= 100) {
        grade = 'B';
        emoji = '👍';
    } else if (finalScore >= 50) {
        grade = 'C';
        emoji = '💪';
    } else {
        grade = 'D';
        emoji = '🎯';
    }
    
    gameArea.innerHTML = `
        <div class="challenge-card" style="text-align: center;">
            <div style="font-size: 80px; margin: 20px 0;">${emoji}</div>
            <div class="challenge-question">Time's Up!</div>
            
            <div style="display: inline-block; padding: 12px 32px; background: linear-gradient(135deg, var(--gold), var(--sage)); border-radius: 20px; margin: 16px 0;">
                <div style="font-size: 14px; color: rgba(13,27,19,0.8); font-weight: 600;">GRADE</div>
                <div style="font-size: 64px; color: var(--forest-deep); font-weight: 900; line-height: 1;">${grade}</div>
            </div>
            
            <div style="font-size: 48px; color: var(--gold); margin: 16px 0;">${finalScore}</div>
            <div class="challenge-hint">Tags typed correctly!</div>
            
            <button class="submit-btn" onclick="loadSpeedTyper()" style="margin-top: 24px;">
                ⚡ Play Again
            </button>
        </div>
    `;
}

// ===== GAME 3: MATCH MASTER =====
function loadMatchMaster() {
    gameTitle.innerHTML = '🔗 Match <span>Master</span>';
    currentTopic.textContent = 'Match opening & closing tags';
    
    const pairs = [
        ['<h1>', '</h1>'],
        ['<p>', '</p>'],
        ['<div>', '</div>'],
        ['<a>', '</a>'],
        ['<ul>', '</ul>'],
        ['<li>', '</li>']
    ];
    
    gameData.pairs = pairs;
    gameData.selected = null;
    gameData.matched = [];
    
    renderMatchMaster();
}

function renderMatchMaster() {
    const allTags = [...gameData.pairs.flat()].sort(() => Math.random() - 0.5);
    
    gameArea.innerHTML = `
        <div class="challenge-card">
            <div class="challenge-question">Click two matching tags!</div>
            <div class="challenge-hint">Find the opening and closing tag pairs</div>
        </div>
        
        <div class="game-grid" id="matchGrid"></div>
        
        <div id="matchFeedback"></div>
    `;
    
    const grid = document.getElementById('matchGrid');
    
    allTags.forEach((tag, index) => {
        const card = document.createElement('div');
        card.className = 'game-card';
        card.textContent = tag;
        card.dataset.tag = tag;
        card.dataset.index = index;
        
        if (gameData.matched.includes(tag)) {
            card.classList.add('matched');
        } else {
            card.addEventListener('click', () => handleMatchClick(card, tag));
        }
        
        grid.appendChild(card);
    });
}

function handleMatchClick(card, tag) {
    if (gameData.selected === null) {
        gameData.selected = { card, tag };
        card.classList.add('flipped');
    } else {
        const firstTag = gameData.selected.tag;
        const secondTag = tag;
        
        const isMatch = gameData.pairs.some(pair => 
            (pair[0] === firstTag && pair[1] === secondTag) || 
            (pair[1] === firstTag && pair[0] === secondTag)
        );
        
        if (isMatch) {
            gameData.matched.push(firstTag, secondTag);
            score += 15;
            updateStats();
            document.getElementById('matchFeedback').innerHTML = '<div class="feedback correct">✓ Match Found! +15</div>';
            setTimeout(() => document.getElementById('matchFeedback').innerHTML = '', 1000);
            
            if (gameData.matched.length === gameData.pairs.length * 2) {
                setTimeout(() => {
                    level++;
                    gameData.matched = [];
                    renderMatchMaster();
                }, 1500);
            }
        } else {
            document.getElementById('matchFeedback').innerHTML = '<div class="feedback wrong">✗ Not a match</div>';
            setTimeout(() => document.getElementById('matchFeedback').innerHTML = '', 1000);
        }
        
        gameData.selected.card.classList.remove('flipped');
        gameData.selected = null;
        
        setTimeout(() => renderMatchMaster(), 500);
    }
}

// ===== GAME 4: CODE BREAKER =====
function loadCodeBreaker() {
    gameTitle.innerHTML = '🔓 Code <span>Breaker</span>';
    currentTopic.textContent = 'Fix the broken HTML';
    
    const challenges = [
        { broken: '<h1>Hello</h2>', fixed: '<h1>Hello</h1>', hint: 'Closing tag doesn\'t match' },
        { broken: '<p>Text<p>', fixed: '<p>Text</p>', hint: 'Missing closing slash' },
        { broken: '<div><span>Text</div></span>', fixed: '<div><span>Text</span></div>', hint: 'Tags are nested incorrectly' },
        { broken: '<img src="photo.jpg"', fixed: '<img src="photo.jpg">', hint: 'Missing closing bracket' },
        { broken: '<a href="page.html">Link<a>', fixed: '<a href="page.html">Link</a>', hint: 'Closing tag missing slash' }
    ];
    
    gameData.challenges = challenges;
    gameData.currentChallenge = 0;
    
    renderCodeBreaker();
}

function renderCodeBreaker() {
    const challenge = gameData.challenges[gameData.currentChallenge];
    
    gameArea.innerHTML = `
        <div class="challenge-card">
            <div class="challenge-question">Fix this broken code:</div>
            <div style="font-family: 'Fira Code', monospace; font-size: 18px; margin: 16px 0; padding: 16px; background: rgba(217,123,106,0.2); border-radius: 8px; color: var(--error);">
                ${challenge.broken}
            </div>
            <div class="challenge-hint">💡 Hint: ${challenge.hint}</div>
        </div>
        
        <div class="input-area">
            <input type="text" class="code-input" id="breakerInput" value="${challenge.broken}" autocomplete="off">
            <button class="submit-btn" id="breakerSubmit">Fix It! →</button>
        </div>
        
        <div id="breakerFeedback"></div>
    `;
    
    const input = document.getElementById('breakerInput');
    const submit = document.getElementById('breakerSubmit');
    
    submit.addEventListener('click', () => checkCodeBreaker(input.value));
    input.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') checkCodeBreaker(input.value);
    });
    
    input.focus();
    input.select();
}

function checkCodeBreaker(answer) {
    const challenge = gameData.challenges[gameData.currentChallenge];
    const feedback = document.getElementById('breakerFeedback');
    
    if (answer.trim() === challenge.fixed) {
        score += 25;
        updateStats();
        feedback.innerHTML = '<div class="feedback correct">✓ Fixed! +25 points</div>';
        
        setTimeout(() => {
            gameData.currentChallenge++;
            if (gameData.currentChallenge < gameData.challenges.length) {
                renderCodeBreaker();
            } else {
                level++;
                gameData.currentChallenge = 0;
                renderCodeBreaker();
            }
        }, 1500);
    } else {
        feedback.innerHTML = '<div class="feedback wrong">✗ Still broken. Try again!</div>';
        setTimeout(() => feedback.innerHTML = '', 2000);
    }
}

// ===== GAME 5: DRAG & DROP (Replaces Memory Cards) =====
function loadDragDrop() {
    gameTitle.innerHTML = '🎪 Drag & <span>Drop</span>';
    currentTopic.textContent = 'Build a webpage by dragging tags!';
    
    gameData.dragLevel = 1;
    renderDragDrop();
}

function renderDragDrop() {
    const challenges = [
        {
            instruction: 'Build a basic page structure',
            available: ['<header>', '<main>', '<footer>', '<nav>', '<aside>'],
            slots: ['Page Header', 'Navigation', 'Main Content', 'Page Footer'],
            correct: ['<header>', '<nav>', '<main>', '<footer>']
        },
        {
            instruction: 'Create a content section',
            available: ['<h1>', '<p>', '<div>', '<span>', '<img>'],
            slots: ['Heading', 'Paragraph', 'Container', 'Image'],
            correct: ['<h1>', '<p>', '<div>', '<img>']
        }
    ];
    
    const challenge = challenges[(gameData.dragLevel - 1) % challenges.length];
    
    gameArea.innerHTML = `
        <div class="challenge-card">
            <div class="challenge-question">${challenge.instruction}</div>
            <div class="challenge-hint">Drag tags from left to right in the correct order</div>
        </div>
        
        <div class="drag-zone">
            <div class="drag-source">
                <div class="zone-title">Available Tags</div>
                <div id="dragSource"></div>
            </div>
            
            <div class="drag-target">
                <div class="zone-title">Drop Here (in order)</div>
                <div id="dragTarget"></div>
            </div>
        </div>
        
        <button class="submit-btn" id="checkDrag">Check Structure →</button>
        <div id="dragFeedback"></div>
    `;
    
    const source = document.getElementById('dragSource');
    const target = document.getElementById('dragTarget');
    
    // Create draggable items
    challenge.available.forEach(tag => {
        const item = document.createElement('div');
        item.className = 'drag-item';
        item.textContent = tag;
        item.draggable = true;
        item.dataset.tag = tag;
        
        item.addEventListener('dragstart', (e) => {
            e.dataTransfer.setData('text/plain', tag);
            item.classList.add('dragging');
        });
        
        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
        });
        
        source.appendChild(item);
    });
    
    // Create drop slots
    challenge.slots.forEach((label, index) => {
        const slot = document.createElement('div');
        slot.className = 'drop-slot';
        slot.textContent = label;
        slot.dataset.index = index;
        
        slot.addEventListener('dragover', (e) => {
            e.preventDefault();
            slot.classList.add('drag-over');
        });
        
        slot.addEventListener('dragleave', () => {
            slot.classList.remove('drag-over');
        });
        
        slot.addEventListener('drop', (e) => {
            e.preventDefault();
            slot.classList.remove('drag-over');
            
            const tag = e.dataTransfer.getData('text/plain');
            slot.textContent = tag;
            slot.dataset.tag = tag;
            slot.classList.add('filled');
        });
        
        target.appendChild(slot);
    });
    
    // Check button
    document.getElementById('checkDrag').addEventListener('click', () => {
        const slots = document.querySelectorAll('.drop-slot');
        let correct = true;
        
        slots.forEach((slot, index) => {
            if (slot.dataset.tag !== challenge.correct[index]) {
                correct = false;
            }
        });
        
        const feedback = document.getElementById('dragFeedback');
        if (correct) {
            score += 30;
            level++;
            gameData.dragLevel++;
            updateStats();
            feedback.innerHTML = '<div class="feedback correct">✓ Perfect structure! +30 points</div>';
            setTimeout(() => renderDragDrop(), 2000);
        } else {
            feedback.innerHTML = '<div class="feedback wrong">✗ Not quite right. Try again!</div>';
            setTimeout(() => feedback.innerHTML = '', 2000);
        }
    });
}

// ===== GAME 6: FINAL CHALLENGE - CODE EDITOR TEST =====
function loadFinalTest() {
    gameTitle.innerHTML = '🏆 <span>Ultimate</span> Challenge';
    currentTopic.textContent = 'Write HTML code like a pro!';
    
    gameData.challenges = [
        {
            instruction: 'Create a heading with text "Welcome"',
            hint: 'Use <h1> tag',
            answer: '<h1>Welcome</h1>',
            variations: ['<h1>Welcome</h1>', '<h1> Welcome </h1>', '<h1>\nWelcome\n</h1>']
        },
        {
            instruction: 'Create a paragraph with text "Hello World"',
            hint: 'Use <p> tag',
            answer: '<p>Hello World</p>',
            variations: ['<p>Hello World</p>', '<p> Hello World </p>', '<p>\nHello World\n</p>']
        },
        {
            instruction: 'Create a link to "https://example.com" with text "Click here"',
            hint: 'Use <a> tag with href attribute',
            answer: '<a href="https://example.com">Click here</a>',
            variations: ['<a href="https://example.com">Click here</a>', '<a href=\'https://example.com\'>Click here</a>']
        },
        {
            instruction: 'Create an image tag with src="photo.jpg" and alt="Photo"',
            hint: 'Use <img> tag with src and alt attributes',
            answer: '<img src="photo.jpg" alt="Photo">',
            variations: ['<img src="photo.jpg" alt="Photo">', '<img alt="Photo" src="photo.jpg">', '<img src="photo.jpg" alt="Photo" />', '<img src=\'photo.jpg\' alt=\'Photo\'>']
        },
        {
            instruction: 'Create a div with class "container"',
            hint: 'Use <div> tag with class attribute',
            answer: '<div class="container"></div>',
            variations: ['<div class="container"></div>', '<div class=\'container\'></div>', '<div class="container">\n</div>']
        },
        {
            instruction: 'Create an unordered list with two items: "Apple" and "Banana"',
            hint: 'Use <ul> and <li> tags',
            answer: '<ul>\n  <li>Apple</li>\n  <li>Banana</li>\n</ul>',
            variations: ['<ul><li>Apple</li><li>Banana</li></ul>', '<ul>\n<li>Apple</li>\n<li>Banana</li>\n</ul>', '<ul>\n  <li>Apple</li>\n  <li>Banana</li>\n</ul>']
        },
        {
            instruction: 'Create a button with text "Submit"',
            hint: 'Use <button> tag',
            answer: '<button>Submit</button>',
            variations: ['<button>Submit</button>', '<button> Submit </button>', '<button type="button">Submit</button>']
        },
        {
            instruction: 'Create an input field with type "text" and placeholder "Enter name"',
            hint: 'Use <input> tag with type and placeholder',
            answer: '<input type="text" placeholder="Enter name">',
            variations: ['<input type="text" placeholder="Enter name">', '<input placeholder="Enter name" type="text">', '<input type="text" placeholder="Enter name" />', '<input type=\'text\' placeholder=\'Enter name\'>']
        },
        {
            instruction: 'Create a span with id "highlight"',
            hint: 'Use <span> tag with id attribute',
            answer: '<span id="highlight"></span>',
            variations: ['<span id="highlight"></span>', '<span id=\'highlight\'></span>', '<span id="highlight">\n</span>']
        },
        {
            instruction: 'Create a form with action="/submit" and method "post"',
            hint: 'Use <form> tag with action and method',
            answer: '<form action="/submit" method="post"></form>',
            variations: ['<form action="/submit" method="post"></form>', '<form method="post" action="/submit"></form>', '<form action="/submit" method="post">\n</form>']
        }
    ];
    
    gameData.currentChallenge = 0;
    gameData.correctCount = 0;
    score = 0;
    updateStats();
    
    renderCodeEditorIntro();
}

function renderCodeEditorIntro() {
    gameArea.innerHTML = `
        <div class="challenge-card" style="text-align: center;">
            <div class="challenge-question">💻 Code Editor Challenge</div>
            <div style="font-size: 64px; margin: 20px 0;">⌨️</div>
            <div class="challenge-hint" style="font-size: 16px; margin-bottom: 24px;">
                Write HTML code like in VS Code!<br>
                Complete <strong>10 coding challenges</strong> to test your skills
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; max-width: 400px; margin: 24px auto; text-align: left;">
                <div style="padding: 16px; background: rgba(111,165,99,0.2); border-radius: 12px; border: 2px solid var(--success);">
                    <div style="font-size: 28px; margin-bottom: 8px;">✅</div>
                    <div style="font-size: 12px; color: var(--sage);">Write correct code</div>
                    <div style="font-size: 18px; color: var(--success); font-weight: 700;">+10 pts</div>
                </div>
                <div style="padding: 16px; background: rgba(217,184,114,0.2); border-radius: 12px; border: 2px solid var(--gold);">
                    <div style="font-size: 28px; margin-bottom: 8px;">💡</div>
                    <div style="font-size: 12px; color: var(--gold);">Get hints</div>
                    <div style="font-size: 18px; color: var(--gold); font-weight: 700;">When stuck</div>
                </div>
            </div>
            
            <button class="submit-btn" onclick="startCodeEditor()" style="font-size: 20px; padding: 18px 48px; margin-top: 12px;">
                💻 Start Coding!
            </button>
        </div>
    `;
}

function startCodeEditor() {
    renderCodeEditorChallenge();
}

function renderCodeEditorChallenge() {
    const challenge = gameData.challenges[gameData.currentChallenge];
    const progress = Math.round((gameData.currentChallenge / gameData.challenges.length) * 100);
    
    gameArea.innerHTML = `
        <div style="display: flex; flex-direction: column; height: 100%; gap: 16px;">
            <!-- Progress Header -->
            <div style="padding: 16px 20px; background: rgba(10,22,15,0.9); border-radius: 12px; border: 2px solid var(--glass-line);">
                <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 12px;">
                    <div>
                        <div style="font-size: 10px; color: var(--sage); margin-bottom: 4px;">CHALLENGE</div>
                        <div style="font-size: 20px; color: var(--gold); font-weight: 700;">${gameData.currentChallenge + 1} / ${gameData.challenges.length}</div>
                    </div>
                    <div>
                        <div style="font-size: 10px; color: var(--sage); margin-bottom: 4px;">SCORE</div>
                        <div style="font-size: 20px; color: var(--success); font-weight: 700;">${score}</div>
                    </div>
                </div>
                <div style="height: 8px; background: rgba(10,22,15,0.6); border-radius: 10px; overflow: hidden; border: 1px solid var(--glass-line);">
                    <div style="height: 100%; background: linear-gradient(90deg, var(--gold), var(--success)); width: ${progress}%; transition: width 0.5s ease;"></div>
                </div>
            </div>
            
            <!-- Challenge Instructions -->
            <div style="padding: 20px; background: rgba(217,184,114,0.15); border: 2px solid var(--gold); border-radius: 12px;">
                <div style="font-size: 11px; color: var(--gold); text-transform: uppercase; letter-spacing: 0.08em; margin-bottom: 8px;">TASK</div>
                <div style="font-size: 16px; color: var(--cream); font-weight: 500; margin-bottom: 8px;">${challenge.instruction}</div>
                <div style="font-size: 12px; color: var(--sage); font-style: italic;">💡 ${challenge.hint}</div>
            </div>
            
            <!-- VS Code Style Editor -->
            <div style="flex: 1; background: #1e1e1e; border: 2px solid var(--glass-line); border-radius: 12px; overflow: hidden; display: flex; flex-direction: column;">
                <!-- Editor Header -->
                <div style="background: #2d2d2d; padding: 8px 12px; border-bottom: 1px solid #1e1e1e; display: flex; align-items: center; gap: 8px;">
                    <div style="width: 12px; height: 12px; border-radius: 50%; background: #ff5f56;"></div>
                    <div style="width: 12px; height: 12px; border-radius: 50%; background: #ffbd2e;"></div>
                    <div style="width: 12px; height: 12px; border-radius: 50%; background: #27c93f;"></div>
                    <div style="font-size: 12px; color: #cccccc; margin-left: 12px;">index.html</div>
                </div>
                
                <!-- Line Numbers & Code Area -->
                <div style="flex: 1; display: flex; background: #1e1e1e; padding: 16px 0; overflow: auto;">
                    <!-- Line Numbers -->
                    <div id="lineNumbers" style="padding: 0 16px; font-family: 'Fira Code', monospace; font-size: 14px; color: #858585; text-align: right; user-select: none; min-width: 50px; line-height: 1.6;">
                        1<br>2<br>3<br>4<br>5<br>6<br>7<br>8<br>9<br>10
                    </div>
                    
                    <!-- Code Input -->
                    <div 
                        id="codeEditor" 
                        contenteditable="plaintext-only"
                        spellcheck="false"
                        autocomplete="off"
                        autocorrect="off"
                        autocapitalize="off"
                        data-placeholder="// Write your HTML code here..."
                        style="flex: 1; background: transparent; border: none; outline: none; color: #d4d4d4; font-family: 'Fira Code', monospace; font-size: 14px; padding: 0 16px 0 0; line-height: 1.6; white-space: pre-wrap; overflow-wrap: break-word; -webkit-text-fill-color: #d4d4d4;"
                    ></div>
                </div>
            </div>
            
            <!-- Action Buttons -->
            <div style="display: flex; gap: 12px;">
                <button class="submit-btn" onclick="checkCodeEditor()" style="flex: 1;">
                    ✓ Check Code
                </button>
                <button class="submit-btn" onclick="skipCodeChallenge()" style="flex: 0; background: rgba(217,123,106,0.3); border: 2px solid var(--error);">
                    Skip →
                </button>
            </div>
            
            <div id="codeFeedback"></div>
        </div>
    `;
    
    // Set placeholder styling and focus
    const editor = document.getElementById('codeEditor');
    
    // Add placeholder styling
    const style = document.createElement('style');
    style.textContent = `
        #codeEditor:empty:before {
            content: attr(data-placeholder);
            color: #858585;
            font-style: italic;
        }
        #codeEditor:focus:before {
            content: '';
        }
    `;
    document.head.appendChild(style);
    
    // Prevent HTML parsing - force plain text mode
    editor.addEventListener('paste', (e) => {
        e.preventDefault();
        const text = e.clipboardData.getData('text/plain');
        document.execCommand('insertText', false, text);
    });
    
    // Update line numbers on input
    editor.addEventListener('input', updateLineNumbers);
    
    // Ensure content stays as text (not HTML)
    editor.addEventListener('blur', () => {
        const text = editor.textContent;
        editor.textContent = text;
    });
    
    editor.focus();
}

function updateLineNumbers() {
    const editor = document.getElementById('codeEditor');
    const lineNumbersDiv = document.getElementById('lineNumbers');
    
    if (!editor || !lineNumbersDiv) return;
    
    const text = editor.textContent || '';
    const lines = text.split('\n').length;
    const maxLines = Math.max(lines, 10);
    
    let numbersHTML = '';
    for (let i = 1; i <= maxLines; i++) {
        numbersHTML += i + '<br>';
    }
    lineNumbersDiv.innerHTML = numbersHTML;
}

function checkCodeEditor() {
    const challenge = gameData.challenges[gameData.currentChallenge];
    const editor = document.getElementById('codeEditor');
    const userCode = editor.textContent.trim();
    const feedback = document.getElementById('codeFeedback');
    
    // Normalize code for comparison (remove extra whitespace)
    const normalizedUserCode = userCode.replace(/\s+/g, ' ').replace(/> </g, '><').trim();
    
    // Check against all valid variations
    const isCorrect = challenge.variations.some(variant => {
        const normalizedVariant = variant.replace(/\s+/g, ' ').replace(/> </g, '><').trim();
        return normalizedUserCode === normalizedVariant;
    });
    
    if (isCorrect) {
        gameData.correctCount++;
        score += 10;
        updateStats();
        feedback.innerHTML = '<div class="feedback correct" style="animation: slideIn 0.3s ease;">✓ Perfect! Your code is correct! +10 points</div>';
        
        setTimeout(() => {
            gameData.currentChallenge++;
            
            if (gameData.currentChallenge < gameData.challenges.length) {
                renderCodeEditorChallenge();
            } else {
                showCodeEditorResults();
            }
        }, 2000);
    } else {
        // Escape HTML entities for display
        const escapedAnswer = challenge.answer
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
        
        feedback.innerHTML = `
            <div class="feedback wrong" style="animation: slideIn 0.3s ease;">
                ✗ Not quite right. Try again!<br>
                <small style="font-size: 12px; opacity: 0.8; margin-top: 8px; display: block; font-family: 'Fira Code', monospace;">${escapedAnswer}</small>
            </div>
        `;
        setTimeout(() => feedback.innerHTML = '', 3000);
    }
}

function skipCodeChallenge() {
    gameData.currentChallenge++;
    
    if (gameData.currentChallenge < gameData.challenges.length) {
        renderCodeEditorChallenge();
    } else {
        showCodeEditorResults();
    }
}

function showCodeEditorResults() {
    const percentage = Math.round((gameData.correctCount / gameData.challenges.length) * 100);
    const passed = percentage >= 70;
    let grade = '';
    let emoji = '';
    let message = '';
    
    if (percentage >= 90) {
        grade = 'S+';
        emoji = '🏆';
        message = 'MASTER CODER!';
    } else if (percentage >= 80) {
        grade = 'A';
        emoji = '🌟';
        message = 'EXCELLENT CODING!';
    } else if (percentage >= 70) {
        grade = 'B';
        emoji = '👍';
        message = 'GREAT JOB!';
    } else if (percentage >= 50) {
        grade = 'C';
        emoji = '💪';
        message = 'KEEP PRACTICING!';
    } else {
        grade = 'D';
        emoji = '📚';
        message = 'STUDY MORE!';
    }
    
    gameArea.innerHTML = `
        <div class="challenge-card" style="text-align: center;">
            <div style="font-size: 100px; margin: 20px 0;">
                ${emoji}
            </div>
            
            <div class="challenge-question">${passed ? '✓ PASSED!' : '✗ FAILED'}</div>
            
            <div style="display: inline-block; padding: 12px 32px; background: linear-gradient(135deg, var(--gold), var(--sage)); border-radius: 20px; margin: 16px 0;">
                <div style="font-size: 14px; color: rgba(13,27,19,0.8); font-weight: 600;">GRADE</div>
                <div style="font-size: 64px; color: var(--forest-deep); font-weight: 900; line-height: 1;">${grade}</div>
            </div>
            
            <div style="font-size: 18px; color: var(--cream); margin: 16px 0;">
                ${message}
            </div>
            
            <div style="font-size: 72px; color: var(--gold); font-weight: 900; margin: 24px 0;">
                ${percentage}%
            </div>
            
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 16px; max-width: 400px; margin: 24px auto;">
                <div style="padding: 20px; background: rgba(111,165,99,0.2); border-radius: 14px; border: 2px solid var(--success);">
                    <div style="font-size: 11px; color: var(--sage);">CORRECT</div>
                    <div style="font-size: 36px; color: var(--success); font-weight: 700;">${gameData.correctCount}</div>
                </div>
                <div style="padding: 20px; background: rgba(217,123,106,0.2); border-radius: 14px; border: 2px solid var(--error);">
                    <div style="font-size: 11px; color: rgba(246,243,231,0.6);">WRONG</div>
                    <div style="font-size: 36px; color: var(--error); font-weight: 700;">${gameData.challenges.length - gameData.correctCount}</div>
                </div>
            </div>
            
            <button class="submit-btn" onclick="loadFinalTest()" style="font-size: 18px; padding: 16px 40px; margin-top: 20px;">
                💻 Code Again!
            </button>
        </div>
    `;
}

// Initialize first game
loadGame('html-quiz');
