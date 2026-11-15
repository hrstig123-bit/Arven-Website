import fs from "node:fs";

const [,, inputPath, outputPath] = process.argv;
if (!inputPath || !outputPath) {
  console.error("Usage: node save-capture.mjs <cdp-json> <output.jpg>");
  process.exit(1);
}

const payload = JSON.parse(fs.readFileSync(inputPath, "utf8"));
const raw =
  payload.result?.value ??
  payload.result?.result?.value ??
  payload.value;

const parsed = typeof raw === "string" ? JSON.parse(raw) : raw;
if (!parsed?.data) {
  console.error("No image data in CDP payload", parsed);
  process.exit(1);
}

const base64 = parsed.data.replace(/^data:image\/\w+;base64,/, "");
fs.writeFileSync(outputPath, Buffer.from(base64, "base64"));
console.log(
  JSON.stringify({
    ready: parsed.ready,
    product: parsed.product,
    width: parsed.w,
    height: parsed.h,
    bytes: fs.statSync(outputPath).size,
    outputPath,
  }),
);
