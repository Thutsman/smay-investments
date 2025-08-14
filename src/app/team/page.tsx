const teamContent = {
  heading: "Meet Our Team",
  description:
    "Our leadership and technical experts bring decades of combined experience across engineering, planning, and project delivery.",
  members: [
    {
      name: "Sipho Mthembu",
      role: "Managing Director",
      bio: "Civil engineer with 20+ years in municipal infrastructure and strategic project oversight.",
    },
    {
      name: "Thandiwe Nkosi",
      role: "Environmental Consultant",
      bio: "Specialist in environmental impact assessments and compliance for housing and infrastructure projects.",
    },
    {
      name: "Lungile Dlamini",
      role: "Health & Safety Officer",
      bio: "Certified OHS practitioner with experience in construction site audits and risk mitigation.",
    },
  ],
};

export default function TeamPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--brand-navy)]">
        {teamContent.heading}
      </h1>
      <p className="mt-2 text-lg text-[var(--brand-charcoal)]/80 max-w-3xl">
        {teamContent.description}
      </p>

      <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {teamContent.members.map((member) => (
          <div key={member.name} className="rounded-lg border bg-[color:rgba(11,31,58,0.05)] p-6">
            <div className="h-12 w-12 rounded-full bg-[var(--brand-navy)]/10 flex items-center justify-center text-[var(--brand-navy)] font-semibold">
              {member.name.split(" ").map((n) => n[0]).join("")}
            </div>
            <h3 className="mt-4 text-lg font-semibold text-[var(--brand-navy)]">{member.name}</h3>
            <p className="text-sm text-[var(--brand-charcoal)]/70">{member.role}</p>
            <p className="mt-2 text-sm text-[var(--brand-charcoal)]/80 leading-relaxed">{member.bio}</p>
          </div>
        ))}
      </div>
    </div>
  );
}


