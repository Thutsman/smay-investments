const aboutContent = {
  heading: "About SMAY Investments",
  subheading: "Integrated consulting for South Africa’s built environment",
  body:
    `SMAY Investments is a multidisciplinary firm offering strategic, technical, and compliance-driven services across engineering, surveying, planning, and safety. Our team of certified professionals brings deep sector experience and a commitment to sustainable development.`,
  highlights: [
    "Founded in 2016 with a focus on municipal and private infrastructure",
    "Registered professionals across engineering, planning, and safety disciplines",
    "Proven track record in delivering compliant, cost-effective solutions",
  ],
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-5xl px-6 py-16">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--brand-navy)]">
        {aboutContent.heading}
      </h1>
      <p className="mt-2 text-lg text-[var(--brand-charcoal)]/80">
        {aboutContent.subheading}
      </p>

      <div className="mt-8 grid gap-8 md:grid-cols-5">
        <div className="md:col-span-3">
          <p className="text-[var(--brand-charcoal)]/80 leading-relaxed">
            {aboutContent.body}
          </p>
        </div>

        <div className="md:col-span-2">
          <div className="rounded-lg border bg-[color:rgba(11,31,58,0.05)] p-6">
            <h2 className="text-lg font-semibold text-[var(--brand-navy)]">Highlights</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--brand-charcoal)]/80 list-disc pl-5">
              {aboutContent.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}


