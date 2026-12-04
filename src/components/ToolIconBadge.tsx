import React from 'react';
import {
  SiTypescript,
  SiNextdotjs,
  SiShadcnui,
  SiReact,
  SiTailwindcss,
  SiBootstrap,
  SiHtml5,
  SiCss,
  SiJavascript,
  SiVercel,
} from 'react-icons/si';
import {
  Database,
  Smartphone,
  Moon,
  Layers,
  Palette,
  SlidersHorizontal,
  RefreshCw,
  Code2,
} from 'lucide-react';

interface ToolIconBadgeProps {
  name: string;
  isDark: boolean;
}

type BadgeIconComponent = React.ComponentType<{
  size?: number | string;
  className?: string;
  style?: React.CSSProperties;
}>;

interface ToolMeta {
  match: string;
  label: string;
  Icon: BadgeIconComponent;
  colorDark: string;
  colorLight: string;
}

const TOOL_CATALOG: ToolMeta[] = [
  { match: 'typescript', label: 'TypeScript', Icon: SiTypescript, colorDark: '#3b82f6', colorLight: '#2563eb' },
  { match: 'next', label: 'Next.js', Icon: SiNextdotjs, colorDark: '#ffffff', colorLight: '#161619' },
  { match: 'shadcn', label: 'shadcn/ui', Icon: SiShadcnui, colorDark: '#ffffff', colorLight: '#161619' },
  { match: 'react 19', label: 'React 19', Icon: SiReact, colorDark: '#38bdf8', colorLight: '#0284c7' },
  { match: 'react', label: 'React', Icon: SiReact, colorDark: '#38bdf8', colorLight: '#0284c7' },
  { match: 'tailwind v4', label: 'Tailwind v4', Icon: SiTailwindcss, colorDark: '#22d3ee', colorLight: '#0891b2' },
  { match: 'tailwind', label: 'Tailwind CSS', Icon: SiTailwindcss, colorDark: '#22d3ee', colorLight: '#0891b2' },
  { match: 'tanstack', label: 'TanStack', Icon: RefreshCw, colorDark: '#f05246', colorLight: '#dc4438' },
  { match: 'bootstrap 5', label: 'Bootstrap 5', Icon: SiBootstrap, colorDark: '#f1f1ef', colorLight: '#161619' },
  { match: 'bootstrap', label: 'Bootstrap', Icon: SiBootstrap, colorDark: '#f1f1ef', colorLight: '#161619' },
  { match: 'html5', label: 'HTML5', Icon: SiHtml5, colorDark: '#f97316', colorLight: '#ea580c' },
  { match: 'html', label: 'HTML5', Icon: SiHtml5, colorDark: '#f97316', colorLight: '#ea580c' },
  { match: 'modern css', label: 'Modern CSS', Icon: SiCss, colorDark: '#38bdf8', colorLight: '#0284c7' },
  { match: 'css3', label: 'CSS3', Icon: SiCss, colorDark: '#38bdf8', colorLight: '#0284c7' },
  { match: 'css', label: 'CSS3', Icon: SiCss, colorDark: '#38bdf8', colorLight: '#0284c7' },
  { match: 'javascript', label: 'JavaScript', Icon: SiJavascript, colorDark: '#facc15', colorLight: '#ca8a04' },
  { match: 'vercel', label: 'Vercel', Icon: SiVercel, colorDark: '#ffffff', colorLight: '#161619' },
  { match: 'storage', label: 'Storage', Icon: Database, colorDark: '#34d399', colorLight: '#059669' },
  { match: 'state', label: 'State', Icon: Database, colorDark: '#34d399', colorLight: '#059669' },
  { match: 'responsive', label: 'Responsive', Icon: Smartphone, colorDark: '#f59e0b', colorLight: '#b45309' },
  { match: 'dark', label: 'Dark UI', Icon: Moon, colorDark: '#e2e8f0', colorLight: '#334155' },
  { match: 'glass', label: 'Glassmorphism', Icon: Layers, colorDark: '#7dd3fc', colorLight: '#0369a1' },
  { match: 'ui/ux', label: 'UI/UX', Icon: Palette, colorDark: '#f05246', colorLight: '#dc4438' },
  { match: 'ui', label: 'UI System', Icon: Palette, colorDark: '#f05246', colorLight: '#dc4438' },
  { match: 'filter', label: 'Filterable', Icon: SlidersHorizontal, colorDark: '#fbbf24', colorLight: '#b45309' },
];

function resolveToolMeta(name: string): {
  Icon: BadgeIconComponent;
  label: string;
  colorDark: string;
  colorLight: string;
} {
  const key = name.toLowerCase().trim();
  const found = TOOL_CATALOG.find((item) => key.includes(item.match));
  if (found) {
    return found;
  }
  return {
    Icon: Code2,
    label: name,
    colorDark: '#f1f1ef',
    colorLight: '#161619',
  };
}

export const ToolIconBadge: React.FC<ToolIconBadgeProps> = ({ name, isDark }) => {
  const { Icon, label, colorDark, colorLight } = resolveToolMeta(name);

  return (
    <span
      dir="ltr"
      title={label}
      className={`h-7 sm:h-8 px-2.5 rounded-none bg-transparent border inline-flex items-center gap-1.5 shrink-0 transition-colors duration-150 ${
        isDark
          ? 'border-white/20 text-[#f1f1ef] hover:border-white/45'
          : 'border-[#161619]/15 text-[#161619] hover:border-[#161619]/35'
      }`}
    >
      <Icon
        size={14}
        style={{ color: isDark ? colorDark : colorLight }}
        className="shrink-0"
      />
      <span className="font-mono text-[10.5px] sm:text-[11px] font-medium leading-none">
        {label}
      </span>
    </span>
  );
};

export default ToolIconBadge;
