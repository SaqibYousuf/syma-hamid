import Hero from "@/components/inner-alchemy/hero";
import Experience from "@/components/inner-alchemy/experience";
import Journey from "@/components/inner-alchemy/journey";
import HowWork from "@/components/inner-alchemy/how-work";
import InnerAlchemySection from "@/components/inner-alchemy/InnerAlchemySection";

export const metadata = {
  title: "Inner Alchemy Sessions",
  description: "Each session is a 60-minute deep dive designed to help you understand the patterns beneath what you're experiencing, reframe limiting narratives, and move forward with greater clarity.",
};

export default function InnerAlchemyPage() {
  return (
    <div>
      <InnerAlchemySection />
      {/* <Hero /> */}
      {/* <Experience />
      <Journey /> */}
      {/* <HowWork /> */}
    </div>
  );
}
