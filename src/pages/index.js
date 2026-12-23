import React from 'react';
import clsx from 'clsx';
import Head from '@docusaurus/Head';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';
import styles from './styles.module.css';

function BookIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
    </svg>
  );
}

function CompassIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
    </svg>
  );
}

function HelpCircleIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}

function NewsIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 1-2 2Zm0 0a2 2 0 0 1-2-2v-9c0-1.1.9-2 2-2h2" />
      <path d="M18 14h-8" />
      <path d="M15 18h-5" />
      <path d="M10 6h8v4h-8V6Z" />
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function RefreshIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

const quickLinks = [
  {
    title: 'Extension Guides',
    description:
      'Step-by-step installation, manifest setup, and API usage guides for over 60 native extensions.',
    to: '/docs/',
    cta: 'Browse docs',
    icon: <BookIcon />,
    colorClass: styles.iconBlue,
  },
  {
    title: 'Tutorials',
    description:
      'Get started quickly with apm, IDE configuration, iOS/Android signing, and debugging walkthroughs.',
    to: '/docs/tutorials/',
    cta: 'Read tutorials',
    icon: <CompassIcon />,
    colorClass: styles.iconCyan,
  },
  {
    title: 'FAQs & Troubleshooting',
    description:
      'Solutions for common build errors, SDK migration notes, and platform compatibility updates.',
    to: '/docs/faqs/',
    cta: 'Explore FAQs',
    icon: <HelpCircleIcon />,
    colorClass: styles.iconTeal,
  },
  {
    title: 'News & Releases',
    description:
      'Monthly extension update newsletters, new SDK releases, and important platform announcements.',
    to: '/news/',
    cta: 'Latest news',
    icon: <NewsIcon />,
    colorClass: styles.iconViolet,
  },
];

const features = [
  {
    title: 'Simple & Powerful',
    icon: <CodeIcon />,
    colorClass: styles.iconOrange,
    description:
      'Single cross-platform APIs for iOS, tvOS, Android, Windows and macOS make integration and development fast and painless for developers.',
  },
  {
    title: 'Support & Updates',
    icon: <RefreshIcon />,
    colorClass: styles.iconTeal,
    description:
      'We continually update our extensions to stay current with platform and SDK updates so you can focus on building apps and games without worrying about compatibility.',
  },
  {
    title: 'Cost Effective',
    icon: <ShieldIcon />,
    colorClass: styles.iconViolet,
    description:
      "Our extensions are the most cost effective on the market. We don't limit developers with restrictive licenses — no profit shares, no limitations on your apps.",
  },
];

