import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBanner from "@/components/StatsBanner";
import IntentCards from "@/components/IntentCards";
import Method from "@/components/Method";
import OutcomesGrid from "@/components/OutcomesGrid";
import Programs from "@/components/Programs";
import SoleusDeepDive from "@/components/SoleusDeepDive";
import Community from "@/components/Community";
import Testimonials from "@/components/Testimonials";
import FeaturedInsights from "@/components/FeaturedInsights";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <StatsBanner />
      <IntentCards />
      <Method />
      <OutcomesGrid />
      <Programs />
      <SoleusDeepDive />
      <Community />
      <Testimonials />
      <FeaturedInsights />
      <FinalCTA />
      <Footer />
    </main>
  );
}
