"use client";

import { useSyncExternalStore } from "react";
import { FallbackSite } from "@/app/fallback/FallbackSite";
import { Experience } from "./Experience";

/**
 * One portfolio, two renderings. The experience is the default; the static
 * archive is an invisible escape hatch for visitors on metered connections —
 * never a link a human has to think about.
 */
export function PortfolioRoot() {
  const isStaticView = useSyncExternalStore(
    subscribeToViewChanges,
    shouldServeStaticView,
    getServerView,
  );

  return isStaticView ? <FallbackSite /> : <Experience />;
}

function subscribeToViewChanges() {
  return () => {};
}

function getServerView() {
  return false;
}

function shouldServeStaticView() {
  if (new URLSearchParams(window.location.search).has("static")) {
    return true;
  }

  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return Boolean(connection?.saveData);
}
