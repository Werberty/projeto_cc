import { WhatsappButton } from "@/components/whatsapp-button";
import { siteConfig } from "@/lib/site-config";

export function ContactSection() {
  return (
    <section
      id="contato"
      aria-labelledby="titulo-contato"
      className="mx-auto w-full max-w-6xl scroll-mt-20 px-6 pb-16 md:pb-20"
    >
      <div className="grid gap-10 rounded-3xl bg-surface p-8 md:grid-cols-2 md:p-12">
        <div>
          <h2 id="titulo-contato" className="text-3xl font-bold tracking-tight">
            Venha nos visitar
          </h2>
          <p className="mt-4 mb-8">
            Chame no WhatsApp para agendar ou tirar dúvidas.
          </p>
          <WhatsappButton />
        </div>
        <dl className="grid gap-6">
          <div>
            <dt className="font-semibold">Endereço</dt>
            <dd className="mt-1">{siteConfig.address}</dd>
          </div>
          <div>
            <dt className="font-semibold">Horário</dt>
            {siteConfig.openingHours.map((hours) => (
              <dd key={hours} className="mt-1">
                {hours}
              </dd>
            ))}
          </div>
          <div>
            <dt className="font-semibold">Telefone</dt>
            <dd className="mt-1">{siteConfig.phone}</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
