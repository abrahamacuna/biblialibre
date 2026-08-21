export const ICONS = {
  menu: "https://ext.same-assets.com/3710404353/2182853419.svg",
  logo: "/img/logo-white.svg",
  logoMaroon: "/img/logo-maroon.svg",
  account: "https://ext.same-assets.com/3710404353/64493620.svg",
  accountDark: "https://ext.same-assets.com/3710404353/2169739064.svg",
  read: "https://ext.same-assets.com/3710404353/3051679027.svg",
  study: "https://ext.same-assets.com/3710404353/868265516.svg",
  plus: "https://ext.same-assets.com/3710404353/608198688.svg",
  learn: "https://ext.same-assets.com/3710404353/2133133314.svg",
  explore: "https://ext.same-assets.com/3710404353/2036248153.svg",
  store: "https://ext.same-assets.com/3710404353/21978307.svg",
  close: "https://ext.same-assets.com/3710404353/99132457.svg",
  closeAlt: "https://ext.same-assets.com/3710404353/3515911347.svg",
  search: "https://ext.same-assets.com/3710404353/1295032944.svg",
  chevron: "https://ext.same-assets.com/3710404353/2918536536.svg",
  parallel: "https://ext.same-assets.com/3710404353/848099421.svg",
  share: "https://ext.same-assets.com/3710404353/524891428.svg",
  print: "https://ext.same-assets.com/3710404353/1058031829.svg",
  options: "https://ext.same-assets.com/3710404353/795413751.svg",
  next: "https://ext.same-assets.com/3710404353/1470299345.svg",
  rvrBanner: "/img/rvr-banner.jpeg",
  facebook: "https://ext.same-assets.com/3710404353/3890163593.svg",
  twitter: "https://ext.same-assets.com/3710404353/313039530.svg",
  email: "https://ext.same-assets.com/3710404353/1028216776.svg",
};

export type NavSection = {
  icon: "read" | "study" | "plus" | "learn" | "explore" | "store";
  label: string;
  sub?: string;
  badge?: string;
  links: { label: string; href: string }[];
};

export const NAV_SECTIONS: NavSection[] = [
  {
    icon: "read",
    label: "Read",
    sub: "the Bible",
    links: [
      { label: "Reading Plans", href: "#" },
      { label: "Advanced Search", href: "#" },
      { label: "Available Versions", href: "#" },
      { label: "Audio Bibles", href: "#" },
    ],
  },
  {
    icon: "study",
    label: "Study",
    sub: "Tools",
    links: [
      { label: "Scripture Engagement", href: "#" },
      { label: "More Resources", href: "#" },
    ],
  },
  {
    icon: "plus",
    label: "Bible Gateway",
    sub: "Plus",
    badge: "LESS THAN $5/MO",
    links: [],
  },
  { icon: "learn", label: "Bible News", links: [] },
  {
    icon: "explore",
    label: "Explore",
    sub: "More",
    links: [
      { label: "Newsletters", href: "#" },
      { label: "Devotionals", href: "#" },
      { label: "Bible Gateway App", href: "#" },
      { label: "Bible Audio App", href: "#" },
    ],
  },
  {
    icon: "store",
    label: "Store",
    links: [
      { label: "Bibles", href: "#" },
      { label: "Deals", href: "#" },
      { label: "More", href: "#" },
    ],
  },
];

export const VERSIONS = [
  { id: "RVA", label: "Reina-Valera Antigua (RVA)", lang: "Español" },
  { id: "SSE", label: "Sagradas Escrituras 1569 (SEV)", lang: "Español" },
  { id: "KJV", label: "King James Version (KJV)", lang: "English" },
  { id: "ASV", label: "American Standard Version (ASV)", lang: "English" },
  { id: "WEB", label: "World English Bible (WEB)", lang: "English" },
];

export const OT_BOOKS = [
  "Génesis",
  "Éxodo",
  "Levítico",
  "Números",
  "Deuteronomio",
  "Josué",
  "Jueces",
  "Rut",
  "1 Samuel",
  "2 Samuel",
  "1 Reyes",
  "2 Reyes",
  "1 Crónicas",
  "2 Crónicas",
  "Esdras",
  "Nehemías",
  "Ester",
  "Job",
  "Salmos",
  "Proverbios",
  "Eclesiastés",
  "Cantares",
  "Isaías",
  "Jeremías",
  "Lamentaciones",
  "Ezequiel",
  "Daniel",
];

export const NT_BOOKS = [
  "Mateo",
  "Marcos",
  "Lucas",
  "Juan",
  "Hechos",
  "Romanos",
  "1 Corintios",
  "2 Corintios",
  "Gálatas",
  "Efesios",
  "Filipenses",
  "Colosenses",
  "1 Tesalonicenses",
  "2 Tesalonicenses",
  "1 Timoteo",
  "2 Timoteo",
  "Tito",
  "Filemón",
  "Hebreos",
  "Santiago",
  "1 Pedro",
  "2 Pedro",
  "1 Juan",
  "2 Juan",
  "3 Juan",
  "Judas",
  "Apocalipsis",
];

export const FONT_SIZES = [
  { label: "A", value: 15, name: "Pequeña" },
  { label: "A", value: 17, name: "Mediana" },
  { label: "A", value: 20, name: "Grande" },
  { label: "A", value: 24, name: "Extra grande" },
];

