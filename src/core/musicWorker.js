/** Synthesises the orchestra off the main thread, so building it never costs a frame. */
import { createBank } from './musicBank.js';

const transfer = [];
const plain = {
  createBuffer(count, length, sampleRate) {
    const channels = Array.from({ length: count }, () => new Float32Array(length));
    return { channels, sampleRate, getChannelData: (i) => channels[i] };
  },
};
const pack = ({ channels, sampleRate }) => { transfer.push(...channels.map((c) => c.buffer)); return { channels, sampleRate }; };

const { bank, jobs } = createBank(plain);
for (const job of jobs) job();
const data = {};
for (const [name, v] of Object.entries(bank)) data[name] = Array.isArray(v) ? v.map((s) => ({ midi: s.midi, buffer: pack(s.buffer) })) : pack(v);
self.postMessage(data, transfer);
