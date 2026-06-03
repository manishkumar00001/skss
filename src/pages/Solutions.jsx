import { Link } from "wouter";
import { Home as HomeIcon, Building2, Camera, ShieldCheck, Settings2, ArrowRight, CheckCircle } from "lucide-react";

const SOLUTIONS = [
  {
    icon: HomeIcon,
    title: "Smart Home Security",
    desc: "Integrated smart security systems for modern homes — app-controlled locks, cameras, sensors, and alarms that work together seamlessly.",
    features: ["Smart Door Locks", "Motion-Activated Cameras", "Mobile App Control", "Automated Alerts"],
  },
  {
    icon: Building2,
    title: "Business Security",
    desc: "End-to-end security solutions for offices, retail outlets, and commercial spaces, including access control and video surveillance.",
    features: ["Access Control Systems", "CCTV Coverage", "Employee Monitoring", "Perimeter Security"],
  },
  {
    icon: Camera,
    title: "CCTV & Surveillance",
    desc: "High-definition cameras with AI-powered analytics, night vision, and cloud storage for complete visual security coverage.",
    features: ["HD & 4K Cameras", "Night Vision", "Cloud Storage", "AI Anomaly Detection"],
  },
  {
    icon: ShieldCheck,
    title: "Security Systems",
    desc: "Comprehensive alarm and intruder detection systems with instant response — protecting your property around the clock.",
    features: ["Intruder Alarms", "Glass Break Sensors", "Panic Buttons", "24/7 Monitoring"],
  },
  {
    icon: Settings2,
    title: "Facility Management",
    desc: "Integrated security and facility management services for large-scale properties, including guard deployment and maintenance.",
    features: ["Guard Deployment", "Patrol Management", "Incident Reporting", "Maintenance Support"],
  },
];

export default function Solutions() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm font-medium text-orange-300 mb-4 border border-white/20">
            Our Solutions
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Tailored Security Solutions</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            From smart homes to large industrial facilities, we design and deploy security solutions that fit your exact needs.
          </p>
        </div>
      </section>

      {/* Solutions Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SOLUTIONS.map((sol) => (
              <div key={sol.title} className="bg-white rounded-2xl p-7 shadow-md border border-gray-100 card-hover">
                <div className="w-12 h-12 rounded-xl gradient-primary flex items-center justify-center mb-5">
                  <sol.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-xl text-gray-900 mb-3">{sol.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-5">{sol.desc}</p>
                <ul className="space-y-2 mb-6">
                  {sol.features.map((f) => (
                    <li key={f} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle className="w-4 h-4 text-[#1e3a8a] shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
                <Link href="/contact">
                  <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#1e3a8a] hover:text-orange-500 transition-colors cursor-pointer">
                    Get This Solution <ArrowRight className="w-4 h-4" />
                  </span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <h2 className="text-3xl font-bold mb-4">Not Sure Which Solution Fits?</h2>
          <p className="text-blue-100 mb-8 max-w-xl mx-auto">
            Talk to our security experts for a free assessment and personalized recommendation.
          </p>
          <Link href="/contact">
            <span className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg cursor-pointer">
              Book a Free Assessment <ArrowRight className="w-5 h-5" />
            </span>
          </Link>
        </div>
      </section>
    </div>
  );
}
