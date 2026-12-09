(() => {
  "use strict";

  const WORDS = {
    nature: ["rainbow", "mountain", "forest", "glacier", "volcano", "meadow", "waterfall", "wildlife", "sunflower", "thunder"],
    food: ["pancake", "avocado", "chocolate", "noodles", "sandwich", "pineapple", "blueberry", "cinnamon", "omelette", "broccoli"],
    places: ["library", "stadium", "airport", "village", "museum", "desert", "island", "harbour", "kingdom", "cottage"],
    science: ["gravity", "molecule", "quantum", "telescope", "biology", "magnetism", "voltage", "oxygen", "fossil", "galaxy"],
    technology: ["keyboard", "software", "internet", "algorithm", "database", "browser", "wireless", "computer", "pixel", "robotics"]
  };
  const CATEGORIES = { all: "Everyday words", nature: "Nature", food: "Food", places: "Places", science: "Science", technology: "Technology" };
  const MAX_MISSES = 6;
  const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
  const STORAGE = { score: "wordquest-score", streak: "wordquest-streak", board: "wordquest-board", history: "wordquest-history", name: "wordquest-name" };

  const $ = (id) => document.getElementById(id);
  const els = {
    slots: $("word-slots"), keyboard: $("keyboard"), message: $("game-message"),
    score: $("score-value"), lives: $("lives-value"), streak: $("streak-value"),
    mistakes: $("mistakes-label"), progress: $("progress-text"), progressBar: $("progress-bar"),
    drawing: $("hangman-drawing"), category: $("category-label"), round: $("round-number"),
    hint: $("hint-button"), hintCount: $("hint-count"), newGame: $("new-game-button"),
    difficulty: $("difficulty-select"), categorySelect: $("category-select"), timerSelect: $("timer-select"),
    timerDisplay: $("timer-display"), timerValue: $("timer-value"), name: $("player-name"),
    board: $("leaderboard-list"), history: $("history-list"), dialog: $("result-dialog"),
    toast: $("toast"), sound: $("sound-toggle")
  };

  let state = {};
  let score = Number(localStorage.getItem(STORAGE.score)) || 0;
  let streak = Number(localStorage.getItem(STORAGE.streak)) || 0;
  let round = 0;
  let timerId = null;
  let toastId = null;
  let soundOn = false;
  let audioContext = null;

  function readList(key) {
    try { return JSON.parse(localStorage.getItem(key) || "[]"); }
    catch { return []; }
  }
  function save(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  function chooseWord() {
    const selected = els.categorySelect.value;
    const pool = selected === "all" ? Object.values(WORDS).flat() : WORDS[selected];
    const difficulty = els.difficulty.value;
    const filtered = pool.filter(word => difficulty === "easy" ? word.length <= 7 :
      difficulty === "hard" ? word.length >= 8 : word.length >= 6 && word.length <= 9);
    const options = filtered.length ? filtered : pool;
    let candidate = options[Math.floor(Math.random() * options.length)];
    if (state && state.word && options.length > 1) {
      const alternatives = options.filter(word => word !== state.word);
      candidate = alternatives[Math.floor(Math.random() * alternatives.length)];
    }
    return candidate.toUpperCase();
  }
  function startGame() {
    stopTimer();
    round += 1;
    state = {
      word: chooseWord(), guessed: new Set(), misses: 0, hints: 2,
      over: false, startedAt: Date.now(), points: 0, revealed: false
    };
    els.round.textContent = String(round).padStart(2, "0");
    els.category.textContent = CATEGORIES[els.categorySelect.value];
    els.message.textContent = "Choose a letter to begin your quest.";
    els.message.className = "game-message";
    els.dialog.close();
    render();
    startTimer();
  }
  function render() {
    renderWord();
    renderKeyboard();
    renderHangman();
    els.score.textContent = score.toLocaleString();
    els.lives.textContent = Math.max(0, MAX_MISSES - state.misses);
    els.streak.textContent = streak;
    els.mistakes.textContent = `${state.misses} / ${MAX_MISSES} mistakes`;
    const progress = Math.round((state.guessed.size / state.word.length) * 100);
    els.progress.textContent = `${progress}%`;
    els.progressBar.style.width = `${progress}%`;
    els.hintCount.textContent = `(${state.hints} left)`;
    els.hint.disabled = state.over || state.hints <= 0 || state.word.split("").every(ch => state.guessed.has(ch));
  }
  function renderWord() {
    els.slots.replaceChildren();
    [...state.word].forEach((letter, index) => {
      const slot = document.createElement("span");
      slot.className = "letter-slot" + (state.guessed.has(letter) ? " revealed" : "");
      slot.textContent = state.guessed.has(letter) || state.over ? letter : "";
      slot.setAttribute("aria-label", state.guessed.has(letter) || state.over ? `Letter ${letter}` : `Hidden letter ${index + 1}`);
      els.slots.append(slot);
    });
  }
  function renderKeyboard() {
    els.keyboard.replaceChildren();
    ALPHABET.forEach(letter => {
      const key = document.createElement("button");
      key.type = "button";
      key.className = "key";
      key.textContent = letter;
      key.disabled = state.over || state.guessed.has(letter);
      if (state.guessed.has(letter)) key.classList.add(state.word.includes(letter) ? "correct" : "wrong");
      key.setAttribute("aria-label", `Guess ${letter}`);
      key.addEventListener("click", () => guess(letter));
      els.keyboard.append(key);
    });
  }
  function renderHangman() {
    const parts = els.drawing.querySelectorAll(".part");
    parts.forEach((part, index) => part.classList.toggle("visible", index < state.misses));
    els.drawing.setAttribute("aria-label", `Hangman drawing: ${state.misses} of 6 mistakes`);
  }
  function guess(letter) {
    if (state.over || state.guessed.has(letter)) return;
    state.guessed.add(letter);
    if (state.word.includes(letter)) {
      const newlyFound = [...state.word].filter(ch => ch === letter).length;
      state.points += newlyFound * 10;
      els.message.textContent = `Nice one! ${letter} is in the word.`;
      els.message.className = "game-message success-text";
      playTone(620, 0.08);
    } else {
      state.misses += 1;
      els.message.textContent = `Not quite. ${letter} isn't in this word.`;
      els.message.className = "game-message error-text";
      playTone(180, 0.12);
    }
    render();
    if ([...state.word].every(ch => state.guessed.has(ch))) finish(true);
    else if (state.misses >= MAX_MISSES) finish(false);
  }
  function useHint() {
    if (state.over || state.hints <= 0) return;
    const hidden = [...new Set([...state.word].filter(ch => !state.guessed.has(ch)))];
    if (!hidden.length) return;
    const letter = hidden[Math.floor(Math.random() * hidden.length)];
    state.hints -= 1;
    score = Math.max(0, score - 5);
    localStorage.setItem(STORAGE.score, String(score));
    guess(letter);
    if (!state.over) {
      els.message.textContent = `Hint used: ${letter} was revealed. (−5 points)`;
      els.message.className = "game-message success-text";
    }
    render();
  }
  function finish(won, reason = "") {
    if (state.over) return;
    state.over = true;
    stopTimer();
    streak = won ? streak + 1 : 0;
    const bonus = won ? Math.max(0, (MAX_MISSES - state.misses) * 5) : 0;
    const timeBonus = won && Number(els.timerSelect.value) ? Math.max(0, Math.floor(Number(els.timerValue.textContent) / 2)) : 0;
    const earned = won ? Math.max(10, state.points + bonus + timeBonus) : 0;
    score += earned;
    localStorage.setItem(STORAGE.score, String(score));
    localStorage.setItem(STORAGE.streak, String(streak));
    els.message.textContent = won ? "Brilliant work — you saved the day!" : reason || "The figure is complete. Better luck next time!";
    els.message.className = `game-message ${won ? "success-text" : "error-text"}`;
    recordRound(won, earned);
    render();
    $("result-symbol").textContent = won ? "🎉" : "💛";
    $("result-kicker").textContent = won ? "QUEST COMPLETE" : "ROUND OVER";
    $("result-title").textContent = won ? "You got it!" : "Keep going!";
    $("result-word").textContent = state.word;
    $("result-points").textContent = won ? `+${earned}` : "+0";
    $("result-copy").firstChild.textContent = won ? "The word was " : "The word was ";
    els.dialog.showModal();
    playTone(won ? 740 : 140, 0.2);
  }
  function recordRound(won, earned) {
    const name = (els.name.value.trim() || "Player 1").slice(0, 16);
    localStorage.setItem(STORAGE.name, name);
    const history = readList(STORAGE.history);
    history.unshift({ name, word: state.word, won, points: earned, date: new Date().toISOString() });
    save(STORAGE.history, history.slice(0, 8));
    if (won) {
      const board = readList(STORAGE.board);
      board.push({ name, score: earned, date: Date.now() });
      board.sort((a, b) => b.score - a.score);
      save(STORAGE.board, board.slice(0, 5));
    }
    renderHistory();
    renderLeaderboard();
  }
  function renderLeaderboard() {
    const board = readList(STORAGE.board);
    els.board.replaceChildren();
    if (!board.length) {
      const li = document.createElement("li"); li.className = "empty-state"; li.textContent = "Win a round to earn your place."; els.board.append(li); return;
    }
    board.forEach((entry, index) => {
      const li = document.createElement("li"); li.className = "leader-row";
      const rank = document.createElement("span"); rank.className = "rank"; rank.textContent = `0${index + 1}`;
      const name = document.createElement("strong"); name.textContent = entry.name;
      const points = document.createElement("b"); points.textContent = `+${entry.score}`;
      li.append(rank, name, points); els.board.append(li);
    });
  }
  function renderHistory() {
    const history = readList(STORAGE.history);
    els.history.replaceChildren();
    if (!history.length) {
      const li = document.createElement("li"); li.className = "empty-state"; li.textContent = "Your completed rounds will appear here."; els.history.append(li); return;
    }
    history.slice(0, 5).forEach(item => {
      const li = document.createElement("li"); li.className = "history-row";
      const icon = document.createElement("span"); icon.className = `history-icon ${item.won ? "won" : "lost"}`; icon.textContent = item.won ? "✓" : "×";
      const info = document.createElement("span"); info.className = "history-info";
      const word = document.createElement("strong"); word.textContent = item.word;
      const date = document.createElement("small"); date.textContent = new Date(item.date).toLocaleDateString();
      info.append(word, date);
      const points = document.createElement("b"); points.textContent = item.won ? `+${item.points}` : "0";
      li.append(icon, info, points); els.history.append(li);
    });
  }
  function startTimer() {
    const seconds = Number(els.timerSelect.value);
    els.timerDisplay.hidden = !seconds;
    if (!seconds) return;
    let remaining = seconds;
    els.timerValue.textContent = remaining;
    timerId = window.setInterval(() => {
      remaining -= 1;
      els.timerValue.textContent = remaining;
      if (remaining <= 10) els.timerDisplay.classList.add("urgent");
      if (remaining <= 0) finish(false, "Time's up! Try another round.");
    }, 1000);
  }
  function stopTimer() {
    if (timerId) window.clearInterval(timerId);
    timerId = null;
    els.timerDisplay.classList.remove("urgent");
  }
  function playTone(frequency, duration) {
    if (!soundOn) return;
    try {
      audioContext ||= new (window.AudioContext || window.webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.frequency.value = frequency;
      oscillator.type = "sine";
      gain.gain.setValueAtTime(0.07, audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioContext.currentTime + duration);
      oscillator.connect(gain); gain.connect(audioContext.destination);
      oscillator.start(); oscillator.stop(audioContext.currentTime + duration);
    } catch { /* Audio is an optional enhancement. */ }
  }
  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add("show");
    window.clearTimeout(toastId);
    toastId = window.setTimeout(() => els.toast.classList.remove("show"), 2200);
  }

  document.addEventListener("keydown", event => {
    if (event.altKey || event.ctrlKey || event.metaKey) return;
    if (/^[a-z]$/i.test(event.key) && !els.dialog.open && !["INPUT", "SELECT", "TEXTAREA"].includes(document.activeElement.tagName)) {
      guess(event.key.toUpperCase());
    }
    if (event.key === "Escape" && els.dialog.open) els.dialog.close();
  });
  els.newGame.addEventListener("click", startGame);
  $("play-again-button").addEventListener("click", startGame);
  els.hint.addEventListener("click", useHint);
  els.difficulty.addEventListener("change", startGame);
  els.categorySelect.addEventListener("change", startGame);
  els.timerSelect.addEventListener("change", startGame);
  els.sound.addEventListener("click", () => {
    soundOn = !soundOn;
    els.sound.setAttribute("aria-pressed", String(soundOn));
    els.sound.querySelector("span").textContent = soundOn ? "Sound on" : "Sound off";
    if (soundOn) playTone(520, 0.08);
  });
  $("clear-history").addEventListener("click", () => {
    save(STORAGE.history, []); renderHistory(); showToast("Game history cleared.");
  });
  els.name.value = localStorage.getItem(STORAGE.name) || "Player 1";
  els.name.addEventListener("change", () => localStorage.setItem(STORAGE.name, els.name.value.trim().slice(0, 16) || "Player 1"));
  renderLeaderboard();
  renderHistory();
  startGame();
})();