import CustomCursor from "@/components/CustomCursor";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import MarqueeBanner from "@/components/MarqueeBanner";
import About from "@/components/About";
import Companies from "@/components/Companies";
import Skills from "@/components/Skills";
import AchievementsAnalytics from "@/components/AchievementsAnalytics";
import Campaigns from "@/components/Campaigns";
import Services from "@/components/Services";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <CustomCursor />
      <Navbar />
      <main>
        <Hero />
        <MarqueeBanner />
        <About />
        <Companies />
        <Skills />
        <AchievementsAnalytics />
        <Campaigns />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
