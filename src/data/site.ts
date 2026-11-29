// Site-wide data for the Summit design: topics (category pages), team, the first-timer's path.
// Content itself comes from WordPress (src/lib/wordpress.ts); nothing here replaces it.

export const SITE_URL = 'https://www.startupyeti.com';

export type IconName =
  | 'startup' | 'business' | 'marketing' | 'remote' | 'productivity'
  | 'team' | 'wellbeing' | 'innovation' | 'check' | 'bulb';

export interface Topic {
  slug: string;
  /** Category name as used by fetchPosts() and the WordPress category. */
  name: string;
  /** Shorter label for tight spots such as "Other topics". */
  short: string;
  icon: IconName;
  /** One line on the home page topic grid. */
  blurb: string;
  /** SEO tags, unchanged from the pre-Summit category pages. */
  metaTitle: string;
  metaDescription: string;
  /** H1 and intro from the pre-Summit category pages (the second H1 part renders in italics).
   *  Intros drop the old "Learn from founders who've..." sentences (no first-hand claims). */
  h1: [string, string];
  intro: string;
  /** Yeti illustration for the topic page header. Without one, the topic icon is shown large. */
  art?: string;
  artAlt?: string;
  /** Up to three post slugs for "Start with these three". */
  starters?: string[];
  inNav?: boolean;
}

export const topics: Topic[] = [
  {
    slug: 'startup', name: 'Startup', short: 'Startup', icon: 'startup', inNav: true,
    blurb: 'Fundraising, SaaS metrics and product-market fit.',
    metaTitle: 'Startup Advice & Guides | Startup Yeti',
    metaDescription: 'Everything founders need to know about building and scaling startups. From fundraising to product-market fit, get tactical advice for early-stage ventures.',
    h1: ['Startup Advice for', 'Modern Founders'],
    intro: 'From idea to scale. Tactical frameworks for fundraising, product-market fit, hiring, and everything in between.',
    art: '/art/yeti-startup.png', artAlt: 'The Startup Yeti mascot launching a small rocket from its hand',
    starters: ['product-market-fit', 'saas-metrics', 'ltv-to-cac-ratio'],
  },
  {
    slug: 'business', name: 'Business', short: 'Business', icon: 'business', inNav: true,
    blurb: 'Pricing, operations and running the company.',
    metaTitle: 'Business Strategy & Leadership | Startup Yeti',
    metaDescription: 'Strategic frameworks and leadership advice for scaling your business operations and achieving sustainable growth.',
    h1: ['Business Strategy', 'That Works'],
    intro: 'Strategic frameworks for growth, operations, and scaling.',
  },
  {
    slug: 'marketing', name: 'Marketing', short: 'Marketing', icon: 'marketing', inNav: true,
    blurb: 'Getting found, getting picked, getting paid.',
    metaTitle: 'Marketing Strategies for Startups | Startup Yeti',
    metaDescription: 'Growth marketing tactics, content strategies, and customer acquisition frameworks for early-stage startups.',
    h1: ['Growth Marketing', 'That Scales'],
    intro: 'Proven tactics for customer acquisition, content strategy, and efficient growth.',
  },
  {
    slug: 'remote-work', name: 'Remote Work', short: 'Remote Work', icon: 'remote', inNav: true,
    blurb: 'Hiring, tools and rituals for distributed teams.',
    metaTitle: 'Remote Work Best Practices | Startup Yeti',
    metaDescription: 'Build and manage distributed teams effectively. Tools, processes, and culture-building for remote-first organizations.',
    h1: ['Build Thriving', 'Remote Teams'],
    intro: 'Master remote team management, culture, and productivity.',
  },
  {
    slug: 'productivity', name: 'Productivity', short: 'Productivity', icon: 'productivity',
    blurb: "Systems that give a founder's week back.",
    metaTitle: 'Productivity Systems for Founders | Startup Yeti',
    metaDescription: 'Time management frameworks, productivity systems, and operational excellence strategies for busy founders.',
    h1: ['Peak Performance', 'for Founders'],
    intro: 'Master productivity systems, workflows, and habits that drive startup success.',
  },
  {
    slug: 'team-management', name: 'Team Management', short: 'Team', icon: 'team',
    blurb: 'Co-founders, first hires and running 1:1s.',
    metaTitle: 'Team Management for Leaders | Startup Yeti',
    metaDescription: 'Build cohesive, high-performing teams with frameworks that scale. From hiring to org design to performance management.',
    h1: ['Team Management for', 'Modern Leaders'],
    intro: 'Build cohesive, high-performing teams with frameworks that scale. From hiring to org design to performance management.',
  },
  {
    slug: 'founder-wellbeing', name: 'Founder Wellbeing', short: 'Wellbeing', icon: 'wellbeing',
    blurb: 'Staying sane while you build.',
    metaTitle: 'Founder Wellbeing & Mental Health | Startup Yeti',
    metaDescription: 'Sustainable strategies for mental health, work-life integration, and avoiding burnout while building your startup.',
    h1: ['Founder Wellbeing', 'Build to Last'],
    intro: 'Sustainable strategies for mental health, work-life integration, and avoiding burnout while building your startup.',
  },
  {
    slug: 'innovation', name: 'Innovation', short: 'Innovation', icon: 'innovation',
    blurb: 'New ideas, AI tools and what to build next.',
    metaTitle: 'Innovation Insights & Trends | Startup Yeti',
    metaDescription: 'Explore cutting-edge innovation strategies, emerging technologies, and disruptive business models. Stay ahead with insights on the future of entrepreneurship.',
    h1: ['Innovation &', 'Future Trends'],
    intro: 'Cutting-edge strategies, emerging technologies, and disruptive business models shaping the future of entrepreneurship.',
  },
];

