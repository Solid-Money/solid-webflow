// Adds schema.org JSON-LD to the built pages. Hand-written: the Webflow importer
// leaves this file alone, and running after the build means a re-import of the
// pages can't remove the markup.
//
// The FAQ and article markup is read from each built page, so it always says
// what the visitor sees.
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath, URL } from 'node:url';

import { parse } from 'parse5';

const SITE = 'https://www.solid.xyz';
const ORG_ID = `${SITE}/#organization`;
const IOS = 'https://apps.apple.com/app/id6758618401';
const ANDROID = 'https://play.google.com/store/apps/details?id=xyz.solid.android';
const LOGO = `${SITE}/wf/68380f669498be506ce62c45/6a098bec46e3fb9a03af4ec5_solid-logo.png`;
const DESCRIPTION =
  'Solid is a non-custodial money app where you earn variable yield on what you hold and spend with a virtual Visa card.';

export const organization = {
  '@type': 'Organization',
  '@id': ORG_ID,
  name: 'Solid',
  url: `${SITE}/`,
  logo: { '@type': 'ImageObject', url: LOGO },
  description: DESCRIPTION,
  email: 'hello@solid.xyz',
  sameAs: ['https://x.com/SolidYield', 'https://t.me/SolidYield', IOS, ANDROID],
};

const website = {
  '@type': 'WebSite',
  '@id': `${SITE}/#website`,
  name: 'Solid',
  url: `${SITE}/`,
  inLanguage: 'en',
  publisher: { '@id': ORG_ID },
};

// No aggregateRating: add one only from real store ratings.
const app = {
  '@type': 'MobileApplication',
  '@id': `${SITE}/#app`,
  name: 'Solid',
  url: `${SITE}/app`,
  description: DESCRIPTION,
  applicationCategory: 'FinanceApplication',
  operatingSystem: 'iOS, Android',
  downloadUrl: [IOS, ANDROID],
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  publisher: { '@id': ORG_ID },
};

/** Every element under `node` that passes `test`, in document order. */
function findAll(node, test, out = []) {
  if (node.tagName && test(node)) out.push(node);
  for (const child of node.childNodes ?? []) findAll(child, test, out);
  return out;
}

const attr = (node, name) => node.attrs?.find((a) => a.name === name)?.value;
const byTag = (tag) => (node) => node.tagName === tag;

function text(node) {
  if (node.nodeName === '#text') return node.value;
  if (node.tagName === 'br') return ' ';
  return (node.childNodes ?? []).map(text).join('');
}
const clean = (node) => text(node).replace(/\s+/g, ' ').trim();

/** An answer without its trailing "read more" link, which means nothing out of context. */
function answerText(paragraphs) {
  const parts = paragraphs.map((p) => {
    const kids = (p.childNodes ?? []).filter((n) => clean(n) !== '');
    const at = kids.findLastIndex((n) => n.tagName === 'a');
    const trailing =
      at > 0 &&
      /^\.?$/.test(
        kids
          .slice(at + 1)
          .map(clean)
          .join('')
      );
    return clean({ childNodes: trailing ? kids.slice(0, at) : (p.childNodes ?? []) });
  });
  return parts.filter(Boolean).join(' ');
}

/** The questions in the page's "Questions, answered" section. */
export function readFaq(document) {
  const section = findAll(document, byTag('section')).find((s) =>
    findAll(s, byTag('h2')).some((h) => /^questions, ?answered$/i.test(clean(h)))
  );
  if (!section) return [];
  const isQuestion = (n) =>
    n.tagName === 'summary' || (n.tagName === 'button' && attr(n, 'aria-expanded') !== undefined);
  return findAll(section, isQuestion)
    .map((question) => ({
      question: clean(question),
      answer: answerText(findAll(question.parentNode, byTag('p'))),
    }))
    .filter(({ question, answer }) => question && answer);
}

function faqPage(faq, url) {
  return {
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: faq.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };
}

/** "Dec 22, 2026" -> "2026-12-22" */
export function isoDate(value) {
  const time = Date.parse(`${value} UTC`);
  if (Number.isNaN(time)) throw new Error(`structured-data: can't read the date "${value}"`);
  return new Date(time).toISOString().slice(0, 10);
}

export function article(post) {
  const url = `${SITE}/post/${post.slug}`;
  return {
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.summary,
    ...(post.mainImage && { image: [new URL(post.mainImage, SITE).href] }),
    datePublished: isoDate(post.date),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: url,
  };
}

/** The page with its old JSON-LD removed and `graph` added before </head>. */
export function withJsonLd(html, graph) {
  const old = /<script\b[^>]*type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>\s*/g;
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(
    /</g,
    '\\u003c'
  );
  const stripped = html.replace(old, '');
  const at = stripped.indexOf('</head>');
  if (at < 0) throw new Error('structured-data: the page has no </head>');
  return `${stripped.slice(0, at)}<script type="application/ld+json">${json}</script>\n${stripped.slice(at)}`;
}

async function posts(root) {
  const dir = join(root, 'src/content/blog-posts');
  const names = (await readdir(dir)).filter((name) => name.endsWith('.json'));
  const all = await Promise.all(
    names.map(async (name) => JSON.parse(await readFile(join(dir, name), 'utf8')))
  );
  return all.filter((post) => !post.draft);
}

export async function addStructuredData(root, dist) {
  const update = async (file, build) => {
    const path = join(dist, file);
    const html = await readFile(path, 'utf8');
    await writeFile(path, withJsonLd(html, build(html)));
  };
  const faqOf = (html, file) => {
    const faq = readFaq(parse(html));
    if (!faq.length) throw new Error(`structured-data: no FAQ found in ${file}`);
    return faq;
  };

  await update('index.html', (html) => [
    organization,
    website,
    app,
    faqPage(faqOf(html, 'index.html'), `${SITE}/`),
  ]);
  await update('compare.html', (html) => [
    organization,
    faqPage(faqOf(html, 'compare.html'), `${SITE}/compare`),
  ]);
  // These carried the old markup, with an out-of-date product description.
  for (const file of ['about.html', 'app.html']) await update(file, () => [organization, app]);
  for (const file of ['blog.html', 'refer.html', 'whats-new.html']) {
    await update(file, () => [organization]);
  }
  const blog = await posts(root);
  for (const post of blog) {
    await update(`post/${post.slug}.html`, () => [organization, article(post)]);
  }
  return blog.length;
}

/** Astro integration. */
export default function structuredData() {
  let root;
  return {
    name: 'structured-data',
    hooks: {
      'astro:config:done': ({ config }) => {
        root = fileURLToPath(config.root);
      },
      'astro:build:done': async ({ dir, logger }) => {
        const count = await addStructuredData(root, fileURLToPath(dir));
        logger.info(`JSON-LD added to 7 pages and ${count} blog posts`);
      },
    },
  };
}
