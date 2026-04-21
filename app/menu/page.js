import MenuSection from '@/components/MenuSection';

export const metadata = {
  title: 'Our Menu | FoodieFiesta',
  description: 'Explore our wide range of delicious Indian dishes, from appetizers to desserts.',
};

export default function MenuPage() {
  return (
    <div className="pt-8">
      <MenuSection />
    </div>
  );
}
