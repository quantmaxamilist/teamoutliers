// Copy from the client brief "Website team outliers" (Dec 2026), verbatim unless noted.
// Brief tags ([DRAFT], [EXISTING]) are dropped. Placeholders in the brief ("[details/price]",
// "Our story", "[Add answers]", practical info, programme cards) are left out on purpose.

// Overview (/team-outliers): the Team Outliers pathway card from the homepage brief.
export const toOverview = {
  intro: 'Performance coaching, physiotherapy and online programmes for anyone who wants to move, train and recover better.',
};

// PAGE: Team Outliers: About
export const toAbout = {
  heading: 'About Team Outliers',
  mission: 'Outliers’ mission is simple: to revolutionise the way athletes train. We combine elite experience, cutting-edge coaching, and expert physiotherapy knowledge to help you dominate your sport and understand your body.',
  // "Approach" is three sentences in the brief; shown one per line.
  approach: [
    'Control, strength, power and endurance that lasts a lifetime.',
    'Good movement at sensible weights.',
    'Training that fits real life and reduces injury time.',
  ],
  ctas: { team: 'Meet the team', services: 'Explore services', contact: 'Contact us' },
};

// PAGE: Team Outliers: Meet the Team
export const toTeam = {
  heading: 'Meet the Team',
  intro: 'The people behind Team Outliers: coaches and physiotherapy expertise working together around you.',
  ctas: { book: 'Book / enquire', contact: 'Contact us' },
};

// PAGE: Team Outliers: Performance (bespoke coaching)
export const toPerformance = {
  heading: 'Performance Coaching',
  promise: 'Train better, move better and stay healthier for longer.',
  what: 'Coaching that builds control, strength, power and endurance through quality movement. Weekly plans and video guidance keep you on track.',
  who: 'Athletes in any sport (running, squash, rugby and more), parents of young athletes, and adults who want to perform and stay injury-free.',
  // The three audiences in that sentence, as photo captions (verbatim fragments).
  whoParts: ['Athletes in any sport', 'Parents of young athletes', 'Adults who want to perform and stay injury-free'],
  steps: [{ t: 'Get in touch' }, { t: 'Initial conversation/assessment' }, { t: 'Personalised plan and coaching' }, { t: 'Review and progress' }],
  ctas: { enquire: 'Enquire now', online: 'View online programmes' },
  // From the homepage brief's Consulting pathway card: used to name "Athletic development".
  athletic: 'Athletic development and coach education support for schools and clubs.',
};

// PAGE: CLASSES
export const toClasses = {
  heading: 'Our Classes',
  cta: 'Book a class',
};

// PAGE: Team Outliers: Physio
export const toPhysio = {
  heading: 'Physiotherapy',
  intro: 'Expert physiotherapy knowledge, linked directly to how you train. Understand your body, recover properly and return to sport with confidence.',
  services: ['Assessment and treatment', 'Injury rehabilitation', 'Return to sport'],
  link: 'Because physio and coaching work together, your rehab flows into your training plan.',
  ctas: { book: 'Book an appointment', ask: 'Ask a question' },
};

// PAGE: Team Outliers: Online Programmes
export const toOnline = {
  heading: 'Online Programmes',
  included: 'Weekly training plans and video guidance.',
  ctas: { signup: 'Sign up', which: 'Ask us which programme is right for you' },
};
