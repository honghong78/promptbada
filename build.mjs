// content/ 의 글을 읽어 dist/ 에 완성된 HTML 페이지를 만듭니다. 실행: npm run build
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { JSDOM } from 'jsdom';
import matter from 'gray-matter';
import { Marked } from 'marked';

const OUT = 'dist', E = process.env;
// 대표 주소: 도메인을 연결하면 package.json 의 homepage 를 https://도메인 으로 바꾸세요.
// CF_PAGES_URL 은 https://임시번호.프로젝트.pages.dev 형태라 임시번호를 떼어 냅니다.
const pages = (E.CF_PAGES_URL || '').match(/^https:\/\/(?:[^.]+\.)?([^.]+\.pages\.dev)/);
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf8'));
const SITE = (E.SITE_URL || pkg.homepage || (pages ? 'https://' + pages[1] : 'http://localhost:3000')).replace(/\/$/, '');
// 관리 화면이 글을 저장할 저장소
const REPO = E.CMS_REPO || pkg.repository || 'OWNER/REPO';
// 주소가 정해지기 전에는 검색엔진에 등록되지 않게 함
const READY = !SITE.includes('localhost');
const read = f => fs.readFileSync(f, 'utf8');
const json = f => JSON.parse(read(`content/settings/${f}.json`));
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => '&#' + c.charCodeAt(0) + ';');
const day = d => d instanceof Date ? d.toISOString().slice(0, 10) : String(d || '').slice(0, 10);
const list = (dir, ext) => fs.readdirSync(`content/${dir}`).filter(f => f.endsWith(ext)).map(f => [path.basename(f, ext), read(`content/${dir}/${f}`)]);

