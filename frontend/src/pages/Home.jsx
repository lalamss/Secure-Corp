import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Services from "../components/Services";
import WhyChoose from "../components/WhyChoose";
import Stats from "../components/Stats";
import DashboardPreview from "../components/DashboardPreview";
import CallToAction from "../components/CallToAction";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <WhyChoose />
      <Stats />
      <DashboardPreview />
      <CallToAction />
      <Footer />
    </>
  );
}

export default Home;