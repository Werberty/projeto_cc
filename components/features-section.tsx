const features = [
  {
    emoji: "🧡",
    title: "Carinho de verdade",
    description: "Cada pet é atendido com calma, no ritmo dele.",
  },
  {
    emoji: "🏡",
    title: "Tudo em um só lugar",
    description: "Higiene, saúde, hospedagem e compras no mesmo endereço.",
  },
  {
    emoji: "💬",
    title: "Agendamento fácil",
    description: "Marque um horário com uma mensagem no WhatsApp.",
  },
];

export function FeaturesSection() {
  return (
    <section
      id="diferenciais"
      aria-labelledby="titulo-diferenciais"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 md:py-20"
    >
      <h2
        id="titulo-diferenciais"
        className="text-3xl font-bold tracking-tight"
      >
        Por que escolher a gente
      </h2>
      <ul className="mt-10 grid gap-10 md:grid-cols-3">
        {features.map((feature) => (
          <li key={feature.title} className="flex gap-4">
            <span aria-hidden="true" className="text-3xl">
              {feature.emoji}
            </span>
            <div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
              <p className="mt-2">{feature.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
