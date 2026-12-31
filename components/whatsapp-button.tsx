import { siteConfig } from "@/lib/site-config";

export function WhatsappButton() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center justify-center rounded-full bg-brand px-7 py-3 font-semibold text-white transition-colors hover:bg-brand-dark focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
    >
      Agendar pelo WhatsApp
      <span className="sr-only"> (abre em nova aba)</span>
    </a>
  );
}
