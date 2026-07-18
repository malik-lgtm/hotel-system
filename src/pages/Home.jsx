import Hero from "../components/Home/Hero";
import Destinations from "../components/Home/Destinations";
import SearchBox from "../components/Home/SearchBox";
import PopularHotels from "../components/Home/PopularHotels";
import WhyChooseUs from "../components/Home/WhyChooseUs";
import Testimonials from "../components/Home/Testimonials";
import Newsletter from "../components/Home/Newsletter";

const Home = () => {
  return (
    <>
      <Hero />
      <Destinations/>

      <SearchBox/>

      <PopularHotels/>

      <WhyChooseUs/>

      <Testimonials/>
      
      <Newsletter/>
    </>
  );
};

export default Home;