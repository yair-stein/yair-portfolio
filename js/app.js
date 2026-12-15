import { CONFIG } from '../config.js';
import {
  TRANSLATIONS,
  formatFileSize,
  formatRelativeDate,
  pickLocalized,
} from './i18n.js';
import { generateQrSvg } from './qr.js';

const CACHE_KEY = 'portfolio_repos_cache_v2';
const THEME_KEY = 'portfolio_theme';
const LANG_KEY = 'portfolio_lang';

const LANG_COLORS = {
  Java: '#b07219',
  Kotlin: '#A97BFF',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  HTML: '#e34c26',
  CSS: '#563d7c',
  PHP: '#4F5D95',
  Python: '#3572A5',
  SQL: '#e38c00',
  Shell: '#89e051',
};

const ICONS = {
  github: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"/></svg>`,
  external: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>`,
  download: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  android: `<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M17.6 9.48l1.84-3.18a.5.5 0 1 0-.87-.5l-1.87 3.23A11.43 11.43 0 0 0 12 8c-1.7 0-3.3.37-4.7 1.03L5.43 5.8a.5.5 0 1 0-.87.5l1.84 3.18A10.97 10.97 0 0 0 1 18h22a10.97 10.97 0 0 0-5.4-8.52ZM7 14.75a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Zm10 0a1.25 1.25 0 1 1 0-2.5 1.25 1.25 0 0 1 0 2.5Z"/></svg>`,
  layers: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  globe: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  database: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>`,
  copy: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="14" x="8" y="8" rx="2" ry="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>`,
  linkedin: `<svg viewBox="0 0 24 24" width="17" height="17" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  link: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`,
  close: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  phone: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"/><path d="M12 18h.01"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="20" y2="18"/></svg>`,
};

const state = {
  lang: document.documentElement.lang === 'he' ? 'he' : CONFIG.defaultLang || 'en',
  theme: document.documentElement.dataset.theme || 'dark',
  profile: null,
  generatedAt: null,
  projects: [],
  usingFallbackCache: false,
  search: '',
  activeCategory: 'all',
  activeTech: 'all',
  sortBy: 'featured',
  activeModalProject: null,
  activeScreenshotIdx: 0,
  lastFocusedElement: null,
  mobileMenuOpen: false,
};

const el = {};

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function t(key) {
  return TRANSLATIONS[state.lang]?.[key] ?? TRANSLATIONS.en[key] ?? key;
}

function langColor(name) {
  return LANG_COLORS[name] || '#64748b';
}

function getEmailAddress() {
  const { emailUser, emailDomain } = CONFIG.profile.links;
  if (!emailUser || !emailDomain) return '';
  return `${emailUser}@${emailDomain}`;
}

function showToast(message) {
  if (!el.toast) return;
  el.toast.textContent = message;
  el.toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    el.toast.classList.remove('is-visible');
  }, 2600);
}

/* ==================== Data Loading & Normalization ==================== */

async function loadPortfolioData() {
  try {
    const res = await fetch('./data/repos.json', { cache: 'no-cache' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = await res.json();
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch {
      // ignore storage quota
    }
    return { data, fromCache: false };
  } catch (localErr) {
    try {
      const cached = localStorage.getItem(CACHE_KEY);
      if (cached) return { data: JSON.parse(cached), fromCache: true };
    } catch {
      // ignore parse errors
    }

    try {
      const username = CONFIG.githubUsername;
      const [profileRes, reposRes] = await Promise.all([
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}`),
        fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos?per_page=100&sort=updated`),
      ]);
      if (!profileRes.ok || !reposRes.ok) throw localErr;
      const [profileRaw, reposRaw] = await Promise.all([profileRes.json(), reposRes.json()]);
      return {
        data: {
          generatedAt: new Date().toISOString(),
          username,
          profile: {
            login: profileRaw.login,
            name: profileRaw.name || profileRaw.login,
            avatarUrl: profileRaw.avatar_url,
            bio: profileRaw.bio || '',
            htmlUrl: profileRaw.html_url,
            publicRepos: profileRaw.public_repos || reposRaw.length,
          },
          repos: reposRaw.map((r) => ({
            id: r.id,
            name: r.name,
            fullName: r.full_name,
            description: r.description || '',
            htmlUrl: r.html_url,
            homepage: r.homepage || null,
            language: r.language || null,
            languages: r.language ? [{ name: r.language, bytes: 1, percent: 100 }] : [],
            topics: r.topics || [],
            stars: r.stargazers_count || 0,
            forks: r.forks_count || 0,
            size: r.size || 0,
            fork: Boolean(r.fork),
            archived: Boolean(r.archived),
            pushedAt: r.pushed_at,
            updatedAt: r.updated_at,
            release: null,
            platform: r.language === 'Java' || r.language === 'Kotlin' ? 'android' : 'web',
          })),
        },
        fromCache: true,
      };
    } catch {
      return {
        data: { generatedAt: null, username: CONFIG.githubUsername, profile: null, repos: [] },
        fromCache: true,
      };
    }
  }
}

function inferCategories(repo, override) {
  if (Array.isArray(override.categories) && override.categories.length > 0) {
    return override.categories;
  }
  const cats = [];
  const platform = override.type || repo.platform;
  if (platform === 'android') cats.push('android');
  else if (repo.language === 'PHP' || repo.language === 'Python') cats.push('fullstack', 'backend');
  else cats.push('frontend');
  return cats;
}

