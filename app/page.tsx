
'use client';

import Header from '../components/Header';
import Footer from '../components/Footer';
import Link from 'next/link';
import { useState, useEffect } from 'react';

const heroSlides = [
  {
    image: "https://readdy.ai/api/search-image?query=Modern%20AI-powered%20trading%20facility%20with%20advanced%20machinery%2C%20smart%20automation%20systems%2C%20and%20blue%20accent%20lighting%20in%20professional%20industrial%20environment%20with%20digital%20networks%20and%20intelligent%20technology&width=1920&height=1080&seq=hero1&orientation=landscape",
    title: "AI-Enhanced Trading Solutions",
    subtitle: "Revolutionary artificial intelligence meets global commerce to create smarter, faster, more connected trade experiences"
  },
  {
    image: "https://readdy.ai/api/search-image?query=Advanced%20industrial%20machinery%20and%20equipment%20with%20AI%20monitoring%20systems%2C%20blue%20digital%20interfaces%2C%20professional%20warehouse%20environment%20with%20smart%20logistics%20and%20automated%20processing%20systems&width=1920&height=1080&seq=hero2&orientation=landscape",
    title: "Machinery & Equipment Excellence",
    subtitle: "Industrial and commercial-grade machinery powered by AI insights for multiple sectors with intelligent optimization and predictive maintenance"
  },
  {
    image: "https://readdy.ai/api/search-image?query=Smart%20industrial%20supplies%20and%20tools%20with%20AI-enhanced%20management%20systems%2C%20organized%20professional%20workspace%20with%20blue%20accent%20lighting%20and%20intelligent%20inventory%20tracking&width=1920&height=1080&seq=hero3&orientation=landscape",
    title: "Smart Industrial Solutions",
    subtitle: "High-quality tools and consumables enhanced with artificial intelligence for professional and industrial applications"
  }
];

const productCategories = [
  {
    title: "Machinery & Equipment",
    description: "Industrial-grade machines for construction, manufacturing, and other commercial sectors.",
    icon: "ri-settings-3-line",
    image: "https://readdy.ai/api/search-image?query=Modern%20industrial%20machinery%20and%20heavy%20equipment%20in%20professional%20warehouse%20setting%20with%20blue%20accent%20lighting%2C%20organized%20display%20of%20commercial-grade%20machinery%20for%20construction%20and%20manufacturing%20sectors&width=400&height=300&seq=machinery1&orientation=landscape",
    link: "/shop?category=machinery"
  },
  {
    title: "Industrial Supplies & Tools",
    description: "High-quality tools, spare parts, and consumables for professional and industrial use.",
    icon: "ri-tools-line",
    image: "https://readdy.ai/api/search-image?query=Professional%20industrial%20tools%20and%20supplies%20organized%20in%20modern%20warehouse%20with%20blue%20lighting%2C%20high-quality%20spare%20parts%20and%20consumables%20for%20professional%20industrial%20applications&width=400&height=300&seq=supplies1&orientation=landscape",
    link: "/shop?category=supplies"
  },
  {
    title: "AI-Enhanced Media Packages",
    description: "Ready-made AI-generated visuals and videos offered as digital deliverables.",
    icon: "ri-movie-2-line",
    image: "https://readdy.ai/api/search-image?query=AI-enhanced%20media%20packages%20showcase%20with%20ready-made%20digital%20visuals%2C%20automated%20video%20content%2C%20and%20AI-generated%20marketing%20materials%20in%20modern%20blue-toned%20digital%20environment&width=400&height=300&seq=media1&orientation=landscape",
    link: "/shop?category=media"
  },
  {
    title: "Smart Trade Software Modules",
    description: "Subscription-based automation tools for sourcing, RFQ handling, and supply chain tracking.",
    icon: "ri-brain-line",
    image: "https://readdy.ai/api/search-image?query=Smart%20trade%20software%20modules%20interface%20with%20subscription-based%20automation%20tools%2C%20sourcing%20systems%2C%20RFQ%20handling%2C%20and%20supply%20chain%20tracking%20dashboards%20in%20modern%20blue%20technology%20environment&width=400&height=300&seq=trade1&orientation=landscape",
    link: "/shop?category=smart-trade"
  }
];

