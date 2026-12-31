const services = [
  {
    emoji: "🛁",
    title: "Banho e tosa",
    description: "Higiene completa e tosa adequada à raça e ao tipo de pelo.",
  },
  {
    emoji: "🩺",
    title: "Veterinário",
    description: "Consultas, vacinas e acompanhamento da saúde do seu pet.",
  },
  {
    emoji: "🏨",
    title: "Hotel",
    description: "Hospedagem confortável para quando você precisar viajar.",
  },
  {
    emoji: "🦴",
    title: "Loja",
    description: "Ração, petiscos, brinquedos e acessórios para o dia a dia.",
  },
];

export function ServicesSection() {
  return (
    <section
      id="servicos"
      aria-labelledby="titulo-servicos"
      className="scroll-mt-20 bg-brand-soft py-16 md:py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <h2 id="titulo-servicos" className="text-3xl font-bold tracking-tight">
          Nossos serviços
        </h2>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <li key={service.title} className="rounded-3xl bg-surface p-6">
              <span aria-hidden="true" className="text-4xl">
                {service.emoji}
              </span>
              <h3 className="mt-4 text-xl font-semibold">{service.title}</h3>
              <p className="mt-2">{service.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
