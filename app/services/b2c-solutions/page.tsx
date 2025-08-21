
'use client';

import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';

export default function B2CSolutions() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <section 
        className="relative py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 123, 255, 0.6), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Modern%20e-commerce%20environment%20with%20direct-to-consumer%20platforms%2C%20AI-powered%20customer%20experience%2C%20digital%20shopping%20interface%2C%20blue%20technology%20theme&width=1920&height=600&seq=b2c1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">B2C Solutions</h1>
          <p className="text-xl max-w-3xl mx-auto">
            E-commerce strategies, direct-to-consumer fulfillment, and market expansion tools powered by intelligent automation.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=Direct-to-consumer%20e-commerce%20platform%20with%20order%20fulfillment%20systems%2C%20market%20expansion%20analytics%20dashboard%2C%20retail%20customer%20experience%20optimization%20tools%20in%20blue%20digital%20interface&width=600&height=500&seq=b2c2&orientation=portrait"
                alt="B2C Solutions Platform"
                className="rounded-2xl w-full object-cover object-top"
              />
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#0A0A0A] mb-6">Direct-to-Consumer Excellence</h2>
              <p className="text-lg text-[#A8A8A8] mb-8">
                Revolutionize your consumer reach with our comprehensive B2C solutions including direct-to-consumer e-commerce platforms, automated order fulfillment, and strategic market expansion for retail customers.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-store-3-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Direct-to-Consumer E-commerce</h3>
                    <p className="text-[#A8A8A8]">Complete e-commerce platform development with personalized shopping experiences, intelligent product recommendations, and seamless customer journey optimization.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-truck-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Order Fulfillment</h3>
                    <p className="text-[#A8A8A8]">Automated order fulfillment systems ensuring fast, accurate delivery while optimizing costs and maintaining high customer satisfaction levels.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-rocket-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Market Expansion Strategies</h3>
                    <p className="text-[#A8A8A8]">Strategic market expansion and customer segmentation analysis that identifies new opportunities and optimizes retail market penetration.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">B2C Service Portfolio</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Comprehensive direct-to-consumer solutions that transform how businesses connect with retail customers.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#007BFF]/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-store-3-line text-[#007BFF] text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">E-commerce Platform</h3>
              <p className="text-[#A8A8A8] mb-6">Complete direct-to-consumer e-commerce development with personalized experiences and intelligent customer engagement systems.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Custom platform development</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Personalized shopping experience</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Customer journey optimization</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-truck-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Order Fulfillment</h3>
              <p className="text-[#A8A8A8] mb-6">Automated order fulfillment with intelligent logistics management, inventory optimization, and customer satisfaction tracking.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Automated processing</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Logistics optimization</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Real-time tracking</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-bar-chart-box-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Market Expansion</h3>
              <p className="text-[#A8A8A8] mb-6">Strategic market expansion with customer analytics, retail market insights, and expansion opportunity identification.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Market analysis</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Customer segmentation</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Expansion strategies</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">B2C Success Metrics</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Proven results from our AI-enhanced B2C implementations
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#007BFF]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-arrow-up-line text-[#33A1FF] text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-white mb-2">75%</div>
              <p className="text-[#A8A8A8]">Increase in Conversion Rates</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-customer-service-2-line text-green-400 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-white mb-2">90%</div>
              <p className="text-[#A8A8A8]">Customer Satisfaction Score</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-time-line text-yellow-400 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-white mb-2">50%</div>
              <p className="text-[#A8A8A8]">Faster Order Processing</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-money-dollar-circle-line text-purple-400 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-white mb-2">40%</div>
              <p className="text-[#A8A8A8]">Revenue Growth Average</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#007BFF]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Transform Your Customer Experience</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Leverage AI-powered B2C solutions to create exceptional customer experiences that drive loyalty and growth.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rfq" className="bg-white text-[#007BFF] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
              Start B2C Transformation
            </Link>
            <Link href="/portfolio" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#007BFF] transition-colors cursor-pointer whitespace-nowrap">
              View B2C Success Stories
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
