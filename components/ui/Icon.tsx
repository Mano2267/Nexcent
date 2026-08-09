import {
  Building2,
  CalendarDays,
  CreditCard,
  Handshake,
  UsersRound,
  type LucideProps,
} from "lucide-react";
import type { IconName } from "@/types";

const icons: Record<IconName, React.FC<LucideProps>> = {
  users: UsersRound,
  building: Building2,
  handshake: Handshake,
  calendar: CalendarDays,
  creditCard: CreditCard,
};

interface IconProps extends LucideProps {
  name: IconName;
}

export function Icon({ name, ...props }: IconProps) {
  const Component = icons[name];
  return <Component {...props} />;
}
