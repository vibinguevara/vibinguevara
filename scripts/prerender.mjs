import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = process.cwd();
const distDir = path.join(root, 'dist');
const ssrEntryPath = path.join(root, 'dist-ssr', 'entry-server.js');
const template = fs.readFileSync(path.join(distDir, 'index.html'), 'utf-8');

const { renderRoute, ROUTES_SEO, buildJsonLd } = await import(
  pathToFileURL(ssrEntryPath).href
);

function escapeAttr(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function buildSeoHead(seo, jsonLd) {
  return `<!--SEO_HEAD_START-->
    <title>${escapeAttr(seo.title)}</title>
    <meta name="description" content="${escapeAttr(seo.description)}" />
    <meta name="keywords" content="${escapeAttr(seo.keywords)}" />
    <meta name="robots" content="${escapeAttr(seo.robots)}" />
    <link rel="canonical" href="${escapeAttr(seo.canonical)}" />
    <meta property="og:type" content="${escapeAttr(seo.ogType)}" />
    <meta property="og:site_name" content="Vibin Guevara — Healthcare Interoperability Portfolio" />
    <meta property="og:title" content="${escapeAttr(seo.title)}" />
    <meta property="og:description" content="${escapeAttr(seo.description)}" />
    <meta property="og:url" content="${escapeAttr(seo.canonical)}" />
    <meta property="og:image" content="${escapeAttr(seo.ogImage)}" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Vibinchandar Venkatasubramanian (Vibin Guevara) — Healthcare Interoperability Architect" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:site" content="@vibin_guvera" />
    <meta name="twitter:creator" content="@vibin_guvera" />
    <meta name="twitter:title" content="${escapeAttr(seo.title)}" />
    <meta name="twitter:description" content="${escapeAttr(seo.description)}" />
    <meta name="twitter:image" content="${escapeAttr(seo.ogImage)}" />
    <script id="schema-jsonld" type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    <!--SEO_HEAD_END-->`;
}

const routeOutputs = [
  { key: 'home', outFile: path.join(distDir, 'index.html') },
  { key: 'skills', outFile: path.join(distDir, 'skills', 'index.html') },
  { key: 'experience', outFile: path.join(distDir, 'experience', 'index.html') },
  { key: 'projects', outFile: path.join(distDir, 'projects', 'index.html') },
  {
    key: 'temple-tracker',
    outFile: path.join(distDir, 'projects', 'temple-tracker', 'index.html'),
  },
  { key: 'about', outFile: path.join(distDir, 'about', 'index.html') },
  {
    key: 'hl7-inspector',
    outFile: path.join(distDir, 'hl7-inspector', 'index.html'),
  },
  { key: 'contact', outFile: path.join(distDir, 'contact', 'index.html') },
  { key: 'not-found', outFile: path.join(distDir, '404.html') },
];

for (const { key, outFile } of routeOutputs) {
  const seo = ROUTES_SEO[key];
  const jsonLd = buildJsonLd(key);
  const appHtml = renderRoute(key);

  const headBlock = buildSeoHead(seo, jsonLd);
  const html = template
    .replace(/<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/, headBlock)
    .replace('<!--SSR_OUTLET-->', appHtml);

  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  fs.writeFileSync(outFile, html, 'utf-8');
  console.log(`Prerendered ${path.relative(root, outFile)} (${seo.path})`);
}

// Clean up temporary SSR bundle
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true });
