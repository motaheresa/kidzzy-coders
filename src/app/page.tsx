import { Navbar } from "@/shared/ui/organisms/Navbar";
import { Footer } from "@/shared/ui/organisms/Footer";
import { WhatsAppFab } from "@/shared/ui/organisms/WhatsAppFab";
import { MotionController } from "@/shared/ui/organisms/MotionController";
import { Hero } from "@/features/hero/components/Hero";
import { Facts } from "@/features/facts/components/Facts";
import { WhyUs } from "@/features/why-us/components/WhyUs";
import { LearningPath } from "@/features/learning-path/components/LearningPath";
import { HowItWorks } from "@/features/how-it-works/components/HowItWorks";
import { Projects } from "@/features/projects/components/Projects";
import { SubscribeSection } from "@/features/subscriptions/components/SubscribeSection";
import { Faq } from "@/features/faq/components/Faq";
import { JoinInstructors } from "@/features/join-instructors/components/JoinInstructors";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <Facts />
        <WhyUs />
        <LearningPath />
        <HowItWorks />
        <Projects />
        <SubscribeSection />
        <Faq />
        <JoinInstructors />
      </main>
      <Footer />
      <WhatsAppFab />
      <MotionController />
    </>
  );
}
