"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Instagram, Twitter, Youtube, MessageCircle } from "lucide-react"
import { Card } from "@/components/ui/card"
import LazyVideo from "./lazy-video"

const WA_NUMBER = "8801XXXXXXXXX"
const WA_LINK = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent("Hey Webin, I'd like to discuss a project!")}`

export function AppverseFooter() {
  return (
    <section className="text-white">
      {/* Contact CTA */}
      <div className="container mx-auto px-4 pt-12 sm:pt-16">
        <div className="flex justify-center">
          <Button
            asChild
            className="rounded-full bg-lime-400 px-6 py-2 text-sm font-medium text-black shadow-[0_0_20px_rgba(163,230,53,0.35)] hover:bg-lime-300"
          >
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer">
              Contact us
            </a>
          </Button>
        </div>
      </div>
{/* CTA Card */}
<div className="container mx-auto px-4 py-12 sm:py-16">
  <Card className="relative overflow-hidden rounded-3xl liquid-glass p-6 sm:p-10">
    <div className="relative grid items-center gap-8 md:grid-cols-2">
      {/* Left copy */}
      <div>
        <p className="mb-2 text-[11px] tracking-widest text-lime-300">STREAMLINE YOUR PROJECT</p>
        <h3 className="text-2xl font-bold leading-tight text-white sm:text-3xl">
          Review &amp; approve your website from anywhere, before we go live
        </h3>
        <p className="mt-2 max-w-prose text-sm text-neutral-400">
          We share previews, collect your feedback, and make revisions before launch. No surprises — just a smooth handover you're proud of.
        </p>
      </div>

      {/* Right mockup */}
      <div className="mx-auto w-full max-w-[320px]">
        <div className="relative rounded-[28px] liquid-glass p-2 shadow-2xl">
          <div className="relative aspect-[9/19] w-full overflow-hidden rounded-2xl bg-black">
            <LazyVideo
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Timeline%202-YFaCK7cEiHWSMRv8XEHaLCoYj2SUAi.mp4"
              className="absolute inset-0 h-full w-full object-cover"
              autoplay={true}
              loop={true}
              muted={true}
              playsInline={true}
              aria-label="Webin project approval preview"
            />
            <div className="relative p-3">
              <div className="mx-auto mb-3 h-1.5 w-16 rounded-full bg-white/20" />
              <div className="space-y-1 px-1">
                <div className="text-5xl font-extrabold text-lime-300">Approvals Made Easy</div>
                <p className="text-xs text-white/80">From feedback to final in a single flow</p>
                <div className="mt-3 inline-flex items-center rounded-full bg-black/40 px-2 py-0.5 text-[10px] uppercase tracking-wider text-lime-300">
                  Zero Hassle
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Card>
</div>

      {/* Footer */}
      <footer className="border-t border-white/10 pb-20 md:pb-10 mt-16">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col items-center gap-52 md:flex-row md:justify-center md:items-start">
            {/* Brand */}
            <div className="space-y-3">
              <Link href="/" className="flex items-center gap-1.5">
                <img src="/icons/wblogo.png" alt="Webin" className="h-8 w-24"/>
              </Link>
              <p className="max-w-sm text-sm text-neutral-400">
                We build websites that convert and manage socials that grow. Your brand, done right.
              </p>
            </div>

            {/* Navigation */}
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 md:grid-cols-2">
              <div>
                <h5 className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">Navigation</h5>
                <ul className="space-y-2 text-sm text-neutral-300">
                  {[
                    { label: "Home", href: "/" },
                    { label: "Services", href: "/#pricing" },
                    { label: "Pricing", href: "/#pricing" },
                    { label: "FAQ", href: "/faq" },
                    { label: "About", href: "/about" },
                  ].map((item) => (
                    <li key={item.label}>
                      <Link href={item.href} className="hover:text-lime-300">
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h5 className="mb-2 text-xs font-semibold uppercase tracking-widest text-neutral-400">Social media</h5>
                <ul className="space-y-2 text-sm text-neutral-300">
                  <li className="flex items-center gap-2">
                    <Twitter className="h-4 w-4 text-neutral-400" />
                    <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-lime-300">
                      X/Twitter
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Youtube className="h-4 w-4 text-neutral-400" />
                    <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-lime-300">
                      YouTube
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <Instagram className="h-4 w-4 text-neutral-400" />
                    <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-lime-300">
                      Instagram
                    </a>
                  </li>
                  <li className="flex items-center gap-2">
                    <MessageCircle className="h-4 w-4 text-neutral-400" />
                    <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-lime-300">
                      Threads
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-neutral-500 sm:flex-row">
            <p>
              © 2025 — Skitbit International UK{" "}
              <a href="https://theskitbit.com" target="_blank" rel="noopener noreferrer" className="hover:text-lime-300 underline">
                theskitbit.com
              </a>
            </p>
            <div className="flex items-center gap-6">
              <Link href="/revisions" className="hover:text-lime-300">
                Revision Policy
              </Link>
              <Link href="/t&c" className="hover:text-lime-300">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </section>
  )
}