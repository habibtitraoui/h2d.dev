import publicSites from './public-sites.json';

/** Build-time canonical origin, never the unique hostname of a preview deployment. */
export const siteUrl = new URL(process.env.SITE_URL || publicSites['h2d-portfolio'].url).origin;
