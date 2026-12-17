import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import {
  ADDRESS,
  GOOGLE_MAPS_PROFILE_URL,
  REVIEWS,
  SITE_URL,
} from "@/lib/site-data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title:
    "Gabriela Souza Nutricionista | Saúde da Mulher & Emagrecimento em Itajaí - SC",
  description:
    "Nutrição clínica feminina em Santa Regina, Itajaí - SC. Saúde da mulher, menopausa, suporte a canetas emagrecedoras, saúde intestinal, bioimpedância e cardápio personalizado conforme seus exames.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Gabriela Souza Nutricionista",
    title:
      "Gabriela Souza Nutricionista | Saúde da Mulher & Emagrecimento em Itajaí - SC",
    description:
      "Aprenda a comer o que seu corpo precisa e emagreça com saúde. Atendimento personalizado com bioimpedância e análise de exames em Itajaí - SC.",
    images: [
      {
        url: "/images/hero-desktop.jpg",
        width: 1344,
        height: 756,
        alt: "Consultório Gabriela Souza Nutricionista em Itajaí - SC",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Gabriela Souza Nutricionista | Saúde da Mulher & Emagrecimento em Itajaí - SC",
    description:
      "Nutrição clínica realista baseada em exames e bioimpedância. Atendimento de segunda a sexta, das 09h00 às 21h00 em Itajaí - SC.",
    images: ["/images/hero-desktop.jpg"],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": ["MedicalBusiness", "LocalBusiness"],
  name: "Gabriela Souza Nutricionista",
  description:
    "Nutrição clínica feminina em Itajaí - SC: saúde da mulher, menopausa, suporte nutricional a canetas emagrecedoras, saúde intestinal, emagrecimento sustentável, exame de bioimpedância e análise de exames de sangue.",
  url: SITE_URL,
  image: `${SITE_URL}/images/hero-desktop.jpg`,
  telephone: "+55-47-99743-2863",
  priceRange: "$$",
  medicalSpecialty: "DietNutrition",
  hasMap: GOOGLE_MAPS_PROFILE_URL,
  address: {
    "@type": "PostalAddress",
    streetAddress: ADDRESS.street,
    addressLocality: ADDRESS.city,
    addressRegion: ADDRESS.state,
    postalCode: ADDRESS.zip,
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "City",
    name: "Itajaí",
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "09:00",
      closes: "21:00",
    },
  ],
  paymentAccepted:
    "Cartão de crédito, cartão de débito, pagamento por aproximação (NFC)",
  amenityFeature: [
    {
      "@type": "LocationFeatureSpecification",
      name: "Estacionamento acessível para cadeirantes",
      value: true,
    },
    {
      "@type": "LocationFeatureSpecification",
      name: "Banheiro no local",
      value: true,
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "5.0",
    reviewCount: "5",
    bestRating: "5",
  },
  review: REVIEWS.map((item) => ({
    "@type": "Review",
    reviewBody: item.quote,
    datePublished: "2026-04-01",
    reviewRating: {
      "@type": "Rating",
      ratingValue: String(item.rating),
      bestRating: "5",
    },
    author: {
      "@type": "Person",
      name: "Paciente verificada",
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${cormorant.variable} ${jakarta.variable}`}
    >
      <body className="font-sans antialiased bg-obsidian text-ink-light">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
        <div className="grain-overlay" aria-hidden="true" />
      </body>
    </html>
  );
}
