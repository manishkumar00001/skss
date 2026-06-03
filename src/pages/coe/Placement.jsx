import { Briefcase } from "lucide-react";
import CoeTemplate from "../../components/CoeTemplate";

const features = [
  { title: "AI-Powered Job Matching", description: "Our intelligent matching engine analyzes 50+ factors to connect professionals with roles where they'll truly thrive." },
  { title: "Career Counseling", description: "One-on-one sessions with placement specialists to map out the ideal career trajectory for each candidate." },
  { title: "Interview Coaching", description: "Mock interviews, technical coaching, and soft-skills preparation tailored to the target role and company." },
  { title: "Resume & Profile Optimization", description: "Expert review and rewriting of resumes, LinkedIn profiles, and portfolios to maximize visibility and response rates." },
  { title: "Salary Negotiation Support", description: "Market benchmarking and negotiation coaching to help professionals secure the compensation they deserve." },
  { title: "Post-Placement Follow-Up", description: "90-day check-ins and ongoing support to ensure successful transitions and long-term role satisfaction." },
];

const process = [
  { title: "Profile Building", description: "We create a comprehensive profile covering skills, experience, goals, and culture preferences." },
  { title: "Opportunity Matching", description: "Our team identifies the best-fit opportunities from our live client network and job pipeline." },
  { title: "Preparation", description: "Targeted interview prep, resume polish, and role-specific coaching before every interview." },
  { title: "Placement & Support", description: "We manage the offer process and provide post-placement support through the first 90 days." },
];

const stats = [
  { value: "5,000+", label: "Professionals Placed" },
  { value: "48hrs", label: "Avg. Time to Match" },
  { value: "92%", label: "Offer Acceptance Rate" },
  { value: "97%", label: "90-Day Retention Rate" },
];

export default function Placement() {
  return (
    <CoeTemplate
      title="Placement"
      subtitle="Matching the Right Talent to the Right Opportunity"
      description="Our Placement service goes beyond job boards and resumes. We build deep relationships with both candidates and clients to ensure every match is built on alignment — in skills, culture, and long-term ambition."
      icon={Briefcase}
      iconColor="orange"
      features={features}
      process={process}
      stats={stats}
      cta="Find Your Next Role"
    />
  );
}
