import { AI_DISCLOSURE_TEXT } from "@/data/agent-conversation";
import { Icon } from "@/components/ui/icons";

export function AiDisclosureBanner() {
  return (
    <div className="flex items-start gap-2 border-b border-steel bg-graphite px-4 py-2.5 text-[11px] leading-snug text-mist-dim">
      <Icon name="shield" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-alarm" />
      {AI_DISCLOSURE_TEXT}
    </div>
  );
}
