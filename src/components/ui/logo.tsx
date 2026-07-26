import Link from "next/link";
import { ShieldCutIcon } from "./icons";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      href="#start"
      className={`inline-flex items-center gap-2.5 text-paper ${className}`}
      aria-label="FIRE CUT — strona główna"
    >
      <ShieldCutIcon className="h-8 w-8 shrink-0" />
      <span className="font-display text-lg font-bold uppercase leading-none tracking-tight">
        Fire<span className="text-alarm">/</span>Cut
      </span>
    </Link>
  );
}
