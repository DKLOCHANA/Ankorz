'use client';

import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';

export default function SmartTrade() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <section 
        className="relative py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 123, 255, 0.6), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=Smart%20trading%20systems%20with%20AI%20analytics%2C%20automated%20supply%20chain%20networks%2C%20intelligent%20procurement%20platforms%2C%20blue%20technology%20environment%20with%20data%20visualization&width=1920&height=600&seq=smart1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">Smart Trade Solutions</h1>
          <p className="text-xl max-w-3xl mx-auto">
            Intelligent sourcing, procurement automation, and streamlined supply chains powered by advanced AI technology.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=Smart%20trading%20automation%20dashboard%20with%20process%20optimization%20interfaces%2C%20predictive%20analytics%20for%20supply%20and%20demand%2C%20end-to-end%20supply%20chain%20visualization%2C%20intelligent%20trade%20management%20systems%20in%20blue%20technology%20theme&width=600&height=500&seq=smart2&orientation=portrait"
                alt="Smart Trade Dashboard"
                className="rounded-2xl w-full object-cover object-top"
              />
            </div>

            <div>
              <h2 className="text-4xl font-bold text-[#0A0A0A] mb-6">Smart Trade Automation</h2>
              <p className="text-lg text-[#A8A8A8] mb-8">
                Transform your trading operations with intelligent solutions that provide trade process automation, predictive analytics for supply and demand patterns, and comprehensive end-to-end supply chain optimization.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-robot-2-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Trade Process Automation</h3>
                    <p className="text-[#A8A8A8]">Complete automation of trading processes including order management, documentation, compliance tracking, and workflow optimization for maximum efficiency.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-line-chart-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Predictive Analytics</h3>
                    <p className="text-[#A8A8A8]">Advanced predictive analytics for supply and demand patterns, market forecasting, and intelligent decision-making to optimize trading strategies.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-links-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">Supply Chain Optimization</h3>
                    <p className="text-[#A8A8A8]">End-to-end supply chain optimization with real-time tracking, cost minimization, delivery time reduction, and performance analytics.</p>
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
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Smart Trade Features</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Comprehensive intelligent trading solutions that revolutionize how businesses operate in global markets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#007BFF]/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-robot-2-line text-[#007BFF] text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Process Automation</h3>
              <p className="text-[#A8A8A8] mb-6">Complete trade process automation including order management, documentation, compliance, and workflow optimization systems.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Automated order processing</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Documentation management</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Compliance tracking</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-line-chart-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Predictive Analytics</h3>
              <p className="text-[#A8A8A8] mb-6">Advanced predictive analytics for supply and demand patterns with market forecasting and intelligent decision-making capabilities.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Supply demand forecasting</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Market trend analysis</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Strategic insights</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-links-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Supply Chain Optimization</h3>
              <p className="text-[#A8A8A8] mb-6">End-to-end supply chain optimization with real-time tracking, cost reduction, and performance monitoring systems.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Real-time tracking</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Cost optimization</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Performance analytics</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Smart Trade Workflow</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Our intelligent trading process leverages AI at every step to maximize efficiency and results.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#007BFF]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-[#33A1FF]">01</div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Data Collection</h3>
              <p className="text-[#A8A8A8]">AI gathers and analyzes market data, supplier information, and trading patterns from multiple sources.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-green-400">02</div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Intelligent Analysis</h3>
              <p className="text-[#A8A8A8]">Advanced algorithms process data to identify opportunities, risks, and optimal trading strategies.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-yellow-400">03</div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Automated Execution</h3>
              <p className="text-[#A8A8A8]">Smart systems execute trades, manage procurement, and optimize supply chains automatically.</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <div className="text-2xl font-bold text-purple-400">04</div>
              </div>
              <h3 className="text-xl font-bold text-white mb-4">Continuous Learning</h3>
              <p className="text-[#A8A8A8]">AI learns from results and adapts strategies for improved performance and optimization.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Performance Metrics</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Proven results from our smart trading implementations across various industries.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#007BFF]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-funds-line text-[#007BFF] text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">45%</div>
              <p className="text-[#A8A8A8]">Cost Reduction Average</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-speed-line text-green-500 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">70%</div>
              <p className="text-[#A8A8A8]">Faster Processing Time</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-arrow-up-line text-yellow-500 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">85%</div>
              <p className="text-[#A8A8A8]">Efficiency Improvement</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-shield-check-line text-purple-500 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">99%</div>
              <p className="text-[#A8A8A8]">Accuracy Rate</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#007BFF]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Transform Your Trading Operations</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the future of intelligent trading with our AI-powered solutions that optimize every aspect of your business operations.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rfq" className="bg-white text-[#007BFF] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
              Start Smart Trading
            </Link>
            <Link href="/portfolio" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#007BFF] transition-colors cursor-pointer whitespace-nowrap">
              View Trading Success
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}