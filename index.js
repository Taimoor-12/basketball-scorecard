let homeScoreEl = document.getElementById("home-score-el");
let guestScoreEl = document.getElementById("guest-score-el");

let homeScore = 0;
let guestScore = 0;

function addPoints(team, points) {
  if (team === "home") {
    homeScore += points;
    homeScoreEl.textContent = homeScore;
  } else {
    guestScore += points;
    guestScoreEl.textContent = guestScore;
  }

  updateWinner();
}

function resetScore() {
  homeScore = 0;
  guestScore = 0;
  homeScoreEl.textContent = homeScore;
  guestScoreEl.textContent = guestScore;
  resetColor();
}

function updateWinner() {
  if (homeScore > guestScore) {
    homeScoreEl.style.color = "#4CAF50";
    guestScoreEl.style.color = "#eb4964";
  } else if (guestScore > homeScore) {
    guestScoreEl.style.color = "#4CAF50";
    homeScoreEl.style.color = "#eb4964";
  } else {
    resetColor(); 
  }
}

function resetColor() {
  homeScoreEl.style.color = guestScoreEl.style.color = "#eb4964";
}