export const RESOURCES = [
  {
    group: "Suggested Resources",
    items: [
      {
        title: "NIV Study Bible Notes, Fully Revised Edition",
        img: "https://ext.same-assets.com/3710404353/1668086514.jpeg",
      },
      {
        title: "Expositor's Bible Commentary: Old Testament",
        img: "https://ext.same-assets.com/3710404353/2775100249.jpeg",
      },
      {
        title: "Mounce's Complete Expository Dictionary",
        img: "https://ext.same-assets.com/3710404353/1999537280.jpeg",
      },
    ],
  },
  {
    group: "Study Bibles",
    items: [
      {
        title: "CSB Tony Evans Study Bible",
        img: "https://ext.same-assets.com/3710404353/4277872647.jpeg",
      },
      {
        title: "ESV Global Study Bible",
        img: "https://ext.same-assets.com/3710404353/3810947268.png",
      },
      {
        title: "ESV Reformation Study Bible",
        img: "https://ext.same-assets.com/3710404353/82515247.jpeg",
      },
      {
        title: "King James Study Bible Notes",
        img: "https://ext.same-assets.com/3710404353/1248054605.jpeg",
      },
      {
        title: "NIV Application Bible",
        img: "https://ext.same-assets.com/3710404353/2947147807.jpeg",
      },
      {
        title: "NIV Biblical Theology Study Bible",
        img: "https://ext.same-assets.com/3710404353/1154066984.jpeg",
      },
      {
        title: "NIV Cultural Backgrounds Study Bible",
        img: "https://ext.same-assets.com/3710404353/3850438666.jpeg",
      },
      {
        title: "NIV Jesus Bible",
        img: "https://ext.same-assets.com/3710404353/744522617.jpeg",
      },
    ],
  },
  {
    group: "Commentaries",
    items: [
      {
        title: "Africa Bible Commentary",
        img: "https://ext.same-assets.com/3710404353/3892979713.jpeg",
      },
      {
        title: "Asbury Bible Commentary",
        img: "https://ext.same-assets.com/3710404353/2683951918.jpeg",
      },
      {
        title: "Believer's Bible Commentary",
        img: "https://ext.same-assets.com/3710404353/4168127161.jpeg",
      },
      {
        title: "Matthew Henry's Commentary",
        img: "https://ext.same-assets.com/3710404353/1606989909.jpeg",
      },
      {
        title: "New Bible Commentary",
        img: "https://ext.same-assets.com/3710404353/1513245810.jpeg",
      },
      {
        title: "NIV Application Commentary Genesis",
        img: "https://ext.same-assets.com/3710404353/3709607888.jpeg",
      },
    ],
  },
  {
    group: "Encyclopedias",
    items: [
      {
        title: "Encyclopedia of The Bible",
        img: "https://ext.same-assets.com/3710404353/1906904244.jpeg",
      },
      {
        title: "New International Encyclopedia of Bible Characters",
        img: "https://ext.same-assets.com/3710404353/468842285.jpeg",
      },
      {
        title: "New International Encyclopedia of Bible Difficulties",
        img: "https://ext.same-assets.com/3710404353/3342252094.jpeg",
      },
    ],
  },
];

export const RESOURCE_FILTERS = [
  { label: "All", icon: "https://ext.same-assets.com/3710404353/3544114885.svg" },
  {
    label: "Study Bibles",
    icon: "https://ext.same-assets.com/3710404353/2469908549.svg",
  },
  {
    label: "Encyclopedias",
    icon: "https://ext.same-assets.com/3710404353/2084350736.svg",
  },
  {
    label: "Commentaries",
    icon: "https://ext.same-assets.com/3710404353/1144451442.svg",
  },
  {
    label: "Dictionaries",
    icon: "https://ext.same-assets.com/3710404353/2264526525.svg",
  },
  {
    label: "Bible Studies",
    icon: "https://ext.same-assets.com/3710404353/2149461281.svg",
  },
  { label: "Maps", icon: "https://ext.same-assets.com/3710404353/3327883661.svg" },
  { label: "Videos", icon: "https://ext.same-assets.com/3710404353/1963612360.svg" },
  {
    label: "Overview",
    icon: "https://ext.same-assets.com/3710404353/3822137845.svg",
  },
];

export const PRODUCTS = [
  {
    title: "Biblia Económica RVR 1960 (RVR 1960 Economy Bible)",
    img: "/img/product-1.jpeg",
    retail: "$2.99",
    price: "$2.49",
    save: "$0.50 (17%)",
  },
  {
    title:
      "Biblia Letra Gigante RVR 1960, Piel Fabricada Negra, Ind. (RVR 1960 Giant Print Bible, Bonded Leather Black, Ind.)",
    img: "/img/product-2.jpeg",
    retail: "$39.99",
    price: "$25.49",
    save: "$14.50 (36%)",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "About",
    links: [
      "About",
      "News & Knowledge",
      "Statement of Faith",
      "Mobile App",
      "Store",
      "Blog",
      "Newsroom",
      "Support Us",
    ],
  },
  {
    title: "Help",
    links: [
      "FAQs",
      "Tutorials",
      "Use Bible Gateway on Your Site",
      "Advertise with us",
      "Contact us",
      "Privacy policy",
      "California Privacy Rights",
      "Do Not Sell My Personal Information",
      "Cookie notice",
      "Site: Terms of use",
      "Widget: Terms of use",
    ],
    bold: [
      "Privacy policy",
      "California Privacy Rights",
      "Do Not Sell My Personal Information",
    ],
  },
  {
    title: "Our Network",
    links: [
      "FaithGateway",
      "StudyGateway",
      "ChurchSource",
      "HarperCollins Christian Publishing",
      "Grupo Nelson",
      "Editorial Vida",
      "Thomas Nelson",
      "WestBow Press",
      "Zondervan",
      "MasterLectures",
    ],
  },
  {
    title: "Social",
    links: ["Facebook", "Instagram", "Pinterest", "TikTok", "Twitter", "YouTube"],
  },
  {
    title: "Preferences",
    links: ["Versión en español", "Preferences"],
  },
];
