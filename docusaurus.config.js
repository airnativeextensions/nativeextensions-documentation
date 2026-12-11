const fs = require("fs");
const path = require("path");
const { themes: prismThemes } = require("prism-react-renderer");

// Load local env overrides in development (.env.development.local, .env.local)
if (process.env.NODE_ENV === "development") {
  for (const envFile of [".env.development.local", ".env.local"]) {
    const filePath = path.join(__dirname, envFile);
    if (fs.existsSync(filePath)) {
      for (const line of fs.readFileSync(filePath, "utf8").split(/\r?\n/)) {
        const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)\s*$/);
        if (match && !process.env[match[1]]) {
          process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, "");
        }
      }
    }
  }
}

const rawMainSiteUrl =
  process.env.MAIN_SITE_URL ||
  (process.env.NODE_ENV === "development"
    ? "http://localhost:3000"
    : "https://airnativeextensions.com");
const mainSiteUrl = rawMainSiteUrl.replace(/\/+$/, "");

module.exports = {
  title: "AIR Native Extensions",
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
    image: "img/ane-icon-black.png",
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
        href: mainSiteUrl,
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
          blogDescription: "distriqt // Native Extension News",
          showReadingTime: true,
          blogSidebarTitle: "Latest News",
          blogSidebarCount: 10,
          routeBasePath: "news",
          path: "./news",
          feedOptions: {
            type: "all",
            copyright: `Copyright © ${new Date().getFullYear()} distriqt consulting Pty Ltd`,
          },
        },
        theme: {
          customCss: require.resolve("./src/css/custom.css"),
        },
      },
    ],
  ],
};
