import {
  Archive,
  BarChart3,
  Bell,
  Bookmark,
  Building2,
  CalendarClock,
  Camera,
  Clapperboard,
  Compass,
  EyeOff,
  FileText,
  Handshake,
  Heart,
  HelpCircle,
  Home,
  Layers,
  MessageCircle,
  MessageSquare,
  Play,
  Quote,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  UserRound,
  Users,
  Video,
  Zap,
  type LucideIcon,
} from "lucide-react";

const MAP: Record<string, LucideIcon> = {
  home: Home,
  users: Users,
  "message-circle": MessageCircle,
  messages: MessageCircle,
  "message-square": MessageSquare,
  clapperboard: Clapperboard,
  user: User,
  "user-round": UserRound,
  bell: Bell,
  bookmark: Bookmark,
  star: Star,
  layers: Layers,
  "file-text": FileText,
  video: Video,
  camera: Camera,
  building: Building2,
  quote: Quote,
  handshake: Handshake,
  "bar-chart": BarChart3,
  settings: Settings,
  "help-circle": HelpCircle,
  archive: Archive,
  "eye-off": EyeOff,
  sparkles: Sparkles,
  "calendar-clock": CalendarClock,
  "shield-check": ShieldCheck,
  heart: Heart,
  play: Play,
  compass: Compass,
  zap: Zap,
};

export function Icon({
  name,
  className = "h-5 w-5",
  strokeWidth = 1.7,
}: {
  name: string;
  className?: string;
  strokeWidth?: number;
}) {
  const Cmp = MAP[name] ?? Sparkles;
  return <Cmp className={className} strokeWidth={strokeWidth} />;
}
