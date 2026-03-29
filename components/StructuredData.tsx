export default function StructuredData() {
  const personSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Jun Gu",
    jobTitle: "Software Engineer & Founder",
    url: "https://dokos.dev",
    sameAs: [
      "https://x.com/kossssss888",
      "https://github.com/ko-syun",
    ],
    worksFor: {
      "@type": "Organization",
      name: "KoS LLC",
      alternateName: "合同会社KoS",
      url: "https://dokos.dev",
    },
    knowsAbout: [
      "AI Agents",
      "Large Language Models",
      "Multi-Agent Systems",
      "React Native",
      "TypeScript",
      "Next.js",
      "Full Stack Development",
      "Mobile App Development",
      "LLM Orchestration",
      "RAG Systems",
    ],
    address: {
      "@type": "PostalAddress",
      addressCountry: "JP",
    },
  };

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "KoS LLC",
    alternateName: "合同会社KoS",
    url: "https://dokos.dev",
    founder: { "@type": "Person", name: "Jun Gu" },
    foundingDate: "2024",
    address: { "@type": "PostalAddress", addressCountry: "JP" },
    description:
      "Software development and AI consulting company based in Japan. Specializing in AI agents, multi-agent systems, LLM integration, and mobile/web app development.",
    knowsAbout: [
      "AI Development",
      "Software Engineering",
      "Mobile Apps",
      "Web Development",
      "AI Consulting",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "jun.gu@dokos.dev",
      contactType: "business inquiries",
    },
  };

  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Jun Gu | KoS LLC",
    url: "https://dokos.dev",
    description:
      "Portfolio and corporate site of Jun Gu, founder of KoS LLC. AI-powered software development.",
    inLanguage: ["en", "ja", "zh-Hans"],
    author: { "@type": "Person", name: "Jun Gu" },
  };

  const atsusamuSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Atsusamu (あつさむ)",
    applicationCategory: "WeatherApplication",
    operatingSystem: "iOS",
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    description:
      "AI-powered weather app that suggests daily outfits based on feels-like temperature and personal cold/heat sensitivity.",
    url: "https://apps.apple.com/jp/app/%E3%81%82%E3%81%A4%E3%81%95%E3%82%80/id6758752165",
    author: { "@type": "Person", name: "Jun Gu" },
  };

  const thoughtArticulatorSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "Thought Articulator",
    applicationCategory: "ProductivityApplication",
    operatingSystem: "Web",
    description:
      "AI-powered journaling app that helps articulate thoughts through conversational prompts.",
    url: "https://thoughtartic.xyz/",
    author: { "@type": "Person", name: "Jun Gu" },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(atsusamuSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(thoughtArticulatorSchema),
        }}
      />
    </>
  );
}
