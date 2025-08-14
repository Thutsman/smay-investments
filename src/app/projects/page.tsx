const projectsContent = {
  heading: "Recent Projects",
  description:
    "We’ve partnered with municipalities, developers, and private clients to deliver impactful infrastructure and planning solutions.",
  projects: [
    {
      title: "Rural Road Rehabilitation – Limpopo",
      summary:
        "Civil and structural engineering for 18km of rural roads, including stormwater systems and safety audits.",
    },
    {
      title: "Mixed-Use Development – Gauteng",
      summary:
        "Town planning, land surveying, and environmental compliance for a 120-unit housing and retail precinct.",
    },
    {
      title: "School Electrification – Eastern Cape",
      summary:
        "Electrical design and implementation for 12 rural schools, including backup power and safety compliance.",
    },
  ],
};

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--brand-navy)]">{projectsContent.heading}</h1>
      <p className="mt-2 text-lg text-[var(--brand-charcoal)]/80 max-w-3xl">{projectsContent.description}</p>

      <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
        {projectsContent.projects.map((project) => (
          <article key={project.title} className="rounded-lg border bg-[color:rgba(11,31,58,0.05)] p-6">
            <h3 className="text-lg font-semibold text-[var(--brand-navy)]">{project.title}</h3>
            <p className="mt-2 text-sm text-[var(--brand-charcoal)]/80">{project.summary}</p>
          </article>
        ))}
      </div>
    </div>
  );
}