export const getTopic = (slug: string) => topics.find((t) => t.slug === slug);

export interface TeamMember {
  id: string;
  /** Short name for headings ("Written by Boban"). */
  name: string;
  fullName: string;
  role: string;
  /** Short bio for tight spots (home team list, article author box). */
  bio: string;
  /** Full bio where there is room (About page). Falls back to bio. */
  longBio?: string;
  photo: string;
  /** WordPress author display names that map to this person. */
  wpNames: string[];
}

/** Boban's bio, the owner's own text (verbatim). */
export const BOBAN_BIO = "Boban Ilik has spent almost 10 years working across outreach, link-building, and SEO. Endlessly curious, he believes the best links still start with a real relationship, and that the boring parts of the job are the ones worth automating. He's passionate about building the tools and AI workflows that turn a day of manual work into something the whole team can run in minutes. Boban is a speaker at SaaS SEO Alliance, SEO Reborn Summit, and AllWeb, an IMG Courses roundtable guest, and one of the founders of SEO Connect Macedonia.";
export const BOBAN_ROLE = 'Marketing Engineer & Outreach Manager, Flow Agency';

// Real team only. Boban's role and bio are the owner's text; Igor's and Angela's come from the 2024 About page (paraphrased minimally).
export const team: TeamMember[] = [
  {
    id: 'boban', name: 'Boban', fullName: 'Boban Ilik', role: BOBAN_ROLE,
    bio: 'Boban Ilik has spent almost 10 years working across outreach, link-building, and SEO. Endlessly curious, he believes the best links still start with a real relationship, and that the boring parts of the job are the ones worth automating.',
    longBio: BOBAN_BIO,
    photo: '/team/boban.jpg', wpNames: ['Boban Ilik'],
  },
  {
    id: 'angela', name: 'Angela', fullName: 'Angela Ash', role: 'Content Editor',
    bio: '10+ years in the industry. Angela makes sure the content is compelling and actionable.',
    photo: '/team/angela.jpg', wpNames: ['Angela Ash'],
  },
  {
    id: 'igor', name: 'Igor', fullName: 'Igor Ristovski', role: 'Graphics & Web',
    bio: 'Graphic and web designer with eight years as a mentor and teacher in graphic design.',
    photo: '/team/igor.jpg', wpNames: ['Igor Ristovski'],
  },
];

/** Map a WordPress author display name to a team member (undefined for anyone else). */
export const memberForWpName = (name: string) => team.find((m) => m.wpNames.includes(name));

/** The five posts on the home page's "first-timer's path", in reading order (all live URLs). */
export const firstTimerPath = [
  { slug: 'product-market-fit', yeti: '/art/yeti-step-1-fit.png', summary: "Know whether anyone actually wants what you're building." },
  { slug: 'plg-saas', yeti: '/art/yeti-step-2-growth.png', summary: 'Pick how customers will find and buy your product.' },
  { slug: 'pros-cons-of-angel-investors-in-startup-funding', yeti: '/art/yeti-step-3-raise.png', summary: 'Decide whether to raise, and from whom.' },
  { slug: 'saas-metrics', yeti: '/art/yeti-step-4-metrics.png', summary: 'The handful of numbers that matter early on.' },
  { slug: 'ltv-to-cac-ratio', yeti: '/art/yeti-step-5-balance.png', summary: 'Check that each customer is worth what you pay to get them.' },
];
