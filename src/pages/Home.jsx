import Hero from "../components/Hero/Hero";
import Features from "../components/Features/Features";
import Statistics from "../components/Statistics/Statistics";
import GoodSamaritan from "../components/GoodSamaritan/GoodSamaritan";
import SOSBanner from "../components/SOSBanner/SOSBanner";
import HelpSteps from "../components/HelpSteps/HelpSteps";
import CTA from "../components/CTA/CTA";
import Footer from "../components/Footer/Footer";
import ScrollTop from "../components/ScrollTop/ScrollTop";
import DashboardPreview from "../components/DashboardPreview/DashboardPreview";
import HotspotMap from "../components/HotspotMap/HotspotMap";
import IndiaMap from "../components/IndiaMap/IndiaMap";

function Home() {
  return (
    <>
      <Hero />
      <Features />
      <DashboardPreview />
      <IndiaMap />
      <Statistics />
      <GoodSamaritan />
      <SOSBanner />
      <HelpSteps />
      <CTA />
      <Footer />
      <ScrollTop />
    </>
  );
}

export default Home;