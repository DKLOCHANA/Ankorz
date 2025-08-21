'use client';

import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';

export default function B2BSolutions() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <section 
        className="relative py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 123, 255, 0.6), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Professional%20B2B%20business%20environment%20with%20AI-enhanced%20trading%20systems%2C%20corporate%20meetings%2C%20digital%20commerce%20platforms%2C%20blue%20technology%20theme&width=1920&height=600&seq=b2b1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">B2B Solutions</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Bulk sourcing, supplier integration, and cross-border trade powered by AI-driven insights for enterprise success.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0A0A0A] mb-6">Comprehensive B2B Solutions</h2>
              <p className="text-lg text-[#A8A8A8] mb-8">
                Transform your B2B operations with our comprehensive solutions covering bulk sourcing of machinery, tools, and industrial supplies, supplier onboarding, and cross-border trade support, all enhanced with AI-driven demand forecasting and pricing insights.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-shopping-cart-2-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Bulk Sourcing Excellence</h3>
                    <p className="text-[#A8A8A8]">Comprehensive bulk sourcing of machinery, tools, and industrial supplies with AI-driven market analysis and pricing optimization for maximum value.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-user-add-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Supplier Onboarding</h3>
                    <p className="text-[#A8A8A8]">Streamlined supplier onboarding processes with comprehensive verification, relationship management, and performance tracking systems.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-global-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Cross-Border Trade Support</h3>
                    <p className="text-[#A8A8A8]">Complete cross-border trade support including documentation, compliance management, and logistics coordination for seamless international operations.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=Modern%20B2B%20trading%20platform%20dashboard%20with%20bulk%20sourcing%20interface%2C%20supplier%20onboarding%20systems%2C%20cross-border%20trade%20documentation%2C%20AI-driven%20demand%20forecasting%20analytics%2C%20blue%20business%20technology%20theme&width=600&height=500&seq=b2b2&orientation=portrait"
                alt="B2B Solutions Dashboard"
                className="rounded-2xl w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Our B2B Services</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Comprehensive B2B solutions designed to streamline operations and maximize profitability through intelligent automation.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#007BFF]/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-search-line text-[#007BFF] text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Bulk Sourcing Services</h3>
              <p className="text-[#A8A8A8] mb-6">Comprehensive bulk sourcing of machinery, tools, and industrial supplies with AI-driven market intelligence and pricing optimization.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Machinery sourcing and procurement</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Industrial tools and supplies</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Volume pricing negotiations</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-line-chart-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">AI-Driven Forecasting</h3>
              <p className="text-[#A8A8A8] mb-6">Advanced demand forecasting and pricing insights powered by AI algorithms for strategic business decisions.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Demand forecasting analytics</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Dynamic pricing insights</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Market trend analysis</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-global-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Cross-Border Trade</h3>
              <p className="text-[#A8A8A8] mb-6">Complete cross-border trade support with documentation, compliance management, and international logistics coordination.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Trade documentation</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Compliance management</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>International logistics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#007BFF]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Transform Your B2B Operations?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the power of AI-enhanced B2B solutions. Connect with our specialists to discover how we can optimize your business operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rfq" className="bg-white text-[#007BFF] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
              Get B2B Consultation
            </Link>
            <Link href="/portfolio" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#007BFF] transition-colors cursor-pointer whitespace-nowrap">
              View B2B Projects
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
