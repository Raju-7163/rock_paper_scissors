const choices = {
  r: { name: "Rock", symbol: "R" },
  p: { name: "Paper", symbol: "P" },
  s: { name: "Scissors", symbol: "S" },
};

const state = {
  player: 0,
  computer: 0,
  ties: 0,
  rounds: 0,
  busy: false,
};

const buttons = [...document.querySelectorAll(".move-button")];
const playerScore = document.querySelector("#player-score");
const computerScore = document.querySelector("#computer-score");
const tieScore = document.querySelector("#tie-score");
const roundCount = document.querySelector("#round-count");
const statusText = document.querySelector("#status-text");
const playerToken = document.querySelector("#player-token");
const computerToken = document.querySelector("#computer-token");
const playerChoice = document.querySelector("#player-choice");
const computerChoice = document.querySelector("#computer-choice");
const resetButton = document.querySelector("#reset-button");

function renderScore() {
  playerScore.textContent = state.player;
  computerScore.textContent = state.computer;
  tieScore.textContent = state.ties;
  roundCount.textContent = `Round ${state.rounds}`;
}

function setBusy(isBusy) {
  state.busy = isBusy;
  buttons.forEach((button) => {
    button.disabled = isBusy;
  });
}

function bounceTokens() {
  playerToken.classList.remove("is-bouncing");
  computerToken.classList.remove("is-bouncing");
  window.requestAnimationFrame(() => {
    playerToken.classList.add("is-bouncing");
    computerToken.classList.add("is-bouncing");
  });
}

function updateRound(data) {
  const user = choices[data.user];
  const computer = choices[data.computer];

  playerToken.textContent = user.symbol;
  computerToken.textContent = computer.symbol;
  playerChoice.textContent = user.name;
  computerChoice.textContent = computer.name;
  statusText.textContent = data.result;

  state.rounds += 1;

  if (data.result.includes("tie")) {
    state.ties += 1;
  } else if (data.result.includes("win")) {
    state.player += 1;
  } else {
    state.computer += 1;
  }

  renderScore();
  bounceTokens();
}

async function play(choice) {
  if (state.busy) return;

  setBusy(true);
  statusText.textContent = "Computer is choosing...";
  playerToken.textContent = choices[choice].symbol;
  playerChoice.textContent = choices[choice].name;
  computerToken.textContent = "?";
  computerChoice.textContent = "Thinking";

  try {
    const response = await fetch(`/play?user=${encodeURIComponent(choice)}`);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.detail || "Round failed.");
    }

    updateRound(data);
  } catch (error) {
    statusText.textContent = error.message;
  } finally {
    setBusy(false);
  }
}

function resetGame() {
  state.player = 0;
  state.computer = 0;
  state.ties = 0;
  state.rounds = 0;
  playerToken.textContent = "?";
  computerToken.textContent = "?";
  playerChoice.textContent = "Waiting";
  computerChoice.textContent = "Ready";
  statusText.textContent = "Pick your move.";
  renderScore();
}

buttons.forEach((button) => {
  button.addEventListener("click", () => play(button.dataset.choice));
});

resetButton.addEventListener("click", resetGame);
renderScore();
