'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import { useState } from 'react';
import Link from 'next/link';

const portfolioItems = [
  {
    id: 1,
    title: "Saudi Aramco Industrial Complex Upgrade",
    category: "Industrial Automation",
    client: "Saudi Aramco",
    image: "https://readdy.ai/api/search-image?query=Large%20industrial%20complex%20with%20modern%20automation%20systems%2C%20oil%20refinery%20with%20AI-enhanced%20monitoring%20equipment%2C%20blue%20accent%20lighting%2C%20professional%20Saudi%20industrial%20facility&width=400&height=300&seq=portfolio1&orientation=landscape",
    description: "Complete automation upgrade with AI-enhanced monitoring systems",
    year: "2024",
    value: "$2.5M",
    rating: 5,
    fullDescription: "Comprehensive industrial automation upgrade for Saudi Aramco's Dammam facility including AI-powered monitoring systems, predictive maintenance solutions, and smart sensors deployment. The project enhanced operational efficiency by 35% and reduced maintenance costs by 40%.",
    services: ["Industrial Automation", "AI Monitoring", "Predictive Maintenance", "Smart Sensors"],
    results: [
      "35% increase in operational efficiency",
      "40% reduction in maintenance costs",
      "99.8% system uptime achieved",
      "Zero safety incidents during implementation"
    ],
    testimonial: "ANKORZ delivered exceptional results with their AI-enhanced automation solutions. The project exceeded our expectations in both timeline and performance outcomes.",
    testimonialAuthor: "Ahmed Al-Rashid, Operations Manager"
  },
  {
    id: 2,
    title: "SABIC Smart Supply Chain Optimization",
    category: "Supply Chain Management",
    client: "SABIC",
    image: "https://readdy.ai/api/search-image?query=Modern%20smart%20warehouse%20with%20automated%20supply%20chain%20systems%2C%20AI-powered%20logistics%2C%20blue%20technology%20lighting%2C%20petrochemical%20industrial%20facility&width=400&height=300&seq=portfolio2&orientation=landscape",
    description: "AI-powered supply chain optimization and automated inventory management",
    year: "2023",
    value: "$1.8M",
    rating: 5,
    fullDescription: "Implementation of smart supply chain management system for SABIC's petrochemical operations, featuring AI-driven demand forecasting, automated inventory optimization, and real-time logistics tracking across multiple facilities.",
    services: ["Supply Chain Optimization", "AI Forecasting", "Inventory Management", "Logistics Automation"],
    results: [
      "25% reduction in inventory holding costs",
      "50% improvement in demand forecast accuracy",
      "30% faster order processing time",
      "Real-time visibility across all facilities"
    ],
    testimonial: "The AI-enhanced supply chain solution transformed our operations, providing unprecedented visibility and control over our logistics network.",
    testimonialAuthor: "Dr. Sarah Al-Mahmoud, Supply Chain Director"
  },
  {
    id: 3,
    title: "Siemens Digital Factory Integration",
    category: "Digital Transformation",
    client: "Siemens",
    image: "https://readdy.ai/api/search-image?query=Digital%20factory%20with%20Industry%204.0%20systems%2C%20smart%20manufacturing%20equipment%2C%20AI-powered%20production%20lines%2C%20blue%20digital%20interfaces&width=400&height=300&seq=portfolio3&orientation=landscape",
    description: "Complete digital transformation with Industry 4.0 solutions",
    year: "2024",
    value: "$3.2M",
    rating: 5,
    fullDescription: "Full-scale digital transformation project implementing Industry 4.0 solutions, including IoT sensors, AI-powered quality control, and real-time production analytics for Siemens manufacturing facility in Riyadh.",
    services: ["Digital Transformation", "Industry 4.0", "IoT Integration", "Quality Control AI"],
    results: [
      "45% increase in production efficiency",
      "60% reduction in quality defects",
      "Real-time production visibility",
      "Predictive quality control implementation"
    ],
    testimonial: "ANKORZ's digital transformation expertise helped us achieve Industry 4.0 standards ahead of schedule with remarkable efficiency gains.",
    testimonialAuthor: "Klaus Mueller, Plant Manager"
  },
  {
    id: 4,
    title: "ABB Power Systems Modernization",
    category: "Electrical Systems",
    client: "ABB",
    image: "https://readdy.ai/api/search-image?query=Modern%20electrical%20power%20systems%20with%20smart%20grid%20technology%2C%20AI-enhanced%20power%20management%2C%20blue%20electrical%20components%2C%20industrial%20electrical%20facility&width=400&height=300&seq=portfolio4&orientation=landscape",
    description: "Smart grid implementation with AI-powered energy management",
    year: "2023",
    value: "$2.1M",
    rating: 5,
    fullDescription: "Modernization of electrical infrastructure with smart grid technology, AI-powered energy optimization, and predictive maintenance systems for ABB's power distribution network across Eastern Province.",
    services: ["Smart Grid Implementation", "Energy Optimization", "Power Management", "Electrical Automation"],
    results: [
      "30% improvement in energy efficiency",
      "95% reduction in power outages",
      "Automated fault detection and recovery",
      "Real-time energy consumption monitoring"
    ],
    testimonial: "The smart grid solution provided by ANKORZ revolutionized our power distribution efficiency and reliability across the entire network.",
    testimonialAuthor: "Ibrahim Al-Zahra, Chief Engineer"
  },
  {
    id: 5,
    title: "Schneider Electric AI Media Campaign",
    category: "AI-Enhanced Media",
    client: "Schneider Electric",
    image: "https://readdy.ai/api/search-image?query=AI-powered%20media%20production%20studio%20with%20automated%20video%20creation%2C%203D%20visualization%20systems%2C%20professional%20marketing%20content%20creation%2C%20blue%20technology%20environment&width=400&height=300&seq=portfolio5&orientation=landscape",
    description: "AI-generated marketing content and virtual product showcases",
    year: "2024",
    value: "$800K",
    rating: 5,
    fullDescription: "Comprehensive AI-enhanced media campaign including automated video production, 3D product visualizations, and interactive virtual showrooms for Schneider Electric's new product line launch in the Middle East market.",
    services: ["AI Video Production", "3D Visualization", "Virtual Showrooms", "Interactive Media"],
    results: [
      "200% increase in engagement rates",
      "75% reduction in content production time",
      "50+ AI-generated product videos",
      "Interactive 3D product catalog"
    ],
    testimonial: "ANKORZ's AI-enhanced media solutions created stunning visual content that significantly boosted our product launch success.",
    testimonialAuthor: "Marie Dubois, Marketing Director"
  },
  {
    id: 6,
    title: "Honeywell B2B Trading Platform",
    category: "B2B Solutions",
    client: "Honeywell",
    image: "https://readdy.ai/api/search-image?query=Modern%20B2B%20trading%20platform%20interface%20with%20AI-powered%20procurement%20systems%2C%20digital%20commerce%20dashboard%2C%20blue%20interface%20design%2C%20professional%20business%20environment&width=400&height=300&seq=portfolio6&orientation=landscape",
    description: "AI-powered B2B trading platform with automated procurement",
    year: "2023",
    value: "$1.5M",
    rating: 5,
    fullDescription: "Development and implementation of comprehensive B2B trading platform featuring AI-driven supplier matching, automated procurement workflows, and intelligent pricing optimization for Honeywell's regional operations.",
    services: ["B2B Platform Development", "Supplier Integration", "Automated Procurement", "AI Pricing"],
    results: [
      "40% faster procurement cycles",
      "25% cost savings on purchases",
      "Automated supplier onboarding",
      "Real-time price optimization"
    ],
    testimonial: "The B2B platform transformed our procurement process, making it more efficient and cost-effective than ever before.",
    testimonialAuthor: "Michael Chen, Procurement Director"
  }
];

