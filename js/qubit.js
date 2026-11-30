// =============================================================
//  qubit.js : the "quantum engine" of the game
// =============================================================
// Our qubits are photons (particles of light) with a polarisation,
// which we draw as an arrow. The game only uses four arrows:
//
//   Straight filter  "+" :  bit 0 = ↕   bit 1 = ↔
//   Diagonal filter  "x" :  bit 0 = ↗   bit 1 = ↖
//
// (Real qubits can be in infinitely many states. These four are
//  the ones used in quantum money and in BB84 cryptography.)
//
// A qubit is stored as a small object: { basis: "+", bit: 0 }

function makeQubit(basis, bit) {
  return { basis: basis, bit: bit };
}

// A fair coin flip: 0 or 1
function randomBit() {
  return Math.random() < 0.5 ? 0 : 1;
}

// A random filter: "+" or "x"
function randomBasis() {
  return Math.random() < 0.5 ? "+" : "x";
}

// The key rule of quantum measurement:
//  - same filter as the photon was prepared in -> you get its bit for sure
//  - the other filter -> the answer is a coin flip, AND the photon
//    is changed: it now points along the filter you used
function measure(qubit, basis) {
  if (qubit.basis !== basis) {
    qubit.basis = basis;
    qubit.bit = randomBit();
  }
  return qubit.bit;
}

// Turn a basis + bit into an arrow for the screen
function arrow(basis, bit) {
  if (basis === "+") {
    return bit === 0 ? "↕" : "↔";
  }
  return bit === 0 ? "↗" : "↖";
}

// Name of a filter for the screen
function filterName(basis) {
  return basis === "+" ? "✚ Straight" : "✖ Diagonal";
}