function Home() {
  const context = useDocusaurusContext();
  const { siteConfig = {} } = context;
  const mainSiteUrl =
    siteConfig.customFields?.mainSiteUrl || 'https://airnativeextensions.com';
  const aneIcon = useBaseUrl('img/ane-icon-white.png');

  const docsUrl = (siteConfig.url || 'https://docs.airnativeextensions.com').replace(/\/+$/, '');
  const homeJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${docsUrl}/#organization`,
        name: 'distriqt',
        legalName: 'distriqt consulting Pty Ltd',
        url: 'https://distriqt.com',
        logo: `${docsUrl}/img/logo-distriqt.png`,
      },
      {
        '@type': 'WebSite',
        '@id': `${docsUrl}/#website`,
        name: siteConfig.title,
        url: `${docsUrl}/`,
        description:
          "Documentation, tutorials, and API references for distriqt's Native Extensions for Adobe AIR, Unity, and Haxe.",
        publisher: { '@id': `${docsUrl}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${docsUrl}/search/?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
  };

  return (
    <Layout
      title="Documentation, Tutorials & API References"
      description="Documentation, tutorials, and API references for distriqt's Native Extensions for Adobe AIR, Unity, and Haxe."
    >
      <Head>
        <script type="application/ld+json">
          {JSON.stringify(homeJsonLd).replace(/</g, '\\u003c')}
        </script>
      </Head>
      {/* Hero Banner */}
      <header className={styles.heroBanner}>
        <div className={styles.heroInner}>
          <div className={styles.heroBadge}>
            <img src={aneIcon} alt="" />
            <span>Developer Documentation</span>
          </div>
          <h1 className={styles.heroTitle}>
            Build with AIR Native Extensions
          </h1>
          <p className={styles.heroSubtitle}>
            Create world-class applications quickly and confidently with
            detailed integration guides, tutorials, and API references for Adobe
            AIR, Unity, and Haxe.
          </p>
          <div className={styles.heroButtons}>
            <Link className={styles.heroPrimaryBtn} to={useBaseUrl('docs/')}>
              <span>Browse Documentation</span>
              <ArrowRightIcon />
            </Link>
            <Link
              className={styles.heroSecondaryBtn}
              to={useBaseUrl('docs/tutorials/')}
            >
              <span>Getting Started Tutorials</span>
            </Link>
          </div>
        </div>
        <svg
          className={styles.heroWedge}
          preserveAspectRatio="none"
          viewBox="0 0 1921 273"
          aria-hidden="true"
        >
          <polygon points="0,273 1921,273 1921,0" />
        </svg>
      </header>

      <main>
        {/* Quick Start Documentation Hub */}
        <section className={styles.section}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Documentation Hub</span>
              <h2 className={styles.sectionTitle}>
                Everything you need to integrate faster
              </h2>
              <p className={styles.sectionLead}>
                Jump directly into extension setup guides, apm workflows,
                troubleshooting FAQs, or the latest release announcements.
              </p>
            </div>
            <div className={styles.quickGrid}>
              {quickLinks.map((item) => (
                <Link key={item.title} to={item.to} className={styles.quickCard}>
                  <span className={clsx(styles.iconBadge, item.colorClass)}>
                    {item.icon}
                  </span>
                  <h3 className={styles.quickCardTitle}>{item.title}</h3>
                  <p className={styles.quickCardDesc}>{item.description}</p>
                  <span className={styles.quickCardCta}>
                    {item.cta}
                    <ArrowRightIcon />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Signature Angled Divider */}
        <div className={styles.angledDivider} aria-hidden="true">
          <div className={styles.angledLinePrimary} />
          <div className={styles.angledLineLight} />
        </div>

        {/* Why Developers Choose distriqt Extensions */}
        <section className={clsx(styles.section, styles.sectionTint)}>
          <div className={styles.container}>
            <div className={styles.sectionHeader}>
              <span className={styles.sectionEyebrow}>Seamless Integration</span>
              <h2 className={styles.sectionTitle}>
                Why developers choose distriqt extensions
              </h2>
              <p className={styles.sectionLead}>
                With over 60 extensions available, our mobile and desktop
                solutions let you fast-forward development and focus on building
                great games and apps.
              </p>
            </div>
            <div className={styles.featuresGrid}>
              {features.map((item) => (
                <div key={item.title} className={styles.featureCard}>
                  <span className={clsx(styles.iconBadge, item.colorClass)}>
                    {item.icon}
                  </span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Bottom Store CTA Band */}
        <section className={styles.ctaBand}>
          <div className={styles.container}>
            <h2 className={styles.ctaTitle}>Looking for our extensions?</h2>
            <p className={styles.ctaText}>
              Explore our complete catalog of over 60 native extensions and
              packages—including the Master Collection—on airnativeextensions.com.
            </p>
            <div className={styles.heroButtons}>
              <a
                className={styles.heroPrimaryBtn}
                href={`${mainSiteUrl}/extensions`}
              >
                <span>Browse All Extensions</span>
                <ArrowRightIcon />
              </a>
              <a
                className={styles.heroSecondaryBtn}
                href={`${mainSiteUrl}/package`}
              >
                <span>View Packages</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </Layout>
  );
}

export default Home;
