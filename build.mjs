import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Paths
const DATA_DIR = path.join(__dirname, 'data');
const PROJECTS_DIR = path.join(DATA_DIR, 'projects');
const STACK_FILE = path.join(DATA_DIR, 'stack.json');
const LANG_FILE = path.join(DATA_DIR, 'languages.json');
const TEMPLATE_FILE = path.join(__dirname, 'index.template.html');
const OUTPUT_FILE = path.join(__dirname, 'index.html');

// Helpers
function escapeHtml(str) {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

// Content is prose, not markup: strip any tags so it can live in the dictionary.
function plainText(str) {
  if (!str) return '';
  return String(str).replace(/<[^>]+>/g, '').trim();
}

function lowerFirst(str) {
  if (!str) return '';
  return str.charAt(0).toLowerCase() + str.slice(1);
}

// "github.com/DaviMGDev/RouteHub" — the window bar shows where the shot comes from.
function urlBar(project) {
  const url = project.links?.github || project.links?.demo || '';
  return url.replace(/^https?:\/\//, '').replace(/\/$/, '');
}

function splitTitle(title) {
  const at = title.indexOf(' — ');
  if (at === -1) return [title, ''];
  return [title.slice(0, at), title.slice(at + 3)];
}

// 1. Load Projects (no folder = no projects; the section disappears)
function loadProjects() {
  if (!fs.existsSync(PROJECTS_DIR)) return [];
  const files = fs.readdirSync(PROJECTS_DIR).filter((f) => f.endsWith('.json'));
  const projects = files.map((file) => {
    const raw = fs.readFileSync(path.join(PROJECTS_DIR, file), 'utf8');
    return JSON.parse(raw);
  });
  projects.sort((a, b) => (a.order || 99) - (b.order || 99));
  return projects;
}

// 2. Load Stack
function loadStack() {
  return JSON.parse(fs.readFileSync(STACK_FILE, 'utf8'));
}

// 3. Load Languages
function loadLanguages() {
  return JSON.parse(fs.readFileSync(LANG_FILE, 'utf8'));
}

// 4. Render the project cards
const ARROW = '<svg aria-hidden="true"><use href="#i-arrow"/></svg>';

function linksHtml(project) {
  const links = [];
  if (project.links?.demo) {
    links.push(
      `                <a class="project-link" href="${project.links.demo}" target="_blank" rel="noopener noreferrer">
                  <span data-i18n="projects.live">Live</span>
                  ${ARROW}
                </a>`
    );
  }
  if (project.links?.github) {
    const muted = project.links.demo ? ' is-muted' : '';
    links.push(
      `                <a class="project-link${muted}" href="${project.links.github}" target="_blank" rel="noopener noreferrer">
                  <span data-i18n="projects.source">Source</span>
                  ${ARROW}
                </a>`
    );
  }
  return links.join('\n');
}

function bodyHtml(project) {
  const [name, rest] = splitTitle(project.title.en);
  const stackLine = (project.badges || []).map((b) => escapeHtml(b.name)).join(' · ');
  const shot = project.screenshots?.[0] || {};

  return `              <div class="project-body">
                <h3 class="project-title" id="p-${project.id}">${escapeHtml(name)}${rest ? '<span class="sep"> — </span>' : ''}${rest ? `<span data-i18n="p.${project.id}.title">${escapeHtml(lowerFirst(rest))}</span>` : ''}</h3>
                <p class="project-stack">${stackLine}</p>
                <p class="project-desc" data-i18n="p.${project.id}.desc">${escapeHtml(plainText(project.description.en))}</p>
                <div class="project-links">
${linksHtml(project)}
                </div>
              </div>`;
}

function winBar(project, tag) {
  const canEmbed = Boolean(project.embed && project.links?.demo && project.screenshots?.[0]?.src);
  const toggleHtml = canEmbed
    ? `\n              <button type="button" class="win-toggle" data-embed-toggle aria-pressed="true" title="Toggle live embed / screenshot">live</button>`
    : '';
  const tagHtml = tag
    ? `\n              <span class="win-tag" data-i18n="projects.${tag}">${tag === 'live' ? 'Live' : 'Featured'}</span>`
    : '';
  return `            <div class="win-bar">
              <span class="win-path">
                <svg aria-hidden="true"><use href="#i-repo"/></svg>
                ${escapeHtml(urlBar(project))}
              </span>${toggleHtml}${tagHtml}
            </div>`;
}

function hasShot(project) {
  return Boolean(project.screenshots?.[0]?.src || (project.embed && project.links?.demo));
}

function shotImg(project) {
  const shot = project.screenshots?.[0] || {};
  const alt = escapeHtml(shot.alt || project.title.en);
  const src = escapeHtml(shot.src || '');
  const imgHtml = src
    ? `<img class="project-shot" src="${src}" alt="${alt}" width="${shot.width || 1200}" height="${shot.height || 675}" loading="lazy">`
    : '';

  if (project.embed && project.links?.demo) {
    const demo = escapeHtml(project.links.demo);
    return `<div class="project-media" data-embed-wrap>
              <div class="project-embed">
                <iframe class="project-embed-frame" src="${demo}" loading="lazy" scrolling="no" sandbox="allow-scripts allow-same-origin" title="${alt}" tabindex="-1"></iframe>
              </div>
              ${imgHtml}
            </div>`;
  }

  return imgHtml;
}

function featuredHtml(project) {
  const innerClass = hasShot(project) ? 'featured-inner' : 'featured-inner no-shot';
  const img = shotImg(project);
  return `        <article class="project featured" aria-labelledby="p-${project.id}">
${winBar(project, 'featured')}
          <div class="${innerClass}">
            ${img ? `${img}\n` : ''}${bodyHtml(project)}
          </div>
        </article>`;
}

function cardHtml(project) {
  const img = shotImg(project);
  return `        <article class="project" aria-labelledby="p-${project.id}">
${winBar(project, '')}
          ${img ? `${img}\n` : ''}${bodyHtml(project)}
        </article>`;
}

function wideHtml(project) {
  const innerClass = hasShot(project) ? 'wide-inner' : 'wide-inner no-shot';
  const img = shotImg(project);
  return `        <article class="project wide" aria-labelledby="p-${project.id}">
${winBar(project, project.links?.demo ? 'live' : '')}
          <div class="${innerClass}">
${bodyHtml(project)}${img ? `\n            ${img}` : ''}
          </div>
        </article>`;
}

// First project is the featured one; the rest pair up, and a lone
// leftover gets a wide card so the grid never ends on a hole.
function renderProjectsHtml(projects) {
  if (projects.length === 0) return '';

  const [first, ...rest] = projects;
  const cards = [featuredHtml(first)];

  for (let i = 0; i < rest.length; i += 2) {
    const pair = rest.slice(i, i + 2);
    if (pair.length === 2) {
      cards.push(cardHtml(pair[0]), cardHtml(pair[1]));
    } else {
      cards.push(wideHtml(pair[0]));
    }
  }

  return cards.join('\n\n');
}

// 5. Render the stack as a terminal readout
function stackKey(cat) {
  return cat.category.en.toLowerCase();
}

function stackValue(cat) {
  return cat.value.en.replace(/,\s*/g, ' · ');
}

function renderStackHtml(stack) {
  return stack
    .map(
      (cat) => `        <div class="stack-row">
          <span class="stack-key" data-i18n="stack.${cat.id}">${escapeHtml(stackKey(cat))}</span>
          <span class="stack-val" data-i18n="stack.${cat.id}_val">${escapeHtml(stackValue(cat))}</span>
        </div>`
    )
    .join('\n');
}

// 6. Render languages and strengths
function renderLanguagesHtml(langData) {
  const spokenHtml = langData.spoken
    .map(
      (s) => `            <div class="lang-row">
              <dt data-i18n="lang.${s.id}.name">${escapeHtml(s.name.en)}</dt>
              <dd data-i18n="lang.${s.id}.level">${escapeHtml(lowerFirst(s.level.en))}</dd>
            </div>`
    )
    .join('\n');

  const strengthsHtml = langData.strengths
    .map(
      (st) => `          <div class="strength" data-i18n="lang.${st.id}">${escapeHtml(st.en)}</div>`
    )
    .join('\n');

  return { spokenHtml, strengthsHtml };
}

// 7. Translations for everything that comes from data/
function buildTranslationsMap(projects, stack, langData) {
  const en = {};
  const pt = {};

  if (projects.length > 0) {
    en['projects.meta'] = `${projects.length} projects · every repository linked`;
    pt['projects.meta'] = `${projects.length} projetos · todos com repositório`;
  }

  for (const p of projects) {
    const [, restEn] = splitTitle(p.title.en);
    const [, restPt] = splitTitle(p.title.pt);
    en[`p.${p.id}.title`] = lowerFirst(restEn);
    pt[`p.${p.id}.title`] = lowerFirst(restPt);
    en[`p.${p.id}.desc`] = plainText(p.description.en);
    pt[`p.${p.id}.desc`] = plainText(p.description.pt);
  }

  en['stack.meta'] = `${stack.length} categories`;
  pt['stack.meta'] = `${stack.length} categorias`;

  for (const cat of stack) {
    en[`stack.${cat.id}`] = stackKey(cat);
    pt[`stack.${cat.id}`] = cat.category.pt.toLowerCase();
    en[`stack.${cat.id}_val`] = stackValue(cat);
    pt[`stack.${cat.id}_val`] = cat.value.pt.replace(/,\s*/g, ' · ');
  }

  for (const s of langData.spoken) {
    en[`lang.${s.id}.name`] = s.name.en;
    pt[`lang.${s.id}.name`] = s.name.pt;
    en[`lang.${s.id}.level`] = lowerFirst(s.level.en);
    pt[`lang.${s.id}.level`] = lowerFirst(s.level.pt);
  }
  for (const st of langData.strengths) {
    en[`lang.${st.id}`] = st.en;
    pt[`lang.${st.id}`] = st.pt;
  }

  return { en, pt };
}

function formatTranslations(obj) {
  return Object.entries(obj)
    .map(([k, v]) => `      ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
    .join('\n');
}

export function build() {
  const projects = loadProjects();
  const stack = loadStack();
  const langData = loadLanguages();

  return {
    projectsHtml: renderProjectsHtml(projects),
    stackHtml: renderStackHtml(stack),
    spokenHtml: renderLanguagesHtml(langData).spokenHtml,
    strengthsHtml: renderLanguagesHtml(langData).strengthsHtml,
    translations: buildTranslationsMap(projects, stack, langData),
    counts: {
      projects: projects.length,
      stack: stack.length,
      spoken: langData.spoken.length,
      strengths: langData.strengths.length,
    },
  };
}

// When run directly as a script
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  if (!fs.existsSync(TEMPLATE_FILE)) {
    console.error(`Error: Template file not found at ${TEMPLATE_FILE}`);
    process.exit(1);
  }

  const template = fs.readFileSync(TEMPLATE_FILE, 'utf8');
  const { projectsHtml, stackHtml, spokenHtml, strengthsHtml, translations, counts } = build();

  console.log(
    `Data: ${counts.projects} projects, ${counts.stack} stack categories, ` +
      `${counts.spoken} spoken languages, ${counts.strengths} strengths.`
  );

  let output = template;
  output = output.replace('<!-- SLOT:PROJECTS -->', projectsHtml);
  output = output.replace('<!-- SLOT:STACK -->', stackHtml);
  output = output.replace('<!-- SLOT:LANGUAGES_SPOKEN -->', spokenHtml);
  output = output.replace('<!-- SLOT:LANGUAGES_STRENGTHS -->', strengthsHtml);
  output = output.replace('/* SLOT:CONTENT_TRANSLATIONS_EN */', formatTranslations(translations.en));
  output = output.replace('/* SLOT:CONTENT_TRANSLATIONS_PT */', formatTranslations(translations.pt));

  const leftovers = [
    '<!-- SLOT:PROJECTS -->',
    '<!-- SLOT:STACK -->',
    '<!-- SLOT:LANGUAGES_SPOKEN -->',
    '<!-- SLOT:LANGUAGES_STRENGTHS -->',
    '/* SLOT:CONTENT_TRANSLATIONS_EN */',
    '/* SLOT:CONTENT_TRANSLATIONS_PT */',
  ].filter((slot) => output.includes(slot));

  if (leftovers.length) {
    console.error(`Error: unfilled slots in template: ${leftovers.join(', ')}`);
    process.exit(1);
  }

  // No projects yet: drop the section and its navigation link entirely.
  if (counts.projects === 0) {
    output = output.replace(
      /  <!-- =+ PROJECTS =+ -->\n  <!-- BUILD:PROJECTS:BEGIN -->[\s\S]*?  <!-- BUILD:PROJECTS:END -->\n\n/,
      ''
    );
    output = output.replace(
      /[ \t]*<!-- BUILD:PROJECTS-NAV:BEGIN -->\n[\s\S]*?<!-- BUILD:PROJECTS-NAV:END -->\n/g,
      ''
    );
    output = output.replace(
      /[ \t]*<!-- BUILD:PROJECTS-CTA:BEGIN -->\n[\s\S]*?<!-- BUILD:PROJECTS-CTA:END -->\n/g,
      ''
    );
    output = output.replace(/[ \t]*<!-- BUILD:NO-PROJECTS-CTA:BEGIN -->\n/g, '');
    output = output.replace(/[ \t]*<!-- BUILD:NO-PROJECTS-CTA:END -->\n/g, '');
  } else {
    output = output.replace(
      /[ \t]*<!-- BUILD:NO-PROJECTS-CTA:BEGIN -->\r?\n[\s\S]*?<!-- BUILD:NO-PROJECTS-CTA:END -->\r?\n/g,
      ''
    );
    output = output.replace(/[ \t]*<!-- BUILD:(PROJECTS|PROJECTS-NAV|PROJECTS-CTA):(BEGIN|END) -->\r?\n/g, '');
  }

  // Fail the build if the generated script does not parse (a missing comma
  // in the injected dictionary has broken the page before).
  const script = output.match(/<script>([\s\S]*?)<\/script>/);
  if (script) {
    try {
      new Function(script[1]);
    } catch (error) {
      console.error(`Error: generated script does not parse — ${error.message}`);
      process.exit(1);
    }
  }

  if (output.includes('BUILD:')) {
    console.error('Error: build markers left unresolved.');
    process.exit(1);
  }

  fs.writeFileSync(OUTPUT_FILE, output, 'utf8');
  console.log(`Generated ${OUTPUT_FILE} (${(output.length / 1024).toFixed(1)} kB)`);
}
