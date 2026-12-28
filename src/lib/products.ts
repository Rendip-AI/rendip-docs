export type Product = {
  name: string;
  /** Its overview page. */
  href: string;
  icon: string;
  description: string;
  available: boolean;
  /** A picture from `public`, one per theme: `<picture>-light.png` and `<picture>-dark.png`. */
  picture?: string;
};

/** Every Rendip product, in the order the home page shows them. The first one gets the wide card. */
export const products: Product[] = [
  {
    name: 'Rendip Factory',
    href: '/factory',
    icon: 'factory',
    description: 'Give a goal to a team of coding agents. See the plan, every decision with its reason, and the moment two agents touch the same file.',
    available: false,
    picture: '/factory/running',
  },
  {
    name: 'Memory',
    href: '/memory',
    icon: 'topics',
    description: 'Keeps the ideas and decisions from your work with AI tools, grouped by topic.',
    available: true,
  },
  {
    name: 'rendip-walpole',
    href: '/rendip-walpole',
    icon: 'rendip',
    description: 'The command line tool. It maps your repository and saves what you decide.',
    available: true,
  },
];
