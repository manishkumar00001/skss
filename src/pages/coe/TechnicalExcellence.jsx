import { Code } from "lucide-react";
import CoeTemplate from "../../components/CoeTemplate";

const features = [
  { title: "Code Review Frameworks", description: "Structured peer review processes and automated tooling that elevate code quality and consistency across teams." },
  { title: "Architecture Audits", description: "In-depth review of your existing systems to identify bottlenecks, risks, and improvement opportunities." },
  { title: "DevOps Maturity Assessment", description: "We benchmark your DevOps practices and build a roadmap to achieve continuous delivery and operational excellence." },
  { title: "Engineering Standards", description: "We help you define, document, and enforce engineering standards that scale with your organization." },
  { title: "Technical Debt Management", description: "Structured programs to systematically identify and reduce technical debt — improving velocity and stability." },
  { title: "Quality Assurance Frameworks", description: "End-to-end QA strategies including automation, performance testing, and shift-left testing practices." },
];

const process = [
  { title: "Technical Assessment", description: "A comprehensive audit of your current engineering practices, tools, and codebase health." },
  { title: "Gap Analysis", description: "We map current state vs. best-in-class benchmarks and identify the highest-impact improvement areas." },
  { title: "Roadmap Design", description: "A prioritized technical excellence roadmap with quick wins and long-term structural improvements." },
  { title: "Implementation & Coaching", description: "Hands-on implementation support and coaching to embed new practices into daily engineering rhythms." },
];

const stats = [
  { value: "40%", label: "Avg. Defect Reduction" },
  { value: "60%", label: "Faster Release Cycles" },
  { value: "150+", label: "Engineering Teams Served" },
  { value: "99.9%", label: "Delivery Reliability Target" },
];

export default function TechnicalExcellence() {
  return (
    <CoeTemplate
      title="Technical Excellence"
      subtitle="Elevating Engineering Standards Across Your Organization"
      description="Technical excellence isn't a destination — it's a practice. Our Technical Excellence program embeds world-class engineering standards, review frameworks, and quality practices into the DNA of your development organization."
      icon={Code}
      iconColor="blue"
      features={features}
      process={process}
      stats={stats}
      cta="Elevate Your Engineering"
    />
  );
}
