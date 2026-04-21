import AboutSection from '@/components/AboutSection';

export const metadata = {
  title: 'About Us | FoodieFiesta',
  description: 'Learn more about FoodieFiesta, our history, our chefs, and our commitment to quality food.',
};

export default function AboutPage() {
  return (
    <div className="pt-8 text-white">
      <AboutSection />
    </div>
  );
}
