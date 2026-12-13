import React, { useEffect, useMemo, useState } from 'react';
import Link from '@docusaurus/Link';
import { translate } from '@docusaurus/Translate';
import { PageMetadata } from '@docusaurus/theme-common';
import { useDateTimeFormat } from '@docusaurus/theme-common/internal';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import clsx from 'clsx';
import styles from './styles.module.css';

const INITIAL_TAG_LIMIT = 12;

function getPostYear(post) {
  return String(post.metadata.date).split('-')[0];
}

function groupPostsByYear(posts) {
  const byYear = new Map();
  for (const post of posts) {
    const year = getPostYear(post);
    const list = byYear.get(year) ?? [];
    list.push(post);
    byYear.set(year, list);
  }
  return Array.from(byYear.entries())
    .sort(([a], [b]) => b.localeCompare(a))
    .map(([year, yearPosts]) => ({ year, posts: yearPosts }));
}

function SearchIcon() {
  return (
    <svg
      width="17"
      height="17"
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

export default function BlogArchive({ archive }) {
  const [query, setQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('ALL');
  const [selectedTag, setSelectedTag] = useState('ALL');
  const [showAllTags, setShowAllTags] = useState(false);

  const dateTimeFormat = useDateTimeFormat({
    day: 'numeric',
    month: 'short',
    timeZone: 'UTC',
  });

  // Read optional initial filters from URL query string (e.g. /news/archive/?q=firebase)
  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }
    const params = new URLSearchParams(window.location.search);
    const initialQuery = params.get('q');
    const initialYear = params.get('year');
    const initialTag = params.get('tag');
    if (initialQuery) {
      setQuery(initialQuery);
    }
    if (initialYear) {
      setSelectedYear(initialYear);
    }
    if (initialTag) {
      setSelectedTag(initialTag);
    }
  }, []);

  const allPosts = useMemo(() => {
    return [...(archive?.blogPosts ?? [])]
      .filter((post) => !post?.metadata?.unlisted)
      .sort((a, b) => new Date(b.metadata.date).getTime() - new Date(a.metadata.date).getTime());
  }, [archive]);

  const yearStats = useMemo(() => {
    const counts = new Map();
    for (const post of allPosts) {
      const year = getPostYear(post);
      counts.set(year, (counts.get(year) ?? 0) + 1);
    }
    return Array.from(counts.entries())
      .sort(([a], [b]) => b.localeCompare(a))
      .map(([year, count]) => ({ year, count }));
  }, [allPosts]);

  const tagStats = useMemo(() => {
    const counts = new Map();
    for (const post of allPosts) {
      for (const tag of post.metadata.tags ?? []) {
        if (!tag?.label) {
          continue;
        }
        counts.set(tag.label, (counts.get(tag.label) ?? 0) + 1);
      }
    }
    return Array.from(counts.entries())
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .map(([label, count]) => ({ label, count }));
  }, [allPosts]);

  const trimmedQuery = query.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return allPosts.filter((post) => {
      const year = getPostYear(post);
      if (selectedYear !== 'ALL' && year !== selectedYear) {
        return false;
      }

      const postTags = (post.metadata.tags ?? []).map((t) => t.label);
      if (selectedTag !== 'ALL' && !postTags.includes(selectedTag)) {
        return false;
      }

      if (!trimmedQuery) {
        return true;
      }

      const haystack = [
        post.metadata.title ?? '',
        post.metadata.description ?? '',
        postTags.join(' '),
        year,
      ]
        .join(' ')
        .toLowerCase();

      return haystack.includes(trimmedQuery);
    });
  }, [allPosts, selectedYear, selectedTag, trimmedQuery]);

  const groupedYears = useMemo(() => groupPostsByYear(filteredPosts), [filteredPosts]);

  const hasActiveFilters = Boolean(trimmedQuery || selectedYear !== 'ALL' || selectedTag !== 'ALL');
  const visibleTags = showAllTags ? tagStats : tagStats.slice(0, INITIAL_TAG_LIMIT);

  const resetFilters = () => {
    setQuery('');
    setSelectedYear('ALL');
    setSelectedTag('ALL');
  };

  const title = translate({
    id: 'theme.blog.archive.title',
    message: 'News Archive',
    description: 'The page & hero title of the blog archive page',
  });
  const description = translate({
    id: 'theme.blog.archive.description',
    message: 'Browse and filter all AIR Native Extensions news, releases, and announcements.',
    description: 'The page & hero description of the blog archive page',
  });

  return (
    <>
      <PageMetadata title={title} description={description} />
      <Layout>
        <header className={styles.heroBanner}>
          <div className="container">
            <div className={styles.heroInner}>
              <div>
                <div className={styles.heroEyebrowRow}>
                  <span className={styles.heroEyebrow}>News &amp; Releases</span>
                  <span className={styles.heroCountBadge}>{allPosts.length} articles</span>
                </div>
                <Heading as="h1" className={styles.heroTitle}>
                  {title}
                </Heading>
                <p className={styles.heroSubtitle}>{description}</p>
              </div>
              <Link className={styles.heroBackLink} to="/news/">
                &larr; Latest News
              </Link>
            </div>
          </div>
        </header>

        <main className={styles.mainSection}>
          <div className="container">
            {/* Search & Filter Controls */}
            <section className={styles.filterCard} aria-label="Filter news articles">
              <div className={styles.searchRow}>
                <div className={styles.searchInputWrap}>
                  <span className={styles.searchIcon}>
                    <SearchIcon />
                  </span>
                  <input
                    type="search"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder="Filter articles by title, summary, tag, or year..."
                    aria-label="Filter news articles"
                    className={styles.searchInput}
                  />
                  {query && (
                    <button
                      type="button"
                      className={styles.clearInputBtn}
                      aria-label="Clear search query"
                      onClick={() => setQuery('')}
                    >
                      &times;
                    </button>
                  )}
                </div>

                <div className={styles.resultMeta}>
                  <span>
                    {hasActiveFilters
                      ? `Showing ${filteredPosts.length} of ${allPosts.length} articles`
                      : `${allPosts.length} articles`}
                  </span>
                  {hasActiveFilters && (
                    <button type="button" className={styles.resetBtn} onClick={resetFilters}>
                      Clear filters
                    </button>
                  )}
                </div>
              </div>

              {yearStats.length > 1 && (
                <div className={styles.filterGroup} role="group" aria-label="Filter by year">
                  <span className={styles.filterLabel}>Year</span>
                  <button
                    type="button"
                    className={clsx(styles.pill, selectedYear === 'ALL' && styles.pillActive)}
                    onClick={() => setSelectedYear('ALL')}
                  >
                    All
                  </button>
                  {yearStats.map(({ year, count }) => (
                    <button
                      key={year}
                      type="button"
                      className={clsx(styles.pill, selectedYear === year && styles.pillActive)}
                      onClick={() => setSelectedYear(selectedYear === year ? 'ALL' : year)}
                    >
                      <span>{year}</span>
                      <span className={styles.pillCount}>{count}</span>
                    </button>
                  ))}
                </div>
              )}

              {tagStats.length > 0 && (
                <div className={styles.filterGroup} role="group" aria-label="Filter by tag">
                  <span className={styles.filterLabel}>Tag</span>
                  <button
                    type="button"
                    className={clsx(styles.pill, selectedTag === 'ALL' && styles.pillActive)}
                    onClick={() => setSelectedTag('ALL')}
                  >
                    All
                  </button>
                  {visibleTags.map(({ label, count }) => (
                    <button
                      key={label}
                      type="button"
                      className={clsx(styles.pill, selectedTag === label && styles.pillActive)}
                      onClick={() => setSelectedTag(selectedTag === label ? 'ALL' : label)}
                    >
                      <span>{label}</span>
                      <span className={styles.pillCount}>{count}</span>
                    </button>
                  ))}
                  {tagStats.length > INITIAL_TAG_LIMIT && (
                    <button
                      type="button"
                      className={styles.toggleTagsBtn}
                      onClick={() => setShowAllTags((prev) => !prev)}
                    >
                      {showAllTags ? 'Show fewer tags' : `+${tagStats.length - INITIAL_TAG_LIMIT} more`}
                    </button>
                  )}
                </div>
              )}
            </section>

            {/* Results */}
            {groupedYears.length > 0 ? (
              groupedYears.map(({ year, posts }) => (
                <section key={year} className={styles.yearSection}>
                  <div className={styles.yearHeader}>
                    <Heading as="h2" id={year} className={styles.yearHeading}>
                      {year}
                    </Heading>
                    <span className={styles.yearCount}>
                      {posts.length} {posts.length === 1 ? 'article' : 'articles'}
                    </span>
                  </div>
                  <ul className={styles.postList}>
                    {posts.map((post) => {
                      const tags = post.metadata.tags ?? [];
                      return (
                        <li key={post.metadata.permalink} className={styles.postCard}>
                          <time dateTime={post.metadata.date} className={styles.postDate}>
                            {dateTimeFormat.format(new Date(post.metadata.date))}
                          </time>
                          <div className={styles.postBody}>
                            <Link to={post.metadata.permalink} className={styles.postTitle}>
                              {post.metadata.title}
                            </Link>
                            {post.metadata.description &&
                              post.metadata.description !== post.metadata.title && (
                                <p className={styles.postDescription}>{post.metadata.description}</p>
                              )}
                            {tags.length > 0 && (
                              <div className={styles.postTags}>
                                {tags.map((tag) => (
                                  <button
                                    key={tag.label}
                                    type="button"
                                    className={clsx(
                                      styles.postTag,
                                      selectedTag === tag.label && styles.postTagActive
                                    )}
                                    onClick={() =>
                                      setSelectedTag(selectedTag === tag.label ? 'ALL' : tag.label)
                                    }
                                  >
                                    #{tag.label}
                                  </button>
                                ))}
                              </div>
                            )}
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </section>
              ))
            ) : (
              <div className={styles.emptyState}>
                <Heading as="h2" className={styles.emptyTitle}>
                  No matching news articles
                </Heading>
                <p className={styles.emptyText}>
                  Try broadening your search terms or clearing the active year/tag filters.
                </p>
                <button type="button" className="button button--primary" onClick={resetFilters}>
                  Reset all filters
                </button>
              </div>
            )}
          </div>
        </main>
      </Layout>
    </>
  );
}
