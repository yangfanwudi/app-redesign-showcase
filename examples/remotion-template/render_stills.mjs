import path from "node:path";
import { bundle } from "@remotion/bundler";
import { renderStill, selectComposition, openBrowser } from "@remotion/renderer";

const browserExecutable = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const entry = path.resolve("src/index.ts");
const outDir = path.resolve("..", "preview-stills");

const bundleLocation = await bundle({ entryPoint: entry });
const browser = await openBrowser("chrome", { browserExecutable });

try {
  const vComp = await selectComposition({
    serveUrl: bundleLocation,
    id: "XuexitongPromoVertical",
    puppeteerInstance: browser,
  });
  const hComp = await selectComposition({
    serveUrl: bundleLocation,
    id: "XuexitongPromoLandscape",
    puppeteerInstance: browser,
  });

  const jobs = [
    [vComp, "v_115.png", 115],
    [vComp, "v_216.png", 216],
    [vComp, "v_990.png", 990],
    [hComp, "h_990.png", 990],
  ];

  for (const [comp, name, frame] of jobs) {
    await renderStill({
      composition: comp,
      serveUrl: bundleLocation,
      output: path.join(outDir, name),
      frame,
      puppeteerInstance: browser,
    });
    console.log("Rendered still:", name);
  }
} finally {
  await browser.close({ silent: true });
}
process.exit(0);
