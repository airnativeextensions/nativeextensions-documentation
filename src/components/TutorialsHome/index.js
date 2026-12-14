import React, { useState } from 'react';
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
  WrenchIcon,
  BookOpenIcon,
  BugIcon,
  SmartphoneIcon,
  LayersIcon,
  MonitorIcon,
} from '@site/src/components/DocsHub/Icons';

const CATEGORIES = [
  { id: 'all', label: 'All Tutorials' },
  { id: 'getting-started', label: 'Getting Started' },
  { id: 'ci', label: 'CI & Automation' },
  { id: 'ios', label: 'iOS' },
  { id: 'android', label: 'Android' },
  { id: 'debugging', label: 'Debugging' },
  { id: 'windows', label: 'Windows' },
];

const TUTORIALS = [
  {
    title: 'Build Environment',
    category: 'getting-started',
    tag: 'Setup',
    tone: 'primary',
    icon: <WrenchIcon />,
    to: '/docs/tutorials/build-environment/',
    description:
      'Recommended Java, Android SDK, Build Tools, and Xcode/iOS SDK versions for current AIR SDK builds.',
  },
  {
    title: 'Adding an Extension',
    category: 'getting-started',
    tag: 'IDE',
    tone: 'violet',
    icon: <BookOpenIcon />,
    to: '/docs/tutorials/getting-started/',
    description:
      'Overview of how ANEs work and step-by-step setup guides for IntelliJ, Animate, Flash Builder, and FlashDevelop.',
  },
  {
    title: 'Generating Icons with GitHub Actions',
    category: 'ci',
    tag: 'CI / Icons',
    tone: 'teal',
    icon: <LayersIcon />,
    to: '/docs/tutorials/generating-icons-using-github-actions/',
    description:
      'Automate iOS Assets.car, LaunchScreen, classic AIR icons, and Android adaptive icons using distriqt/AIR-ImageScripts on GitHub Actions.',
  },
  {
    title: 'Viewing Device Logs',
    category: 'debugging',
    tag: 'Debugging',
    tone: 'orange',
    icon: <BugIcon />,
    to: '/docs/tutorials/device-logs/',
    description:
      'Capture ActionScript traces and native iOS/Android console logs when diagnosing runtime issues.',
  },
  {
    title: 'Android Device Debugging',
    category: 'debugging',
    tag: 'Android',
    tone: 'teal',
    icon: <SmartphoneIcon />,
    to: '/docs/tutorials/android-device-debugging/',
    description:
      'Enable Developer Mode, USB debugging, and ADB inspection on physical Android devices.',
  },
  {
    title: 'iOS Assets Catalog & Icons',
    category: 'ios',
    tag: 'iOS',
    tone: 'primary',
    icon: <LayersIcon />,
    to: '/docs/tutorials/ios-icons-assets-car/',
    description:
      'Generate and package Assets.car icon catalogs required for modern iOS App Store builds.',
  },
  {
    title: 'iOS Launch Screens',
    category: 'ios',
    tag: 'iOS',
    tone: 'cyan',
    icon: <SmartphoneIcon />,
    to: '/docs/tutorials/ios-launchscreens/',
    description:
      'Build and configure native iOS LaunchScreen storyboards for modern iOS devices.',
  },
  {
    title: 'Custom iOS SDK Setup',
    category: 'ios',
    tag: 'iOS',
    tone: 'navy',
    icon: <WrenchIcon />,
    to: '/docs/tutorials/ios-sdk-custom/',
    description:
      'Point AIR packaging tools to a local Xcode iOS SDK to resolve missing frameworks and new APIs.',
  },
  {
    title: 'iOS SDK Version Notes',
    category: 'ios',
    tag: 'iOS',
    tone: 'violet',
    icon: <BookOpenIcon />,
    to: '/docs/tutorials/ios-sdk-versions/',
    description:
      'Integration notes and compatibility guidance across iOS SDK releases with AIR.',
  },
  {
    title: 'Android Adaptive Icons',
    category: 'android',
    tag: 'Android',
    tone: 'teal',
    icon: <LayersIcon />,
    to: '/docs/tutorials/android-adaptive-icons/',
    description:
      'Create foreground/background icon layers that adapt cleanly to OEM masks on Android 8+.',
  },
  {
    title: 'Android Splash Screens',
    category: 'android',
    tag: 'Android',
    tone: 'cyan',
    icon: <SmartphoneIcon />,
    to: '/docs/tutorials/android-splash-screen/',
    description:
      'Configure clean native launch splash screens for Android AIR applications.',
  },
  {
    title: 'Android Resources',
    category: 'android',
    tag: 'Android',
    tone: 'primary',
    icon: <LayersIcon />,
    to: '/docs/tutorials/android-resources/',
    description:
      'Package custom Android XML resources, Firebase configs, and notification icons into your app.',
  },
  {
    title: 'Windows Store Packaging',
    category: 'windows',
    tag: 'Windows',
    tone: 'navy',
    icon: <MonitorIcon />,
    to: '/docs/tutorials/windows-appx-packaging/',
    description:
      'Convert and package your AIR desktop application as an APPX / UWP installer for the Windows Store.',
  },
];

