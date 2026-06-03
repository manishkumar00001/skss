import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle } from "lucide-react";
import { COMPANY_EMAIL, COMPANY_PHONE, COMPANY_ADDRESS } from "../data/company";

const SERVICES_OPTIONS = [
  "IT Staffing",
  "Training & Upskilling",
  "Managed Services",
  "Technology Consulting",
  "Centre of Excellence",
  "Other",
];

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", company: "", service: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Name is required";
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = "Valid email is required";
    if (!form.message.trim()) e.message = "Message is required";
    return e;
  };

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setErrors((prev) => ({ ...prev, [e.target.name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const errs = validate();
    if (Object.keys(errs).length > 0) {
      setErrors(errs);
      return;
    }
    setSubmitted(true);
  };

  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            Contact Us
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            Let's Start a Conversation
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            Whether you need top IT talent, a custom training program, or strategic workforce advice — our team is ready to help.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Contact Info */}
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-2">Get in Touch</h2>
                <p className="text-gray-600 text-sm leading-relaxed">
                  Reach out through any of the channels below or fill in the form and we'll respond within one business day.
                </p>
              </div>

              <div className="space-y-4">
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-0.5">Our Office</div>
                    <div className="text-gray-600 text-sm">{COMPANY_ADDRESS}</div>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-0.5">Phone</div>
                    <a href={`tel:${COMPANY_PHONE}`} className="text-gray-600 text-sm hover:text-[#1e3a8a] transition-colors">
                      {COMPANY_PHONE}
                    </a>
                  </div>
                </div>
                <div className="flex items-start gap-4 p-4 bg-white rounded-xl border border-gray-100 shadow-sm">
                  <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 text-sm mb-0.5">Email</div>
                    <a href={`mailto:${COMPANY_EMAIL}`} className="text-gray-600 text-sm hover:text-[#1e3a8a] transition-colors">
                      {COMPANY_EMAIL}
                    </a>
                  </div>
                </div>
              </div>

              <div className="p-5 bg-blue-50 rounded-xl border border-blue-100">
                <h3 className="font-semibold text-[#1e3a8a] mb-2 text-sm">Business Hours</h3>
                <div className="space-y-1 text-sm text-gray-600">
                  <div className="flex justify-between"><span>Monday – Friday</span><span className="font-medium">8AM – 7PM PST</span></div>
                  <div className="flex justify-between"><span>Saturday</span><span className="font-medium">9AM – 2PM PST</span></div>
                  <div className="flex justify-between"><span>Sunday</span><span className="text-gray-400">Closed</span></div>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-md border border-gray-100 p-8">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-green-500" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">Message Sent!</h3>
                  <p className="text-gray-600 max-w-sm">
                    Thank you for reaching out. Our team will get back to you within one business day.
                  </p>
                  <button
                    onClick={() => { setSubmitted(false); setForm({ name: "", email: "", company: "", service: "", message: "" }); }}
                    className="mt-6 px-6 py-2.5 rounded-xl gradient-primary text-white font-medium text-sm hover:opacity-90 transition-opacity"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-gray-900 mb-6">Send Us a Message</h2>
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Full Name *</label>
                        <input
                          type="text"
                          name="name"
                          value={form.name}
                          onChange={handleChange}
                          placeholder="John Smith"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 ${
                            errors.name ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50 focus:bg-white focus:border-[#1e3a8a]"
                          }`}
                        />
                        {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Email Address *</label>
                        <input
                          type="email"
                          name="email"
                          value={form.email}
                          onChange={handleChange}
                          placeholder="john@company.com"
                          className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 ${
                            errors.email ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50 focus:bg-white focus:border-[#1e3a8a]"
                          }`}
                        />
                        {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Company</label>
                        <input
                          type="text"
                          name="company"
                          value={form.company}
                          onChange={handleChange}
                          placeholder="Acme Corp"
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#1e3a8a] text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 transition-colors"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1.5">Service of Interest</label>
                        <select
                          name="service"
                          value={form.service}
                          onChange={handleChange}
                          className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-gray-50 focus:bg-white focus:border-[#1e3a8a] text-sm focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 transition-colors"
                        >
                          <option value="">Select a service</option>
                          {SERVICES_OPTIONS.map((s) => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1.5">Message *</label>
                      <textarea
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        rows={5}
                        placeholder="Tell us about your needs..."
                        className={`w-full px-4 py-2.5 rounded-xl border text-sm resize-none transition-colors focus:outline-none focus:ring-2 focus:ring-[#1e3a8a]/30 ${
                          errors.message ? "border-red-400 bg-red-50" : "border-gray-200 bg-gray-50 focus:bg-white focus:border-[#1e3a8a]"
                        }`}
                      />
                      {errors.message && <p className="mt-1 text-xs text-red-500">{errors.message}</p>}
                    </div>
                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 py-3 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-md"
                    >
                      <Send className="w-4 h-4" />
                      Send Message
                    </button>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
