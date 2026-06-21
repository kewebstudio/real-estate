import Hero from "../components/Hero";
import SearchBar from "../components/SearchBar";
import FeaturedProperties from "../components/FeaturedProperties";
import WhyChooseUs from "../components/WhyChooseUs";
import Services from "../components/Services";
import Stats from "../components/Stats";
import Testimonials from "../components/Testimonials";
import CTA from "../components/CTA";

const Home = () => {
  return (
    <>
      <Hero />

      <SearchBar />

      <FeaturedProperties />

      <WhyChooseUs />

      <Services />

      <Stats />

      <Testimonials />

      <CTA />
    </>
  );
};

export default Home;