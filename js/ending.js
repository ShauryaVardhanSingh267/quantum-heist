// =============================================================
//  ending.js : the twist and the final screen,
//  unlocked after all the jobs are finished
// =============================================================

const ending = {
  title: "Epilogue",

  start: function () {
    const jobs = levels.length - 1;   // every level except this one
    if (Object.keys(finished).length < jobs) {
      show(`<p>Finish all ${jobs} jobs first.</p>
            <button onclick="showMenu()">Back to jobs</button>`);
      return;
    }
    show(`
      <h2>The twist</h2>
      <div class="story">
        <p>Visiting day at Stanley Prison. Uncle Raj leans towards the glass and grins.</p>
        <p>"Physics beat me, kid. You can't copy the photons. But think: the bank's
        <b>secret book</b>, the list of every note's filters and bits, is just ordinary
        paper in an ordinary safe. Steal the book, and you can read every photon perfectly,
        with the right filter every time."</p>
      </div>
      <div class="lesson">
        <p><b>He is right, and this is important.</b> Quantum physics protects the
        <i>photons</i>, not the people or the machines around them:</p>
        <p>• This kind of quantum money (Wiesner's) only works if the bank keeps its
        records secret, and only the bank can check a note. Shops can't check it themselves.</p>
        <p>• Money that <i>anyone</i> could check without a secret book ("public-key quantum
        money") is still an open research problem.</p>
        <p>• Real quantum cryptography machines have been hacked by attacking imperfect
        hardware, such as the light detectors, instead of the physics.</p>
        <p>The laws of physics can be perfect. The devices built on them never are.</p>
      </div>
      <button onclick="ending.summary()">Epilogue</button>
    `);
  },

  summary: function () {
    show(`
      <h2>Epilogue: the heist that physics stopped</h2>
      <div class="story">
        <p>Uncle Raj never forged a single quantum note. Not because the bank had
        better guards, but because nature itself refuses to be copied.</p>
      </div>
      <div class="lesson">
        <p><b>Qubit:</b> the quantum version of a bit. Here, a photon's arrow.</p>
        <p><b>Superposition:</b> a ↗ photon is not secretly ↕ or ↔; a straight
        filter gives a truly random answer.</p>
        <p><b>Measurement:</b> gives one bit and changes (collapses) the qubit.</p>
        <p><b>No-cloning:</b> no machine can copy an unknown quantum state.</p>
        <p><b>Quantum money:</b> banknotes that can't be forged, thanks to no-cloning.</p>
        <p><b>BB84:</b> sharing a secret key where any spy leaves fingerprints.</p>
        <p><b>Entanglement:</b> linked photons that always agree, but can't send messages.</p>
      </div>
      <button onclick="ending.theEnd()">Finish</button>
    `);
  },theEnd: function () {
  show(`
    <h2>THE END</h2>
    <div class="story">
      <p>Uncle Raj hangs up his forger's coat. Physics won this time.</p>
      <p>Thanks for playing Quantum Heist!</p>
      <p><i>Made by Shaurya for CCST</i></p>
    </div>
    <button onclick="location.reload()">Play again</button>
  `);
}
};

levels.push(ending);
