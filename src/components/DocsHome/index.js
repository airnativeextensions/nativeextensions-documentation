import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  DocsHubLayout,
  DocsHero,
  DocsSectionHeader,
  DocsFilterPills,
  DocsCardGrid,
  DocsFeatureCard,
  DocsResourceGrid,
  DocsResourceCard,
  DocsCalloutBar,
} from '@site/src/components/DocsHub';
import {
  ArrowRightIcon,
  TerminalIcon,
  WrenchIcon,
  BookOpenIcon,
} from '@site/src/components/DocsHub/Icons';
import styles from './styles.module.css';

const CATEGORIES = [
  { id: 'all', label: 'All Featured' },
  { id: 'monetisation', label: 'Monetisation & Ads' },
  { id: 'services', label: 'Services & Engagement' },
  { id: 'ui', label: 'Native UI & System' },
  { id: 'free', label: 'Free Extensions' },
];

const EXTENSIONS = [
  {
    name: 'Adverts',
    shortname: 'adverts',
    category: 'monetisation',
    badge: 'Popular',
    free: false,
    description:
      'Banners, interstitials, app open, and rewarded video ads with mediation support.',
  },
  {
    name: 'In-App Billing',
    shortname: 'inappbilling',
    category: 'monetisation',
    badge: 'Popular',
    free: false,
    description:
      'Monetise your app with in-app purchases and subscriptions across app stores.',
  },
  {
    name: 'Firebase',
    shortname: 'firebase',
    category: 'services',
    badge: 'Popular',
    free: false,
    description:
      'Complete Firebase suite including Analytics, Auth, Firestore, Crashlytics, and Remote Config.',
  },
  {
    name: 'Native WebView',
    shortname: 'nativewebview',
    category: 'ui',
    badge: 'Popular',
    free: false,
    description:
      'Fast native WebView rendering with JavaScript bridge communication on every platform.',
  },
  {
    name: 'Notifications',
    shortname: 'notifications',
    category: 'services',
    badge: 'Popular',
    free: false,
    description:
      'Schedule rich local notifications with custom sounds, actions, and badges.',
  },
  {
    name: 'Share',
    shortname: 'share',
    category: 'ui',
    badge: 'Popular',
    free: false,
    description:
      'Share images, files, and URLs cleanly through native OS share sheets.',
  },
  {
    name: 'IronSource',
    shortname: 'ironsource',
    category: 'monetisation',
    badge: 'Free',
    free: true,
    description:
      'IronSource / LevelPlay mobile advertising mediation integration.',
  },
  {
    name: 'IDFA',
    shortname: 'idfa',
    category: 'services',
    badge: 'Free',
    free: true,
    description:
      'Access Advertising Identifiers and App Tracking Transparency prompts.',
  },
  {
    name: 'System Gestures',
    shortname: 'systemgestures',
    category: 'ui',
    badge: 'Free',
    free: true,
    description:
      'Control screen edge gestures, safe areas, and the iOS home indicator.',
  },
  {
    name: 'Branch',
    shortname: 'branch',
    category: 'services',
    badge: 'Free',
    free: true,
    description:
      'Branch.io deep linking, deferred deep links, and universal objects.',
  },
];

const ESSENTIAL_TUTORIALS = [
  {
    label: 'Adding an Extension (IDE Guides)',
    to: '/docs/tutorials/getting-started/',
    meta: 'IntelliJ, Animate, Flash Builder',
  },
  {
    label: 'Recommended Build Environment',
    to: '/docs/tutorials/build-environment/',
    meta: 'Java, Android & iOS SDKs',
  },
  {
    label: 'Viewing Device Logs',
    to: '/docs/tutorials/device-logs/',
    meta: 'Debugging',
  },
  {
    label: 'Android Adaptive Icons',
    to: '/docs/tutorials/android-adaptive-icons/',
    meta: 'Android',
  },
  {
    label: 'iOS Launch Screens & Storyboards',
    to: '/docs/tutorials/ios-launchscreens/',
    meta: 'iOS',
  },
];

const COMMON_FAQS = [
  {
    label: 'Keeping Extensions Updated',
    to: '/docs/faqs/updates/',
    meta: 'apm & Releases',
  },
  {
    label: 'Extension Context Creation Errors',
    to: '/docs/faqs/errors/error-context-create/',
    meta: 'Runtime',
  },
  {
    label: 'iOS ld: framework not found',
    to: '/docs/faqs/errors/ld-framework-not-found/',
    meta: 'Linker',
  },
  {
    label: 'GitHub 404 Repository Access',
    to: '/docs/faqs/account/error-404/',
    meta: 'Licensing',
  },
  {
    label: 'Monthly Release Newsletters',
    to: '/news/',
    meta: 'News',
  },
];

