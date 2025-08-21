
'use client';

import { useState } from 'react';
import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';

const products = [
  {
    id: 1,
    name: "Industrial Elevator Motor Assembly",
    category: "Elevator Systems",
    price: 15750,
    originalPrice: 18500,
    images: [
      "https://readdy.ai/api/search-image?query=Heavy-duty%20industrial%20elevator%20motor%20assembly%20with%20blue%20safety%20markings%2C%20precision%20engineering%2C%20robust%20steel%20construction%20for%20industrial%20applications%20with%20technical%20specifications%20display%20in%20clean%20white%20background&width=600&height=480&seq=detail1&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Detailed%20view%20of%20industrial%20elevator%20motor%20components%20showing%20internal%20mechanisms%2C%20precision%20bearings%2C%20blue%20safety%20features%20and%20professional%20engineering%20specifications%20in%20clean%20white%20background&width=600&height=480&seq=detail1b&orientation=landscape"
    ],
    description: "Heavy-duty elevator motor assembly engineered for industrial and commercial applications. Features precision engineering and robust construction for reliable operation in demanding environments.",
    detailedDescription: "This industrial elevator motor assembly represents the pinnacle of precision engineering and robust construction, specifically designed for the most demanding industrial and commercial elevator applications. Built with premium-grade materials and incorporating advanced manufacturing techniques, this motor assembly delivers exceptional performance, reliability, and longevity in heavy-duty environments.\n\nThe motor features a sophisticated variable speed control system that ensures smooth and efficient operation across a wide range of loads and speeds. The precision-engineered components include high-grade bearings, reinforced housing, and advanced cooling systems that maintain optimal operating temperatures even under continuous heavy-duty use.\n\nDesigned to meet international safety standards including CE, ISO 9001, and SASO certifications, this motor assembly incorporates multiple safety features including overload protection, emergency stop capabilities, and fault detection systems. The modular design allows for easy installation, maintenance, and component replacement, minimizing downtime and operational costs.\n\nThe motor's advanced control electronics provide real-time monitoring and diagnostic capabilities, enabling predictive maintenance and optimal performance tuning. With its compact footprint and robust construction, this elevator motor assembly is the ideal choice for industrial facilities, commercial buildings, and high-rise applications where reliability and performance are critical.",
    specifications: {
      "Power Rating": "5-15 HP",
      "Voltage": "220V/380V",
      "Speed": "Variable",
      "Application": "Industrial & Commercial Elevators",
      "Certification": "CE, ISO 9001, SASO",
      "Warranty": "2 Years Industrial"
    },
    features: [
      "Heavy-duty industrial motor design",
      "Ultra-low noise operation",
      "Compact industrial footprint",
      "Easy maintenance access",
      "Overload protection system",
      "Variable speed industrial control"
    ],
    inStock: true,
    stockCount: 12,
    reviews: [
      {
        id: 1,
        name: "Ahmed Al-Rashid",
        company: "Al-Khobar Engineering Co.",
        rating: 5,
        date: "2024-01-15",
        comment: "Excellent motor assembly! We've installed 6 units in our industrial complex and they've been running flawlessly for 8 months. The variable speed control is very precise and the maintenance access is outstanding.",
        verified: true
      },
      {
        id: 2,
        name: "Sarah Mohammad",
        company: "Dammam Industrial Solutions",
        rating: 5,
        date: "2024-01-08",
        comment: "Outstanding quality and performance. The installation was straightforward and the motor operates very quietly. Our clients are extremely satisfied with the elevator performance.",
        verified: true
      },
      {
        id: 3,
        name: "Hassan Al-Fayez",
        company: "Eastern Province Elevators",
        rating: 4,
        date: "2023-12-22",
        comment: "Very reliable motor assembly. We've been using ANKORZ products for years and they never disappoint. The technical support team is also very responsive and knowledgeable.",
        verified: true
      },
      {
        id: 4,
        name: "Fatima Al-Zahra",
        company: "Gulf Industrial Projects",
        rating: 5,
        date: "2023-12-18",
        comment: "Perfect for our heavy-duty applications. The overload protection system saved us from potential damage during a recent power surge. Highly recommend for industrial use.",
        verified: true
      }
    ]
  },
  {
    id: 2,
    name: "Professional Fuel Quality Analyzer",
    category: "Fuel Testing",
    price: 24500,
    originalPrice: 28000,
    images: [
      "https://readdy.ai/api/search-image?query=Professional%20industrial%20fuel%20quality%20analyzer%20with%20blue%20accent%20lighting%2C%20digital%20display%2C%20precision%20testing%20equipment%20for%20petroleum%20products%20in%20modern%20laboratory%20setting%20with%20clean%20white%20background&width=600&height=480&seq=detail2&orientation=landscape",
      "https://readdy.ai/api/search-image?query=Industrial%20fuel%20analyzer%20testing%20interface%20showing%20digital%20readings%20and%20controls%2C%20professional%20laboratory%20equipment%20with%20sample%20chambers%20and%20measurement%20displays%20in%20clean%20white%20background&width=600&height=480&seq=detail2b&orientation=landscape"
    ],
    description: "Advanced industrial fuel quality analyzer for comprehensive testing of petroleum products. Provides accurate analysis of fuel properties and contamination levels for industrial applications.",
    detailedDescription: "This professional fuel quality analyzer represents the latest advancement in petroleum product testing technology, designed specifically for industrial applications requiring the highest levels of accuracy and reliability. The analyzer utilizes state-of-the-art testing methodologies compliant with international standards including ASTM D975, D4057, and D6751.\n\nThe system features an advanced automated sampling mechanism that ensures consistent and representative sample collection, eliminating human error and improving testing reliability. The 7-inch industrial-grade touchscreen interface provides intuitive operation while the robust construction ensures reliable performance in demanding industrial environments.\n\nEquipped with multiple connectivity options including USB, Ethernet, and RS-485, the analyzer seamlessly integrates with existing laboratory information management systems (LIMS) and quality control databases. The built-in data logging capability stores comprehensive test results with timestamps and operator identification for complete traceability.\n\nThe analyzer's sophisticated calibration system includes automatic drift compensation and calibration reminders to maintain optimal accuracy throughout its operational life. With its comprehensive testing capabilities, this fuel quality analyzer is essential for refineries, fuel distribution centers, and industrial facilities requiring precise fuel quality monitoring.",
    specifications: {
      "Test Methods": "ASTM D975, D4057, D6751",
      "Sample Volume": "50-100ml",
      "Accuracy": "±0.1%",
      "Display": "7-inch industrial touchscreen",
      "Connectivity": "USB, Ethernet, RS-485",
      "Power": "110-240V AC Industrial"
    },
    features: [
      "Multi-parameter industrial testing",
      "Automated sampling system",
      "Industrial data logging capability",
      "Remote monitoring support",
      "Calibration alert system",
      "Professional report generation"
    ],
    inStock: true,
    stockCount: 8,
    reviews: [
      {
        id: 1,
        name: "Omar Al-Mansouri",
        company: "Saudi Petroleum Testing Lab",
        rating: 5,
        date: "2024-01-20",
        comment: "Exceptional accuracy and reliability. We process hundreds of samples daily and this analyzer has never let us down. The automated features save us significant time and labor costs.",
        verified: true
      },
      {
        id: 2,
        name: "Layla Al-Harbi",
        company: "Eastern Refinery Solutions",
        rating: 5,
        date: "2024-01-12",
        comment: "Outstanding instrument! The connectivity options made integration with our LIMS system seamless. The technical support team provided excellent training and ongoing support.",
        verified: true
      },
      {
        id: 3,
        name: "Mohammed Al-Qahtani",
        company: "Industrial Fuel Services",
        rating: 4,
        date: "2024-01-05",
        comment: "Very impressed with the build quality and accuracy. The touchscreen interface is intuitive and the automated sampling system works flawlessly. Great investment for our lab.",
        verified: true
      }
    ]
  }
];

