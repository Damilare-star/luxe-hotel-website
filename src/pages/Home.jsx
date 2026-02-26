import HeroSection from '../components/HeroSection';
import AboutPreview from '../components/AboutPreview';
import RoomsPreview from '../components/RoomsPreview';
import AmenitiesSection from '../components/AmenitiesSection';
import ExperienceSection from '../components/ExperienceSection';
import Testimonials from '../components/Testimonials';
import GalleryPreview from '../components/GalleryPreview';
import BookingWidget from '../components/BookingWidget';
import Newsletter from '../components/Newsletter';

const Home = () => {
  return (
    <div>
      <HeroSection />
      <AboutPreview />
      <RoomsPreview />
      <AmenitiesSection />
      <ExperienceSection />
      <Testimonials />
      <GalleryPreview />
      <BookingWidget />
      <Newsletter />
    </div>
  );
};

export default Home;
