// "Latest from Outliers" on the homepage: the brief asks for an area the team can edit for dates,
// programmes, physio availability and workshops. Add, remove or reorder items here; the newest goes first.
// Copy below is verbatim from the live site.
import { home, northern, services, online } from './site';

export interface NewsItem { tag: string; title: string; text: string; href: string; cta: string; img: string; nextSession?: boolean }

export const news: NewsItem[] = [
  { tag: 'Northern Outliers', title: home.northernNews, text: northern.datesLead, href: '/northern-outliers#dates', cta: 'See the dates', img: 'no-squad', nextSession: true },
  { tag: 'Classes', title: services.classes[2].name, text: services.classes[2].text[0], href: '/team-outliers/classes', cta: 'See our classes', img: 'wall-group' },
  { tag: 'Online Programmes', title: services.programmes[2].name, text: online.resilience.text[0], href: '/team-outliers/online-programmes#resilience', cta: 'See our programmes', img: 'movement-library' },
];
