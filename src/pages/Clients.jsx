import { useState } from "react";
import { Star, Building2 } from "lucide-react";
import { CLIENTS, TESTIMONIALS, INDUSTRIES } from "../data/clients";

export default function Clients() {
  const [activeIndustry, setActiveIndustry] = useState("All");

  const filtered =
    activeIndustry === "All"
      ? CLIENTS
      : CLIENTS.filter((c) => c.industry === activeIndustry);

  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            Our Clients
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            Trusted by Leading Organizations
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            We're proud to partner with over 300 enterprises across industries — from Fortune 500 companies to innovative mid-market leaders.
          </p>
        </div>
      </section>

      {/* Industry Filter */}
      <section className="bg-white border-b border-gray-100">
        <div className="container-max px-4 md:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-4">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => setActiveIndustry(ind)}
                className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
                  activeIndustry === ind
                    ? "gradient-primary text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-[#1e3a8a]"
                }`}
              >
                {ind}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Client Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((client) => (
              <div key={client.id} className="bg-white rounded-2xl p-6 shadow-sm card-hover border border-gray-100">
                <div className="flex items-start gap-4 mb-3">
                  <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center text-white font-bold text-sm shrink-0">
                    {client.logo}
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900 text-sm leading-tight">{client.name}</h3>
                    <span className="text-xs text-orange-500 font-medium">{client.industry}</span>
                  </div>
                </div>
                <p className="text-gray-600 text-sm mb-3">{client.description}</p>
                <p className="text-xs text-gray-400 flex items-center gap-1">
                  <Building2 className="w-3 h-3" />
                  Partner since {client.since}
                </p>
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <Building2 className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p>No clients found in this industry.</p>
            </div>
          )}
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Testimonials</span>
            <h2 className="section-title mt-2">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-gray-50 rounded-2xl p-7 border border-gray-100 card-hover">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-orange-400 fill-orange-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed italic mb-6">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-semibold text-sm">
                    {t.avatar}
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm">{t.author}</div>
                    <div className="text-gray-500 text-xs">{t.role}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partner CTA */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Become Our Next Success Story</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Join 300+ organizations that trust TechNova to power their technology workforce.
          </p>
          <a
            href="/contact"
            className="inline-flex items-center gap-2 px-7 py-3 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg"
          >
            Partner with Us
          </a>
        </div>
      </section>
    </div>
  );
}
