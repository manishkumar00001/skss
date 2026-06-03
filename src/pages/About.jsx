import { Link } from "wouter";
import { ArrowRight, Shield, Lightbulb, Star, Users } from "lucide-react";
import { COMPANY_DESCRIPTION, VALUES, MILESTONES } from "../data/company";

const iconMap = { Shield, Lightbulb, Star, Users };

export default function About() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            About Us
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            Who We Are & What Drives Us
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            {COMPANY_DESCRIPTION}
          </p>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-blue-50 rounded-2xl p-8 border border-blue-100">
              <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                <Star className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Mission</h2>
              <p className="text-gray-700 leading-relaxed">
                To connect exceptional IT talent with organizations that need them, while continuously building the skills and capabilities that make both professionals and businesses thrive in a rapidly evolving technology landscape.
              </p>
            </div>
            <div className="bg-orange-50 rounded-2xl p-8 border border-orange-100">
              <div className="w-12 h-12 rounded-xl gradient-accent flex items-center justify-center mb-4">
                <Lightbulb className="w-6 h-6 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">Our Vision</h2>
              <p className="text-gray-700 leading-relaxed">
                To be the most trusted technology workforce partner in North America — recognized for integrity, innovation, and an unwavering commitment to measurable impact for every client and candidate we serve.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Our Story</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2 mb-6">
                Built on a Simple Belief
              </h2>
              <p className="text-gray-600 leading-relaxed mb-4">
                TechNova Solutions was founded in 2012 by Rajiv Sharma with a single conviction: that the right talent, in the right role, changes everything. What began as a boutique staffing firm in San Jose has grown into a national technology workforce leader with offices across 15 cities and international presence in India and Canada.
              </p>
              <p className="text-gray-600 leading-relaxed mb-4">
                Over the years, we've placed more than 5,000 IT professionals, partnered with 300+ enterprise clients, and built industry-leading training programs that have helped thousands of professionals advance their careers.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Today, our Centre of Excellence brings together the best of staffing, training, and consulting under one roof — creating a truly differentiated experience for both clients and the talent we represent.
              </p>
            </div>
            <div className="space-y-4">
              {MILESTONES.map((m, i) => (
                <div key={m.year} className="flex items-start gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-bold text-xs shrink-0">
                      {m.year}
                    </div>
                    {i < MILESTONES.length - 1 && <div className="w-0.5 h-6 bg-blue-200 mt-1" />}
                  </div>
                  <div className="pt-2">
                    <p className="text-gray-700 text-sm leading-relaxed">{m.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">What We Stand For</span>
            <h2 className="section-title mt-2">Our Core Values</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v) => {
              const Icon = iconMap[v.icon] || Star;
              return (
                <div key={v.title} className="text-center p-6 rounded-2xl border border-gray-100 shadow-sm card-hover">
                  <div className="w-14 h-14 rounded-2xl gradient-primary flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{v.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{v.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Join Our Growing Team</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            We're always looking for talented people who share our passion for connecting talent with opportunity.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/careers">
              <span className="inline-flex items-center gap-2 px-7 py-3 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity cursor-pointer">
                View Open Roles <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
            <Link href="/team">
              <span className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/30 cursor-pointer">
                Meet the Team
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