const featuredProducts = [
  {
    id: 1,
    name: "Industrial Control System",
    category: "machinery",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Advanced%20industrial%20control%20system%20for%20construction%20and%20manufacturing%2C%20professional%20engineering%20equipment%20with%20digital%20displays%20and%20automation%20interface%20in%20clean%20white%20background&width=400&height=320&seq=featured1&orientation=landscape",
    description: "Industrial-grade control system for construction, manufacturing, and commercial applications"
  },
  {
    id: 2,
    name: "Professional Tool Kit",
    category: "supplies",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Professional%20industrial%20tool%20kit%20with%20high-quality%20tools%2C%20spare%20parts%2C%20and%20consumables%20organized%20in%20modern%20case%20for%20professional%20industrial%20use%20in%20clean%20white%20background&width=400&height=320&seq=featured2&orientation=landscape",
    description: "High-quality tools, spare parts, and consumables for professional and industrial use"
  },
  {
    id: 3,
    name: "AI Media Package - Premium",
    category: "media",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=AI-generated%20media%20package%20showcase%20with%20ready-made%20digital%20visuals%2C%20automated%20video%20content%2C%20and%20professional%20marketing%20materials%20for%20digital%20deliverables%20in%20clean%20white%20background&width=400&height=320&seq=featured3&orientation=landscape",
    description: "Ready-made AI-generated visuals and videos offered as premium digital deliverables"
  }
];

const latestProducts = [
  {
    id: 4,
    name: "Smart Trade Manager Pro",
    category: "smart-trade",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Smart%20trade%20management%20software%20interface%20with%20subscription-based%20automation%20tools%2C%20sourcing%20dashboard%2C%20RFQ%20handling%20system%2C%20and%20supply%20chain%20tracking%20in%20clean%20white%20background&width=400&height=320&seq=latest1&orientation=landscape",
    description: "Subscription-based automation tools for sourcing, RFQ handling, and supply chain tracking"
  },
  {
    id: 5,
    name: "AI Visual Content Suite",
    category: "media",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=AI%20visual%20content%20creation%20suite%20with%20automated%20media%20generation%20tools%2C%20digital%20asset%20creation%2C%20and%20ready-made%20visual%20packages%20for%20digital%20deliverables%20in%20clean%20white%20background&width=400&height=320&seq=latest2&orientation=landscape",
    description: "Comprehensive suite of ready-made AI-generated visuals and digital content packages"
  },
  {
    id: 6,
    name: "Heavy Duty Equipment Line",
    category: "machinery",
    price: "Contact for Quote",
    image: "https://readdy.ai/api/search-image?query=Heavy%20duty%20industrial%20equipment%20for%20construction%20and%20manufacturing%20sectors%2C%20commercial-grade%20machinery%20with%20professional%20engineering%20design%20in%20clean%20white%20background&width=400&height=320&seq=latest3&orientation=landscape",
    description: "Industrial-grade machines designed for construction, manufacturing, and commercial sectors"
  }
];