function ApmTerminalAside() {
  return (
    <div className={styles.terminal} aria-label="apm quick start example">
      <div className={styles.terminalHeader}>
        <span className={styles.terminalDots} aria-hidden="true">
          <span className={styles.dotRed} />
          <span className={styles.dotYellow} />
          <span className={styles.dotGreen} />
        </span>
        <span className={styles.terminalTitle}>apm quick start</span>
      </div>
      <div className={styles.terminalBody}>
        <span className={styles.cmdComment}>
          # Install an extension &amp; dependencies
        </span>
        <span className={styles.cmdLine}>
          <span className={styles.cmdPrompt}>$</span>apm install
          com.distriqt.Adverts
        </span>
        <span className={styles.cmdComment} style={{ marginTop: '0.5rem' }}>
          # Generate your AIR app descriptor
        </span>
        <span className={styles.cmdLine}>
          <span className={styles.cmdPrompt}>$</span>apm generate app-descriptor
        </span>
        <span className={styles.cmdSuccess}>✓ Ready to build &amp; package</span>
      </div>
    </div>
  );
}

export default function DocsHome() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { siteConfig } = useDocusaurusContext();
  const mainSiteUrl =
    siteConfig.customFields?.mainSiteUrl || 'https://airnativeextensions.com';

  const visibleExtensions = EXTENSIONS.filter((ext) => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'free') return ext.free;
    return ext.category === activeCategory;
  });

  return (
    <DocsHubLayout>
      <DocsHero
        badge="Developer Documentation"
        title="AIR Native Extensions Docs"
        subtitle="Step-by-step setup guides, apm workflows, platform tutorials, and API references to help you ship native capabilities fast."
        primaryAction={{ label: 'Start with Tutorials', to: '/docs/tutorials/' }}
        secondaryAction={{
          label: 'Build Environment',
          to: '/docs/tutorials/build-environment/',
        }}
        pills={['iOS', 'Android', 'macOS', 'Windows', 'tvOS', '60+ Extensions']}
        aside={<ApmTerminalAside />}
      />

      <section>
        <DocsSectionHeader
          title="Start here"
          description="New to distriqt extensions? Follow these core setup pathways or pick an extension from the sidebar."
        />
        <DocsCardGrid columns={3}>
          <DocsFeatureCard
            title="Install with apm"
            description="Use the AIR Package Manager to automatically download extensions, resolve dependencies, and generate Android/iOS manifest entries."
            icon={<TerminalIcon />}
            tone="primary"
            ctaLabel="Install apm"
            href="https://airsdk.dev/docs/basics/install-apm"
            external
          />
          <DocsFeatureCard
            title="Configure SDKs"
            description="Check recommended Java, Android SDK, Build Tools, and Xcode/iOS SDK versions for reliable AIR builds."
            icon={<WrenchIcon />}
            tone="cyan"
            ctaLabel="Build environment"
            to="/docs/tutorials/build-environment/"
          />
          <DocsFeatureCard
            title="IDE Integration"
            description="Walkthroughs for adding ANEs in IntelliJ IDEA, Adobe Animate, Flash Builder, and FlashDevelop."
            icon={<BookOpenIcon />}
            tone="violet"
            ctaLabel="IDE guides"
            to="/docs/tutorials/getting-started/"
          />
        </DocsCardGrid>
      </section>

      <section>
        <DocsSectionHeader
          title="Featured extensions"
          description="Jump into our most widely used and free extensions, or browse all 60+ in the sidebar."
          rightContent={
            <DocsFilterPills
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter extensions by category"
            />
          }
        />

        <div className={styles.extGrid}>
          {visibleExtensions.map((ext) => (
            <article key={ext.shortname} className={styles.extCard}>
              <Link
                to={`/docs/${ext.shortname}/`}
                className={styles.extMediaLink}
              >
                <img
                  src={`/img/promos/${ext.shortname}.png`}
                  alt={ext.name}
                  className={styles.extMedia}
                  loading="lazy"
                />
                <span
                  className={clsx(
                    styles.extTag,
                    ext.free ? styles.extTagFree : styles.extTagPopular
                  )}
                >
                  {ext.badge}
                </span>
              </Link>
              <div className={styles.extBody}>
                <h3 className={styles.extTitle}>
                  <Link to={`/docs/${ext.shortname}/`}>{ext.name}</Link>
                </h3>
                <p className={styles.extDesc}>{ext.description}</p>
                <div className={styles.extFooter}>
                  <Link
                    to={`/docs/${ext.shortname}/`}
                    className={styles.extGuideLink}
                  >
                    Read guide <ArrowRightIcon />
                  </Link>
                  <Link
                    to={`pathname:///asdocs/${ext.shortname}/`}
                    className={styles.extApiLink}
                  >
                    ASDocs
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section>
        <DocsResourceGrid>
          <DocsResourceCard
            title="Popular Tutorials"
            viewAllLabel="All tutorials"
            viewAllTo="/docs/tutorials/"
            items={ESSENTIAL_TUTORIALS}
          />
          <DocsResourceCard
            title="FAQs & Updates"
            viewAllLabel="All FAQs"
            viewAllTo="/docs/faqs/"
            items={COMMON_FAQS}
          />
        </DocsResourceGrid>
      </section>

      <DocsCalloutBar
        actionLabel="Browse Extensions Store"
        href={`${mainSiteUrl}/extensions`}
      >
        <strong>Note on terminology:</strong> Across AIR (ANEs), Unity (Native
        Plugins), and Flutter (Plugin packages), we use the term{' '}
        <strong>&ldquo;extension&rdquo;</strong> throughout these docs. Need
        licenses or bundles?
      </DocsCalloutBar>
    </DocsHubLayout>
  );
}
