import React from 'react';
import styles from './styles.module.css';

const EXTENSIONS_CATEGORY_LABEL = 'Extensions';

function normalize(value) {
  return String(value ?? '')
    .toLowerCase()
    .replace(/[-_\s]+/g, '');
}

export function hasExtensionsCategory(sidebar) {
  return Array.isArray(sidebar) && sidebar.some(
    (item) => item?.type === 'category' && item?.label === EXTENSIONS_CATEGORY_LABEL
  );
}

export function filterExtensionsSidebar(sidebar, query) {
  if (!hasExtensionsCategory(sidebar)) {
    return {
      items: sidebar,
      isFiltering: false,
      matchCount: 0,
      totalCount: 0,
    };
  }

  const trimmed = query.trim().toLowerCase();
  const normalizedQuery = normalize(trimmed);

  let totalCount = 0;
  let matchCount = 0;

  const items = sidebar.map((item) => {
    if (item?.type !== 'category' || item?.label !== EXTENSIONS_CATEGORY_LABEL) {
      return item;
    }

    const categoryItems = Array.isArray(item.items) ? item.items : [];
    totalCount = categoryItems.length;

    if (!trimmed) {
      matchCount = totalCount;
      return item;
    }

    const filteredChildren = categoryItems.filter((child) => {
      const rawHaystack = [child?.label, child?.docId, child?.href]
        .filter(Boolean)
        .join(' ')
        .toLowerCase();
      if (rawHaystack.includes(trimmed)) {
        return true;
      }
      return normalizedQuery.length > 0 && normalize(rawHaystack).includes(normalizedQuery);
    });

    matchCount = filteredChildren.length;

    return {
      ...item,
      collapsed: false,
      items: filteredChildren,
    };
  });

  return {
    items,
    isFiltering: trimmed.length > 0,
    matchCount,
    totalCount,
  };
}

function SearchIcon() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="8" />
      <path d="m21 21-4.3-4.3" />
    </svg>
  );
}

export function SidebarExtensionFilterInput({
  query,
  onChange,
  matchCount,
  totalCount,
  isFiltering,
}) {
  return (
    <div className={styles.filterWrap}>
      <div className={styles.inputRow}>
        <span className={styles.searchIcon}>
          <SearchIcon />
        </span>
        <input
          type="search"
          value={query}
          onChange={(e) => onChange(e.target.value)}
          placeholder="Filter extensions..."
          aria-label="Filter extensions in sidebar"
          className={styles.input}
        />
        {query && (
          <button
            type="button"
            className={styles.clearBtn}
            aria-label="Clear extension filter"
            onClick={() => onChange('')}
          >
            &times;
          </button>
        )}
      </div>
      {isFiltering && (
        <div className={styles.metaRow}>
          <span>
            {matchCount} of {totalCount} extensions
          </span>
        </div>
      )}
    </div>
  );
}

export function SidebarExtensionEmptyState({ query, onClear }) {
  return (
    <div className={styles.emptyState}>
      <div>No extensions matching &ldquo;{query.trim()}&rdquo;.</div>
      <button type="button" className={styles.emptyClearBtn} onClick={onClear}>
        Clear filter
      </button>
    </div>
  );
}
