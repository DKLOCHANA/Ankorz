'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';
import { useState } from 'react';

export default function Services() {
  const [activeService, setActiveService] = useState('b2b');

  const services = {
    b2b: {
      title: 'B2B Solutions',
      description: 'Bulk sourcing of machinery, tools, and industrial supplies, supplier onboarding, and cross-border trade support, with AI-driven demand forecasting and pricing insights.',
      features: [
        'Bulk sourcing of machinery and industrial supplies',
        'Supplier onboarding and relationship management', 
        'Cross-border trade support and documentation',
        'AI-driven demand forecasting and market analysis',
        'Dynamic pricing insights and optimization',
        'Contract negotiation and management automation'
      ],
      image: 'https://readdy.ai/api/search-image?query=Professional%20B2B%20business%20environment%20with%20bulk%20sourcing%20operations%2C%20supplier%20onboarding%20systems%2C%20cross-border%20trade%20documentation%2C%20AI-driven%20demand%20forecasting%20dashboards%20in%20blue%20technology%20theme&width=600&height=400&seq=b2bsol1&orientation=landscape'
    },
    b2c: {
      title: 'B2C Solutions',
      description: 'Direct-to-consumer e-commerce, order fulfillment, and market expansion strategies for retail customers.',
      features: [
        'Direct-to-consumer e-commerce platform development',
        'Automated order fulfillment and logistics',
        'Market expansion strategies and analysis',
        'Customer behavior analytics and insights',
        'Retail customer experience optimization',
        'Multi-channel sales integration'
      ],
      image: 'https://readdy.ai/api/search-image?query=Modern%20direct-to-consumer%20e-commerce%20environment%20with%20order%20fulfillment%20systems%2C%20market%20expansion%20analytics%2C%20retail%20customer%20experience%20platforms%20in%20blue%20technology%20theme&width=600&height=400&seq=b2csol1&orientation=landscape'
    },
    media: {
      title: 'AI-Enhanced Media',
      description: 'Creation of product visuals, 3D models, and videos using AI tools to improve presentations, catalogues, and online listings.',
      features: [
        'AI-generated product visuals and photography',
        'Interactive 3D models and visualizations',
        'Automated video creation for product showcases',
        'Enhanced presentations and catalog design',
        'Optimized online listing visuals',
        'Brand-consistent media asset generation'
      ],
      image: 'https://readdy.ai/api/search-image?query=AI-powered%20media%20creation%20studio%20with%20product%20visual%20generation%2C%203D%20modeling%20systems%2C%20automated%20video%20production%20for%20catalogs%20and%20online%20listings%20in%20modern%20blue-toned%20environment&width=600&height=400&seq=mediasol1&orientation=landscape'
    },
    trade: {
      title: 'Smart Trade Solutions',
      description: 'Trade process automation, predictive analytics for supply/demand, and end-to-end supply chain optimization.',
      features: [
        'Complete trade process automation',
        'Predictive analytics for supply and demand',
        'End-to-end supply chain optimization',
        'Real-time market monitoring and alerts',
        'Automated RFQ processing and responses',
        'Intelligent sourcing and procurement'
      ],
      image: 'https://readdy.ai/api/search-image?query=Smart%20trading%20systems%20with%20process%20automation%20interfaces%2C%20predictive%20analytics%20dashboards%2C%20supply%20chain%20optimization%20tools%2C%20and%20intelligent%20procurement%20systems%20in%20blue%20technology%20environment&width=600&height=400&seq=tradesol1&orientation=landscape'
    }
  };

  const stats = [
    { value: '500+', label: 'Projects Completed', icon: 'ri-checkbox-circle-line' },
    { value: '98%', label: 'Client Satisfaction', icon: 'ri-heart-line' },
    { value: '150+', label: 'Global Partners', icon: 'ri-global-line' },
    { value: '24/7', label: 'AI-Powered Support', icon: 'ri-customer-service-2-line' }
  ];

  const processes = [
    {
      step: '01',
      title: 'Analysis & Planning',
      description: 'AI analyzes your business requirements, market conditions, and optimization opportunities.',
      icon: 'ri-search-line'
    },
    {
      step: '02',
      title: 'Strategy Development',
      description: 'Custom AI-enhanced strategies tailored to your specific industry and business objectives.',
      icon: 'ri-lightbulb-line'
    },
    {
      step: '03',
      title: 'Implementation',
      description: 'Seamless deployment of intelligent systems with minimal disruption to operations.',
      icon: 'ri-settings-3-line'
    },
    {
      step: '04',
      title: 'Optimization',
      description: 'Continuous AI learning and improvement for maximum efficiency and results.',
      icon: 'ri-line-chart-line'
    }
  ];

  const testimonials = [
    {
      name: 'Ahmed Al-Rashid',
      company: 'Saudi Industrial Corp',
      role: 'Operations Director',
      content: 'ANKORZ transformed our procurement process with AI solutions that reduced costs by 35% while improving supplier relationships.',
      rating: 5,
      image: 'https://readdy.ai/api/search-image?query=Professional%20Middle%20Eastern%20businessman%20in%20corporate%20setting%2C%20confident%20executive%20portrait%20for%20testimonial%20with%20blue%20business%20theme&width=100&height=100&seq=test1&orientation=squarish'
    },
    {
      name: 'Sarah Mitchell',
      company: 'Global Trading Solutions',
      role: 'CEO',
      content: 'The AI-enhanced media services helped us create stunning product presentations that increased our conversion rates by 60%.',
      rating: 5,
      image: 'https://readdy.ai/api/search-image?query=Professional%20businesswoman%20CEO%20portrait%20in%20modern%20office%20setting%2C%20executive%20headshot%20for%20testimonial%20with%20corporate%20blue%20theme&width=100&height=100&seq=test2&orientation=squarish'
    },
    {
      name: 'Mohammed Hassan',
      company: 'Tech Industries KSA',
      role: 'Supply Chain Manager',
      content: 'Smart trade automation revolutionized our operations. Predictive analytics now guide all our strategic decisions.',
      rating: 5,
      image: 'https://readdy.ai/api/search-image?query=Professional%20Middle%20Eastern%20business%20executive%20in%20modern%20corporate%20environment%2C%20manager%20portrait%20for%20testimonial%20with%20blue%20technology%20theme&width=100&height=100&seq=test3&orientation=squarish'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <section 
        className="relative py-32 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 123, 255, 0.7), rgba(0, 0, 0, 0.5)), url('https://readdy.ai/api/search-image?query=Modern%20AI-powered%20trading%20and%20commerce%20environment%20with%20digital%20networks%2C%20automated%20systems%2C%20smart%20technology%20integration%20in%20professional%20blue-toned%20industrial%20setting%20with%20futuristic%20elements&width=1920&height=800&seq=serviceshero1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <div className="inline-flex items-center bg-white/10 backdrop-blur-sm rounded-full px-6 py-3 mb-8">
            <i className="ri-service-line text-[#33A1FF] mr-2"></i>
            <span className="text-[#33A1FF] font-medium">Comprehensive Services</span>
          </div>
          <h1 className="text-6xl md:text-7xl font-bold mb-8 leading-tight">
            Complete Trade
            <span className="text-[#33A1FF]"> Solutions</span>
          </h1>
          <p className="text-2xl mb-12 max-w-4xl mx-auto leading-relaxed">
            From bulk sourcing and direct consumer sales to AI-enhanced media and smart trade automation - comprehensive solutions for modern commerce.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link href="/rfq" className="bg-[#007BFF] text-white px-10 py-5 rounded-lg text-xl font-semibold hover:bg-[#33A1FF] transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-2xl">
              Start Your Project
            </Link>
            <Link href="/portfolio" className="border-2 border-white text-white px-10 py-5 rounded-lg text-xl font-semibold hover:bg-white hover:text-[#007BFF] transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap backdrop-blur-sm">
              View Portfolio
            </Link>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 hidden lg:flex space-x-8">
          {stats.map((stat, index) => (
            <div key={index} className="bg-white/10 backdrop-blur-md rounded-xl p-4 text-center text-white min-w-[120px]">
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="text-sm opacity-80">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-[#0A0A0A] mb-6">Our Core Services</h2>
            <p className="text-2xl text-[#A8A8A8] max-w-3xl mx-auto leading-relaxed">
              Comprehensive solutions covering every aspect of modern trade - from sourcing to delivery, enhanced with AI technology
            </p>
          </div>

          {/* Service Tabs */}
          <div className="flex flex-wrap justify-center mb-16 gap-4">
            {Object.entries(services).map(([key, service]) => (
              <button
                key={key}
                onClick={() => setActiveService(key)}
                className={`px-8 py-4 rounded-full text-lg font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  activeService === key
                    ? 'bg-[#007BFF] text-white shadow-lg'
                    : 'bg-gray-100 text-[#A8A8A8] hover:bg-gray-200 hover:text-[#007BFF]'
                }`}
              >
                {service.title}
              </button>
            ))}
          </div>

          {/* Active Service Display */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h3 className="text-4xl font-bold text-[#0A0A0A] mb-6">{services[activeService].title}</h3>
              <p className="text-xl text-[#A8A8A8] mb-8 leading-relaxed">
                {services[activeService].description}
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {services[activeService].features.map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <i className="ri-check-line text-[#007BFF] text-xl"></i>
                    <span className="text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>

              <Link 
                href={`/services/${activeService === 'media' ? 'ai-media' : activeService === 'trade' ? 'smart-trade' : activeService === 'b2b' ? 'b2b-solutions' : 'b2c-solutions'}`}
                className="bg-[#007BFF] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap"
              >
                Learn More About {services[activeService].title}
              </Link>
            </div>

            <div className="order-1 lg:order-2 relative">
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-[#007BFF]/10 rounded-full blur-3xl"></div>
              <img
                src={services[activeService].image}
                alt={services[activeService].title}
                className="rounded-2xl w-full object-cover object-top shadow-2xl relative z-10"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-white mb-6">Our Service Process</h2>
            <p className="text-2xl text-[#A8A8A8] max-w-3xl mx-auto">
              From consultation to delivery, every step optimized for efficiency and results
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processes.map((process, index) => (
              <div key={index} className="relative group">
                <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 text-center hover:border-[#007BFF]/50 transition-all group-hover:bg-gray-800">
                  <div className="w-20 h-20 bg-[#007BFF]/20 rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-[#007BFF] transition-colors">
                    <i className={`${process.icon} text-[#33A1FF] group-hover:text-white text-3xl`}></i>
                  </div>
                  <div className="text-4xl font-bold text-[#007BFF] mb-4">{process.step}</div>
                  <h3 className="text-xl font-bold text-white mb-4">{process.title}</h3>
                  <p className="text-[#A8A8A8] leading-relaxed">{process.description}</p>
                </div>
                {index < processes.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-[#007BFF]/30"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-24 bg-gradient-to-br from-blue-50 to-blue-100">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Proven Results</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Our comprehensive solutions deliver measurable improvements across all business metrics
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 bg-[#007BFF]/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-[#007BFF] transition-colors">
                  <i className={`${stat.icon} text-[#007BFF] group-hover:text-white text-3xl`}></i>
                </div>
                <div className="text-4xl font-bold text-[#0A0A0A] mb-2">{stat.value}</div>
                <p className="text-[#A8A8A8] font-medium">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Client Success Stories</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Hear from industry leaders who have transformed their operations with our comprehensive solutions
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-gray-50 rounded-2xl p-8 hover:shadow-2xl transition-shadow relative">
                <div className="flex items-center mb-6">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                  />
                  <div>
                    <div className="font-semibold text-[#0A0A0A]">{testimonial.name}</div>
                    <div className="text-[#A8A8A8] text-sm">{testimonial.role}</div>
                    <div className="text-[#007BFF] text-sm font-medium">{testimonial.company}</div>
                  </div>
                </div>
                
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <i key={i} className="ri-star-fill text-yellow-400"></i>
                  ))}
                </div>
                
                <p className="text-gray-700 leading-relaxed italic">
                  "{testimonial.content}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-[#007BFF] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#007BFF] to-[#33A1FF] opacity-90"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-48 h-48 bg-white/5 rounded-full blur-3xl"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <h2 className="text-5xl font-bold text-white mb-8">Ready to Transform Your Business?</h2>
          <p className="text-2xl text-blue-100 mb-12 max-w-3xl mx-auto leading-relaxed">
            From bulk sourcing to AI-enhanced media, from B2C solutions to smart trade automation - 
            experience comprehensive commerce solutions that drive real results.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <Link href="/rfq" className="bg-white text-[#007BFF] px-10 py-5 rounded-lg text-xl font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap shadow-2xl">
              Start Your Transformation
            </Link>
            <Link href="/contact" className="border-2 border-white text-white px-10 py-5 rounded-lg text-xl font-semibold hover:bg-white hover:text-[#007BFF] transition-all transform hover:scale-105 cursor-pointer whitespace-nowrap">
              Speak with Specialists
            </Link>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-blue-100">
            <div className="flex items-center">
              <i className="ri-phone-line mr-2"></i>
              <span>+966 13 XXX XXXX</span>
            </div>
            <div className="flex items-center">
              <i className="ri-mail-line mr-2"></i>
              <span>industrial@ankorz.com</span>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}