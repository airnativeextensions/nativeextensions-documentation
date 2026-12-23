const { themes: prismThemes } = require("prism-react-renderer");

const configuredMainSiteUrl = (process.env.MAIN_SITE_URL || "")
  .trim()
  .replace(/\/+$/, "");
const mainSiteUrl = configuredMainSiteUrl || "https://airnativeextensions.com";
const logoHref = configuredMainSiteUrl || "/";
const gaMeasurementId = (process.env.GA_MEASUREMENT_ID || "").trim();

module.exports = {
  title: "AIR Native Extensions Docs",
  tagline: "Documentation for distriqt's Native Extensions",
  url: "https://docs.airnativeextensions.com",
  baseUrl: "/",
  trailingSlash: true,
  onBrokenLinks: "throw",
  favicon: "img/favicon.ico",
  organizationName: "airnativeextensions", // Usually your GitHub org/user name.
  projectName: "nativeextensions-documentation", // Usually your repo name.
  customFields: {
    mainSiteUrl,
    logoHref,
    gaMeasurementId,
  },
  headTags: [
    {
      tagName: "meta",
      attributes: {
        name: "color-scheme",
        content: "light dark",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.googleapis.com",
      },
    },
    {
      tagName: "link",
      attributes: {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossorigin: "anonymous",
      },
    },
  ],
  stylesheets: [
    "https://fonts.googleapis.com/css2?family=Fira+Code:wght@400;500;600&family=Inter:wght@400;500;600;700&display=swap",
  ],
  themeConfig: {
    image: "img/og-image.png",
    colorMode: {
      defaultMode: "light",
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.oneDark,
      additionalLanguages: ["actionscript", "csharp"],
    },
    algolia: {
      appId: "WGX2M70X7C",
      apiKey: "f971c0416d41b295925d2ce7350e386d",
      indexName: "airnativeextensions",
      placeholder: "Search docs...",
      // Keep false unless the Algolia Crawler config indexes `docusaurus_tag`
      contextualSearch: false,
      searchParameters: {
        facetFilters: ["language:en"],
      },
    },
    navbar: {
      title: "AIR Native Extensions",
      logo: {
        alt: "AIR Native Extensions",
        src: "img/ane-icon-white.png",
        srcDark: "img/ane-icon-white.png",
        href: logoHref,
        target: "_self",
      },
      items: [
        {
          href: `${mainSiteUrl}/extensions`,
          label: "Extensions",
          position: "left",
          target: "_self",
        },
        {
          to: "docs/",
          activeBasePath: "docs",
          label: "Docs",
          position: "left",
        },
        {
          to: "news/",
          activeBasePath: "news",
          label: "News",
          position: "left",
        },
        {
          type: "dropdown",
          label: "Support",
          position: "left",
          items: [
            {
              label: "Tutorials",
              to: "/docs/tutorials/",
            },
            {
              label: "FAQs",
              to: "/docs/faqs/",
            },
            {
              label: "Contact Us",
              href: `${mainSiteUrl}/contact`,
              target: "_self",
            },
          ],
        },
      ],
    },
    footer: {
      style: "dark",
      links: [],
      copyright: `© ${new Date().getFullYear()} distriqt consulting Pty Ltd`,
    },
  },
  presets: [
    [
      "@docusaurus/preset-classic",
      {
        docs: {
          sidebarPath: require.resolve("./sidebars.js"),
          routeBasePath: "/docs",
        },
        blog: {
          blogTitle: "News",
          blogDescription:
            "Latest updates, release notes, and platform news for distriqt's AIR Native Extensions.",
          showReadingTime: true,
          blogSidebarTitle: "All News",
          blogSidebarCount: "ALL",
          routeBasePath: "news",
          path: "./news",
          feedOptions: {
            type: "all",
            copyright: `Copyright © ${new Date().getFullYear()} distriqt consulting Pty Ltd`,
          },
        },
        sitemap: {
          lastmod: "date",
          changefreq: null,
          priority: null,
          ignorePatterns: ["/search", "/search/**", "/news/tags/**", "/news/page/**"],
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
};
