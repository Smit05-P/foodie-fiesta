import ReviewsSection from '@/components/ReviewsSection';

export const metadata = {
  title: 'Customer Reviews | FoodieFiesta',
  description: 'What our happy customers are saying about FoodieFiesta.',
};

export default function ReviewsPage() {
  return (
    <div className="pt-8">
      <ReviewsSection />
    </div>
  );
}
