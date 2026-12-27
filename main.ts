import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = readdirSync(inputDir)[0];
const bytes = readFileSync(inputDir + "/" + name);

for (let i = 0; i < bytes.length; i++) {
  const byte = bytes[i];
  if ((byte >= 65 && byte <= 90) || (byte >= 97 && byte <= 122)) {
    bytes[i] = byte ^ 32;
  }
}

writeFileSync(outputDir + "/" + name.replace(/\.in$/, ".out"), bytes);
