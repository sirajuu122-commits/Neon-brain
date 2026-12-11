let currentRound = 1;
let userAnswers = {}; // { qNum: selectedIdx }
let isFinalized = false;

const letters = ["A", "B", "C", "D"];

function switchView(viewId) {
  document.querySelectorAll(".panel").forEach((p) => p.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderRound(roundNum) {
  currentRound = roundNum;
  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.round) === roundNum);
  });

  const container = document.getElementById("questions-container");
  container.innerHTML = "";

  const roundQuestions = QUESTIONS.filter((q) => q.round === roundNum);
  roundQuestions.forEach((q) => {
    const locked = userAnswers.hasOwnProperty(q.num);
    const chosenIdx = userAnswers[q.num];

    const card = document.createElement("div");
    card.className = `question-card ${locked ? "locked" : ""}`;

    const tag = document.createElement("div");
    tag.className = "q-round-tag";
    tag.style.color = q.accent;
    tag.innerHTML = `<span>${q.roundLabel}</span><span>${locked ? "LOCKED" : "OPEN"}</span>`;

    const title = document.createElement("div");
    title.className = "q-title";
    title.textContent = q.text;

    const optsDiv = document.createElement("div");
    optsDiv.className = "options-grid";

    q.options.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.disabled = locked;

      if (locked) {
        if (idx === chosenIdx && idx === q.answer) {
          btn.classList.add("selected-correct");
        } else if (idx === chosenIdx && idx !== q.answer) {
          btn.classList.add("selected-wrong");
        } else if (isFinalized && idx === q.answer) {
          btn.classList.add("reveal-correct");
        }
      }

      btn.innerHTML = `<strong>[${letters[idx]}]</strong> <span>${optText}</span>`;
      btn.addEventListener("click", () => handleSelectAnswer(q.num, idx));
      optsDiv.appendChild(btn);
    });

    card.appendChild(tag);
    card.appendChild(title);
    card.appendChild(optsDiv);
    container.appendChild(card);
  });

  document.getElementById("prev-round-btn").style.visibility = roundNum === 1 ? "hidden" : "visible";
  document.getElementById("next-round-btn").textContent =
    roundNum === 5 ? "Go to Scoreboard & Key ->" : `Next: Round ${roundNum + 1} ->`;
}

function handleSelectAnswer(qNum, optionIdx) {
  if (userAnswers.hasOwnProperty(qNum)) return; // Anti-cheat permanent lock
  userAnswers[qNum] = optionIdx;
  updateScores();
  renderRound(currentRound);
}

function updateScores() {
  const roundScores = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 };
  let totalAnswered = 0;
  let grandTotal = 0;

  QUESTIONS.forEach((q) => {
    if (userAnswers.hasOwnProperty(q.num)) {
      totalAnswered++;
      if (userAnswers[q.num] === q.answer) {
        roundScores[q.round]++;
        grandTotal++;
      }
    }
  });

  const accuracy = totalAnswered > 0 ? Math.round((grandTotal / 40) * 100) : 0;

  document.getElementById("hud-answered").textContent = `${totalAnswered} / 40`;
  document.getElementById("hud-score").textContent = `${grandTotal} / 40`;

  document.getElementById("r1-score").textContent = `${roundScores[1]} / 8`;
  document.getElementById("r2-score").textContent = `${roundScores[2]} / 8`;
  document.getElementById("r3-score").textContent = `${roundScores[3]} / 8`;
  document.getElementById("r4-score").textContent = `${roundScores[4]} / 8`;
  document.getElementById("r5-score").textContent = `${roundScores[5]} / 8`;

  document.getElementById("total-answered").textContent = `${totalAnswered} / 40`;
  document.getElementById("grand-total").textContent = `${grandTotal} / 40`;
  document.getElementById("accuracy-pct").textContent = `${accuracy}%`;

  const p1 = document.getElementById("player1").value.trim() || "Player 1";
  let rank = "ROOKIE CODEBREAKER";
  if (grandTotal >= 36) rank = "GRANDMASTER NEON ARCHITECT";
  else if (grandTotal >= 28) rank = "CYBER TACTICIAN";
  else if (grandTotal >= 20) rank = "LOGIC OPERATIVE";

  document.getElementById("rank-summary").textContent =
    totalAnswered === 0
      ? "Start clicking answers — your score, accuracy %, and rank update automatically!"
      : `${p1} | Score: ${grandTotal}/40 (${accuracy}%) | Current Rank: ${rank}`;
}

function renderAnswerKey() {
  const grid = document.getElementById("answer-key-grid");
  grid.innerHTML = "";
  QUESTIONS.forEach((q) => {
    const item = document.createElement("div");
    item.className = "key-item";
    item.style.borderLeftColor = q.accent;
    item.innerHTML = `<strong style="color:${q.accent}">Q${q.num}.</strong> [${letters[q.answer]}] ${q.options[q.answer]}`;
    grid.appendChild(item);
  });
}

function finalizeAndUnlock() {
  isFinalized = true;
  const badge = document.getElementById("key-lock-badge");
  badge.textContent = "UNLOCKED";
  badge.classList.remove("locked");
  badge.classList.add("unlocked");

  document.getElementById("sealed-overlay").classList.add("hidden");
  document.getElementById("answer-key-grid").classList.remove("hidden");
  renderAnswerKey();
}

function resetArena() {
  userAnswers = {};
  isFinalized = false;

  const badge = document.getElementById("key-lock-badge");
  badge.textContent = "SEALED UNTIL FINALIZED";
  badge.classList.remove("unlocked");
  badge.classList.add("locked");

  document.getElementById("sealed-overlay").classList.remove("hidden");
  document.getElementById("answer-key-grid").classList.add("hidden");

  updateScores();
  renderRound(1);
  switchView("setup-view");
}

// Event Listeners
document.getElementById("start-arena-btn").addEventListener("click", () => {
  updateScores();
  renderRound(1);
  switchView("arena-view");
});

document.querySelectorAll(".tab-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const target = btn.dataset.round;
    if (target === "scoreboard") {
      updateScores();
      switchView("scoreboard-view");
    } else {
      renderRound(Number(target));
    }
  });
});

document.getElementById("prev-round-btn").addEventListener("click", () => {
  if (currentRound > 1) renderRound(currentRound - 1);
});

document.getElementById("next-round-btn").addEventListener("click", () => {
  if (currentRound < 5) {
    renderRound(currentRound + 1);
  } else {
    updateScores();
    switchView("scoreboard-view");
  }
});

document.getElementById("back-to-questions-btn").addEventListener("click", () => {
  renderRound(currentRound);
  switchView("arena-view");
});

document.getElementById("finalize-btn").addEventListener("click", finalizeAndUnlock);
document.getElementById("reset-btn").addEventListener("click", resetArena);

updateScores();
