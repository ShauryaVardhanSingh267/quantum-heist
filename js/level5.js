// =============================================================
//  Job 5 : "The faster-than-light warning"  (entanglement)
//  Idea: entangled photons always agree when measured with the
//  same filter, but each side alone sees only random bits.
//  So entanglement cannot send a message (no-signalling).
// =============================================================

const level5 = {
  title: "Job 5: The faster-than-light warning",
  size: 20,         // entangled pairs
  tries: 0,
  maxTries: 3,
  message: 1,       // 1 = "Police coming!", 0 = "All clear"
  plan: [],         // what Uncle Raj does to each of his photons
  history: [],      // percentage of 1s the crew saw, each try

  start: function () {
    this.tries = 0;
    this.history = [];
    show(`
      <h2>Job 5: The faster-than-light warning</h2>
      <div class="story">
        <p>Flashback: the night before the arrest. Uncle Raj is in Central, his crew is
        hiding in Tsim Sha Tsui. He thinks phones can be tapped, so he bought
        ${this.size} pairs of <b>entangled photons</b>. He keeps one photon of each pair;
        the crew keeps the other.</p>
        <p>"If the police come, I'll do something to my photons, and the crew will see it
        instantly. Faster than light!"</p>
      </div>
      <div class="lesson">
        <p><b>Entanglement:</b> the two photons of a pair are linked. If both sides use the
        <i>same</i> filter, they always get the <i>same</i> bit, however far apart they are.
        But which bit (0 or 1) is completely random.</p>
      </div>
      <button onclick="level5.newTry()">Help Uncle Raj</button>
    `);
  },

  newTry: function () {
    this.tries++;
    if (this.tries > this.maxTries) {
      this.end();
      return;
    }
    this.message = randomBit();
    this.plan = [];
    for (let i = 0; i < this.size; i++) this.plan.push("+");
    this.drawPlan();
  },

  drawPlan: function () {
    const label = { "+": "✚", x: "✖", none: "–" };
    let html = `<h2>Try ${this.tries} of ${this.maxTries}</h2>
      <p>The message to send is: <b>${this.message === 1 ? "🚨 Police coming!" : "✅ All clear"}</b></p>
      <p>Choose what Uncle Raj does to each of his photons: measure it with ✚,
      with ✖, or leave it alone (–). Find any trick you like!</p>`;
    for (let i = 0; i < this.size; i++) {
      html += `<button class="filter" onclick="level5.toggle(${i})">${label[this.plan[i]]}</button>`;
    }
    html += `<p>
      <button onclick="level5.setAll('+')">All ✚</button>
      <button onclick="level5.setAll('x')">All ✖</button>
      <button onclick="level5.setAll('none')">All –</button></p>
      <p><button onclick="level5.run()">Do it!</button></p>`;
    show(html);
  },

  toggle: function (i) {
    const next = { "+": "x", x: "none", none: "+" };
    this.plan[i] = next[this.plan[i]];
    this.drawPlan();
  },

  setAll: function (choice) {
    for (let i = 0; i < this.size; i++) this.plan[i] = choice;
    this.drawPlan();
  },

  run: function () {
    let RajRow = "";
    let crewRow = "";
    let ones = 0;
    let agree = 0;
    let compared = 0;

    for (let i = 0; i < this.size; i++) {
      // The crew always uses the straight filter
      let RajBit = "–";
      let crewBit;

      if (this.plan[i] === "none") {
        // Raj leaves his photon alone: the crew's result is a coin flip
        crewBit = randomBit();
      } else {
        // Raj measures first. His result is random, and the crew's photon
        // now behaves as if it had been prepared in the same state.
        RajBit = randomBit();
        const crewPhoton = makeQubit(this.plan[i], RajBit);
        crewBit = measure(crewPhoton, "+");
        if (this.plan[i] === "+") {
          compared++;
          if (RajBit === crewBit) agree++;
        }
      }
      if (crewBit === 1) ones++;
      RajRow += `<td>${this.plan[i] === "none" ? "–" : filterName(this.plan[i])[0] + RajBit}</td>`;
      crewRow += `<td>${crewBit}</td>`;
    }

    const percent = Math.round((ones / this.size) * 100);
    this.history.push(`Try ${this.tries} (${this.message === 1 ? "Police" : "All clear"}): ${percent}% ones`);

    show(`
      <h2>In Tsim Sha Tsui, the crew measures</h2>
      <p>The crew sees these bits (they only have their own photons):</p>
      <div class="scroll"><table class="bits"><tr><th>Crew</th>${crewRow}</tr></table></div>
      <p>${ones} ones and ${this.size - ones} zeros. Can they tell what the message was?
      It looks just like coin flips.</p>
      <p>Next day they meet and compare notes with Uncle Raj:</p>
      <div class="scroll"><table class="bits"><tr><th>Raj</th>${RajRow}</tr><tr><th>Crew</th>${crewRow}</tr></table></div>
      <p>Where Raj also used ✚, the bits agreed ${agree} out of ${compared} times.
      The link was real, but it only shows up when you put both lists side by side,
      and that needs an ordinary message.</p>
      <button onclick="level5.newTry()">Try another trick</button>
    `);
  },

  end: function () {
    finishLevel(4);
    let list = "";
    for (const line of this.history) list += `<p>${line}</p>`;
    show(`
      <h2>Job 5 done: the warning never arrived</h2>
      ${list}
      <div class="lesson">
        <p>Whatever Uncle Raj did, measuring with ✚, with ✖, or not at all, the crew
        saw about half ones and half zeros. Nothing he does on his side changes the
        odds on their side. This is the <b>no-signalling principle</b>: entanglement
        gives perfectly matching randomness, but it cannot carry a message, so it cannot
        beat the speed of light.</p>
        <p>Einstein called entanglement "spooky action at a distance". It is spooky, but
        it never lets you send information faster than light. That is why the matching
        only appears after the two sides compare notes using a normal phone call.</p>
        <p>What entanglement <i>is</i> good for: sharing identical random bits for a secret
        key, which is exactly what some quantum cryptography systems do.</p>
      </div>
      <button onclick="showMenu()">Back to jobs</button>
    `);
  }
};

levels.push(level5);
