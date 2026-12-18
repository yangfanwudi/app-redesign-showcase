import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition, openBrowser } from "@remotion/renderer";

const browserExecutable = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const entry = path.resolve("src/index.ts");

const OUT_VERTICAL = process.env.OUT_VERTICAL || path.resolve("out", "promo_9x16.mp4");
const OUT_LANDSCAPE = process.env.OUT_LANDSCAPE || path.resolve("out", "promo_16x9.mp4");

const bundleLocation = await bundle({ entryPoint: entry });
const browser = await openBrowser("chrome", { browserExecutable });

async function renderJob(id, outPath) {
  const comp = await selectComposition({
    serveUrl: bundleLocation,
    id,
    puppeteerInstance: browser,
  });

  let lastBucket = -1;
  await renderMedia({
    composition: comp,
    serveUrl: bundleLocation,
    codec: "h264",
    crf: 18,
    pixelFormat: "yuv420p",
    audioCodec: "aac",
    outputLocation: outPath,
    puppeteerInstance: browser,
    concurrency: 4,
    onProgress: ({ progress }) => {
      const bucket = Math.floor(progress * 10);
      if (bucket > lastBucket) {
        lastBucket = bucket;
        console.log(`[${id}] ${bucket * 10}%`);
      }
    },
  });
  console.log(`DONE ${id} -> ${outPath}`);
}

try {
  await renderJob("XuexitongPromoVertical", OUT_VERTICAL);
  await renderJob("XuexitongPromoLandscape", OUT_LANDSCAPE);
} finally {
  await browser.close({ silent: true });
}
process.exit(0);
