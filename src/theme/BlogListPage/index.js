import React, { useState } from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import { useHistory } from '@docusaurus/router';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import {
  PageMetadata,
  HtmlClassNameProvider,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import BlogLayout from '@theme/BlogLayout';
import BlogListPaginator from '@theme/BlogListPaginator';
import SearchMetadata from '@theme/SearchMetadata';
import BlogPostItems from '@theme/BlogPostItems';
import BlogListPageStructuredData from '@theme/BlogListPage/StructuredData';
import styles from './styles.module.css';

function SearchIcon() {
  return (
    <svg
      width="15"
      height="15"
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

function NewsArchiveQuickBar() {
  const [query, setQuery] = useState('');
  const history = useHistory();

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    const target = trimmed
      ? `/news/archive/?q=${encodeURIComponent(trimmed)}`
      : '/news/archive/';
    history.push(target);
  };

  return (
    <div className={styles.archiveBar}>
      <form className={styles.searchForm} onSubmit={handleSubmit} role="search" aria-label="Search news archive">
        <div className={styles.inputWrap}>
          <span className={styles.searchIcon}>
            <SearchIcon />
          </span>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search older news articles..."
            aria-label="Search older news articles"
            className={styles.searchInput}
          />
        </div>
        <button type="submit" className="button button--primary button--sm">
          Search
        </button>
      </form>
      <div className={styles.actions}>
        <Link to="/news/archive/" className={styles.archiveLink}>
          Browse Archive &rarr;
        </Link>
        <Link to="/news/tags/" className={styles.tagsLink}>
          Tags
        </Link>
      </div>
    </div>
  );
}

function BlogListPageMetadata(props) {
  const { metadata } = props;
  const {
    siteConfig: { title: siteTitle },
  } = useDocusaurusContext();
  const { blogDescription, blogTitle, permalink, page } = metadata;
  const isBlogOnlyMode = permalink === '/';
  const baseTitle = isBlogOnlyMode ? siteTitle : blogTitle;
  const title = page && page > 1 ? `${baseTitle} – Page ${page}` : baseTitle;
  return (
    <>
      <PageMetadata title={title} description={blogDescription} />
      <SearchMetadata tag="blog_posts_list" />
    </>
  );
}

function BlogListPageContent(props) {
  const { metadata, items, sidebar } = props;
  return (
    <BlogLayout sidebar={sidebar}>
      <header className={styles.pageHeader}>
        <h1 className={styles.pageTitle}>
          {metadata.blogTitle || 'News'}
          {metadata.page > 1 ? ` – Page ${metadata.page}` : ''}
        </h1>
        {metadata.blogDescription && (
          <p className={styles.pageSubtitle}>{metadata.blogDescription}</p>
        )}
      </header>
      <NewsArchiveQuickBar />
      <BlogPostItems items={items} />
      <BlogListPaginator metadata={metadata} />
    </BlogLayout>
  );
}

export default function BlogListPage(props) {
  return (
    <HtmlClassNameProvider
      className={clsx(
        ThemeClassNames.wrapper.blogPages,
        ThemeClassNames.page.blogListPage,
      )}
    >
      <BlogListPageMetadata {...props} />
      <BlogListPageStructuredData {...props} />
      <BlogListPageContent {...props} />
    </HtmlClassNameProvider>
  );
}
