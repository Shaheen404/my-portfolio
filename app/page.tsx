import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ReportModalProvider from "@/components/report/ReportModalProvider";
import Hero from "@/components/sections/Hero";
import Trajectory from "@/components/sections/Trajectory";
import Services from "@/components/sections/Services";
import ReportSection from "@/components/sections/ReportSection";
import Arsenal from "@/components/sections/Arsenal";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <ReportModalProvider>
      <Nav />
      <main>
        <Hero />
        <Trajectory />
        <Services />
        <ReportSection />
        <Arsenal />
        <Contact />
      </main>
      <Footer />
    </ReportModalProvider>
  );
}
