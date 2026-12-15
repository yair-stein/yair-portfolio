/**
 * Bilingual dictionary (English LTR default / Hebrew RTL toggle) & localization helpers.
 */

export const TRANSLATIONS = {
  en: {
    skipToContent: 'Skip to main content',
    navAbout: 'About',
    navSkills: 'Skills',
    navProjects: 'Projects',
    navContact: 'Contact',
    menuToggleLabel: 'Toggle navigation menu',
    themeToggleDark: 'Switch to dark mode',
    themeToggleLight: 'Switch to light mode',
    langToggleLabel: 'עבור לעברית',
    langToggleShort: 'עב',

    heroCtaProjects: 'View My Projects',
    heroCtaContact: 'Contact Me',
    heroCtaGithub: 'GitHub',
    heroCtaCv: 'Download CV',
    heroStatProjects: 'Verified Projects',
    heroStatLanguages: 'Core Languages',
    heroStatFocus: 'Full-Stack & Android',

    aboutEyebrow: 'About Me',
    aboutTitle: 'Practical Software Engineering Graduate Focused on Real-World Systems',

    skillsEyebrow: 'Technical Skills',
    skillsTitle: 'Technologies & Tools',
    skillsSubtitle: 'Organized by domain, with transparent distinction between hands-on project experience and academic or introductory exposure.',
    skillLegendPractical: 'Practical (Used in Projects)',
    skillLegendAcademic: 'Academic Exposure',
    skillLegendBasic: 'Basic',
    skillsFromGithub: 'Verified Codebase Distribution (GitHub)',

    projectsEyebrow: 'Selected Work',
    projectsTitle: 'Projects Showcase',
    projectsSubtitle: 'Real academic and personal applications synced with GitHub — inspect live demos, source code, architecture, and security implementations.',
    flagshipLabel: 'Flagship Project',
    searchPlaceholder: 'Search projects, features, or technologies... (press /)',
    searchAria: 'Search projects',
    clearSearch: 'Clear search',
    sortLabel: 'Sort:',
    sortFeatured: 'Recommended',
    sortUpdated: 'Recently Updated',
    sortStars: 'Most Stars',
    sortName: 'Name (A–Z)',
    filterCategoryLabel: 'Category',
    filterTechLabel: 'Technology:',
    filterAllTech: 'All Tech',
    resultsCount: (n) => (n === 1 ? 'Showing 1 project' : `Showing ${n} projects`),
    emptyTitle: 'No matching projects found',
    emptySubtitle: 'Try clearing the search query or selecting a different category or technology.',
    resetFilters: 'Reset Filters',
    errorBanner: 'Live sync unavailable right now — showing the latest saved project snapshot.',

    catFullstack: 'Full-Stack Development',
    catFrontend: 'Frontend Development',
    catBackend: 'Backend Development',
    catAndroid: 'Android Development',
    catCybersecurity: 'Cybersecurity',

    btnViewDetails: 'View Details',
    btnLiveDemo: 'Live Demo',
    btnGithubRepo: 'GitHub Repo',
    btnDownloadApk: 'Download APK',
    btnCopyLink: 'Copy direct project link',
    btnClose: 'Close',
    noDescription: 'No repository description available.',
    updatedPrefix: 'Updated',
    cardFeaturesHeading: 'Key Features',

    modalOverview: 'Project Overview',
    modalProblem: 'Problem It Solves',
    modalTech: 'Technologies & Tools',
    modalFeatures: 'Main Implemented Features',
    modalImplementation: 'Technical Implementation',
    modalDatabase: 'Database Architecture',
    modalSecurity: 'Security Implementation',
    modalLanguages: 'GitHub Language Breakdown',
    modalApkTitle: 'Android APK Download',
    modalApkScan: 'Scan with your phone to download the APK directly',
    modalQrRepoTitle: 'Inspect on Mobile',
    modalQrRepoScan: 'Scan with your phone to open this Android project on GitHub',
    modalScreenshotAlt: (name, idx) => `${name} application screenshot ${idx}`,
    modalMockupPreviewNote: 'Live application preview',

    contactEyebrow: 'Get in Touch',
    contactTitle: 'Contact & Links',
    contactSubtitle: 'Open to Junior Full-Stack, Software Development, and entry-level Cybersecurity opportunities. Reach out directly via email or LinkedIn.',
    contactEmailLabel: 'Email',
    contactLinkedinLabel: 'LinkedIn',
    contactGithubLabel: 'GitHub',
    contactPortfolioLabel: 'Portfolio',
    contactCopyEmail: 'Copy Email',
    contactSendEmail: 'Send Email',
    contactOpenProfile: 'Open Profile',
    contactOpenSite: 'Copy URL',

    toastEmailCopied: 'Email address copied to clipboard',
    toastLinkCopied: 'Direct project link copied',
    toastPortfolioCopied: 'Portfolio URL copied to clipboard',
    footerSynced: 'GitHub synced:',
    footerCopyright: '© 2026 Yair Stein · Built with vanilla HTML, CSS & ES Modules',
  },

  he: {
    skipToContent: 'דלג לתוכן הראשי',
    navAbout: 'אודות',
    navSkills: 'טכנולוגיות',
    navProjects: 'פרויקטים',
    navContact: 'יצירת קשר',
    menuToggleLabel: 'פתח או סגור תפריט ניווט',
    themeToggleDark: 'עבור למצב כהה',
    themeToggleLight: 'עבור למצב בהיר',
    langToggleLabel: 'Switch to English',
    langToggleShort: 'EN',

    heroCtaProjects: 'לפרויקטים שלי',
    heroCtaContact: 'יצירת קשר',
    heroCtaGithub: 'GitHub',
    heroCtaCv: 'הורד קורות חיים',
    heroStatProjects: 'פרויקטים מאומתים',
    heroStatLanguages: 'שפות מרכזיות',
    heroStatFocus: 'Full-Stack ואנדרואיד',

    aboutEyebrow: 'אודותיי',
    aboutTitle: 'בוגר הנדסאי תוכנה עם מיקוד במערכות אמיתיות',

    skillsEyebrow: 'כישורים טכניים',
    skillsTitle: 'טכנולוגיות וכלים',
    skillsSubtitle: 'מאורגן לפי תחומים עם הבחנה שקופה בין ניסיון מעשי בפרויקטים לבין היכרות אקדמית או בסיסית.',
    skillLegendPractical: 'מעשי (יושם בפרויקטים)',
    skillLegendAcademic: 'היכרות אקדמית',
    skillLegendBasic: 'בסיסי',
    skillsFromGithub: 'התפלגות קוד מאומתת ב-GitHub',

    projectsEyebrow: 'עבודות נבחרות',
    projectsTitle: 'תיק הפרויקטים',
    projectsSubtitle: 'פרויקטים אקדמיים ואישיים אמיתיים המסונכרנים עם GitHub — כולל דמו חי, קוד מקור, ארכיטקטורה ואבטחה.',
    flagshipLabel: 'פרויקט דגל',
    searchPlaceholder: 'חיפוש פרויקט, פיצ׳ר או טכנולוגיה... (לחץ /)',
    searchAria: 'חיפוש פרויקטים',
    clearSearch: 'נקה חיפוש',
    sortLabel: 'מיון:',
    sortFeatured: 'מומלצים',
    sortUpdated: 'עודכן לאחרונה',
    sortStars: 'הכי הרבה כוכבים',
    sortName: 'לפי שם',
    filterCategoryLabel: 'קטגוריה',
    filterTechLabel: 'טכנולוגיה:',
    filterAllTech: 'כל הטכנולוגיות',
    resultsCount: (n) => (n === 1 ? 'פרויקט אחד מוצג' : `${n} פרויקטים מוצגים`),
    emptyTitle: 'לא נמצאו פרויקטים מתאימים',
    emptySubtitle: 'נסה לנקות את החיפוש או לבחור קטגוריה או טכנולוגיה אחרת.',
    resetFilters: 'אפס סינון',
    errorBanner: 'סנכרון חי אינו זמין כרגע — מוצגת הגרסה השמורה האחרונה.',

    catFullstack: 'פיתוח Full-Stack',
    catFrontend: 'פיתוח Frontend',
    catBackend: 'פיתוח Backend',
    catAndroid: 'פיתוח Android',
    catCybersecurity: 'אבטחת מידע',

    btnViewDetails: 'לפרטים המלאים',
    btnLiveDemo: 'הדגמה חיה',
    btnGithubRepo: 'קוד ב-GitHub',
    btnDownloadApk: 'הורד APK',
    btnCopyLink: 'העתק קישור ישיר לפרויקט',
    btnClose: 'סגור',
    noDescription: 'אין תיאור זמין בריפוזיטורי.',
    updatedPrefix: 'עודכן',
    cardFeaturesHeading: 'יכולות מרכזיות',

    modalOverview: 'סקירת הפרויקט',
    modalProblem: 'הבעיה שהפרויקט פותר',
    modalTech: 'טכנולוגיות וכלים',
    modalFeatures: 'פיצ׳רים עיקריים שיושמו',
    modalImplementation: 'מימוש טכני',
    modalDatabase: 'ארכיטקטורת מסד נתונים',
    modalSecurity: 'מימוש אבטחת מידע',
    modalLanguages: 'התפלגות שפות ב-GitHub',
    modalApkTitle: 'הורדת APK לאנדרואיד',
    modalApkScan: 'סרוק מהטלפון להורדה ישירה של ה-APK',
    modalQrRepoTitle: 'צפייה מהירה מהנייד',
    modalQrRepoScan: 'סרוק מהטלפון לפתיחת עמוד הפרויקט ב-GitHub',
    modalScreenshotAlt: (name, idx) => `צילום מסך ${idx} של ${name}`,
    modalMockupPreviewNote: 'תצוגה מקדימה של האפליקציה',

    contactEyebrow: 'בואו נדבר',
    contactTitle: 'יצירת קשר וקישורים',
    contactSubtitle: 'פתוח למשרות ג׳וניור בפיתוח Full-Stack, פיתוח תוכנה וכניסה לתחום הסייבר. ניתן ליצור קשר ישירות במייל או בלינקדאין.',
    contactEmailLabel: 'אימייל',
    contactLinkedinLabel: 'LinkedIn',
    contactGithubLabel: 'GitHub',
    contactPortfolioLabel: 'אתר הפורטפוליו',
    contactCopyEmail: 'העתק מייל',
    contactSendEmail: 'שלח מייל',
    contactOpenProfile: 'פתח פרופיל',
    contactOpenSite: 'העתק קישור',

    toastEmailCopied: 'כתובת המייל הועתקה ללוח',
    toastLinkCopied: 'הקישור הישיר לפרויקט הועתק',
    toastPortfolioCopied: 'כתובת האתר הועתקה ללוח',
    footerSynced: 'סונכרן מ-GitHub:',
    footerCopyright: '© 2026 יאיר שטיין · נבנה ב-HTML, CSS ו-JavaScript נקי',
  },
};

