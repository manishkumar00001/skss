import { Link } from "wouter";
import {
  ArrowRight, Play, Shield, Home as HomeIcon, Factory, Camera, Settings,
  Users, Cpu, Clock, Sliders, Star, CheckCircle, ChevronRight,
} from "lucide-react";
import { COMPANY_TAGLINE, COMPANY_HEADLINE, COMPANY_DESCRIPTION, STATS } from "../data/company";
import { CLIENTS, TESTIMONIALS } from "../data/clients";

const CORE_SERVICES = [
  {
    icon: HomeIcon,
    title: "Residential Security",
    desc: "Advanced security solutions to protect your home and loved ones.",
    path: "/services",
  },
  {
    icon: Factory,
    title: "Industrial Security",
    desc: "Comprehensive security for factories, warehouses and industrial facilities.",
    path: "/services",
  },
  {
    icon: Camera,
    title: "Surveillance Solutions",
    desc: "Smart CCTV, monitoring and surveillance systems for 24/7 protection.",
    path: "/services",
  },
  {
    icon: Settings,
    title: "Other Services",
    desc: "Access control, alarm systems, security audits and more customized solutions.",
    path: "/services",
  },
];

const SENIOR_CARE_FEATURES = [
  "24/7 Care & Monitoring",
  "Emergency Response",
  "Regular Wellness Check-ins",
  "Assistance with Daily Needs",
  "Trained & Verified Care Professionals",
];

const WHY_US = [
  { icon: Users, title: "Trained Professionals", desc: "Highly trained and background verified security personnel." },
  { icon: Cpu, title: "Advanced Technology", desc: "Latest technology and smart systems for better monitoring and control." },
  { icon: Clock, title: "24/7 Support", desc: "Round the clock monitoring and quick response anytime, anywhere." },
  { icon: Sliders, title: "Customized Solutions", desc: "Tailored security solutions as per your unique requirements." },
  { icon: Shield, title: "Trust & Reliability", desc: "Years of experience with a commitment to trust and safety." },
];

