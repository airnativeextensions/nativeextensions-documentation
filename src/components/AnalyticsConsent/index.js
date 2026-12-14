import React, { useEffect, useRef, useState } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import { useLocation } from "@docusaurus/router";
import styles from "./styles.module.css";

const CONSENT_STORAGE_KEY = "ga-consent";
const GTAG_SCRIPT_ID = "ane-ga4-gtag-script";

function readStoredConsent() {
  try {
    const value = window.localStorage.getItem(CONSENT_STORAGE_KEY);
    if (value === "granted" || value === "denied") {
      return value;
    }
    return "unset";
  } catch {
    return "unset";
  }
}

function writeStoredConsent(value) {
  try {
    window.localStorage.setItem(CONSENT_STORAGE_KEY, value);
  } catch {
    // Ignore storage failures in restricted browsing contexts.
  }
}

function ensureGtagInitialized(gaMeasurementId) {
  if (typeof window === "undefined") {
    return;
  }

  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  if (window.__aneGaInitializedId === gaMeasurementId) {
    return;
  }

  window.gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "denied",
    personalization_storage: "denied",
    functionality_storage: "denied",
    security_storage: "granted",
  });

  window.gtag("consent", "update", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
    personalization_storage: "denied",
    functionality_storage: "granted",
    security_storage: "granted",
  });

  window.gtag("js", new Date());
  window.gtag("config", gaMeasurementId, {
    anonymize_ip: true,
    send_page_view: false,
  });

  if (!document.getElementById(GTAG_SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = GTAG_SCRIPT_ID;
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(
      gaMeasurementId
    )}`;
    document.head.appendChild(script);
  }

  window.__aneGaInitializedId = gaMeasurementId;
}

export default function AnalyticsConsent() {
  const { siteConfig } = useDocusaurusContext();
  const location = useLocation();
  const customFields = siteConfig.customFields || {};
  const gaMeasurementId =
    typeof customFields.gaMeasurementId === "string"
      ? customFields.gaMeasurementId.trim()
      : "";
  const mainSiteUrl =
    typeof customFields.mainSiteUrl === "string" && customFields.mainSiteUrl
      ? customFields.mainSiteUrl
      : "https://airnativeextensions.com";

  // null during SSR / before hydration so initial client render matches SSR.
  const [consent, setConsent] = useState(null);
  const lastTrackedPathRef = useRef(null);

  useEffect(() => {
    if (!gaMeasurementId) {
      return;
    }
    setConsent(readStoredConsent());
  }, [gaMeasurementId]);

  useEffect(() => {
    if (!gaMeasurementId || consent !== "granted") {
      return;
    }

    ensureGtagInitialized(gaMeasurementId);

    const pagePath = `${location.pathname}${location.search}${location.hash}`;
    if (lastTrackedPathRef.current === pagePath) {
      return;
    }

    // Wait a frame so @docusaurus/Head updates document.title after SPA navigation.
    const frameId = window.requestAnimationFrame(() => {
      if (lastTrackedPathRef.current === pagePath) {
        return;
      }
      lastTrackedPathRef.current = pagePath;
      window.gtag("event", "page_view", {
        page_path: pagePath,
        page_location: window.location.href,
        page_title: document.title,
      });
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [gaMeasurementId, consent, location.pathname, location.search, location.hash]);

  if (!gaMeasurementId || consent !== "unset") {
    return null;
  }

  const handleAccept = () => {
    writeStoredConsent("granted");
    setConsent("granted");
  };

  const handleDecline = () => {
    writeStoredConsent("denied");
    setConsent("denied");
  };

  return (
    <div
      role="region"
      aria-label="Cookie consent"
      className={styles.banner}
    >
      <div className={styles.body}>
        <div className={styles.header}>
          <div className={styles.iconBadge} aria-hidden="true">
            <svg
              viewBox="0 0 24 24"
              width="20"
              height="20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M21.95 10.99c-1.79-.03-3.7-1.95-2.68-4.22-2.97 1-5.78-1.59-5.19-4.56C7.11.74 2 6.41 2 12c0 5.52 4.48 10 10 10 5.89 0 10.54-5.08 9.95-11.01zM8.5 15c-.83 0-1.5-.67-1.5-1.5S7.67 12 8.5 12s1.5.67 1.5 1.5S9.33 15 8.5 15zm2-5C9.67 10 9 9.33 9 8.5S9.67 7 10.5 7s1.5.67 1.5 1.5-.67 1.5-1.5 1.5zm4.5 6c-.55 0-1-.45-1-1s.45-1 1-1 1 .45 1 1-.45 1-1 1z" />
            </svg>
          </div>
          <div className={styles.copy}>
            <h2 className={styles.title}>Cookie preferences</h2>
            <p className={styles.description}>
              We use analytics cookies to understand site usage and improve your
              experience.{" "}
              <a href={`${mainSiteUrl}/privacy`} className={styles.link}>
                Privacy policy
              </a>
            </p>
          </div>
        </div>

        <div className={styles.actions}>
          <button
            type="button"
            className={styles.declineButton}
            onClick={handleDecline}
          >
            Decline
          </button>
          <button
            type="button"
            className={styles.acceptButton}
            onClick={handleAccept}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
