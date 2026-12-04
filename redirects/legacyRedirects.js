// redirects/legacyRedirects.js
// Old one-off rules that used to live in next.config.js.
// Each one now points straight at its final officeexperts.com.au URL, with no hop through
// accessexperts.com.au or excelexperts.com.au.

const { permanent } = require("./helpers.js");

module.exports = [
  // ── Old Excel Experts URLs ──
  // Was -> excelexperts.com.au/services. The Excel hub now sits at this exact path on Office Experts.
  permanent("/services/microsoft-excel", "/services/microsoft-excel"),
  // Typo URL (anchor text "VBA macros" glued onto the slug). Source is the percent-encoded path.
  permanent("/vba-macro-developmentVBA%20macros", "/services/vba-macro-development"),
  permanent("/testimonials/the-money-institute", "/client-testimonials"),

  // ── Old /services/by-business-solution/* paths: flattened under /services ──
  permanent(
    "/services/by-business-solution/3rd-party-application-or-office-integration",
    "/services/3rd-party-application-or-office-integration",
  ),
  permanent(
    "/services/by-business-solution/custom-office-solutions",
    "/services/custom-office-solutions",
  ),
  permanent(
    "/services/by-business-solution/dashboards",
    "/services/dashboards",
  ),
  permanent(
    "/services/by-business-solution/online-solutions",
    "/services/online-solutions",
  ),
  permanent(
    "/services/by-business-solution/cloud-based-solutions-with-azure",
    "/services/cloud-based-solutions-with-azure",
  ),

  // ── Old Office pages ──
  permanent("/services/microsoft-dot-net", "/services/microsoft-dot-net"),
  permanent(
    "/services/microsoft-office-365",
    "/services/microsoft-office-365",
  ),
  // Was -> officeexperts.com.au/services/microsoft-power-platform/microsoft-power-bi, since moved
  permanent(
    "/services/microsoft-power-bi",
    "/services/microsoft-power-platform/power-bi",
  ),

  // ── Old Access URLs (were -> accessexperts.com.au, which now redirects to Office Experts) ──
  permanent(
    "/is-access-right-for-your-company",
    "/services/microsoft-access/is-access-right-for-your-company",
  ),
  permanent(
    "/access-azure-cloudbased-services",
    "/services/cloud-based-solutions-with-azure",
  ),
  permanent(
    "/access-azure-cloud-based-solutions",
    "/services/cloud-based-solutions-with-azure",
  ),
  permanent(
    "/3rd-party-product-integration",
    "/services/3rd-party-application-or-office-integration",
  ),
  permanent("/access-support", "/microsoft-support-and-training-australia"),
  permanent("/access-online", "/services/online-solutions"),
  permanent("/services/microsoft-access", "/services/microsoft-access"),
  permanent(
    "/services/microsoft-access/access-azure-cloud-based-solutions",
    "/services/cloud-based-solutions-with-azure",
  ),
  permanent(
    "/services/microsoft-access/access-online",
    "/services/online-solutions",
  ),
  permanent(
    "/services/microsoft-access/3rd-party-product-integration",
    "/services/3rd-party-application-or-office-integration",
  ),
  permanent(
    "/services/microsoft-access/is-access-right-for-your-company",
    "/services/microsoft-access/is-access-right-for-your-company",
  ),
  permanent(
    "/services/microsoft-access/upgrades-and-migration",
    "/services/upgrades-and-migration",
  ),
  permanent(
    "/services/microsoft-access/access-support",
    "/microsoft-support-and-training-australia",
  ),

  // ── Old Word URLs ──
  permanent("/services/microsoft-word", "/services/microsoft-word"),
  permanent(
    "/services/microsoft-word/companies-and-organisations",
    "/services/microsoft-word/companies-and-organisations",
  ),
  permanent(
    "/services/microsoft-word/corporate-global-template-solution",
    "/services/microsoft-word/corporate-global-template-solution",
  ),
  permanent(
    "/services/microsoft-word/custom-toolbars-and-ribbons",
    "/services/microsoft-word/custom-toolbars-and-ribbons",
  ),
  permanent(
    "/services/microsoft-word/fill-in-forms",
    "/services/microsoft-word/fill-in-forms",
  ),
  permanent(
    "/services/microsoft-word/government-departments",
    "/services/microsoft-word/government-departments",
  ),
  permanent(
    "/services/microsoft-word/popup-forms",
    "/services/microsoft-word/popup-forms",
  ),
  permanent(
    "/services/microsoft-word/remove-repetition-and-increase-productivity",
    "/services/microsoft-word/remove-repetition-and-increase-productivity",
  ),
  permanent(
    "/services/microsoft-word/corporate-identity",
    "/services/microsoft-word/corporate-identity",
  ),
  permanent(
    "/services/microsoft-word/accessibility",
    "/services/microsoft-word/accessibility",
  ),
  permanent(
    "/services/microsoft-word/word-template-conversions",
    "/services/microsoft-word/word-template-conversions",
  ),
  permanent(
    "/services/microsoft-word/quick-parts",
    "/services/microsoft-word/quick-parts",
  ),
  permanent(
    "/services/microsoft-word/word-document-template-creation",
    "/services/microsoft-word/word-document-template-creation",
  ),
  // Word training lives on the shared support-and-training page
  permanent(
    "/services/microsoft-word/training",
    "/microsoft-support-and-training-australia",
  ),
  permanent(
    "/services/microsoft-word/upgrades-and-migration",
    "/services/upgrades-and-migration",
  ),

  // ── Old PowerPoint URLs ──
  permanent("/services/microsoft-powerpoint", "/services/microsoft-powerpoint"),
  permanent(
    "/services/microsoft-powerpoint/existing-presentation-redesign",
    "/services/microsoft-powerpoint",
  ),
  permanent(
    "/services/microsoft-powerpoint/custom-powerpoint-templates-and-presentations",
    "/services/microsoft-powerpoint",
  ),
  permanent(
    "/services/microsoft-powerpoint/automate-presentations-with-vba",
    "/services/microsoft-powerpoint",
  ),
  permanent(
    "/services/microsoft-powerpoint/powerpoint-user-training-and-assistance",
    "/microsoft-support-and-training-australia",
  ),
];
