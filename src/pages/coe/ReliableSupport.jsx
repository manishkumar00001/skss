import { Headphones } from "lucide-react";
import CoeTemplate from "../../components/CoeTemplate";

const features = [
  { title: "24/7 Help Desk", description: "Round-the-clock support coverage across all time zones — so your teams and projects never hit a wall when they need help most." },
  { title: "Dedicated Account Managers", description: "A single point of contact who knows your business deeply and proactively manages your entire TechNova relationship." },
  { title: "SLA-Backed Delivery", description: "Every engagement comes with defined Service Level Agreements and accountability structures for response times and outcomes." },
  { title: "Escalation Frameworks", description: "Clear escalation paths with defined ownership, so issues are resolved quickly and at the right level every time." },
  { title: "Proactive Communication", description: "Regular status updates, health checks, and risk assessments — you're never left wondering what's happening." },
  { title: "Multi-Channel Support", description: "Reach us via phone, email, chat, or your preferred project management platform. We meet you where you are." },
];

const process = [
  { title: "Onboarding", description: "We set up your support structure, define SLAs, and introduce your dedicated account team in the first week." },
  { title: "Baseline & Monitor", description: "We establish KPIs and implement monitoring tools to track support health in real time." },
  { title: "Resolve & Report", description: "Issues are addressed swiftly and documented. Monthly reports provide full transparency on support performance." },
  { title: "Continuous Improvement", description: "Quarterly reviews identify patterns, optimize processes, and improve future support delivery." },
];

const stats = [
  { value: "< 1hr", label: "Avg. First Response Time" },
  { value: "99.5%", label: "SLA Adherence Rate" },
  { value: "24/7", label: "Support Coverage" },
  { value: "4.9/5", label: "Support Satisfaction Score" },
];

export default function ReliableSupport() {
  return (
    <CoeTemplate
      title="Reliable Support"
      subtitle="Always On. Always Accountable. Always There."
      description="Great partnerships are built on trust — and trust is earned through reliable, responsive, and proactive support. Our Reliable Support pillar ensures you always have the right people and processes in place when you need them most."
      icon={Headphones}
      iconColor="orange"
      features={features}
      process={process}
      stats={stats}
      cta="Get Dedicated Support"
    />
  );
}
