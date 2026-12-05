import { Fragment, type ReactNode } from "react";

/**
 * Renders simple markdown-style bold (**text**) as <strong>.
 * Safe: builds React nodes, never injects HTML. Unmatched ** are left as-is.
 */
export const renderBold = (text: string | null | undefined): ReactNode => {
  if (!text) return text;
  const parts = text.split(/\*\*(.+?)\*\*/gs);
  if (parts.length === 1) return text;
  return parts.map((part, i) =>
    i % 2 === 1 ? (
      <strong key={i} style={{ fontWeight: 700 }}>
        {part}
      </strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
};

/** Strips ** markers, for plain-text contexts (meta tags, alt text, etc.). */
export const stripBold = (text: string | null | undefined): string =>
  (text || "").replace(/\*\*(.+?)\*\*/gs, "$1");