const IDE_GUIDES = [
  {
    label: 'IntelliJ IDEA',
    to: '/docs/tutorials/getting-started-intellij/',
    meta: 'Recommended',
  },
  {
    label: 'Adobe Animate (Flash CC)',
    to: '/docs/tutorials/getting-started-animate/',
    meta: 'Animate',
  },
  {
    label: 'Flash Builder 4.6 / 4.7',
    to: '/docs/tutorials/getting-started-flashbuilder4.7/',
    meta: 'Flash Builder',
  },
  {
    label: 'Flash Builder 4.5',
    to: '/docs/tutorials/getting-started-flashbuilder4.5/',
    meta: 'Legacy',
  },
  {
    label: 'FlashDevelop',
    to: '/docs/tutorials/getting-started-flashdevelop/',
    meta: 'Windows',
  },
];

const WINDOWS_METHODS = [
  {
    label: 'Windows APPX Packaging Overview',
    to: '/docs/tutorials/windows-appx-packaging/',
    meta: 'Start here',
  },
  {
    label: 'Method 1: Desktop App Converter',
    to: '/docs/tutorials/windows-appx-packaging-method1/',
    meta: 'Step-by-step',
  },
  {
    label: 'Method 2: MakeAppx Tool',
    to: '/docs/tutorials/windows-appx-packaging-method2/',
    meta: 'CLI',
  },
  {
    label: 'Method 3: Visual Studio Packaging',
    to: '/docs/tutorials/windows-appx-packaging-method3/',
    meta: 'Visual Studio',
  },
];

export default function TutorialsHome() {
  const [activeCategory, setActiveCategory] = useState('all');

  const visibleTutorials = TUTORIALS.filter((item) =>
    activeCategory === 'all' ? true : item.category === activeCategory
  );

  return (
    <DocsHubLayout>
      <DocsHero
        badge="Tutorials & Walkthroughs"
        title="Native Extension Tutorials"
        subtitle="Practical, step-by-step guides covering build environments, IDE setup, device debugging, and iOS, Android, and Windows packaging."
        primaryAction={{
          label: 'Build Environment Setup',
          to: '/docs/tutorials/build-environment/',
        }}
        secondaryAction={{
          label: 'Adding an Extension',
          to: '/docs/tutorials/getting-started/',
        }}
        pills={[
          'Getting Started',
          'IDE Guides',
          'CI & Automation',
          'iOS',
          'Android',
          'Debugging',
          'Windows',
        ]}
      />

      <section>
        <DocsSectionHeader
          title="Browse tutorials"
          description="Filter by platform or workflow to jump straight to the guide you need."
          rightContent={
            <DocsFilterPills
              categories={CATEGORIES}
              activeCategory={activeCategory}
              onChange={setActiveCategory}
              ariaLabel="Filter tutorials by topic"
            />
          }
        />

        <DocsCardGrid columns={3}>
          {visibleTutorials.map((item) => (
            <DocsFeatureCard
              key={item.to}
              title={item.title}
              description={item.description}
              tag={item.tag}
              icon={item.icon}
              tone={item.tone}
              to={item.to}
              ctaLabel="Open tutorial"
            />
          ))}
        </DocsCardGrid>
      </section>

      <section>
        <DocsResourceGrid>
          <DocsResourceCard
            title="IDE Setup Walkthroughs"
            viewAllLabel="Overview"
            viewAllTo="/docs/tutorials/getting-started/"
            items={IDE_GUIDES}
          />
          <DocsResourceCard
            title="Windows APPX Packaging Guides"
            viewAllLabel="Overview"
            viewAllTo="/docs/tutorials/windows-appx-packaging/"
            items={WINDOWS_METHODS}
          />
        </DocsResourceGrid>
      </section>

      <DocsCalloutBar actionLabel="Explore FAQs" to="/docs/faqs/">
        <strong>Running into a build or linker error?</strong> Check our FAQs
        for quick fixes to common iOS linker errors, context creation issues,
        and repository access questions.
      </DocsCalloutBar>
    </DocsHubLayout>
  );
}
