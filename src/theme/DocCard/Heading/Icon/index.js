import React from 'react';
import clsx from 'clsx';
import useBaseUrl from '@docusaurus/useBaseUrl';
import { ThemeClassNames } from '@docusaurus/theme-common';
import OriginalIcon from '@theme-original/DocCard/Heading/Icon';
import styles from './styles.module.css';

function AirIcon() {
  return (
    <svg
      className={styles.iconSvg}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10.36 4.68 A3.5 3.5 0 1 1 17.08 6.48 A6.86 6.86 0 0 0 19.16 14.24 A3.5 3.5 0 1 1 14.24 19.16 A6.86 6.86 0 0 0 6.48 17.08 A3.5 3.5 0 1 1 4.68 10.36 A6.86 6.86 0 0 0 10.36 4.68 Z M15.74 12 A3.74 3.74 0 1 0 8.26 12 A3.74 3.74 0 1 0 15.74 12 Z"
      />
    </svg>
  );
}

function UnityIcon() {
  return (
    <svg
      className={styles.iconSvg}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        d="M10.4 17.8 L11.61 19.87 L19.77 22 L22 14.08 L20.72 12 L22 9.92 L19.77 2 L11.61 4.13 L10.4 6.2 H8 L2 12 L8 17.8 Z M20.32 12 L18.59 18 L15 12 L18.59 6 Z M10.6 6.54 L16.84 5 L13.25 11 H6 Z M10.6 17.46 L16.84 19 L13.25 13 H6 Z"
      />
    </svg>
  );
}

function ImageIcon({ src }) {
  const isExternal = /^https?:\/\//i.test(src);
  const resolvedSrc = useBaseUrl(isExternal ? '' : src);
  return (
    <img
      className={styles.iconImage}
      src={isExternal ? src : resolvedSrc}
      alt=""
      aria-hidden="true"
    />
  );
}

const NAMED_ICONS = {
  air: AirIcon,
  unity: UnityIcon,
};

function resolveCustomIcon(item) {
  const customIcon = item?.customProps?.icon;
  if (customIcon === false) {
    return null;
  }

  if (typeof customIcon === 'string' && customIcon.trim()) {
    const key = customIcon.trim().toLowerCase();
    const NamedIcon = NAMED_ICONS[key];
    if (NamedIcon) {
      return <NamedIcon />;
    }
    return <ImageIcon src={customIcon.trim()} />;
  }

  if (item?.type === 'link' && typeof item.docId === 'string') {
    if (/(^|\/)add-the-extension$/.test(item.docId)) {
      return <AirIcon />;
    }
    if (/(^|\/)add-the-plugin$/.test(item.docId)) {
      return <UnityIcon />;
    }
  }

  return null;
}

export default function DocCardHeadingIcon(props) {
  const customIcon = resolveCustomIcon(props.item);
  if (customIcon) {
    return (
      <span
        className={clsx(ThemeClassNames.docs.docCard.icon, styles.cardTitleIcon)}
        aria-hidden="true"
      >
        {customIcon}
      </span>
    );
  }

  return <OriginalIcon {...props} />;
}
