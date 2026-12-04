import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { publicPageSeo } from '../route-seo.js';

const distDirectory = join(process.cwd(), 'dist');
const siteUrl = 'https://auramail-iota.vercel.app';
const escapeAttribute = (value) => value
  .replaceAll('&', '&amp;')
  .replaceAll('"', '&quot;')
  .replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;');

const replaceTag = (html, expression, replacement) => {
  if (!expression.test(html)) return `${html}\n    ${replacement}`;
  return html.replace(expression, replacement);
};

const setMeta = (html, selector, tag) => replaceTag(
  html,
  new RegExp(`<meta\\s+${selector}[^>]*>`, 'i'),
  tag,
);
const setLink = (html, selector, tag) => replaceTag(
  html,
  new RegExp(`<link\\s+${selector}[^>]*>`, 'i'),
  tag,
);

const sourceHtml = readFileSync(join(distDirectory, 'index.html'), 'utf8');

for (const [route, metadata] of Object.entries(publicPageSeo)) {
  if (metadata.title.length !== 57 || metadata.description.length !== 158) {
    throw new Error(`SEO metadata for ${route} must be 57/158 characters (got ${metadata.title.length}/${metadata.description.length}).`);
  }

  const canonicalUrl = `${siteUrl}${route === '/' ? '/' : route}`;
  const title = escapeAttribute(metadata.title);
  const description = escapeAttribute(metadata.description);
  const canonical = escapeAttribute(canonicalUrl);
  let html = sourceHtml.replace(/<title>[\s\S]*?<\/title>/i, `<title>${title}</title>`);
  html = setMeta(html, 'name="title"', `<meta name="title" content="${title}" />`);
  html = setMeta(html, 'name="description"', `<meta name="description" content="${description}" />`);
  html = setMeta(html, 'property="og:title"', `<meta property="og:title" content="${title}" />`);
  html = setMeta(html, 'property="og:description"', `<meta property="og:description" content="${description}" />`);
  html = setMeta(html, 'property="og:url"', `<meta property="og:url" content="${canonical}" />`);
  html = setMeta(html, 'name="twitter:title"', `<meta name="twitter:title" content="${title}" />`);
  html = setMeta(html, 'name="twitter:description"', `<meta name="twitter:description" content="${description}" />`);
  html = setMeta(html, 'name="twitter:url"', `<meta name="twitter:url" content="${canonical}" />`);
  html = setLink(html, 'rel="canonical"', `<link rel="canonical" href="${canonical}" />`);

  const noScriptContent = `<noscript><main><h1>${escapeAttribute(metadata.heading)}</h1><p>${description}</p></main></noscript>`;
  html = html.replace('</body>', `  ${noScriptContent}\n  </body>`);

  const outputPath = route === '/' ? 'index.html' : `${route.slice(1)}.html`;
  writeFileSync(join(distDirectory, outputPath), html);
}
