// redirects/blogRedirects.js
// Excel Experts blog posts keep their slug and move to officeexperts.com.au/blog/<slug>.

const { permanent } = require("./helpers.js");

const BLOG_SLUGS = [
  // If a post is not migrated, point it at "/blog" instead of losing it to a 404.
  "20-advanced-excel-shortcuts",
  "custom-excel-shortcuts-with-macros",
  "excel-problems-on-mac",
  "spreadsheet-errors-in-excel",
];

module.exports = [
  permanent("/blog", "/blog"),
  ...BLOG_SLUGS.map((slug) => permanent(`/blog/${slug}`, `/blog/${slug}`)),
];
