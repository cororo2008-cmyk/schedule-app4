let studyCoin = Number(localStorage.getItem("studyCoin")) || 0;
let gameCoin = Number(localStorage.getItem("gameCoin")) || 0;

function updateCoins() {
  document.getElementById("study-coin").textContent = "📚 " + studyCoin;
  document.getElementById("game-coin").textContent = "🎮 " + gameCoin;

  localStorage.setItem("studyCoin", studyCoin);
  localStorage.setItem("gameCoin", gameCoin);
}

function addGameCoin() {
  gameCoin += 1;
  updateCoins();
}

function addStudyCoin() {
  studyCoin += 1;
  updateCoins();
}

updateCoins();