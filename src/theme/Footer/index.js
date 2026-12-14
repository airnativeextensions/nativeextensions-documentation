import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { openCookiePreferences } from '@site/src/components/AnalyticsConsent';
import styles from './styles.module.css';

function HeartIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
    </svg>
  );
}

export default function Footer() {
  const { siteConfig } = useDocusaurusContext();
  const mainSiteUrl =
    siteConfig.customFields?.mainSiteUrl || 'https://airnativeextensions.com';
  const brandHref = siteConfig.customFields?.logoHref || '/';
  const hasAnalytics = Boolean(
    typeof siteConfig.customFields?.gaMeasurementId === 'string' &&
      siteConfig.customFields.gaMeasurementId.trim()
  );
  const aneLogo = useBaseUrl('img/ane-icon-white.png');
  const distriqtLogo = useBaseUrl('img/logo-distriqt.png');
  const year = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.grid}>
          {/* Brand Column */}
          <div className={styles.brandCol}>
            <Link to={brandHref} className={styles.brandHeader}>
              <span className={styles.brandBadge}>
                <img src={aneLogo} alt="AIR Native Extensions" />
              </span>
              <span className={styles.brandName}>AIR Native Extensions</span>
            </Link>
            <p className={styles.tagline}>
              The widest range of quality native extensions for Adobe AIR, Unity,
              and Haxe developers.
            </p>
            <div className={styles.madeBy}>
              <span className={styles.madeByText}>
                made with{' '}
                <span className={styles.heart} aria-label="love">
                  <HeartIcon />
                </span>{' '}
                by
              </span>
              <a
                href="https://distriqt.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <img
                  src={distriqtLogo}
                  alt="distriqt"
                  className={styles.distriqtLogo}
                />
              </a>
            </div>
          </div>

          {/* Extensions Column */}
          <div>
            <h3 className={styles.colHeading}>Extensions</h3>
            <ul className={styles.linkList}>
              <li>
                <a href={`${mainSiteUrl}/extensions`}>All Extensions</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/package`}>Packages</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/framework/1`}>AIR Extensions</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/framework/2`}>Unity Extensions</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/extensions/free`}>Free Extensions</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/extensions/opensource`}>Open Source</a>
              </li>
            </ul>
          </div>

          {/* Documentation Column */}
          <div>
            <h3 className={styles.colHeading}>Documentation</h3>
            <ul className={styles.linkList}>
              <li>
                <Link to="/docs/">Developer Docs</Link>
              </li>
              <li>
                <Link to="/docs/tutorials/">Tutorials</Link>
              </li>
              <li>
                <Link to="/docs/faqs/">FAQs</Link>
              </li>
              <li>
                <Link to="/news/">News &amp; Updates</Link>
              </li>
              <li>
                <a
                  href="https://apm.airsdk.dev"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  apm Package Manager
                </a>
              </li>
            </ul>
          </div>

          {/* Community & Legal Column */}
          <div>
            <h3 className={styles.colHeading}>Community &amp; Legal</h3>
            <ul className={styles.linkList}>
              <li>
                <a
                  href="https://github.com/airsdk/Adobe-Runtime-Support/discussions"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  AIR Discussions
                </a>
              </li>
              <li>
                <a
                  href="https://forum.starling-framework.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Starling Forum
                </a>
              </li>
              <li>
                <a
                  href="https://stackoverflow.com/questions/tagged/distriqt"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Stack Overflow
                </a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/contact`}>Contact Us</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/license`}>License</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/privacy`}>Privacy</a>
              </li>
              <li>
                <a href={`${mainSiteUrl}/terms`}>Terms &amp; Conditions</a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className={styles.bottomBar}>
          <span>
            &copy; {year} distriqt consulting Pty Ltd &middot;{' '}
            <a href={mainSiteUrl} className={styles.bottomBrandLink}>
              airnativeextensions.com
            </a>
          </span>
          <div className={styles.bottomLinks}>
            <a href={`${mainSiteUrl}/privacy`}>Privacy</a>
            <a href={`${mainSiteUrl}/license`}>License</a>
            <a href={`${mainSiteUrl}/terms`}>Terms</a>
            {hasAnalytics && (
              <button
                type="button"
                className={styles.bottomLinkButton}
                onClick={openCookiePreferences}
              >
                Cookie preferences
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
