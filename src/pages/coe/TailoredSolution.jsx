import { Settings } from "lucide-react";
import CoeTemplate from "../../components/CoeTemplate";

const features = [
  { title: "Custom Training Curricula", description: "We design learning programs specifically around your technology stack, team structure, and business goals — no off-the-shelf templates." },
  { title: "Role-Specific Skill Mapping", description: "Every solution begins with a precise skill inventory and role-mapping exercise to ensure perfect alignment with your requirements." },
  { title: "Flexible Delivery Models", description: "Choose from on-site, virtual, hybrid, or blended models — structured around your team's schedule and preferred learning formats." },
  { title: "Workflow Integration", description: "Our solutions are embedded into your existing workflows and tools, ensuring zero disruption and maximum adoption." },
  { title: "Custom KPIs & Dashboards", description: "We define success metrics upfront and deliver real-time reporting dashboards so you can track progress at every stage." },
  { title: "Iterative Refinement", description: "Our solutions evolve with you — regular retrospectives ensure the program stays current with your changing business needs." },
];

const process = [
  { title: "Discovery Workshop", description: "A deep-dive session with your stakeholders to understand goals, challenges, culture, and constraints." },
  { title: "Solution Design", description: "Our architects design a bespoke solution blueprint, including timeline, resources, and success criteria." },
  { title: "Pilot & Validate", description: "We pilot the solution with a subset of your team and refine based on real feedback before full rollout." },
  { title: "Scale & Sustain", description: "We scale the solution across your organization and provide ongoing support to sustain long-term impact." },
];

const stats = [
  { value: "200+", label: "Custom Solutions Delivered" },
  { value: "100%", label: "Tailored to Client Goals" },
  { value: "30%", label: "Avg. Efficiency Gain" },
  { value: "4.9/5", label: "Client Satisfaction Score" },
];

export default function TailoredSolution() {
  return (
    <CoeTemplate
      title="Tailored Solution"
      subtitle="Bespoke Workforce Solutions Built Around Your Unique Needs"
      description="No two organizations are alike. Our Tailored Solution practice begins with deep discovery and ends with a fully customized program — one that fits your culture, your people, and your business strategy like a glove."
      icon={Settings}
      iconColor="orange"
      features={features}
      process={process}
      stats={stats}
      cta="Design Your Solution"
    />
  );
}
