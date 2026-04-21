import HeroSection from '@/components/HeroSection';
import DishesSection from '@/components/DishesSection';
import AboutSection from '@/components/AboutSection';

export const metadata = {
  title: 'FoodieFiesta — Taste the Fiesta | Indian Food Delivery',
  description: 'Experience the finest Indian, Chinese, and Italian cuisines delivered to your doorstep. Join the fiesta of flavors today!',
};

export default function Home() {
  return (
    <>
      <HeroSection />
      <DishesSection />
      <AboutSection teaser={true} />
    </>
  );
}
