import { SiteHeader } from "@/components/site-header"
import { Hero } from "@/components/hero"
import { Features } from "@/components/features"
import { LogoMarquee } from "@/components/logo-marquee"
import { Pricing } from "@/components/pricing"
import { AppverseFooter } from "@/components/appverse-footer"
import Script from "next/script"

export const dynamic = "force-static"

export default function Page() {
  const pricingStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPageElement",
    "@id": "https://webinbd.agency/#pricing",
    name: "Pricing Plans",
    description: "Web & Social Media pricing plans - Starter, Growth, and Premium packages for all business needs",
    url: "https://webinbd.agency/#pricing",
    mainEntity: {
      "@type": "PriceSpecification",
      name: "Web & Social Media Services",
      description: "Professional web development and social media management services with three pricing tiers",
      offers: [
        {
          "@type": "Offer",
          name: "Starter Plan",
          price: "299",
          priceCurrency: "USD",
          description: "Landing page or basic website with 2 revisions",
        },
        {
          "@type": "Offer",
          name: "Growth Plan",
          price: "699",
          priceCurrency: "USD",
          description: "Full website with auth & CMS, 4 revisions",
        },
        {
          "@type": "Offer",
          name: "Premium Plan",
          price: "1499",
          priceCurrency: "USD",
          description: "E-commerce or custom web app with unlimited revisions",
        },
      ],
    },
  }

  const pageStructuredData = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": "https://webinbd.agency/",
    name: "Webin | Websites & Social Media That Grow Your Brand",
    description:
      "From landing pages to full-scale web apps, Webin delivers fast, modern websites and social media management built to convert and grow your audience.",
    url: "https://webinbd.agency/",
    mainEntity: {
      "@type": "Organization",
      name: "Webin",
      url: "https://webinbd.agency",
      sameAs: [],
    },
    hasPart: [
      {
        "@type": "WebPageElement",
        "@id": "https://webinbd.agency/#pricing",
        name: "Pricing Section",
        url: "https://webinbd.agency/#pricing",
      },
    ],
  }

  return (
    <>
      <main className="min-h-[100dvh] text-white">
        <SiteHeader />
        <Hero />
        <Features />
        {/* <LogoMarquee /> */}
        <Pricing />
        <AppverseFooter />
      </main>

      <Script
        id="pricing-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pricingStructuredData),
        }}
      />

      <Script
        id="page-structured-data"
        type="application/ld+json"
        strategy="afterInteractive"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(pageStructuredData),
        }}
      />
    </>
  )
}