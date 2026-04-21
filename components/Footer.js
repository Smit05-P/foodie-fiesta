import Link from 'next/link';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Menu', href: '/menu' },
    { name: 'Reviews', href: '/reviews' },
    { name: 'Order', href: '/order' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg">
                <span className="text-white text-lg">🍽️</span>
              </div>
              <span className="text-xl font-bold">
                Foodie<span className="text-orange-400">Fiesta</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Bringing you the finest flavors from across India, delivered fast and fresh to your doorstep.
            </p>
            <div className="flex gap-3">
              {['Facebook', 'Instagram', 'Twitter'].map(social => (
                <a
                  key={social}
                  href="#"
                  className="w-10 h-10 rounded-xl bg-gray-800 hover:bg-gradient-to-br hover:from-orange-500 hover:to-red-500 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
                  aria-label={social}
                >
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-white mb-4">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-gray-400 hover:text-orange-400 text-sm transition-colors">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Locations */}
          <div>
            <h4 className="font-bold text-white mb-4">Our Locations</h4>
            <ul className="space-y-3">
              {['Mumbai, India', 'Delhi, India', 'Bangalore, India', 'Dubai, UAE', 'London, UK', 'New York, USA'].map(loc => (
                <li key={loc}>
                  <span className="text-gray-400 text-sm flex items-center gap-2">
                    <span className="text-orange-400 text-xs">📍</span>
                    {loc}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact + Newsletter */}
          <div>
            <h4 className="font-bold text-white mb-4">Contact Us</h4>
            <ul className="space-y-3 mb-6">
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span className="text-orange-400">📞</span> +91 12345 67890
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span className="text-orange-400">✉️</span> hello@foodiefiesta.com
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span className="text-orange-400">📍</span> Mumbai, India - 400001
              </li>
            </ul>
            <div>
              <p className="text-sm text-gray-400 mb-3">Get exclusive offers:</p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2.5 bg-gray-800 border border-gray-700 rounded-l-xl text-sm text-white placeholder:text-gray-500 outline-none focus:border-orange-500"
                />
                <button className="px-4 py-2.5 bg-gradient-to-r from-orange-500 to-red-500 rounded-r-xl text-white text-sm font-semibold hover:shadow-lg hover:shadow-orange-500/25 transition-all">
                  →
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} FoodieFiesta. All rights reserved.
          </p>
          <p className="text-gray-600 text-xs">
            Built with ❤️ by <span className="text-orange-400 font-medium">CogniBrahmin</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
