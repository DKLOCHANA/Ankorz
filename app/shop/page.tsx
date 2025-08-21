
'use client';

import { useState, Suspense, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';
import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: "AI-Powered Industrial Controller",
    category: "machinery",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Advanced%20AI-powered%20industrial%20control%20system%20with%20digital%20displays%2C%20smart%20automation%20interface%2C%20professional%20engineering%20design%20for%20industrial%20applications%20in%20clean%20white%20background&width=400&height=320&seq=product1&orientation=landscape",
    description: "Intelligent control system with predictive maintenance and real-time optimization"
  },
  {
    id: 2,
    name: "Smart Diagnostic Tools Set",
    category: "supplies",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Professional%20smart%20diagnostic%20tools%20with%20digital%20interfaces%2C%20AI-enhanced%20testing%20equipment%2C%20modern%20industrial%20tool%20set%20with%20blue%20accent%20lighting%20in%20clean%20white%20background&width=400&height=320&seq=product2&orientation=landscape",
    description: "AI-enhanced diagnostic tools for precision industrial testing and analysis"
  },
  {
    id: 3,
    name: "Interactive 3D Product Showcase",
    category: "media",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Interactive%203D%20visualization%20system%20with%20holographic%20displays%2C%20AI-generated%20product%20models%2C%20modern%20media%20technology%20for%20marketing%20applications%20in%20clean%20white%20background&width=400&height=320&seq=product3&orientation=landscape",
    description: "AI-generated 3D visuals and interactive experiences for product marketing"
  },
  {
    id: 4,
    name: "Automated Supply Chain Manager",
    category: "smart-trade",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Automated%20supply%20chain%20management%20system%20with%20AI%20dashboard%2C%20logistics%20tracking%20interface%2C%20smart%20procurement%20automation%20technology%20in%20clean%20white%20background&width=400&height=320&seq=product4&orientation=landscape",
    description: "Complete supply chain automation with AI-driven insights and optimization"
  },
  {
    id: 5,
    name: "AI Video Production Suite",
    category: "media",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=AI%20video%20production%20suite%20with%20automated%20editing%20systems%2C%20intelligent%20content%20creation%20tools%2C%20professional%20media%20generation%20equipment%20in%20clean%20white%20background&width=400&height=320&seq=product5&orientation=landscape",
    description: "Automated video production with AI-generated content and professional quality"
  },
  {
    id: 6,
    name: "Smart Industrial Sensors",
    category: "machinery",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Smart%20industrial%20sensors%20with%20AI%20monitoring%20capabilities%2C%20wireless%20connectivity%2C%20modern%20IoT%20devices%20for%20industrial%20automation%20and%20data%20collection%20in%20clean%20white%20background&width=400&height=320&seq=product6&orientation=landscape",
    description: "IoT sensors with AI analytics for predictive maintenance and monitoring"
  }
];

function ShopContent() {
  const searchParams = useSearchParams();
  const [mounted, setMounted] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setMounted(true);
    const categoryFilter = searchParams.get('category');
    if (categoryFilter) {
      setSelectedCategory(categoryFilter);
    }
  }, [searchParams]);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  if (!mounted) {
    return (
      <div className="min-h-screen">
        <Header />
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-[#0A0A0A] mb-4">Our Products</h1>
              <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
                Browse our comprehensive catalog of AI-enhanced products and request quotes for your specific needs.
              </p>
            </div>
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007BFF]"></div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      
      <section className="py-12 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h1 className="text-4xl font-bold text-[#0A0A0A] mb-4">Our Products</h1>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Browse our comprehensive catalog of AI-enhanced products and request quotes for your specific needs.
            </p>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="lg:w-64 flex-shrink-0">
              <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
                <h3 className="text-lg font-semibold text-[#0A0A0A] mb-4">Search Products</h3>
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search products..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full px-4 py-2 pr-10 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF] text-sm"
                  />
                  <div className="absolute right-3 top-2.5 w-4 h-4 flex items-center justify-center">
                    <i className="ri-search-line text-gray-400"></i>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="text-lg font-semibold text-[#0A0A0A] mb-4">Categories</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setSelectedCategory('all')}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                      selectedCategory === 'all' ? 'bg-[#007BFF]/10 text-[#007BFF]' : 'text-[#A8A8A8] hover:bg-gray-50'
                    }`}
                  >
                    All Products
                  </button>
                  <button
                    onClick={() => setSelectedCategory('machinery')}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                      selectedCategory === 'machinery' ? 'bg-[#007BFF]/10 text-[#007BFF]' : 'text-[#A8A8A8] hover:bg-gray-50'
                    }`}
                  >
                    Machinery & Equipment
                  </button>
                  <button
                    onClick={() => setSelectedCategory('supplies')}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                      selectedCategory === 'supplies' ? 'bg-[#007BFF]/10 text-[#007BFF]' : 'text-[#A8A8A8] hover:bg-gray-50'
                    }`}
                  >
                    Industrial Supplies & Tools
                  </button>
                  <button
                    onClick={() => setSelectedCategory('media')}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                      selectedCategory === 'media' ? 'bg-[#007BFF]/10 text-[#007BFF]' : 'text-[#A8A8A8] hover:bg-gray-50'
                    }`}
                  >
                    AI-Enhanced Media Services
                  </button>
                  <button
                    onClick={() => setSelectedCategory('smart-trade')}
                    className={`w-full text-left px-3 py-2 rounded-lg transition-colors cursor-pointer ${
                      selectedCategory === 'smart-trade' ? 'bg-[#007BFF]/10 text-[#007BFF]' : 'text-[#A8A8A8] hover:bg-gray-50'
                    }`}
                  >
                    Smart Trade Solutions
                  </button>
                </div>
              </div>
            </aside>

            <main className="flex-1">
              <div className="mb-6 flex items-center justify-between">
                <p className="text-[#A8A8A8]">
                  Showing {filteredProducts.length} products
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div key={product.id} className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="aspect-[5/4] overflow-hidden">
                      <img 
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="text-lg font-semibold text-[#0A0A0A] mb-2">{product.name}</h3>
                      <p className="text-[#A8A8A8] text-sm mb-4">{product.description}</p>
                      <div className="flex items-center justify-between">
                        <span className="text-[#007BFF] font-semibold">{product.price}</span>
                        <Link 
                          href={`/shop/${product.id}`}
                          className="bg-[#007BFF] text-white px-4 py-2 rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer text-sm whitespace-nowrap"
                        >
                          View Details
                        </Link>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {filteredProducts.length === 0 && (
                <div className="text-center py-12">
                  <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4 bg-gray-100 rounded-full">
                    <i className="ri-search-line text-gray-400 text-2xl"></i>
                  </div>
                  <h3 className="text-lg font-semibold text-[#0A0A0A] mb-2">No products found</h3>
                  <p className="text-[#A8A8A8]">Try adjusting your search or filter criteria.</p>
                </div>
              )}
            </main>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default function Shop() {
  return (
    <Suspense fallback={
      <div className="min-h-screen">
        <Header />
        <section className="py-12 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-[#0A0A0A] mb-4">Our Products</h1>
              <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
                Browse our comprehensive catalog of AI-enhanced products and request quotes for your specific needs.
              </p>
            </div>
            <div className="flex items-center justify-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#007BFF]"></div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    }>
      <ShopContent />
    </Suspense>
  );
}
