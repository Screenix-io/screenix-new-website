// Loads the JSON content files. Editors (later: a CMS) only touch src/content/**.
import siteData from '../content/site.json';

type Note = { title: string; text: string } | null;

export type NeedSlug = 'attract' | 'choose' | 'advise' | 'measure';
export type Need = { slug: NeedSlug; label: string; text: string };

export type App = {
  slug: string; order: number; name: string; need: NeedSlug;
  oneLiner: string; visitor: string; challenge: string; potential: string; youNeed: string;
  how: string[]; learn: string; sectors: string[];
  image: string; imageAlt: string;
  demo: 'booth' | 'configurator' | 'assist' | 'sense' | 'spatial' | 'dashboard' | null;
  case: string | null; related: string[]; more: { label: string; href: string } | null;
};
export type Industry = {
  slug: string; order: number; name: string; title: string; homeTitle: string; homeText: string;
  intro: string; segments: string[]; useCases: string[]; homeExamples: string[]; note: Note;
  image: string; imageAlt: string; imagePos: string;
};
export type Case = {
  slug: string; order: number; client: string; title: string; sector: string; apps: string[];
  summary: string; application: string; technology: string | null;
  quote: { text: string; by: string } | null; link: { label: string; href: string } | null;
  image: string | null; imageAlt: string; imageNote?: string; gallery: string[]; featured: boolean;
};

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;
const load = <T>(mods: Record<string, unknown>) =>
  Object.values(mods).map((m: any) => (m.default ?? m) as T);

export const needs: Need[] = [
  { slug: 'attract', label: 'Attract attention', text: 'Experiences that make people stop, step in and remember you.' },
  { slug: 'choose', label: 'Help people choose', text: 'See it, combine it, configure it, before buying.' },
  { slug: 'advise', label: 'Advise and answer', text: 'Answers and advice, even when staff are busy.' },
  { slug: 'measure', label: 'Measure and learn', text: 'Insight into what visitors do, choose and combine.' },
];
export const needBySlug = (s: string) => needs.find((n) => n.slug === s)!;

export const apps: App[] = load<App>(
  import.meta.glob('../content/apps/*.json', { eager: true })
).sort(byOrder);
export const industries: Industry[] = load<Industry>(
  import.meta.glob('../content/industries/*.json', { eager: true })
).sort(byOrder);
export const cases: Case[] = load<Case>(
  import.meta.glob('../content/cases/*.json', { eager: true })
).sort(byOrder);
export const site = siteData;

export const appBySlug = (s: string) => apps.find((a) => a.slug === s)!;
export const caseBySlug = (s: string) => cases.find((c) => c.slug === s);
