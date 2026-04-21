import './globals.css';
import AuthProvider from '@/components/AuthProvider';
import { CartProvider } from '@/context/CartContext';
import { ToastProvider } from '@/context/ToastContext';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import AIAssistant from '@/components/AIAssistant';

export const metadata = {
  title: 'FoodieFiesta — Taste the Fiesta | Indian Food Delivery',
  description: 'Order authentic Indian street food, thalis, biryani, and more. Fast delivery, fresh meals, and a menu crafted with love. Serving Mumbai and beyond.',
  keywords: 'food delivery, indian food, street food, biryani, thali, pav bhaji, online order',
  openGraph: {
    title: 'FoodieFiesta — Taste the Fiesta',
    description: 'Order authentic Indian street food, thalis, and more. Fast delivery, fresh meals.',
    type: 'website',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-white text-gray-900 antialiased">
        <AuthProvider>
          <CartProvider>
            <ToastProvider>
              <Header />
              <CartDrawer />
              <AIAssistant />
              <main className="min-h-screen pt-24">
                {children}
              </main>
              <Footer />
            </ToastProvider>
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
