#!/usr/bin/env node
// Migration d'articles de l'ancien site Drupal (dump wget) vers le blog Astro.
//
// Usage : node scripts/migrate-drupal.mjs <dossier-du-dump> <nodeId> [<nodeId> ...]
//   ex. : node scripts/migrate-drupal.mjs ../dump/ks3370479.kimsufi.com 6300 6360
//
// Pour chaque article :
//   src/content/blog/<slug>/index.md        article (titre, auteur, date, nodeId d'origine)
//   src/content/blog/<slug>/images/...      images de l'article
//   src/content/blog/<slug>/comments.json   commentaires (auteur, date, texte Markdown)
//   public/images/legacy/<nodeId>/...       images citées dans les commentaires
//
// La mise en page est volontairement simplifiée : styles, flottants et alignements
// sont supprimés ; on garde texte, titres, listes, gras/italique, liens et images.
// Relancer le script sur un article l'écrase (dossier recréé à l'identique).

import fs from 'node:fs';
import path from 'node:path';
import * as cheerio from 'cheerio';
import TurndownService from 'turndown';

const OLD_HOST = /^https?:\/\/(ks3370479\.kimsufi\.com|(www\.)?trollcalibur\.com)/i;
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const BLOG = path.join(ROOT, 'src/content/blog');
const PUBLIC_LEGACY = path.join(ROOT, 'public/images/legacy');
const SITE = 'https://trollcalibur.github.io';

const [dumpDir, ...ids] = process.argv.slice(2);
if (!dumpDir || ids.length === 0) {
	console.error('Usage : node scripts/migrate-drupal.mjs <dossier-du-dump> <nodeId> [...]');
	process.exit(1);
}

// --- Dates -----------------------------------------------------------------
// « dim, 02/03/2003 - 18:20 » (heure de Paris) -> ISO avec le bon décalage.
function parisIso(drupalDate) {
	const m = drupalDate.match(/(\d\d)\/(\d\d)\/(\d{4}) - (\d\d):(\d\d)/);
	if (!m) throw new Error(`Date illisible : « ${drupalDate} »`);
	const [, d, mo, y, h, mi] = m.map(Number);
	const asUtc = Date.UTC(y, mo - 1, d, h, mi);
	const parts = Object.fromEntries(
		new Intl.DateTimeFormat('en-GB', {
			timeZone: 'Europe/Paris', hourCycle: 'h23',
			year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
		}).formatToParts(new Date(asUtc)).map((p) => [p.type, p.value]),
	);
	const offsetMin = (Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute) - asUtc) / 60000;
	const sign = offsetMin >= 0 ? '+' : '-';
	const pad = (n) => String(Math.abs(n)).padStart(2, '0');
	return `${y}-${pad(mo)}-${pad(d)}T${pad(h)}:${pad(mi)}:00${sign}${pad(Math.trunc(offsetMin / 60))}:${pad(offsetMin % 60)}`;
}

