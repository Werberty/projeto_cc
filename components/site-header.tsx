import { siteConfig } from "@/lib/site-config";

const links = [
  { href: "#servicos", label: "Serviços" },
  { href: "#diferenciais", label: "Diferenciais" },
  { href: "#contato", label: "Contato" },
];

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-10 border-b border-brand-soft bg-background">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-3 sm:flex-row sm:py-4">
        <p className="text-xl font-bold">
          <span aria-hidden="true">🐾 </span>
          {siteConfig.name}
        </p>
        <nav aria-label="Principal">
          <ul className="flex gap-5 text-sm font-medium sm:gap-8 sm:text-base">
            {links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="rounded-sm transition-colors hover:text-brand focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
