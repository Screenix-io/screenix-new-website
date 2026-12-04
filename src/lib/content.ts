// Loads the JSON content files. Editors (later: a CMS) only touch src/content/**.
import siteData from '../content/site.json';

type Note = { title: string; text: string } | null;

export type Domain = {
  slug: string; order: number; num: string; name: string; tagline: string; summary: string;
  intro: string; whatItIs: string; examples: string[]; chips: string[]; buildingBlocks?: string[];
  note: Note; outcomes: string[]; related: string[]; zone: string; plan: { x: number; y: number };
  image: string | null; imageAlt: string; imagePos: string; seoTitle: string; where: string;
};
export type Industry = {
  slug: string; order: number; name: string; title: string; homeTitle: string; homeText: string;
  intro: string; segments: string[]; useCases: string[]; homeExamples: string[]; note: Note;
  image: string; imageAlt: string; imagePos: string;
};
export type Case = {
  slug: string; order: number; client: string; title: string; sector: string; domains: string[];
  summary: string; application: string; technology: string | null; status: string;
  image: string; imageAlt: string; gallery: string[]; featured: boolean;
};

const byOrder = <T extends { order: number }>(a: T, b: T) => a.order - b.order;
const load = <T>(mods: Record<string, unknown>) =>
  Object.values(mods).map((m: any) => (m.default ?? m) as T);

export const domains: Domain[] = load<Domain>(
  import.meta.glob('../content/domains/*.json', { eager: true })
).sort(byOrder);
export const industries: Industry[] = load<Industry>(
  import.meta.glob('../content/industries/*.json', { eager: true })
).sort(byOrder);
export const cases: Case[] = load<Case>(
  import.meta.glob('../content/cases/*.json', { eager: true })
).sort(byOrder);
export const site = siteData;

export const domainBySlug = (s: string) => domains.find((d) => d.slug === s)!;
