import { Link } from "wouter";
import { Shield, Heart, Phone, Clock, Users, CheckCircle, ArrowRight, Star } from "lucide-react";

const FEATURES = [
  { icon: Clock, title: "24/7 Care & Monitoring", desc: "Round-the-clock monitoring by trained professionals to ensure the safety of senior citizens at all times." },
  { icon: Phone, title: "Emergency Response", desc: "Instant emergency response system with one-touch SOS buttons and rapid on-ground response teams." },
  { icon: Heart, title: "Regular Wellness Check-ins", desc: "Scheduled daily and weekly wellness check-ins to ensure physical and emotional well-being." },
  { icon: Users, title: "Assistance with Daily Needs", desc: "Supportive assistance for daily activities, medical reminders, and household support services." },
  { icon: Shield, title: "Trained & Verified Professionals", desc: "All care professionals are background-verified, trained in senior care, and first-aid certified." },
  { icon: CheckCircle, title: "Home Extension Facility", desc: "We extend the comfort and safety of a care facility right into the senior citizen's own home." },
];

const STATS = [
  { value: "2,000+", label: "Seniors Protected" },
  { value: "24/7", label: "Monitoring Coverage" },
  { value: "< 5 min", label: "Emergency Response Time" },
  { value: "100%", label: "Background Verified Staff" },
];

export default function SeniorCareSecurity() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Heart className="w-5 h-5 text-orange-300" />
                <span className="text-orange-300 text-sm font-semibold uppercase tracking-widest">
                  Dedicated Care & Protection
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl font-bold mb-5">
                Senior Citizen Security Services
              </h1>
              <p className="text-blue-100 text-lg leading-relaxed mb-8">
                We go beyond traditional security by offering a dedicated service with an extension of home facility for senior citizens — combining safety, care, and companionship.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/contact">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg cursor-pointer">
                    Enquire Now <ArrowRight className="w-5 h-5" />
                  </span>
                </Link>
                <a href="tel:1800-123-4567">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white/10 text-white font-semibold hover:bg-white/20 transition-colors border border-white/30 cursor-pointer">
                    <Phone className="w-4 h-4" /> 1800-123-4567
                  </span>
                </a>
              </div>
            </div>
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] bg-white/10 flex items-center justify-center">
                <div className="text-center text-white opacity-70">
                  <Heart className="w-20 h-20 mx-auto mb-3" />
                  <p className="text-sm font-medium">Senior Care Services</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#0f1f4b] text-white py-10">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {STATS.map((s) => (
              <div key={s.label}>
                <div className="text-3xl font-bold text-orange-400 mb-1">{s.value}</div>
                <div className="text-blue-200 text-sm">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">What We Offer</span>
            <h2 className="section-title mt-2">Comprehensive Senior Care Services</h2>
            <p className="section-subtitle mx-auto text-center">
              Every service is designed with compassion, dignity, and safety as the core principles.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {FEATURES.map((f) => (
              <div key={f.title} className="bg-white rounded-2xl p-7 shadow-md border border-gray-100 card-hover">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-4">
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg text-gray-900 mb-2">{f.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-12">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">How It Works</span>
            <h2 className="section-title mt-2">Simple, Caring, Reliable</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {[
              { step: "01", title: "Free Consultation", desc: "We visit and assess the senior's home environment and specific care needs." },
              { step: "02", title: "Customised Plan", desc: "We design a tailored care and security plan suited to their routine and preferences." },
              { step: "03", title: "Professional Deployment", desc: "Verified care professionals are assigned and introduced to the family." },
              { step: "04", title: "Ongoing Support", desc: "Regular check-ins, reports to family, and 24/7 emergency response coverage." },
            ].map((item) => (
              <div key={item.step} className="text-center">
                <div className="w-14 h-14 rounded-full gradient-primary text-white font-bold text-lg flex items-center justify-center mx-auto mb-4">
                  {item.step}
                </div>
                <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <Heart className="w-12 h-12 text-orange-300 mx-auto mb-4" />
          <h2 className="text-3xl font-bold mb-4">Give Your Loved Ones the Care They Deserve</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Contact us today for a free home visit and consultation. No obligations.
          </p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg cursor-pointer">
              Book a Free Home Visit <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
