import React from 'react';
import { PageMetadata } from '@docusaurus/theme-common';
import {
  useDoc,
  useDocsVersion,
  useSidebarBreadcrumbs,
} from '@docusaurus/plugin-content-docs/client';

const GENERIC_CATEGORIES = new Set([
  'get started',
  'getting started',
  'usage',
  'help',
  'setup',
  'guides',
  'guide',
  'overview',
  'platform',
  'platforms',
  'service',
  'services',
  'extensions',
  'advanced',
  'reference',
  'api',
  'migrating',
  'migration',
  'other',
  'troubleshooting',
  'unity',
]);

function includesIgnoreCase(haystack, needle) {
  if (!haystack || !needle) return false;
  return haystack.toLowerCase().includes(needle.toLowerCase());
}

function normalizeTitle(rawTitle) {
  if (!rawTitle) return rawTitle;
  const trimmed = rawTitle.trim();
  if (trimmed.toLowerCase() === 'changelog') {
    return 'Changelog';
  }
  return trimmed;
}

function getSectionTitle(sectionSlug, docsMap) {
  if (!sectionSlug) return undefined;
  const indexDoc = docsMap?.[`${sectionSlug}/index`] ?? docsMap?.[sectionSlug];
  if (indexDoc?.title) {
    return indexDoc.title.trim();
  }
  if (sectionSlug === 'faqs') return 'FAQs';
  if (sectionSlug === 'tutorials') return 'Tutorials';
  // Fallback for dependency/library directories that have no index doc (e.g. core, bolts)
  return sectionSlug
    .split(/[-_]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

function getNestedContextLabel(breadcrumbs, currentTitle, sectionTitle) {
  if (!Array.isArray(breadcrumbs) || breadcrumbs.length < 2) {
    return undefined;
  }
  // Walk backwards from the immediate parent category (skipping the last item, which is the current doc)
  for (let i = breadcrumbs.length - 2; i >= 0; i -= 1) {
    const label = breadcrumbs[i]?.label?.trim();
    if (!label) continue;
    const lower = label.toLowerCase();
    if (GENERIC_CATEGORIES.has(lower)) continue;
    if (includesIgnoreCase(currentTitle, label)) continue;
    if (sectionTitle && lower === sectionTitle.toLowerCase()) continue;
    return label;
  }
  return undefined;
}

function buildFallbackDescription(displayTitle, sectionSlug, sectionTitle, nestedLabel, docId) {
  const isChangelog =
    docId.endsWith('/changelog') || displayTitle.toLowerCase() === 'changelog';

  if (sectionTitle && sectionSlug !== 'faqs' && sectionSlug !== 'tutorials') {
    if (isChangelog) {
      return `Release changelog and version history for the ${sectionTitle} native extension by distriqt.`;
    }
    const scope = nestedLabel ? `${nestedLabel} (${sectionTitle})` : sectionTitle;
    if (displayTitle.toLowerCase() === sectionTitle.toLowerCase()) {
      return `Documentation and integration guides for the ${sectionTitle} native extension by distriqt for Adobe AIR, Unity, and Haxe.`;
    }
    return `${displayTitle} guide for the ${scope} native extension by distriqt for Adobe AIR, Unity, and Haxe.`;
  }

  if (sectionTitle) {
    return `${displayTitle} – ${sectionTitle} for distriqt's AIR Native Extensions.`;
  }

  return `${displayTitle} – Documentation for distriqt's AIR Native Extensions for Adobe AIR, Unity, and Haxe.`;
}

export default function DocItemMetadata() {
  const { metadata, frontMatter, assets } = useDoc();
  const version = useDocsVersion();
  const breadcrumbs = useSidebarBreadcrumbs();

  const parts = (metadata.id || '').split('/');
  const sectionSlug = parts.length > 1 ? parts[0] : undefined;
  const isSectionRoot = !sectionSlug || metadata.id === `${sectionSlug}/index`;

  const displayTitle = normalizeTitle(metadata.title);
  const sectionTitle = getSectionTitle(sectionSlug, version?.docs);
  const nestedLabel = !isSectionRoot
    ? getNestedContextLabel(breadcrumbs, displayTitle, sectionTitle)
    : undefined;

  let seoTitle = displayTitle;
  if (!isSectionRoot && sectionTitle && !includesIgnoreCase(seoTitle, sectionTitle)) {
    seoTitle = nestedLabel
      ? `${seoTitle} – ${nestedLabel} – ${sectionTitle}`
      : `${seoTitle} – ${sectionTitle}`;
  } else if (!isSectionRoot && nestedLabel && !includesIgnoreCase(seoTitle, nestedLabel)) {
    seoTitle = `${seoTitle} – ${nestedLabel}`;
  }

  // Only replace missing or tiny auto-extracted stub descriptions when the author
  // did not provide an explicit frontmatter `description`.
  const rawDescription = metadata.description?.trim() || '';
  const hasExplicitDescription =
    typeof frontMatter.description === 'string' && frontMatter.description.trim().length > 0;
  const seoDescription =
    hasExplicitDescription || rawDescription.length >= 40
      ? rawDescription
      : buildFallbackDescription(
          displayTitle,
          sectionSlug,
          sectionTitle,
          nestedLabel,
          metadata.id || '',
        );

  return (
    <PageMetadata
      title={seoTitle}
      description={seoDescription}
      keywords={frontMatter.keywords}
      image={assets.image ?? frontMatter.image}
    />
  );
}
