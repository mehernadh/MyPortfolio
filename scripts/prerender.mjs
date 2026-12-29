import { readFile, writeFile, copyFile } from "node:fs/promises";
import { build } from "vite";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
// Render the same components to static markup for search, fast first paint and offline use.
await build({
  build: { ssr: "src/App.jsx", outDir: ".ssr", emptyOutDir: true },
});
const { default: App } = await import("../.ssr/App.js");
const html = await readFile("dist/index.html", "utf8");
const rendered = renderToString(createElement(App));
const page = html.replace(
  '<div id="root"></div>',
  () => '<div id="root">' + rendered + "</div>",
);
await writeFile("dist/index.html", page);
await copyFile("THIRD-PARTY-NOTICES.txt", "dist/THIRD-PARTY-NOTICES.txt");
// The preview is a second, self-contained entry point that also works on file://.
const script = page.match(/<script [^>]*src="\.\/([^"]+\.js)"[^>]*><\/script>/);
const sheet = page.match(/<link [^>]*href="\.\/([^"]+\.css)"[^>]*>/);
if (!script || !sheet) throw new Error("Unexpected Vite output");
const js = await readFile("dist/" + script[1], "utf8");
const css = await readFile("dist/" + sheet[1], "utf8");
const standalone = page
  .replace(
    script[0],
    () =>
      '<script type="module">' +
      js.replaceAll("</script", "<\\/script") +
      "</script>",
  )
  .replace(sheet[0], () => "<style>" + css + "</style>");
const notices = await readFile("THIRD-PARTY-NOTICES.txt", "utf8");
await writeFile(
  "Portfolio.html",
  standalone + "\n<!-- " + notices.replaceAll("--", "- -") + " -->",
);
