import type { Metadata } from "next";
import { Navbar } from "@/shared/ui/organisms/Navbar";
import { Footer } from "@/shared/ui/organisms/Footer";
import { WhatsAppFab } from "@/shared/ui/organisms/WhatsAppFab";
import { MotionController } from "@/shared/ui/organisms/MotionController";
import { JoinInstructors } from "@/features/join-instructors/components/JoinInstructors";

const title = "انضم لفريق مدرسين كيدزي كودرز";
const description =
  "بتدرس برمجة للاطفال؟ قدم كمدرس في كيدزي كودرز: حصص اونلاين من بيتك، مواعيد مرنة، ومنهج جاهز في Scratch وMIT App Inventor وp5.js وPython.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/join" },
  openGraph: { title, description, url: "/join" },
};

export default function JoinPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <JoinInstructors />
      </main>
      <Footer />
      <WhatsAppFab />
      <MotionController />
    </>
  );
}