function normalizeProjects(rawRepos) {
  const hiddenSet = new Set((CONFIG.hideRepos || []).map((n) => n.toLowerCase()));
  const featuredOrder = (CONFIG.featuredRepos || []).map((n) => n.toLowerCase());

  const fromGithub = (rawRepos || [])
    .filter((repo) => {
      if (repo.fork || repo.archived) return false;
      if ((repo.size ?? 1) === 0) return false;
      if (hiddenSet.has(repo.name.toLowerCase())) return false;
      return true;
    })
    .map((repo) => {
      const override = CONFIG.repoOverrides?.[repo.name] || {};
      const featuredIndex = featuredOrder.indexOf(repo.name.toLowerCase());
      const categories = inferCategories(repo, override);
      const primaryCategory = override.primaryCategory || categories[0] || 'frontend';

      const mergedTopics = Array.from(
        new Set([...(repo.topics || []), ...(override.topics || [])].map((x) => x.toLowerCase()))
      );

      const defaultStack = (repo.languages || []).map((l) => l.name);
      const stack = Array.isArray(override.stack) && override.stack.length > 0 ? override.stack : defaultStack;

      const apkFromRelease = repo.release?.apk || null;
      const apkUrl = override.apkUrl || apkFromRelease?.url || null;
      const apkMeta = apkFromRelease
        ? {
            url: apkUrl,
            version: repo.release.tag || '',
            size: apkFromRelease.size || 0,
            name: apkFromRelease.name || `${repo.name}.apk`,
          }
        : apkUrl
          ? { url: apkUrl, version: '', size: 0, name: `${repo.name}.apk` }
          : null;

      return {
        ...repo,
        titleOverride: override.title || null,
        badgeOverride: override.badge || null,
        shortDescriptionOverride: override.shortDescription || null,
        overviewOverride: override.overview || null,
        problemOverride: override.problem || null,
        technicalImplementation: override.technicalImplementation || null,
        databaseArchitecture: override.databaseArchitecture || null,
        securityImplementation: override.securityImplementation || null,
        highlights: override.highlights || null,
        isFlagship: Boolean(override.isFlagship),
        platform: override.type || repo.platform || 'web',
        primaryCategory,
        categories,
        stack,
        topics: mergedTopics,
        screenshots: Array.isArray(override.screenshots) ? override.screenshots : [],
        homepage: override.demoUrl || repo.homepage || null,
        apk: apkMeta,
        featuredRank: featuredIndex !== -1 ? featuredIndex : 999,
      };
    });

  return [...fromGithub, ...(CONFIG.manualProjects || [])];
}

function getProjectTitle(project) {
  return project.titleOverride ? pickLocalized(project.titleOverride, state.lang, project.name) : project.name;
}

function getProjectShortDesc(project) {
  if (project.shortDescriptionOverride) {
    return { text: pickLocalized(project.shortDescriptionOverride, state.lang), isLocalized: true };
  }
  if (project.description) {
    return { text: project.description, isLocalized: false };
  }
  return { text: t('noDescription'), isLocalized: true, isPlaceholder: true };
}

function getCategoryLabel(catId) {
  const found = (CONFIG.categories || []).find((c) => c.id === catId);
  if (found) return pickLocalized(found.label, state.lang);
  const map = {
    fullstack: t('catFullstack'),
    frontend: t('catFrontend'),
    backend: t('catBackend'),
    android: t('catAndroid'),
    cybersecurity: t('catCybersecurity'),
  };
  return map[catId] || catId;
}

/* ==================== Theme & Language ==================== */

function applyTheme(theme) {
  state.theme = theme;
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    // ignore
  }
  if (el.themeBtn) {
    el.themeBtn.innerHTML = theme === 'dark' ? ICONS.sun : ICONS.moon;
    const label = theme === 'dark' ? t('themeToggleLight') : t('themeToggleDark');
    el.themeBtn.setAttribute('aria-label', label);
    el.themeBtn.setAttribute('title', label);
  }
}

function applyLanguage(lang) {
  state.lang = lang === 'he' ? 'he' : 'en';
  document.documentElement.lang = state.lang;
  document.documentElement.dir = state.lang === 'he' ? 'rtl' : 'ltr';
  try {
    localStorage.setItem(LANG_KEY, state.lang);
  } catch {
    // ignore
  }

  document.title =
    state.lang === 'he'
      ? `${CONFIG.profile.name.he} | ${CONFIG.profile.role.he}`
      : `${CONFIG.profile.name.en} — ${CONFIG.profile.role.en}`;

  updateStaticTexts();
  renderAll();
  if (state.activeModalProject) {
    renderModalContent(state.activeModalProject);
  }
}

function updateStaticTexts() {
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const key = node.getAttribute('data-i18n');
    const val = t(key);
    if (typeof val === 'string') node.textContent = val;
  });

  if (el.searchInput) {
    el.searchInput.placeholder = t('searchPlaceholder');
    el.searchInput.setAttribute('aria-label', t('searchAria'));
  }
  if (el.clearSearchBtn) el.clearSearchBtn.setAttribute('aria-label', t('clearSearch'));
  if (el.langBtn) {
    el.langBtn.textContent = t('langToggleShort');
    el.langBtn.setAttribute('aria-label', t('langToggleLabel'));
    el.langBtn.setAttribute('title', t('langToggleLabel'));
  }
  if (el.themeBtn) {
    const label = state.theme === 'dark' ? t('themeToggleLight') : t('themeToggleDark');
    el.themeBtn.setAttribute('aria-label', label);
    el.themeBtn.setAttribute('title', label);
  }
  if (el.menuBtn) {
    el.menuBtn.setAttribute('aria-label', t('menuToggleLabel'));
  }
}

/* ==================== UI Building Blocks ==================== */

function renderCategoryBadge(project) {
  const cat = project.primaryCategory;
  const label = project.badgeOverride
    ? pickLocalized(project.badgeOverride, state.lang)
    : getCategoryLabel(cat);

  if (cat === 'android') {
    return `<span class="badge badge--android">${ICONS.android}<span>${escapeHtml(label)}</span></span>`;
  }
  if (cat === 'fullstack' || cat === 'backend') {
    return `<span class="badge badge--fullstack">${ICONS.layers}<span>${escapeHtml(label)}</span></span>`;
  }
  return `<span class="badge badge--web">${ICONS.globe}<span>${escapeHtml(label)}</span></span>`;
}

