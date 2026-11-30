// =============================================================
//  Level 1 : "Read the photon"
//  Idea: measuring a qubit gives one bit, and with the wrong filter
//  the answer is random - and you cannot even tell you were wrong.
// =============================================================

const level1 = {
  title: "Job 1: Read the photon",
  round: 0,
  totalRounds: 6,
  rightFilter: 0,
  secret: null,

  start: function () {
    this.round = 0;
    this.rightFilter = 0;
    show(`
      <h2>Job 1: Read the photon</h2>
      <div class="story">
        <p>Mong Kok, 2 a.m. Uncle Raj slides a glowing chip across the table.</p>
        <p>"The Harbour Quantum Bank hides a tiny particle of light, a <b>photon</b>,
        inside every banknote. Each photon carries an arrow. Learn to read the arrow
        and we can forge anything."</p>
      </div>
      <div class="lesson">
        <p>You can't look at a photon's arrow directly. You can only put it through a
        <b>filter</b>: either the ✚ Straight filter or the ✖ Diagonal filter.
        The filter answers with just one bit: 0 or 1.</p>
      </div>
      <button onclick="level1.nextRound()">Try it</button>
    `);
  },

  nextRound: function () {
    this.round++;
    if (this.round > this.totalRounds) {
      this.end();
      return;
    }
    // The bank prepares a secret photon
    this.secret = makeQubit(randomBasis(), randomBit());
    show(`
      <h2>Photon ${this.round} of ${this.totalRounds}</h2>
      <div class="photon hidden"></div>
      <p>Which filter do you use?</p>
      <button class="filter" onclick="level1.choose('+')">✚ Straight</button>
      <button class="filter" onclick="level1.choose('x')">✖ Diagonal</button>
    `);
  },

  choose: function (basis) {
    const before = arrow(this.secret.basis, this.secret.bit);
    const wasRight = this.secret.basis === basis;
    const result = measure(this.secret, basis);
    const after = arrow(this.secret.basis, this.secret.bit);

    let explanation;
    if (wasRight) {
      this.rightFilter++;
      explanation = `<p class="good">Right filter! The answer was certain.</p>`;
    } else {
      explanation = `<p class="bad">Wrong filter. The answer was a coin flip, and the
        photon has been changed: it was ${before}, now it is ${after}.
        The original arrow is gone forever.</p>`;
    }

    show(`
      <h2>Photon ${this.round} of ${this.totalRounds}</h2>
      <p>The ${filterName(basis)} filter says: <b>${result}</b></p>
      <p>Uncle Raj peeks at the bank's records. The photon really was:</p>
      <div class="photon">${before}</div>
      ${explanation}
      <button onclick="level1.nextRound()">Next photon</button>
    `);
  },

  end: function () {
    finishLevel(0);
    show(`
      <h2>Job 1 done</h2>
      <p>You picked the right filter ${this.rightFilter} times out of ${this.totalRounds}.</p>
      <div class="lesson">
        <p><b>What you just learned:</b></p>
        <p>A photon prepared as ↗ is in a <b>superposition</b> for the straight filter:
        it is not secretly ↕ or ↔, so the straight filter gives 0 or 1 at random.</p>
        <p>Measuring gives you only <b>one bit</b>, and it changes the photon
        (this is called <b>collapse</b>).</p>
        <p>Worst of all for a forger: the answer alone never tells you whether you
        used the right filter. Without the bank's records, you were guessing.</p>
      </div>
      <button onclick="showMenu()">Back to jobs</button>
    `);
  }
};

levels.push(level1);
