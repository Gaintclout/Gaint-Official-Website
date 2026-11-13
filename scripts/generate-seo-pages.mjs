import { readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { SITE_URL, getCanonicalPath, pages } from "../src/seoConfig.js";

const distDirectory = new URL("../dist/", import.meta.url);
const template = await readFile(new URL("index.html", distDirectory), "utf8");

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function replaceMeta(html, attribute, key, content) {
  const pattern = new RegExp(
    `<meta\\s+${attribute}="${key}"\\s+content="[^"]*"\\s*\\/>`,
  );
  return html.replace(
    pattern,
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`,
  );
}

for (const [route, page] of Object.entries(pages)) {
  if (route === "/" || route === "/service") continue;

  const canonicalPath = getCanonicalPath(route);
  const canonical = `${SITE_URL}${canonicalPath}`;
  let html = template.replace(
    /<title>[\s\S]*?<\/title>/,
    `<title>${escapeHtml(page.title)}</title>`,
  );

  html = replaceMeta(html, "name", "description", page.description);
  html = replaceMeta(html, "property", "og:title", page.title);
  html = replaceMeta(html, "property", "og:description", page.description);
  html = replaceMeta(html, "property", "og:url", canonical);
  html = replaceMeta(html, "name", "twitter:title", page.title);
  html = replaceMeta(html, "name", "twitter:description", page.description);
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/>/,
    `<link rel="canonical" href="${canonical}" />`,
  );

  await writeFile(join(distDirectory.pathname, `${route.slice(1)}.html`), html);
}

console.log("Generated route-specific SEO HTML pages.");
