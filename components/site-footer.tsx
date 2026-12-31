import { siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand-soft px-6 py-8 text-center text-sm">
      <p>
        <strong>{siteConfig.name}</strong>: cuidado e carinho para o seu pet.
      </p>
    </footer>
  );
}
