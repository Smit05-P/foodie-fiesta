'use client';
import { useState, useRef, useEffect } from 'react';
import { useCart } from '@/context/CartContext';
import { useToast } from '@/context/ToastContext';
import menuData from '@/data/menu.json';

// AI-like recommendation engine using local menu data
function getRecommendations(query, menu) {
  const q = query.toLowerCase();
  let results = [];
  let explanation = '';

  // Price filter
  const priceMatch = q.match(/under\s*₹?\s*(\d+)|below\s*₹?\s*(\d+)|budget\s*₹?\s*(\d+)/);
  const maxPrice = priceMatch ? parseInt(priceMatch[1] || priceMatch[2] || priceMatch[3]) : null;

  // Category/mood keywords
  const moodMap = {
    'spicy': ['spicy', 'street-food'],
    'sweet': ['sweet', 'dessert'],
    'light': ['healthy', 'refreshing'],
    'heavy': ['main-dish', 'complete-meal'],
    'healthy': ['healthy', 'steamed'],
    'cold': ['cold', 'refreshing'],
    'hot': ['hot', 'comfort-food'],
    'snack': ['quick-bite', 'snacks'],
    'drink': ['beverages'],
    'beverage': ['beverages'],
    'south': ['south-indian'],
    'street': ['street-food'],
    'comfort': ['comfort-food'],
    'vegetarian': ['vegetarian'],
    'veg': ['vegetarian'],
    'quick': ['quick-bite'],
    'breakfast': ['south-indian', 'steamed'],
    'lunch': ['main-dish', 'complete-meal'],
    'dinner': ['main-dish', 'aromatic'],
  };

  let matchedMoods = [];
  for (const [keyword, tags] of Object.entries(moodMap)) {
    if (q.includes(keyword)) {
      matchedMoods.push(...tags);
    }
  }

  // Direct name search
  const nameMatches = menu.filter(item =>
    item.name.toLowerCase().includes(q) ||
    q.includes(item.name.toLowerCase())
  );

  if (nameMatches.length > 0) {
    results = nameMatches;
    explanation = `Found "${nameMatches[0].name}" on our menu!`;
  } else if (matchedMoods.length > 0 || maxPrice) {
    results = menu.filter(item => {
      const tagMatch = matchedMoods.length === 0 || item.tags.some(t => matchedMoods.includes(t));
      const priceOk = !maxPrice || item.price <= maxPrice;
      return tagMatch && priceOk && item.available;
    });

    if (maxPrice && matchedMoods.length > 0) {
      explanation = `Here are ${matchedMoods[0]} options under ₹${maxPrice}:`;
    } else if (maxPrice) {
      explanation = `Here are our best picks under ₹${maxPrice}:`;
    } else {
      explanation = `Great choice! Here are ${matchedMoods[0]} options for you:`;
    }
  } else {
    // Default: show bestsellers
    results = menu.filter(item => item.tags.includes('bestseller'));
    explanation = "Here are our bestsellers you might love:";
  }

  return { results: results.slice(0, 4), explanation };
}

