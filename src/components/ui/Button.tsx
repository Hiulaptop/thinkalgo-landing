import type { IconName } from "@/content/types";
import { Icon } from "./Icon";

type Variant = "primary" | "zalo" | "ghost";
const cls: Record<Variant, string> = { primary: "btn", zalo: "btn btn-zalo", ghost: "btn btn-ghost" };

interface Common { variant?: Variant; icon?: IconName; className?: string; children: React.ReactNode }

export function Button(props: Common & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  const { variant = "primary", icon, className = "", children, ...rest } = props;
  return (
    <button className={`${cls[variant]} ${className}`} {...rest}>
      {icon && <Icon name={icon} size={22} />}
      {children}
    </button>
  );
}

export function LinkButton(props: Common & Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, "children"> & { href: string }) {
  const { variant = "primary", icon, className = "", children, ...rest } = props;
  return (
    <a className={`${cls[variant]} ${className}`} {...rest}>
      {icon && <Icon name={icon} size={22} />}
      {children}
    </a>
  );
}
