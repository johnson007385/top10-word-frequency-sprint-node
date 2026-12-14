// Fastest Top-10 Word Frequency Sprint in Node.
//
// Reads the one input file in /input (lowercase a-z words separated by
// whitespace) and writes the ten most frequent words to the matching file
// in /output, one "<word> <count>" per line, count descending and ties in
// ascending lexicographic (byte) order.
//
// Approach: one pass over the raw bytes. Each word is hashed (FNV-1a) while
// it is scanned and counted in a custom open-addressing hash table that
// stores the word's offset and length in the input buffer instead of a
// string, so no string is allocated per occurrence. A hash hit is always
// confirmed by comparing the actual bytes, so words that merely share a
// hash are never merged. The best ten are then picked by scanning the
// table once, comparing counts first and word bytes only on ties.
const fs = require('node:fs');

const name = fs.readdirSync('/input')[0];
const buf = fs.readFileSync('/input/' + name);
const n = buf.length;

// Smaller files can still hold tens of thousands of distinct short words,
// so they start with the larger table; bigger files grow it as needed.
let cap = n < 1100000 ? 131072 : 32768;
let mask = cap - 1;
let used = 0;
let starts = new Int32Array(cap);
let lens = new Int32Array(cap);
let cnts = new Int32Array(cap);
let hashes = new Int32Array(cap);

let i = 0;
while (i < n) {
  let c = buf[i];
  while (c < 97 || c > 122) { // skip whitespace (space, tab, LF, CR)
    if (++i >= n) break;
    c = buf[i];
  }
  if (i >= n) break;

  const start = i;
  let hash = -375076303; // FNV-1a offset basis, as a signed 32-bit int
  while (i < n) {
    c = buf[i];
    if (c < 97 || c > 122) break;
    hash = Math.imul(hash ^ c, 16777619); // FNV prime
    i++;
  }
  const len = i - start;
  const hv = Math.imul(hash ^ len, 2654435761);
  let h = hv & mask;
  while (true) {
    if (!cnts[h]) {
      starts[h] = start;
      lens[h] = len;
      cnts[h] = 1;
      hashes[h] = hv;
      if (++used * 10 > cap * 7) { // grow at 70% load
        const os = starts, ol = lens, oc = cnts, oh = hashes;
        cap *= 2;
        mask = cap - 1;
        starts = new Int32Array(cap);
        lens = new Int32Array(cap);
        cnts = new Int32Array(cap);
        hashes = new Int32Array(cap);
        for (let q = 0; q < os.length; q++) {
          if (!oc[q]) continue;
          let hh = oh[q] & mask;
          while (cnts[hh]) hh = (hh + 1) & mask;
          starts[hh] = os[q];
          lens[hh] = ol[q];
          cnts[hh] = oc[q];
          hashes[hh] = oh[q];
        }
      }
      break;
    }
    if (hashes[h] === hv && lens[h] === len) {
      const s0 = starts[h];
      let eq = true;
      for (let q = 0; q < len; q++) {
        if (buf[s0 + q] !== buf[start + q]) { eq = false; break; }
      }
      if (eq) {
        cnts[h]++;
        break;
      }
    }
    h = (h + 1) & mask;
  }
}

// Pick the best ten: count descending, then word bytes ascending (a word
// that is a prefix of another comes first, via the length difference).
function cmpWord(s1, l1, s2, l2) {
  const m = l1 < l2 ? l1 : l2;
  for (let q = 0; q < m; q++) {
    const d = buf[s1 + q] - buf[s2 + q];
    if (d) return d;
  }
  return l1 - l2;
}

const topS = [], topL = [], topC = [];
for (let q = 0; q < cap; q++) {
  const count = cnts[q];
  if (!count) continue;
  if (topC.length === 10) {
    const worst = topC[9];
    if (count < worst) continue;
    if (count === worst && cmpWord(starts[q], lens[q], topS[9], topL[9]) >= 0) continue;
  }
  let j = topC.length;
  while (j > 0 && (topC[j - 1] < count ||
      (topC[j - 1] === count && cmpWord(starts[q], lens[q], topS[j - 1], topL[j - 1]) < 0))) j--;
  topS.splice(j, 0, starts[q]);
  topL.splice(j, 0, lens[q]);
  topC.splice(j, 0, count);
  if (topC.length > 10) {
    topS.pop();
    topL.pop();
    topC.pop();
  }
}

let out = '';
for (let k = 0; k < topC.length; k++) {
  out += buf.toString('latin1', topS[k], topS[k] + topL[k]) + ' ' + topC[k] + '\n';
}
fs.writeFileSync('/output/' + name.slice(0, -3) + '.out', out);
