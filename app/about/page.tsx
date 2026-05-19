// app/about/page.tsx
import { AppverseFooter } from "@/components/appverse-footer";
import { SiteHeader } from "@/components/site-header";
import React from "react";

export default function AboutPage() {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Webin",
    url: "https://webinbd.agency",
    description:
      "Webin is a web development and social media agency based in Narayanganj, Bangladesh, serving local and international clients.",
    sameAs: [],
    address: {
      "@type": "PostalAddress",
      addressLocality: "Narayanganj",
      addressRegion: "Dhaka",
      addressCountry: "BD",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+8801794016749",
        contactType: "customer service",
        email: "webinbd.agency@gmail.com",
      },
    ],
    areaServed: [
      { "@type": "Place", name: "Bangladesh" },
      { "@type": "Place", name: "Worldwide" },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(schemaData),
        }}
      />

      {/* Hero */}
      <SiteHeader/>
      <section className="relative bg-black text-white py-20 px-6 md:px-12 lg:px-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-6">
          About Webin
        </h1>
        <p className="text-lg md:text-xl max-w-2xl mx-auto opacity-80">
          We build websites that convert and manage socials that grow your brand.
        </p>
      </section>

      {/* Feature Grid */}
      <section className="py-16 bg-neutral-900 text-white px-6 md:px-12 lg:px-20">
        <div className="grid gap-12 md:grid-cols-3">
          {[
            {
              title: "Web Development",
              desc: "From landing pages to full e-commerce stores — fast, modern, and built to convert.",
            },
            {
              title: "Social Media Management",
              desc: "We handle your content, posting schedule, and growth across platforms so you don't have to.",
            },
            {
              title: "Mobile Responsive Design",
              desc: "Every site we build looks and works perfectly on any screen size.",
            },
            {
              title: "SEO-Optimized Builds",
              desc: "Websites structured to rank on Google and bring in organic traffic.",
            },
            {
              title: "Collaborative Workflow",
              desc: "We keep you in the loop with previews and approvals before anything goes live.",
            },
            {
              title: "Affordable & Transparent",
              desc: "Clear pricing, no hidden fees, and packages built for businesses of all sizes.",
            },
          ].map((feature, index) => (
            <div
              key={index}
              className="bg-neutral-800 p-6 rounded-2xl shadow-lg hover:scale-105 transform transition-all duration-300"
            >
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="opacity-80">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-black text-center text-white px-6">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">
          Ready to grow your brand?
        </h2>
        <p className="text-lg opacity-80 mb-8">
          Let Webin build your online presence the right way.
        </p>
        
          <a href={`https://wa.me/8801794016749?text=${encodeURIComponent("Hey Webin, I'd like to discuss a project!")}`}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-lime-400 text-black px-6 py-3 rounded-full font-semibold hover:bg-lime-300 transition-all"
        >
          Get in Touch
        </a>
      </section>
      <AppverseFooter/>
    </>
  );
}