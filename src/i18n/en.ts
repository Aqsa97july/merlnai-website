// English strings. Source: the pre-migration HTML in site/ (docs/copy/ was empty at migration time).
// Do not rewrite copy here without the owner's approval. it.ts must keep the same shape.

const solutionBlock = (
  summary: string, title: string, problem: string, does: string, get: [string, string, string],
) => ({ summary, title, problem, does, get });

export const en = {
  lang: 'en',
  meta: {
    siteName: 'Merln AI',
  },
  a11y: {
    skip: 'Skip to content',
    menu: 'Menu',
    mainNav: 'Main navigation',
    breadcrumb: 'Breadcrumb',
    brand: 'Merln AI',
  },
  nav: {
    solutions: 'Solutions',
    products: 'Products',
    trust: 'Trust & Security',
    custom: 'Custom',
    about: 'About',
    blog: 'Blog',
    langShort: 'EN',
    cta: 'Book a call',
  },
  footer: {
    tagline: 'Intelligence, refined.',
    colExplore: 'Explore',
    colSolutions: 'Solutions',
    colCompany: 'Company',
    colLegal: 'Legal',
    solutions: 'Solutions',
    products: 'Products',
    trust: 'Trust & Security',
    custom: 'Custom',
    about: 'About',
    blog: 'Blog',
    contact: 'Book a call',
    privacy: 'Privacy Policy',
    cookies: 'Cookie Policy',
    terms: 'Terms and Conditions',
    accessibility: 'Accessibility Statement',
    legalNotice: 'Legal Notice',
    manageCookies: 'Manage cookies',
    liteMode: 'Lite motion',
    // Legal line. {legalName} etc. come from site.config.ts or the placeholders below.
    legal: '© {year} {legalName}. Registered office: {address}. VAT no. {vat}. {rea}',
  },
  placeholders: {
    legalName: '[Legal name]',
    address: '[address]',
    vat: '[number]',
    rea: '[REA / company register no.]',
  },
  cookie: {
    title: 'Your choice.',
    close: 'Close and continue without accepting',
    body: 'We use essential cookies to run this site. With your permission we would also use analytics cookies. You can change your mind at any time.',
    analytics: 'Analytics cookies',
    save: 'Save choices',
    acceptAll: 'Accept all',
    rejectAll: 'Reject all',
    customise: 'Customise',
  },
  crumbsHome: 'Home',

  // Added in Step 4 (functional UI strings required by the component spec).
  ui: {
    solutionsMenu: 'Solutions menu',
    closeMenu: 'Close menu',
    langName: 'English',
    langLabel: 'Language',
    required: 'Please fill in this field.',
    invalidEmail: 'Please enter a valid email address.',
    consentRequired: 'Please tick this box to continue.',
    sending: 'Sending…',
    requiredMark: 'required',
  },
  // The 18 services. EN names from DESIGN_PROMPTS Appendix C (services catalog). Order = data/services.ts.
  services: {
    groups: { capture: 'Capture', run: 'Run', industry: 'Industry agents' },
    names: [
      'Website Development', 'AI Mobile App Development', 'AI ERP Systems', 'AI Business Management Systems',
      'CRM Development and Automation', 'AI Voice Agents (inbound and outbound)', 'AI Website Chatbots',
      'AI WhatsApp Chatbots for Clinics', 'AI WhatsApp Chatbots for E-commerce and B2B Distributors',
      'AI Personal Assistants on WhatsApp', 'AI Meta Campaign Lead Management', 'Social Media Automation',
      'AI Restaurant Operations Manager', 'AI Retail Store Manager', 'AI Shopify Store Manager',
      'AI Warehouse and Distribution Manager', 'AI Logistics and Delivery Manager', 'AI Clinic Operations Assistant',
    ],
    all: 'All solutions',
  },

  home: {
    title: 'Merln AI | AI and software for business',
    description: 'AI solutions and software designed around the way businesses work. Explore Merln AI and book a call.',
    hero: {
      eyebrow: 'AI · SOFTWARE · BUSINESS',
      h1: 'AI and software, built around your business.',
      lead: 'From customer conversations to everyday operations, we build tools around the way you work.',
      cta: 'Book a call',
      secondary: 'Explore solutions',
      honesty: 'You are always told when you talk to an AI.',
    },
    loom: {
      description: 'Calls, messages, enquiries and orders enter a connected AI workflow and resolve into bookings, qualified leads, quotes or updated systems.',
      inputs: ['Call', 'Message', 'Enquiry', 'Order'],
      outcomes: ['Booked', 'Qualified', 'Quoted', 'Updated'],
      feed: ['Call answered', 'Booked', 'CRM updated'],
      stage: 'An animated illustration of customer requests moving through an AI workflow.',
      activity: 'Workflow activity',
      pause: 'Pause animation',
      play: 'Play animation',
    },
    flow: {
      title: 'From enquiry to action.',
      source: 'Call · WhatsApp · Web',
      assistant: 'AI assistant',
      outputs: ['Appointment', 'Team handoff'],
      replay: 'Replay flow',
      description: 'A customer enquiry reaches an AI assistant and can lead to an appointment or a handoff to the team.',
    },
    flap: {
      label: 'Every missed call is revenue walking out.',
      before: 'Every missed',
      after: 'is revenue walking out.',
      words: ['CALL', 'LEAD', 'MESSAGE', 'ORDER'],
    },
    problem: {
      eyebrow: 'You already know the feeling.',
      lines: [
        'The phone rings while you are with a customer. It does not ring twice.',
        'A lead arrives at 11 pm. By morning they have called your competitor.',
        'Your team answers the same twenty questions every day.',
        'You learn how the month went after the month is over.',
      ],
      close: 'These are not small problems. They are revenue leaking in silence.',
    },
    pillars: {
      eyebrow: 'What we do',
      h2: 'Three things. Done properly.',
      explore: 'Explore →',
      items: [
        { tag: '01', title: 'Capture', strong: 'Never lose a customer to silence.', body: 'Voice agents, WhatsApp assistants and lead follow-up that reply in seconds, at any hour.', anchor: 'capture' },
        { tag: '02', title: 'Run', strong: 'See and steer your whole business.', body: 'CRM, management systems and apps that show you the truth live and handle the busywork.', anchor: 'run' },
        { tag: '03', title: 'Industry agents', strong: 'AI that already speaks your trade.', body: 'Agents trained on how clinics, restaurants, retail and logistics really work.', anchor: 'industry' },
      ],
    },
    how: {
      eyebrow: 'How it works',
      h2: 'From leak to launch.',
      stepLabel: 'STEP',
      steps: [
        { title: 'Listen', body: 'We map where your business loses time and money. No jargon, no 40-page report.' },
        { title: 'Build', body: 'We design the solution around your tools, your language and your team.' },
        { title: 'Launch and refine', body: 'We go live, measure what happens and keep improving it.' },
      ],
    },
    industries: {
      eyebrow: 'Industry agents',
      h2: 'AI that already speaks your trade.',
      items: [
        { title: 'Clinics', body: 'Appointments, reminders and front-desk workflows.' },
        { title: 'Restaurants', body: 'Sales, stock and waste in one daily report.' },
        { title: 'Retail and Shopify', body: 'Low-stock alerts, reorders, listings.' },
        { title: 'Warehouse', body: 'Movements, discrepancies, replenishment.' },
        { title: 'Logistics', body: 'Late-shipment alerts and customer updates.' },
      ],
    },
    outcomes: {
      eyebrow: 'What changes',
      h2: 'What your business feels like afterwards.',
      items: [
        { title: 'More revenue', body: 'Every enquiry answered. Every lead followed up.' },
        { title: 'Faster operations', body: 'Routine work done in seconds, not hours.' },
        { title: 'More accuracy', body: 'Fewer errors, clearer numbers, fewer surprises.' },
        { title: 'More calm', body: 'Your people do what only people can do.' },
      ],
    },
    custom: {
      eyebrow: 'Custom solutions',
      h2: 'Custom software, built around your business.',
      body: 'From internal systems to custom SaaS products, tell us what you need to build. We will shape the software around it.',
      cta: 'Describe your problem',
    },
    mindset: {
      h2: 'Bring your mind. We will bring the intelligence.',
      body: 'You decide what matters. We make it happen faster, more accurately and at any hour. Together we unlock what neither could alone.',
    },
    faq: {
      h2: 'Questions, answered.',
      items: [
        { q: 'Will my customers know they are speaking to an AI?', a: 'Yes. We tell them clearly and early. Honesty builds trust, and in the European Union it is also the law.' },
        { q: 'Where is my data stored?', a: '[Confirm your hosting before publishing this answer.]' },
        { q: 'Do we have to replace our current tools?', a: 'No. Merln connects to the calendars, CRMs and software you already use wherever possible.' },
        { q: 'What if the AI cannot handle a request?', a: 'It hands over to a person or books a callback, with a clear summary so nobody asks twice.' },
      ],
    },
    closing: {
      eyebrow: 'Your next step',
      h2: 'Tell us what should work better.',
      body: 'Share the process, question, or customer journey you want to improve. We can start with the problem.',
      cta: 'Talk to Merln',
    },
  },

  // Shared closing call to action (home, about).
  ctaLeak: {
    h2: 'Let us find where your business is leaking time.',
    body: 'A 30-minute call. You describe the problem. We show you what to fix first. No obligation.',
    cta: 'Book a call',
  },

  solutions: {
    title: 'AI Solutions for Business | Merln AI',
    description: 'Capture every lead, run your operations and get AI built for your industry.',
    crumb: 'Solutions',
    h1: 'Solutions that earn their place.',
    lead: 'Everything we build does one of three jobs: it captures customers, runs your operations, or does both for your industry.',
    labels: { problem: 'The problem', does: 'What Merln does', get: 'What you get' },
    groups: [
      {
        id: 'capture', eyebrow: 'Capture', items: [
          solutionBlock('AI Voice Agents', 'Every call answered. Every caller remembered.', 'A missed call is a missed booking.', 'Answers day and night, qualifies the caller, books the appointment and hands over to your team when it matters. Always says it is an AI.', ['Calls answered instantly', 'Appointments in your calendar', 'A written summary of every call']),
          solutionBlock('WhatsApp AI Assistants', 'Be where your customers already are.', 'Customers write at all hours. Slow replies cost sales.', 'Answers questions, shares catalogues and prices, books appointments and passes the chat to a person when needed.', ['Instant replies, 24 hours a day', 'Catalogues and availability from your real systems', 'Clean handover to your staff']),
          solutionBlock('Lead Capture and Follow-Up', 'The first to reply usually wins.', 'You pay for leads, then lose them between enquiry and answer.', 'Replies in seconds on your website, Facebook and Instagram, qualifies each lead and alerts your team.', ['Replies in seconds', 'Qualified leads, not raw names', 'Automatic CRM updates']),
        ],
      },
      {
        id: 'run', eyebrow: 'Run', items: [
          solutionBlock('CRM and Sales Automation', 'A pipeline that follows up for you.', 'Deals die quietly: a forgotten follow-up, a lost note.', 'A CRM built around how you sell, with automatic follow-ups, segments and instant team alerts.', ['A pipeline your team will use', 'Personalised follow-ups', 'Alerts when a deal needs attention']),
          solutionBlock('Business Management and ERP', 'The whole business on one screen.', 'You learn about a stock-out or a weak branch after it cost you.', 'Control panels and ERP for branches, stock, staff and money, with AI that flags problems early.', ['Live KPIs across every branch', 'Clear accountability', 'AI insights and reorder suggestions']),
          solutionBlock('Websites and AI Apps', 'A website that works while you do.', 'Most websites are brochures that say too much and convert too little.', 'Fast, multilingual websites and apps built so a visitor understands you in five seconds.', ['Clear messaging from real pain points', 'Lead capture and booking built in', 'Apps connected to your systems']),
        ],
      },
      {
        id: 'industry', eyebrow: 'Industry agents', items: [
          solutionBlock('Agents for your trade', 'AI that already speaks your trade.', 'Generic tools do not know how your business runs.', 'Specialised agents for clinics, restaurants, retail and Shopify, warehouses and logistics.', ['Clinics: appointments and reminders', 'Restaurants: sales, stock and waste', 'Retail, warehouse and logistics: alerts and replenishment']),
        ],
      },
    ],
    cta: { h2: 'Not on this list? Tell us the problem.', button: 'Describe your problem' },
  },

  custom: {
    title: 'Custom AI Solutions | Merln AI',
    description: 'Your process is unique. We build AI around it. Tell us the problem.',
    crumb: 'Custom',
    h1: 'Your process is unique. Your AI should be too.',
    lead: 'Tell us the problem. We design the solution.',
    steps: [
      { title: 'You describe the pain', body: 'In your own words. "We do this by hand and it is killing us" is a perfect brief.' },
      { title: 'We map the workflow', body: 'Who does what, with which tools, where time and money leak.' },
      { title: 'We prototype and test', body: 'Your team tries it early, so we fix what is wrong before launch.' },
      { title: 'We launch and improve', body: 'You see the results in numbers, not promises.' },
    ],
    h2: 'We start with the problem, not the technology. If AI is not the right answer, we will tell you.',
    cta: 'Book a call',
  },

  about: {
    title: 'About Merln AI | Intelligence at speed',
    description: 'Who we are, how we work and why we build AI that earns its place in your business.',
    crumb: 'About',
    h1: 'We build AI that earns its place.',
    lead: 'Merln AI designs the intelligence behind the calls, leads and operations that keep businesses growing.',
    why: { h2: 'Why "Merln"', body: 'A wizard and an engine. Something that feels like magic and performs like precision.' },
    values: [
      { title: 'Calm over noise', body: 'Good technology is quiet. It does the work and gets out of the way.' },
      { title: 'Proof over promise', body: 'We measure what we build and show you the numbers.' },
      { title: 'People first', body: 'AI handles the routine so your people handle what matters.' },
      { title: 'Honest by design', body: 'Customers always know when they are speaking to an AI.' },
    ],
    teamNote: '[Founder name and real background. Partner name and real background. Use real photos.]',
  },

  blog: {
    title: 'Insights on AI for Business | Merln AI',
    description: 'Practical ideas on automating calls, leads and operations without losing the human touch.',
    crumb: 'Blog',
    h1: 'Practical ideas on AI for real businesses.',
    lead: 'No hype. Just what works, what does not and what it costs you to wait.',
    posts: [
      { img: '/assets/img/blog-calls.webp', tag: 'CAPTURE · SOON', title: 'Every missed call is revenue walking out', excerpt: 'How to measure what unanswered calls cost you, and how to stop it.' },
      { img: '/assets/img/blog-whatsapp.webp', tag: 'CAPTURE · SOON', title: 'Your team answers the same twenty questions every day', excerpt: 'Which questions to automate on WhatsApp and which to keep human.' },
      { img: '/assets/img/blog-dashboard.webp', tag: 'RUN · SOON', title: 'You find out how the month went after the month is over', excerpt: 'Five live numbers that change how you run your business.' },
    ],
    soon: 'Full articles arrive with the next release.',
  },

  contact: {
    title: 'Book a Call | Merln AI',
    description: 'Tell us where your business loses time or customers. We will show you what to fix first.',
    crumb: 'Book a call',
    h1: 'Tell us where it hurts.',
    lead: 'A 30-minute call. You describe the problem. We show you what to fix first.',
    form: {
      name: 'Name',
      company: 'Company',
      email: 'Work email',
      phone: 'Phone (optional)',
      topic: 'What would you like to fix?',
      topics: ['Missed calls', 'Leads and follow-up', 'Operations and reporting', 'Website or app', 'Something else'],
      message: 'Tell us more (optional)',
      consent: 'I have read the Privacy Policy and agree that Merln AI may contact me about my request.',
      submit: 'Book my call',
      ok: 'Thank you. We will reply within one business day.',
      err: 'Something went wrong. Please try again or email us.',
      fallback: 'Opening your email app. The form endpoint is not connected yet.',
    },
  },

  legal: {
    updated: 'Last updated: [date]',
    note: 'Draft structure. Replace each section with the lawyer-reviewed text from the Legal Pages document before launch.',
    empty: '[…]',
    pages: {
      privacy: {
        title: 'Privacy Policy',
        sections: ['1. Data controller', '2. Who this policy is for', '3. What data we process', '4. Why we process it and on what legal basis', '5. Our AI assistants', '6. Who receives your data', '7. Transfers outside the EEA', '8. Your rights', '9. Whether providing data is required', '10. Minors', '11. Security', '12. Changes'],
      },
      cookies: {
        title: 'Cookie Policy',
        sections: ['1. What cookies are', '2. Cookies we use', '3. How to manage your choices', '4. Third parties', '5. Contact'],
      },
      terms: {
        title: 'Terms and Conditions',
        sections: ['1. Who we are and who we serve', '2. How these Terms work', '3. The services', '4. Nature of AI systems', '5. Client obligations', '6. Third-party services', '7. Fees and payment', '8. Term, termination and suspension', '9. Intellectual property', '10. Personal data', '11. Confidentiality', '12. Warranties and limits of liability', '13. Force majeure', '14. Use of the site', '15. Changes', '16. Governing law and jurisdiction', '17. Specific approval of clauses', '18. Language'],
      },
      accessibility: {
        title: 'Accessibility Statement',
        sections: ['1. Our commitment', '2. Conformance status', '3. Content that is not yet accessible', '4. How we assessed the site', '5. Feedback and requests', '6. If you are not satisfied with our reply'],
      },
      legalNotice: {
        title: 'Legal Notice',
        sections: ['1. Site owner', '2. Intellectual property', '3. Limitation of liability', '4. Governing law'],
      },
    },
  },

  notFound: {
    title: '404 | Merln AI',
    description: 'Page not found',
    body: 'This page took a different route.',
    cta: 'Back to home',
  },
};

// Widen literal types so it.ts can be checked against the same shape.
type Widen<T> = T extends string ? string : T extends readonly (infer U)[] ? Widen<U>[] : T extends object ? { [K in keyof T]: Widen<T[K]> } : T;
export type Dict = Widen<typeof en>;
