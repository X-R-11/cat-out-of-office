import fs from 'node:fs';
import path from 'node:path';
const line = 'Out of office: my human is on vacation, so all urgent matters will be handled by me staring at them until they become non-urgent.';
const inDir = process.env.MAKEFUN_INPUT_DIR || '/input';
const outDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
let files = [];
try { files = fs.readdirSync(inDir).filter(f => f.endsWith('.in')).sort(); } catch {}
if (files.length) {
  fs.mkdirSync(outDir, { recursive: true });
  for (const f of files) {
    const outPath = path.join(outDir, f.replace(/\.in$/, '.out'));
    fs.writeFileSync(outPath, line + '\n');
    fs.chmodSync(outPath, 0o644);
  }
}
console.log(line);
