// =============================================================
//  Level 2 : "Copy the banknote"  (Wiesner's quantum money)
//  Idea: you cannot copy an unknown quantum state (no-cloning).
//  A forger must measure, and measuring with wrong filters
//  leaves mistakes that the bank can find.
// =============================================================

const level2 = {
  title: "Job 2: Copy the banknote",
  size: 8,          // photons per banknote
  tries: 0,
  maxTries: 3,
  wins: 0,
  note: [],         // the real note's photons
  record: [],       // the bank's secret record of the note
  choices: [],      // the filter the player picked for each photon

  start: function () {
    this.tries = 0;
    this.wins = 0;
    show(`
      <h2>Job 2: Copy the banknote</h2>
      <img src="images/forger.png" alt="The forger's mistake" width="300">
      <div class="story">
        <p>Uncle Raj drops a real $1000 Harbour Quantum Bank note on the table.</p>
        <p>"This note has ${this.size} photons. The bank wrote down each photon's
        filter and bit in a secret book. Make me a copy good enough to fool the bank."</p>
      </div> 
      <div class="lesson">
        <p>Why not just photocopy the photons? The <b>no-cloning theorem</b> says
        no machine can copy an unknown quantum state. So the only way is to
        <b>measure</b> each photon, then print new photons that match your answers.</p>
      </div>
      <button onclick="level2.newNote()">Get the note</button>
    `);
  },

  newNote: function () {
    this.tries++;
    if (this.tries > this.maxTries) {
      this.end();
      return;
    }
    this.note = [];
    this.record = [];
    this.choices = [];
    for (let i = 0; i < this.size; i++) {
      const basis = randomBasis();
      const bit = randomBit();
      this.note.push(makeQubit(basis, bit));
      this.record.push({ basis: basis, bit: bit });
      this.choices.push("+");
    }
    this.drawChoices();
  },

  // Show the note with one filter button per photon
  drawChoices: function () {
    let html = `<h2>Forgery ${this.tries} of ${this.maxTries}</h2>
                <p>Click under each photon to switch its filter, then scan.</p>`;
    for (let i = 0; i < this.size; i++) {
      html += `<span style="display:inline-block">
                 <div class="photon hidden"></div><br>
                 <button class="filter" onclick="level2.toggle(${i})">
                   ${this.choices[i] === "+" ? "✚" : "✖"}
                 </button>
               </span>`;
    }
    html += `<p><button onclick="level2.forge()">Scan and print copy</button></p>`;
    show(html);
  },

  toggle: function (i) {
    this.choices[i] = this.choices[i] === "+" ? "x" : "+";
    this.drawChoices();
  },

  forge: function () {
    // 1. Measure every photon of the real note with the chosen filter,
    //    and print a new photon pointing the way the answer says.
    const copy = [];
    for (let i = 0; i < this.size; i++) {
      const result = measure(this.note[i], this.choices[i]);
      copy.push(makeQubit(this.choices[i], result));
    }

    // 2. The bank checks a note: it measures each photon with the
    //    filter in its secret book and compares with the recorded bit.
    const copyCheck = this.bankCheck(copy);
    const originalCheck = this.bankCheck(this.note);

    const copyPassed = copyCheck.errors === 0;
    if (copyPassed) this.wins++;

    show(`
      <h2>The bank checks the notes</h2>
      <p><b>Your copy:</b> ${copyCheck.html}</p>
      <p class="${copyPassed ? "good" : "bad"}">
        ${copyPassed ? "The copy passed! Lucky..." : "Copy rejected. Alarm bells!"}</p>
      <p><b>The original note</b> (after you measured it): ${originalCheck.html}</p>
      <p>${originalCheck.errors > 0
            ? "Your measuring damaged the real note too!"
            : "The original survived this time."}</p>
      <button onclick="level2.newNote()">Next note</button>
    `);
  },

  // Returns how many photons fail, plus a row of ✔ / ✘ to display
  bankCheck: function (photons) {
    let errors = 0;
    let html = "";
    for (let i = 0; i < this.size; i++) {
      const result = measure(photons[i], this.record[i].basis);
      if (result === this.record[i].bit) {
        html += `<span class="good"> ✔ </span>`;
      } else {
        html += `<span class="bad"> ✘ </span>`;
        errors++;
      }
    }
    return { errors: errors, html: html };
  },

  end: function () {
    finishLevel(1);
    const chance = Math.round(Math.pow(0.75, this.size) * 100);
    show(`
      <h2>Job 2 done</h2>
      <p>Your copies fooled the bank ${this.wins} times out of ${this.maxTries}.</p>
      <div class="lesson">
        <p><b>Why forging fails:</b> for each photon, you pick the right filter half
        the time. With the wrong filter your copy is a coin flip for the bank's test.
        So each photon passes with chance 3/4, and a ${this.size}-photon note passes
        with chance (3/4)<sup>${this.size}</sup>, about ${chance}%.</p>
        <p>A real note could use 100 photons: then the chance is about 0.00000000003%.</p>
        <p>This idea is <b>quantum money</b>, invented by Stephen Wiesner around 1970.
        It works because of the <b>no-cloning theorem</b>: unknown quantum states
        cannot be copied, only measured, and measuring disturbs them.</p>
      </div>
      <button onclick="showMenu()">Back to jobs</button>
    `);
  }
};

levels.push(level2);
