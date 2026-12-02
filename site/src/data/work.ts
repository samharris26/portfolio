// The work index: order, grouping and how each project shows in lists.
// Kato cases with design-file exports get the full layered case study; the rest use the simpler template.
import { projects } from './content';

export type Role = 'design' | 'build' | 'product';
export type WorkItem = {
  slug: string;
  client: string;
  title: string;
  line: string;
  cover: string;
  coverAlt: string;
  roles: Role[];
  status: string;
  group: 'Kato' | 'Personal' | 'Earlier';
  full: boolean; // full layered case study
};

const img = (src: string) =>
  src.startsWith('http') ? `${src}?scale-down-to=1024` : `/img/${src}`;

const order = ['notifications', 'society-billing', 'intelligence', 'atlas', 'noa', 'venuescanner-dashboard', 'venuescanner-booking', 'hinterview-insights', 'hinterview-extension'];

const extra: Record<string, Partial<WorkItem>> = {
  notifications: { roles: ['design', 'build', 'product'], full: true, cover: '/img/panel-all.png', coverAlt: 'The Kato notification panel with an invite, a message and a stale listing', line: '40 unread emails and one stale listing nobody saw. Now one place for everything that needs doing.' },
  'society-billing': { roles: ['design', 'build'], full: true, cover: '/img/billing/closeup-renewal-modal-seats-step.webp', coverAlt: 'The renewal modal: choose seats for the next billing cycle', title: 'Society Billing' },
  intelligence: { roles: ['design', 'build', 'product'], full: true, cover: '/img/intel/16-intelligence-rent-ladder.webp', coverAlt: 'The Intelligence rent ladder ranking competing buildings by rent', client: 'Kato', title: 'Intelligence', line: '“Where are tenants going instead?” Intelligence answers it with data, not gut feel.', status: 'In development', group: 'Kato' },
  atlas: { roles: ['design'], full: true, cover: '/img/atlas/closeup-find-search-panel-office-retail-selected.webp', coverAlt: 'Atlas Find: lettings or sales, property types and a location search', status: 'Shipped' },
  noa: { roles: ['design', 'build', 'product'] },
};

export const work: WorkItem[] = order.map((slug) => {
  const p = projects.find((x) => x.slug === slug);
  const base: WorkItem = p
    ? { slug, client: p.client, title: p.title, line: p.line, cover: img(p.cover.src), coverAlt: p.cover.alt, roles: ['design'], status: p.status, group: p.group, full: false }
    : ({ slug } as WorkItem);
  return { ...base, ...extra[slug] } as WorkItem;
});

export const simpleSlugs = work.filter((w) => !w.full).map((w) => w.slug);
export const href = (slug: string) => `/work/${slug}/`;
export const nextAfter = (slug: string) => work[(work.findIndex((w) => w.slug === slug) + 1) % work.length];
export { img };
