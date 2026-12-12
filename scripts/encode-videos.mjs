import { execSync } from "node:child_process";
import { mkdirSync, statSync } from "node:fs";

const SRC = "public/assets/videos";
const OUT = "public/assets/videos/opt";
mkdirSync(OUT, { recursive: true });

// [source, height, h264-crf] — hero plays large, everything else in containers
const targets = [
  ["hero.mp4", 720, 25],
  ["smallHero.mp4", 540, 25],
  ["highlight-first.mp4", 540, 26],
  ["hightlight-third.mp4", 540, 26],
  ["hightlight-sec.mp4", 540, 26],
  ["hightlight-fourth.mp4", 540, 26],
  ["explore.mp4", 540, 26],
  ["frame.mp4", 540, 26],
];

const mb = (f) => (statSync(f).size / 1048576).toFixed(2);

for (const [name, h, crf] of targets) {
  const base = name.replace(/\.mp4$/, "");
  const scale = `scale=-2:${h}`;
  console.log(`\n=== ${name} → ${h}p ===`);
  execSync(
    `ffmpeg -y -i ${SRC}/${name} -vf "${scale}" -c:v libvpx-vp9 -crf 32 -b:v 0 -row-mt 1 -cpu-used 4 -an ${OUT}/${base}.vp9.webm`,
    { stdio: "inherit" },
  );
  execSync(
    `ffmpeg -y -i ${SRC}/${name} -vf "${scale}" -c:v libx264 -crf ${crf} -preset slow -an -movflags +faststart ${OUT}/${base}.h264.mp4`,
    { stdio: "inherit" },
  );
  execSync(
    `ffmpeg -y -i ${SRC}/${name} -frames:v 1 -q:v 4 ${OUT}/${base}.poster.jpg`,
    { stdio: "inherit" },
  );
  console.log(
    `orig ${mb(`${SRC}/${name}`)} MB → vp9 ${mb(`${OUT}/${base}.vp9.webm`)} MB / h264 ${mb(`${OUT}/${base}.h264.mp4`)} MB`,
  );
}