const relatedProducts = [
  {
    id: 3,
    name: "Smart Industrial Controller",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Smart%20industrial%20automation%20controller%20with%20digital%20displays%2C%20professional%20engineering%20design%2C%20blue%20accent%20lighting%20for%20industrial%20applications%20in%20clean%20white%20background&width=300&height=240&seq=related1&orientation=landscape"
  },
  {
    id: 4,
    name: "Precision Testing Equipment",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Precision%20industrial%20testing%20equipment%20with%20digital%20interfaces%2C%20professional%20laboratory%20instruments%2C%20modern%20testing%20tools%20in%20clean%20white%20background&width=300&height=240&seq=related2&orientation=landscape"
  },
  {
    id: 5,
    name: "Heavy-Duty Power Unit",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Heavy-duty%20industrial%20power%20unit%20with%20robust%20construction%2C%20professional%20engineering%2C%20blue%20safety%20markings%20for%20industrial%20applications%20in%20clean%20white%20background&width=300&height=240&seq=related3&orientation=landscape"
  },
  {
    id: 6,
    name: "Advanced Monitoring System",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Advanced%20industrial%20monitoring%20system%20with%20digital%20displays%2C%20smart%20sensors%2C%20professional%20control%20interface%20in%20clean%20white%20background&width=300&height=240&seq=related4&orientation=landscape"
  }
];