// ---------- 글 읽기
const markdown = body => {
  const toc = [], links = [];
  const md = new Marked({ renderer: {
    heading({ tokens, depth, text }) { const t = this.parser.parseInline(tokens); if (depth === 2) { toc.push(text.replace(/[*_`]/g, '')); return `<h2 id="s${toc.length - 1}" tabindex="-1">${t}</h2>`; } return `<h3>${t}</h3>`; },
    link({ href, tokens }) { const m = href.match(/^\/prompt\/([\w-]+)\/?$/); if (m) links.push(m[1]); return `<a href="${esc(href)}">${this.parser.parseInline(tokens)}</a>`; },
    image({ href, text }) { return `<img src="${esc(href)}" alt="${esc(text)}" loading="lazy">`; },
  } });
  return { html: md.parse(body), toc, rel: [...new Set(links)] };
};
const md = (dir, type) => list(dir, '.md').map(([id, raw]) => { const { data, content } = matter(raw); return { ...data, type, id, date: day(data.date), updated: day(data.updated), ...markdown(content) }; });
const byOrder = (a, b) => (a.order ?? 1e9) - (b.order ?? 1e9);
const prompts = list('prompts', '.json').map(([id, raw]) => ({ ...JSON.parse(raw), type: 'prompt', id })).sort(byOrder);
const guides = md('guides', 'guide').sort(byOrder);
const blog = md('blog', 'blog').filter(p => !p.draft).sort((a, b) => b.date.localeCompare(a.date) || a.id.localeCompare(b.id));
const terms = json('terms').items.map(t => ({ ...t, type: 'term' }));
const faq = json('faq').items.map((t, i) => ({ ...t, id: 'q' + i, type: 'faq' }));
const seed = [...prompts, ...guides, ...blog, ...terms, ...faq];
for (const p of [...prompts, ...guides, ...blog]) {
  if (!p.title?.trim() || !p.sum?.trim()) throw new Error(`제목이나 한 줄 소개가 비어 있습니다: ${p.type}/${p.id}`);
  if (!/^[a-z0-9-]+$/.test(p.id)) throw new Error(`주소에는 영문 소문자, 숫자, -만 쓸 수 있습니다: ${p.type}/${p.id}`);
}
const rank = json('rank');
const data = s => 'window.SEED=' + JSON.stringify(s).replace(/</g, '\\u003c') + ';\nwindow.TOP=' + JSON.stringify(json('top')) + ';\nwindow.RANK=' + JSON.stringify({ month: rank.month, src: rank.src, rows: rank.rows.map(r => [r.rank, r.name, r.visits, r.change, r.use, r.url]) }) + ';\n';

// ---------- 파일 놓기
fs.rmSync(OUT, { recursive: true, force: true });
fs.cpSync('public', OUT, { recursive: true });
const put = (f, s) => { fs.mkdirSync(path.dirname(`${OUT}/${f}`), { recursive: true }); fs.writeFileSync(`${OUT}/${f}`, s); };
const asset = (name, s) => { const f = name.replace(/(\.\w+)$/, '.' + crypto.createHash('sha256').update(s).digest('hex').slice(0, 8) + '$1'); put('assets/' + f, s); return '/assets/' + f; };
const base = read('src/base.js'), scenes = read('src/scenes.js'), app = read('src/app.js');
const slim = seed.map(({ html, toc, rel, kw, ...p }) => p);
const CSS = asset('style.css', read('src/style.css')), DATA = asset('data.js', base + data(slim) + scenes), APP = asset('app.js', app);

// ---------- 페이지 만들기
const dom = new JSDOM(`<!DOCTYPE html><html lang="ko"><head></head><body>${read('src/body.html')}</body></html>`, { url: SITE + '/', runScripts: 'outside-only' });
const { window: w } = dom, d = w.document;
w.__build = true;
w.eval(base + data(seed) + scenes + app);
const hero = d.querySelector('#hero'), main = d.querySelector('#main');
const HOME = 'ChatGPT, Gemini, Claude에 바로 붙여 넣는 한국어 프롬프트 모음. 답장, 요약, 여행 일정부터 프로필, 배경화면, 사진 편집까지 빈칸만 채워 무료로 복사하세요.';
const urls = [], abs = u => u ? SITE + u : SITE + '/img/og.jpg';
const org = { '@type': 'Organization', name: '프롬프트바다', alternateName: 'PromptBada', url: SITE + '/' };

function page(url, { title, desc, img, ld = [], date, kind = 'website', index = true, file } = {}) {
  index &&= READY || !E.CI;
  if (url === '/') main.prepend(hero); else hero.remove();
  if (!file) w.__render(url);
  const h1 = d.querySelector('main h1')?.textContent.replace(/\s+/g, ' ').trim();
  title ??= `${h1} | 프롬프트바다`;
  desc ??= d.querySelector('.phead .lead')?.textContent.trim() || HOME;
  const top = '/' + (url.split('/')[1] || '');
  const sect = { '/prompt': '/' + (prompts.find(p => url === `/prompt/${p.id}/`)?.kind || ''), '/guide': '/guides' }[top] || top;
  d.querySelectorAll('header nav > div > a').forEach(a => { const p = a.getAttribute('href').replace(/\/$/, ''); p && p === sect ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'); });
  const crumbs = [...d.querySelectorAll('.phead .crumb a')].map(a => [a.textContent, a.getAttribute('href')]);
  if (crumbs.length) ld.push({ '@type': 'BreadcrumbList', itemListElement: [...crumbs, [h1, url]].map(([name, u], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + u })) });
  const V = E.GOOGLE_SITE_VERIFICATION, N = E.NAVER_SITE_VERIFICATION;
  put(file || url.slice(1) + 'index.html', `<!DOCTYPE html>
<html lang="ko"><head><meta charset="utf-8">
<title>${esc(title)}</title>
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="${esc(desc)}">
${index ? `<link rel="canonical" href="${SITE + url}">` : '<meta name="robots" content="noindex">'}
<meta property="og:type" content="${kind}"><meta property="og:site_name" content="프롬프트바다"><meta property="og:locale" content="ko_KR">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${SITE + url}"><meta property="og:image" content="${abs(img)}">
<meta name="twitter:card" content="summary_large_image">${V ? `\n<meta name="google-site-verification" content="${esc(V)}">` : ''}${N ? `\n<meta name="naver-site-verification" content="${esc(N)}">` : ''}
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="alternate" type="application/rss+xml" title="프롬프트바다 블로그" href="/rss.xml">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/pretendard@1.3.9/dist/web/variable/pretendardvariable-dynamic-subset.min.css">
<link rel="stylesheet" href="${CSS}">
${ld.length ? `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': ld }).replace(/</g, '\\u003c')}</script>` : ''}
</head><body>
${d.body.innerHTML.trim()}
<script src="${DATA}"></script>
<script src="${APP}"></script>
</body></html>
`);
  if (index) urls.push([url, date]);
}

d.querySelectorAll('header a[href^="#"],footer a[href^="#"]').forEach(a => { const h = a.getAttribute('href').slice(1), c = a.dataset.cat; a.setAttribute('href', h === 'home' ? '/' : h === 'first' ? '/start/' : c ? `/${h}/${c}/` : `/${h}/`); delete a.dataset.cat; });

page('/', { title: '프롬프트바다 | ChatGPT·Gemini·Claude 한국어 프롬프트 모음', desc: HOME, ld: [org, { '@type': 'WebSite', name: '프롬프트바다', alternateName: 'PromptBada', url: SITE + '/', inLanguage: 'ko' }] });
for (const u of ['start', 'prompts', 'text', 'image', 'ai-tools', 'guides', 'terms', 'blog']) page(`/${u}/`);
page('/faq/', { title: '자주 묻는 질문 | 프롬프트바다', desc: faq.slice(0, 2).map(q => q.sum).join(' ').slice(0, 155), ld: [{ '@type': 'FAQPage', mainEntity: faq.map(q => ({ '@type': 'Question', name: q.title, acceptedAnswer: { '@type': 'Answer', text: q.sum } })) }] });
for (const c of w.CATS) if (prompts.some(p => p.cat === c[0])) page(`/${c[3]}/${c[0]}/`);
for (const p of prompts) page(`/prompt/${p.id}/`, { desc: p.sum, img: p.img, date: p.date });
for (const p of [...guides, ...blog]) page(`/${p.type}/${p.id}/`, { desc: p.sum, img: p.img, date: p.updated || p.date, kind: 'article', ld: [{ '@type': p.type === 'blog' ? 'BlogPosting' : 'Article', headline: p.title, description: p.sum, image: abs(p.img), datePublished: p.date, dateModified: p.updated || p.date, inLanguage: 'ko', author: org, publisher: org, mainEntityOfPage: `${SITE}/${p.type}/${p.id}/` }] });
hero.remove();
d.querySelector('#view').innerHTML = '<section class="band phead"><h1>페이지를 찾을 수 없습니다</h1><p class="lead">주소가 바뀌었거나 삭제된 글입니다.</p></section><section class="band" style="text-align:center"><a class="btn" href="/prompts/">프롬프트 보기</a></section>';
page('/404', { file: '404.html', index: false, desc: '주소가 바뀌었거나 삭제된 글입니다.' });

// ---------- 검색엔진용 파일과 관리 화면 설정
put('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(([u, t]) => `<url><loc>${SITE + u}</loc>${t ? `<lastmod>${t}</lastmod>` : ''}</url>`).join('\n')}\n</urlset>\n`);
put('robots.txt', `User-agent: *\nAllow: /\nDisallow: /admin/\n\nSitemap: ${SITE}/sitemap.xml\n`);
put('rss.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel><title>프롬프트바다 블로그</title><link>${SITE}/blog/</link><description>${esc(HOME)}</description><language>ko</language>\n${blog.slice(0, 30).map(p => `<item><title>${esc(p.title)}</title><link>${SITE}/blog/${p.id}/</link><guid>${SITE}/blog/${p.id}/</guid><description>${esc(p.sum)}</description><pubDate>${new Date(p.date + 'T00:00:00+09:00').toUTCString()}</pubDate></item>`).join('\n')}\n</channel></rss>\n`);
put('admin/config.yml', read('src/admin.yml').replaceAll('__REPO__', REPO).replaceAll('__SITE__', SITE));
console.log(`${urls.length}개 페이지를 만들었습니다. 주소: ${SITE}, 저장소: ${REPO}`);
