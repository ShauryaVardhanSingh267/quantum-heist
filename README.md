# Quantum Heist

**A Hong Kong caper about money you cannot copy.**

Quantum Heist is a short browser game I made for my CCST final project. You join Uncle Raj, a small-time forger in Mong Kok, who wants to forge the Harbour Quantum Bank's new banknotes. Each "job" in the game turns one idea from the course into something you actually do: measure a photon, try to copy a banknote, tap a cable, catch a spy, and send a warning with entangled photons. Every plan fails, and the way it fails is the physics.

**Play it here:** https://shauryavardhansingh267.github.io/quantum-heist/
**Source code:** https://github.com/ShauryaVardhanSingh267/quantum-heist

You don't need to know any physics to play. Everything is explained in the game as you go.

---

## How to play

**Online (easiest):** open the link above in any browser, on a laptop or a phone.

**On your own computer:**

1. Download this repo (green **Code** button, then **Download ZIP**) or clone it:
   ```
   git clone https://github.com/ShauryaVardhanSingh267/quantum-heist.git
   ```
2. Open the folder and double-click `index.html`.

That's it. There is nothing to install. The game is plain HTML, CSS and JavaScript.

**The rules in one line:** you can't look at a photon directly. You can only put it through a filter, either **✚ Straight** or **✖ Diagonal**, and the filter answers with one bit, 0 or 1. Press **Start**, pick a job from the menu, and do them in order. The epilogue unlocks after all five jobs.

---

## The five jobs, and what each one teaches

| Job | What you do | Quantum idea |
|---|---|---|
| **1. Read the photon** | Uncle Raj gives you secret photons and you guess which filter to use. | **Qubits and measurement.** With the right filter you get the answer for certain. With the wrong filter you get a random 0 or 1, the photon changes to match the filter, and you can't even tell you were wrong. |
| **2. Copy the banknote** | Each note hides 8 photons. You scan them and print a copy, then the bank checks it. | **Quantum money and the no-cloning theorem.** You can't copy an unknown quantum state, so you have to measure it, and measuring damages it. Each photon passes the bank's check with chance 3/4, so an 8-photon copy passes only about 10% of the time, and scanning also ruins the original note. |
| **3. Steal the key** | You sit on the harbour cable between two bank vaults and choose which photons to measure. | **BB84 quantum key distribution.** Alice and Bob build a secret key from photons and then compare some of it in public. Every photon you measure has a 1 in 4 chance of causing a mismatch on a kept bit, so the more you learn, the more likely you get caught. |
| **4. Catch the spy** | Raj is caught and you now guard the cable. Each night you look at the compared bits and decide if a spy was there. | **Detecting an eavesdropper.** On a perfect cable only a spy causes mismatches. With about 8 bits checked, a full-time spy escapes only (3/4)⁸ ≈ 10% of the time, and checking more bits makes it far rarer. |
| **5. The faster-than-light warning** | Raj shares 20 entangled pairs with his crew and tries to warn them "Police coming!" by measuring his photons in different ways. | **Entanglement and no-signalling.** When both sides use the same filter their bits always match, but each side on its own just sees random bits, whatever the other side does. The match only shows up when they compare lists later, which needs a normal message. Entanglement can't send messages faster than light. |

### The twist ending

After the last job, Uncle Raj (now in Stanley Prison) points out the weak spot: the bank's "secret book", the list of every note's filters and bits, is just ordinary paper in an ordinary safe. Steal the book and you can read every photon perfectly.

He's right. Quantum physics protects the photons, not the people or the machines around them. Wiesner's quantum money only works if the bank keeps its records secret, and money that anyone could check without a secret book (public-key quantum money) is still an open research problem. Real quantum cryptography systems have also been hacked by attacking imperfect hardware, like the light detectors, instead of the physics. I wanted the game to end on that idea: the laws of physics can be perfect, but the devices built on them never are.

---

## How I made it

- **Built step by step.** I built the game one piece at a time and committed each step, so the commit history shows how it grew: title screen, then the qubit engine, then each job, then the ending and the art. You can see every step in the [commit history](https://github.com/ShauryaVardhanSingh267/quantum-heist/commits/main).
- **The qubit engine** (`js/qubit.js`) is about 40 lines and is the heart of the game. A photon has a filter type (✚ or ✖) and a bit. Measuring with the same filter gives the bit back. Measuring with the other filter gives a 50/50 random bit and changes the photon. Every job is built on that one rule.
- **Hand-drawn art.** I drew the three pictures myself (Uncle Raj on the title screen, the forger's mistake in Job 2, and the spy on the harbour cable in Job 3) and added them in the `images/` folder.


### Project structure

```
index.html        the page and title screen
style.css         how everything looks
images/           my drawings
js/qubit.js       the quantum engine: photons, filters and measurement
js/game.js        the menu and moving between screens
js/level1.js      Job 1: Read the photon
js/level2.js      Job 2: Copy the banknote (quantum money)
js/level3.js      Job 3: Steal the key (BB84)
js/level4.js      Job 4: Catch the spy
js/level5.js      Job 5: The faster-than-light warning (entanglement)
js/ending.js      the twist, the epilogue and The End
```

---

## Play-testing

I play-tested the game with 4 friends. Before they played, I asked them four yes/no questions, and then I asked the same questions again after they finished. I didn't help them while they played. I just noted where they got stuck.


---

## A note on how I used AI

I used Claude (an AI assistant) to make the play-test that my friends wrote their reviews on. Claude also helped me in writing the final readme that you are currently reading. Every creative part of this Project is me only and has no AI involved. The idea off making this game is original, the structure is original ,and the code is original. I have been a Computer Science student for 5 years now and thus, you can be assured that i do not need help of any artificial intelligence to write my code. Claude also did help me in writing the comments to my code so that it is more easy to understand for the examiner. Although those were also later rewritten by me in my words. The drawings, which I know are pretty bad, are also made by me. I am not the best at drawing but I tried my best.

---

## Facts the game relies on

- Measuring one of these photons with the matching filter gives a certain result. With the other filter the result is 50/50 and the photon's state changes.
- No-cloning theorem: no device can make a perfect copy of an arbitrary unknown quantum state.
- Quantum money was proposed by Stephen Wiesner around 1970 (published 1983).
- BB84 was invented by Charles Bennett and Gilles Brassard in 1984.
- A spy who measures and re-sends every photon causes a 25% error rate on the kept bits.
- Entangled photons give matching results when both sides use the same filter, but each side alone sees random bits, so they can't be used to send messages (no-signalling).

_Made by Shaurya Vardhan Singh for CCST9077._
