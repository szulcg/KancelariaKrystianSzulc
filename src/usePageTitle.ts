import { useEffect } from "react";
import { FIRM_NAME } from "./content";

/**
 * Sets `document.title` for the active route and restores the firm name
 * when the page unmounts.
 */
export function usePageTitle(pageTitle: string): void {
  useEffect(() => {
    const nextTitle = pageTitle === "" ? FIRM_NAME : `${pageTitle} · ${FIRM_NAME}`;
    document.title = nextTitle;
    return () => {
      document.title = FIRM_NAME;
    };
  }, [pageTitle]);
}
