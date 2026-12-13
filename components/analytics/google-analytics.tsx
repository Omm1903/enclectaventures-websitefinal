"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

type AnalyticsWindow = Window & {
  dataLayer?: unknown[];
  gtag?: (...args: unknown[]) => void;
};

export default function GoogleAnalytics({ measurementId, siteUrl }: { measurementId: string; siteUrl: string }) {
  const pathname = usePathname();
  const previousPath = useRef<string | null>(null);
  const configured = useRef(false);
  const [active, setActive] = useState(false);
  const [loadTag, setLoadTag] = useState(false);

  useEffect(() => {
    const privacy = navigator as Navigator & { globalPrivacyControl?: boolean };
    if (window.location.origin !== siteUrl || privacy.globalPrivacyControl || privacy.doNotTrack === "1") return;

    const win = window as AnalyticsWindow;
    // Reuse an existing tag and data layer if a consent tool installed one.
    setLoadTag(!win.gtag && !document.querySelector('script[src^="https://www.googletagmanager.com/gtag/js"]'));
    setActive(true);
  }, [siteUrl]);

  useEffect(() => {
    if (!active || !pathname) return;
    const win = window as AnalyticsWindow;

    if (!configured.current) {
      if (!win.gtag) {
        win.dataLayer = win.dataLayer || [];
        win.gtag = function gtag() {
          // eslint-disable-next-line prefer-rest-params -- gtag requires the Arguments object in dataLayer.
          win.dataLayer!.push(arguments);
        };
        win.gtag("js", new Date());
      }
      win.gtag("config", measurementId, { send_page_view: false });
      configured.current = true;
    }

    if (previousPath.current === pathname) return;
    const referrer = previousPath.current ? `${siteUrl}${previousPath.current}` : "";
    previousPath.current = pathname;
    // Pathname excludes enquiry query parameters and fragments; no form data is sent.
    win.gtag?.("event", "page_view", {
      send_to: measurementId,
      page_location: `${siteUrl}${pathname}`,
      page_referrer: referrer,
      page_title: document.title,
    });
  }, [active, measurementId, pathname, siteUrl]);

  return loadTag ? <Script src={`https://www.googletagmanager.com/gtag/js?id=${measurementId}`} strategy="afterInteractive" /> : null;
}
