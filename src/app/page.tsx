import { Navbar } from "@/shared/ui/organisms/Navbar";
import { Footer } from "@/shared/ui/organisms/Footer";
import { WhatsAppFab } from "@/shared/ui/organisms/WhatsAppFab";
import { MotionController } from "@/shared/ui/organisms/MotionController";
import { Hero } from "@/features/hero/components/Hero";
import { WhyUs } from "@/features/why-us/components/WhyUs";
import { LearningPath } from "@/features/learning-path/components/LearningPath";
import { Projects } from "@/features/projects/components/Projects";
import { SubscribeSection } from "@/features/subscriptions/components/SubscribeSection";
import { Faq } from "@/features/faq/components/Faq";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <WhyUs />
        <LearningPath />
        <Projects />
        <SubscribeSection />
        <Faq />
      </main>
      <Footer />
      <WhatsAppFab />
      <MotionController />
    </>
  );
}
