// =============================================================
//  game.js : moving between screens
// =============================================================

const app = document.getElementById("app");

// Replace whatever is on screen with new HTML
function show(html) {
  app.innerHTML = html;
}

// Each level adds itself to this list (see the bottom of level1.js etc.)
const levels = [];

// Remember which levels the player has finished
const finished = {};

function showMenu() {
  let html = "<h2>Choose a job</h2>";
  for (let i = 0; i < levels.length; i++) {
    const level = levels[i];
    const tick = finished[i] ? " ✔" : "";
    html += `<p><button onclick="levels[${i}].start()">${level.title}${tick}</button></p>`;
  }
  show(html);
}

function finishLevel(index) {
  finished[index] = true;
}
