'use client';
import { useState, useEffect } from 'react';

const heroSlides = [
  {
    badge: 'Our Special Dishes',
    title: 'Special Thali',
    subtitle: 'A grand platter featuring dal, paneer, sabzis, rice, rotis, and gulab jamun — a complete feast for the soul.',
    image: '/images/home-img-1 (1).png',
    gradient: 'from-amber-50 via-orange-50 to-red-50',
  },
  {
    badge: 'Chef\'s Favorite',
    title: 'Wood-fired Pizza',
    subtitle: 'Hand-tossed thin crust loaded with mozzarella, fresh veggies, and our signature tikka sauce.',
    image: '/images/home-img-2.png',
    gradient: 'from-red-50 via-orange-50 to-yellow-50',
  },
  {
    badge: 'Street Food Star',
    title: 'Pav Bhaji',
    subtitle: 'Buttery mashed vegetable curry with toasted pav buns — straight from the streets of Mumbai.',
    image: '/images/home-img-3.png',
    gradient: 'from-yellow-50 via-amber-50 to-orange-50',
  },
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent(prev => (prev + 1) % heroSlides.length);
        setIsAnimating(false);
      }, 400);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const slide = heroSlides[current];

  return (
    <section id="home" className={`relative min-h-screen flex items-center overflow-hidden bg-gradient-to-br ${slide.gradient} transition-colors duration-700`}>
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-orange-200/30 blur-3xl animate-float" />
        <div className="absolute -bottom-20 -left-20 w-60 h-60 rounded-full bg-red-200/20 blur-3xl animate-float-delayed" />
        <div className="absolute top-1/3 left-1/4 w-4 h-4 rounded-full bg-orange-400/40 animate-ping" />
        <div className="absolute top-2/3 right-1/3 w-3 h-3 rounded-full bg-red-400/30 animate-ping" style={{animationDelay: '1s'}} />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className={`transition-all duration-500 ${isAnimating ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}>
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-100 text-orange-700 text-sm font-semibold mb-6">
              <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse" />
              {slide.badge}
            </span>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-[1.1] mb-6">
              {slide.title.split(' ').map((word, i) => (
                <span key={i}>
                  {i === 1 ? (
                    <span className="bg-gradient-to-r from-orange-500 via-red-500 to-pink-500 bg-clip-text text-transparent">{word}</span>
                  ) : word}
                  {' '}
                </span>
              ))}
            </h1>
            <p className="text-lg text-gray-600 max-w-lg mb-8 leading-relaxed">
              {slide.subtitle}
            </p>
            <div className="flex flex-wrap gap-4">
              <a href="#menu" className="group inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-red-500 text-white font-semibold shadow-xl shadow-orange-500/25 hover:shadow-orange-500/40 hover:-translate-y-0.5 transition-all duration-300">
                Order Now
                <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </a>
              <a href="#about" className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-white/80 backdrop-blur text-gray-700 font-semibold border border-gray-200 hover:border-orange-300 hover:text-orange-600 transition-all">
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="flex gap-8 mt-12 pt-8 border-t border-gray-200/60">
              {[
                { value: '500+', label: 'Daily Orders' },
                { value: '50+', label: 'Menu Items' },
                { value: '4.9★', label: 'Rating' },
              ].map(stat => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div className={`relative flex justify-center transition-all duration-500 ${isAnimating ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}>
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-400/20 to-red-400/20 rounded-full blur-3xl scale-110" />
              <img
                src={slide.image}
                alt={slide.title}
                className="relative w-[400px] lg:w-[500px] h-auto drop-shadow-2xl animate-float"
              />
              {/* Floating price tag */}
              <div className="absolute -right-4 top-1/4 bg-white rounded-2xl shadow-xl px-4 py-3 animate-float-delayed">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center">
                    <span className="text-green-600 text-sm">🔥</span>
                  </div>
                  <div>
                    <div className="text-xs text-gray-500">Trending</div>
                    <div className="text-sm font-bold text-gray-900">#1 Today</div>
                  </div>
                </div>
              </div>
              {/* Floating rating */}
              <div className="absolute -left-4 bottom-1/4 bg-white rounded-2xl shadow-xl px-4 py-3 animate-float">
                <div className="flex items-center gap-2">
                  <span className="text-yellow-500 text-lg">★</span>
                  <div>
                    <div className="text-sm font-bold text-gray-900">4.9</div>
                    <div className="text-xs text-gray-500">2k+ reviews</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Slide indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => { setIsAnimating(true); setTimeout(() => { setCurrent(i); setIsAnimating(false); }, 400); }}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === current ? 'w-8 bg-orange-500' : 'w-2 bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
