"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

const projects = [
  {
    title: "Sanitation Programme – Cluster 2d",
    sector: "Civil Engineering, Quantity Surveying, Project Management, OHS",
    client: "The Mvula Trust",
    amount: "R5m",
    status: "In Progress",
    image: "/images/projects/sanitation-2d.jpg",
  },
  {
    title: "Prefabricated Schools Programme (40 Schools)",
    sector: "Project Management, Quantity Surveying",
    client: "ECDOE - PSU",
    amount: "R40m",
    status: "Complete",
    image: "/images/projects/schools.jpg",
  },
  {
    title: "Upgrading of Informal Settlements – OR Tambo",
    sector: "Construction Management",
    client: "Thoba Mkangisa & Associates",
    amount: "R181m",
    status: "In Progress",
    image: "/images/projects/informal-settlements.jpg",
  },
  {
    title: "King William's Town Taxi & Bus Rank",
    sector: "Construction Management",
    client: "BCMM",
    amount: "R100m",
    status: "Complete",
    image: "/images/projects/taxi-rank.jpg",
  },
];

export function FeaturedProjects() {
  return (
    <section className="bg-white py-20 px-6">
      <div className="mx-auto max-w-6xl">
        <h2 className="mb-6 text-center text-3xl font-bold text-[var(--brand-navy)]">Featured Projects</h2>
        <Swiper
          spaceBetween={20}
          slidesPerView={1}
          breakpoints={{
            640: { slidesPerView: 1 },
            768: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
        >
          {projects.map((project) => (
            <SwiperSlide key={project.title}>
              <div className="rounded-lg border bg-[color:rgba(11,31,58,0.05)] p-6 shadow transition hover:shadow-md">
                <img
                  src={project.image}
                  alt={project.title}
                  className="mb-4 h-40 w-full rounded object-cover"
                />
                <h3 className="mb-1 text-xl font-semibold text-[var(--brand-navy)]">{project.title}</h3>
                <p className="mb-1 text-sm text-[var(--brand-charcoal)]/70"><strong>Sector:</strong> {project.sector}</p>
                <p className="mb-1 text-sm text-[var(--brand-charcoal)]/70"><strong>Client:</strong> {project.client}</p>
                <p className="mb-1 text-sm text-[var(--brand-charcoal)]/70"><strong>Budget:</strong> {project.amount}</p>
                <p className="text-sm text-[var(--brand-charcoal)]/70"><strong>Status:</strong> {project.status}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}


