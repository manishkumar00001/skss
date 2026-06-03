import { useState } from "react";
import { MapPin, Clock, Briefcase, ChevronDown, ChevronUp, Heart, TrendingUp, Home, DollarSign, Users, Award } from "lucide-react";
import { JOB_LISTINGS, DEPARTMENTS_FILTER, BENEFITS } from "../data/careers";

const iconMap = { Heart, TrendingUp, Home, DollarSign, Users, Award };

export default function Careers() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedId, setExpandedId] = useState(null);

  const filtered =
    activeFilter === "All"
      ? JOB_LISTINGS
      : JOB_LISTINGS.filter((j) => j.department === activeFilter);

  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            Careers
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            Build Your Career with TechNova
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            Join a passionate team of professionals committed to transforming how technology talent and enterprise opportunity connect.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Why Join Us</span>
            <h2 className="section-title mt-2">Perks & Benefits</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {BENEFITS.map((b) => {
              const Icon = iconMap[b.icon] || Heart;
              return (
                <div key={b.title} className="flex items-start gap-4 p-6 rounded-2xl bg-gray-50 border border-gray-100 card-hover">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 mb-1">{b.title}</h4>
                    <p className="text-gray-600 text-sm leading-relaxed">{b.desc}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-10">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Open Roles</span>
            <h2 className="section-title mt-2">Current Openings</h2>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2 overflow-x-auto mb-8">
            {DEPARTMENTS_FILTER.map((d) => (
              <button
                key={d}
                onClick={() => setActiveFilter(d)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeFilter === d
                    ? "gradient-primary text-white shadow-md"
                    : "bg-white text-gray-600 hover:bg-blue-50 hover:text-[#1e3a8a] border border-gray-200"
                }`}
              >
                {d}
              </button>
            ))}
          </div>

          {/* Listings */}
          <div className="space-y-4">
            {filtered.map((job) => (
              <div key={job.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                  className="w-full text-left p-6 hover:bg-blue-50/30 transition-colors"
                  onClick={() => setExpandedId(expandedId === job.id ? null : job.id)}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-blue-50 text-[#1e3a8a] text-xs font-medium">
                          {job.department}
                        </span>
                        <span className="px-2.5 py-0.5 rounded-full bg-orange-50 text-orange-600 text-xs font-medium">
                          {job.type}
                        </span>
                        <span className="text-xs text-gray-400">{job.posted}</span>
                      </div>
                      <h3 className="font-bold text-gray-900 text-lg mb-2">{job.title}</h3>
                      <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                        <span className="flex items-center gap-1">
                          <MapPin className="w-3.5 h-3.5" /> {job.location}
                        </span>
                        <span className="flex items-center gap-1">
                          <Briefcase className="w-3.5 h-3.5" /> {job.experience}
                        </span>
                      </div>
                    </div>
                    <div className="shrink-0 pt-1">
                      {expandedId === job.id ? (
                        <ChevronUp className="w-5 h-5 text-[#1e3a8a]" />
                      ) : (
                        <ChevronDown className="w-5 h-5 text-gray-400" />
                      )}
                    </div>
                  </div>
                </button>
                {expandedId === job.id && (
                  <div className="px-6 pb-6 border-t border-gray-100 pt-4">
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{job.description}</p>
                    <div className="mb-5">
                      <h4 className="font-semibold text-gray-900 text-sm mb-2">Key Requirements</h4>
                      <ul className="space-y-1">
                        {job.requirements.map((r) => (
                          <li key={r} className="flex items-center gap-2 text-sm text-gray-600">
                            <span className="w-1.5 h-1.5 rounded-full bg-orange-400 shrink-0" />
                            {r}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <a
                      href={`mailto:careers@technovasolutions.com?subject=Application: ${job.title}`}
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl gradient-accent text-white text-sm font-semibold hover:opacity-90 transition-opacity shadow-md"
                    >
                      Apply Now
                    </a>
                  </div>
                )}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-16 text-gray-400">
                <Briefcase className="w-12 h-12 mx-auto mb-3 opacity-40" />
                <p>No openings in this department right now. Check back soon!</p>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Don't See the Right Role?</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Send us your resume and we'll reach out when a great match opens up.
          </p>
          <a
            href="mailto:careers@technovasolutions.com"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg"
          >
            Send Your Resume
          </a>
        </div>
      </section>
    </div>
  );
}
