// Site-wide data: topics, team, the first-timer's path and links.
// Edit this file to change navigation, topic copy or team bios. Guides live in src/content/guides.

export const site = {
  name: 'StartupYeti',
  url: 'https://www.startupyeti.com',
  tagline: 'Tactical guides for early-stage founders',
  description:
    'Startup advice from founders who have been there. Guides on marketing, pricing, operations and remote teams, written by people running a SaaS company.',
  // Newsletter: set this to your email provider's form endpoint (Mailchimp, ConvertKit, Buttondown...).
  // While it is empty, the signup form shows a thank-you note and sends nothing.
  newsletterAction: '',
};

export type IconName =
  | 'startup' | 'business' | 'marketing' | 'remote' | 'productivity'
  | 'team' | 'wellbeing' | 'innovation' | 'check' | 'bulb';

export interface Topic {
  slug: string;
  name: string;
  /** Shorter label for tight spots such as "Other topics". */
  short: string;
  blurb: string;
  intro: string;
  icon: IconName;
  /** Yeti illustration for the topic page header. Without one, the topic icon is shown large. */
  art?: string;
  artAlt?: string;
  subtopics: string[];
  /** Up to three guide slugs for "Start with these three". */
  starters?: string[];
  inNav?: boolean;
}

export const topics: Topic[] = [
  {
    slug: 'startup', name: 'Startup', short: 'Startup', icon: 'startup', inNav: true,
    blurb: 'Fundraising, SaaS metrics and product-market fit.',
    intro: 'From idea to scale. Tactical frameworks for fundraising, product-market fit, hiring, and everything in between.',
    art: '/art/yeti-startup.png', artAlt: 'The StartupYeti mascot launching a small rocket from its hand',
    subtopics: ['Fundraising', 'Product-Market Fit', 'Team Building', 'SaaS Metrics', 'Tool Pricing'],
    starters: ['product-market-fit', 'saas-metrics', 'ltv-to-cac-ratio'],
  },
  {
    slug: 'business', name: 'Business', short: 'Business', icon: 'business', inNav: true,
    blurb: 'Pricing, operations and running the company.',
    intro: 'Pricing, operations, legal basics and the numbers behind running a small software company.',
    subtopics: ['Pricing', 'Operations', 'Finance', 'Legal'],
  },
  {
    slug: 'marketing', name: 'Marketing', short: 'Marketing', icon: 'marketing', inNav: true,
    blurb: 'Getting found, getting picked, getting paid.',
    intro: 'Positioning, content, SEO and the channels that bring in the first thousand customers.',
    subtopics: ['Positioning', 'SEO', 'Content', 'Paid Ads'],
  },
  {
    slug: 'remote-work', name: 'Remote Work', short: 'Remote Work', icon: 'remote', inNav: true,
    blurb: 'Hiring, tools and rituals for distributed teams.',
    intro: 'Hiring across time zones, the tools that hold a remote team together, and the rituals that keep it human.',
    subtopics: ['Hiring', 'Tools', 'Async', 'Culture'],
  },
  {
    slug: 'productivity', name: 'Productivity', short: 'Productivity', icon: 'productivity',
    blurb: "Systems that give a founder's week back.",
    intro: "Planning, focus and the small systems that give a founder's week back.",
    subtopics: ['Planning', 'Focus', 'Tools'],
  },
  {
    slug: 'team-management', name: 'Team Management', short: 'Team', icon: 'team',
    blurb: 'Co-founders, first hires and running 1:1s.',
    intro: 'Working with co-founders, making the first hires and running good 1:1s.',
    subtopics: ['Co-founders', 'Hiring', 'Leadership'],
  },
  {
    slug: 'founder-wellbeing', name: 'Founder Wellbeing', short: 'Wellbeing', icon: 'wellbeing',
    blurb: 'Staying sane while you build.',
    intro: 'Sleep, stress and staying sane while you build something hard.',
    subtopics: ['Stress', 'Habits', 'Burnout'],
  },
  {
    slug: 'innovation', name: 'Innovation', short: 'Innovation', icon: 'innovation',
    blurb: 'New ideas, AI tools and what to build next.',
    intro: 'New ideas, AI tools and how to decide what to build next.',
    subtopics: ['AI Tools', 'Ideas', 'Research'],
  },
];

export const topicSlugs = topics.map((t) => t.slug) as [string, ...string[]];
export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);

export interface TeamMember {
  id: string;
  name: string;
  fullName: string;
  role: string;
  bio: string;
  /** Letter and shape used until a real photo is added. */
  initial: string;
  shape: 'peak' | 'sun' | 'square';
  /**
   * PROFILE PHOTO: put a square photo (at least 224 x 224 px) in public/team/ and set the path here,
   * for example '/team/boban.jpg'. While it is undefined, the geometric letter avatar is shown.
   */
  photo?: string;
}

export const team: TeamMember[] = [
  {
    id: 'boban', name: 'Boban', fullName: 'Boban Ilik', role: 'Content & Outreach', initial: 'B', shape: 'peak',
    bio: 'Six years in startup marketing and growth. Writes the marketing and business guides, and runs the research behind them.',
    photo: undefined,
  },
  {
    id: 'angela', name: 'Angela', fullName: 'Angela', role: 'Content Editor', initial: 'A', shape: 'sun',
    bio: '10+ years in publishing. Reviews every guide for clarity and accuracy before it ships.',
    photo: undefined,
  },
  {
    id: 'igor', name: 'Igor', fullName: 'Igor', role: 'Design & Tech', initial: 'I', shape: 'square',
    bio: 'Graphic and web designer with 8 years of mentoring the next generation of designers.',
    photo: undefined,
  },
];

export const teamIds = team.map((m) => m.id) as [string, ...string[]];
export const getMember = (id: string) => team.find((m) => m.id === id);

/** The five guides on the home page's "first-timer's path", in reading order. */
export const firstTimerPath = [
  { slug: 'product-market-fit', yeti: '/art/yeti-step-1-fit.png', summary: "Know whether anyone actually wants what you're building." },
  { slug: 'plg-saas', yeti: '/art/yeti-step-2-growth.png', summary: 'Pick how customers will find and buy your product.' },
  { slug: 'angel-investors', yeti: '/art/yeti-step-3-raise.png', summary: 'Decide whether to raise, and from whom.' },
  { slug: 'saas-metrics', yeti: '/art/yeti-step-4-metrics.png', summary: 'The handful of numbers that matter early on.' },
  { slug: 'ltv-to-cac-ratio', yeti: '/art/yeti-step-5-balance.png', summary: 'Check that each customer is worth what you pay to get them.' },
];
