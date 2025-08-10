
/*
Node script to fetch projects from Behance and create dist/projects.json

Requirements:
  npm install node-fetch@2 cheerio fs-extra

Usage:
  node scripts/fetch_behance_projects.js

It scrapes the user profile and project pages. Save the output to public/projects.json after running.
*/
const fs = require('fs-extra');
const fetch = require('node-fetch');
const cheerio = require('cheerio');

const USER = 'khalilmaknoun';
const BASE = `https://www.behance.net/${USER}`;

async function fetchText(url) {
  const r = await fetch(url, { headers: { 'User-Agent': 'node-fetch' } });
  if (!r.ok) throw new Error(`${r.status} ${url}`);
  return await r.text();
}

async function main() {
  console.log('Fetching profile:', BASE);
  const html = await fetchText(BASE);
  const $ = cheerio.load(html);

  const links = new Set();
  $('[data-purpose="project-card"] a').each((i, el) => {
    const href = $(el).attr('href');
    if (href && href.startsWith('/')) links.add('https://www.behance.net' + href);
  });

  if (links.size === 0) {
    $('a').each((i, el) => {
      const href = $(el).attr('href') || '';
      if (href.includes('/gallery/') || href.includes('/projects/')) {
        const full = href.startsWith('http') ? href : 'https://www.behance.net' + href;
        links.add(full.split('?')[0]);
      }
    });
  }

  console.log('Found', links.size, 'projects');
  const projects = [];
  for (const url of links) {
    try {
      console.log('Fetching', url);
      const phtml = await fetchText(url);
      const $$ = cheerio.load(phtml);
      const title = $$('meta[property="og:title"]').attr('content') || $$('title').text().trim();
      const desc = $$('meta[property="og:description"]').attr('content') || '';
      const cover = $$('meta[property="og:image"]').attr('content') || '';
      const tags = [];
      $$('[data-qa="project-tags"] a').each((i, t) => tags.push($$(t).text().trim()));
      const images = [];
      $$('img').each((i, img) => {
        const src = $$(img).attr('src') || $$(img).attr('data-src');
        if (src && src.includes('images')) images.push(src.split('?')[0]);
      });
      projects.push({ id: url.split('/').pop(), title, description: desc, cover, images, tags, url });
    } catch (e) {
      console.error('Error', e.message);
    }
  }

  await fs.writeJson('dist/projects.json', { fetchedAt: new Date().toISOString(), projects }, { spaces: 2 });
  console.log('Saved dist/projects.json');
}

main().catch((e)=>{ console.error(e); process.exit(1); });
