import React, { useState } from 'react';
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
  RefreshIcon,
  AlertIcon,
  CodeIcon,
  LockIcon,
} from '@site/src/components/DocsHub/Icons';

const CATEGORIES = [
  { id: 'all', label: 'All FAQs' },
  { id: 'packaging', label: 'Packaging' },
  { id: 'linker', label: 'iOS Linker' },
  { id: 'runtime', label: 'Runtime & Access' },
  { id: 'updates', label: 'Updates' },
];

const FAQS = [
  {
    title: 'Dependency Extensions',
    category: 'packaging',
    tag: 'Packaging',
    tone: 'primary',
    icon: <CodeIcon />,
    snippet: 'Dependency Extensions',
    to: '/docs/faqs/packaging/dependency-extensions/',
    description:
      'An overview of dependency extensions in AIR and the roadmap for future dependency management.',
    ctaLabel: 'Read guide',
  },
  {
    title: 'iOS Dynamic Frameworks, Swift & Privacy Manifests',
    category: 'packaging',
    tag: 'Packaging',
    tone: 'cyan',
    icon: <LockIcon />,
    snippet: 'Frameworks/ & PrivacyInfo.xcprivacy',
    to: '/docs/faqs/packaging/ios-frameworks-privacy/',
    description:
      'Package and sign iOS dynamic frameworks, configure Swift-based ANEs, and satisfy Apple privacy manifest checks.',
    ctaLabel: 'Read guide',
  },
  {
    title: 'Clearing the Adobe Animate Cache',
    category: 'packaging',
    tag: 'Animate',
    tone: 'warning',
    icon: <RefreshIcon />,
    snippet: 'Configuration/tmp/Extensions/',
    to: '/docs/faqs/packaging/clear-animate-cache/',
    description:
      'Clear stale cached ANE files in Adobe Animate when extension updates or fixes are not taking effect.',
    ctaLabel: 'Clear cache',
  },
  {
    title: 'IntelliJ IDEA Out of Memory Errors',
    category: 'packaging',
    tag: 'IntelliJ',
    tone: 'error',
    icon: <AlertIcon />,
    snippet: 'java.lang.OutOfMemoryError: GC overhead limit exceeded',
    to: '/docs/faqs/errors/intellij-memory-issues/',
    description:
      'Fix dx tool and Java heap out of memory errors when compiling or packaging AIR apps in IntelliJ IDEA.',
    ctaLabel: 'Fix memory error',
  },
  {
    title: 'Keeping Updated',
    category: 'updates',
    tag: 'Updates',
    tone: 'primary',
    icon: <RefreshIcon />,
    snippet: 'apm outdated',
    to: '/docs/faqs/updates/',
    description:
      'How to track new extension releases via News, RSS, GitHub release notifications, and apm.',
    ctaLabel: 'Read guide',
  },
  {
    title: 'Extension Context Could Not Be Created',
    category: 'runtime',
    tag: 'Runtime',
    tone: 'error',
    icon: <AlertIcon />,
    snippet: 'Error: The native extension context could not be created',
    to: '/docs/faqs/errors/error-context-create/',
    description:
      'Diagnose missing dependencies, incorrect descriptor IDs, or unsupported simulator/desktop targets.',
    ctaLabel: 'See solutions',
  },
  {
    title: 'ld: framework not found',
    category: 'linker',
    tag: 'iOS Linker',
    tone: 'warning',
    icon: <CodeIcon />,
    snippet: 'ld: framework not found ...',
    to: '/docs/faqs/errors/ld-framework-not-found/',
    description:
      'Fix missing Apple framework linker errors by pointing AIR packaging to a recent Xcode iOS SDK.',
    ctaLabel: 'Fix linker error',
  },
  {
    title: 'ld: unknown option',
    category: 'linker',
    tag: 'iOS Linker',
    tone: 'orange',
    icon: <CodeIcon />,
    snippet: 'ld: unknown option: ...',
    to: '/docs/faqs/errors/ld-unknown-option/',
    description:
      'Resolve Xcode/AIR SDK linker flag mismatches when packaging iOS applications.',
    ctaLabel: 'Fix linker error',
  },
  {
    title: 'ld: warning',
    category: 'linker',
    tag: 'iOS Linker',
    tone: 'cyan',
    icon: <AlertIcon />,
    snippet: 'ld: warning: ...',
    to: '/docs/faqs/errors/ld-warning/',
    description:
      'Understand common iOS linker warnings during compilation and when action is required.',
    ctaLabel: 'Learn more',
  },
  {
    title: '404 Error Accessing Repository',
    category: 'runtime',
    tag: 'GitHub',
    tone: 'violet',
    icon: <LockIcon />,
    snippet: '404 - Repository not found on GitHub',
    to: '/docs/faqs/account/error-404/',
    description:
      'Accept your GitHub organisation invite and verify account access for private extension repos.',
    ctaLabel: 'Fix access',
  },
];

