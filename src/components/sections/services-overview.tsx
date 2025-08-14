import {
  Ruler,
  Building2,
  Zap,
  Map,
  Leaf,
  Shield,
  ClipboardList,
} from "lucide-react";

export const services = [
  {
    title: "Quantity Surveying",
    icon: (
      <Ruler className="h-8 w-8 text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-gold)]" />
    ),
    description:
      "Cost planning, tender documentation, and financial control for infrastructure and building projects.",
  },
  {
    title: "Civil & Structural Engineering",
    icon: (
      <Building2 className="h-8 w-8 text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-gold)]" />
    ),
    description:
      "Design and supervision of roads, water systems, stormwater, and structural frameworks for public and private sectors.",
  },
  {
    title: "Electrical Engineering",
    icon: (
      <Zap className="h-8 w-8 text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-gold)]" />
    ),
    description:
      "Electrical design, audits, and implementation for buildings, schools, and municipal infrastructure.",
  },
  {
    title: "Town Planning & Land Surveying",
    icon: (
      <Map className="h-8 w-8 text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-gold)]" />
    ),
    description:
      "Land use applications, rezoning, subdivisions, and site development plans aligned with municipal regulations.",
  },
  {
    title: "Environmental Management",
    icon: (
      <Leaf className="h-8 w-8 text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-gold)]" />
    ),
    description:
      "Sustainable planning and compliance with environmental legislation for infrastructure and housing projects.",
  },
  {
    title: "Occupational Health & Safety",
    icon: (
      <Shield className="h-8 w-8 text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-gold)]" />
    ),
    description:
      "Risk assessments, safety audits, and compliance management for construction and engineering environments.",
  },
  {
    title: "Project Management",
    icon: (
      <ClipboardList className="h-8 w-8 text-[var(--brand-navy)] transition-colors duration-200 group-hover:text-[var(--brand-gold)]" />
    ),
    description:
      "End-to-end delivery oversight, stakeholder coordination, and programme control across sectors.",
  },
];

export function ServicesOverview() {
  return (
    <section className="bg-white py-20 px-6 scroll-mt-20" id="services">
      <div className="mx-auto max-w-6xl text-center">
        <h2 className="mb-4 text-3xl font-bold text-[var(--brand-navy)]">Our Expertise</h2>
        <p className="mb-10 text-lg text-[var(--brand-charcoal)]/80">
          SMAY Investments offers integrated consulting across key disciplines in the built environment.
        </p>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, idx) => (
            <div
              key={service.title}
              className="group rounded-lg border bg-[color:rgba(11,31,58,0.05)] p-6 shadow-sm transition hover:shadow-md will-change-transform animate-fade-up duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5"
              style={{ animationDelay: `${idx * 80}ms` }}
            >
              <div className="mb-4 flex justify-center" aria-hidden>
                {service.icon}
              </div>
              <h3 className="mb-2 text-xl font-semibold text-[var(--brand-navy)]">{service.title}</h3>
              <p className="text-sm text-[var(--brand-charcoal)]/70">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


