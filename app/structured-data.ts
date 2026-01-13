export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "RevOrgs",
  description: "Профессиональная команда, специализирующаяся на создании решений, которые приносят измеримые бизнес-результаты",
  url: "https://revorgs.com",
  logo: "https://revorgs.com/logo.png",
  contactPoint: {
    "@type": "ContactPoint",
    telephone: "+1-555-123-4567",
    contactType: "customer service",
    email: "hello@revorgs.com",
    areaServed: "Worldwide",
    availableLanguage: ["Russian", "English"]
  },
  sameAs: [
    "https://twitter.com/revorgs",
    "https://linkedin.com/company/revorgs",
    "https://github.com/revorgs"
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "RevOrgs",
  url: "https://revorgs.com",
  description: "Профессиональные решения для роста вашего бизнеса",
  publisher: {
    "@type": "Organization",
    name: "RevOrgs"
  }
};

export const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  serviceType: "Freelance Services",
  provider: {
    "@type": "Organization",
    name: "RevOrgs"
  },
  areaServed: {
    "@type": "Place",
    name: "Worldwide"
  },
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "RevOrgs Services",
    itemListElement: [
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Web Development"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "UI/UX Design"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Branding"
        }
      },
      {
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: "Digital Marketing"
        }
      }
    ]
  }
};
