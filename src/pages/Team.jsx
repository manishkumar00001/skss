import { useState } from "react";
import { Linkedin, Mail, Users } from "lucide-react";
import { TEAM_MEMBERS, DEPARTMENTS } from "../data/team";

export default function Team() {
  const [active, setActive] = useState("All");

  const filtered = active === "All" ? TEAM_MEMBERS : TEAM_MEMBERS.filter((m) => m.department === active);

  return (
    <div>
      {/* Hero */}
      <section className="gradient-primary text-white section-padding">
        <div className="container-max">
          <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-sm text-orange-300 font-medium mb-4 border border-white/20">
            Our Team
          </span>
          <h1 className="text-4xl md:text-5xl font-bold mb-4 max-w-3xl">
            Meet the People Behind Our Success
          </h1>
          <p className="text-blue-100 text-lg max-w-2xl leading-relaxed">
            Our diverse team of experts brings decades of combined experience in IT staffing, training, consulting, and client success.
          </p>
        </div>
      </section>

      {/* Department Filter */}
      <section className="bg-white border-b border-gray-100 sticky top-16 z-40">
        <div className="container-max px-4 md:px-8">
          <div className="flex items-center gap-2 overflow-x-auto py-4 scrollbar-none">
            {DEPARTMENTS.map((d) => (
              <button
                key={d}
                onClick={() => setActive(d)}
                className={`shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  active === d
                    ? "gradient-primary text-white shadow-md"
                    : "bg-gray-100 text-gray-600 hover:bg-blue-50 hover:text-[#1e3a8a]"
                }`}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Team Grid */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((member) => (
              <div key={member.id} className="bg-white rounded-2xl p-6 shadow-md card-hover border border-gray-100 text-center">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center text-white font-bold text-lg mx-auto mb-4">
                  {member.avatar}
                </div>
                <span className="inline-block px-3 py-0.5 rounded-full bg-blue-50 text-[#1e3a8a] text-xs font-medium mb-2">
                  {member.department}
                </span>
                <h3 className="font-bold text-gray-900 text-base mb-0.5">{member.name}</h3>
                <p className="text-orange-500 text-sm font-medium mb-3">{member.role}</p>
                <p className="text-gray-600 text-sm leading-relaxed mb-4">{member.bio}</p>
                <div className="flex justify-center gap-2">
                  <a
                    href={member.linkedin}
                    className="w-8 h-8 rounded-lg bg-blue-50 hover:gradient-primary hover:text-white flex items-center justify-center text-[#1e3a8a] transition-all"
                  >
                    <Linkedin className="w-4 h-4" />
                  </a>
                  <a
                    href={`mailto:${member.email}`}
                    className="w-8 h-8 rounded-lg bg-orange-50 hover:gradient-accent hover:text-white flex items-center justify-center text-orange-500 transition-all"
                  >
                    <Mail className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>
          {filtered.length === 0 && (
            <div className="text-center py-16 text-gray-400">
              <Users className="w-12 h-12 mx-auto mb-3 opacity-40" />
              <p>No team members found in this department.</p>
            </div>
          )}
        </div>
      </section>

      {/* Join CTA */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="gradient-primary rounded-3xl p-10 text-white text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-3">Want to Join Our Team?</h2>
            <p className="text-blue-100 mb-7 max-w-lg mx-auto">
              We're always looking for passionate, talented people to join our growing family.
            </p>
            <a
              href="/careers"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl gradient-accent text-white font-semibold hover:opacity-90 transition-opacity shadow-lg"
            >
              View Open Positions
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