export default function Home() {
  return (
    <div className="bg-white">

      {/* ── HERO ── */}
      <section className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-14 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            {/* Left */}
            <div>
              <p className="text-sm font-semibold text-gray-500 uppercase tracking-widest mb-3">
                {COMPANY_TAGLINE}
              </p>
              <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-5">
                {COMPANY_HEADLINE}
              </h1>
              <p className="text-gray-600 text-lg leading-relaxed mb-8 max-w-lg">
                {COMPANY_DESCRIPTION}
              </p>
              <div className="flex flex-wrap gap-4">
                <Link href="/services">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1e3a8a] text-white font-semibold text-sm hover:bg-[#162d6e] transition-colors cursor-pointer shadow-md">
                    Our Services
                  </span>
                </Link>
                <button className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold text-sm hover:border-[#1e3a8a] hover:text-[#1e3a8a] transition-colors">
                  <Play className="w-4 h-4 fill-current" />
                  Watch Video
                </button>
              </div>
            </div>
            {/* Right – hero image placeholder */}
            <div className="relative">
              <div className="rounded-2xl overflow-hidden shadow-2xl gradient-primary aspect-[4/3] flex items-center justify-center">
                <div className="text-center text-white opacity-60">
                  <Shield className="w-20 h-20 mx-auto mb-3" />
                  <p className="text-sm font-medium">Security Professionals</p>
                </div>
                {/* Decorative circles */}
                <div className="absolute top-4 right-4 w-24 h-24 rounded-full bg-white/10 blur-xl" />
                <div className="absolute bottom-4 left-4 w-32 h-32 rounded-full bg-orange-400/20 blur-2xl" />
              </div>
              {/* Carousel dots */}
              <div className="flex justify-center gap-2 mt-4">
                <span className="w-2.5 h-2.5 rounded-full bg-[#1e3a8a]" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
                <span className="w-2.5 h-2.5 rounded-full bg-gray-300" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR CORE SERVICES ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Our Core Services</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CORE_SERVICES.map((s) => (
              <div key={s.title} className="border border-gray-200 rounded-xl p-6 card-hover bg-white group">
                {/* Image placeholder */}
                <div className="w-full aspect-video rounded-lg bg-gray-100 flex items-center justify-center mb-5 group-hover:bg-blue-50 transition-colors">
                  <s.icon className="w-10 h-10 text-gray-400 group-hover:text-[#1e3a8a] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 text-base mb-2">{s.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.desc}</p>
                <Link href={s.path}>
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a8a] hover:text-orange-500 transition-colors cursor-pointer">
                    Learn More <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SENIOR CITIZEN SECURITY SERVICES ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left image placeholder */}
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <div className="aspect-[4/3] bg-gradient-to-br from-[#1e3a8a] to-[#1e40af] flex items-center justify-center">
                <div className="text-center text-white opacity-70">
                  <Users className="w-20 h-20 mx-auto mb-3" />
                  <p className="text-sm font-medium">Senior Care Team</p>
                </div>
              </div>
            </div>
            {/* Right content */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Shield className="w-4 h-4 text-[#1e3a8a]" />
                <span className="text-xs font-bold text-[#1e3a8a] uppercase tracking-widest">
                  Dedicated Care & Protection
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Senior Citizen Security Services
              </h2>
              <p className="text-gray-600 leading-relaxed mb-6">
                We go beyond traditional security by offering a dedicated service with an extension of home facility for senior citizens.
              </p>
              <ul className="space-y-3 mb-8">
                {SENIOR_CARE_FEATURES.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <CheckCircle className="w-5 h-5 text-[#1e3a8a] shrink-0" />
                    <span className="text-gray-700 text-sm font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              <Link href="/senior-care-security">
                <span className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1e3a8a] text-white font-semibold text-sm hover:bg-[#162d6e] transition-colors cursor-pointer shadow-md">
                  Explore Senior Care Services
                  <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-12">Why Choose Us</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
            {WHY_US.map((item) => (
              <div key={item.title} className="text-center group">
                <div className="w-16 h-16 rounded-xl bg-gray-100 group-hover:bg-blue-50 flex items-center justify-center mx-auto mb-4 transition-colors">
                  <item.icon className="w-8 h-8 text-gray-400 group-hover:text-[#1e3a8a] transition-colors" />
                </div>
                <h3 className="font-bold text-gray-900 text-sm mb-2">{item.title}</h3>
                <p className="text-gray-500 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA BANNER ── */}
      <section className="py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="rounded-2xl border border-gray-200 bg-white overflow-hidden shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 items-center">
              {/* Left image placeholder */}
              <div className="aspect-video md:aspect-auto md:h-full bg-gradient-to-br from-gray-200 to-gray-300 flex items-center justify-center min-h-[140px]">
                <Shield className="w-14 h-14 text-gray-400" />
              </div>
              {/* Content */}
              <div className="md:col-span-2 px-8 py-8">
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Ready to Secure What Matters Most?
                </h2>
                <p className="text-gray-500 text-sm mb-6">
                  Get a free consultation and discover the right security solution for you.
                </p>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-[#1e3a8a] text-white font-semibold text-sm hover:bg-[#162d6e] transition-colors cursor-pointer shadow-md">
                    Get a Free Consultation
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── OUR CLIENTS ── */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <h2 className="text-3xl font-bold text-gray-900 text-center mb-10">Our Clients</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-4">
            {CLIENTS.map((client) => (
              <div
                key={client.id}
                className="aspect-video border border-gray-200 rounded-lg flex flex-col items-center justify-center gap-1 bg-gray-50 hover:border-[#1e3a8a] hover:bg-blue-50 transition-all group cursor-pointer p-3"
              >
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center text-white text-xs font-bold group-hover:scale-110 transition-transform">
                  {client.logo}
                </div>
                <span className="text-xs text-gray-500 text-center leading-tight font-medium">{client.name}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
          <div className="text-center mb-10">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Client Voices</span>
            <h2 className="text-3xl font-bold text-gray-900 mt-2">What Our Clients Say</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="bg-white rounded-2xl p-7 shadow-md border border-gray-100 card-hover">
                <div className="flex mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-orange-400 fill-orange-400" />
                  ))}
                </div>
                <p className="text-gray-700 leading-relaxed mb-6 italic text-sm">"{t.quote}"</p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center text-white font-semibold text-sm shrink-0">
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

    </div>
  );
}
