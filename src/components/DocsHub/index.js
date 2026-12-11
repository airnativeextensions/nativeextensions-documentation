import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { ArrowRightIcon } from './Icons';
import styles from './styles.module.css';

const TONE_CLASS_MAP = {
  primary: styles.tonePrimary,
  cyan: styles.toneCyan,
  teal: styles.toneTeal,
  violet: styles.toneViolet,
  orange: styles.toneOrange,
  warning: styles.toneWarning,
  error: styles.toneError,
  navy: styles.toneNavy,
};

export function DocsHubLayout({ children }) {
  return <div className={styles.wrapper}>{children}</div>;
}

export function DocsHero({
  badge,
  title,
  subtitle,
  primaryAction,
  secondaryAction,
  pills = [],
  aside = null,
}) {
  const aneIcon = useBaseUrl('img/ane-icon-white.png');

  const renderAction = (action, className, showArrow) => {
    if (!action) return null;
    if (action.href) {
      return (
        <a
          className={className}
          href={action.href}
          target={action.external ? '_blank' : undefined}
          rel={action.external ? 'noopener noreferrer' : undefined}
        >
          <span>{action.label}</span>
          {showArrow && <ArrowRightIcon />}
        </a>
      );
    }
    return (
      <Link className={className} to={action.to}>
        <span>{action.label}</span>
        {showArrow && <ArrowRightIcon />}
      </Link>
    );
  };

  return (
    <section className={styles.hero}>
      <div className={aside ? styles.heroGrid : styles.heroSingle}>
        <div>
          {badge && (
            <div className={styles.heroBadge}>
              <img src={aneIcon} alt="" />
              <span>{badge}</span>
            </div>
          )}
          <h1 className={styles.heroTitle}>{title}</h1>
          {subtitle && <p className={styles.heroSubtitle}>{subtitle}</p>}
          {(primaryAction || secondaryAction) && (
            <div className={styles.heroActions}>
              {renderAction(primaryAction, styles.heroPrimaryBtn, true)}
              {renderAction(secondaryAction, styles.heroSecondaryBtn, false)}
            </div>
          )}
          {pills.length > 0 && (
            <div className={styles.pillRow}>
              {pills.map((pill) => (
                <span key={pill} className={styles.pill}>
                  {pill}
                </span>
              ))}
            </div>
          )}
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </section>
  );
}

export function DocsSectionHeader({ title, description, rightContent = null }) {
  return (
    <div className={styles.sectionHeader}>
      <div>
        <h2 className={styles.sectionTitle}>{title}</h2>
        {description && <p className={styles.sectionDesc}>{description}</p>}
      </div>
      {rightContent}
    </div>
  );
}

export function DocsFilterPills({
  categories,
  activeCategory,
  onChange,
  ariaLabel = 'Filter items by category',
}) {
  return (
    <div className={styles.filterBar} role="tablist" aria-label={ariaLabel}>
      {categories.map((cat) => (
        <button
          key={cat.id}
          type="button"
          role="tab"
          aria-selected={activeCategory === cat.id}
          className={clsx(
            styles.filterPill,
            activeCategory === cat.id && styles.filterPillActive
          )}
          onClick={() => onChange(cat.id)}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

export function DocsCardGrid({ columns = 3, children }) {
  return (
    <div className={columns === 2 ? styles.cardGrid2 : styles.cardGrid3}>
      {children}
    </div>
  );
}

export function DocsFeatureCard({
  title,
  description,
  snippet = null,
  tag = null,
  icon = null,
  tone = 'primary',
  ctaLabel = 'Read guide',
  to = null,
  href = null,
  external = false,
}) {
  const content = (
    <>
      <div className={styles.featureTop}>
        <div className={styles.featureHead}>
          {icon && (
            <span
              className={clsx(
                styles.iconBox,
                TONE_CLASS_MAP[tone] || styles.tonePrimary
              )}
            >
              {icon}
            </span>
          )}
          <h3 className={styles.featureTitle}>{title}</h3>
        </div>
        {tag && <span className={styles.cardTag}>{tag}</span>}
      </div>
      {snippet && <code className={styles.featureSnippet}>{snippet}</code>}
      {description && <p className={styles.featureDesc}>{description}</p>}
      <span className={styles.featureLink}>
        {ctaLabel} <ArrowRightIcon />
      </span>
    </>
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        className={styles.featureCard}
      >
        {content}
      </a>
    );
  }

  return (
    <Link to={to} className={styles.featureCard}>
      {content}
    </Link>
  );
}

export function DocsResourceGrid({ children }) {
  return <div className={styles.resourceGrid}>{children}</div>;
}

export function DocsResourceCard({
  title,
  viewAllLabel = null,
  viewAllTo = null,
  items = [],
}) {
  return (
    <div className={styles.resourceCard}>
      <div className={styles.resourceHeading}>
        <span>{title}</span>
        {viewAllLabel && viewAllTo && (
          <Link to={viewAllTo} className={styles.resourceAllLink}>
            {viewAllLabel}
          </Link>
        )}
      </div>
      <ul className={styles.resourceList}>
        {items.map((item) => {
          const key = item.to || item.href || item.label;
          if (item.href) {
            return (
              <li key={key}>
                <a
                  href={item.href}
                  target={item.external ? '_blank' : undefined}
                  rel={item.external ? 'noopener noreferrer' : undefined}
                  className={styles.resourceItemLink}
                >
                  <span>{item.label}</span>
                  {item.meta && (
                    <span className={styles.resourceMeta}>{item.meta}</span>
                  )}
                </a>
              </li>
            );
          }
          return (
            <li key={key}>
              <Link to={item.to} className={styles.resourceItemLink}>
                <span>{item.label}</span>
                {item.meta && (
                  <span className={styles.resourceMeta}>{item.meta}</span>
                )}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function DocsCalloutBar({ children, actionLabel, to = null, href = null }) {
  return (
    <div className={styles.calloutBar}>
      <p className={styles.calloutText}>{children}</p>
      {href ? (
        <a href={href} className={styles.calloutBtn}>
          <span>{actionLabel}</span>
          <ArrowRightIcon />
        </a>
      ) : (
        <Link to={to} className={styles.calloutBtn}>
          <span>{actionLabel}</span>
          <ArrowRightIcon />
        </Link>
      )}
    </div>
  );
}
