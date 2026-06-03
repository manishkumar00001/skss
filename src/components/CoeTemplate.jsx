import { Link } from "wouter";
import { ArrowRight, CheckCircle, ChevronRight } from "lucide-react";

export default function CoeTemplate({ title, subtitle, description, icon: Icon, iconColor = "blue", features, process, stats, cta = "Get in Touch" }) {
  const isBlue = iconColor === "blue";

  return (
    <div>
      {/* Breadcrumb */}
      <div className="bg-gray-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-3">
          <div className="flex items-center gap-1.5 text-xs text-gray-500">
            <Link href="/"><span className="hover:text-[#1e3a8a] cursor-pointer">Home</span></Link>
            <ChevronRight className="w-3 h-3" />
            <Link href="/centre-of-excellence"><span className="hover:text-[#1e3a8a] cursor-pointer">Centre of Excellence</span></Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-[#1e3a8a] font-medium">{title}</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            Centre of Excellence
          </span>
          <div className="flex items-start gap-5">
            {Icon && (
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shrink-0 ${isBlue ? "bg-white/10" : "gradient-accent"}`}>
                <Icon className="w-7 h-7 text-white" />
              </div>
            )}
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-3 max-w-3xl">{title}</h1>
              {subtitle && <p className="text-orange-300 text-lg font-medium mb-3">{subtitle}</p>}
              <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">{description}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      {stats && (
        <section className="bg-[#0f1f4b] text-white">
          <div className="max-w-7xl mx-auto px-4 md:px-8 py-10">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {stats.map((s) => (
                <div key={s.label} className="text-center">
                  <div className="text-3xl font-bold text-orange-400 mb-1">{s.value}</div>
                  <div className="text-sm text-blue-200">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Features */}
      {features && (
        <section className="py-16 px-4 md:px-8 bg-gray-50">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mt-2">Key Capabilities</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((f) => (
                <div key={f.title} className="bg-white rounded-2xl p-6 shadow-md border border-gray-100 card-hover">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center mb-4 ${isBlue ? "gradient-primary" : "gradient-accent"}`}>
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-gray-900 mb-2">{f.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{f.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Process */}
      {process && (
        <section className="py-16 px-4 md:px-8 bg-white">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">How It Works</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2">Our Approach</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {process.map((step, i) => (
                <div key={step.title} className="text-center px-4">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 text-white font-bold ${isBlue ? "gradient-primary" : "gradient-accent"}`}>
                    {i + 1}
                  </div>
                  <h4 className="font-bold text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-gray-600 text-sm leading-relaxed">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="gradient-primary text-white py-16 px-4 md:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-blue-100 mb-8 max-w-lg mx-auto">
            Our Centre of Excellence team is ready to design a solution tailored to your exact needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/contact">
              <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg cursor-pointer">
                {cta} <ArrowRight className="w-5 h-5" />
              </span>
            </Link>
            <Link href="/centre-of-excellence">
              <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/30 cursor-pointer">
                Back to CoE Overview
              </span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