export function pickLocalized(value, lang, fallback = '') {
  if (!value) return fallback;
  if (typeof value === 'string') return value;
  return value[lang] || value.en || value.he || fallback;
}

export function formatRelativeDate(isoString, lang) {
  if (!isoString) return '';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return '';

  const diffMs = date.getTime() - Date.now();
  const diffDays = Math.round(diffMs / (1000 * 60 * 60 * 24));

  try {
    const rtf = new Intl.RelativeTimeFormat(lang === 'he' ? 'he-IL' : 'en-US', {
      numeric: 'auto',
    });
    if (Math.abs(diffDays) < 1) {
      const diffHours = Math.round(diffMs / (1000 * 60 * 60));
      return rtf.format(diffHours, 'hour');
    }
    if (Math.abs(diffDays) < 30) {
      return rtf.format(diffDays, 'day');
    }
    const diffMonths = Math.round(diffDays / 30);
    if (Math.abs(diffMonths) < 12) {
      return rtf.format(diffMonths, 'month');
    }
    const diffYears = Math.round(diffDays / 365);
    return rtf.format(diffYears, 'year');
  } catch {
    return date.toLocaleDateString(lang === 'he' ? 'he-IL' : 'en-US');
  }
}

export function formatFileSize(bytes) {
  if (!bytes || bytes <= 0) return '';
  const units = ['B', 'KB', 'MB', 'GB'];
  let idx = 0;
  let value = bytes;
  while (value >= 1024 && idx < units.length - 1) {
    value /= 1024;
    idx += 1;
  }
  return `${value.toFixed(value >= 10 || idx === 0 ? 0 : 1)} ${units[idx]}`;
}