function renderLanguageBar(languages, { showLegend = false } = {}) {
  if (!languages || languages.length === 0) return '';
  const segments = languages
    .map(
      (l) =>
        `<span class="lang-bar__seg" style="width:${Math.max(l.percent, 2)}%;background:${langColor(l.name)}" title="${escapeHtml(l.name)} ${l.percent}%"></span>`
    )
    .join('');

  if (!showLegend) {
    const topItems = languages
      .slice(0, 3)
      .map(
        (l) =>
          `<span class="lang-dot-item"><span class="lang-dot" style="background:${langColor(l.name)}"></span>${escapeHtml(l.name)} <small>${l.percent}%</small></span>`
      )
      .join('');
    return `
      <div class="lang-block">
        <div class="lang-bar" aria-hidden="true">${segments}</div>
        <div class="lang-dots">${topItems}</div>
      </div>
    `;
  }

  const legend = languages
    .map(
      (l) => `
      <li class="lang-legend__item">
        <span class="lang-dot" style="background:${langColor(l.name)}"></span>
        <span class="lang-legend__name">${escapeHtml(l.name)}</span>
        <span class="lang-legend__pct">${l.percent}%</span>
      </li>`
    )
    .join('');

  return `
    <div class="lang-block lang-block--detailed">
      <div class="lang-bar" aria-hidden="true">${segments}</div>
      <ul class="lang-legend">${legend}</ul>
    </div>
  `;
}

