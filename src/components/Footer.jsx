import { Link } from "wouter";
import { Shield, Mail, Phone, MapPin, Clock, Linkedin, Twitter, Facebook, Instagram } from "lucide-react";
import { COMPANY_NAME, COMPANY_SHORT_NAME, COMPANY_EMAIL, COMPANY_PHONE, COMPANY_ADDRESS, COMPANY_HOURS, SOCIAL_LINKS } from "../data/company";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "About Us", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Solutions", path: "/solutions" },
  { label: "Senior Care Security", path: "/senior-care-security" },
  { label: "Resources", path: "/resources" },
  { label: "Contact Us", path: "/contact" },
];

const serviceLinks = [
  "Residential Security",
  "Industrial Security",
  "Surveillance Solutions",
  "Access Control",
  "Security Systems",
  "Alarm Monitoring",
  "Facility Management",
];

const seniorCareLinks = [
  "24/7 Monitoring",
  "Emergency Response",
  "Home Assistance",
  "Wellness Check-ins",
  "Care Support",
];

export default function Footer() {
  return (
    <footer className="bg-[#0f1f4b] text-white">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center shrink-0">
                <Shield className="w-5 h-5 text-white" />
              </div>
              <div className="leading-tight">
                <div className="font-extrabold text-base tracking-wide">{COMPANY_SHORT_NAME}</div>
                <div className="text-orange-400 text-[10px] font-semibold tracking-wider">SECURITY SERVICES</div>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-5">
              Delivering dependable security solutions for homes, businesses and communities.
            </p>
            <div className="flex items-center gap-2">
              <a href={SOCIAL_LINKS.facebook} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-orange-500 flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={SOCIAL_LINKS.linkedin} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-orange-500 flex items-center justify-center transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href={SOCIAL_LINKS.twitter} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-orange-500 flex items-center justify-center transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href={SOCIAL_LINKS.instagram} target="_blank" rel="noopener noreferrer"
                className="w-8 h-8 rounded-lg bg-white/10 hover:bg-orange-500 flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-orange-400 mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.path + link.label}>
                  <Link href={link.path}>
                    <span className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">
                      {link.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-orange-400 mb-4">Services</h3>
            <ul className="space-y-2">
              {serviceLinks.map((label) => (
                <li key={label}>
                  <Link href="/services">
                    <span className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Senior Care Services */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-orange-400 mb-4">Senior Care Services</h3>
            <ul className="space-y-2">
              {seniorCareLinks.map((label) => (
                <li key={label}>
                  <Link href="/senior-care-security">
                    <span className="text-gray-400 hover:text-white text-sm transition-colors cursor-pointer">
                      {label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-semibold text-sm uppercase tracking-wider text-orange-400 mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-orange-400 mt-0.5 shrink-0" />
                <span className="text-gray-400 text-sm">{COMPANY_ADDRESS}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-orange-400 shrink-0" />
                <a href={`tel:${COMPANY_PHONE}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {COMPANY_PHONE}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-orange-400 shrink-0" />
                <a href={`mailto:${COMPANY_EMAIL}`} className="text-gray-400 hover:text-white text-sm transition-colors">
                  {COMPANY_EMAIL}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-orange-400 shrink-0" />
                <span className="text-gray-400 text-sm">{COMPANY_HOURS}</span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} {COMPANY_NAME}. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="hover:text-gray-300 cursor-pointer transition-colors">Privacy Policy</span>
            <span className="text-gray-600">|</span>
            <span className="hover:text-gray-300 cursor-pointer transition-colors">Terms & Conditions</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
