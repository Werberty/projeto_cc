// Dados de contato FICTÍCIOS: troque pelos reais antes de publicar.
const whatsappNumber = "5500000000000"; // DDI + DDD + número, só dígitos
const whatsappMessage = "Olá! Gostaria de agendar um horário para o meu pet.";

export const siteConfig = {
  name: "Mundo Pet",
  description:
    "Banho e tosa, veterinário, hotel e loja para o seu pet, tudo em um só lugar.",
  phone: "(00) 00000-0000",
  address: "Rua Exemplo, 123, Centro",
  openingHours: ["Segunda a sexta: 8h às 18h", "Sábado: 8h às 13h"],
  whatsappUrl: `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`,
};
