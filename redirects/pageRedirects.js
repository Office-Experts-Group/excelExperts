// redirects/pageRedirects.js
// Excel Experts pages that now live on officeexperts.com.au.
// Every rule is permanent (308) and points straight at the final URL, never at another redirect.

const { permanent } = require("./helpers.js");

// Pages that kept their slug: /<slug> -> /services/microsoft-excel/<slug>
const EXCEL_SLUGS = [
  "data-manipulation",
  "excel-formulas-and-custom-formulas",
  "pivot-tables-charts-and-reporting-solutions",
];

const sameSlugRedirects = EXCEL_SLUGS.map((slug) =>
  permanent(`/${slug}`, `/services/microsoft-excel/${slug}`),
);

module.exports = [
  // ── Home: the Excel hub on Office Experts ──
  permanent("/", "/services/microsoft-excel"),

  // ── Excel pages that moved under /services/microsoft-excel ──
  ...sameSlugRedirects,
  // New slug: custom-excel-development
  permanent(
    "/custom-design-and-development",
    "/services/microsoft-excel/custom-excel-development",
  ),

  // ── Pages folded into other Office Experts pages ──
  permanent("/add-in-development", "/services/add-in-creation"),
  permanent("/vba-macro-development", "/services/vba-macro-development"),
  permanent("/upgrades-and-migration", "/services/upgrades-and-migration"),
  permanent("/excel-support", "/microsoft-support-and-training-australia"),

  // ── Company pages: one version on officeexperts.com.au ──
  permanent("/about-us", "/about-us"),
  permanent("/meet-the-team", "/meet-the-team"),
  permanent("/client-testimonials", "/client-testimonials"),
  permanent("/contact-us", "/contact-us"),
  permanent("/contact-us/request-a-quote", "/contact-us"),
  permanent("/locations", "/locations"),
  permanent("/services", "/services"),
];
