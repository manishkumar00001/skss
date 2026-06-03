import { Zap } from "lucide-react";
import CoeTemplate from "../../components/CoeTemplate";

const features = [
  { title: "Intensive Bootcamps", description: "8–16 week immersive programs that take professionals from foundational to job-ready in record time." },
  { title: "Innovation Labs", description: "Dedicated sandboxes where teams experiment, prototype, and build real solutions under expert mentorship." },
  { title: "Hackathon Programs", description: "Structured hackathons that foster creativity, speed, and cross-functional collaboration on real business challenges." },
  { title: "Sprint-Based Learning", description: "Agile-inspired learning sprints that build skills iteratively, with retrospectives and rapid feedback loops." },
  { title: "Tech Accelerator Cohorts", description: "Select cohorts of high-potential professionals receive intensive mentorship and fast-tracked career development." },
  { title: "Leadership Acceleration", description: "Targeted programs for emerging tech leaders to fast-track their transition into management and strategy roles." },
];

const process = [
  { title: "Cohort Selection", description: "We identify high-potential candidates or teams and design the right acceleration format." },
  { title: "Immersive Delivery", description: "Intensive, hands-on sessions with expert practitioners over a compressed timeframe." },
  { title: "Real-World Projects", description: "Participants build and ship actual projects that demonstrate their newly acquired capabilities." },
  { title: "Outcome Validation", description: "Assessments, portfolio reviews, and placement support to validate and showcase accelerated skills." },
];

const stats = [
  { value: "3x", label: "Faster Skill Acquisition" },
  { value: "500+", label: "Professionals Accelerated" },
  { value: "85%", label: "Post-Program Placement Rate" },
  { value: "30+", label: "Bootcamp Programs Delivered" },
];

export default function Acceleration() {
  return (
    <CoeTemplate
      title="Acceleration"
      subtitle="Fast-Tracking Skills and Team Performance at Scale"
      description="When the pace of change demands rapid capability building, our Acceleration programs deliver. Through intensive bootcamps, innovation labs, and sprint-based learning, we help individuals and teams achieve in weeks what traditionally takes months."
      icon={Zap}
      iconColor="blue"
      features={features}
      process={process}
      stats={stats}
      cta="Accelerate Your Team"
    />
  );
}
