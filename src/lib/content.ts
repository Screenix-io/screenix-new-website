// Loads the JSON content files. Editors (later: a CMS) only touch src/content/**.
import siteData from '../content/site.json';

export type CategorySlug = 'assist' | 'configure' | 'measure' | 'discover' | 'create' | 'play';
export type Category = { slug: CategorySlug; label: string; text: string; image: string };
export type SolutionSlug = 'retail' | 'retail-media' | 'dooh';
export type Solution = { slug: SolutionSlug; name: string; href: string; text: string };

export type App = {
  slug: string; order: number; name: string; category: CategorySlug;
  oneLiner: string; visitor: string; challenge: string; potential: string; youNeed: string;
  how: string[]; learn: string; solutions: SolutionSlug[];
  image: string; imageAlt: string;
  demo: 'booth' | 'configurator' | 'assist' | 'sense' | 'spatial' | 'dashboard' | null;
  case: string | null; related: string[]; more: { label: string; href: string } | null;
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

// The six application categories, in the order the site shows them.
// Every application serves the same three goals: Engage, Convert, Monetize.
export const categories: Category[] = [
  { slug: 'assist', label: 'Assist', text: 'Answer questions with your own brand knowledge.', image: '/images/gen/avatar.webp' },
  { slug: 'configure', label: 'Configure', text: 'Let people build and compare their own product.', image: '/images/gen/app-modular.webp' },
  { slug: 'measure', label: 'Measure', text: 'See what people tap, choose and combine.', image: '/images/gen/app-dashboard.webp' },
  { slug: 'discover', label: 'Discover', text: 'Help people find the right product.', image: '/images/gen/app-finder.webp' },
  { slug: 'create', label: 'Create', text: 'Generate on-brand visuals and 3D content.', image: '/images/gen/spatial-model.webp' },
  { slug: 'play', label: 'Play', text: 'Turn attention into interaction.', image: '/images/photobooth.jpg' },
];
export const categoryBySlug = (s: string) => categories.find((c) => c.slug === s)!;

export const goals = [
  { name: 'Engage', text: 'Transform customer experiences.' },
  { name: 'Convert', text: 'Drive commercial performance.' },
  { name: 'Monetize', text: 'Unlock new media revenue.' },
];

// The buyers we build for. DOOH stays low-key: menu and footer only.
export const solutions: Solution[] = [
  { slug: 'retail', name: 'Retail & commercial spaces', href: '/retail', text: 'Stores, showrooms, branches and experience centers.' },
  { slug: 'retail-media', name: 'Retail media networks', href: '/retail-media', text: 'Interactive formats brands pay more for.' },
  { slug: 'dooh', name: 'DOOH media owners', href: '/dooh', text: 'Premium interactive formats.' },
];
export const solutionBySlug = (s: string) => solutions.find((x) => x.slug === s)!;

const catOrder = (a: App, b: App) =>
  categories.findIndex((c) => c.slug === a.category) - categories.findIndex((c) => c.slug === b.category) || a.order - b.order;

export const apps: App[] = load<App>(
  import.meta.glob('../content/apps/*.json', { eager: true })
).sort(catOrder);
export const cases: Case[] = load<Case>(
  import.meta.glob('../content/cases/*.json', { eager: true })
).sort(byOrder);
export const site = siteData;

export const appBySlug = (s: string) => apps.find((a) => a.slug === s)!;
export const caseBySlug = (s: string) => cases.find((c) => c.slug === s);
export const appsIn = (c: string) => apps.filter((a) => a.category === c);
export const caseCategories = (c: Case) => [...new Set(c.apps.map((s) => appBySlug(s).category))].map(categoryBySlug);
