import {
  Bot,
  CircleX,
  Cloud,
  Factory,
  FileText,
  Goal,
  GitPullRequest,
  History,
  KeyRound,
  Layers,
  LayoutDashboard,
  Lightbulb,
  Mail,
  Map,
  Merge,
  Plug,
  Rocket,
  Scale,
  Settings2,
  Shapes,
  SquareTerminal,
  User,
  Waypoints,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import type { ComponentType, SVGProps } from 'react';
import { brands, type Brand } from '@/lib/brands';
import { OpenAILogo, VSCodeLogo } from './brand-logos';

const symbols: Record<string, LucideIcon> = {
  account: User,
  agent: Bot,
  captures: Lightbulb,
  changelog: Rocket,
  cloud: Cloud,
  concepts: Shapes,
  connect: Plug,
  dashboard: LayoutDashboard,
  decisions: Scale,
  documents: FileText,
  errors: CircleX,
  factory: Factory,
  goal: Goal,
  key: KeyRound,
  mail: Mail,
  map: Map,
  overlap: Merge,
  queue: Layers,
  recall: History,
  review: GitPullRequest,
  settings: Settings2,
  start: Zap,
  terminal: SquareTerminal,
  topics: Waypoints,
};

const logos: Record<string, ComponentType<SVGProps<SVGSVGElement>>> = {
  openai: OpenAILogo,
  vscode: VSCodeLogo,
};

const brandPaths: Record<string, Brand> = brands;

/** A symbol (`map`), the Rendip logo (`rendip`) or a company logo (`redis`). An unknown name fails the build. */
export function Icon({ name, className }: { name: string; className?: string }) {
  if (name === 'rendip') {
    return <Image src="/logo.png" alt="" width={24} height={24} unoptimized className={className} />;
  }

  const Symbol = symbols[name];
  if (Symbol) return <Symbol aria-hidden className={className} />;

  const Logo = logos[name];
  if (Logo) return <Logo aria-hidden className={className} />;

  const brand = brandPaths[name];
  if (!brand) throw new Error(`Unknown icon: ${name}`);

  return (
    <svg aria-hidden viewBox="0 0 24 24" fill={brand.color ?? 'currentColor'} className={className}>
      <path d={brand.path} />
    </svg>
  );
}