interface ProductDetailProps {
  productId: string;
}

export default function ProductDetail({ productId }: ProductDetailProps) {
  const product = products.find(p => p.id === parseInt(productId)) || products[0];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showRFQForm, setShowRFQForm] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState('reviews');
  const [currentRelatedIndex, setCurrentRelatedIndex] = useState(0);
  const [formData, setFormData] = useState({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    quantity: '',
    requirements: '',
    message: ''
  });

  const handleAddToCart = () => {
    const cartItems = JSON.parse(localStorage.getItem('cartItems') || '[]');
    const existingItem = cartItems.find((item: any) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cartItems.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.images[0],
        quantity: quantity
      });
    }

    localStorage.setItem('cartItems', JSON.stringify(cartItems));
    alert(`${product.name} added to cart!`);
  };

  const handleBuyNow = () => {
    handleAddToCart();
    window.location.href = '/checkout';
  };

  const handleSubmitRFQ = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Industrial quote request submitted successfully! Our technical team will contact you within 24 hours.');
    setShowRFQForm(false);
    setFormData({
      companyName: '',
      contactName: '',
      email: '',
      phone: '',
      quantity: '',
      requirements: '',
      message: ''
    });
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i
        key={i}
        className={`ri-star-${i < rating ? 'fill' : 'line'} text-yellow-500`}
      ></i>
    ));
  };

  const averageRating = product.reviews ? product.reviews.reduce((sum, review) => sum + review.rating, 0) / product.reviews.length : 0;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <div className="container mx-auto px-4 py-8">
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-[#A8A8A8]">
            <Link href="/" className="hover:text-[#007BFF] cursor-pointer">Home</Link>
            <i className="ri-arrow-right-s-line"></i>
            <Link href="/shop" className="hover:text-[#007BFF] cursor-pointer">Products</Link>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-[#0A0A0A]">{product.name}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          <div>
            <div className="relative mb-4 bg-white rounded-xl p-4 shadow-lg">
              <div className="aspect-[5/4] overflow-hidden rounded-lg">
                <img
                  src={product.images[currentImageIndex]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              </div>
              {product.images.length > 1 && (
                <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
                  {product.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`w-3 h-3 rounded-full cursor-pointer ${
                        index === currentImageIndex ? 'bg-[#007BFF]' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {product.images.length > 1 && (
              <div className="grid grid-cols-2 gap-2">
                {product.images.map((image, index) => (
                  <div key={index} className="bg-white rounded-lg p-2 shadow-sm">
                    <div className="aspect-[5/4] overflow-hidden rounded-lg">
                      <img
                        src={image}
                        alt={`${product.name} ${index + 1}`}
                        className={`w-full h-full object-cover cursor-pointer border-2 ${
                          index === currentImageIndex ? 'border-[#007BFF]' : 'border-transparent'
                        }`}
                        onClick={() => setCurrentImageIndex(index)}
                      />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="bg-white rounded-xl p-8 shadow-lg">
            <div className="mb-6">
              <div className="text-sm text-[#007BFF] font-medium mb-2 uppercase tracking-wide">{product.category}</div>
              <h1 className="text-3xl font-bold text-[#0A0A0A] mb-4">{product.name}</h1>
              <p className="text-[#A8A8A8] text-lg mb-6">{product.description}</p>

              <div className="flex items-center space-x-4 mb-6">
                <div className="text-3xl font-bold text-[#007BFF]">SAR {product.price.toLocaleString()}</div>
                {product.originalPrice && (
                  <div className="text-xl text-gray-400 line-through">SAR {product.originalPrice.toLocaleString()}</div>
                )}
              </div>

              <div className="flex items-center space-x-4 mb-6">
                <div
                  className={`px-3 py-1 rounded-full text-sm font-medium ${
                    product.inStock ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                  }`}
                >
                  {product.inStock ? `In Stock (${product.stockCount} units)` : 'Out of Stock'}
                </div>
              </div>
            </div>

            <div className="mb-8">
              <div className="flex items-center space-x-4 mb-6">
                <label className="text-sm font-medium text-gray-700">Quantity:</label>
                <div className="flex items-center border border-gray-300 rounded-lg">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-2 text-[#A8A8A8] hover:text-[#007BFF] cursor-pointer"
                  >
                    <i className="ri-subtract-line"></i>
                  </button>
                  <input
                    type="number"
                    min="1"
                    max={product.stockCount}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-16 px-2 py-2 text-center border-0 focus:outline-none"
                  />
                  <button
                    onClick={() => setQuantity(Math.min(product.stockCount, quantity + 1))}
                    className="px-3 py-2 text-[#A8A8A8] hover:text-[#007BFF] cursor-pointer"
                  >
                    <i className="ri-add-line"></i>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button
                  onClick={handleBuyNow}
                  disabled={!product.inStock}
                  className="bg-[#007BFF] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  <i className="ri-shopping-bag-line mr-2"></i>
                  Buy Now
                </button>
                <button
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                  className="bg-gray-800 text-white px-6 py-3 rounded-lg font-semibold hover:bg-gray-900 transition-colors cursor-pointer whitespace-nowrap disabled:bg-gray-400 disabled:cursor-not-allowed"
                >
                  <i className="ri-shopping-cart-line mr-2"></i>
                  Add to Cart
                </button>
                <button
                  onClick={() => setShowRFQForm(true)}
                  className="border-2 border-[#007BFF] text-[#007BFF] px-6 py-3 rounded-lg font-semibold hover:bg-[#007BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                >
                  <i className="ri-file-text-line mr-2"></i>
                  Quote
                </button>
              </div>
            </div>

            <div className="space-y-8">
              <div>
                <h3 className="text-xl font-semibold text-[#0A0A0A] mb-4">Industrial Features</h3>
                <ul className="space-y-2">
                  {product.features.map((feature, index) => (
                    <li key={index} className="flex items-center space-x-3">
                      <div className="w-5 h-5 flex items-center justify-center">
                        <i className="ri-check-line text-[#007BFF]"></i>
                      </div>
                      <span className="text-gray-700">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-xl font-semibold text-[#0A0A0A] mb-4">Technical Specifications</h3>
                <div className="bg-gray-50 rounded-lg p-6">
                  <div className="grid grid-cols-1 gap-4">
                    {Object.entries(product.specifications).map(([key, value]) => (
                      <div key={key} className="flex justify-between items-center border-b border-gray-200 pb-2">
                        <span className="font-medium text-gray-700">{key}:</span>
                        <span className="text-[#0A0A0A]">{value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl p-6 shadow-lg sticky top-8">
              <h3 className="text-xl font-semibold text-[#0A0A0A] mb-6">Related Products</h3>

              <div className="hidden lg:block space-y-4">
                {relatedProducts.map((relatedProduct) => (
                  <Link
                    key={relatedProduct.id}
                    href={`/shop/${relatedProduct.id}`}
                    className="block bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                  >
                    <div className="aspect-[5/4] overflow-hidden rounded-lg mb-3">
                      <img
                        src={relatedProduct.image}
                        alt={relatedProduct.name}
                        className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <h4 className="text-sm font-semibold text-[#0A0A0A] mb-2 line-clamp-2">{relatedProduct.name}</h4>
                    <p className="text-xs text-[#007BFF] font-medium">{relatedProduct.price}</p>
                  </Link>
                ))}
              </div>

              <div className="lg:hidden">
                <div className="relative">
                  <div className="overflow-hidden rounded-lg">
                    <div
                      className="flex transition-transform duration-300 ease-in-out"
                      style={{ transform: `translateX(-${currentRelatedIndex * 100}%)` }}
                    >
                      {relatedProducts.map((relatedProduct) => (
                        <Link
                          key={relatedProduct.id}
                          href={`/shop/${relatedProduct.id}`}
                          className="min-w-full bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors cursor-pointer"
                        >
                          <div className="aspect-[5/4] overflow-hidden rounded-lg mb-3">
                            <img
                              src={relatedProduct.image}
                              alt={relatedProduct.name}
                              className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <h4 className="text-sm font-semibold text-[#0A0A0A] mb-2">{relatedProduct.name}</h4>
                          <p className="text-xs text-[#007BFF] font-medium">{relatedProduct.price}</p>
                        </Link>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => setCurrentRelatedIndex((prev) => prev === 0 ? relatedProducts.length - 1 : prev - 1)}
                    className="absolute left-2 top-1/2 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 rounded-full shadow-lg cursor-pointer hover:bg-white transition-colors"
                  >
                    <i className="ri-arrow-left-s-line text-[#007BFF]"></i>
                  </button>
                  <button
                    onClick={() => setCurrentRelatedIndex((prev) => prev === relatedProducts.length - 1 ? 0 : prev + 1)}
                    className="absolute right-2 top-1/2 transform -translate-y-1/2 w-8 h-8 flex items-center justify-center bg-white/80 rounded-full shadow-lg cursor-pointer hover:bg-white transition-colors"
                  >
                    <i className="ri-arrow-right-s-line text-[#007BFF]"></i>
                  </button>

                  <div className="flex justify-center mt-4 space-x-2">
                    {relatedProducts.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentRelatedIndex(index)}
                        className={`w-2 h-2 rounded-full cursor-pointer transition-colors ${
                          index === currentRelatedIndex ? 'bg-[#007BFF]' : 'bg-gray-300'
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-3">
            <div className="bg-white rounded-xl shadow-lg">
              <div className="border-b border-gray-200">
                <nav className="flex space-x-8 px-6">
                  <button
                    onClick={() => setActiveTab('reviews')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer whitespace-nowrap ${
                      activeTab === 'reviews'
                        ? 'border-[#007BFF] text-[#007BFF]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Product Reviews ({product.reviews?.length || 0})
                  </button>
                  <button
                    onClick={() => setActiveTab('description')}
                    className={`py-4 px-1 border-b-2 font-medium text-sm cursor-pointer whitespace-nowrap ${
                      activeTab === 'description'
                        ? 'border-[#007BFF] text-[#007BFF]'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    Detailed Description
                  </button>
                </nav>
              </div>

              <div className="p-6">
                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    <div className="bg-gray-50 rounded-lg p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div>
                          <div className="flex items-center space-x-2 mb-2">
                            <div className="flex">
                              {renderStars(Math.round(averageRating))}
                            </div>
                            <span className="text-2xl font-bold text-[#0A0A0A]">{averageRating.toFixed(1)}</span>
                          </div>
                          <p className="text-[#A8A8A8]">Based on {product.reviews?.length || 0} reviews</p>
                        </div>
                        <div className="text-right">
                          <div className="text-sm text-[#A8A8A8] mb-1">Customer Satisfaction</div>
                          <div className="text-2xl font-bold text-green-600">98%</div>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-6">
                      {product.reviews?.map((review) => (
                        <div key={review.id} className="border-b border-gray-200 pb-6 last:border-b-0">
                          <div className="flex items-start justify-between mb-3">
                            <div>
                              <div className="flex items-center space-x-2 mb-1">
                                <h4 className="font-semibold text-[#0A0A0A]">{review.name}</h4>
                                {review.verified && (
                                  <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full">
                                    <i className="ri-check-line mr-1"></i>
                                    Verified Purchase
                                  </span>
                                )}
                              </div>
                              <p className="text-sm text-[#A8A8A8]">{review.company}</p>
                            </div>
                            <div className="text-right">
                              <div className="flex mb-1">
                                {renderStars(review.rating)}
                              </div>
                              <p className="text-xs text-[#A8A8A8]">{review.date}</p>
                            </div>
                          </div>
                          <p className="text-gray-700 leading-relaxed">{review.comment}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'description' && (
                  <div className="prose max-w-none">
                    <h3 className="text-2xl font-bold text-[#0A0A0A] mb-6">Detailed Product Description</h3>
                    <div className="text-gray-700 leading-relaxed space-y-4">
                      {product.detailedDescription?.split('\\n\\n').map((paragraph, index) => (
                        <p key={index}>{paragraph}</p>
                      ))}
                    </div>

                    <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-blue-50 rounded-lg p-6">
                        <h4 className="text-lg font-semibold text-[#007BFF] mb-4">Key Applications</h4>
                        <ul className="space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-check-line text-[#007BFF]"></i>
                            </div>
                            <span className="text-gray-700">Industrial Manufacturing Facilities</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-check-line text-[#007BFF]"></i>
                            </div>
                            <span className="text-gray-700">Commercial Buildings & Offices</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-check-line text-[#007BFF]"></i>
                            </div>
                            <span className="text-gray-700">High-Rise Residential Complexes</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-check-line text-[#007BFF]"></i>
                            </div>
                            <span className="text-gray-700">Healthcare & Emergency Services</span>
                          </li>
                        </ul>
                      </div>

                      <div className="bg-green-50 rounded-lg p-6">
                        <h4 className="text-lg font-semibold text-green-700 mb-4">Quality Assurance</h4>
                        <ul className="space-y-2">
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-shield-check-line text-green-700"></i>
                            </div>
                            <span className="text-gray-700">ISO 9001:2015 Certified</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-shield-check-line text-green-700"></i>
                            </div>
                            <span className="text-gray-700">CE Compliance Marking</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-shield-check-line text-green-700"></i>
                            </div>
                            <span className="text-gray-700">SASO Saudi Standards</span>
                          </li>
                          <li className="flex items-center space-x-2">
                            <div className="w-4 h-4 flex items-center justify-center">
                              <i className="ri-shield-check-line text-green-700"></i>
                            </div>
                            <span className="text-gray-700">24/7 Technical Support</span>
                          </li>
                        </ul>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {showRFQForm && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-bold text-[#0A0A0A]">Industrial Quote Request</h2>
                  <button
                    onClick={() => setShowRFQForm(false)}
                    className="w-8 h-8 flex items-center justify-center hover:bg-gray-100 rounded-full cursor-pointer"
                  >
                    <i className="ri-close-line text-xl"></i>
                  </button>
                </div>

                <div className="mb-6 p-4 bg-blue-50 rounded-lg border border-blue-200">
                  <h3 className="font-semibold text-[#007BFF] mb-2">Product: {product.name}</h3>
                  <p className="text-[#007BFF] text-sm">{product.description}</p>
                  <div className="text-[#007BFF] font-semibold mt-2">SAR {product.price.toLocaleString()}</div>
                </div>

                <form id="rfq-form" onSubmit={handleSubmitRFQ} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        name="companyName"
                        required
                        value={formData.companyName}
                        onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Contact Name *
                      </label>
                      <input
                        type="text"
                        name="contactName"
                        required
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quantity Required
                    </label>
                    <input
                      type="text"
                      name="quantity"
                      value={formData.quantity}
                      onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                      placeholder="e.g., 5 units, 10 sets"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Industrial Requirements
                    </label>
                    <textarea
                      name="requirements"
                      rows={3}
                      value={formData.requirements}
                      onChange={(e) => setFormData({ ...formData, requirements: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                      placeholder="Technical specifications, delivery timeline, installation requirements, etc."
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Additional Information
                    </label>
                    <textarea
                      name="message"
                      rows={4}
                      maxLength={500}
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#007BFF]"
                      placeholder="Any additional industrial requirements or questions..."
                    />
                    <div className="text-right text-sm text-gray-500 mt-1">
                      {formData.message.length}/500 characters
                    </div>
                  </div>

                  <div className="flex gap-4 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowRFQForm(false)}
                      className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-6 py-3 bg-[#007BFF] text-white rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Submit Industrial Quote
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}
