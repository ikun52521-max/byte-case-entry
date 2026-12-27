import { readdirSync, readFileSync, writeFileSync } from "node:fs";

const inputDirectory = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDirectory = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputName = readdirSync(inputDirectory)[0];
const bytes = readFileSync(inputDirectory + "/" + inputName);

for (let index = 0; index < bytes.length; index++) {
  const byte = bytes[index];
  const isUppercase = byte >= 65 && byte <= 90;
  const isLowercase = byte >= 97 && byte <= 122;
  if (isUppercase || isLowercase) {
    bytes[index] = byte ^ 32;
  }
}

const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(outputDirectory + "/" + outputName, bytes);
