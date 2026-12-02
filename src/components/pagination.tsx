import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { getDictionary } from "@/i18n/dictionaries";
import { buttonGhostClass } from "./ui";

type PaginationProps = {
  page: number;
  totalPages: number;
  makeHref: (page: number) => string;
  /** Langue des libellés — l'admin (français uniquement) utilise le défaut. */
  locale?: Locale;
};

/**
 * La page 1 est la liste elle-même : son lien n'a pas de « page=1 », pour
 * pointer droit sur l'URL canonique au lieu d'en créer une variante.
 */
function pageHref(makeHref: (page: number) => string, page: number): string {
  const href = makeHref(page);
  if (page > 1) return href;
  const url = new URL(href, "http://x");
  url.searchParams.delete("page");
  return url.pathname + url.search;
}

export function Pagination({ page, totalPages, makeHref, locale = "fr" }: PaginationProps) {
  if (totalPages <= 1) return null;
  const t = getDictionary(locale).pagination;

  return (
    <nav className="flex items-center justify-center gap-4 pt-8" aria-label="Pagination">
      {page > 1 ? (
        <Link href={pageHref(makeHref, page - 1)} className={buttonGhostClass}>
          {t.previous}
        </Link>
      ) : (
        <span role="link" aria-disabled="true" className={`${buttonGhostClass} pointer-events-none opacity-40`}>
          {t.previous}
        </span>
      )}
      <span className="font-mono text-sm text-muted">
        {page} / {totalPages}
      </span>
      {page < totalPages ? (
        <Link href={makeHref(page + 1)} className={buttonGhostClass}>
          {t.next}
        </Link>
      ) : (
        <span role="link" aria-disabled="true" className={`${buttonGhostClass} pointer-events-none opacity-40`}>
          {t.next}
        </span>
      )}
    </nav>
  );
}
