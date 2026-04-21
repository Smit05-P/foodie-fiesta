import Link from 'next/link';

export default function AboutSection({ teaser = false }) {
  const features = [
    { icon: '🚚', title: 'Free Delivery', desc: 'On orders above ₹299' },
    { icon: '💳', title: 'Easy Payments', desc: 'UPI, Cards & COD' },
    { icon: '🎧', title: '24/7 Support', desc: 'Always here for you' },
  ];

  return (
    <section id="about" className="py-20 lg:py-28 bg-gradient-to-br from-orange-50/50 via-white to-red-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-br from-orange-200/40 to-red-200/40 rounded-3xl blur-2xl group-hover:blur-3xl transition-all duration-500" />
            <div className="relative overflow-hidden rounded-3xl shadow-2xl">
              <img
                src="/images/about-img.png"
                alt="About FoodieFiesta"
                loading="lazy"
                className="w-full h-auto group-hover:scale-105 transition-transform duration-700"
              />
            </div>
            {/* Floating card */}
            <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-5 animate-float">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center text-2xl">👨‍🍳</div>
                <div>
                  <div className="text-sm font-bold text-gray-900">Expert Chefs</div>
                  <div className="text-xs text-gray-500">15+ years experience</div>
                </div>
              </div>
            </div>
          </div>

          {/* Content */}
          <div>
            <span className="inline-block px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-4">
              About Us
            </span>
            <h2 className="text-4xl lg:text-5xl font-extrabold text-gray-900 mb-6 leading-tight">
              Why Choose{' '}
              <span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">
                FoodieFiesta?
              </span>
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              We believe great food is more than just taste — it's an experience. Our chefs blend
              traditional recipes with modern techniques, using only the freshest ingredients sourced
              from local farms and trusted suppliers.
            </p>
            <p className="text-gray-600 leading-relaxed mb-8">
              From the bustling streets of Mumbai to the royal kitchens of Rajasthan, every dish
              on our menu tells a story. We're not just serving food — we're serving memories.
            </p>

            {!teaser && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
                {features.map(feat => (
                  <div key={feat.title} className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm hover:shadow-md hover:border-orange-200 transition-all group/card">
                    <div className="text-3xl mb-3">{feat.icon}</div>
                    <div className="font-bold text-gray-900 text-sm mb-1">{feat.title}</div>
                    <div className="text-xs text-gray-500">{feat.desc}</div>
                  </div>
                ))}
              </div>
            )}

            <Link href="/menu" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all">
              Explore Menu
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