export default function Portfolio() {
  const [selectedItem, setSelectedItem] = useState<any>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'Industrial Automation', 'Supply Chain Management', 'Digital Transformation', 'Electrical Systems', 'AI-Enhanced Media', 'B2B Solutions'];

  const filteredItems = activeCategory === 'All' 
    ? portfolioItems 
    : portfolioItems.filter(item => item.category === activeCategory);

  const openModal = (item: any) => {
    setSelectedItem(item);
  };

  const closeModal = () => {
    setSelectedItem(null);
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <i key={i} className={`ri-star-${i < rating ? 'fill' : 'line'} text-yellow-400`}></i>
    ));
  };

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 123, 255, 0.6), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Professional%20portfolio%20showcase%20with%20multiple%20industrial%20projects%2C%20AI-enhanced%20business%20solutions%2C%20modern%20technology%20implementations%20in%20blue-toned%20environment&width=1920&height=600&seq=portfolio-hero&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-xl max-w-3xl mx-auto mb-8">
            Discover how we've transformed businesses across Saudi Arabia with our AI-enhanced trading solutions and industrial expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-2xl font-bold">50+</span>
              <p className="text-sm">Projects Completed</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-2xl font-bold">$15M+</span>
              <p className="text-sm">Total Project Value</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
              <span className="text-2xl font-bold">98%</span>
              <p className="text-sm">Client Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Reviews Section */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A0A0A] mb-4">Client Reviews</h2>
            <div className="flex items-center justify-center mb-4">
              <div className="flex mr-2">
                {renderStars(5)}
              </div>
              <span className="text-2xl font-bold text-[#007BFF] mr-2">4.9</span>
              <span className="text-[#A8A8A8]">based on 127 reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <div className="flex mr-2">{renderStars(5)}</div>
                <span className="text-sm text-[#A8A8A8]">2 weeks ago</span>
              </div>
              <p className="text-gray-700 mb-4">"Exceptional AI-enhanced solutions! ANKORZ transformed our supply chain with their smart automation systems. Highly recommend their B2B services."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-[#007BFF] rounded-full flex items-center justify-center text-white font-semibold mr-3">AH</div>
                <div>
                  <p className="font-semibold text-[#0A0A0A]">Ahmed Hassan</p>
                  <p className="text-sm text-[#A8A8A8]">Operations Director</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <div className="flex mr-2">{renderStars(5)}</div>
                <span className="text-sm text-[#A8A8A8]">1 month ago</span>
              </div>
              <p className="text-gray-700 mb-4">"Outstanding industrial automation project! The AI-powered monitoring systems exceeded our expectations. Professional team with excellent technical expertise."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">SA</div>
                <div>
                  <p className="font-semibold text-[#0A0A0A]">Sarah Al-Mahmoud</p>
                  <p className="text-sm text-[#A8A8A8]">Plant Manager</p>
                </div>
              </div>
            </div>

            <div className="bg-gray-50 rounded-xl p-6">
              <div className="flex items-center mb-4">
                <div className="flex mr-2">{renderStars(5)}</div>
                <span className="text-sm text-[#A8A8A8]">3 weeks ago</span>
              </div>
              <p className="text-gray-700 mb-4">"Impressive digital transformation results! Their Industry 4.0 solutions improved our efficiency by 40%. Great collaboration and support throughout the project."</p>
              <div className="flex items-center">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center text-white font-semibold mr-3">MR</div>
                <div>
                  <p className="font-semibold text-[#0A0A0A]">Mohammed Al-Rashid</p>
                  <p className="text-sm text-[#A8A8A8]">Engineering Manager</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center mt-8">
            <a 
              href="https://www.google.com/maps" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center bg-[#007BFF] text-white px-6 py-3 rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-semibold"
            >
              <i className="ri-google-fill mr-2"></i>
              View All Google Reviews
            </a>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Featured Projects</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Explore our successful AI-enhanced trading and industrial automation projects across Saudi Arabia
            </p>
          </div>

          {/* Category Filter */}
          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-6 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  activeCategory === category
                    ? 'bg-[#007BFF] text-white'
                    : 'bg-white text-[#A8A8A8] hover:text-[#007BFF] border border-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Portfolio Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map(item => (
              <div key={item.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
                <img 
                  src={item.image}
                  alt={item.title}
                  className="w-full h-48 object-cover object-top"
                />
                <div className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <span className="bg-[#007BFF]/10 text-[#007BFF] px-3 py-1 rounded-full text-sm font-medium">
                      {item.category}
                    </span>
                    <div className="flex">{renderStars(item.rating)}</div>
                  </div>
                  <h3 className="text-xl font-bold text-[#0A0A0A] mb-2">{item.title}</h3>
                  <p className="text-[#A8A8A8] text-sm mb-4">{item.description}</p>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[#007BFF] font-semibold">{item.client}</span>
                    <span className="text-[#A8A8A8] text-sm">{item.year}</span>
                  </div>
                  <button
                    onClick={() => openModal(item)}
                    className="w-full bg-[#007BFF] text-white py-2 px-4 rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-semibold"
                  >
                    More Information
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Modal */}
      {selectedItem && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <div className="relative">
              <img 
                src={selectedItem.image}
                alt={selectedItem.title}
                className="w-full h-64 object-cover object-top rounded-t-2xl"
              />
              <button
                onClick={closeModal}
                className="absolute top-4 right-4 w-10 h-10 bg-black/50 rounded-full flex items-center justify-center text-white hover:bg-black/70 transition-colors cursor-pointer"
              >
                <i className="ri-close-line text-xl"></i>
              </button>
            </div>
            
            <div className="p-8">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-3xl font-bold text-[#0A0A0A] mb-2">{selectedItem.title}</h2>
                  <div className="flex items-center space-x-4 text-[#A8A8A8]">
                    <span>{selectedItem.client}</span>
                    <span>•</span>
                    <span>{selectedItem.year}</span>
                    <span>•</span>
                    <span className="text-[#007BFF] font-semibold">{selectedItem.value}</span>
                  </div>
                </div>
                <div className="flex">{renderStars(selectedItem.rating)}</div>
              </div>

              <p className="text-lg text-gray-700 mb-8 leading-relaxed">
                {selectedItem.fullDescription}
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <div>
                  <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Services Provided</h3>
                  <ul className="space-y-2">
                    {selectedItem.services.map((service: string, index: number) => (
                      <li key={index} className="flex items-center space-x-3">
                        <i className="ri-check-line text-[#007BFF]"></i>
                        <span className="text-gray-700">{service}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Key Results</h3>
                  <ul className="space-y-2">
                    {selectedItem.results.map((result: string, index: number) => (
                      <li key={index} className="flex items-center space-x-3">
                        <i className="ri-arrow-right-circle-line text-green-500"></i>
                        <span className="text-gray-700">{result}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="bg-gray-50 rounded-xl p-6">
                <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Client Testimonial</h3>
                <blockquote className="text-lg text-gray-700 italic mb-4">
                  "{selectedItem.testimonial}"
                </blockquote>
                <cite className="text-[#007BFF] font-semibold">
                  — {selectedItem.testimonialAuthor}
                </cite>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 mt-8">
                <Link href="/rfq" className="bg-[#007BFF] text-white px-6 py-3 rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer text-center whitespace-nowrap font-semibold">
                  Start Similar Project
                </Link>
                <Link href="/contact" className="border-2 border-[#007BFF] text-[#007BFF] px-6 py-3 rounded-lg hover:bg-[#007BFF] hover:text-white transition-colors cursor-pointer text-center whitespace-nowrap font-semibold">
                  Contact Our Team
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}