import { Heart } from "lucide-react";
import CoeTemplate from "../../components/CoeTemplate";

const features = [
  { title: "Quarterly Business Reviews", description: "Structured QBRs with your leadership team to review progress, adjust strategy, and align on upcoming goals." },
  { title: "Customized Reporting", description: "Tailored dashboards and reporting packages that surface the metrics your leadership team actually cares about." },
  { title: "Advisory Board Access", description: "Select clients gain access to our advisory network for peer insights, industry benchmarks, and strategic guidance." },
  { title: "Feedback Loops", description: "Continuous client feedback mechanisms — surveys, pulse checks, and open-door access — to ensure we're always on track." },
  { title: "Executive Sponsorship", description: "Every enterprise account is backed by an executive sponsor from TechNova who ensures strategic alignment at the highest level." },
  { title: "Flexible Engagement Models", description: "We adapt our structure, pricing, and terms to match your organization's budget cycles, procurement preferences, and strategic timeline." },
];

const process = [
  { title: "Discovery & Alignment", description: "We invest time upfront to understand your strategic priorities, stakeholders, and definition of success." },
  { title: "Co-Create the Plan", description: "Together, we design an engagement plan with clear milestones, KPIs, and accountability frameworks." },
  { title: "Deliver with Transparency", description: "Every decision, update, and challenge is communicated proactively — no surprises, ever." },
  { title: "Evolve Together", description: "We continuously adapt our approach as your business grows and your needs evolve." },
];

const stats = [
  { value: "98%", label: "Client Satisfaction Score" },
  { value: "94%", label: "Year-1 Renewal Rate" },
  { value: "7yr+", label: "Avg. Client Relationship Length" },
  { value: "300+", label: "Active Client Partners" },
];

export default function ClientCentric() {
  return (
    <CoeTemplate
      title="Client-Centric Approach"
      subtitle="Your Success is Our North Star"
      description="At TechNova, every decision we make starts with one question: what's best for the client? Our Client-Centric Approach isn't a department — it's a philosophy embedded in every interaction, every delivery, and every relationship we build."
      icon={Heart}
      iconColor="blue"
      features={features}
      process={process}
      stats={stats}
      cta="Start a Partnership"
    />
  );
}