// --- Utilitaires -------------------------------------------------------------
const slugify = (s) =>
	s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase()
		.replace(/['’]/g, '-').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);

const yamlStr = (s) => JSON.stringify(s); // une chaîne JSON est une chaîne YAML valide

function localPath(src) {
	// URL d'image de l'ancien site -> chemin dans le dump (ou null si externe)
	let p = src.replace(OLD_HOST, '');
	if (/^https?:/i.test(p)) return null;
	p = decodeURIComponent(p.split('?')[0]).replace(/^\/?(\.\/)?/, '');
	return path.join(dumpDir, p);
}

const report = { images: 0, missing: [], external: [], rewrittenLinks: 0, strippedLinks: [] };

function makeTurndown() {
	const td = new TurndownService({ headingStyle: 'atx', bulletListMarker: '-', emDelimiter: '*' });
	td.remove(['script', 'style']);
	// Soulignés (souvent utilisés pour les auteurs de commentaires d'époque) -> gras
	td.addRule('underline', { filter: ['u'], replacement: (c) => (c.trim() ? `**${c.trim()}**` : '') });
	// Tableaux : simplifiés en lignes de texte
	td.addRule('tableCell', { filter: ['td', 'th'], replacement: (c) => ` ${c.trim()} |` });
	td.addRule('tableRow', { filter: ['tr'], replacement: (c) => `\n${c.trim()}\n` });
	return td;
}
const td = makeTurndown();

// Nettoie un fragment HTML, copie ses images, renvoie du Markdown.
function htmlToMarkdown($, el, { imageDir, imageUrlPrefix }) {
	const $el = $(el);
	$el.find('*').removeAttr('style').removeAttr('class').removeAttr('align');
	// Images : copie locale + réécriture du chemin
	$el.find('img').each((_, img) => {
		const src = $(img).attr('src') || '';
		const file = localPath(src);
		if (file === null) {
			report.external.push(src);
			return;
		}
		if (!fs.existsSync(file)) {
			report.missing.push(src);
			$(img).replaceWith(`<em>[image manquante : ${path.basename(file)}]</em>`);
			return;
		}
		fs.mkdirSync(imageDir, { recursive: true });
		const name = path.basename(file).replace(/[^\w.-]/g, '_');
		fs.copyFileSync(file, path.join(imageDir, name));
		report.images++;
		$(img).attr('src', `${imageUrlPrefix}${name}`);
		if (!$(img).attr('alt')) $(img).attr('alt', '');
		$(img).removeAttr('width').removeAttr('height');
	});
	// Liens internes vers l'ancien site : réécrits vers la nouvelle adresse si la cible
	// est migrée (ou si c'est l'accueil) ; sinon on garde le texte et on le signale.
	$el.find('a').each((_, a) => {
		const href = $(a).attr('href') || '';
		if (!(href.startsWith('/') || OLD_HOST.test(href))) return;
		const local = href.replace(OLD_HOST, '') || '/';
		const m = local.match(/^\/node\/(\d+)(#.*)?/);
		let target = null;
		if (m && nodeToSlug.has(Number(m[1]))) target = `/blog/${nodeToSlug.get(Number(m[1]))}/${m[2] ?? ''}`;
		else if (local === '/' || local === '/index.php') target = '/';
		if (target) {
			report.rewrittenLinks++;
			// Texte du lien = ancienne URL brute : on affiche la nouvelle
			if (OLD_HOST.test($(a).text().trim())) $(a).text(new URL(target, SITE).href);
			$(a).attr('href', target);
		} else {
			report.strippedLinks.push(local);
			$(a).replaceWith($(a).html() ?? '');
		}
	});
	let md = td.turndown($.html($el.contents()) || '');
	// Badges/liens Creative Commons : passage en https (le site est servi en https)
	md = md.replace(/http:\/\/(i\.)?creativecommons\.org/g, 'https://$1creativecommons.org');
	md = md.replace(/\u00a0/g, ' ').replace(/[ \t]+$/gm, '').replace(/\n{3,}/g, '\n\n').trim();
	return md;
}

function plainExcerpt(md, max = 160) {
	const t = md.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
		.replace(/[*_#>`|-]/g, ' ').replace(/\s+/g, ' ').trim();
	return t.length <= max ? t : `${t.slice(0, t.lastIndexOf(" ", max)).replace(/[.,;:!?]+$/, "")}…`;
}

// --- Table nodeId -> slug ----------------------------------------------------
const readTitle = ($) => $('title').text().replace(/\s*\|\s*TROLLCALIBUR\s*$/i, '').trim();
const nodeToSlug = new Map();
for (const d of fs.existsSync(BLOG) ? fs.readdirSync(BLOG) : []) {
	const f = path.join(BLOG, d, 'index.md');
	const m = fs.existsSync(f) && fs.readFileSync(f, 'utf8').match(/^\s*nodeId:\s*(\d+)/m);
	if (m) nodeToSlug.set(Number(m[1]), d);
}
for (const id of ids) {
	const f = path.join(dumpDir, 'node', `${id}.html`);
	if (!fs.existsSync(f)) continue;
	const title = readTitle(cheerio.load(fs.readFileSync(f, 'utf8')));
	nodeToSlug.set(Number(id), slugify(title) || `article-${id}`);
}

// --- Migration d'un article --------------------------------------------------
function migrate(nid) {
	const file = path.join(dumpDir, 'node', `${nid}.html`);
	if (!fs.existsSync(file)) throw new Error(`${file} introuvable`);
	const $ = cheerio.load(fs.readFileSync(file, 'utf8'));

	const title = readTitle($);
	const posts = $('.forum-post');
	const top = posts.filter('.top-post').first();
	if (!top.length) throw new Error(`node ${nid} : message principal introuvable`);

	const author = top.find('.author-name a').first().text().trim() || 'Anonyme';
	const pubDate = parisIso(top.find('.posted-on').first().text());
	const slug = nodeToSlug.get(Number(nid));
	const dir = path.join(BLOG, slug);
	fs.rmSync(dir, { recursive: true, force: true });
	fs.rmSync(path.join(PUBLIC_LEGACY, String(nid)), { recursive: true, force: true });
	fs.mkdirSync(dir, { recursive: true });

	const body = htmlToMarkdown($, top.find('.forum-post-panel-main .content').first(), {
		imageDir: path.join(dir, 'images'),
		imageUrlPrefix: './images/',
	});

	const comments = [];
	posts.not('.top-post').each((_, p) => {
		const $p = $(p);
		const text = htmlToMarkdown($, $p.find('.forum-post-panel-main .content').first(), {
			imageDir: path.join(PUBLIC_LEGACY, String(nid)),
			imageUrlPrefix: `/images/legacy/${nid}/`,
		});
		const anchor = $p.find('.post-num a').attr('href') || '';
		comments.push({
			id: Number((anchor.match(/comment-(\d+)/) || [])[1]) || undefined,
			author: $p.find('.author-name a').first().text().trim() || $p.find('.author-name').first().text().trim() || 'Anonyme',
			date: parisIso($p.find('.posted-on').first().text()),
			text,
		});
	});

	const front = [
		'---',
		`title: ${yamlStr(title)}`,
		`description: ${yamlStr(plainExcerpt(body) || title)}`,
		`author: ${yamlStr(author)}`,
		`pubDate: ${pubDate}`,
		'legacy:',
		`  nodeId: ${nid}`,
		'---',
		'',
	].join('\n');
	fs.writeFileSync(path.join(dir, 'index.md'), `${front}${body}\n`);
	if (comments.length) fs.writeFileSync(path.join(dir, 'comments.json'), `${JSON.stringify(comments, null, '\t')}\n`);
	console.log(`✓ ${nid} → ${slug} (${pubDate.slice(0, 10)}, ${author}, ${comments.length} commentaire(s))`);
}

let failed = 0;
for (const id of ids) {
	try {
		migrate(id);
	} catch (e) {
		failed++;
		console.error(`✗ ${id} : ${e.message}`);
	}
}
console.log(`\nImages copiées : ${report.images}`);
if (report.external.length) console.log(`Images externes conservées en lien (${report.external.length}) :\n  ${[...new Set(report.external)].join('\n  ')}`);
if (report.missing.length) console.log(`Images absentes du dump (${report.missing.length}) :\n  ${report.missing.join('\n  ')}`);
console.log(`Liens internes réécrits vers le nouveau site : ${report.rewrittenLinks}`);
if (report.strippedLinks.length) console.log(`Liens vers des pages non migrées, retirés (texte conservé) (${report.strippedLinks.length}) :\n  ${report.strippedLinks.join('\n  ')}`);
process.exit(failed ? 1 : 0);
