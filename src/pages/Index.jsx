
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Curriculum from "@/components/Curriculum";
import Testimonials from "@/components/Testimonials";
import CTA from "@/components/CTA";

const Index = () => {
  return (
    <div className="min-h-screen">
      <main>
        <Hero />
        <Features />
        <Curriculum />
        <Testimonials />
        <CTA />
      </main>
    </div>
  );
};

export default Index;
