import { SiteHeader } from "@/components/site-header"
import { AppverseFooter } from "@/components/appverse-footer"

export default function FAQPage() {
  return (
    <>
      <SiteHeader />
      <section className="bg-[#0a0a0a] text-white py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="relative overflow-hidden rounded-3xl liquid-glass p-6 sm:p-10 shadow-xl">
              <div className="relative space-y-12">
                <header className="space-y-4">
                  <h1 className="text-4xl font-bold tracking-tight text-lime-300">Frequently Asked Questions</h1>
                  <p className="text-neutral-400 text-lg">
                    Answers to common questions we get from clients about our web development and social media services.
                  </p>
                </header>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">1. What kind of websites do you build?</h2>
                  <p className="text-neutral-300">
                    We build all types — landing pages, business websites, e-commerce stores, membership portals with
                    user login, and custom web apps. If you need it, we can build it.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">2. How long does it take to build a website?</h2>
                  <p className="text-neutral-300">
                    It depends on the scope. A simple landing page takes about 7 days. A full multi-page site takes
                    around 14 days. E-commerce or custom web apps take up to 21 days. Timelines start after we receive
                    all required content and approvals from you.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">3. Will my website work on mobile?</h2>
                  <p className="text-neutral-300">
                    Yes, every website we build is fully mobile responsive — it will look and work great on phones,
                    tablets, and desktops.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">4. How do you price your services?</h2>
                  <p className="text-neutral-300">
                    We have three clear packages — Starter, Growth, and Premium. You can view full details on our{" "}
                    <a href="/#pricing" className="text-lime-300 underline">pricing section</a>.
                    No hidden fees, ever.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">5. Can I request changes after the site is delivered?</h2>
                  <p className="text-neutral-300">
                    Yes. All packages include a set number of revisions. Check our{" "}
                    <a href="/revisions" className="text-lime-300 underline">revision policy</a>{" "}
                    for full details on how revisions work.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">6. What platforms do you manage for social media?</h2>
                  <p className="text-neutral-300">
                    We manage Facebook, Instagram, TikTok, and Twitter/X. The number of platforms depends on your
                    package — Starter covers 1, Growth covers 2, and Premium covers 3.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">7. Do I need to provide content for social media?</h2>
                  <p className="text-neutral-300">
                    Not necessarily. We can create content for you based on your brand. However, providing your own
                    photos, videos, or product info helps us make posts that feel more authentic to your business.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">8. Will my website rank on Google?</h2>
                  <p className="text-neutral-300">
                    We build all sites with proper SEO structure — clean code, fast load times, proper headings, and
                    meta tags. Growth and Premium packages include full SEO optimization. Ranking also depends on your
                    content and competition, but we set you up for success.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">9. Do you offer hosting?</h2>
                  <p className="text-neutral-300">
                    We can deploy your site and guide you on hosting options. We recommend Vercel or similar platforms
                    for fast, reliable hosting at low cost.
                  </p>
                </section>

                <section className="space-y-3">
                  <h2 className="text-2xl font-semibold text-white">10. How do we get started?</h2>
                  <p className="text-neutral-300">
                    Just{" "}
                    <a
                      href={`https://wa.me/8801794016749?text=${encodeURIComponent("Hey Webin, I'd like to discuss a project!")}`}
                      className="text-lime-300 underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      message us on WhatsApp
                    </a>{" "}
                    with your idea and budget. We'll get back to you quickly with a plan.
                  </p>
                </section>

              </div>
            </div>
          </div>
        </div>
      </section>
      <AppverseFooter />
    </>
  )
}