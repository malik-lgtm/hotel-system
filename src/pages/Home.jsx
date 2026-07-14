import Hero from "../components/Home/Hero";
import Destinations from "../components/Home/Destinations";
import SearchBox from "../components/home/SearchBox";
import PopularHotels from "../components/home/PopularHotels";
import WhyChooseUs from "../components/home/WhyChooseUs";
import Testimonials from "../components/home/Testimonials";
import Newsletter from "../components/home/Newsletter";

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