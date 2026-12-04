// =============================================================
//  Level 3 : "Steal the key"  (BB84 quantum key distribution)
//  Idea: Alice sends photons to Bob to build a secret key.
//  If a spy measures them on the way, she leaves errors behind.
// =============================================================

const level3 = {
  title: "Job 3: Steal the key",
  size: 8,
  tries: 0,
  maxTries: 3,
  plan: [],       // for each photon: "pass", "+" or "x"

  start: function () {
    this.tries = 0;
    show(`
      <h2>Job 3: Steal the key</h2>
      <img src="images/spy.png" alt="Spy on the harbour cable" width="300">
      <div class="story">
        <p>The bank's two vaults, one in Central and one in Tsim Sha Tsui,
        share a secret password called a <b>key</b>. Alice (Central) sends photons
        under the harbour to Bob (TST) to build it. You tapped the cable.</p>
      </div>
      <div class="lesson">
        <p><b>How they build a key (BB84):</b></p>
        <p>1. Alice picks a random filter and bit for each photon and sends it.</p>
        <p>2. Bob measures each photon with a random filter of his own.</p>
        <p>3. They announce their <i>filters</i> in public (never the bits) and keep only
        the photons where they used the same filter. Those bits match: that is the key.</p>
        <p>4. They compare a few key bits in public. If any differ, someone was listening.</p>
      </div>
      <button onclick="level3.newRound()">Tap the cable</button>
    `);
  },

  newRound: function () {
    this.tries++;
    if (this.tries > this.maxTries) {
      this.end();
      return;
    }
    this.plan = [];
    for (let i = 0; i < this.size; i++) this.plan.push("pass");
    this.drawPlan();
  },

  drawPlan: function () {
    const label = { pass: "let pass", "+": "✚ measure", x: "✖ measure" };
    let html = `<h2>Tap ${this.tries} of ${this.maxTries}</h2>
      <p>For each photon flying past, choose: let it pass, or measure it.
      Measured photons are re-sent to Bob the way your filter saw them.</p>`;
    for (let i = 0; i < this.size; i++) {
      html += `<button class="filter ${this.plan[i] === "pass" ? "" : "chosen"}"
                 onclick="level3.toggle(${i})">${i + 1}: ${label[this.plan[i]]}</button>`;
    }
    html += `<p><button onclick="level3.run()">Send the photons</button></p>`;
    show(html);
  },

  // Cycle: pass -> + -> x -> pass
  toggle: function (i) {
    const next = { pass: "+", "+": "x", x: "pass" };
    this.plan[i] = next[this.plan[i]];
    this.drawPlan();
  },

  run: function () {
    let rows = "";
    const kept = [];   // positions where Alice and Bob used the same filter

    for (let i = 0; i < this.size; i++) {
      // Alice prepares
      const aliceBasis = randomBasis();
      const aliceBit = randomBit();
      let photon = makeQubit(aliceBasis, aliceBit);

      // You (Eve) maybe measure and re-send
      let eveSaw = "-";
      if (this.plan[i] !== "pass") {
        const result = measure(photon, this.plan[i]);
        eveSaw = result;
        photon = makeQubit(this.plan[i], result);
      }

      // Bob measures with a random filter
      const bobBasis = randomBasis();
      const bobBit = measure(photon, bobBasis);

      const same = aliceBasis === bobBasis;
      if (same) kept.push({ i: i, alice: aliceBit, bob: bobBit, eve: eveSaw });

      rows += `<tr>
        <td>${i + 1}</td>
        <td>${arrow(aliceBasis, aliceBit)}</td>
        <td>${this.plan[i] === "pass" ? "-" : filterName(this.plan[i]) + " → " + eveSaw}</td>
        <td>${filterName(bobBasis)} → ${bobBit}</td>
        <td>${same ? "keep" : "throw away"}</td>
      </tr>`;
    }

    // Alice and Bob compare the first half of their kept bits in public
    const checkCount = Math.ceil(kept.length / 2);
    let caught = false;
    for (let k = 0; k < checkCount; k++) {
      if (kept[k].alice !== kept[k].bob) caught = true;
    }

    // The rest is the secret key. How much of it does Eve know?
    const key = kept.slice(checkCount);
    let known = 0;
    for (const item of key) {
      if (item.eve === item.alice) known++;
    }

    let verdict;
    if (caught) {
      verdict = `<p class="bad">Alice and Bob compared ${checkCount} bits and found a
        mismatch. You've been detected! They throw the key away.</p>`;
    } else if (key.length === 0) {
      verdict = `<p>No bits were left for a key this time. Nobody wins.</p>`;
    } else {
      verdict = `<p class="good">Not detected! The final key has ${key.length} bit(s), and
        you correctly know ${known} of them.</p>`;
    }

    show(`
      <h2>What happened under the harbour</h2>
      <table>
        <tr><th>#</th><th>Alice sent</th><th>You</th><th>Bob</th><th>Same filter?</th></tr>
        ${rows}
      </table>
      ${verdict}
      <button onclick="level3.newRound()">Next tap</button>
    `);
  },

  end: function () {
    finishLevel(2);
    show(`
      <h2>Job 3 done</h2>
      <div class="lesson">
        <p><b>The spy's dilemma:</b> to learn a bit, you must measure. Half the time
        you pick the wrong filter, change the photon, and then Bob gets a random answer.
        So every photon you measure has a 1 in 4 chance of leaving an error in
        Alice and Bob's key.</p>
        <p>Measure nothing and you learn nothing. Measure a lot and you get caught.
        The laws of physics, not a clever password, protect the key.</p>
        <p>This method is <b>BB84</b>, invented by Charles Bennett and Gilles Brassard
        in 1984. In 2017 the Chinese satellite Micius used quantum key distribution
        between space and the ground.</p>
      </div>
      <button onclick="showMenu()">Back to jobs</button>
    `);
  }
};

levels.push(level3);
