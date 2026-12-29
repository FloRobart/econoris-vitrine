/**
 * Configuration centrale du site vitrine.
 *
 * Tout ce qui peut changer (URL, liens des stores, hébergeur…) est ici,
 * pour ne jamais avoir à le chercher dans les pages.
 */
export const SITE = {
  name: 'Econoris',
  /** Titre par défaut, utilisé sur la page d'accueil. */
  title: 'Econoris — Application gratuite de gestion de budget',
  tagline: 'Sachez ce que vous pouvez dépenser, avant de le dépenser.',
  description:
    "Econoris, l'application de budget 100 % gratuite et simple : notez revenus, dépenses prévues et abonnements, et sachez combien vous pouvez dépenser ce mois-ci.",
  lang: 'fr',
  locale: 'fr_FR',
  themeColor: '#FCB82A',

  /** Public address of the site, written in its pages (canonical, sitemap, Open Graph). */
  url: 'https://econoris.fr',

  /** Application web (là où les utilisateurs se connectent). */
  appUrl: 'https://app.econoris.fr',

  author: {
    name: 'Floris Robart',
    url: 'https://florobart.fr',
    email: 'contact@econoris.fr',
  },

  github: {
    app: 'https://github.com/FloRobart/econoris-app',
    server: 'https://github.com/FloRobart/econoris-api',
    extension: 'https://github.com/FloRobart/econoris-extension',
  },

  /** Laisser à null tant que l'extension n'est pas publiée sur le store. */
  extension: {
    chrome: 'https://chromewebstore.google.com/detail/gihpedfefdokbgjolodmcfpcjkeclhcc',
    firefox: 'https://addons.mozilla.org/en-US/firefox/addon/econoris/',
    releases: 'https://github.com/FloRobart/econoris-extension/releases',
  },

  /** Laisser à null tant que l'application n'est pas publiée sur le store. */
  mobile: {
    playStore: null as string | null,
    appStore: null as string | null,
  },

  dockerImage: 'florobart/econoris-app',
  license: 'GPL-3.0',
  licenseUrl: 'https://www.gnu.org/licenses/gpl-3.0.html',

  /** Mandatory in the legal notice (LCEN, art. 6): name, address and phone number of the host. */
  host: {
    name: 'OVH SAS',
    address: '140 Quai du Sartel, 59100 Roubaix, France',
    phone: '+33 9 72 10 10 07',
    website: 'https://www.ovhcloud.com/fr/',
  },
} as const;

export const NAV = [
  { href: '/fonctionnalites/', label: 'Fonctionnalités' },
  { href: '/installer/', label: 'Installer' },
  { href: '/guides/', label: 'Guides budget' },
  { href: '/faq/', label: 'FAQ' },
] as const;
