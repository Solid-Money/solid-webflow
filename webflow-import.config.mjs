// Webflow import settings for www.solid.xyz. See scripts/webflow-import/index.mjs.
export default {
  origin: 'https://www.solid.xyz',

  // Static pages, by their Webflow path. Drafts and the style guide are left out.
  pages: [
    '/', '/vision', '/business', '/compare', '/fees', '/countries', '/ultra', '/prime', '/core', '/ai', '/about',
    '/app', '/refer', '/whats-new', '/blog', '/invite', '/404',
  ],
  notFound: '/404',

  // CMS collections. Item pages are found in the sitemap, in links on the
  // pages above, and in `slugs` (changelogs are not linked anywhere).
  collections: [
    {
      name: 'blog-posts',
      path: '/post',
      // Inferred field name → name used in src/content/blog-posts/*.json.
      fields: {
        ogTitle: 'title',
        description: 'summary',
        divText: 'date',
        ogImage: 'mainImage',
        blogImageSrcset: 'mainImageSrcset',
        blogImageSizes: 'mainImageSizes',
        blogImageAlt: 'mainImageAlt',
        blogImageSrc: 'thumbnail',
        blogImageSrcset2: 'thumbnailSrcset',
      },
    },
    // Changelog item pages are not published: entries only appear in the
    // What's New accordion. Slugs and names are from the Webflow CMS.
    {
      name: 'changelogs',
      path: '/changelogs',
      template: false,
      fields: {
        pText: 'date',
        h2Text: 'number',
        changelogImageSrc: 'image',
        changelogImageSrcset: 'imageSrcset',
        changelogImageSizes: 'imageSizes',
      },
      items: [
        { slug: 'solid-weekly-update-dec-7---dec-15-2026', name: 'Solid Weekly Update (Dec 7 – Dec 15, 2026)' },
        { slug: 'solid-weekly-update-dec-12---dec-26', name: 'Solid Weekly Update (Dec 12 - Dec 26)' },
        { slug: 'solid-weekly-update-nov-30---dec-12-2025', name: 'Solid Weekly Update (Nov 30 – Dec 12, 2025)' },
        { slug: 'solid-weekly-update-nov-20---nov-30-2025', name: 'Solid Weekly Update (Nov 20 – Nov 30, 2025)' },
        { slug: 'solid-weekly-update-nov-14---nov-21-2025', name: 'Solid Weekly Update (Nov 14 – Nov 21, 2025)' },
        { slug: 'solid-weekly-update-oct-27---nov-16-2025', name: 'Solid Weekly Update (Oct 27 – Nov 16, 2025)' },
        { slug: 'solid-weekly-update-oct-20---oct-26-2025', name: 'Solid Weekly Update (Oct 20 – Oct 26, 2025)' },
        { slug: 'solid-weekly-update-2-oct-13---oct-20-2025', name: 'Solid Weekly Update (Oct 13 – Oct 20, 2025)' },
        { slug: 'solid-weekly-update-oct-05', name: 'Solid Weekly Update (Oct 05 - Oct 12, 2025)' },
      ],
    },
  ],

  replace: [
    {
      // Webflow's own Article markup on blog posts. This site writes its own
      // after the build (scripts/structured-data.mjs).
      match: /^<script type="application\/ld\+json">\{"@context":"https:\/\/schema\.org","@type":"BlogPosting"/,
      html: '',
    },
    {
      // Webflow serves Google Analytics through its "Google tag gateway", from
      // a path on the site itself that only exists on Webflow hosting.
      match: /<script async="" src="\/haqt6iy0yx2e[^"]*"><\/script>/,
      html: `<script async src="https://www.googletagmanager.com/gtag/js?id=G-LZ2VP79XBW"></script>
<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','G-LZ2VP79XBW');</script>`,
    },
  ],

  // The custom code these pages load from the old asset deployments is now
  // built into this site (bin/build.js writes it to public/).
  prefixes: {
    'https://solid-webflow.vercel.app/': '/',
  },
};
