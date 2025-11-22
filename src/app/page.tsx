import Hero from "@/components/Hero";
import HighlightGrid from "@/components/HighlightGrid";
import CurriculumShowcase from "@/components/CurriculumShowcase";
import Testimonials from "@/components/Testimonials";
import MetricsStrip from "@/components/MetricsStrip";
import FAQ from "@/components/FAQ";
import CallToAction from "@/components/CallToAction";
import Footer from "@/components/Footer";

export default function Home(): JSX.Element {
  return (
    <main className="flex min-h-screen flex-col bg-slate-950">
      <Hero />
      <MetricsStrip />
      <HighlightGrid />
      <CurriculumShowcase />
      <Testimonials />
      <FAQ />
      <CallToAction />
      <Footer />
    </main>
  );
}
