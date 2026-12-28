// Draws the logo as vector paths and writes ../src/assets/logo.json.
// The mark follows source/logo-original.png point by point. The letters come from the Jost font.
import { readFileSync, writeFileSync } from 'node:fs';
import opentype from 'opentype.js';
import wawoff2 from 'wawoff2';

const load = async (set) => {
  const file = new URL(`./node_modules/@fontsource/jost/files/jost-${set}-700-normal.woff2`, import.meta.url);
  const font = Buffer.from(await wawoff2.decompress(readFileSync(file)));
  return opentype.parse(font.buffer.slice(font.byteOffset, font.byteOffset + font.length));
};
const CAP = 226; // height of a capital letter in the original
const BASE = 279; // baseline in the original
let x = 340;
const write = (font, sample, text) => {
  const size = (CAP * font.unitsPerEm) / font.charToGlyph(sample).getBoundingBox().y2;
  let path = '';
  for (const char of text) {
    const glyph = font.charToGlyph(char);
    path += glyph.getPath(x, BASE, size).toPathData(1);
    x += (glyph.advanceWidth * size) / font.unitsPerEm + 2;
  }
  return path;
};
const word = write(await load('cyrillic'), 'К', 'КСУОД');
x += 52;
const ips = write(await load('latin'), 'I', 'IPS');
const mark = 'M0 0 279 279H186L0 93ZM0 140 139 279H0ZM102 53H274L188 139Z';
writeFileSync(new URL('../src/assets/logo.json', import.meta.url), JSON.stringify({ w: Math.ceil(x), mark, word, ips }));
