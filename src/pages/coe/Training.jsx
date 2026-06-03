import { GraduationCap } from "lucide-react";
import CoeTemplate from "../../components/CoeTemplate";

const features = [
  { title: "Instructor-Led Training", description: "Live, expert-led sessions in cloud, DevOps, AI, cybersecurity, and more — delivered in-person or virtually." },
  { title: "1:1 Coaching Sessions", description: "Personalized coaching from senior practitioners to accelerate individual growth and skill gaps." },
  { title: "Self-Paced Online Paths", description: "Curated learning paths on our LMS platform that professionals can complete at their own pace." },
  { title: "Certification Preparation", description: "Structured prep programs for AWS, Azure, GCP, Kubernetes, PMP, and 30+ industry certifications." },
  { title: "Cohort-Based Programs", description: "Group learning experiences that combine peer collaboration with structured curriculum delivery." },
  { title: "Custom Corporate Curricula", description: "Bespoke training programs designed around your organization's technology stack and business goals." },
];

const process = [
  { title: "Needs Assessment", description: "We evaluate your team's current skill levels, gaps, and organizational training objectives." },
  { title: "Program Design", description: "Our instructional designers build a customized curriculum aligned to your goals." },
  { title: "Delivery", description: "Expert trainers deliver the program through your preferred format — live, virtual, or blended." },
  { title: "Evaluation & Reporting", description: "We measure outcomes, track progress, and provide detailed reports and recommendations." },
];

const stats = [
  { value: "100+", label: "Training Programs" },
  { value: "10,000+", label: "Professionals Trained" },
  { value: "95%", label: "Completion Rate" },
  { value: "4.8/5", label: "Avg. Satisfaction Score" },
];

export default function Training() {
  return (
    <CoeTemplate
      title="Training & Coaching"
      subtitle="Building Skills That Drive Careers and Businesses Forward"
      description="Our Training & Coaching programs are designed to accelerate individual and team performance. From foundational skills to advanced specializations, we deliver learning experiences that create measurable impact."
      icon={GraduationCap}
      iconColor="blue"
      features={features}
      process={process}
      stats={stats}
      cta="Start Training Today"
    />
  );
}
