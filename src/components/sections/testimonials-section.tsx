import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Quote } from "lucide-react";

const testimonials = [
  {
    name: "J Tavengwa",
    role: "Director, Thoba Mkangisa & Associates",
    quote:
      "SMAY Investments consistently delivers high-quality project management and quantity surveying services. Their professionalism and attention to detail have made them a trusted partner on multiple infrastructure projects.",
    image: "/images/testimonials/j-tavengwa.jpg",
  },
  {
    name: "B Gororo",
    role: "Director, Paradox Young & Associates",
    quote:
      "Working with SMAY has been a pleasure. Their team is responsive, knowledgeable, and committed to delivering results. We’ve collaborated on several school infrastructure upgrades and always been impressed.",
    image: "/images/testimonials/b-gororo.jpg",
  },
  {
    name: "K Makoba",
    role: "Project Lead, The Mvula Trust",
    quote:
      "SMAY’s multidisciplinary expertise and regional footprint make them an invaluable partner. Their work on sanitation and community infrastructure has been impactful and well-managed.",
    image: "/images/testimonials/k-makoba.jpg",
  },
];

export function TestimonialsSection() {
  function getInitials(name: string) {
    const parts = name.trim().split(/\s+/);
    const first = parts[0]?.[0] ?? "";
    const last = parts.length > 1 ? parts[parts.length - 1][0] : "";
    return (first + last).toUpperCase();
  }
  return (
    <section className="bg-[color:rgba(11,31,58,0.05)] py-20 px-6">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="mb-6 text-3xl font-bold text-[var(--brand-navy)]">What Our Clients Say</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, idx) => (
            <div
              key={t.name}
              className="rounded-lg border bg-white p-6 text-left shadow transition hover:shadow-md animate-fade-up will-change-transform"
              style={{ animationDelay: `${idx * 90}ms`, animationDuration: "600ms" }}
            >
              <div className="flex flex-col items-center text-center">
                <Quote className="mb-3 h-6 w-6 text-[var(--brand-gold)] opacity-80" aria-hidden />
                <Avatar className="mb-3 h-16 w-16">
                  <AvatarImage asChild>
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={t.image} alt={t.name} className="h-full w-full object-cover" />
                  </AvatarImage>
                  <AvatarFallback className="bg-[var(--brand-navy)] text-[var(--brand-gold)]">
                    {getInitials(t.name)}
                  </AvatarFallback>
                </Avatar>
                <div className="mb-4 h-0.5 w-10 rounded bg-[var(--brand-gold)]/80" />
                <p className="mb-4 italic text-[var(--brand-charcoal)]/80">“{t.quote}”</p>
                <h3 className="text-lg font-semibold text-[var(--brand-navy)]">{t.name}</h3>
                <p className="text-sm text-[var(--brand-charcoal)]/60">{t.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


