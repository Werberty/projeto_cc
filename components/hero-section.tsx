import { WhatsappButton } from "@/components/whatsapp-button";

export function HeroSection() {
  return (
    <section
      aria-labelledby="titulo-inicio"
      className="mx-auto grid max-w-6xl items-center gap-12 px-6 py-16 md:grid-cols-2 md:py-24"
    >
      <div className="text-center md:text-left">
        <h1
          id="titulo-inicio"
          className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
        >
          Seu melhor amigo merece o melhor cuidado
        </h1>
        <p className="mt-6 text-lg text-pretty">
          Do banho à consulta, cuidamos do seu pet com carinho, para ele voltar
          para casa limpo, saudável e abanando o rabo.
        </p>
        <div className="mt-8 flex flex-col items-center gap-5 sm:flex-row sm:justify-center md:justify-start">
          <WhatsappButton />
          <a
            href="#servicos"
            className="rounded-sm font-semibold text-brand underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand"
          >
            Ver serviços
          </a>
        </div>
      </div>
      <div
        aria-hidden="true"
        className="mx-auto flex aspect-square w-full max-w-64 items-center justify-center rounded-full bg-brand-soft text-7xl sm:max-w-sm sm:text-9xl"
      >
        🐶🐱
      </div>
    </section>
  );
}
