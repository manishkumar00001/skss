import { Link } from "wouter";
import { ArrowRight, GraduationCap, Briefcase, Zap, Settings, Code, Headphones, Heart } from "lucide-react";
import { COE_OVERVIEW, COE_PILLARS } from "../data/coe";

const iconMap = { GraduationCap, Briefcase, Zap, Settings, Code, HeadphonesIcon: Headphones, Heart };

export default function CentreOfExcellence() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            Centre of Excellence
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            {COE_OVERVIEW.title}
          </h1>
          <p className="text-orange-300 text-xl font-medium mb-3">{COE_OVERVIEW.subtitle}</p>
          <p className="text-blue-100 text-lg max-w-3xl leading-relaxed">
            {COE_OVERVIEW.description}
          </p>
        </div>
      </section>

      {/* Intro Banner */}
      <section className="bg-orange-50 border-b border-orange-100">
        <div className="container-max px-4 md:px-8 py-8">
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="flex-1">
              <h2 className="text-xl font-bold text-gray-900 mb-2">
                Beyond Staffing. Towards Capability.
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our CoE is structured around 7 interconnected pillars that together create a complete ecosystem for technology talent development, placement, and enterprise enablement. Explore each pillar below to discover how we can help your organization thrive.
              </p>
            </div>
            <Link href="/contact">
              <span className="shrink-0 px-6 py-3 rounded-xl gradient-accent text-white font-semibold text-sm hover:opacity-90 transition-opacity shadow-md cursor-pointer inline-flex items-center gap-2">
                Talk to an Expert <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* Pillars Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">The 7 Pillars</span>
            <h2 className="section-title mt-2">Our Centre of Excellence Framework</h2>
            <p className="section-subtitle mx-auto text-center">
              Each pillar is led by domain experts and designed to deliver measurable business outcomes.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {COE_PILLARS.map((pillar, index) => {
              const Icon = iconMap[pillar.icon] || Zap;
              const isBlue = pillar.color === "blue";
              return (
                <Link key={pillar.id} href={pillar.path}>
                  <div className="bg-white rounded-2xl p-7 shadow-md card-hover border border-gray-100 h-full cursor-pointer group">
                    <div className="flex items-start justify-between mb-4">
                      <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isBlue ? "gradient-primary" : "gradient-accent"}`}>
                        <Icon className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-3xl font-bold text-gray-100">0{index + 1}</span>
                    </div>
                    <h3 className="font-bold text-gray-900 text-lg mb-2 group-hover:text-[#1e3a8a] transition-colors">
                      {pillar.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{pillar.summary}</p>
                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {pillar.highlights.map((h) => (
                        <span key={h} className="px-2.5 py-0.5 rounded-full bg-gray-100 text-gray-600 text-xs">
                          {h}
                        </span>
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a8a] group-hover:text-orange-500 transition-colors">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why CoE */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">The CoE Difference</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Why a Structured CoE Matters
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                Traditional staffing and training firms operate in silos. Our Centre of Excellence breaks those silos by integrating talent, capability, and support under one unified framework — creating compounding value for every client engagement.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Whether you need to upskill your existing workforce, accelerate a new team, or find the perfect technical leader — our CoE ensures every touchpoint is deliberate, measurable, and designed for long-term success.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: "7", label: "CoE Pillars" },
                { num: "100+", label: "Training Programs" },
                { num: "5000+", label: "Professionals Trained" },
                { num: "98%", label: "Satisfaction Rate" },
              ].map((s) => (
                <div key={s.label} className="bg-blue-50 rounded-2xl p-6 text-center">
                  <div className="text-3xl font-bold text-[#1e3a8a] mb-1">{s.num}</div>
                  <div className="text-sm text-gray-600">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Engage Our Centre of Excellence?</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Talk to our CoE team to discover how our structured programs can transform your technology workforce.
          </p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg cursor-pointer">
              Get in Touch <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
