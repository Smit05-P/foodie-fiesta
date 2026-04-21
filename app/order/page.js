import OrderSection from '@/components/OrderSection';

export const metadata = {
  title: 'Order Now | FoodieFiesta',
  description: 'Place your order with FoodieFiesta and enjoy a delicious meal delivered to your door.',
};

export default function OrderPage() {
  return (
    <div className="pt-8">
      <OrderSection />
    </div>
  );
}
