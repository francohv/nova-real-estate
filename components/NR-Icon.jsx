import {
  Home,
  KeyRound,
  Calculator,
  TrendingUp,
  Building2,
  Handshake,
  BadgeCheck,
  UserRound,
  LineChart,
  Route,
  MapPin,
  ShieldCheck,
} from "lucide-react";

const ICONS = {
  Home,
  KeyRound,
  Calculator,
  TrendingUp,
  Building2,
  Handshake,
  BadgeCheck,
  UserRound,
  LineChart,
  Route,
  MapPin,
  ShieldCheck,
};

export default function NRIcon({ name, className = "h-5 w-5" }) {
  const Cmp = ICONS[name] || Home;
  return <Cmp className={className} strokeWidth={1.7} aria-hidden="true" />;
}
