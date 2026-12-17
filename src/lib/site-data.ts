export const SITE_URL = "https://gabriela-souza-nutricionista.vercel.app";

export const WHATSAPP_NUMBER = "5547997432863";
export const PHONE_DISPLAY = "(47) 99743-2863";
export const PHONE_HREF = "tel:+5547997432863";

export const WHATSAPP_DEFAULT_URL =
  "https://wa.me/5547997432863?text=Ol%C3%A1%2C+Gabriela%21+Vim+pelo+seu+site+e+gostaria+de+agendar+uma+consulta+nutricional.";

export function buildWhatsAppUrl(specialtyTitle: string): string {
  const message = `Olá, Gabriela! Vim pelo seu site e gostaria de agendar uma consulta com foco em ${specialtyTitle}.`;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const ADDRESS = {
  street: "Av. Marcos Aurélio Seara, 805",
  neighborhood: "Santa Regina",
  city: "Itajaí",
  state: "SC",
  zip: "88317-545",
  full: "Av. Marcos Aurélio Seara, 805 – Santa Regina, Itajaí – SC, CEP 88317-545",
} as const;

export const GOOGLE_MAPS_PROFILE_URL =
  "https://www.google.com/maps/search/?api=1&query=Gabriela+Souza+Nutricionista+Av.+Marcos+Aur%C3%A9lio+Seara+805+Santa+Regina+Itaja%C3%AD+SC+88317-545";

export const GOOGLE_MAPS_DIRECTIONS_URL =
  "https://www.google.com/maps/dir/?api=1&destination=Av.+Marcos+Aur%C3%A9lio+Seara%2C+805+-+Santa+Regina%2C+Itaja%C3%AD+-+SC%2C+88317-545";

export const GOOGLE_MAPS_EMBED_URL =
  "https://maps.google.com/maps?q=Av.%20Marcos%20Aur%C3%A9lio%20Seara%2C%20805%2C%20Santa%20Regina%2C%20Itaja%C3%AD%20-%20SC%2C%2088317-545&t=&z=15&ie=UTF8&iwloc=&output=embed";

export const HOURS_LABEL = "Segunda a sexta-feira, das 09h00 às 21h00";
export const HOURS_NOTE = "Atendimento mediante agendamento prévio";

export interface NavLink {
  label: string;
  href: string;
}

export const NAV_LINKS: readonly NavLink[] = [
  { label: "ESPECIALIDADES", href: "#especialidades" },
  { label: "MÉTODO", href: "#metodo" },
  { label: "CONSULTA", href: "#consulta" },
  { label: "AVALIAÇÕES", href: "#avaliacoes" },
  { label: "CONTATO", href: "#contato" },
];

export interface HeroPillar {
  id: string;
  title: string;
  subtitle: string;
  icon: "star" | "activity" | "heart" | "clock";
}

export const HERO_PILLARS: readonly HeroPillar[] = [
  {
    id: "google",
    title: "Nota 5,0 ★ no Google",
    subtitle: "Atendimento atencioso e realista",
    icon: "star",
  },
  {
    id: "bioimpedancia",
    title: "Bioimpedância & Exames",
    subtitle: "Cardápio feito sob medida para você",
    icon: "activity",
  },
  {
    id: "mulher",
    title: "Saúde da Mulher",
    subtitle: "Menopausa, intestino e canetas emagrecedoras",
    icon: "heart",
  },
  {
    id: "horario",
    title: "Horário Estendido",
    subtitle: "Seg a Sex, 09h00 às 21h00 com hora marcada",
    icon: "clock",
  },
];

export interface SpecialtyItem {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly string[];
  image: string;
  imageAlt: string;
  featured?: boolean;
  harmonize?: boolean;
}

export const SPECIALTIES: readonly SpecialtyItem[] = [
  {
    id: "mulher",
    number: "01",
    shortLabel: "Saúde da Mulher",
    title: "Saúde da Mulher & Cuidados na Menopausa",
    subtitle: "Equilíbrio hormonal, energia e bem-estar em cada fase.",
    description:
      "Estratégias alimentares personalizadas para aliviar sintomas do climatério e da menopausa, cuidar da composição corporal e preservar disposição no dia a dia.",
    highlights: [
      "Estratégias nutricionais para climatério e menopausa",
      "Ajuste de micronutrientes conforme exames laboratoriais",
      "Foco em energia, sono, saciedade e qualidade de vida",
    ],
    image: "/images/nutri-mulher.jpg",
    imageAlt:
      "Mulher em momento de calma tomando chá natural junto à janela com luz da manhã",
    featured: true,
    harmonize: true,
  },
  {
    id: "canetas",
    number: "02",
    shortLabel: "Canetas Emagrecedoras",
    title: "Suporte Nutricional a Canetas Emagrecedoras",
    subtitle: "Potencialize resultados, preserve massa magra e reduza desconfortos.",
    description:
      "Manejo clínico alimentar estruturado para quem utiliza medicações injetáveis de controle metabólico, priorizando aporte proteico, hidratação e conforto digestivo.",
    highlights: [
      "Preservação de massa muscular durante a perda de peso",
      "Condutas alimentares para reduzir náuseas e efeitos colaterais",
      "Transição segura para manutenção sustentável dos resultados",
    ],
    image: "/images/nutri-canetas.jpg",
    imageAlt:
      "Prato nutritivo com salmão, ovo, abacate e sementes em mesa de travertino sob luz natural",
    featured: true,
  },
  {
    id: "intestinal",
    number: "03",
    shortLabel: "Saúde Intestinal",
    title: "Saúde Intestinal",
    subtitle: "Reequilíbrio digestivo, absorção de nutrientes e imunidade.",
    description:
      "Investigação cuidadosa de sintomas como estufamento, constipação ou sensibilidades alimentares, com ajustes graduais para restaurar o funcionamento intestinal.",
    highlights: [
      "Mapeamento de gatilhos digestivos na sua rotina atual",
      "Modulação de fibras, fermentáveis e hidratação individualizada",
      "Mais leveza abdominal, disposição e regularidade",
    ],
    image: "/images/nutri-intestinal.jpg",
    imageAlt:
      "Tigela artesanal com iogurte natural, frutas vermelhas, kiwi e sementes",
    harmonize: true,
  },
  {
    id: "emagrecimento",
    number: "04",
    shortLabel: "Emagrecimento",
    title: "Emagrecimento & Qualidade de Vida",
    subtitle: "Reeducação alimentar realista, sem restrições extremas.",
    description:
      "Você aprende a comer o que seu corpo precisa dentro da sua rotina de trabalho e família, construindo um emagrecimento saudável que se sustenta a longo prazo.",
    highlights: [
      "Cardápio prático com alimentos acessíveis do seu cotidiano",
      "Autonomia para refeições fora de casa e fins de semana",
      "Resultados consistentes sem terrorismo nutricional",
    ],
    image: "/images/nutri-cardapio.jpg",
    imageAlt:
      "Refeição equilibrada e colorida com proteína, vegetais assados, folhas e grãos em mesa de madeira",
  },
  {
    id: "bioimpedancia",
    number: "05",
    shortLabel: "Bioimpedância & Exames",
    title: "Bioimpedância & Análise de Exames de Sangue",
    subtitle: "Diagnóstico preciso em consultório para prescrição sob medida.",
    description:
      "Avaliação detalhada da composição corporal por bioimpedância aliada à interpretação minuciosa dos seus exames de sangue para nortear cada decisão do plano.",
    highlights: [
      "Acompanhamento real de massa magra, gordura e hidratação",
      "Leitura clínica de marcadores metabólicos, vitaminas e hormônios",
      "Cardápio 100% alinhado às necessidades do seu organismo",
    ],
    image: "/images/nutri-bioimpedancia.jpg",
    imageAlt:
      "Consultório acolhedor e elegante com poltrona clara, luz natural e vegetação verde",
    harmonize: true,
  },
];

export interface MethodPillar {
  number: string;
  title: string;
  description: string;
}

export const METHOD_PILLARS: readonly MethodPillar[] = [
  {
    number: "01",
    title: "Avaliação Completa em Consultório",
    description:
      "Exame de bioimpedância para entender sua composição corporal real além do número isolado da balança.",
  },
  {
    number: "02",
    title: "Análise de Exames de Sangue",
    description:
      "Interpretação laboratorial para ajustar nutrientes, deficiências e estratégias metabólicas com precisão.",
  },
  {
    number: "03",
    title: "Cardápio Personalizado",
    description:
      "Plano alimentar fácil de seguir, montado de acordo com seus exames, horários, preferências e objetivos.",
  },
  {
    number: "04",
    title: "Sem Restrições Extremas",
    description:
      "Você aprende a comer o que seu corpo precisa com leveza, autonomia e resultado sustentável.",
  },
];

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: readonly ProcessStep[] = [
  {
    number: "01",
    title: "Agendamento pelo WhatsApp",
    description:
      "Escolha o melhor horário entre segunda e sexta-feira, das 09h00 às 21h00, com atendimento direto para marcar sua consulta.",
  },
  {
    number: "02",
    title: "Consulta Completa & Bioimpedância",
    description:
      "Escuta atenciosa da sua rotina, histórico de saúde e avaliação da composição corporal por bioimpedância em consultório.",
  },
  {
    number: "03",
    title: "Análise de Exames & Plano Personalizado",
    description:
      "Integração dos seus exames de sangue à prescrição de um cardápio claro, realista e adaptado às suas metas.",
  },
  {
    number: "04",
    title: "Acompanhamento & Ajustes na Rotina",
    description:
      "Evolução contínua com ajustes estratégicos para consolidar hábitos, preservar massa magra e manter qualidade de vida.",
  },
];

export interface ReviewItem {
  id: string;
  quote: string;
  authorLabel: string;
  dateLabel: string;
  rating: number;
}

export const REVIEWS: readonly ReviewItem[] = [
  {
    id: "review-1",
    quote:
      "Excelente nutricionista! Atendimento super atencioso e personalizado, respeitando minha rotina e objetivos. Explica tudo com clareza e monta um plano alimentar fácil de seguir!!!",
    authorLabel: "Paciente verificada • Google",
    dateLabel: "Abril de 2026",
    rating: 5,
  },
  {
    id: "review-2",
    quote:
      "É super realista, fez uma consulta completa dentro da minha realidade, eu amei.",
    authorLabel: "Paciente verificada • Google",
    dateLabel: "Abril de 2026",
    rating: 5,
  },
];

export interface FacilityFeature {
  label: string;
  icon: "calendar" | "accessibility" | "check" | "card";
}

export const FACILITY_FEATURES: readonly FacilityFeature[] = [
  { label: "Agendamento prévio", icon: "calendar" },
  { label: "Estacionamento acessível para cadeirantes", icon: "accessibility" },
  { label: "Banheiro no local", icon: "check" },
  { label: "Crédito, débito e aproximação (NFC)", icon: "card" },
];
