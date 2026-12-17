/**
 * Central Portfolio Configuration — Yair Stein
 * All project descriptions, technical details, and links are verified against
 * the live GitHub repositories under https://github.com/yair-stein.
 */

export const CONFIG = {
  githubUsername: 'yair-stein',
  defaultLang: 'en', // 'en' | 'he'
  showGithubOgImages: false,

  // Only set cvUrl once an actual PDF file is added (e.g. './assets/Yair-Stein-CV.pdf')
  cvUrl: null,

  profile: {
    name: {
      en: 'Yair Stein',
      he: 'יאיר שטיין',
    },
    role: {
      en: 'Junior Full-Stack Developer | Software Development & Cybersecurity',
      he: 'מפתח Full-Stack ג׳וניור | פיתוח תוכנה ואבטחת מידע',
    },
    intro: {
      en: 'I am a Practical Software Engineering graduate passionate about building web applications, developing software solutions, and exploring cybersecurity. I enjoy solving technical challenges and continuously improving my development skills.',
      he: 'בוגר הנדסאי תוכנה (2026) עם תשוקה לבניית אפליקציות ווב, פיתוח פתרונות תוכנה והעמקה בעולם הסייבר ואבטחת המידע. נהנה לפתור אתגרים טכניים ולשפר בהתמדה את יכולות הפיתוח שלי.',
    },
    location: {
      en: 'Israel',
      he: 'ישראל',
    },
    availability: {
      en: 'Open to Junior Developer Roles',
      he: 'פתוח למשרות פיתוח ג׳וניור',
    },
    links: {
      github: 'https://github.com/yair-stein',
      linkedin: 'https://linkedin.com/in/yair-stein',
      portfolio: 'https://yair-portfolio-navy.vercel.app/',
      emailUser: 'Yair.M.Stein',
      emailDomain: 'gmail.com',
      formspreeId: '',
    },
  },

  about: {
    paragraphs: {
      en: [
        'I am a Practical Software Engineering graduate (2026) with a strong foundation in software development built through academic coursework and self-driven personal projects.',
        'My hands-on work focuses on Full-Stack web applications using PHP 8, MySQL, JavaScript, HTML5, and CSS3, alongside native Android development in Java and Android Studio. I pay close attention to clean database design, authentication, access control, and practical user experience.',
        'Alongside software development, I have a growing interest in Cybersecurity—practicing secure coding principles such as parameterized queries, password hashing, session management, and exploring Linux environments and network inspection tools.',
      ],
      he: [
        'בוגר הנדסאי תוכנה (2026) עם בסיס חזק בפיתוח תוכנה שנבנה דרך פרויקטים אקדמיים ופרויקטים אישיים מעשיים.',
        'העבודה המעשית שלי מתמקדת בפיתוח Full-Stack לווב עם PHP 8, MySQL, JavaScript, HTML5 ו-CSS3, לצד פיתוח אפליקציות Android נייטיב ב-Java וב-Android Studio — עם דגש על ארכיטקטורת מסד נתונים מסודרת, אימות משתמשים, אבטחה וחוויית משתמש נקייה.',
        'במקביל לפיתוח התוכנה, אני מעמיק בתחום הסייבר ואבטחת המידע — מיישם עקרונות קוד מאובטח (שאילתות פרמטריות, גיבוב סיסמאות, ניהול סשנים והרשאות) ולומד סביבות Linux וכלי ניתוח רשת.',
      ],
    },
    highlights: [
      {
        label: { en: 'Education', he: 'השכלה' },
        title: { en: 'Practical Software Engineering (2026)', he: 'הנדסאי תוכנה (2026)' },
        detail: {
          en: 'Completed academic curriculum including a six-month Full-Stack capstone project and Android mobile development.',
          he: 'לימודי הנדסאי תוכנה כולל פרויקט גמר Full-Stack בהיקף של חצי שנה ופיתוח מובייל ב-Android Studio.',
        },
      },
      {
        label: { en: 'Core Focus', he: 'תחומי מיקוד' },
        title: { en: 'Full-Stack Web & Android Development', he: 'פיתוח Full-Stack ואנדרואיד' },
        detail: {
          en: 'Building end-to-end applications from normalized relational databases to responsive frontends and native Android apps.',
          he: 'בניית מערכות מקצה לקצה — ממסדי נתונים מנורמלים ועד ממשקי ווב רספונסיביים ואפליקציות Android.',
        },
      },
      {
        label: { en: 'Security Interest', he: 'זיקה לאבטחת מידע' },
        title: { en: 'Secure Coding & Cybersecurity', he: 'קוד מאובטח ואבטחת מידע' },
        detail: {
          en: 'Applying PDO prepared statements, Bcrypt, OAuth 2.0, and RBAC in code while developing skills in Linux, Kali Linux, and Wireshark.',
          he: 'יישום PDO, Bcrypt, OAuth 2.0 ו-RBAC בפרויקטים, לצד התנסות בסביבות Linux, Kali Linux ו-Wireshark.',
        },
      },
    ],
  },

  // Repositories hidden from the portfolio grid (e.g. the portfolio repo itself)
  hideRepos: ['yair-stein', 'yair-stein.github.io', 'yairstein2002-afk', 'portfolio', 'yair-portfolio'],

  // Order of projects displayed in the portfolio (RecipeMaster first as flagship)
  featuredRepos: ['RecipeMaster', 'british-english-vault', 'phone-pro', 'tasks-app'],

  // Category filter definitions (Cybersecurity only appears automatically if a repo has category 'cybersecurity')
  categories: [
    { id: 'all', label: { en: 'All Projects', he: 'כל הפרויקטים' } },
    { id: 'fullstack', label: { en: 'Full-Stack Development', he: 'פיתוח Full-Stack' } },
    { id: 'frontend', label: { en: 'Frontend Development', he: 'פיתוח Frontend' } },
    { id: 'backend', label: { en: 'Backend Development', he: 'פיתוח Backend' } },
    { id: 'android', label: { en: 'Android Development', he: 'פיתוח Android' } },
    { id: 'cybersecurity', label: { en: 'Cybersecurity', he: 'אבטחת מידע' } },
  ],

  // Verified metadata for each repository inspected from https://github.com/yair-stein
  repoOverrides: {
    RecipeMaster: {
      type: 'web',
      primaryCategory: 'fullstack',
      categories: ['fullstack', 'backend'],
      isFlagship: true,
      badge: {
        en: 'Full-Stack Capstone · 6 Months',
        he: 'פרויקט גמר Full-Stack · 6 חודשים',
      },
      title: {
        en: 'RecipeMaster — Full-Stack Recipe & Community Platform',
        he: 'RecipeMaster — פלטפורמת מתכונים וקהילה Full-Stack',
      },
      shortDescription: {
        en: 'Full-stack recipe and cooking video platform built over six months with PHP 8, normalized MySQL (3NF), Google OAuth 2.0, RBAC, community chat, and shopping list aggregation.',
        he: 'פלטפורמת Full-Stack לניהול מתכונים וסרטוני בישול שנבנתה לאורך כחצי שנה עם PHP 8, מסד נתונים MySQL מנורמל (3NF), Google OAuth 2.0, הרשאות RBAC, צ׳אט קהילתי ורשימת קניות.',
      },
      overview: {
        en: 'Developed over approximately six months as a major academic Full-Stack project, manually tested, and deployed to a live server. RecipeMaster allows users to publish, organize, search, and interact around recipes and cooking videos with moderation workflows and community features.',
        he: 'פרויקט אקדמי מרכזי שנבנה במשך כחצי שנה, נבדק ידנית ונפרס לשרת חי. המערכת מאפשרת למשתמשים לפרסם, לארגן, לחפש ולשתף מתכונים וסרטוני בישול עם מנגנון אישור מנהלים וכלים קהילתיים.',
      },
      problem: {
        en: 'Home cooks often scatter recipes, cooking videos, and grocery notes across separate apps. RecipeMaster unifies structured recipe authoring, categorized discovery, community interaction, and aggregated shopping lists in a single secure web platform.',
        he: 'מתכונים, סרטוני בישול ורשימות קניות מפוזרים לרוב בין אפליקציות שונות. RecipeMaster מאחדת כתיבת מתכונים מובנית, סינון לפי קטגוריות, צ׳אט קהילתי ואיחוד מצרכים לרשימת קניות במערכת אחת מאובטחת.',
      },
      stack: ['PHP 8', 'MySQL', 'PDO', 'JavaScript', 'HTML5', 'CSS3', 'Google OAuth 2.0', 'PHP GD', 'AJAX / Fetch API'],
      highlights: {
        en: [
          'Full recipe CRUD lifecycle with category browsing, search, YouTube cooking video embeds, and admin approval moderation',
          '10-table MySQL relational database normalized to 3NF with PDO prepared statements and transactions',
          'Security-first authentication: Google OAuth 2.0, Bcrypt password hashing, RBAC (admin/user), and session revocation',
          'Server-side image resizing/processing via PHP GD, AJAX/Fetch community chat, notifications, and shopping list aggregation',
        ],
        he: [
          'ניהול מלא של מתכונים (CRUD), חיפוש וקטגוריות, הטמעת סרטוני YouTube ותהליך אישור מנהלים',
          'מסד נתונים MySQL בן 10 טבלאות מנורמל ל-3NF עם שאילתות פרמטריות ב-PDO וטרנזקציות',
          'אבטחה ואימות: Google OAuth 2.0, גיבוב סיסמאות Bcrypt, בקרת הרשאות RBAC וניהול/ביטול סשנים',
          'עיבוד והקטנת תמונות בצד שרת עם PHP GD, צ׳אט קהילתי ב-AJAX/Fetch, התראות ואיחוד רשימת קניות',
        ],
      },
      technicalImplementation: {
        en: 'Built with modular server-rendered PHP 8 endpoints backed by PDO (InnoDB, utf8mb4) and enhanced with Vanilla JavaScript AJAX/Fetch requests for dynamic community messaging and interactive UI updates. Includes PHP GD image processing for uploaded photos, chef profile statistics, personal recipe notebooks, and legal/accessibility pages.',
        he: 'בנויה ממודולי PHP 8 בצד השרת מעל PDO (InnoDB, utf8mb4) בשילוב קריאות AJAX ו-Fetch API ב-JavaScript לעדכונים דינמיים בצ׳אט ובממשק. כוללת עיבוד תמונות עם PHP GD, פרופילי בשלנים, מחברת מתכונים אישית ודפי נגישות ומדיניות.',
      },
      databaseArchitecture: {
        en: '10-table MySQL relational schema normalized to Third Normal Form (3NF): users, categories, recipes, ingredients, instructions, likes, comments, recipe_views, notifications, and messages — using InnoDB foreign relationships and utf8mb4 encoding.',
        he: 'סכימה רלציונית של 10 טבלאות ב-MySQL המנורמלת לצורה נורמלית שלישית (3NF): users, categories, recipes, ingredients, instructions, likes, comments, recipe_views, notifications ו-messages — על מנוע InnoDB וקידוד utf8mb4.',
      },
      securityImplementation: {
        en: 'Protected against SQL injection via PDO prepared statements across all database queries. Implements Bcrypt password hashing, Google OAuth 2.0 sign-in, Role-Based Access Control (admin vs. user moderation routes), and database-backed session validation, user blocking, and session revocation.',
        he: 'הגנה מפני SQL Injection באמצעות PDO Prepared Statements בכל השאילתות. כוללת גיבוב סיסמאות Bcrypt, התחברות Google OAuth 2.0, בקרת גישה מבוססת תפקידים (RBAC למנהלים מול משתמשים), ואימות/חסימה וביטול סשנים מול מסד הנתונים.',
      },
      topics: ['php', 'mysql', 'full-stack', 'oauth2', 'rbac', 'pdo', 'javascript'],
      screenshots: ['./assets/screenshots/recipe-master.png'],
      demoUrl: 'https://yair-recipes.infinityfreeapp.com',
    },

    'british-english-vault': {
      type: 'web',
      primaryCategory: 'frontend',
      categories: ['frontend'],
      badge: {
        en: 'Interactive Web App · PWA',
        he: 'אפליקציית ווב אינטראקטיבית · PWA',
      },
      title: {
        en: 'British English Vault',
        he: 'British English Vault',
      },
      shortDescription: {
        en: 'Interactive Progressive Web App for learning British English vocabulary, slang, idioms, and pronunciation using JavaScript, Vite, Web Speech API, quizzes, and language mini-games.',
        he: 'אפליקציית ווב מתקדמת (PWA) ללימוד אוצר מילים, סלנג, ביטויים והגייה באנגלית בריטית — עם Web Speech API, חידונים, הכתבות, כתיבה יומית ומיני-משחקים.',
      },
      overview: {
        en: 'A client-side interactive learning platform built with Vanilla JavaScript (ES6 modules), HTML5, CSS3, and Vite. Designed for practicing British English words, slang, phrases, idioms, and irregular verbs in an installable PWA interface.',
        he: 'פלטפורמת למידה אינטראקטיבית שנבנתה ב-JavaScript מודולרי (ES6), HTML5, CSS3 ו-Vite. מאפשרת תרגול אוצר מילים, סלנג, ביטויים ופעלים חריגים באנגלית בריטית בממשק PWA שניתן להתקנה.',
      },
      problem: {
        en: 'English learners targeting British English rarely find a single lightweight tool combining British vocabulary flashcards, authentic UK speech playback, structured lessons, quizzes, and interactive practice games.',
        he: 'לומדי אנגלית בריטית מתקשים למצוא כלי אחד מהיר שמשלב כרטיסיות אוצר מילים, השמעת הגייה בריטית, שיעורים מובנים, הכתבות ומשחקי תרגול אינטראקטיביים.',
      },
      stack: ['JavaScript', 'HTML5', 'CSS3', 'Vite', 'PWA', 'Web Speech API', 'Supabase', 'REST APIs'],
      highlights: {
        en: [
          'Categorized British English vault (Words, Slangs, Phrases, Idioms) with search, favorites, sorting, and flashcards',
          'British pronunciation playback via Web Speech API with voice selection, repeat, and slow syllable modes',
          'Interactive quizzes, dictation sessions, daily practice/writing modules, irregular verbs trainer, and 30+ mini-games',
          'Progress statistics, custom goals, PWA offline manifest/service worker, and optional Supabase/GitHub cloud sync & AI tutor',
        ],
        he: [
          'מאגר אנגלית בריטית מחולק לקטגוריות (Words, Slangs, Phrases, Idioms) עם חיפוש, מועדפים ומיון',
          'השמעת הגייה בריטית באמצעות Web Speech API כולל בחירת קול, חזרה והשמעה איטית בהברות',
          'מבחנים, הכתבות, תרגול וכתיבה יומית, תרגול פעלים חריגים ולמעלה מ-30 מיני-משחקי שפה',
          'מעקב יעדים וסטטיסטיקות, תמיכת PWA (Manifest + Service Worker) ואפשרות סנכרון לענן (Supabase/GitHub)',
        ],
      },
      technicalImplementation: {
        en: 'Architected as modular ES6 JavaScript modules bundled with Vite (`src/main.js`, `speech.js`, `quiz.js`, `games.js`, `learn.js`, `irregularVerbs.js`, `goals.js`, `stats.js`, `supabase.js`, `github.js`, `ai.js`). Includes a Web App Manifest and Service Worker (`sw.js`) for installable PWA support and light/dark theming.',
        he: 'בנויה בארכיטקטורה מודולרית של ES6 JavaScript ארוזה עם Vite (`speech.js`, `quiz.js`, `games.js`, `learn.js`, `irregularVerbs.js`, `goals.js`, `stats.js`, `supabase.js` ועוד), כולל Service Worker ו-Manifest לתמיכת PWA ומצב כהה/בהיר.',
      },
      topics: ['javascript', 'html5', 'css3', 'vite', 'pwa', 'frontend'],
      screenshots: ['./assets/screenshots/british-english-vault.png'],
      demoUrl: 'https://british-english-vault.vercel.app',
    },

    'phone-pro': {
      type: 'android',
      primaryCategory: 'android',
      categories: ['android'],
      badge: {
        en: 'Native Android App · Java',
        he: 'אפליקציית Android נייטיב · Java',
      },
      title: {
        en: 'Phone Pro — Android Contact Manager',
        he: 'Phone Pro — מנהל אנשי קשר לאנדרואיד',
      },
      shortDescription: {
        en: 'Native Android contact manager built in Java and Android Studio with live multi-field search, tags, reminders, profile photos, light/dark mode, and one-tap Call, SMS, Email, WhatsApp, and Waze actions.',
        he: 'אפליקציית אנדרואיד נייטיב לניהול אנשי קשר ב-Java ו-Android Studio — כוללת חיפוש חי רב-שדות, תגיות, תזכורות, תמונות פרופיל, מצב כהה/בהיר ופעולות מהירות לשיחה, SMS, מייל, WhatsApp ו-Waze.',
      },
      overview: {
        en: 'A native Android course project developed in Java with Android Studio and SharedPreferences. Provides fast contact organization with tags, per-contact reminders, photo selection, real-time filtering, and instant deep-linked actions to external communication and navigation apps.',
        he: 'פרויקט אנדרואיד נייטיב שנבנה ב-Java ב-Android Studio עם SharedPreferences. מאפשר ניהול אנשי קשר עם תגיות, תזכורות ייעודיות, תמונות פרופיל, חיפוש בזמן אמת ופעולות מיידיות לאפליקציות תקשורת וניווט.',
      },
      problem: {
        en: 'Standard phonebooks often make it slow to group contacts by custom tags, attach quick personal reminders, or jump directly from a saved contact address into Waze or WhatsApp.',
        he: 'ספר טלפונים רגיל לא תמיד מאפשר לשייך תגיות מותאמות, לשמור תזכורות לכל איש קשר או לקפוץ בלחיצה אחת לניווט ב-Waze או לשיחת WhatsApp.',
      },
      stack: ['Java', 'Android Studio', 'AndroidX / AppCompat', 'SharedPreferences', 'Android Intents', 'XML Layouts'],
      highlights: {
        en: [
          'Full contact CRUD (name, phone, email, address, tag, and gallery photo with persistable URI permission)',
          'Live search via TextWatcher matching partial name, phone number, address, tag, or saved reminder',
          'One-tap Android Intent integrations: Phone Call, SMS, Email, WhatsApp chat, and Waze address navigation',
          'Per-contact reminders (add, view, edit), local SharedPreferences persistence, and Light/Dark theme toggle',
        ],
        he: [
          'יצירה, עריכה ומחיקה של אנשי קשר (שם, טלפון, מייל, כתובת, תגית ותמונה מהגלריה)',
          'חיפוש חי בזמן אמת (TextWatcher) לפי חלק משם, מספר, כתובת, תגית או תזכורת',
          'פעולות בלחיצה אחת דרך Android Intents: חיוג, SMS, אימייל, צ׳אט WhatsApp וניווט לכתובת ב-Waze',
          'תזכורות לכל איש קשר (הוספה, צפייה ועריכה), שמירה מקומית ב-SharedPreferences ומעבר מצב בהיר/כהה',
        ],
      },
      technicalImplementation: {
        en: 'Implemented in `MainActivity.java` using AndroidX `AppCompatActivity`, `ActivityResultContracts.StartActivityForResult` for persistent gallery image URIs, `AlertDialog` action sheets, `TextWatcher` live filtering, `AppCompatDelegate` for Light/Dark mode, and structured local serialization in `SharedPreferences`.',
        he: 'ממומש ב-`MainActivity.java` עם AndroidX `AppCompatActivity`, בחירת תמונות עם `ActivityResultContracts` והרשאת URI מתמשכת, תפריטי `AlertDialog`, סינון חי עם `TextWatcher`, מצב בהיר/כהה ב-`AppCompatDelegate` ושמירה מקומית ב-`SharedPreferences`.',
      },
      topics: ['android', 'android-studio', 'java', 'contact-manager'],
      screenshots: ['./assets/screenshots/phone-pro.jpeg'],
      apkUrl: null,
    },

    'tasks-app': {
      type: 'web',
      primaryCategory: 'frontend',
      categories: ['frontend'],
      badge: {
        en: 'Frontend Web App · Firebase Hosting',
        he: 'אפליקציית Frontend · Firebase Hosting',
      },
      title: {
        en: 'Tasks App — Personal Productivity Manager',
        he: 'Tasks App — מנהל משימות, רשימות והערות',
      },
      shortDescription: {
        en: 'Lightweight client-side web app for managing categorized tasks, custom lists, and personal notes using HTML5, CSS3, Vanilla JavaScript, and LocalStorage.',
        he: 'אפליקציית ווב קלילה ומהירה לניהול משימות לפי קטגוריות, רשימות מותאמות והערות אישיות — בנויה ב-HTML5, CSS3, JavaScript ו-LocalStorage ומתארחת ב-Firebase.',
      },
      overview: {
        en: 'A clean, multi-page client-side productivity application deployed on Firebase Hosting. Combines categorized task boards, custom lists, and personal notes without requiring account registration.',
        he: 'אפליקציית פרודוקטיביות מרובת עמודים המתארחת ב-Firebase Hosting, המשלבת לוחות משימות לפי קטגוריות, רשימות אישיות והערות — ללא צורך בהרשמה.',
      },
      problem: {
        en: 'Many productivity tools are bloated or require accounts just to track everyday tasks, checklists, and quick notes. Tasks App provides an instant, lightweight browser workspace.',
        he: 'כלי ניהול משימות רבים כבדים או דורשים הרשמה רק כדי לנהל משימות יומיות, רשימות והערות. האפליקציה מספקת סביבת עבודה מיידית וקלילה ישירות בדפדפן.',
      },
      stack: ['JavaScript', 'HTML5', 'CSS3', 'LocalStorage', 'Firebase Hosting'],
      highlights: {
        en: [
          'Central dashboard linking three dedicated workflows: Tasks, Custom Lists, and Personal Notes',
          'Categorized task boards with dynamic category chips, priority levels, status tracking, and edit support',
          'Live completion statistics per category (total, completed, and remaining tasks)',
          'Zero-latency client-side persistence via browser LocalStorage, deployed on Firebase Hosting',
        ],
        he: [
          'דשבורד מרכזי המחבר שלושה מסלולי עבודה: משימות, רשימות מותאמות והערות אישיות',
          'לוחות משימות לפי קטגוריות עם כפתורי סינון דינמיים, רמות עדיפות, סטטוס ועריכת משימות',
          'חישוב והצגת סטטיסטיקת התקדמות חיה לכל רשימה (סה״כ, הושלמו ונותרו)',
          'שמירה מיידית בצד הלקוח באמצעות LocalStorage ואחסון סטטי ב-Firebase Hosting',
        ],
      },
      technicalImplementation: {
        en: 'Structured as lightweight HTML5 pages (`index.html`, `add_task.html`, `view_tasks.html`, `add_list.html`, `view_lists.html`, `add_note.html`, `view_notes.html`) paired with dedicated Vanilla JavaScript logic files managing DOM rendering, category filtering, statistics computation, and `localStorage` state.',
        he: 'בנויה מדפי HTML5 ייעודיים (`add_task`, `view_tasks`, `add_list`, `view_lists`, `add_note`, `view_notes`) עם קבצי לוגיקה ב-Vanilla JavaScript לרינדור DOM, סינון קטגוריות, חישוב סטטיסטיקות וניהול מצב ב-`localStorage`.',
      },
      topics: ['javascript', 'html5', 'css3', 'task-manager', 'frontend'],
      screenshots: ['./assets/screenshots/tasks-app.png'],
      demoUrl: 'https://personal-manager-yair.web.app/index.html',
    },
  },

  manualProjects: [],

  // Verified technical skills — explicitly distinguishing Practical vs Academic/Basic exposure
  skills: [
    {
      category: { en: 'Frontend', he: 'Frontend' },
      items: [
        { name: 'HTML5', level: 'practical' },
        { name: 'CSS3', level: 'practical' },
        { name: 'JavaScript (ES6+)', level: 'practical' },
        { name: 'Vite', level: 'practical' },
        { name: 'React', level: 'basic' },
        { name: 'Angular', level: 'basic' },
      ],
    },
    {
      category: { en: 'Backend & APIs', he: 'Backend ו-APIs' },
      items: [
        { name: 'PHP 8', level: 'practical' },
        { name: 'PDO & Prepared Statements', level: 'practical' },
        { name: 'REST APIs / Fetch & AJAX', level: 'practical' },
        { name: 'Google OAuth 2.0 & RBAC', level: 'practical' },
      ],
    },
    {
      category: { en: 'Programming Languages', he: 'שפות תכנות' },
      items: [
        { name: 'Java', level: 'practical' },
        { name: 'JavaScript', level: 'practical' },
        { name: 'PHP', level: 'practical' },
        { name: 'SQL', level: 'practical' },
      ],
    },
    {
      category: { en: 'Databases & Cloud', he: 'מסדי נתונים וענן' },
      items: [
        { name: 'MySQL (3NF / InnoDB)', level: 'practical' },
        { name: 'Firebase', level: 'practical' },
        { name: 'Supabase', level: 'practical' },
        { name: 'MongoDB', level: 'academic' },
      ],
    },
    {
      category: { en: 'Mobile Development', he: 'פיתוח מובייל' },
      items: [
        { name: 'Android Studio', level: 'practical' },
        { name: 'Android SDK (Java)', level: 'practical' },
        { name: 'SharedPreferences & Intents', level: 'practical' },
      ],
    },
    {
      category: { en: 'Cybersecurity & Tools', he: 'סייבר, לינוקס וכלים' },
      items: [
        { name: 'Git & GitHub', level: 'practical' },
        { name: 'Secure Auth (Bcrypt / Sessions)', level: 'practical' },
        { name: 'Linux & Ubuntu', level: 'academic' },
        { name: 'Kali Linux', level: 'academic' },
        { name: 'Wireshark', level: 'basic' },
      ],
    },
  ],
};
