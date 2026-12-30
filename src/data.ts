export type Lang = "en" | "fr";
type Pair = Record<Lang, string>;
const tr = (en: string, fr: string): Pair => ({ en, fr });
export const ui = {
  simple: tr("Simple view", "Version simple"),
  editor: tr("Editor", "Montage"),
  contact: tr("Contact me", "Me contacter"),
  export: tr("Export CV", "Exporter le CV"),
  skip: tr("Skip", "Passer"),
  render: tr("Rendering", "Rendu"),
  bin: tr("Media bin", "Chutier"),
  monitor: tr("Program", "Moniteur"),
  timeline: tr("Timeline", "Montage"),
  play: tr("Play", "Lecture"),
  pause: tr("Pause", "Pause"),
  prev: tr("Previous clip", "Clip précédent"),
  next: tr("Next clip", "Clip suivant"),
  full: tr("Full screen", "Plein écran"),
  exit: tr("Close", "Fermer"),
  replay: tr("Restart", "Recommencer"),
  feature: tr("Featured · Freelance", "À la une · Freelance"),
  academic: tr("Academic", "Académique"),
  role: tr(
    "Junior Full Stack Web Developer",
    "Développeur Web Junior Full Stack",
  ),
  city: tr("Casablanca, Morocco", "Casablanca, Maroc"),
  bio: tr(
    "Second-year Digital Development student specializing in Full Stack Web. I build interfaces with HTML, CSS, Bootstrap, JavaScript and React.js, and server-side applications with PHP, Laravel and MySQL. My training also covers Python, object-oriented programming and security fundamentals.",
    "Étudiant en 2ᵉ année de Développement Digital, option Web Full Stack. Je développe des interfaces avec HTML, CSS, Bootstrap, JavaScript et React.js, et des applications côté serveur avec PHP, Laravel et MySQL. Ma formation couvre aussi Python, la programmation orientée objet et les bases de la sécurité.",
  ),
};
export const name = "Adil Aameur";
export const groups = [
  tr("Profile", "Profil"),
  tr("Projects", "Projets"),
  tr("Skills", "Compétences"),
  tr("Certifications", "Certifications"),
  tr("Education", "Formation"),
  tr("Contact", "Contact"),
];
export const starts = [0, 5, 17, 20, 24, 27, 30];
export const colors = [
  "#50e6cb",
  "#ad94ff",
  "#69b7ff",
  "#ffc271",
  "#f292c7",
  "#7bdf9a",
];
type Project = {
  title: string;
  date: Pair;
  body: Pair;
  url: string;
  images: string[];
};
function project(title: string, date: Pair, body: Pair): Project {
  return { title, date, body, url: "", images: [] };
}
export const projects = [
  project(
    "SportSense AI",
    tr("2025", "2025"),
    tr(
      "A web project that measures movement in video.",
      "Projet web qui mesure le mouvement en vidéo.",
    ),
  ),
  project(
    "RecipeHub",
    tr("May 2026", "Mai 2026"),
    tr(
      "Recipe website. Page structure and interface.",
      "Site de recettes. Structure des pages et interface.",
    ),
  ),
  project(
    "Salma Howari Shop",
    tr("March 2026", "Mars 2026"),
    tr(
      "Online store. Pages, interface and features.",
      "Boutique en ligne. Pages, interface et fonctionnalités.",
    ),
  ),
  project(
    "Marbell",
    tr("December 2026", "Décembre 2026"),
    tr(
      "Shopify store. Collection displays and product pages.",
      "Boutique Shopify. Présentation des collections et fiches produits.",
    ),
  ),
  project(
    "Pharmadev",
    tr("December 2026", "Décembre 2026"),
    tr(
      "YouCan store. Theme customization and mobile adaptation.",
      "Boutique YouCan. Personnalisation du thème et adaptation mobile.",
    ),
  ),
  project(
    "Nota Parfums",
    tr("July 2026", "Juillet 2026"),
    tr(
      "Perfume store. Interface and page design.",
      "Boutique de parfums. Conception de l’interface et des pages.",
    ),
  ),
  project(
    "Snack Palmier",
    tr("April 2026", "Avril 2026"),
    tr("Snack bar. Pages and interface.", "Snack. Pages et interface."),
  ),
  project(
    "Esma Chic",
    tr("March 2026", "Mars 2026"),
    tr(
      "Online store. Web development and interface.",
      "Boutique e-commerce. Développement web et interface.",
    ),
  ),
  project(
    "ISTA Roches Noires",
    tr("", ""),
    tr(
      "A portal for training programmes, campus events and student activities in Casablanca.",
      "Portail des formations, événements et activités étudiantes à Casablanca.",
    ),
  ),
  project(
    "Portfolio film",
    tr("", ""),
    tr(
      "A 30-second tour of my previous portfolio.",
      "Visite de mon ancien portfolio en 30 secondes.",
    ),
  ),
];
export const rows: Pair[][] = [
  [],
  [],
  [
    tr(
      "Front-end · HTML5, CSS3, Bootstrap, JavaScript, React.js",
      "Front-end · HTML5, CSS3, Bootstrap, JavaScript, React.js",
    ),
    tr("Back-end · PHP, Laravel", "Back-end · PHP, Laravel"),
    tr("Databases · MySQL, SQL", "Bases de données · MySQL, SQL"),
    tr("Programming · Python", "Programmation · Python"),
    tr("AI · Using AI tools", "IA · Utilisation d’outils d’IA"),
    tr(
      "Tools · Git, GitHub, VS Code, WampServer",
      "Outils · Git, GitHub, VS Code, WampServer",
    ),
  ],
  [
    tr("Full-Stack Development · 2026", "Développement Full Stack · 2026"),
    tr("MERN Development · 2026", "Développement MERN · 2026"),
    tr("GitHub Basics · Oct 8, 2026", "Bases de GitHub · 8 oct. 2026"),
    tr(
      "SEO, Data & AI, Orange Digital Center · Nov 12–13, 2026",
      "SEO, Data & IA, Orange Digital Center · 12–13 nov. 2026",
    ),
    tr(
      "Orange Digital Center AI Week · Nov 23–27, 2026",
      "Semaine IA Orange Digital Center · 23–27 nov. 2026",
    ),
    tr(
      "WordPress & AI, Orange Digital Center Sidi Maarouf · Dec 10–11, 2026",
      "WordPress & IA, Orange Digital Center Sidi Maarouf · 10–11 déc. 2026",
    ),
  ],
  [
    tr(
      "Specialized Technician in Digital Development · ISTA Roches Noires, Casablanca · Since 2025, second year in progress",
      "Technicien Spécialisé en Développement Digital · ISTA Roches Noires, Casablanca · Depuis 2025, 2ᵉ année en cours",
    ),
    tr(
      "Native Arabic, French B1, English B1",
      "Arabe maternel, français B1, anglais B1",
    ),
    tr(
      "Organization, focus, calm under pressure, teamwork",
      "Organisation, concentration, calme sous pression, travail en équipe",
    ),
    tr(
      "Interface design, AI, technology trends, content creation, football, travel",
      "Design d’interfaces, IA, veille technologique, création de contenu, football, voyages",
    ),
  ],
];
export const links = [
  ["adilaameur451@gmail.com", "mailto:adilaameur451@gmail.com"],
  ["0649507142", "tel:0649507142"],
  ["LinkedIn", "https://linkedin.com/in/adil-aameur-276632299"],
  ["GitHub", "https://github.com/adilaameur451-source"],
];
export const times = [
  0,
  ...projects.map((_, i) => 5 + i * 1.2),
  17,
  20,
  24,
  27,
];

