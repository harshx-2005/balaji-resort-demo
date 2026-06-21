import HeroSection from '@/components/HeroSection';
import WhyUs from '@/components/WhyUs';
import ReelsSection from '@/components/ReelsSection';
import RoomsShowcase from '@/components/RoomsShowcase';
import ExperiencesShowcase from '@/components/ExperiencesShowcase';
import TrustSection from '@/components/TrustSection';
import ReviewsSlider from '@/components/ReviewsSlider';
import AboutTeaser from '@/components/AboutTeaser';
import LocationSection from '@/components/LocationSection';

export default function Home() {
  return (
    <>
      <HeroSection />
      <WhyUs />
      <RoomsShowcase />
      <ReelsSection />
      <ExperiencesShowcase />
      <TrustSection />
      <ReviewsSlider />
      <AboutTeaser />
      <LocationSection />
    </>
  );
}
