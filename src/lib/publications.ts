import source from '../data/papers.bib?raw';
import { parseBibtex, type BibEntry } from './bibtex';
import { figures, type Figure } from '../data/figures';
import { themes, type ThemeId } from '../data/themes';

export type Kind = 'article' | 'chapter' | 'preprint';

export interface Publication {
  id: string;
  key: string;
  title: string;
  authors: { name: string; me: boolean }[];
  venue: string;
  year: number;
  month: number;
  kind: Kind;
  theme: ThemeId;
  selected: boolean;
  /** First author is a mentee under supervision */
  mentee: boolean;
  abstract?: string;
  doi?: string;
  url?: string;
  pdf?: string;
  code?: string;
  bibtex: string;
  figure?: Figure;
}

const pdfs = Object.keys(import.meta.glob('/public/assets/pdf/*.pdf'));

function required(entry: BibEntry, field: string): string {
  const value = entry.fields[field];
  if (!value) throw new Error(`papers.bib: entry "${entry.key}" needs a "${field}" field`);
  return value;
}

function kindOf({ type, fields }: BibEntry): Kind {
  if (type === 'incollection' || type === 'inbook') return 'chapter';
  if (/preprint/i.test(fields.journal ?? '')) return 'preprint';
  return 'article';
}

function toPublication(entry: BibEntry): Publication {
  const f = entry.fields;
  const theme = required(entry, 'theme');
  if (!themes.some((t) => t.id === theme)) throw new Error(`papers.bib: entry "${entry.key}" has unknown theme "${theme}"`);
  if (f.pdf && !pdfs.includes(`/public/assets/pdf/${f.pdf}`)) throw new Error(`papers.bib: "${f.pdf}" is not in public/assets/pdf`);

  const doi = f.doi?.replace(/^https?:\/\/(dx\.)?doi\.org\//, '');
  const kind = kindOf(entry);
  const keep = ['author', 'title', 'journal', 'booktitle', 'editor', 'publisher', 'address', 'volume', 'number', 'pages', 'year'];
  const lines = keep.filter((k) => f[k]).map((k) => `  ${k} = {${f[k]}}`);
  if (doi) lines.push(`  doi = {${doi}}`);

  return {
    id: entry.key.replace(/[^\w-]+/g, '-'),
    key: entry.key,
    title: required(entry, 'title').replace(/\.$/, ''),
    authors: required(entry, 'author').split(/\s+and\s+/).map((author) => {
      const [last, first] = author.split(/,\s*/);
      return { name: first ? `${first} ${last}` : last, me: last === 'Gong' };
    }),
    venue: f.journal ?? f.booktitle ?? '',
    year: Number(required(entry, 'year')),
    month: Number(f.month ?? 0),
    kind,
    theme: theme as ThemeId,
    selected: f.selected === 'true',
    mentee: f.mentee === 'true',
    abstract: f.abstract,
    doi,
    url: doi ? `https://doi.org/${doi}` : (f.url ?? f.html),
    pdf: f.pdf && `/assets/pdf/${f.pdf}`,
    code: f.code,
    figure: figures[entry.key],
    bibtex: `@${entry.type}{${entry.key},\n${lines.join(',\n')}\n}`,
  };
}

export const publications: Publication[] = parseBibtex(source)
  .map(toPublication)
  .sort((a, b) => b.year - a.year || b.month - a.month);

for (const key of Object.keys(figures)) {
  if (!publications.some((p) => p.key === key)) throw new Error(`figures.ts: no entry "${key}" in papers.bib`);
}

/** Look up a paper by its papers.bib key. Stops the build if it isn't there. */
export function paper(key: string): Publication {
  const found = publications.find((p) => p.key === key);
  if (!found) throw new Error(`themes.ts: no entry "${key}" in papers.bib`);
  return found;
}

export const kindLabels: Record<Kind, string> = {
  article: 'Journal articles',
  chapter: 'Book chapters',
  preprint: 'Preprints',
};
