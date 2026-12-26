export interface BibEntry {
  type: string;
  key: string;
  fields: Record<string, string>;
}

const ACCENTS: Record<string, string> = {
  '"': '\u0308', "'": '\u0301', '`': '\u0300', '^': '\u0302', '~': '\u0303', c: '\u0327', v: '\u030C', '=': '\u0304',
};

/** Turn a raw BibTeX value into plain text: accents, escapes, grouping braces. */
function clean(raw: string): string {
  return raw
    .replace(/\{?\\(["'`^~=]|[cv](?=[\s{]))\s*\{?(\\?[A-Za-z])\}?\}?/g, (_, mark, letter) =>
      (letter.replace('\\', '') + ACCENTS[mark]).normalize('NFC'))
    .replace(/\\([&%$#_])/g, '$1')
    .replace(/[{}]/g, '')
    .replace(/---/g, '—')
    .replace(/--/g, '–')
    .replace(/\s+/g, ' ')
    .trim();
}

/** A small BibTeX reader. Throws, and so stops the build, on a malformed entry. */
export function parseBibtex(source: string): BibEntry[] {
  const text = source.replace(/^\s*%.*$/gm, '');
  const entries: BibEntry[] = [];
  const start = /@(\w+)\s*\{\s*([^,\s]+)\s*,/g;
  let match: RegExpExecArray | null;

  while ((match = start.exec(text))) {
    const [, type, key] = match;
    const fail = (why: string): never => {
      throw new Error(`papers.bib: ${why} in entry "${key}"`);
    };
    const fields: Record<string, string> = {};
    let i = start.lastIndex;

    for (;;) {
      while (/[\s,]/.test(text[i] ?? '')) i++;
      if (i >= text.length) fail('missing closing brace');
      if (text[i] === '}') break;

      const name = /^([\w-]+)\s*=\s*/.exec(text.slice(i, i + 80));
      if (!name) return fail(`expected "field = value" near "${text.slice(i, i + 30).trim()}"`);
      i += name[0].length;

      const from = i;
      if (text[i] === '{' || text[i] === '"') {
        const quoted = text[i] === '"';
        let depth = quoted ? 0 : 1;
        for (i++; i < text.length; i++) {
          if (text[i] === '\\') { i++; continue; }
          if (text[i] === '{') depth++;
          else if (text[i] === '}') depth--;
          if (depth === 0 && (quoted ? text[i] === '"' : true)) break;
        }
        if (i >= text.length) fail(`unclosed value for "${name[1]}"`);
        fields[name[1].toLowerCase()] = clean(text.slice(from + 1, i));
        i++;
      } else {
        while (i < text.length && !/[,}\n]/.test(text[i])) i++;
        fields[name[1].toLowerCase()] = clean(text.slice(from, i));
      }
    }
    entries.push({ type: type.toLowerCase(), key, fields });
    start.lastIndex = i + 1;
  }
  return entries;
}
