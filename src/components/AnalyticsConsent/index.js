import React, { useEffect, useState } from "react";
import useDocusaurusContext from "@docusaurus/useDocusaurusContext";
import styles from "./styles.module.css";

const CONSENT_STORAGE_KEY = "ga-consent";
const GTAG_SCRIPT_ID = "ane-ga4-gtag-script";
export const OPEN_COOKIE_PREFERENCES_EVENT = "ane:open-cookie-preferences";

const DENIED_CONSENT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "denied",
  personalization_storage: "denied",
  functionality_storage: "denied",
  security_storage: "granted",
};

const GRANTED_CONSENT = {
  ad_storage: "denied",
  ad_user_data: "denied",
  ad_personalization: "denied",
  analytics_storage: "granted",
  personalization_storage: "denied",
  functionality_storage: "granted",
  security_storage: "granted",
};

export function openCookiePreferences() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(OPEN_COOKIE_PREFERENCES_EVENT));
  }
}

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

function enableGtag(gaMeasurementId) {
  if (typeof window === "undefined") {
    return;
  }

  window[`ga-disable-${gaMeasurementId}`] = false;
  window.dataLayer = window.dataLayer || [];
  if (typeof window.gtag !== "function") {
    window.gtag = function gtag() {
      window.dataLayer.push(arguments);
    };
  }

  const alreadyInitialized = window.__aneGaInitializedId === gaMeasurementId;
  if (!alreadyInitialized) {
    window.gtag("consent", "default", DENIED_CONSENT);
    window.gtag("consent", "update", GRANTED_CONSENT);
    window.gtag("js", new Date());
    // Rely on GA4 default config + Enhanced Measurement for initial and SPA
    // browser-history page views so navigation events are not duplicated.
    window.gtag("config", gaMeasurementId, {
      anonymize_ip: true,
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
  } else {
    window.gtag("consent", "update", GRANTED_CONSENT);
    window.gtag("config", gaMeasurementId, {
      anonymize_ip: true,
    });
  }
}

function disableGtag(gaMeasurementId) {
  if (typeof window === "undefined") {
    return;
  }

  if (typeof window.gtag === "function") {
    window.gtag("consent", "update", DENIED_CONSENT);
  }
  window[`ga-disable-${gaMeasurementId}`] = true;
}

export default function AnalyticsConsent() {
  const { siteConfig } = useDocusaurusContext();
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
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    if (!gaMeasurementId) {
      return;
    }

    const initialConsent = readStoredConsent();
    setConsent(initialConsent);
    setIsOpen(initialConsent === "unset");

    const handleStorage = (event) => {
      if (event.key !== null && event.key !== CONSENT_STORAGE_KEY) {
        return;
      }
      const nextConsent = readStoredConsent();
      setConsent(nextConsent);
      setIsOpen(nextConsent === "unset");
    };

    const handleOpenPreferences = () => {
      setIsOpen(true);
    };

    window.addEventListener("storage", handleStorage);
    window.addEventListener(
      OPEN_COOKIE_PREFERENCES_EVENT,
      handleOpenPreferences
    );

    return () => {
      window.removeEventListener("storage", handleStorage);
      window.removeEventListener(
        OPEN_COOKIE_PREFERENCES_EVENT,
        handleOpenPreferences
      );
    };
  }, [gaMeasurementId]);

  useEffect(() => {
    if (!gaMeasurementId || consent === null) {
      return;
    }

    if (consent === "granted") {
      enableGtag(gaMeasurementId);
    } else if (
      consent === "denied" ||
      window.__aneGaInitializedId === gaMeasurementId
    ) {
      disableGtag(gaMeasurementId);
    }
  }, [gaMeasurementId, consent]);

  const canDismiss = consent === "granted" || consent === "denied";

  useEffect(() => {
    if (!isOpen || !canDismiss) {
      return;
    }

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, canDismiss]);

  if (!gaMeasurementId || !isOpen) {
    return null;
  }

  const handleAccept = () => {
    writeStoredConsent("granted");
    setConsent("granted");
    setIsOpen(false);
  };

  const handleDecline = () => {
    writeStoredConsent("denied");
    setConsent("denied");
    setIsOpen(false);
  };

  return (
    <div role="region" aria-label="Cookie consent" className={styles.banner}>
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
            <div className={styles.titleRow}>
              <h2 className={styles.title}>Cookie preferences</h2>
              {canDismiss && (
                <button
                  type="button"
                  className={styles.closeButton}
                  onClick={() => setIsOpen(false)}
                  aria-label="Close cookie preferences"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="16"
                    height="16"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M18 6L6 18M6 6l12 12" />
                  </svg>
                </button>
              )}
            </div>
            <p className={styles.description}>
              We use analytics cookies to understand site usage and improve your
              experience.{" "}
              <a href={`${mainSiteUrl}/privacy`} className={styles.link}>
                Privacy policy
              </a>
            </p>
            {canDismiss && (
              <p className={styles.status}>
                Current setting:{" "}
                <strong>
                  {consent === "granted" ? "Accepted" : "Declined"}
                </strong>
              </p>
            )}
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
