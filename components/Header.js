'use client';
import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import { useSession, signOut } from 'next-auth/react';

export default function Header() {
  const { data: session } = useSession();
  const { totalItems, toggleCart, mounted } = useCart();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const searchRef = useRef(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (searchOpen && searchRef.current) searchRef.current.focus();
  }, [searchOpen]);

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about' },
    { label: 'Menu', href: '/menu' },
    { label: 'Reviews', href: '/reviews' },
    { label: 'Order', href: '/order' },
  ];

  // Add Admin link if user is admin
  if (session?.user?.role === 'admin') {
    navLinks.push({ label: 'Admin Panel', href: '/admin' });
  }

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-[1000] transition-all duration-300 ${
        scrolled 
          ? 'bg-white/80 backdrop-blur-xl shadow-lg py-3' 
          : 'bg-white/60 backdrop-blur-md py-4'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-red-500 flex items-center justify-center shadow-lg shadow-orange-500/25 group-hover:shadow-orange-500/40 transition-shadow">
              <span className="text-white text-lg">🍽️</span>
            </div>
            <span className="text-xl font-bold text-gray-900 tracking-tight">
              Foodie<span className="bg-gradient-to-r from-orange-500 to-red-500 bg-clip-text text-transparent">Fiesta</span>
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                  link.label === 'Admin Panel'
                    ? 'bg-slate-900 text-white hover:bg-orange-500 shadow-md'
                    : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search toggle */}
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-10 h-10 rounded-full bg-gray-100 hover:bg-orange-50 flex items-center justify-center text-gray-600 hover:text-orange-600 transition-all"
              aria-label="Search"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </button>

            {/* Cart */}
            <button
              onClick={toggleCart}
              className="relative w-10 h-10 rounded-full bg-gray-100 hover:bg-orange-50 flex items-center justify-center text-gray-600 hover:text-orange-600 transition-all"
              aria-label="Cart"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
              </svg>
              {mounted && totalItems > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-gradient-to-r from-orange-500 to-red-500 text-white text-[10px] font-bold flex items-center justify-center animate-bounce-in shadow-lg border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>

            {/* User Account */}
            <div className="relative">
              {session ? (
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center text-orange-600 font-bold text-sm border-2 border-white shadow-sm hover:shadow-md transition-all"
                >
                  {session.user.name?.[0].toUpperCase() || 'U'}
                </button>
              ) : (
                <Link
                  href="/login"
                  className="w-10 h-10 rounded-full bg-gray-100 hover:bg-orange-50 flex items-center justify-center text-gray-600 hover:text-orange-600 transition-all"
                  aria-label="Login"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </Link>
              )}

              {/* User Dropdown */}
              {userMenuOpen && session && (
                <div className="absolute right-0 mt-3 w-48 bg-white rounded-2xl shadow-2xl border border-gray-100 py-2 animate-fade-in-up z-[2001]">
                  <div className="px-4 py-2 border-b border-gray-50 mb-1">
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">Account</p>
                    <p className="text-sm font-bold text-gray-900 truncate">{session.user.name}</p>
                  </div>
                  <Link
                    href="/my-orders"
                    onClick={() => setUserMenuOpen(false)}
                    className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-all flex items-center gap-2"
                  >
                    <span>📦</span> My Orders
                  </Link>
                  <button
                    onClick={() => {
                      setUserMenuOpen(false);
                      signOut();
                    }}
                    className="w-full text-left px-4 py-2 text-sm text-gray-600 hover:bg-orange-50 hover:text-orange-600 transition-all flex items-center gap-2"
                  >
                    <span>🚪</span> Sign Out
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden w-10 h-10 rounded-full bg-gray-100 hover:bg-orange-50 flex items-center justify-center text-gray-600 transition-all font-bold"
              aria-label="Menu"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {mobileOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav dropdown */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'
        }`}>
          <nav className="px-4 pb-6 pt-2 flex flex-col gap-1 bg-white border-t border-gray-50">
            {navLinks.map(link => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`px-4 py-4 rounded-xl text-sm font-bold transition-all ${
                  link.label === 'Admin Panel'
                    ? 'bg-slate-900 text-white flex items-center justify-between'
                    : 'text-gray-600 hover:text-orange-600 hover:bg-orange-50'
                }`}
              >
                {link.label}
                {link.label === 'Admin Panel' && <span className="text-[10px] bg-orange-500 text-white px-2 py-0.5 rounded-full">Pro</span>}
              </Link>
            ))}
            {session && (
              <>
                <Link
                  href="/my-orders"
                  onClick={() => setMobileOpen(false)}
                  className="px-4 py-4 rounded-xl text-sm font-bold text-gray-600 hover:text-orange-600 hover:bg-orange-50 transition-all text-left"
                >
                  My Orders
                </Link>
                <button
                  onClick={() => signOut()}
                  className="px-4 py-4 rounded-xl text-sm font-bold text-rose-600 hover:bg-rose-50 transition-all text-left"
                >
                  Sign Out
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      {/* Search overlay */}
      <div className={`fixed inset-0 z-[2000] transition-all duration-300 ${
        searchOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
      }`}>
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setSearchOpen(false)} />
        <div className="absolute top-0 left-0 right-0 p-6 pt-24 flex justify-center">
          <div className={`w-full max-w-2xl transition-all duration-500 ${
            searchOpen ? 'translate-y-0 opacity-100' : '-translate-y-8 opacity-0'
          }`}>
            <div className="relative">
              <input
                ref={searchRef}
                type="search"
                placeholder="Search for dishes, cuisines..."
                className="w-full px-6 py-4 pr-12 text-lg rounded-2xl bg-white shadow-2xl border-0 outline-none focus:ring-2 focus:ring-orange-500 text-gray-900 placeholder:text-gray-400"
              />
              <button
                onClick={() => setSearchOpen(false)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
