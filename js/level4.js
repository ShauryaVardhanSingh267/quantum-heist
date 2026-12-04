// =============================================================
//  Level 4 : "Catch the spy"
//  Idea: you switch sides. By checking some key bits,
//  you can tell whether a spy was measuring the photons.
// =============================================================

const level4 = {
  title: "Job 4: Switch sides, catch the spy",
  size: 32,       // photons per message
  rounds: 5,
  round: 0,
  score: 0,
  spyWasThere: false,

  start: function () {
    this.round = 0;
    this.score = 0;
    show(`
      <h2>Job 4: Switch sides</h2>
      <div class="story">
        <p>The police caught Uncle Raj. You made a deal: you now guard the bank's
        cable. Each night Alice sends ${this.size} photons. Sometimes a spy is
        listening, sometimes not.</p>
      </div>
      <div class="lesson">
        <p>Look at the bits Alice and Bob compared in public. On a perfect cable,
        a mismatch can only come from someone measuring the photons.</p>
      </div>
      <button onclick="level4.nextNight()">Start the night shift</button>
    `);
  },

  nextNight: function () {
    this.round++;
    if (this.round > this.rounds) {
      this.end();
      return;
    }
    this.spyWasThere = Math.random() < 0.5;

    // Run BB84 just like in level 3
    const kept = [];
    for (let i = 0; i < this.size; i++) {
      const aliceBasis = randomBasis();
      const aliceBit = randomBit();
      let photon = makeQubit(aliceBasis, aliceBit);

      if (this.spyWasThere) {
        // The spy measures every photon with a random filter and re-sends it
        const spyBasis = randomBasis();
        const spyBit = measure(photon, spyBasis);
        photon = makeQubit(spyBasis, spyBit);
      }

      const bobBasis = randomBasis();
      const bobBit = measure(photon, bobBasis);
      if (aliceBasis === bobBasis) kept.push({ alice: aliceBit, bob: bobBit });
    }

    const checkCount = Math.ceil(kept.length / 2);
    let row = "";
    let errors = 0;
    for (let k = 0; k < checkCount; k++) {
      const match = kept[k].alice === kept[k].bob;
      if (!match) errors++;
      row += `<span class="${match ? "good" : "bad"}">${kept[k].alice}/${kept[k].bob} </span>`;
    }

    show(`
      <h2>Night ${this.round} of ${this.rounds}</h2>
      <p>Alice and Bob kept ${kept.length} bits and compared ${checkCount} of them
      (Alice/Bob):</p>
      <p style="font-size:1.3rem">${row}</p>
      <p>Mismatches: <b>${errors}</b></p>
      <p>Was a spy on the cable tonight?</p>
      <button onclick="level4.guess(true)">Spy!</button>
      <button onclick="level4.guess(false)">All clear</button>
    `);
  },

  guess: function (saidSpy) {
    const right = saidSpy === this.spyWasThere;
    if (right) this.score++;
    show(`
      <h2>Night ${this.round}</h2>
      <p class="${right ? "good" : "bad"}">${right ? "Correct!" : "Wrong!"}
        There ${this.spyWasThere ? "was" : "was no"} spy.</p>
      ${(!right && this.spyWasThere)
        ? "<p>The spy got lucky: every bit you checked happened to match. Checking more bits makes this rarer.</p>"
        : ""}
      <button onclick="level4.nextNight()">Next night</button>
    `);
  },

  end: function () {
    finishLevel(3);
    show(`
      <h2>Job 4 done</h2>
      <p>You judged ${this.score} of ${this.rounds} nights correctly.</p>
      <div class="lesson">
        <p>A spy who measures every photon causes a mismatch in about 1 of every 4
        checked bits. Checking 8 bits, the chance that she causes no mismatch at all
        is (3/4)<sup>8</sup>, about 10%. Checking 50 bits, it is about 0.00006%.</p>
        <p>Real cables are not perfect, so real systems allow a small error rate from
        noise. If the errors go above that limit, they assume a spy and start again.</p>
      </div>
      <button onclick="showMenu()">Back to jobs</button>
    `);
  }
};

levels.push(level4);