const clientLogos = [
  {
    name: "Saudi Aramco",
    logo: "https://readdy.ai/api/search-image?query=Saudi%20Aramco%20logo%20professional%20corporate%20identity%20blue%20tones%20industrial%20energy%20company%20branding&width=200&height=100&seq=client1&orientation=landscape"
  },
  {
    name: "SABIC",
    logo: "https://readdy.ai/api/search-image?query=SABIC%20logo%20professional%20corporate%20identity%20blue%20tones%20petrochemical%20industrial%20company%20branding&width=200&height=100&seq=client2&orientation=landscape"
  },
  {
    name: "Siemens",
    logo: "https://readdy.ai/api/search-image?query=Siemens%20logo%20professional%20corporate%20identity%20blue%20tones%20industrial%20technology%20company%20branding&width=200&height=100&seq=client3&orientation=landscape"
  },
  {
    name: "ABB",
    logo: "https://readdy.ai/api/search-image?query=ABB%20logo%20professional%20corporate%20identity%20blue%20tones%20industrial%20automation%20company%20branding&width=200&height=100&seq=client4&orientation=landscape"
  },
  {
    name: "Schneider Electric",
    logo: "https://readdy.ai/api/search-image?query=Schneider%20Electric%20logo%20professional%20corporate%20identity%20blue%20tones%20electrical%20industrial%20company%20branding&width=200&height=100&seq=client5&orientation=landscape"
  },
  {
    name: "Honeywell",
    logo: "https://readdy.ai/api/search-image?query=Honeywell%20logo%20professional%20corporate%20identity%20blue%20tones%20industrial%20technology%20company%20branding&width=200&height=100&seq=client6&orientation=landscape"
  }
];

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [currentCategoryIndex, setCurrentCategoryIndex] = useState(0);
  const [activeProductTab, setActiveProductTab] = useState('featured');
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  useEffect(() => {
    if (!isMounted) return;

    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [isMounted]);

  useEffect(() => {
    if (!isMounted) return;

    const categoryTimer = setInterval(() => {
      setCurrentCategoryIndex((prev) => (prev + 1) % productCategories.length);
    }, 4000);
    return () => clearInterval(categoryTimer);
  }, [isMounted]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const nextCategory = () => {
    setCurrentCategoryIndex((prev) => (prev + 1) % productCategories.length);
  };

  const prevCategory = () => {
    setCurrentCategoryIndex((prev) => (prev - 1 + productCategories.length) % productCategories.length);
  };

  const getCurrentProducts = () => {
    return activeProductTab === 'featured' ? featuredProducts : latestProducts;
  };

  if (!isMounted) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="min-h-screen bg-gray-100 flex items-center justify-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-[#007BFF]"></div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />

      <section className="relative min-h-screen overflow-hidden">
        {heroSlides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <div
              className="w-full h-full bg-cover bg-center flex items-center relative"
              style={{
                backgroundImage: `url(${slide.image})`
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-[#0A0A0A]/70 to-transparent"></div>

              <div className="container mx-auto px-4 w-full relative z-10">
                <div className="max-w-4xl text-white">
                  <div className="inline-flex items-center bg-[#007BFF]/90 backdrop-blur-sm rounded-full px-6 py-3 mb-6 shadow-lg">
                    <i className="ri-brain-line text-white mr-2"></i>
                    <span className="text-white font-semibold text-sm uppercase tracking-wide">AI-Enhanced Solutions</span>
                  </div>

                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 leading-tight text-shadow-lg">
                    {slide.title}
                  </h1>
                  <p className="text-lg md:text-xl lg:text-2xl mb-8 max-w-3xl leading-relaxed text-shadow-md bg-black/20 backdrop-blur-sm rounded-lg p-4">
                    {slide.subtitle}
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/shop" className="bg-[#007BFF] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#33A1FF] transition-all transform hover:scale-105 cursor-pointer text-center whitespace-nowrap shadow-2xl">
                      Explore Products
                    </Link>
                    <Link href="/services" className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#007BFF] transition-all transform hover:scale-105 cursor-pointer text-center whitespace-nowrap">
                      View Services
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-12 h-2 rounded-full transition-all duration-300 cursor-pointer ${
                index === currentSlide ? 'bg-[#007BFF] shadow-lg' : 'bg-white/30 hover:bg-white/50'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

        <button
          onClick={prevSlide}
          className="absolute left-6 top-1/2 transform -translate-y-1/2 w-14 h-14 flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full transition-all cursor-pointer border border-white/20 hover:border-white/40"
          aria-label="Previous slide"
        >
          <i className="ri-arrow-left-line text-2xl"></i>
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-6 top-1/2 transform -translate-y-1/2 w-14 h-14 flex items-center justify-center bg-white/10 backdrop-blur-sm hover:bg-white/20 text-white rounded-full transition-all cursor-pointer border border-white/20 hover:border-white/40"
          aria-label="Next slide"
        >
          <i className="ri-arrow-right-line text-2xl"></i>
        </button>
      </section>

      <section className="py-20 bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Product Categories</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              AI-enhanced solutions across multiple sectors, from industrial machinery to smart trade automation
            </p>
          </div>

          <div className="relative">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
              {productCategories.map((category, index) => (
                <Link
                  key={index}
                  href={category.link}
                  className={`bg-gray-900 rounded-xl shadow-2xl overflow-hidden hover:shadow-[#007BFF]/20 hover:shadow-2xl transition-all duration-500 cursor-pointer border border-gray-800 transform ${
                    index === currentCategoryIndex ? 'scale-105 ring-2 ring-[#007BFF]/50' : 'hover:scale-105'
                  }`}
                >
                  <img
                    src={category.image}
                    alt={category.title}
                    className="w-full h-48 object-cover object-top"
                  />
                  <div className="p-6">
                    <div className="w-12 h-12 flex items-center justify-center bg-[#007BFF]/20 rounded-lg mb-4">
                      <i className={`${category.icon} text-[#33A1FF] text-2xl`}></i>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-3">{category.title}</h3>
                    <p className="text-[#A8A8A8] mb-4 text-sm leading-relaxed">
                      {category.description}
                    </p>
                    <span className="text-[#33A1FF] font-semibold hover:text-[#007BFF] text-sm">
                      Explore Category →
                    </span>
                  </div>
                </Link>
              ))}
            </div>

            <button
              onClick={prevCategory}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#007BFF]/20 hover:bg-[#007BFF]/40 text-[#33A1FF] rounded-full transition-colors cursor-pointer"
              aria-label="Previous category"
            >
              <i className="ri-arrow-left-line text-lg"></i>
            </button>
            <button
              onClick={nextCategory}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 w-10 h-10 flex items-center justify-center bg-[#007BFF]/20 hover:bg-[#007BFF]/40 text-[#33A1FF] rounded-full transition-colors cursor-pointer"
              aria-label="Next category"
            >
              <i className="ri-arrow-right-line text-lg"></i>
            </button>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Our Products</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto mb-8">
              Discover our latest AI-enhanced products and featured solutions
            </p>

            <div className="flex justify-center mb-8">
              <div className="bg-gray-100 rounded-full p-1 flex">
                <button
                  onClick={() => setActiveProductTab('featured')}
                  className={`px-6 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    activeProductTab === 'featured'
                      ? 'bg-[#007BFF] text-white'
                      : 'text-[#A8A8A8] hover:text-[#007BFF]'
                  }`}
                >
                  Featured Products
                </button>
                <button
                  onClick={() => setActiveProductTab('latest')}
                  className={`px-6 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                    activeProductTab === 'latest'
                      ? 'bg-[#007BFF] text-white'
                      : 'text-[#A8A8A8] hover:text-[#007BFF]'
                  }`}
                >
                  Latest Products
                </button>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {getCurrentProducts().map((product) => (
              <div key={product.id} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow border border-gray-100">
                <div className="aspect-[5/4] overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">{product.name}</h3>
                  <p className="text-[#A8A8A8] text-sm mb-4 leading-relaxed">{product.description}</p>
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

          <div className="text-center mt-12">
            <Link href="/shop" className="bg-[#007BFF] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap">
              View All Products
            </Link>
          </div>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-[#0A0A0A] mb-4">Trusted by Industry Leaders</h2>
            <p className="text-lg text-[#A8A8A8] max-w-2xl mx-auto">
              We proudly serve leading companies across Saudi Arabia with our AI-enhanced trading solutions and industrial expertise.
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 items-center">
            {clientLogos.map((client, index) => (
              <div
                key={index}
                className="bg-white rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow border border-gray-100 flex items-center justify-center"
              >
                <img
                  src={client.logo}
                  alt={client.name}
                  className="max-w-full max-h-16 object-contain filter grayscale hover:grayscale-0 transition-all duration-300"
                />
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-[#A8A8A8] mb-4">Join our network of satisfied clients</p>
            <Link href="/portfolio" className="bg-[#007BFF] text-white px-6 py-3 rounded-lg hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap font-semibold">
              View Our Portfolio
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0A] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF]/20 to-transparent"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative">
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-[#007BFF]/10 rounded-full blur-2xl"></div>
              <div className="relative bg-gray-900 rounded-3xl p-8 border border-gray-800">
                <img
                  src="https://readdy.ai/api/search-image?query=Comprehensive%20business%20services%20showcase%20with%20B2B%20solutions%2C%20B2C%20platforms%2C%20AI-enhanced%20media%20packages%2C%20and%20smart%20trade%20software%20modules%20in%20modern%20blue-toned%20professional%20environment&width=500&height=400&seq=services1&orientation=landscape"
                  alt="ANKORZ Services"
                  className="rounded-2xl w-full object-cover object-top mb-6"
                />
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="text-white font-semibold text-lg">Complete Solutions</h4>
                    <p className="text-[#A8A8A8]">Comprehensive Trade Services</p>
                  </div>
                  <div className="w-12 h-12 bg-[#007BFF] rounded-full flex items-center justify-center">
                    <i className="ri-service-line text-white text-xl"></i>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-white">
              <div className="inline-flex items-center bg-[#007BFF]/20 rounded-full px-4 py-2 mb-6">
                <i className="ri-service-line text-[#33A1FF] mr-2"></i>
                <span className="text-[#33A1FF] font-medium">Our Services</span>
              </div>

              <h2 className="text-5xl font-bold mb-8 leading-tight">
                Complete Trade
                <span className="text-[#33A1FF]"> Solutions</span>
              </h2>

              <p className="text-xl text-[#A8A8A8] mb-12 leading-relaxed">
                From bulk sourcing and direct consumer sales to AI-enhanced media packages and smart trade software - comprehensive solutions for modern commerce needs.
              </p>

              <div className="space-y-8">
                <div className="flex items-start space-x-6 group">
                  <div className="w-14 h-14 bg-gray-900 border border-[#007BFF]/30 rounded-2xl flex items-center justify-center group-hover:bg-[#007BFF] transition-colors flex-shrink-0">
                    <i className="ri-building-4-line text-[#33A1FF] group-hover:text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">B2B & B2C Solutions</h3>
                    <p className="text-[#A8A8A8] leading-relaxed">Bulk sourcing, supplier onboarding, cross-border trade support, and direct-to-consumer e-commerce with market expansion strategies.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="w-14 h-14 bg-gray-900 border border-[#007BFF]/30 rounded-2xl flex items-center justify-center group-hover:bg-[#007BFF] transition-colors flex-shrink-0">
                    <i className="ri-movie-2-line text-[#33A1FF] group-hover:text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">AI-Enhanced Media</h3>
                    <p className="text-[#A8A8A8] leading-relaxed">Ready-made AI-generated visuals and videos for presentations, catalogues, and online listings delivered as digital packages.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-6 group">
                  <div className="w-14 h-14 bg-gray-900 border border-[#007BFF]/30 rounded-2xl flex items-center justify-center group-hover:bg-[#007BFF] transition-colors flex-shrink-0">
                    <i className="ri-brain-line text-[#33A1FF] group-hover:text-white text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-3">Smart Trade Software</h3>
                    <p className="text-[#A8A8A8] leading-relaxed">Subscription-based automation tools for sourcing, RFQ handling, supply chain tracking, and trade process optimization.</p>
                  </div>
                </div>
              </div>

              <div className="mt-12">
                <Link href="/services" className="bg-[#007BFF] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap shadow-lg">
                  Explore All Services
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Why Choose ANKORZ?</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Experience comprehensive trade solutions covering industrial equipment, AI-enhanced media, and smart automation tools for unprecedented business growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="group relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute top-6 right-6 w-16 h-16 bg-[#007BFF]/10 rounded-full flex items-center justify-center group-hover:bg-[#007BFF] transition-colors">
                <i className="ri-settings-3-line text-[#007BFF] group-hover:text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-[#0A0A0A] mb-4 mt-8">Industrial Excellence</h3>
              <p className="text-gray-700 leading-relaxed">
                High-quality machinery, equipment, and industrial supplies with professional-grade tools and consumables for all commercial sectors.
              </p>
              <div className="mt-6 flex items-center text-[#007BFF] font-semibold">
                <span>Learn More</span>
                <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute top-6 right-6 w-16 h-16 bg-gray-700/10 rounded-full flex items-center justify-center group-hover:bg-gray-800 transition-colors">
                <i className="ri-movie-2-line text-gray-700 group-hover:text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-[#0A0A0A] mb-4 mt-8">AI Media Packages</h3>
              <p className="text-gray-700 leading-relaxed">
                Ready-made AI-generated visuals and videos delivered as digital packages for enhanced presentations, catalogues, and online listings.
              </p>
              <div className="mt-6 flex items-center text-gray-700 font-semibold">
                <span>Learn More</span>
                <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
              </div>
            </div>

            <div className="group relative bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="absolute top-6 right-6 w-16 h-16 bg-[#007BFF]/10 rounded-full flex items-center justify-center group-hover:bg-[#007BFF] transition-colors">
                <i className="ri-brain-line text-[#007BFF] group-hover:text-white text-2xl"></i>
              </div>
              <h3 className="text-2xl font-bold text-[#0A0A0A] mb-4 mt-8">Smart Automation</h3>
              <p className="text-gray-700 leading-relaxed">
                Subscription-based software modules for sourcing automation, RFQ handling, and comprehensive supply chain tracking and optimization.
              </p>
              <div className="mt-6 flex items-center text-[#007BFF] font-semibold">
                <span>Learn More</span>
                <i className="ri-arrow-right-line ml-2 group-hover:translate-x-1 transition-transform"></i>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#007BFF]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready for Complete Trade Solutions?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience comprehensive commerce solutions from industrial equipment to AI-enhanced media packages and smart trade automation tools.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/services" className="bg-white text-[#007BFF] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap shadow-lg">
              Explore All Solutions
            </Link>
            <Link href="/contact" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#007BFF] transition-colors cursor-pointer whitespace-nowrap">
              Get Started Today
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
