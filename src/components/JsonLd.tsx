interface JsonLdProps {
  data: Record<string, unknown> | Array<Record<string, unknown> | null> | null;
}

/**
 * Renders structured data (Schema.org JSON-LD) safely for search engines.
 * Filters out null entries and escapes `<` to prevent script breakouts.
 */
export function JsonLd({ data }: JsonLdProps) {
  if (!data) return null;
  const items = (Array.isArray(data) ? data : [data]).filter(
    (entry): entry is Record<string, unknown> => Boolean(entry)
  );
  if (items.length === 0) return null;

  return (
    <>
      {items.map((item, idx) => (
        <script
          key={idx}
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(item).replace(/</g, "\\u003c"),
          }}
        />
      ))}
    </>
  );
}