const galleries: Record<string, string[]> = {
  "SportSense AI": ["proj51", "proj52", "proj53", "shot12"],
  RecipeHub: ["site00", "site01", "p7", "p5", "p6"],
  Marbell: ["proj41", "proj42", "proj43", "proj44", "proj45"],
  Pharmadev: ["p1", "p4", "p0", "p2", "p3"],
  "Snack Palmier": ["site20", "site21", "shot8"],
  "ISTA Roches Noires": ["site10", "site11", "p11", "p8", "p9", "p10"],
  "Portfolio film": ["shot0", "shot2"],
};
for (const p of projects) p.images = galleries[p.title] ?? [];

export const certs = [
  "full-stack-development-101",
  "introduction-to-mern-stack",
  "github-basics",
  "seo-data-ia",
  "ai-week",
  "wordpress-ia",
];
rows[3][0] = tr(
  "Full-Stack Development 101 · Oct 6, 2026",
  "Full-Stack Development 101 · 6 oct. 2026",
);
rows[3][1] = tr(
  "Introduction to MERN Stack · Oct 8, 2026",
  "Introduction à la stack MERN · 8 oct. 2026",
);
rows[2].push(
  tr("Design & CMS · Figma, WordPress", "Design et CMS · Figma, WordPress"),
  tr(
    "Learning · Node.js, NestJS, REST APIs, PostgreSQL, Prisma ORM, Tailwind CSS, Redux Toolkit and machine learning",
    "En apprentissage · Node.js, NestJS, API REST, PostgreSQL, Prisma ORM, Tailwind CSS, Redux Toolkit et apprentissage automatique",
  ),
);
export const internship = tr(
  "Available for a final-year internship from March 1 to 31, 2027.",
  "Disponible pour un stage de fin d’études du 1er au 31 mars 2027.",
);
export const watch = tr("Watch the film", "Voir le film");
export const visit = tr("Visit website", "Visiter le site");
projects[0].body = tr(
  "Track poses in football, basketball and running videos. Speed estimates use a reference height and the video frame rate.",
  "Suivi de posture en vidéo pour le football, le basket et la course. La vitesse est estimée à partir d’une taille de référence et de la cadence vidéo.",
);
projects[1].body = tr(
  "Browse recipes by meal or cuisine, save favourites and share your own dishes.",
  "Explorer les recettes par repas ou cuisine, enregistrer ses favoris et partager ses plats.",
);
projects[1].url = "https://dish-dex-verse.lovable.app/";
projects[3].body = tr(
  "A Shopify store for fingerprint-lock bags, with an interactive lock demo, colour selection and a slide-out cart.",
  "Boutique Shopify de sacs à verrou biométrique avec démonstration interactive, choix des couleurs et panier latéral.",
);
projects[4].body = tr(
  "French and Arabic YouCan storefront with an ingredient guide, product FAQs, a cart and a direct order form.",
  "Boutique YouCan en français et en arabe avec guide des ingrédients, FAQ, panier et formulaire de commande directe.",
);
projects[6].body = tr(
  "Browse a Casablanca restaurant’s menu by category, compare prices and order through Glovo.",
  "Consulter le menu d’un snack de Casablanca par catégorie, comparer les prix et commander via Glovo.",
);
projects[6].url = "https://snack-palm-refine.lovable.app/";
projects[8].url = "https://future-forge-90.lovable.app/";
export const tech: Record<string, string> = {
  "SportSense AI":
    "React · TypeScript · MediaPipe Tasks Vision · Recharts · Vite · Tailwind CSS",
  RecipeHub: "HTML5 · CSS3 · JavaScript",
  Pharmadev: "YouCan · HTML5 · CSS3 · JavaScript",
  Marbell: "Shopify · HTML · CSS · JavaScript",
  "Snack Palmier": "React.js · JavaScript · CSS3",
};