function renderProjectVisual(project, { interactive = false, screenshotIdx = 0 } = {}) {
  const title = getProjectTitle(project);
  const screenshots = project.screenshots || [];
  const currentShot = screenshots.length > 0 ? screenshots[screenshotIdx % screenshots.length] : null;

  if (project.platform === 'android') {
    const screenContent = currentShot
      ? `<img src="${escapeHtml(currentShot)}" alt="${escapeHtml(t('modalScreenshotAlt')(title, screenshotIdx + 1))}" class="phone-screen__img" loading="lazy" />`
      : `<div class="phone-screen__placeholder">
          <div class="phone-app-icon">${ICONS.android}</div>
          <div class="phone-app-title" dir="auto">${escapeHtml(project.name)}</div>
          <div class="phone-app-stack">Java · Android Studio</div>
        </div>`;

    return `
      <div class="phone-mockup-wrap">
        <div class="phone-frame">
          <div class="phone-notch" aria-hidden="true"></div>
          <div class="phone-screen">${screenContent}</div>
          <div class="phone-home-bar" aria-hidden="true"></div>
        </div>
      </div>
    `;
  }

  const displayHost = project.homepage
    ? project.homepage.replace(/^https?:\/\//, '').replace(/\/$/, '')
    : `github.com/${project.fullName}`;

  const screenBody = currentShot
    ? `<img src="${escapeHtml(currentShot)}" alt="${escapeHtml(t('modalScreenshotAlt')(title, screenshotIdx + 1))}" class="browser-screen__img" loading="lazy" />`
    : `
      <div class="browser-screen__preview">
        <div class="browser-preview-badge">${escapeHtml(project.language || 'Web App')}</div>
        <div class="browser-preview-name" dir="auto">${escapeHtml(project.name)}</div>
        ${
          project.homepage
            ? `<span class="browser-preview-host" dir="ltr">${escapeHtml(displayHost)}</span>`
            : ''
        }
      </div>
    `;

  const thumbs =
    interactive && screenshots.length > 1
      ? `<div class="mockup-thumbs">
          ${screenshots
            .map(
              (src, i) => `
              <button type="button" class="mockup-thumb ${i === screenshotIdx ? 'is-active' : ''}" data-shot-idx="${i}">
                <img src="${escapeHtml(src)}" alt="" loading="lazy" />
              </button>`
            )
            .join('')}
        </div>`
      : '';

  return `
    <div class="browser-mockup-wrap">
      <div class="browser-frame">
        <div class="browser-chrome" aria-hidden="true">
          <span class="browser-dot"></span>
          <span class="browser-dot"></span>
          <span class="browser-dot"></span>
          <span class="browser-url" dir="ltr">${escapeHtml(displayHost)}</span>
        </div>
        <div class="browser-screen">${screenBody}</div>
      </div>
      ${thumbs}
    </div>
  `;
}

/* ==================== Section Renderers ==================== */

function renderHero() {
  const p = CONFIG.profile;
  const gh = state.profile;
  const displayName = pickLocalized(p.name, state.lang, gh?.name || CONFIG.githubUsername);
  const role = pickLocalized(p.role, state.lang);
  const intro = pickLocalized(p.intro, state.lang);
  const availability = pickLocalized(p.availability, state.lang);
  const avatar = gh?.avatarUrl || `https://github.com/${CONFIG.githubUsername}.png`;

  const uniqueLangs = new Set();
  state.projects.forEach((r) => {
    (r.languages || []).forEach((l) => uniqueLangs.add(l.name));
    if (r.language) uniqueLangs.add(r.language);
  });

  if (el.brandName) el.brandName.textContent = displayName;
  if (el.heroAvatar) {
    el.heroAvatar.src = avatar;
    el.heroAvatar.alt = displayName;
  }
  if (el.heroAvailability) el.heroAvailability.textContent = availability;
  if (el.heroName) el.heroName.textContent = displayName;
  if (el.heroRole) el.heroRole.textContent = role;
  if (el.heroBio) el.heroBio.textContent = intro;
  if (el.heroGithubLink) el.heroGithubLink.href = p.links.github;

  if (el.heroCvLink) {
    if (CONFIG.cvUrl) {
      el.heroCvLink.href = CONFIG.cvUrl;
      el.heroCvLink.hidden = false;
    } else {
      el.heroCvLink.hidden = true;
    }
  }

  if (el.heroStats) {
    el.heroStats.innerHTML = `
      <div class="stat-pill">
        <span class="stat-pill__value">${state.projects.length}</span>
        <span class="stat-pill__label">${escapeHtml(t('heroStatProjects'))}</span>
      </div>
      <div class="stat-pill">
        <span class="stat-pill__value">${uniqueLangs.size}</span>
        <span class="stat-pill__label">${escapeHtml(t('heroStatLanguages'))}</span>
      </div>
      <div class="stat-pill">
        <span class="stat-pill__value">2026</span>
        <span class="stat-pill__label">${escapeHtml(t('heroStatFocus'))}</span>
      </div>
    `;
  }
}

function renderAbout() {
  if (!el.aboutCopy || !el.aboutCards) return;

  const paragraphs = pickLocalized(CONFIG.about.paragraphs, state.lang, []);
  el.aboutCopy.innerHTML = (Array.isArray(paragraphs) ? paragraphs : [])
    .map((text) => `<p>${escapeHtml(text)}</p>`)
    .join('');

  el.aboutCards.innerHTML = (CONFIG.about.highlights || [])
    .map(
      (item) => `
      <article class="about-card">
        <span class="about-card__label">${escapeHtml(pickLocalized(item.label, state.lang))}</span>
        <h3 class="about-card__title">${escapeHtml(pickLocalized(item.title, state.lang))}</h3>
        <p class="about-card__detail">${escapeHtml(pickLocalized(item.detail, state.lang))}</p>
      </article>`
    )
    .join('');
}

function renderSkills() {
  if (!el.skillsGrid) return;

  const levelLabels = {
    practical: t('skillLegendPractical'),
    academic: t('skillLegendAcademic'),
    basic: t('skillLegendBasic'),
  };

  const totals = new Map();
  let grandTotal = 0;
  state.projects.forEach((p) => {
    (p.languages || []).forEach((l) => {
      if (l.bytes) {
        totals.set(l.name, (totals.get(l.name) || 0) + l.bytes);
        grandTotal += l.bytes;
      }
    });
  });

  const topLangs = Array.from(totals.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 6)
    .map(([name, bytes]) => ({
      name,
      bytes,
      percent: grandTotal > 0 ? Number(((bytes / grandTotal) * 100).toFixed(1)) : 0,
    }));

  const cardsHtml = (CONFIG.skills || [])
    .map(
      (group) => `
      <article class="skill-card">
        <h3 class="skill-card__title">${escapeHtml(pickLocalized(group.category, state.lang))}</h3>
        <ul class="skill-list">
          ${group.items
            .map(
              (item) => `
              <li class="skill-item">
                <span class="skill-item__name">${escapeHtml(item.name)}</span>
                <span class="skill-level skill-level--${escapeHtml(item.level)}" title="${escapeHtml(levelLabels[item.level] || '')}">
                  ${escapeHtml(
                    item.level === 'practical'
                      ? state.lang === 'he'
                        ? 'מעשי'
                        : 'Practical'
                      : item.level === 'basic'
                        ? state.lang === 'he'
                          ? 'בסיסי'
                          : 'Basic'
                        : state.lang === 'he'
                          ? 'אקדמי'
                          : 'Academic'
                  )}
                </span>
              </li>`
            )
            .join('')}
        </ul>
      </article>`
    )
    .join('');

  const langCardHtml =
    topLangs.length > 0
      ? `
      <article class="skill-card skill-card--wide">
        <h3 class="skill-card__title">${escapeHtml(t('skillsFromGithub'))}</h3>
        ${renderLanguageBar(topLangs, { showLegend: true })}
      </article>`
      : '';

  el.skillsGrid.innerHTML = `${cardsHtml}${langCardHtml}`;
}

function buildCategoryAndTechFilters() {
  if (el.categoryTabs) {
    // Show "All Projects" + only categories that have >= 1 verified project (so Cybersecurity only appears when relevant projects exist)
    const availableCats = (CONFIG.categories || []).filter((cat) => {
      if (cat.id === 'all') return true;
      return state.projects.some((p) => (p.categories || []).includes(cat.id));
    });

    if (!availableCats.some((c) => c.id === state.activeCategory)) {
      state.activeCategory = 'all';
    }

    el.categoryTabs.innerHTML = availableCats
      .map((cat) => {
        const count =
          cat.id === 'all'
            ? state.projects.length
            : state.projects.filter((p) => (p.categories || []).includes(cat.id)).length;
        const active = state.activeCategory === cat.id;
        return `
          <button
            type="button"
            class="cat-tab ${active ? 'is-active' : ''}"
            data-category="${escapeHtml(cat.id)}"
            aria-pressed="${active ? 'true' : 'false'}"
          >
            <span>${escapeHtml(pickLocalized(cat.label, state.lang))}</span>
            <span class="cat-tab__count">${count}</span>
          </button>`;
      })
      .join('');
  }

  if (el.techPills) {
    const techCounts = new Map();
    const coreTechOrder = ['PHP 8', 'MySQL', 'JavaScript', 'HTML5', 'CSS3', 'Java', 'Android Studio', 'Vite', 'Firebase Hosting'];

    state.projects.forEach((p) => {
      (p.stack || []).forEach((tech) => {
        techCounts.set(tech, (techCounts.get(tech) || 0) + 1);
      });
    });

    const orderedTechs = Array.from(techCounts.keys())
      .sort((a, b) => {
        const ia = coreTechOrder.indexOf(a);
        const ib = coreTechOrder.indexOf(b);
        if (ia !== -1 && ib !== -1) return ia - ib;
        if (ia !== -1) return -1;
        if (ib !== -1) return 1;
        return (techCounts.get(b) || 0) - (techCounts.get(a) || 0);
      })
      .slice(0, 9);

    const pills = [
      { id: 'all', label: t('filterAllTech') },
      ...orderedTechs.map((tech) => ({ id: tech, label: tech })),
    ];

    el.techPills.innerHTML = pills
      .map((pill) => {
        const active = state.activeTech === pill.id;
        return `
          <button
            type="button"
            class="filter-pill ${active ? 'is-active' : ''}"
            data-tech="${escapeHtml(pill.id)}"
            aria-pressed="${active ? 'true' : 'false'}"
          >
            ${escapeHtml(pill.label)}
          </button>`;
      })
      .join('');
  }
}

function getFilteredProjects() {
  const q = state.search.trim().toLowerCase();

  let list = state.projects.filter((p) => {
    if (state.activeCategory !== 'all' && !(p.categories || []).includes(state.activeCategory)) {
      return false;
    }
    if (state.activeTech !== 'all') {
      const hasTech =
        (p.stack || []).some((s) => s.toLowerCase() === state.activeTech.toLowerCase()) ||
        (p.languages || []).some((l) => l.name.toLowerCase() === state.activeTech.toLowerCase());
      if (!hasTech) return false;
    }
    if (q) {
      const highlights = p.highlights ? pickLocalized(p.highlights, state.lang, []) : [];
      const haystack = [
        p.name,
        getProjectTitle(p),
        getProjectShortDesc(p).text,
        p.description,
        ...(p.stack || []),
        ...(p.topics || []),
        ...(p.languages || []).map((l) => l.name),
        ...(Array.isArray(highlights) ? highlights : []),
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  list = [...list].sort((a, b) => {
    if (state.sortBy === 'stars') {
      return (b.stars || 0) - (a.stars || 0) || new Date(b.pushedAt) - new Date(a.pushedAt);
    }
    if (state.sortBy === 'updated') {
      return new Date(b.pushedAt || b.updatedAt) - new Date(a.pushedAt || a.updatedAt);
    }
    if (state.sortBy === 'name') {
      return getProjectTitle(a).localeCompare(getProjectTitle(b), state.lang);
    }
    if (a.featuredRank !== b.featuredRank) return a.featuredRank - b.featuredRank;
    return new Date(b.pushedAt || b.updatedAt) - new Date(a.pushedAt || a.updatedAt);
  });

  return list;
}

function renderProjectsGrid() {
  if (!el.projectsGrid) return;
  const list = getFilteredProjects();

  if (el.resultsCount) el.resultsCount.textContent = t('resultsCount')(list.length);
  if (el.clearSearchBtn) el.clearSearchBtn.hidden = state.search.length === 0;

  if (list.length === 0) {
    el.projectsGrid.innerHTML = '';
    if (el.emptyState) el.emptyState.hidden = false;
    return;
  }

  if (el.emptyState) el.emptyState.hidden = true;

  const isUnfiltered = state.activeCategory === 'all' && state.activeTech === 'all' && !state.search.trim();

  el.projectsGrid.innerHTML = list
    .map((project) => {
      const title = getProjectTitle(project);
      const desc = getProjectShortDesc(project);
      const highlights = project.highlights ? pickLocalized(project.highlights, state.lang, []) : [];
      const updated = formatRelativeDate(project.pushedAt || project.updatedAt, state.lang);
      const flagshipClass = project.isFlagship && isUnfiltered ? 'project-card--flagship' : '';
      const featureCount = project.isFlagship && isUnfiltered ? 4 : 3;

      return `
        <article class="project-card ${flagshipClass}" data-project="${escapeHtml(project.name)}">
          <div class="project-card__visual ${project.platform === 'android' ? 'project-card__visual--android' : ''}" data-open-modal="${escapeHtml(project.name)}" role="button" tabindex="0" aria-label="${escapeHtml(t('btnViewDetails'))}: ${escapeHtml(title)}">
            ${renderProjectVisual(project)}
          </div>

          <div class="project-card__body">
            <div class="project-card__meta">
              ${renderCategoryBadge(project)}
              ${
                project.isFlagship
                  ? `<span class="badge badge--flagship">${escapeHtml(t('flagshipLabel'))}</span>`
                  : ''
              }
              <span class="project-card__date">${escapeHtml(t('updatedPrefix'))} ${escapeHtml(updated)}</span>
            </div>

            <h3 class="project-card__title">
              <button type="button" class="project-card__title-btn" data-open-modal="${escapeHtml(project.name)}">
                ${escapeHtml(title)}
              </button>
            </h3>

            <p class="project-card__desc" ${desc.isLocalized ? '' : 'dir="auto"'}>${escapeHtml(desc.text)}</p>

            ${
              Array.isArray(highlights) && highlights.length > 0
                ? `<ul class="feature-list">
                    ${highlights
                      .slice(0, featureCount)
                      .map((h) => `<li>${ICONS.check}<span>${escapeHtml(h)}</span></li>`)
                      .join('')}
                  </ul>`
                : ''
            }

            <div class="tech-tags">
              ${(project.stack || [])
                .slice(0, 6)
                .map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`)
                .join('')}
            </div>

            <div class="project-card__footer">
              ${renderLanguageBar(project.languages)}
              <div class="card-actions">
                <button type="button" class="btn btn--primary" data-open-modal="${escapeHtml(project.name)}">
                  ${escapeHtml(t('btnViewDetails'))}
                </button>
                ${
                  project.homepage
                    ? `<a href="${escapeHtml(project.homepage)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
                        ${ICONS.external}<span>${escapeHtml(t('btnLiveDemo'))}</span>
                      </a>`
                    : ''
                }
                ${
                  project.htmlUrl
                    ? `<a href="${escapeHtml(project.htmlUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--ghost">
                        ${ICONS.github}<span>${escapeHtml(t('btnGithubRepo'))}</span>
                      </a>`
                    : ''
                }
              </div>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderContactAndFooter() {
  if (el.contactGrid) {
    const email = getEmailAddress();
    const { github, linkedin, portfolio } = CONFIG.profile.links;

    el.contactGrid.innerHTML = `
      <article class="contact-item">
        <div class="contact-item__icon">${ICONS.mail}</div>
        <div class="contact-item__info">
          <span class="contact-item__label">${escapeHtml(t('contactEmailLabel'))}</span>
          <a href="mailto:${escapeHtml(email)}" class="contact-item__value" dir="ltr">${escapeHtml(email)}</a>
        </div>
        <div class="contact-item__actions">
          <a href="mailto:${escapeHtml(email)}" class="btn btn--primary btn--sm">${escapeHtml(t('contactSendEmail'))}</a>
          <button type="button" class="btn btn--ghost btn--sm" id="copy-email-btn">${ICONS.copy}<span>${escapeHtml(t('contactCopyEmail'))}</span></button>
        </div>
      </article>

      <article class="contact-item">
        <div class="contact-item__icon">${ICONS.linkedin}</div>
        <div class="contact-item__info">
          <span class="contact-item__label">${escapeHtml(t('contactLinkedinLabel'))}</span>
          <a href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-item__value" dir="ltr">linkedin.com/in/yair-stein</a>
        </div>
        <div class="contact-item__actions">
          <a href="${escapeHtml(linkedin)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">${ICONS.external}<span>${escapeHtml(t('contactOpenProfile'))}</span></a>
        </div>
      </article>

      <article class="contact-item">
        <div class="contact-item__icon">${ICONS.github}</div>
        <div class="contact-item__info">
          <span class="contact-item__label">${escapeHtml(t('contactGithubLabel'))}</span>
          <a href="${escapeHtml(github)}" target="_blank" rel="noopener noreferrer" class="contact-item__value" dir="ltr">github.com/${escapeHtml(CONFIG.githubUsername)}</a>
        </div>
        <div class="contact-item__actions">
          <a href="${escapeHtml(github)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary btn--sm">${ICONS.external}<span>${escapeHtml(t('contactOpenProfile'))}</span></a>
        </div>
      </article>

      <article class="contact-item">
        <div class="contact-item__icon">${ICONS.globe}</div>
        <div class="contact-item__info">
          <span class="contact-item__label">${escapeHtml(t('contactPortfolioLabel'))}</span>
          <a href="${escapeHtml(portfolio)}" target="_blank" rel="noopener noreferrer" class="contact-item__value" dir="ltr">yair-portfolio-navy.vercel.app</a>
        </div>
        <div class="contact-item__actions">
          <button type="button" class="btn btn--ghost btn--sm" id="copy-portfolio-btn">${ICONS.copy}<span>${escapeHtml(t('contactOpenSite'))}</span></button>
        </div>
      </article>
    `;

    document.getElementById('copy-email-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(email);
        showToast(t('toastEmailCopied'));
      } catch {
        window.location.href = `mailto:${email}`;
      }
    });

    document.getElementById('copy-portfolio-btn')?.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(portfolio);
        showToast(t('toastPortfolioCopied'));
      } catch {
        // ignore
      }
    });
  }

  if (el.footerSynced) {
    if (state.generatedAt) {
      const formatted = new Date(state.generatedAt).toLocaleDateString(
        state.lang === 'he' ? 'he-IL' : 'en-US',
        { year: 'numeric', month: 'short', day: 'numeric' }
      );
      el.footerSynced.textContent = `${t('footerSynced')} ${formatted}`;
    } else {
      el.footerSynced.textContent = '';
    }
  }
}

/* ==================== Project Detail Modal ==================== */

function renderModalContent(project) {
  if (!el.modalBody) return;
  const title = getProjectTitle(project);
  const overview = project.overviewOverride
    ? pickLocalized(project.overviewOverride, state.lang)
    : getProjectShortDesc(project).text;
  const problem = project.problemOverride ? pickLocalized(project.problemOverride, state.lang) : '';
  const highlights = project.highlights ? pickLocalized(project.highlights, state.lang, []) : [];
  const techImpl = project.technicalImplementation
    ? pickLocalized(project.technicalImplementation, state.lang)
    : '';
  const dbArch = project.databaseArchitecture
    ? pickLocalized(project.databaseArchitecture, state.lang)
    : '';
  const secImpl = project.securityImplementation
    ? pickLocalized(project.securityImplementation, state.lang)
    : '';

  const qrTargetUrl = project.apk?.url || project.htmlUrl || '';
  let qrSvg = '';
  if (qrTargetUrl && (project.platform === 'android' || project.apk)) {
    try {
      qrSvg = generateQrSvg(qrTargetUrl, {
        label: project.apk ? t('modalApkScan') : t('modalQrRepoScan'),
      });
    } catch {
      qrSvg = '';
    }
  }

  const apkPanel =
    project.platform === 'android' || project.apk
      ? `
      <div class="apk-panel">
        <div class="apk-panel__info">
          <h4>${ICONS.phone} ${escapeHtml(project.apk ? t('modalApkTitle') : t('modalQrRepoTitle'))}</h4>
          ${
            project.apk
              ? `<p class="apk-panel__meta">
                  ${project.apk.version ? `<span class="badge badge--fullstack">${escapeHtml(project.apk.version)}</span>` : ''}
                  ${project.apk.size ? `<span>${escapeHtml(formatFileSize(project.apk.size))}</span>` : ''}
                </p>
                <p class="apk-panel__sub">${escapeHtml(t('modalApkScan'))}</p>
                <a href="${escapeHtml(project.apk.url)}" class="btn btn--accent btn--sm" download>
                  ${ICONS.download}<span>${escapeHtml(t('btnDownloadApk'))}</span>
                </a>`
              : `<p class="apk-panel__sub">${escapeHtml(t('modalQrRepoScan'))}</p>`
          }
        </div>
        ${qrSvg ? `<div class="apk-panel__qr">${qrSvg}</div>` : ''}
      </div>`
      : '';

  el.modalBody.innerHTML = `
    <div class="modal-header">
      <div class="modal-header__badges">
        ${renderCategoryBadge(project)}
        ${project.isFlagship ? `<span class="badge badge--flagship">${escapeHtml(t('flagshipLabel'))}</span>` : ''}
      </div>
      <div class="modal-header__actions">
        <button type="button" class="icon-btn" id="modal-copy-link" title="${escapeHtml(t('btnCopyLink'))}" aria-label="${escapeHtml(t('btnCopyLink'))}">
          ${ICONS.link}
        </button>
        <button type="button" class="icon-btn" id="modal-close-btn" title="${escapeHtml(t('btnClose'))}" aria-label="${escapeHtml(t('btnClose'))}">
          ${ICONS.close}
        </button>
      </div>
    </div>

    <div class="modal-scroll">
      <div class="modal-hero">
        <div class="modal-hero__text">
          <h2 id="modal-title" class="modal-title">${escapeHtml(title)}</h2>
          <div class="card-actions">
            ${
              project.homepage
                ? `<a href="${escapeHtml(project.homepage)}" target="_blank" rel="noopener noreferrer" class="btn btn--primary">
                    ${ICONS.external}<span>${escapeHtml(t('btnLiveDemo'))}</span>
                  </a>`
                : ''
            }
            ${
              project.htmlUrl
                ? `<a href="${escapeHtml(project.htmlUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn--secondary">
                    ${ICONS.github}<span>${escapeHtml(t('btnGithubRepo'))}</span>
                  </a>`
                : ''
            }
          </div>
        </div>

        <div class="modal-visual ${project.platform === 'android' ? 'modal-visual--android' : ''}">
          ${renderProjectVisual(project, { interactive: true, screenshotIdx: state.activeScreenshotIdx })}
        </div>
      </div>

      <div class="modal-sections">
        <div class="modal-grid-2">
          <section class="modal-card">
            <h3>${escapeHtml(t('modalOverview'))}</h3>
            <p>${escapeHtml(overview)}</p>
          </section>
          ${
            problem
              ? `<section class="modal-card">
                  <h3>${escapeHtml(t('modalProblem'))}</h3>
                  <p>${escapeHtml(problem)}</p>
                </section>`
              : ''
          }
        </div>

        <section class="modal-card">
          <h3>${escapeHtml(t('modalTech'))}</h3>
          <div class="tech-tags">
            ${(project.stack || []).map((tech) => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join('')}
          </div>
        </section>

        ${
          Array.isArray(highlights) && highlights.length > 0
            ? `<section class="modal-card">
                <h3>${escapeHtml(t('modalFeatures'))}</h3>
                <ul class="feature-list">
                  ${highlights.map((h) => `<li>${ICONS.check}<span>${escapeHtml(h)}</span></li>`).join('')}
                </ul>
              </section>`
            : ''
        }

        ${
          techImpl
            ? `<section class="modal-card">
                <h3>${escapeHtml(t('modalImplementation'))}</h3>
                <p>${escapeHtml(techImpl)}</p>
              </section>`
            : ''
        }

        ${
          dbArch || secImpl
            ? `<div class="modal-grid-2">
                ${
                  dbArch
                    ? `<section class="modal-card modal-card--highlight">
                        <h3>${ICONS.database} ${escapeHtml(t('modalDatabase'))}</h3>
                        <p>${escapeHtml(dbArch)}</p>
                      </section>`
                    : ''
                }
                ${
                  secImpl
                    ? `<section class="modal-card modal-card--security">
                        <h3>${ICONS.shield} ${escapeHtml(t('modalSecurity'))}</h3>
                        <p>${escapeHtml(secImpl)}</p>
                      </section>`
                    : ''
                }
              </div>`
            : ''
        }

        ${apkPanel}

        ${
          project.languages?.length > 0
            ? `<section class="modal-card">
                <h3>${escapeHtml(t('modalLanguages'))}</h3>
                ${renderLanguageBar(project.languages, { showLegend: true })}
              </section>`
            : ''
        }
      </div>
    </div>
  `;

  document.getElementById('modal-close-btn')?.addEventListener('click', closeModal);
  document.getElementById('modal-copy-link')?.addEventListener('click', async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#project=${encodeURIComponent(project.name)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      showToast(t('toastLinkCopied'));
    } catch {
      window.location.hash = `project=${encodeURIComponent(project.name)}`;
    }
  });

  el.modalBody.querySelectorAll('[data-shot-idx]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.activeScreenshotIdx = Number(btn.getAttribute('data-shot-idx')) || 0;
      renderModalContent(project);
    });
  });
}

