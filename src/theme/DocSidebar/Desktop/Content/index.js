import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import { ThemeClassNames } from '@docusaurus/theme-common';
import {
  useAnnouncementBar,
  useScrollPosition,
} from '@docusaurus/theme-common/internal';
import { translate } from '@docusaurus/Translate';
import DocSidebarItems from '@theme/DocSidebarItems';
import {
  filterExtensionsSidebar,
  hasExtensionsCategory,
  SidebarExtensionEmptyState,
  SidebarExtensionFilterInput,
} from '@site/src/components/SidebarExtensionFilter';
import styles from './styles.module.css';

function useShowAnnouncementBar() {
  const { isActive } = useAnnouncementBar();
  const [showAnnouncementBar, setShowAnnouncementBar] = useState(isActive);
  useScrollPosition(
    ({ scrollY }) => {
      if (isActive) {
        setShowAnnouncementBar(scrollY === 0);
      }
    },
    [isActive]
  );
  return isActive && showAnnouncementBar;
}

export default function DocSidebarDesktopContent({ path, sidebar, className }) {
  const showAnnouncementBar = useShowAnnouncementBar();
  const [filterQuery, setFilterQuery] = useState('');

  const showExtensionFilter = useMemo(() => hasExtensionsCategory(sidebar), [sidebar]);
  const { items, isFiltering, matchCount, totalCount } = useMemo(
    () => filterExtensionsSidebar(sidebar, filterQuery),
    [sidebar, filterQuery]
  );

  return (
    <nav
      aria-label={translate({
        id: 'theme.docs.sidebar.navAriaLabel',
        message: 'Docs sidebar',
        description: 'The ARIA label for the sidebar navigation',
      })}
      className={clsx(
        'menu thin-scrollbar',
        styles.menu,
        showAnnouncementBar && styles.menuWithAnnouncementBar,
        className
      )}
    >
      {showExtensionFilter && (
        <SidebarExtensionFilterInput
          query={filterQuery}
          onChange={setFilterQuery}
          matchCount={matchCount}
          totalCount={totalCount}
          isFiltering={isFiltering}
        />
      )}
      {showExtensionFilter && isFiltering && matchCount === 0 ? (
        <SidebarExtensionEmptyState query={filterQuery} onClear={() => setFilterQuery('')} />
      ) : (
        <ul className={clsx(ThemeClassNames.docs.docSidebarMenu, 'menu__list')}>
          <DocSidebarItems
            key={isFiltering ? 'filtering' : 'default'}
            items={items}
            activePath={path}
            level={1}
          />
        </ul>
      )}
    </nav>
  );
}
