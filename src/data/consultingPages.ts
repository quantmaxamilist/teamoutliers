// Copy from the client brief "Website team outliers" (Dec 2026), verbatim unless noted.
// Page headings and sub-menu labels are the brief's. Body copy is `consulting` in site.ts (the live
// Schools & Clubs page, which the brief calls "the demo"), split into sentences so each page can lead
// with its own line; the words are unchanged. No case studies, services or packages exist yet: the
// brief leaves them as placeholders, so there are no sections for them.
import { consulting } from './site';

const [foundations, bespoke, education] = consulting.blocks;
// "One sentence. Two sentence." -> ['One sentence.', 'Two sentence.']
const sentences = (p: string) => p.split(/(?<=\.)\s+/);

const [schoolsLead, schoolsFocus] = sentences(foundations.p[0]);
const [clubsLead, clubsWork] = sentences(bespoke.p[0]);
const [support, sports] = sentences(bespoke.p[1]);
const [educationLead, topicsLine] = sentences(education.p[0]);

// The topics sentence as a list. Note: the live site's "fuelking" typo is corrected to "fuelling" here.
const topics = topicsLine
  .replace(/^Topics include /, '')
  .replace(/\.$/, '')
  .split(/,\s*(?:and\s+)?/)
  .map((t) => t.replace('fuelking', 'fuelling'))
  .map((t) => t[0].toUpperCase() + t.slice(1));

export const consultingPages = {
  hub: {
    href: '/consulting',
    title: 'Team Outliers Consulting: schools & clubs',
    about: 'About Consulting',
  },
  schools: {
    href: '/consulting/schools',
    title: 'Schools',
    seo: 'Schools - Outliers',
    kicker: 'For schools',
    lead: schoolsLead, // "We teach young athletes where to start."
    heading: foundations.t,
    focus: schoolsFocus,
    body: foundations.p[1],
    support, // the PE-programmes sentence from the bespoke block
  },
  clubs: {
    href: '/consulting/clubs',
    title: 'Clubs',
    seo: 'Clubs - Outliers',
    kicker: 'For clubs',
    lead: clubsLead, // "Every school and club is different, which is why our sessions are fully bespoke."
    heading: bespoke.t,
    work: clubsWork,
    support,
    sports, // "We cover a multitude of sports" (no full stop on the live site)
  },
  coachEducation: {
    href: '/consulting/coach-education',
    title: 'Coach Education',
    seo: 'Coach Education - Outliers',
    kicker: 'Coach education',
    lead: educationLead,
    heading: education.t,
    topicsTitle: 'Topics include',
    topics,
    empower: education.p[1],
  },
  enquire: {
    href: '/consulting/enquire',
    title: 'Enquire',
    seo: 'Enquire - Outliers',
  },
};

// Contact page: closing line from the brief's homepage "Contact" strip.
export const contactPage = {
  endTitle: 'Not sure where to start?',
};
