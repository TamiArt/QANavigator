import { Fragment } from "react";

const MARK_CLASS = "rounded bg-amber-300 px-0.5 text-slate-950 dark:bg-amber-400";

export function normalizeSearchQuery(value: string): string {
  return value.trim().replace(/\s+/g, " ");
}

export function HighlightedText({ text, query }: { text: string; query: string }) {
  const normalized = normalizeSearchQuery(query);
  if (!normalized) return <>{text}</>;

  const lowerText = text.toLocaleLowerCase("ru");
  const lowerQuery = normalized.toLocaleLowerCase("ru");
  const chunks: { value: string; marked: boolean }[] = [];
  let cursor = 0;
  let match = lowerText.indexOf(lowerQuery);

  while (match !== -1) {
    if (match > cursor) chunks.push({ value: text.slice(cursor, match), marked: false });
    chunks.push({ value: text.slice(match, match + normalized.length), marked: true });
    cursor = match + normalized.length;
    match = lowerText.indexOf(lowerQuery, cursor);
  }
  if (cursor < text.length) chunks.push({ value: text.slice(cursor), marked: false });

  return <>{chunks.map((chunk, index) => (
    <Fragment key={`${index}-${chunk.value}`}>
      {chunk.marked ? <mark className={MARK_CLASS}>{chunk.value}</mark> : chunk.value}
    </Fragment>
  ))}</>;
}

export function SearchMatches({
  content,
  query,
  onSelect,
}: {
  content: string;
  query: string;
  onSelect?: (matchIndex: number) => void;
}) {
  const normalized = normalizeSearchQuery(query);
  if (!normalized) return null;

  const escapeRegex = (value: string) => {
    const special = "\\^$.*+?()[]{}|";
    return Array.from(value)
      .map((character) => special.includes(character) ? "\\" + character : character)
      .join("");
  };
  const matcher = new RegExp(normalized.split(/\s+/).map(escapeRegex).join("\\s+"), "giu");
  const matches = Array.from(content.matchAll(matcher));
  if (!matches.length) return null;

  const snippets = matches.slice(0, 3).map((match, matchIndex) => {
    const position = match.index ?? 0;
    const start = Math.max(0, position - 85);
    const end = Math.min(content.length, position + match[0].length + 125);
    const snippet = content
      .slice(start, end)
      .replace(new RegExp(String.fromCharCode(96) + "{3}[a-zA-Z]*", "g"), " ")
      .replace(new RegExp(String.fromCharCode(96), "g"), "")
      .replace(/[#*|>]/g, " ")
      .replace(/\s+/g, " ")
      .trim();
    return { matchIndex, snippet: (start ? "…" : "") + snippet + (end < content.length ? "…" : "") };
  });

  return (
    <div className="mt-2 space-y-1.5" aria-label="Совпадения в тексте темы">
      {snippets.map(({ snippet, matchIndex }) => (
        <button
          key={matchIndex}
          type="button"
          onClick={(event) => {
            event.stopPropagation();
            onSelect?.(matchIndex);
          }}
          className="block w-full rounded-lg border border-amber-300/50 bg-amber-50/60 px-3 py-2 text-left text-xs leading-relaxed text-slate-700 transition-colors hover:border-amber-400 hover:bg-amber-100 dark:bg-amber-950/20 dark:text-slate-200 dark:hover:bg-amber-950/40"
        >
          <HighlightedText text={snippet} query={normalized} />
        </button>
      ))}
    </div>
  );
}
