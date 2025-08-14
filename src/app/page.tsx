import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ServicesOverview } from "@/components/sections/services-overview";
import { FeaturedProjects } from "@/components/sections/featured-projects";
import { TestimonialsSection } from "@/components/sections/testimonials-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden bg-[url('/images/hero-bg.jpg')] bg-cover bg-center">
        <div className="absolute inset-0 bg-[color:rgba(11,31,58,0.60)]" aria-hidden />
        <div className="relative mx-auto max-w-7xl px-6 py-24 sm:py-32 lg:px-8">
          <div className="mx-auto max-w-3xl text-center animate-fade-up" style={{ animationDuration: "700ms", animationTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}>
            <h1 className="text-4xl md:text-5xl font-bold leading-tight text-white">
              Shaping Africa’s Built Environment
            </h1>
            <p className="mt-4 text-lg md:text-xl text-white/80 max-w-3xl mx-auto">
              <span className="block">SMAY delivers expert consulting across Quantity Surveying, Civil & Structural Engineering, Electrical Engineering, Town Planning,</span>
              <span className="block md:mt-1">Environmental Management, Occupational Health & Safety, and Project Management — driving sustainable infrastructure and client success.</span>
            </p>
            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <Button asChild variant="gold">
                <Link href="/contact">Start a conversation</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/downloads">Download company profile</Link>
              </Button>
            </div>
            <a href="#intro" className="mt-10 inline-flex items-center gap-2 text-white/80 hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5"><path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/></svg>
              <span className="text-sm">Explore services</span>
            </a>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section id="intro" className="mx-auto max-w-6xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-[var(--brand-navy)]">A multidisciplinary partner</h2>
            <p className="mt-4 text-[var(--brand-charcoal)]/80">
              We bring together strategy, project delivery, and technical expertise across sectors.
              Our integrated approach helps clients move from idea to impact with clarity and pace.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="rounded-lg border p-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="text-sm font-medium">Strategy & Advisory</p>
              <p className="mt-2 text-sm text-[var(--brand-charcoal)]/70">Sector analysis, feasibility, operating models.</p>
            </div>
            <div className="rounded-lg border p-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="text-sm font-medium">Programme Delivery</p>
              <p className="mt-2 text-sm text-[var(--brand-charcoal)]/70">PMO, governance, change, benefits realisation.</p>
            </div>
            <div className="rounded-lg border p-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="text-sm font-medium">Digital & Data</p>
              <p className="mt-2 text-sm text-[var(--brand-charcoal)]/70">Modern platforms, analytics, automation.</p>
            </div>
            <div className="rounded-lg border p-6 transition-transform duration-200 hover:-translate-y-0.5">
              <p className="text-sm font-medium">Infrastructure</p>
              <p className="mt-2 text-sm text-[var(--brand-charcoal)]/70">Capital projects, asset management, ESG.</p>
            </div>
          </div>
        </div>
      </section>

      <ServicesOverview />

      <FeaturedProjects />

      <TestimonialsSection />

      <ContactSection />
      {/* CTA Section */}
      <section className="bg-secondary/30">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col items-start justify-between gap-6 rounded-xl border bg-background p-8 md:flex-row md:items-center">
            <div>
              <h3 className="text-xl font-semibold text-[var(--brand-navy)]">Ready to collaborate?</h3>
              <p className="mt-2 text-[var(--brand-charcoal)]/80">Let’s discuss your project and how we can help.</p>
            </div>
            <Button asChild className="bg-[var(--brand-gold)] text-[var(--brand-navy)] hover:bg-[#d6ba5b] transition-colors">
              <Link href="/contact">Contact us</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
