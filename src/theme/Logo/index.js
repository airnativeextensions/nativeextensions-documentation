import React from 'react';
import Link from '@docusaurus/Link';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { useThemeConfig } from '@docusaurus/theme-common';
import ThemedImage from '@theme/ThemedImage';

function LogoThemedImage({ logo, alt, imageClassName }) {
  const sources = {
    light: useBaseUrl(logo.src),
    dark: useBaseUrl(logo.srcDark || logo.src),
  };
  const themedImage = (
    <ThemedImage
      className={logo.className}
      sources={sources}
      height={logo.height}
      width={logo.width}
      alt={alt}
      style={logo.style}
    />
  );
  return imageClassName ? (
    <div className={imageClassName}>{themedImage}</div>
  ) : (
    themedImage
  );
}

export default function Logo(props) {
  const {
    siteConfig: { title },
  } = useDocusaurusContext();
  const {
    navbar: { title: navbarTitle, logo },
  } = useThemeConfig();
  const { imageClassName, titleClassName, ...propsRest } = props;
  const logoLink = useBaseUrl(logo?.href || '/');
  const fullLabel = navbarTitle || title;
  const shortTitle = navbarTitle === 'AIR Native Extensions' ? 'AIR Extensions' : navbarTitle;

  return (
    <Link
      to={logoLink}
      aria-label={fullLabel}
      {...propsRest}
      {...(logo?.target && { target: logo.target })}
    >
      {logo && (
        <LogoThemedImage
          logo={logo}
          alt=""
          imageClassName={imageClassName}
        />
      )}
      {navbarTitle != null && (
        <b className={titleClassName}>
          {shortTitle !== navbarTitle ? (
            <>
              <span className="ane-brand-title--short">{shortTitle}</span>
              <span className="ane-brand-title--full">{navbarTitle}</span>
            </>
          ) : (
            navbarTitle
          )}
        </b>
      )}
    </Link>
  );
}
