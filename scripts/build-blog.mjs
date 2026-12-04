// Builds the blog as plain static HTML (no React), so search engines get the
// full article text in the first response. Reads content/blog/*.md, writes
// dist/blog/index.html + dist/blog/<slug>/index.html, and regenerates
// dist/sitemap.xml with every public page and post.
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';

const SITE = 'https://www.splitpe.xyz';
const PLAY_URL =
  'https://play.google.com/store/apps/details?id=com.raotechnologies.splitpe&referrer=utm_source%3Dwebsite%26utm_medium%3Dblog';
const DEFAULT_DATE = '2026-12-05';
const SRC = 'content/blog';
const DIST = 'dist';

// Pages served by the React app (see static-routes.mjs), for the sitemap.
const APP_PAGES = [
  { path: '/', priority: '1.0', changefreq: 'weekly' },
  { path: '/blog/', priority: '0.8', changefreq: 'weekly' },
  { path: '/support/', priority: '0.5', changefreq: 'monthly' },
  { path: '/privacy-policy/', priority: '0.3', changefreq: 'yearly' },
  { path: '/terms-and-conditions/', priority: '0.3', changefreq: 'yearly' },
  { path: '/delete-account/', priority: '0.2', changefreq: 'yearly' },
];

// Order on the blog index (strongest search intent first).
const ORDER = [
  'splitwise-alternative-india',
  'split-trip-expenses-with-friends',
  'roommate-expense-sharing',
  'split-expenses-college-students',
  'split-trek-expenses-with-friends',
  'split-turf-booking-cost-with-friends',
  'split-expenses-multiple-currencies',
];

