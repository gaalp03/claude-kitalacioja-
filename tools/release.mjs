// Packs the static game into release/hardhat-valley-crazygames.zip (index.html at the zip root).
import { FIRST, LATER, MUSIC, STATIONS, audioPath } from '../src/core/audioAssets.js';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';

const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const files = ['index.html', 'style.css', 'build/game.js', 'CREDITS.md'];
files.push(...[...FIRST, ...LATER, ...MUSIC, ...STATIONS.flatMap((s) => s.tracks.map(([file]) => file))].map(audioPath));
files.push('assets/fonts/OFL.txt', 'assets/fonts/barlow-condensed-600.woff2', 'assets/fonts/barlow-condensed-800.woff2');

// minimal zip writer (deflate), no dependencies
const crcTable = new Uint32Array(256).map((_, n) => {
  let c = n;
  for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
  return c >>> 0;
});
const crc32 = (buf) => {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
};
const chunks = [];
const central = [];
let offset = 0;
for (const f of files) {
  const data = fs.readFileSync(path.join(root, f));
  const name = Buffer.from(f);
  const compressible = !/\.(mp3|woff2|png|jpg)$/i.test(f);
  const comp = compressible ? zlib.deflateRawSync(data, { level: 9 }) : data;
  const method = compressible ? 8 : 0;
  const crc = crc32(data);
  const local = Buffer.alloc(30);
  local.writeUInt32LE(0x04034b50, 0);
  local.writeUInt16LE(20, 4);
  local.writeUInt16LE(0, 6);
  local.writeUInt16LE(method, 8);
  local.writeUInt32LE(0, 10);
  local.writeUInt32LE(crc, 14);
  local.writeUInt32LE(comp.length, 18);
  local.writeUInt32LE(data.length, 22);
  local.writeUInt16LE(name.length, 26);
  local.writeUInt16LE(0, 28);
  chunks.push(local, name, comp);
  const cen = Buffer.alloc(46);
  cen.writeUInt32LE(0x02014b50, 0);
  cen.writeUInt16LE(20, 4);
  cen.writeUInt16LE(20, 6);
  cen.writeUInt16LE(0, 8);
  cen.writeUInt16LE(method, 10);
  cen.writeUInt32LE(0, 12);
  cen.writeUInt32LE(crc, 16);
  cen.writeUInt32LE(comp.length, 20);
  cen.writeUInt32LE(data.length, 24);
  cen.writeUInt16LE(name.length, 28);
  cen.writeUInt32LE(0, 30);
  cen.writeUInt32LE(0, 34);
  cen.writeUInt32LE(0, 38);
  cen.writeUInt32LE(offset, 42);
  central.push(cen, name);
  offset += local.length + name.length + comp.length;
}
const cenSize = central.reduce((a, b) => a + b.length, 0);
const end = Buffer.alloc(22);
end.writeUInt32LE(0x06054b50, 0);
end.writeUInt16LE(files.length, 8);
end.writeUInt16LE(files.length, 10);
end.writeUInt32LE(cenSize, 12);
end.writeUInt32LE(offset, 16);
fs.mkdirSync(path.join(root, 'release'), { recursive: true });
const out = path.join(root, 'release', 'hardhat-valley-crazygames.zip');
fs.writeFileSync(out, Buffer.concat([...chunks, ...central, end]));
const total = files.reduce((a, f) => a + fs.statSync(path.join(root, f)).size, 0);
console.log(`${files.length} files, ${(total / 1e6).toFixed(2)} MB raw -> ${out} (${(fs.statSync(out).size / 1e6).toFixed(2)} MB)`);