const DOCS_LINKS = [
  {
    label: 'Recommended Build Environment',
    to: '/docs/tutorials/build-environment/',
    meta: 'SDK versions',
  },
  {
    label: 'Viewing Device Logs',
    to: '/docs/tutorials/device-logs/',
    meta: 'Debugging',
  },
  {
    label: 'Custom iOS SDK Setup',
    to: '/docs/tutorials/ios-sdk-custom/',
    meta: 'iOS',
  },
  {
    label: 'Extension Documentation Hub',
    to: '/docs/',
    meta: '60+ Extensions',
  },
];

export default function FaqsHome() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { siteConfig } = useDocusaurusContext();
  const mainSiteUrl =
    siteConfig.customFields?.mainSiteUrl || 'https://airnativeextensions.com';

  const visibleFaqs = FAQS.filter((item) =>
    activeCategory === 'all' ? true : item.category === activeCategory
  );

  const communityLinks = [
    {
      label: 'AIR SDK GitHub Discussions',
      href: 'https://github.com/airsdk/Adobe-Runtime-Support/discussions',
      external: true,
      meta: 'Community',
    },
    {
      label: 'Starling Forum',
      href: 'https://forum.starling-framework.org/',
      external: true,
      meta: 'Forum',
    },
    {
      label: 'Stack Overflow (distriqt)',
      href: 'https://stackoverflow.com/questions/tagged/distriqt',
      external: true,
      meta: 'Q&A',
    },
    {
      label: 'Contact Support',
      href: `${mainSiteUrl}/contact`,
      external: false,
      meta: 'Direct',
    },
  ];

  return (
    <DocsHubLayout>
      <DocsHero
        badge="Troubleshooting & FAQs"
        title="Frequently Asked Questions"
        subtitle="Quick answers to common build errors, iOS linker messages, runtime context issues, GitHub repository access, and keeping your extensions up to date."
        primaryAction={{
          label: 'Keeping Updated',
          to: '/docs/faqs/updates/',
        }}
        secondaryAction={{
          label: 'Browse Tutorials',
          to: '/docs/tutorials/',
        }}
        pills={['Updates', 'Packaging', 'iOS Linker', 'Runtime Errors', 'GitHub Access']}
      />

      <section>
        <DocsSectionHeader
          title="Common questions & error guides"
          description="General troubleshooting across all extensions. For extension-specific setup, check that extension's dedicated docs page."
          rightContent={
            <DocsFilterPills
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter FAQs by category"
            />
          }
        />

        <DocsCardGrid columns={2}>
          {visibleFaqs.map((item) => (
            <DocsFeatureCard
              key={item.to}
              title={item.title}
              description={item.description}
              snippet={item.snippet}
              tag={item.tag}
              icon={item.icon}
              tone={item.tone}
              to={item.to}
              ctaLabel={item.ctaLabel}
            />
          ))}
        </DocsCardGrid>
      </section>

      <section>
        <DocsResourceGrid>
          <DocsResourceCard
            title="Helpful Setup Guides"
            viewAllLabel="All tutorials"
            viewAllTo="/docs/tutorials/"
            items={DOCS_LINKS}
          />
          <DocsResourceCard
            title="Community & Support Channels"
            items={communityLinks}
          />
        </DocsResourceGrid>
      </section>

      <DocsCalloutBar
        actionLabel="Contact Support"
        href={`${mainSiteUrl}/contact`}
      >
        <strong>Still stuck on an issue?</strong> Check the dedicated GitHub
        issue tracker linked on your extension&rsquo;s docs page, or get in
        touch directly with our team.
      </DocsCalloutBar>
    </DocsHubLayout>
  );
}
