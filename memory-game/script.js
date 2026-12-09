const EMOJIS = ['🍎','🍌','🍇','🍓','🍊','🥝','🍒','🍑','🥭','🍍','🥥','🍋'];
const board = document.getElementById('game-board');
const timerEl = document.getElementById('timer');
const scoreEl = document.getElementById('score');
const multEl = document.getElementById('score-multiplier');
const highScoreEl = document.getElementById('high-score-value');
const movesEl = document.getElementById('moves');
const pairsEl = document.getElementById('pairs');
const clickEl = document.getElementById('click-count');
const lowScoreEl = document.getElementById('low-score');
const bestTimeEl = document.getElementById('best-time');
const winScreen = document.getElementById('win-screen');
const winStats = document.getElementById('win-stats');
const difficultyEl = document.getElementById('difficulty');

let cards = [], flipped = [], lockBoard = false;
let score = 0, moves = 0, flips = 0, matchedPairs = 0, multiplier = 1;
let timer = 0, timerInterval = null, gameStarted = false;
let highScore = Number(localStorage.getItem('memoryHighScore') || 0);
let bestMoves = localStorage.getItem('memoryBestMoves');
let bestTime = localStorage.getItem('memoryBestTime');
highScoreEl.textContent = highScore;

function shuffle(a) {
  const arr = [...a];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function updateStats() {
  scoreEl.textContent = `Score: ${score}`;
  multEl.textContent = `Multiplier: ${multiplier}x`;
  movesEl.textContent = `Moves: ${moves}`;
  pairsEl.textContent = `Pairs: ${matchedPairs} / ${cards.length / 2}`;
  clickEl.textContent = `Total Flips: ${flips}`;
  lowScoreEl.textContent = `Best Moves: ${bestMoves ?? 'N/A'}`;
  bestTimeEl.textContent = `Best Time: ${bestTime ? bestTime + 's' : 'N/A'}`;
}

function startTimer() {
  if (gameStarted) return;
  gameStarted = true;
  timerInterval = setInterval(() => {
    timer++;
    timerEl.textContent = `Time: ${timer}s`;
  }, 1000);
}

function createBoard() {
  const pairCount = Number(difficultyEl.value);
  const values = shuffle(EMOJIS).slice(0, pairCount);
  cards = shuffle([...values, ...values].map((v, i) => ({ id: i, value: v, matched: false })));
  board.innerHTML = '';
  board.style.setProperty('--cols', pairCount <= 6 ? 4 : pairCount <= 8 ? 4 : 6);
  cards.forEach((card, index) => {
    const el = document.createElement('button');
    el.className = 'card';
    el.setAttribute('aria-label', 'Hidden card');
    el.innerHTML = `<span class="front">${card.value}</span><span class="back">?</span>`;
    el.addEventListener('click', () => flipCard(el, card));
    board.appendChild(el);
  });
}

function flipCard(el, card) {
  if (lockBoard || card.matched || flipped.some(f => f.card === card)) return;
  startTimer();
  el.classList.add('flipped');
  flips++;
  flipped.push({ el, card });
  updateStats();
  if (flipped.length === 2) {
    moves++;
    updateStats();
    setTimeout(checkMatch, 500);
  }
}

function checkMatch() {
  const [a, b] = flipped;
  if (a.card.value === b.card.value) {
    score += 10 * multiplier;
    multiplier++;
    a.card.matched = b.card.matched = true;
    a.el.classList.add('matched'); b.el.classList.add('matched');
    matchedPairs++;
    flipped = [];
    updateStats();
    if (matchedPairs === cards.length / 2) winGame();
  } else {
    lockBoard = true;
    multiplier = 1;
    updateStats();
    setTimeout(() => {
      a.el.classList.remove('flipped'); b.el.classList.remove('flipped');
      flipped = []; lockBoard = false;
    }, 400);
  }
}

function winGame() {
  clearInterval(timerInterval);
  if (score > highScore) { highScore = score; localStorage.setItem('memoryHighScore', String(highScore)); highScoreEl.textContent = highScore; }
  if (!bestMoves || moves < Number(bestMoves)) { bestMoves = String(moves); localStorage.setItem('memoryBestMoves', bestMoves); }
  if (!bestTime || timer < Number(bestTime)) { bestTime = String(timer); localStorage.setItem('memoryBestTime', bestTime); }
  winStats.textContent = `Score: ${score} • Moves: ${moves} • Time: ${timer}s • Best Moves: ${bestMoves}`;
  winScreen.hidden = false;
  updateStats();
}

function resetGame() {
  clearInterval(timerInterval);
  timerInterval = null; gameStarted = false;
  score = 0; moves = 0; flips = 0; matchedPairs = 0; multiplier = 1; timer = 0;
  flipped = []; lockBoard = false;
  timerEl.textContent = 'Time: 0s';
  winScreen.hidden = true;
  createBoard();
  updateStats();
}

function startGame() {
  document.getElementById('game-container').classList.remove('hidden');
  document.getElementById('hero').scrollIntoView({ behavior: 'smooth' });
  resetGame();
  document.getElementById('game-container').scrollIntoView({ behavior: 'smooth' });
}

document.getElementById('new-game-button').addEventListener('click', startGame);
document.getElementById('restart-button').addEventListener('click', resetGame);
document.getElementById('replay-button').addEventListener('click', resetGame);
difficultyEl.addEventListener('change', () => {
  if (!document.getElementById('game-container').classList.contains('hidden')) resetGame();
});
document.getElementById('peek-button').addEventListener('click', () => {
  if (lockBoard || !gameStarted) return;
  document.querySelectorAll('.card:not(.matched)').forEach(c => c.classList.add('flipped'));
  setTimeout(() => document.querySelectorAll('.card:not(.matched)').forEach(c => c.classList.remove('flipped')), 1000);
});

updateStats();
