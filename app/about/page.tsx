
'use client';

import Header from '../../components/Header';
import Footer from '../../components/Footer';
import Link from 'next/link';

export default function About() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <section 
        className="relative py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 123, 255, 0.6), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Modern%20AI-powered%20trading%20environment%20with%20digital%20networks%2C%20smart%20technology%20integration%2C%20and%20futuristic%20business%20operations%20in%20professional%20blue-toned%20setting&width=1920&height=600&seq=about1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">About ANKORZ</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Where artificial intelligence meets global commerce to create smarter, faster, more connected trade.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-6">Brand Story</h2>
            <div className="max-w-4xl mx-auto">
              <p className="text-xl text-gray-700 leading-relaxed mb-8">
                At ANKORZ, artificial intelligence isn't just a tool — it's part of the trade itself.
              </p>
              <p className="text-lg text-[#A8A8A8] leading-relaxed mb-8">
                Here, data thinks, decisions move in real time, and every link in the chain knows exactly what comes next. We unite the precision of AI with the pulse of global commerce to create a living network — one that learns, adapts, and accelerates the way industries connect, collaborate, and grow.
              </p>
              <div className="inline-flex items-center bg-[#007BFF]/10 rounded-full px-6 py-3">
                <span className="text-[#007BFF] font-semibold text-lg">Smarter, faster, more connected trade.</span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mt-16">
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Advanced%20AI%20technology%20center%20with%20neural%20networks%2C%20data%20visualization%20screens%2C%20and%20smart%20trading%20systems%20in%20modern%20blue-toned%20environment%20representing%20intelligent%20commerce&width=600&height=500&seq=story1&orientation=portrait"
                alt="ANKORZ AI Technology"
                className="rounded-xl shadow-lg w-full object-cover object-top"
              />
            </div>
            <div>
              <h3 className="text-3xl font-bold text-[#0A0A0A] mb-6">The Future of Trade</h3>
              <p className="text-lg text-[#A8A8A8] mb-6">
                ANKORZ represents a new era in global commerce where artificial intelligence transforms every aspect of trade. Our intelligent systems analyze market patterns, predict trends, and optimize operations in real-time.
              </p>
              <p className="text-lg text-[#A8A8A8] mb-6">
                We don't just facilitate transactions — we create an ecosystem where businesses thrive through intelligent automation, predictive insights, and seamless integration across all trading platforms.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#007BFF]/20 rounded-full flex items-center justify-center">
                    <i className="ri-brain-line text-[#007BFF] text-sm"></i>
                  </div>
                  <span className="text-gray-700">AI-driven market intelligence</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#007BFF]/20 rounded-full flex items-center justify-center">
                    <i className="ri-speed-line text-[#007BFF] text-sm"></i>
                  </div>
                  <span className="text-gray-700">Real-time decision automation</span>
                </div>
                <div className="flex items-center space-x-3">
                  <div className="w-8 h-8 bg-[#007BFF]/20 rounded-full flex items-center justify-center">
                    <i className="ri-global-line text-[#007BFF] text-sm"></i>
                  </div>
                  <span className="text-gray-700">Global network optimization</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6">Our Story</h2>
              <p className="text-lg text-[#A8A8A8] mb-6">
                Ankorz Trading was founded with a vision to become the most trusted B2B partner for industrial equipment in Saudi Arabia. Based in Dammam, the heart of the Kingdom's industrial sector, we have built strong relationships with both international manufacturers and local businesses.
              </p>
              <p className="text-lg text-[#A8A8A8] mb-6">
                Our expertise spans across three core categories: elevator spare parts, fuel testing and treatment equipment, and electrical components. We understand the unique challenges faced by businesses in the Saudi market and provide tailored solutions that meet both international standards and local regulatory requirements.
              </p>
              <p className="text-lg text-[#A8A8A8]">
                Today, we serve hundreds of B2B clients across the Kingdom, from small enterprises to large industrial complexes, delivering quality products with reliable service and competitive pricing.
              </p>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Professional%20Saudi%20Arabian%20warehouse%20facility%20with%20organized%20industrial%20equipment%2C%20modern%20storage%20systems%2C%20elevator%20parts%2C%20fuel%20testing%20equipment%2C%20and%20electrical%20components%20in%20systematic%20arrangement&width=600&height=500&seq=story1&orientation=portrait"
                alt="Ankorz Trading Facility"
                className="rounded-xl shadow-lg w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Our Mission & Values</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Driving industrial excellence through quality products, reliable service, and innovative B2B solutions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-[#007BFF]/10 rounded-full mx-auto mb-6">
                <i className="ri-target-line text-[#007BFF] text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#0A0A0A] mb-4">Our Mission</h3>
              <p className="text-[#A8A8A8]">
                To be the leading B2B trading partner in Saudi Arabia, providing world-class industrial products and services that enable our clients' success and contribute to the Kingdom's industrial growth.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-green-100 rounded-full mx-auto mb-6">
                <i className="ri-star-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#0A0A0A] mb-4">Quality First</h3>
              <p className="text-[#A8A8A8]">
                Every product we supply meets the highest international standards. We partner only with certified manufacturers and conduct rigorous quality checks to ensure reliability and performance.
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 flex items-center justify-center bg-purple-100 rounded-full mx-auto mb-6">
                <i className="ri-customer-service-2-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-semibold text-[#0A0A0A] mb-4">Client Success</h3>
              <p className="text-[#A8A8A8]">
                Our success is measured by our clients' success. We provide comprehensive support, from product selection to after-sales service, ensuring complete satisfaction and long-term partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Why Choose Ankorz?</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Discover the advantages that make us the preferred B2B partner for industrial businesses across Saudi Arabia.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <div className="w-12 h-12 flex items-center justify-center bg-[#007BFF]/10 rounded-lg mx-auto mb-4">
                <i className="ri-verified-badge-line text-[#007BFF] text-xl"></i>
              </div>
              <h3 className="font-semibold text-[#0A0A0A] mb-2">Certified Quality</h3>
              <p className="text-[#A8A8A8] text-sm">ISO certified products meeting Saudi SABER requirements</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <div className="w-12 h-12 flex items-center justify-center bg-green-100 rounded-lg mx-auto mb-4">
                <i className="ri-truck-line text-green-600 text-xl"></i>
              </div>
              <h3 className="font-semibold text-[#0A0A0A] mb-2">Fast Delivery</h3>
              <p className="text-[#A8A8A8] text-sm">Efficient logistics network across the Kingdom</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <div className="w-12 h-12 flex items-center justify-center bg-yellow-100 rounded-lg mx-auto mb-4">
                <i className="ri-price-tag-3-line text-yellow-600 text-xl"></i>
              </div>
              <h3 className="font-semibold text-[#0A0A0A] mb-2">Competitive Pricing</h3>
              <p className="text-[#A8A8A8] text-sm">Direct manufacturer relationships for best prices</p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 text-center">
              <div className="w-12 h-12 flex items-center justify-center bg-purple-100 rounded-lg mx-auto mb-4">
                <i className="ri-24-hours-line text-purple-600 text-xl"></i>
              </div>
              <h3 className="font-semibold text-[#0A0A0A] mb-2">24/7 Support</h3>
              <p className="text-[#A8A8A8] text-sm">Round-the-clock technical and sales support</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#007BFF]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">Our Commitment to Saudi Arabia</h2>
              <p className="text-xl text-blue-100 mb-6">
                As a proud Saudi-based company, we are committed to supporting the Kingdom's Vision 2030 and contributing to the growth of local industries.
              </p>
              <ul className="space-y-3 text-blue-100">
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-white"></i>
                  <span>Supporting local businesses and industrial development</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-white"></i>
                  <span>Creating employment opportunities for Saudi nationals</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-white"></i>
                  <span>Promoting technology transfer and knowledge sharing</span>
                </li>
                <li className="flex items-center space-x-3">
                  <i className="ri-check-line text-white"></i>
                  <span>Contributing to the Kingdom's economic diversification</span>
                </li>
              </ul>
            </div>
            <div>
              <img 
                src="https://readdy.ai/api/search-image?query=Saudi%20Arabia%20Vision%202030%20inspired%20modern%20industrial%20facility%20with%20Saudi%20flag%20colors%2C%20contemporary%20architecture%20representing%20progress%20and%20development%2C%20professional%20business%20environment%20in%20Dammam&width=600&height=500&seq=vision1&orientation=portrait"
                alt="Saudi Vision 2030"
                className="rounded-xl shadow-lg w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-[#0A0A0A] mb-6">Ready to Partner with Us?</h2>
          <p className="text-xl text-[#A8A8A8] mb-8 max-w-2xl mx-auto">
            Join hundreds of satisfied B2B clients who trust Ankorz Trading for their industrial equipment needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rfq" className="bg-[#007BFF] text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#33A1FF] transition-colors cursor-pointer whitespace-nowrap">
              Request Quote
            </Link>
            <Link href="/contact" className="border-2 border-[#007BFF] text-[#007BFF] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-[#007BFF] hover:text-white transition-colors cursor-pointer whitespace-nowrap">
              Contact Us
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
