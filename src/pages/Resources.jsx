import { Link } from "wouter";
import { BookOpen, Lightbulb, FileText, HelpCircle, ArrowRight, Calendar } from "lucide-react";

const BLOG_POSTS = [
  { id: 1, category: "Security Tips", title: "10 Essential Home Security Tips Every Homeowner Should Know", date: "May 28, 2026", readTime: "5 min read" },
  { id: 2, category: "Industry Insights", title: "How AI is Revolutionising Surveillance and Threat Detection", date: "May 15, 2026", readTime: "7 min read" },
  { id: 3, category: "Senior Care", title: "Why Senior Citizens Need Specialised Security Services in 2026", date: "May 5, 2026", readTime: "6 min read" },
  { id: 4, category: "Technology", title: "Smart Locks vs Traditional Locks: Which is Right for Your Home?", date: "Apr 22, 2026", readTime: "4 min read" },
  { id: 5, category: "Business Security", title: "Top 5 Security Mistakes Businesses Make and How to Avoid Them", date: "Apr 10, 2026", readTime: "6 min read" },
  { id: 6, category: "Case Studies", title: "How SecureShield Protected a 200-Unit Residential Complex", date: "Mar 30, 2026", readTime: "8 min read" },
];

const SECURITY_TIPS = [
  "Always install cameras at entry points — doors, windows, and garage entrances.",
  "Use smart locks with time-limited access codes for domestic workers.",
  "Keep your security system firmware updated to prevent cyber vulnerabilities.",
  "Ensure exterior lighting covers all blind spots around your property.",
  "Register your property with local neighbourhood watch programs.",
  "Never share alarm codes — change them every 3 months as a best practice.",
];

const FAQS = [
  { q: "How quickly can SecureShield install a security system?", a: "Most residential installations are completed within 1-2 business days after the site survey. Larger commercial projects are scheduled based on scope." },
  { q: "Do you offer maintenance and after-sales support?", a: "Yes. All our systems come with comprehensive annual maintenance contracts (AMC) and 24/7 technical support." },
  { q: "Can I monitor my cameras remotely on my phone?", a: "Absolutely. All our IP-based surveillance systems support mobile app access on iOS and Android for real-time remote viewing." },
  { q: "What areas do you currently service?", a: "We operate across major cities and surrounding regions. Contact us to confirm service availability in your specific area." },
  { q: "Is there a trial period for the Senior Care Security service?", a: "Yes, we offer a 30-day trial period for Senior Care Security services so families can assess the service quality before committing." },
];

export default function Resources() {
  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max text-center">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm font-medium text-orange-300 mb-4 border border-white/20">
            Knowledge Hub
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Resources</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            Security tips, expert articles, case studies, and FAQs to help you make informed decisions about your safety.
          </p>
        </div>
      </section>

      {/* Resource Types */}
      <section className="py-10 bg-white border-b border-gray-100">
        <div className="container-max">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              { icon: BookOpen, label: "Blog & Articles", count: "24 Posts" },
              { icon: Lightbulb, label: "Security Tips", count: "30+ Tips" },
              { icon: FileText, label: "Case Studies", count: "12 Studies" },
              { icon: HelpCircle, label: "FAQs", count: "20 Questions" },
            ].map((item) => (
              <div key={item.label} className="flex flex-col items-center gap-2 p-5 rounded-xl border border-gray-200 hover:border-[#1e3a8a] hover:bg-blue-50 transition-all cursor-pointer text-center">
                <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <span className="font-semibold text-gray-900 text-sm">{item.label}</span>
                <span className="text-xs text-gray-500">{item.count}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-10">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Latest Posts</span>
            <h2 className="section-title mt-2">Blog & Articles</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BLOG_POSTS.map((post) => (
              <div key={post.id} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100 card-hover">
                <div className="aspect-video bg-gradient-to-br from-[#1e3a8a]/10 to-[#1e3a8a]/5 flex items-center justify-center">
                  <BookOpen className="w-10 h-10 text-[#1e3a8a]/30" />
                </div>
                <div className="p-6">
                  <span className="inline-block px-3 py-1 rounded-full bg-orange-50 text-orange-600 text-xs font-semibold mb-3">
                    {post.category}
                  </span>
                  <h3 className="font-bold text-gray-900 text-base mb-3 leading-snug">{post.title}</h3>
                  <div className="flex items-center gap-3 text-xs text-gray-500">
                    <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" />{post.date}</span>
                    <span>·</span>
                    <span>{post.readTime}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Tips */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Expert Advice</span>
              <h2 className="text-3xl font-bold text-gray-900 mt-2 mb-6">Quick Security Tips</h2>
              <ul className="space-y-4">
                {SECURITY_TIPS.map((tip, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-6 h-6 rounded-full gradient-accent text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                      {i + 1}
                    </span>
                    <span className="text-gray-700 text-sm leading-relaxed">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="gradient-primary rounded-3xl p-8 text-white">
              <h3 className="text-2xl font-bold mb-4">Get a Free Security Audit</h3>
              <p className="text-blue-100 mb-6 text-sm leading-relaxed">
                Our experts will assess your home or business and provide a detailed security report with recommendations — completely free of charge.
              </p>
              <Link href="/contact">
                <span className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white text-[#1e3a8a] font-semibold text-sm hover:bg-orange-50 transition-colors cursor-pointer">
                  Request Audit <ArrowRight className="w-4 h-4" />
                </span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="section-padding bg-gray-50">
        <div className="container-max max-w-3xl">
          <div className="text-center mb-10">
            <span className="text-orange-500 font-semibold text-sm uppercase tracking-widest">Have Questions?</span>
            <h2 className="section-title mt-2">Frequently Asked Questions</h2>
          </div>
          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
                <h3 className="font-bold text-gray-900 mb-2 text-sm">{faq.q}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
