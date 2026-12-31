/* Maia3 5M inference worker. The model uses the published 4352-move vocabulary. */
importScripts('https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/ort.min.js');

ort.env.wasm.wasmPaths = 'https://cdn.jsdelivr.net/npm/onnxruntime-web@1.31.1/dist/';
ort.env.wasm.numThreads = 1;

const PIECE_CHANNEL = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 };
const PROMOTION_CHANNEL = { q: 0, r: 1, b: 2, n: 3 };
let sessionPromise = null;

function modelSession(modelUrl) {
  if (!sessionPromise) {
    sessionPromise = ort.InferenceSession.create(modelUrl, {
      executionProviders: ['wasm'],
      graphOptimizationLevel: 'basic'
    }).catch((error) => {
      sessionPromise = null;
      throw error;
    });
  }
  return sessionPromise;
}

function tokenizeFen(fen) {
  const fields = String(fen || '').trim().split(/\s+/);
  const placement = (fields[0] || '').split('/');
  const turn = fields[1];
  if (placement.length !== 8 || (turn !== 'w' && turn !== 'b')) throw new Error('Invalid FEN for Maia3');

  const tokens = new Float32Array(64 * 12);
  for (let row = 0; row < 8; row++) {
    let file = 0;
    for (const symbol of placement[row]) {
      if (/^[1-8]$/.test(symbol)) {
        file += Number(symbol);
        continue;
      }
      const type = symbol.toLowerCase();
      if (!(type in PIECE_CHANNEL) || file > 7) throw new Error('Invalid board placement for Maia3');
      const rank = 8 - row;
      const mappedRank = turn === 'b' ? 9 - rank : rank;
      const mappedColor = turn === 'b'
        ? (symbol === symbol.toUpperCase() ? 'b' : 'w')
        : (symbol === symbol.toUpperCase() ? 'w' : 'b');
      const square = (mappedRank - 1) * 8 + file;
      const channel = PIECE_CHANNEL[type] + (mappedColor === 'b' ? 6 : 0);
      tokens[square * 12 + channel] = 1;
      file++;
    }
    if (file !== 8) throw new Error('Invalid board rank for Maia3');
  }
  return tokens;
}

function moveIndex(uci, turn) {
  const match = /^([a-h][1-8])([a-h][1-8])([qrbn])?$/.exec(String(uci || ''));
  if (!match) return -1;
  let from = match[1];
  let to = match[2];
  if (turn === 'b') {
    from = from[0] + String(9 - Number(from[1]));
    to = to[0] + String(9 - Number(to[1]));
  }
  const source = (Number(from[1]) - 1) * 8 + from.charCodeAt(0) - 97;
  const target = (Number(to[1]) - 1) * 8 + to.charCodeAt(0) - 97;
  if (!match[3]) return source * 64 + target;
  const promotion = PROMOTION_CHANNEL[match[3]];
  return 4096 + ((from.charCodeAt(0) - 97) * 8 + to.charCodeAt(0) - 97) * 4 + promotion;
}

function probabilities(values, temperature) {
  const temp = Math.max(0.0001, Number(temperature) || 0.0001);
  const max = Math.max(...values.map((x) => x / temp));
  const weights = values.map((x) => Math.exp(Math.max(-80, x / temp - max)));
  const sum = weights.reduce((a, b) => a + b, 0) || 1;
  return weights.map((x) => x / sum);
}

function valueToCentipawns(logits) {
  const max = Math.max(logits[0], logits[1], logits[2]);
  const exp = logits.map((x) => Math.exp(x - max));
  const total = exp.reduce((a, b) => a + b, 0) || 1;
  const expected = Math.max(0.001, Math.min(0.999, (exp[2] + exp[1] * 0.5) / total));
  return Math.round(Math.log(expected / (1 - expected)) / 0.00368208);
}

function sampledMove(indices, probs) {
  let roll = Math.random();
  for (let i = 0; i < probs.length; i++) {
    roll -= probs[i];
    if (roll <= 0) return indices[i].uci;
  }
  return indices[indices.length - 1].uci;
}

async function analyze(message) {
  const turn = message.turn;
  const moves = Array.isArray(message.moves) ? message.moves : [];
  if (!moves.length) return { id: message.id, lines: [], best: null };

  const indexed = moves.map((uci) => ({ uci, index: moveIndex(uci, turn) }))
    .filter((item) => item.index >= 0 && item.index < 4352);
  if (!indexed.length) throw new Error('Maia3 found no encodable legal moves');

  const modelUrl = message.modelUrl || new URL('maia3/maia3-5m.fp16.onnx', self.location.href).href;
  const session = await modelSession(modelUrl);
  const tokens = tokenizeFen(message.fen);
  const results = await session.run({
    tokens: new ort.Tensor('float32', tokens, [1, 64, 12]),
    elo_self: new ort.Tensor('float32', new Float32Array([Number(message.elo) || 1400]), [1]),
    elo_oppo: new ort.Tensor('float32', new Float32Array([Number(message.elo) || 1400]), [1])
  });
  const policy = results.logits_move.data;
  const value = results.logits_value.data;
  const legalLogits = indexed.map((item) => Number(policy[item.index]));
  const legalProbabilities = probabilities(legalLogits, 1);
  const ranked = indexed.map((item, i) => ({ ...item, probability: legalProbabilities[i], logit: legalLogits[i] }))
    .sort((a, b) => b.probability - a.probability);
  const cp = valueToCentipawns(Array.from(value).slice(0, 3));
  const count = Math.max(1, Math.min(Number(message.multipv) || 1, ranked.length));
  const lines = ranked.slice(0, count).map((item) => ({ sc: cp, pv: [item.uci], policy: item.probability }));
  const choice = probabilities(indexed.map((item) => Number(policy[item.index])), Number(message.temperature) || 0);
  const best = sampledMove(indexed, choice);
  return { id: message.id, lines, best, score: cp };
}

self.onmessage = (event) => {
  const message = event.data || {};
  analyze(message)
    .then((result) => self.postMessage(result))
    .catch((error) => self.postMessage({ id: message.id, error: String(error && error.message || error) }));
};
