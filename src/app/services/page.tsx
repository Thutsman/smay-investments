import { services } from "@/components/sections/services-overview";

const servicesIntro = {
  heading: "Our Services",
  description:
    "We deliver tailored solutions across key disciplines in the built environment. Explore our service lines below.",
};

export default function ServicesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl font-bold text-[var(--brand-navy)]">
        {servicesIntro.heading}
      </h1>
      <p className="mt-3 text-lg text-[var(--brand-charcoal)]/80 max-w-3xl">
        {servicesIntro.description}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, idx) => (
          <div
            key={service.title}
            className="group rounded-lg border bg-[color:rgba(11,31,58,0.05)] p-6 shadow-sm transition hover:shadow-md hover:-translate-y-0.5"
            style={{ animationDelay: `${idx * 80}ms` }}
          >
            <div className="mb-4 flex justify-center" aria-hidden>
              {service.icon}
            </div>
            <h3 className="mb-2 text-xl font-semibold text-[var(--brand-navy)]">
              {service.title}
            </h3>
            {"description" in service && (
              <p className="text-sm text-[var(--brand-charcoal)]/70">
                {service.description as string}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}