const quickPrompts = [
  "🌶️ Something spicy",
  "💰 Under ₹100",
  "🥗 Something healthy",
  "🍰 Sweet dessert",
  "🔥 Your bestsellers",
  "🥤 A cold drink",
];

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      role: 'bot',
      content: "Hi! 👋 I'm FoodieBot — your personal meal recommender. Tell me what you're craving or your mood, and I'll find the perfect dish for you!",
      items: [],
    }
  ]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const chatEndRef = useRef(null);
  const { addItem } = useCart();
  const { addToast } = useToast();

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = async (text) => {
    const query = text || input.trim();
    if (!query) return;

    setMessages(prev => [...prev, { role: 'user', content: query, items: [] }]);
    setInput('');
    setTyping(true);

    // Simulate AI thinking delay
    await new Promise(res => setTimeout(res, 800 + Math.random() * 700));

    const { results, explanation } = getRecommendations(query, menuData);

    const botMessage = results.length > 0
      ? explanation
      : "I couldn't find an exact match, but here are some popular options you might enjoy:";

    const fallbackResults = results.length > 0 ? results : menuData.filter(i => i.tags.includes('bestseller')).slice(0, 3);

    setMessages(prev => [...prev, {
      role: 'bot',
      content: botMessage,
      items: fallbackResults,
    }]);
    setTyping(false);
  };

  const handleAddFromBot = (dish) => {
    addItem(dish);
    addToast(`${dish.name} added to cart!`, 'success');
  };

  return (
    <>
      {/* FAB button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 left-6 z-[4000] w-14 h-14 rounded-2xl shadow-2xl flex items-center justify-center transition-all duration-300 ${
          isOpen
            ? 'bg-gray-800 text-white rotate-0'
            : 'bg-gradient-to-br from-orange-500 to-red-500 text-white shadow-orange-500/40 hover:scale-110 animate-float'
        }`}
        aria-label="AI Assistant"
      >
        {isOpen ? (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <span className="text-2xl">🤖</span>
        )}
      </button>

      {/* Pulse ring */}
      {!isOpen && (
        <div className="fixed bottom-6 left-6 z-[3999] w-14 h-14 rounded-2xl animate-ping bg-orange-400/30 pointer-events-none" />
      )}

      {/* Chat window */}
      <div className={`fixed bottom-24 left-6 z-[4000] w-[380px] max-w-[calc(100vw-48px)] transition-all duration-500 ${
        isOpen ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
      }`}>
        <div className="bg-white rounded-3xl shadow-2xl border border-gray-200 overflow-hidden flex flex-col" style={{ height: '520px' }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-orange-500 to-red-500 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl">
                🤖
              </div>
              <div>
                <h4 className="text-white font-bold text-sm">FoodieBot</h4>
                <div className="flex items-center gap-1.5">
                  <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-white/80 text-xs">AI-powered meal recommender</span>
                </div>
              </div>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] ${
                  msg.role === 'user'
                    ? 'bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-2xl rounded-br-md px-4 py-3'
                    : 'bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-md px-4 py-3'
                }`}>
                  <p className={`text-sm leading-relaxed ${msg.role === 'user' ? 'text-white' : 'text-gray-700'}`}>
                    {msg.content}
                  </p>
                  {/* Recommended items */}
                  {msg.items?.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {msg.items.map(item => (
                        <div key={item.id} className="flex items-center gap-3 p-2 rounded-xl bg-gray-50 border border-gray-100">
                          <img src={item.image} alt={item.name} className="w-10 h-10 rounded-lg object-cover shrink-0" />
                          <div className="flex-1 min-w-0">
                            <div className="text-xs font-semibold text-gray-900 truncate">{item.name}</div>
                            <div className="text-xs text-gray-500">₹{item.price} · ★{item.rating}</div>
                          </div>
                          <button
                            onClick={() => handleAddFromBot(item)}
                            className="shrink-0 px-3 py-1.5 rounded-lg bg-gradient-to-r from-orange-500 to-red-500 text-white text-[11px] font-bold hover:scale-105 active:scale-95 transition-transform"
                          >
                            + Add
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 shadow-sm rounded-2xl rounded-bl-md px-4 py-3">
                  <div className="flex gap-1">
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{animationDelay: '0ms'}} />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{animationDelay: '150ms'}} />
                    <div className="w-2 h-2 rounded-full bg-gray-400 animate-bounce" style={{animationDelay: '300ms'}} />
                  </div>
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick prompts */}
          {messages.length <= 2 && (
            <div className="px-4 py-2 flex gap-2 overflow-x-auto scrollbar-hide border-t border-gray-100 bg-white">
              {quickPrompts.map(p => (
                <button
                  key={p}
                  onClick={() => handleSend(p)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-orange-50 text-orange-700 text-xs font-medium hover:bg-orange-100 transition-colors border border-orange-100"
                >
                  {p}
                </button>
              ))}
            </div>
          )}

          {/* Input */}
          <div className="p-4 bg-white border-t border-gray-100">
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                placeholder="What are you craving?"
                className="flex-1 px-4 py-3 rounded-xl bg-gray-50 border border-gray-200 text-sm outline-none focus:border-orange-400 focus:ring-1 focus:ring-orange-200 text-gray-700 placeholder:text-gray-400 transition-all"
              />
              <button
                onClick={() => handleSend()}
                disabled={!input.trim()}
                className="w-11 h-11 rounded-xl bg-gradient-to-r from-orange-500 to-red-500 text-white flex items-center justify-center shrink-0 hover:scale-105 active:scale-95 disabled:opacity-40 transition-all shadow-lg shadow-orange-500/20"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
