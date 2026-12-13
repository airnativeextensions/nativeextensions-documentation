import React, { useMemo, useState } from 'react';
import clsx from 'clsx';
import {
  NavbarSecondaryMenuFiller,
  ThemeClassNames,
} from '@docusaurus/theme-common';
import { useNavbarMobileSidebar } from '@docusaurus/theme-common/internal';
import DocSidebarItems from '@theme/DocSidebarItems';
import {
  filterExtensionsSidebar,
  hasExtensionsCategory,
  SidebarExtensionEmptyState,
  SidebarExtensionFilterInput,
} from '@site/src/components/SidebarExtensionFilter';

// eslint-disable-next-line react/function-component-definition
const DocSidebarMobileSecondaryMenu = ({ sidebar, path }) => {
  const mobileSidebar = useNavbarMobileSidebar();
  const [filterQuery, setFilterQuery] = useState('');

  const showExtensionFilter = useMemo(() => hasExtensionsCategory(sidebar), [sidebar]);
  const { items, isFiltering, matchCount, totalCount } = useMemo(
    () => filterExtensionsSidebar(sidebar, filterQuery),
    [sidebar, filterQuery]
  );

  return (
    <>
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
            onItemClick={(item) => {
              // Mobile sidebar should only be closed if the category has a link
              if (item.type === 'category' && item.href) {
                mobileSidebar.toggle();
              }
              if (item.type === 'link') {
                mobileSidebar.toggle();
              }
            }}
            level={1}
          />
        </ul>
      )}
    </>
  );
};

function DocSidebarMobile(props) {
  return (
    <NavbarSecondaryMenuFiller
      component={DocSidebarMobileSecondaryMenu}
      props={props}
    />
  );
}

export default React.memo(DocSidebarMobile);
