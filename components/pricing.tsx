"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { CheckCircle2 } from "lucide-react"

type Currency = "BDT" | "USD"

const ACCENT = "#a3e635"

const PRICES: Record<Currency, { starter: string; growth: string; premium: string }> = {
  BDT: { starter: "৳8,000", growth: "৳20,000", premium: "৳45,000" },
  USD: { starter: "$75", growth: "$185", premium: "$420" },
}

const WA_NUMBER = "8801794016749"

function waLink(plan: string) {
  const msg = `Hey Webin, I'd like to purchase your ${plan} package!`
  return `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`
}

function guessLocalCurrency(): Currency {
  const tz = typeof Intl !== "undefined" ? Intl.DateTimeFormat().resolvedOptions().timeZone : ""
  if (/(Dhaka)/i.test(tz)) return "BDT"
  return "USD"
}

function FeatureItem({ text }: { text: string }) {
  return (
    <li className="flex items-start gap-1.5">
      <CheckCircle2 className="mt-0.5 h-3 w-3 shrink-0" style={{ color: ACCENT }} />
      <span className="text-xs text-neutral-300">{text}</span>
    </li>
  )
}

function SectionLabel({ label }: { label: string }) {
  return (
    <p className="mt-2 mb-1 text-[9px] font-medium uppercase tracking-widest text-neutral-500">{label}</p>
  )
}
export function Pricing() {
  const [currency, setCurrency] = useState<Currency>("USD")

  useEffect(() => {
    setCurrency(guessLocalCurrency())
  }, [])

  return (
    <section id="pricing" className="text-white">
      <div className="container mx-auto px-4 py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <div
            className="mx-auto mb-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-medium text-white"
            style={{ backgroundColor: "rgba(0,0,0,0.6)", border: `1px solid ${ACCENT}` }}
          >
            Our Pricing and Packages
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight sm:text-5xl">Our Pricing.</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-neutral-300">
            No hidden fees. Just results that grow your business.
          </p>

          {/* Currency Toggle */}
          <div className="mt-6 flex justify-center gap-2">
            <button
              onClick={() => setCurrency("BDT")}
              className={`rounded-full px-4 py-1 text-xs font-medium border transition-all ${
                currency === "BDT" ? "bg-lime-400 text-black border-lime-400" : "border-white/20 text-white"
              }`}
            >
              ৳ BDT
            </button>
            <button
              onClick={() => setCurrency("USD")}
              className={`rounded-full px-4 py-1 text-xs font-medium border transition-all ${
                currency === "USD" ? "bg-lime-400 text-black border-lime-400" : "border-white/20 text-white"
              }`}
            >
              $ USD
            </button>
          </div>
        </div>

       <div className="mt-10 grid gap-6 lg:grid-cols-3 items-start max-w-5xl mx-auto">

          {/* Starter */}
          <Card className="relative overflow-hidden rounded-2xl liquid-glass shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
            <CardHeader className="space-y-1 pb-2 pt-4">
              <p className="text-sm text-neutral-400">Starter</p>
              <p className="text-2xl font-bold  text-white">{PRICES[currency].starter}</p>
              <p className="text-xs text-neutral-400">one-time</p>
            </CardHeader>
            <CardContent className="pt-0 pb-2">
              <SectionLabel label="Website" />
              <ul className="grid gap-2">
                {["Landing page or simple site", "Mobile responsive design", "Up to 3 pages", "Contact form included", "Delivered in 7 days", "2 revisions"].map((f, i) => (
                  <FeatureItem key={i} text={f} />
                ))}
              </ul>
              <SectionLabel label="Social Media" />
              <ul className="grid gap-2">
                {["Social profile setup (1 platform)", "5 content posts"].map((f, i) => (
                  <FeatureItem key={i} text={f} />
                ))}
              </ul>
              <Button
                asChild
                className="mt-6 w-full rounded-full border border-white/20 bg-transparent text-white hover:bg-white/10"
              >
                <a href={waLink("Starter")} target="_blank" rel="noopener noreferrer">
                  Get started →
                </a>
              </Button>
            </CardContent>
            <CardFooter />
          </Card>

          {/* Growth - Featured */}
          <Card className="relative rounded-2xl liquid-glass-enhanced shadow-[0_16px_50px_rgba(163,230,53,0.15)]"
            style={{ border: "2px solid #a3e635" }}
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
              <span className="rounded-full bg-lime-400 px-3 py-1 text-[11px] font-semibold text-black">
                Most popular
              </span>
            </div>
            <CardHeader className="space-y-1 pb-2 pt-4">
              <p className="text-sm text-neutral-400">Growth</p>
              <p className="text-2xl font-bold  text-white">{PRICES[currency].growth}</p>
              <p className="text-xs text-neutral-400">one-time</p>
            </CardHeader>
            <CardContent className="pt-0 pb-2">

              <SectionLabel label="Website" />
              <ul className="grid gap-2">
                {["Full multi-page website", "User auth & member portal", "CMS or blog integration", "SEO-optimized structure", "Delivered in 14 days", "3 revisions"].map((f, i) => (
                  <FeatureItem key={i} text={f} />
                ))}
              </ul>
              <SectionLabel label="Social Media" />
              <ul className="grid gap-2">
                {["2 platforms managed", "12 posts/month", "Basic performance report"].map((f, i) => (
                  <FeatureItem key={i} text={f} />
                ))}
              </ul>
              <Button
                asChild
                className="mt-6 w-full rounded-full bg-lime-400 text-black hover:bg-lime-300"
              >
                <a href={waLink("Growth")} target="_blank" rel="noopener noreferrer">
                  Get started →
                </a>
              </Button>
            </CardContent>
            <CardFooter />
          </Card>

          {/* Premium */}
          <Card className="relative overflow-hidden rounded-2xl liquid-glass shadow-[0_12px_40px_rgba(0,0,0,0.3)]">
            <CardHeader className="space-y-1 pb-2 pt-4">
              <p className="text-sm text-neutral-400">Premium</p>
              <p className="text-2xl font-bold  text-white">{PRICES[currency].premium}</p>
              <p className="text-xs text-neutral-400">one-time</p>
            </CardHeader>
            <CardContent className="pt-0">
              <SectionLabel label="Website" />
              <ul className="grid gap-2">
                {["E-commerce or custom web app", "Payment gateway integration", "Admin dashboard included", "Delivered in 21 days", "Unlimited revisions"].map((f, i) => (
                  <FeatureItem key={i} text={f} />
                ))}
              </ul>
              <SectionLabel label="Social Media" />
              <ul className="grid gap-2">
                {["3 platforms managed", "20 posts/month", "1 month free social management", "Monthly analytics report"].map((f, i) => (
                  <FeatureItem key={i} text={f} />
                ))}
              </ul>
              <Button
                asChild
                className="mt-6 w-full rounded-full border border-white/20 bg-transparent text-white hover:bg-white/10"
              >
                <a href={waLink("Premium")} target="_blank" rel="noopener noreferrer">
                  Get started →
                </a>
              </Button>
            </CardContent>
            <CardFooter />
          </Card>

        </div>
      </div>
    </section>
  )
}