// Copy from the client brief "Website team outliers" (Dec 2026), verbatim unless noted.
// Northern Outliers pages (/northern-outliers and its sub-pages). Copy that already lives in
// site.ts (scraped from the live site) is referenced from there rather than repeated.
import { northern, team, testimonials } from './site';

// New pages: "<Page name> - Outliers" (rule for new URLs; not brief copy).
export const noTitles = {
  coaches: 'Meet the Northern Outliers Coaches - Outliers',
  signUp: 'Sign Up to Northern Outliers - Outliers',
  parents: 'Northern Outliers Parent Information - Outliers',
  faqs: 'Northern Outliers FAQs - Outliers',
};

/* ---------------- Northern Outliers: Home ---------------- */

export const noHome = {
  heading: 'Northern Outliers',
  // Brief "Text", 2nd paragraph (its shorter version of northern.text[1] on the live site).
  open: 'Northern Outliers is designed to open the door of opportunity to all young people, because it’s amazing to see what they can do when they are given a chance!',
  // Brief overview: "Northern Outliers: our rugby pathway".
  pathwayTitle: 'Our rugby pathway',
  // Not new copy: the words of northern.pathway[0] ("bridge the gap between grassroots rugby and
  // elite pathways") and northern.intro (age groups, club), laid out as a graphic.
  bridge: ['Grassroots rugby', 'Northern Outliers', 'Elite pathways'],
  ages: ['U13-18 Girls', 'U13-17 Boys', 'Penrith RUFC, Cumbria'],
  // Brief "Buttons / calls to action".
  signUp: 'Sign up',
  seeDates: 'See dates',
  meetCoaches: 'Meet the coaches',
  // Brief section 10: "Contact Us (form pre-set to Northern Outliers) | Call Chris 07772 955986".
  contactCta: 'Contact Us',
  callLabel: 'Call Chris',
  halbroCta: 'All kit on Halbro Sportswear ↗',
};

// Real quotes from site.ts that are about youth rugby / young players and their parents.
export const noTestimonials = ['Caroline Flakelar', 'Helen Dawson', 'Andrew Carruthers'].map(
  (n) => testimonials.find((t) => t.name === n)!,
);

/* ---------------- Northern Outliers: Meet the Coaches ---------------- */

const bio = (name: string) => team.people.find((p) => p.name === name)!.p;

export const noCoaches = {
  title: 'Meet the Coaches',
  intro: 'The coaches behind Northern Outliers.',
  // Order as listed in the brief. Bios only where the live site has one (team.people, verbatim).
  featured: [
    // Brief: "Founder head coach" (written as a role title).
    { name: 'Chris Downham', role: 'Founder & Head Coach', img: 'coach-chris-downham', bio: bio('CHRIS DOWNHAM') },
    // Role as on the live site (team.people).
    { name: 'Lucy Downham', role: 'Lead Physiotherapist', img: 'coach-lucy-downham', bio: bio('LUCY DOWNHAM') },
    { name: 'Evie Tonkin', role: '', img: 'coach-evie-tonkin', bio: bio('EVIE TONKIN') },
  ],
  // Names and photos only: no bio, role or qualifications supplied yet.
  squad: [
    { name: 'Celia Powell', img: 'coach-celia-powell' }, // brief: "Founder (?)", unconfirmed, so no role shown
    { name: 'Mark Lee', img: 'coach-mark-lee' },
    { name: 'Andy Brown', img: null }, // no photo supplied
    { name: 'Andy Hodge', img: 'coach-andy-hodge' },
    { name: 'Tom Dawson', img: 'coach-tom-dawson' },
    { name: 'Steve Whitehead', img: null }, // no photo supplied
    { name: 'Rob Quarry', img: 'coach-rob-quarry' },
    { name: 'Sarah Law', img: 'coach-sarah-law' },
    { name: 'Georgia Wilson', img: 'coach-georgia-wilson' },
  ] as { name: string; img: string | null }[],
  signUp: 'Sign up',
  contact: 'Contact',
};

/* ---------------- Northern Outliers: Sign up ---------------- */

export const noSignUp = {
  title: 'Sign up to Northern Outliers',
  formTitle: 'Register a player', // brief: "Purpose: Register a player."
  // Brief layout: "FORM: parent name | player name | age | club/school | contact | medical or injury notes | consent".
  // Field labels are those words; "Email" and "Phone" split the brief's "contact".
  fields: {
    parent: 'Parent name',
    player: 'Player name',
    age: 'Age',
    club: 'Club/school',
    email: 'Email',
    phone: 'Phone',
    medical: 'Medical or injury notes',
  },
  // Not from the brief: plain factual statement (the brief's consent wording is still a placeholder).
  guardian: 'I am this player’s parent or guardian',
  submit: 'Submit',
};

/* ---------------- Northern Outliers: Parent Information ---------------- */

export const noParents = {
  title: 'Parent Information',
  // Brief: "[DRAFT, from testimonial]" (Caroline Flakelar's quote).
  reassurance: 'Sessions are designed to be intense enough to make progress without overloading growing bodies.',
  // Section names from the brief's layout. What to bring, Safeguarding and Payments are left out:
  // the brief only has the placeholder "[Policies, kit, contact]".
  expectTitle: 'What to expect',
  commsTitle: 'Communication',
};

/* ---------------- Northern Outliers: FAQs ---------------- */

export const noFaqs = {
  title: 'FAQs',
  // Brief questions. Answers are existing live-site copy only; questions without a real answer
  // have none, so the Faq component leaves them out.
  items: [
    { q: 'Who can join?', a: [northern.pathway[0], northern.vision] },
    { q: 'What age groups?', a: northern.intro },
    // Not in the brief's list: added because the live site answers it (northern.datesLead).
    { q: 'When do sessions run?', a: northern.datesLead },
    { q: 'What does it cost?' },
    { q: 'What if my child is injured?' },
    { q: 'Do they need equipment?' },
  ] as { q: string; a?: string | string[] }[],
};
