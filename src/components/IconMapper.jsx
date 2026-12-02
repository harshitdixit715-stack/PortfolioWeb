import {
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Braces,
  Brain,
  Code,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  GitBranch,
  Github,
  Layers,
  Linkedin,
  Network,
  Server,
  Sparkles,
  Terminal,
  Trophy,
  Wrench,
} from 'lucide-react';

const ICON_MAP = {
  Award,
  BadgeCheck,
  BarChart3,
  BookOpen,
  Braces,
  Brain,
  Code,
  Code2,
  Cpu,
  Database,
  FolderGit2,
  GitBranch,
  Github,
  Layers,
  Linkedin,
  Network,
  Server,
  Sparkles,
  Terminal,
  Trophy,
  Wrench,
};

export default function IconMapper({ name, className = 'h-5 w-5', ...props }) {
  const IconComponent = ICON_MAP[name] || Code2;
  return <IconComponent className={className} aria-hidden="true" {...props} />;
}
