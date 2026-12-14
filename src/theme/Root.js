import React from "react";
import AnalyticsConsent from "@site/src/components/AnalyticsConsent";

export default function Root({ children }) {
  return (
    <>
      {children}
      <AnalyticsConsent />
    </>
  );
}
