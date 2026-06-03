import { Link } from "wouter";
import { ArrowRight, Users, GraduationCap, Settings, Lightbulb, Briefcase, TrendingUp, CheckCircle } from "lucide-react";
import { SERVICES } from "../data/services";

const iconMap = { Users, GraduationCap, Settings, Lightbulb, Briefcase, TrendingUp };

export default function Services() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            Our Services
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            Comprehensive Technology Workforce Solutions
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            From staffing and training to managed services and consulting — we deliver end-to-end solutions that power your technology organization.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {SERVICES.map((service) => {
              const Icon = iconMap[service.icon] || Briefcase;
              const isBlue = service.color === "blue";
              return (
                <div key={service.id} className="bg-white rounded-2xl p-8 shadow-md card-hover border border-gray-100">
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-5 ${isBlue ? "gradient-primary" : "gradient-accent"}`}>
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed mb-5">{service.description}</p>
                  <ul className="space-y-2">
                    {service.features.map((f) => (
                      <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                        <CheckCircle className={`w-4 h-4 shrink-0 ${isBlue ? "text-[#1e3a8a]" : "text-orange-500"}`} />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">How We Work</span>
            <h2 className="section-title mt-2">Our Engagement Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Discovery", desc: "We start by deeply understanding your goals, culture, and technical requirements." },
              { step: "02", title: "Strategy", desc: "We design a tailored talent or training solution aligned to your business outcomes." },
              { step: "03", title: "Execution", desc: "Our expert team delivers with speed, quality, and transparency at every step." },
              { step: "04", title: "Optimization", desc: "We continuously refine based on feedback, data, and evolving client needs." },
            ].map((p) => (
              <div key={p.step} className="text-center p-6">
                <div className="text-5xl font-bold text-blue-100 mb-3">{p.step}</div>
                <h4 className="font-bold text-gray-900 text-lg mb-2">{p.title}</h4>
                <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Our experts are standing by to help you find the perfect solution for your needs.
          </p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg cursor-pointer">
              Request a Consultation <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
