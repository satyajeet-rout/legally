import InfiniteSliderBasic from "@/components/ClientCard";
import FeatureCard from "@/components/FeatureCards";
import { Footer } from "@/components/Footer";
import NavigationMenu from "@/components/Navbar";
import Hero from "@/components/neural-network-hero";
import CTACard from "@/components/ui/cta-card-1";
import { HeroGeometric } from "@/components/ui/shape-landing-hero";
import { Typewriter } from "@/components/ui/typewriter-text";
import { Computer, Database } from "lucide-react";

export default function LandingPage() {
  return (
    <>
      <NavigationMenu />
      {/* Hero section */}
      <>
        <HeroGeometric
          title1="Transform Your Law Firm With"
          title2="AI-Powered Solutions"
        />

        {/* Feature */}
        <FeatureCard />

        {/* How We Do It section */}
        <div className="w-full h-full flex flex-col relative overflow-hidden">
          <Typewriter
            text={["How We Do It", "What We Use"]}
            speed={100}
            loop={true}
            className="text-7xl font-semibold mx-auto p-10"
          />

          <Hero
            title="Enterprise-Grade LLM Training & GPU Optimization"
            description="Accelerate your AI initiatives with our specialized LLM training services. We deliver custom language models optimized for your industry needs through advanced Mistral and Ollama frameworks, ensuring maximum GPU utilization and cost-effective cloud deployment."
            ctaButtons={[
              {
                text: "Schedule Consultation",
                href: "#get-started",
                primary: true,
              },
              { text: "View showcase", href: "#showcase" },
            ]}
            microDetails={[
              "Low‑weight font",
              "Tight tracking",
              "Subtle motion",
            ]}
          />

          {/* Gpu Feature Card */}
          <div className="w-full flex justify-center m-4">
            <CTACard
              title="Custom LLM Training & Deployment"
              description=""
              lists={[
                "Specialized in custom LLM training using Mistral on Ollama",
                "Focused on efficient GPU usage",
                "Expertise in cloud deployment: AWS, GCP, Azure",
                "Scalable with Kubernetes",
              ]}
              icon={<Computer className="text-white" />}
            />
            <CTACard
              title="Multi-Agent Systems & Tools"
              description=""
              lists={[
                "Experts in building multi-agent systems using: Langchain, Crew AI",
                "Focused on efficient GPU usage",
              ]}
              icon={<Database className="text-white" />}
            />
            <CTACard
              title="Vector Databases & Infrastructure"
              description="24/7 intelligent chatbot for legal research and quick client inquiries."
              lists={[
                "Seamless integration with Vector DBs like ChromaDB",
                "Optimized for LLM + Agents architecture",
                "Full-stack knowledge of LLM orchestration tools",
                "Langchain, Crew AI, Mistral, ChromaDB, etc",
              ]}
              icon={<Database className="text-white" />}
            />
          </div>
        </div>

        {/* Client Card */}
        <InfiniteSliderBasic />

        {/* Footer */}
        <div className="max-w-7xl mx-auto">
          <Footer />
        </div>
      </>
    </>
  );
}