function openModal(projectName, { pushHash = true } = {}) {
  const project = state.projects.find(
    (p) => p.name.toLowerCase() === String(projectName).toLowerCase()
  );
  if (!project || !el.modal) return;

  state.lastFocusedElement = document.activeElement;
  state.activeModalProject = project;
  state.activeScreenshotIdx = 0;

  renderModalContent(project);
  el.modal.hidden = false;
  requestAnimationFrame(() => el.modal.classList.add('is-open'));
  document.body.classList.add('modal-open');

  if (pushHash) {
    history.replaceState(null, '', `#project=${encodeURIComponent(project.name)}`);
  }
  document.getElementById('modal-close-btn')?.focus();
}

function closeModal() {
  if (!el.modal || el.modal.hidden) return;
  el.modal.classList.remove('is-open');
  document.body.classList.remove('modal-open');
  state.activeModalProject = null;

  setTimeout(() => {
    if (!state.activeModalProject) el.modal.hidden = true;
  }, 180);

  if (window.location.hash.startsWith('#project=')) {
    history.replaceState(null, '', window.location.pathname + window.location.search);
  }
  if (state.lastFocusedElement && typeof state.lastFocusedElement.focus === 'function') {
    state.lastFocusedElement.focus();
  }
}

function checkDeepLink() {
  const match = window.location.hash.match(/^#project=(.+)$/);
  if (match?.[1]) {
    openModal(decodeURIComponent(match[1]), { pushHash: false });
  }
}

function setMobileMenu(open) {
  state.mobileMenuOpen = Boolean(open);
  if (el.mobileNav) el.mobileNav.hidden = !state.mobileMenuOpen;
  if (el.menuBtn) {
    el.menuBtn.setAttribute('aria-expanded', state.mobileMenuOpen ? 'true' : 'false');
    el.menuBtn.innerHTML = state.mobileMenuOpen ? ICONS.close : ICONS.menu;
  }
}

/* ==================== Master Render & Events ==================== */

function renderAll() {
  renderHero();
  renderAbout();
  renderSkills();
  buildCategoryAndTechFilters();
  renderProjectsGrid();
  renderContactAndFooter();
}

function bindEvents() {
  el.themeBtn?.addEventListener('click', () => {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
  });

  el.langBtn?.addEventListener('click', () => {
    applyLanguage(state.lang === 'en' ? 'he' : 'en');
  });

  el.menuBtn?.addEventListener('click', () => {
    setMobileMenu(!state.mobileMenuOpen);
  });

  el.mobileNav?.addEventListener('click', (e) => {
    if (e.target.closest('a')) setMobileMenu(false);
  });

  el.searchInput?.addEventListener('input', (e) => {
    state.search = e.target.value;
    renderProjectsGrid();
  });

  el.clearSearchBtn?.addEventListener('click', () => {
    state.search = '';
    if (el.searchInput) {
      el.searchInput.value = '';
      el.searchInput.focus();
    }
    renderProjectsGrid();
  });

  el.sortSelect?.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    renderProjectsGrid();
  });

  el.resetFiltersBtn?.addEventListener('click', () => {
    state.search = '';
    state.activeCategory = 'all';
    state.activeTech = 'all';
    if (el.searchInput) el.searchInput.value = '';
    buildCategoryAndTechFilters();
    renderProjectsGrid();
  });

  document.addEventListener('click', (e) => {
    const catBtn = e.target.closest('[data-category]');
    if (catBtn) {
      state.activeCategory = catBtn.getAttribute('data-category');
      buildCategoryAndTechFilters();
      renderProjectsGrid();
      return;
    }

    const techBtn = e.target.closest('[data-tech]');
    if (techBtn) {
      state.activeTech = techBtn.getAttribute('data-tech');
      buildCategoryAndTechFilters();
      renderProjectsGrid();
      return;
    }

    const modalTrigger = e.target.closest('[data-open-modal]');
    if (modalTrigger) {
      openModal(modalTrigger.getAttribute('data-open-modal'));
      return;
    }

    if (e.target === el.modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      const visualTrigger = e.target.closest('.project-card__visual[data-open-modal]');
      if (visualTrigger) {
        e.preventDefault();
        openModal(visualTrigger.getAttribute('data-open-modal'));
        return;
      }
    }

    if (e.key === 'Escape') {
      if (state.activeModalProject) {
        closeModal();
      } else if (state.mobileMenuOpen) {
        setMobileMenu(false);
      } else if (document.activeElement === el.searchInput && state.search) {
        state.search = '';
        el.searchInput.value = '';
        renderProjectsGrid();
      }
      return;
    }

    if (
      e.key === '/' &&
      !state.activeModalProject &&
      !['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement?.tagName)
    ) {
      e.preventDefault();
      el.searchInput?.focus();
      el.searchInput?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    if (e.key === 'Tab' && state.activeModalProject && el.modal) {
      const focusables = el.modal.querySelectorAll(
        'a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('hashchange', checkDeepLink);
}

async function init() {
  el.brandName = document.getElementById('brand-name');
  el.themeBtn = document.getElementById('theme-toggle');
  el.langBtn = document.getElementById('lang-toggle');
  el.menuBtn = document.getElementById('menu-toggle');
  el.mobileNav = document.getElementById('mobile-nav');

  el.heroAvatar = document.getElementById('hero-avatar');
  el.heroAvailability = document.getElementById('hero-availability');
  el.heroName = document.getElementById('hero-name');
  el.heroRole = document.getElementById('hero-role');
  el.heroBio = document.getElementById('hero-bio');
  el.heroGithubLink = document.getElementById('hero-github-link');
  el.heroCvLink = document.getElementById('hero-cv-link');
  el.heroStats = document.getElementById('hero-stats');
  el.errorBanner = document.getElementById('error-banner');

  el.aboutCopy = document.getElementById('about-copy');
  el.aboutCards = document.getElementById('about-cards');
  el.skillsGrid = document.getElementById('skills-grid');

  el.categoryTabs = document.getElementById('category-tabs');
  el.techPills = document.getElementById('tech-pills');
  el.searchInput = document.getElementById('search-input');
  el.clearSearchBtn = document.getElementById('clear-search');
  el.sortSelect = document.getElementById('sort-select');
  el.resultsCount = document.getElementById('results-count');
  el.projectsGrid = document.getElementById('projects-grid');
  el.emptyState = document.getElementById('empty-state');
  el.resetFiltersBtn = document.getElementById('reset-filters');

  el.contactGrid = document.getElementById('contact-grid');
  el.footerSynced = document.getElementById('footer-synced');
  el.modal = document.getElementById('project-modal');
  el.modalBody = document.getElementById('modal-body');
  el.toast = document.getElementById('toast');

  applyTheme(state.theme);
  setMobileMenu(false);
  updateStaticTexts();
  bindEvents();

  const { data, fromCache } = await loadPortfolioData();
  state.profile = data.profile;
  state.generatedAt = data.generatedAt;
  state.projects = normalizeProjects(data.repos);
  state.usingFallbackCache = fromCache;

  if (el.errorBanner) el.errorBanner.hidden = !fromCache;

  renderAll();
  checkDeepLink();
}

init();