const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const stripMd = (s) => s.replace(/\*\*|__|\*|`/g, '').replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').trim();

function parse(file) {
  const raw = readFileSync(join(SRC, file), 'utf8');
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`build-blog: no front matter in ${file}`);
  const meta = {};
  for (const line of m[1].split('\n')) {
    const kv = line.match(/^(\w+):\s*(.*)$/);
    if (kv) meta[kv[1]] = kv[2].replace(/^"(.*)"$/, '$1');
  }
  for (const key of ['title', 'slug', 'meta_description']) {
    if (!meta[key]) throw new Error(`build-blog: ${file} has no ${key}`);
  }

  let body = m[2]
    // Editorial notes that must never be published.
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/^\*(Fact check|Internal links|Related reading)[^\n]*\n?/gm, '')
    // The page template renders the title as the H1.
    .replace(/^# [^\n]*\n/m, '')
    // Drafts link to each other as ./slug.md or /blog/slug.
    .replace(/\]\(\.\/([\w-]+)\.md\)/g, '](/blog/$1/)')
    .replace(/\]\(\/blog\/([\w-]+)\)/g, '](/blog/$1/)')
    .trim();
  // Drop horizontal rules left dangling at the end after notes were removed.
  body = body.replace(/(\n+---\s*)+$/, '').trim();

  const words = body.split(/\s+/).length;
  const faq = [];
  const faqSection = body.split(/^## (?:FAQ|Frequently asked questions|Common questions|Quick answers)[^\n]*$/im)[1];
  if (faqSection) {
    const re = /^\*\*(.+?\?)\*\*\s*\n([\s\S]+?)(?=\n\s*\n|$)/gm;
    let q;
    while ((q = re.exec(faqSection.split(/^## /m)[0]))) {
      faq.push({ q: stripMd(q[1]), a: stripMd(q[2].replace(/\n/g, ' ')) });
    }
  }

  return {
    ...meta,
    date: meta.date || DEFAULT_DATE,
    html: marked.parse(body, { gfm: true }),
    minutes: Math.max(1, Math.round(words / 200)),
    faq,
  };
}

const CSS = `
:root{--ink:#0b1530;--text:#334155;--muted:#64748b;--line:#e2e8f0;--brand:#4F46E5;--brand-ink:#3730a3;--soft:#eef2ff;--green:#15803d;--bg:#f8fafc;--card:#fff}
*{box-sizing:border-box}html{-webkit-text-size-adjust:100%}
body{margin:0;background:var(--bg);color:var(--text);font:400 17px/1.75 Inter,system-ui,-apple-system,Segoe UI,Roboto,sans-serif}
a{color:var(--brand)}a:hover{color:var(--brand-ink)}
.wrap{max-width:760px;margin:0 auto;padding:0 16px}
header.top{position:sticky;top:0;z-index:5;background:rgba(248,250,252,.9);backdrop-filter:blur(10px);border-bottom:1px solid var(--line)}
header.top .wrap{max-width:1040px;display:flex;align-items:center;justify-content:space-between;gap:12px;height:60px}
.logo{display:flex;align-items:center;gap:8px;font:800 20px/1 Outfit,Inter,sans-serif;color:var(--ink);text-decoration:none}
.logo img{width:30px;height:30px;border-radius:8px}
.nav{display:flex;align-items:center;gap:18px;font-size:15px;font-weight:600}
.nav a{color:var(--text);text-decoration:none}.nav a:hover{color:var(--brand)}
.btn{display:inline-block;background:var(--brand);color:#fff!important;text-decoration:none;font-weight:700;border-radius:12px;padding:10px 16px;line-height:1.2}
.btn:hover{background:var(--brand-ink)}
.nav .btn{padding:8px 14px;font-size:14px}
@media (max-width:520px){.nav .hide-sm{display:none}}
.crumbs{font-size:14px;color:var(--muted);margin:28px 0 8px}.crumbs a{color:var(--muted)}
h1,h2,h3{font-family:Outfit,Inter,sans-serif;color:var(--ink);line-height:1.25}
h1{font-size:clamp(28px,6vw,42px);font-weight:800;margin:6px 0 12px;letter-spacing:-.01em}
h2{font-size:clamp(22px,4.5vw,28px);font-weight:700;margin:40px 0 10px}
h3{font-size:20px;font-weight:700;margin:28px 0 8px}
.meta{color:var(--muted);font-size:14px;margin-bottom:24px}
article p,article li{overflow-wrap:anywhere}
article ul,article ol{padding-left:1.3em}article li{margin:6px 0}
article blockquote{margin:20px 0;padding:12px 16px;background:var(--soft);border-left:4px solid var(--brand);border-radius:8px}
article blockquote p{margin:0}
article hr{border:0;border-top:1px solid var(--line);margin:32px 0}
article code{background:#f1f5f9;padding:1px 6px;border-radius:6px;font-size:.9em}
.table{overflow-x:auto;margin:20px 0;border:1px solid var(--line);border-radius:12px;background:var(--card)}
table{border-collapse:collapse;width:100%;font-size:15px;line-height:1.5}
th,td{padding:10px 12px;border-bottom:1px solid var(--line);text-align:left;vertical-align:top}
th{background:#f1f5f9;color:var(--ink);font-weight:700}tr:last-child td{border-bottom:0}
input[type=checkbox]{margin-right:8px}
.cta{margin:40px 0;padding:24px;border-radius:18px;background:linear-gradient(135deg,#4F46E5,#6d28d9);color:#e0e7ff}
.cta h2{color:#fff;margin:0 0 6px;font-size:24px}.cta p{margin:0 0 16px}
.cta .btn{background:#fff;color:var(--brand-ink)!important}.cta .btn:hover{background:#eef2ff}
.related h2{font-size:22px}
.cards{display:grid;gap:14px;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));margin:16px 0 40px}
.card{display:block;padding:18px;background:var(--card);border:1px solid var(--line);border-radius:16px;text-decoration:none;color:var(--text);transition:transform .15s,box-shadow .15s}
.card:hover{transform:translateY(-2px);box-shadow:0 10px 30px rgba(15,23,42,.08);color:var(--text)}
.card h3{margin:0 0 8px;font-size:18px}.card p{margin:0;font-size:15px;line-height:1.6}
.card span{display:block;margin-top:10px;font-size:13px;color:var(--muted)}
.intro{font-size:18px;margin:0 0 8px}
footer.bottom{border-top:1px solid var(--line);margin-top:48px;padding:24px 0 32px;font-size:14px;color:var(--muted)}
footer.bottom .wrap{max-width:1040px;display:flex;flex-wrap:wrap;gap:12px 20px;justify-content:space-between}
footer.bottom a{color:var(--muted);margin-right:16px}
.tag{font-weight:700;color:var(--green)}
`;

function page({ title, description, path, jsonLd, body, ogType = 'website' }) {
  const url = SITE + path;
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}" />
<link rel="canonical" href="${url}" />
<link rel="icon" type="image/png" href="/favicon.png" />
<meta name="theme-color" content="#4F46E5" />
<meta name="robots" content="index, follow, max-image-preview:large" />
<meta property="og:type" content="${ogType}" />
<meta property="og:site_name" content="SplitPe" />
<meta property="og:title" content="${esc(title)}" />
<meta property="og:description" content="${esc(description)}" />
<meta property="og:url" content="${url}" />
<meta property="og:image" content="${SITE}/og-image.png" />
<meta property="og:locale" content="en_IN" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(title)}" />
<meta name="twitter:description" content="${esc(description)}" />
<meta name="twitter:image" content="${SITE}/og-image.png" />
<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, '\\u003c')}</script>
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@700;800&family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
<style>${CSS}</style>
</head>
<body>
<header class="top"><div class="wrap">
<a class="logo" href="/"><img src="/favicon.png" alt="" width="30" height="30" />SplitPe</a>
<nav class="nav"><a class="hide-sm" href="/">Home</a><a href="/blog/">Blog</a><a class="btn" href="${PLAY_URL}" rel="noopener">Get the app</a></nav>
</div></header>
${body}
<footer class="bottom"><div class="wrap">
<div><a href="/">Home</a><a href="/blog/">Blog</a><a href="/support/">Support</a><a href="/privacy-policy/">Privacy</a><a href="/terms-and-conditions/">Terms</a></div>
<div>© ${new Date().getFullYear()} SplitPe · <span class="tag">Hisaab bhi, dosti bhi</span></div>
</div></footer>
</body>
</html>
`;
}

const ORG = { '@type': 'Organization', '@id': `${SITE}/#org`, name: 'SplitPe', url: `${SITE}/`, logo: `${SITE}/og-image.png` };
const fmtDate = (d) =>
  new Date(d + 'T00:00:00Z').toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' });
const card = (p) =>
  `<a class="card" href="/blog/${p.slug}/"><h3>${esc(p.title)}</h3><p>${esc(p.meta_description)}</p><span>${p.minutes} min read</span></a>`;

const files = readdirSync(SRC).filter((f) => f.endsWith('.md'));
const posts = files
  .map(parse)
  .sort((a, b) => (ORDER.indexOf(a.slug) + 1 || 99) - (ORDER.indexOf(b.slug) + 1 || 99));

posts.forEach((p, i) => {
  const path = `/blog/${p.slug}/`;
  const related = [1, 2, 3].map((k) => posts[(i + k) % posts.length]);
  const graph = [
    {
      '@type': 'BlogPosting',
      headline: p.title,
      description: p.meta_description,
      datePublished: p.date,
      dateModified: p.updated || p.date,
      mainEntityOfPage: SITE + path,
      image: `${SITE}/og-image.png`,
      inLanguage: 'en-IN',
      keywords: [p.target_keyword, p.secondary_keywords].filter(Boolean).join(', '),
      author: ORG,
      publisher: ORG,
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE}/` },
        { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE}/blog/` },
        { '@type': 'ListItem', position: 3, name: p.title, item: SITE + path },
      ],
    },
  ];
  if (p.faq.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: p.faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
    });
  }
  const html = p.html.replace(/<table>/g, '<div class="table"><table>').replace(/<\/table>/g, '</table></div>');
  const body = `<main class="wrap">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › <a href="/blog/">Blog</a></nav>
<article>
<h1>${esc(p.title)}</h1>
<div class="meta">By the SplitPe team · <time datetime="${p.date}">${fmtDate(p.date)}</time> · ${p.minutes} min read</div>
${html}
</article>
<section class="cta">
<h2>Split it in SplitPe, free</h2>
<p>Groups, custom splits, one clear balance and UPI settle-up. No subscription.</p>
<a class="btn" href="${PLAY_URL}" rel="noopener">Get SplitPe on Google Play</a>
</section>
<section class="related"><h2>Keep reading</h2><div class="cards">${related.map(card).join('')}</div></section>
</main>`;
  const title = p.seo_title || `${p.title.length > 62 ? p.title.split(/[:(]/)[0].trim() : p.title} | SplitPe`;
  mkdirSync(join(DIST, 'blog', p.slug), { recursive: true });
  writeFileSync(
    join(DIST, 'blog', p.slug, 'index.html'),
    page({ title, description: p.meta_description, path, ogType: 'article', jsonLd: { '@context': 'https://schema.org', '@graph': graph }, body }),
  );
});

const indexDesc =
  'Simple, practical guides to splitting trip, flat, college and group expenses with friends in India, and settling up by UPI without awkward reminders.';
writeFileSync(
  join(DIST, 'blog', 'index.html'),
  page({
    title: 'SplitPe Blog: Guides to Splitting Expenses with Friends',
    description: indexDesc,
    path: '/blog/',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'Blog',
      name: 'SplitPe Blog',
      url: `${SITE}/blog/`,
      publisher: ORG,
      blogPost: posts.map((p) => ({ '@type': 'BlogPosting', headline: p.title, url: `${SITE}/blog/${p.slug}/`, datePublished: p.date })),
    },
    body: `<main class="wrap" style="max-width:1040px">
<nav class="crumbs" aria-label="Breadcrumb"><a href="/">Home</a> › Blog</nav>
<h1>Split expenses without the awkwardness</h1>
<p class="intro">Practical guides for trips, flats, college and weekend plans. Clear rules, fair splits and quick UPI settle-ups.</p>
<div class="cards">${posts.map(card).join('')}</div>
</main>`,
  }),
);

const urls = [
  ...APP_PAGES,
  ...posts.map((p) => ({ path: `/blog/${p.slug}/`, priority: '0.7', changefreq: 'monthly', lastmod: p.updated || p.date })),
];
writeFileSync(
  join(DIST, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) =>
      `  <url><loc>${SITE}${u.path}</loc>${u.lastmod ? `<lastmod>${u.lastmod}</lastmod>` : ''}<changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`,
  )
  .join('\n')}
</urlset>
`,
);

console.log(`build-blog: ${posts.length} posts, sitemap ${urls.length} URLs`);
