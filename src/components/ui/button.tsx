import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";

type Variant = "primary" | "outline" | "ghost";

const variants: Record<Variant, string> = {
  primary:
    "bg-alarm text-paper hover:bg-alarm-bright shadow-[0_0_0_1px_rgba(226,35,26,0.4)] hover:shadow-[0_0_24px_rgba(226,35,26,0.45)]",
  outline:
    "border border-steel-light text-paper hover:border-alarm hover:text-alarm bg-transparent",
  ghost: "text-paper hover:text-alarm bg-transparent",
};

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-sm font-semibold uppercase tracking-wide transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-alarm";

export function Button({
  href,
  variant = "primary",
  children,
  className = "",
  onClick,
  type = "button",
}: {
  href?: string;
  variant?: Variant;
  children: ReactNode;
  className?: string;
  onClick?: () => void;
  type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
}) {
  const cls = `${baseClass} ${variants[variant]} ${className}`;

  if (href) {
    const isAnchor =
      href.startsWith("#") || href.startsWith("tel:") || href.startsWith("mailto:");
    if (isAnchor) {
      return (
        <a href={href} className={cls} onClick={onClick}>
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={cls} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} className={cls} onClick={onClick}>
      {children}
    </button>
  );
}
