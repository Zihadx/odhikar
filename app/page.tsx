import AboutMission from "./src/components/About";
import CoreRights from "./src/components/CoreRights";
import CTABanner from "./src/components/CTABanner";
import FeaturedStories from "./src/components/FeaturedStories";
import Footer from "./src/components/Footer";
import GetInvolved from "./src/components/GetInvolved";
import GlobalReach from "./src/components/GlobalReach";
import Header from "./src/components/Header";
import ImpactStats from "./src/components/ImpactStats";
import LatestNews from "./src/components/LatestNews";
import Navbar from "./src/components/Navbar";
import Newsletter from "./src/components/Newsletter";
import Projects from "./src/components/Projects";
import SocialFeed from "./src/components/SocialFeed";
import Testimonials from "./src/components/Testimonials";


export default function Home() {
  return (
    <>
      <Navbar />
      <Header />
      <AboutMission />
      <CoreRights />
      <FeaturedStories />
      <ImpactStats/>
      <GetInvolved />
      <Projects />
      <Testimonials />
      <LatestNews />
      <GlobalReach />
      <Newsletter />
      <SocialFeed />
      <CTABanner />
      <Footer />
    </>
  );
}
