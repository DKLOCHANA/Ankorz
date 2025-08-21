'use client';

import Header from '../../../components/Header';
import Footer from '../../../components/Footer';
import Link from 'next/link';

export default function AIMedia() {
  return (
    <div className="min-h-screen">
      <Header />
      
      <section 
        className="relative py-20 bg-cover bg-center"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0, 123, 255, 0.6), rgba(0, 0, 0, 0.4)), url('https://readdy.ai/api/search-image?query=AI-powered%20media%20creation%20studio%20with%20advanced%20video%20production%2C%203D%20visualization%2C%20virtual%20reality%20systems%2C%20automated%20content%20generation%2C%20blue%20technology%20environment&width=1920&height=600&seq=aimedi1&orientation=landscape')`
        }}
      >
        <div className="container mx-auto px-4 text-center text-white">
          <h1 className="text-5xl font-bold mb-6">AI-Enhanced Media</h1>
          <p className="text-xl max-w-3xl mx-auto">
            AI-generated product videos, virtual showcases, and interactive 3D visuals for maximum marketing impact.
          </p>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-[#0A0A0A] mb-6">AI-Enhanced Media Creation</h2>
              <p className="text-lg text-[#A8A8A8] mb-8">
                Transform your marketing with AI-enhanced media solutions that create stunning product visuals, 3D models, and videos using advanced AI tools to improve presentations, catalogues, and online listings for maximum impact.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-image-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">AI Product Visuals</h3>
                    <p className="text-[#A8A8A8]">Creation of stunning product visuals using AI tools with brand consistency, professional quality, and optimized formatting for all marketing channels.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-3d-view-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">3D Models & Visualization</h3>
                    <p className="text-[#A8A8A8]">Interactive 3D models and visualizations that provide immersive product experiences for enhanced customer engagement and better conversion rates.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-12 h-12 bg-[#007BFF]/20 rounded-lg flex items-center justify-center flex-shrink-0">
                    <i className="ri-video-line text-[#007BFF] text-xl"></i>
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-[#0A0A0A] mb-2">AI Video Production</h3>
                    <p className="text-[#A8A8A8]">Automated video creation using AI tools for product showcases, improving presentations, catalogues, and online listings with professional quality content.</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=AI%20media%20production%20workspace%20with%20product%20visual%20generation%20systems%2C%203D%20modeling%20tools%2C%20automated%20video%20creation%20for%20presentations%20and%20catalogs%2C%20AI-enhanced%20content%20creation%20in%20modern%20blue-toned%20environment&width=600&height=500&seq=aimedi2&orientation=portrait"
                alt="AI Media Production"
                className="rounded-2xl w-full object-cover object-top"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">AI Media Services</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              Comprehensive AI-enhanced media solutions that revolutionize how you create and present product content.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-[#007BFF]/20 rounded-full flex items-center justify-center mb-6">
                <i className="ri-image-line text-[#007BFF] text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">Product Visual Creation</h3>
              <p className="text-[#A8A8A8] mb-6">AI-powered creation of product visuals for presentations, catalogues, and online listings with professional quality and brand consistency.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>AI-generated product images</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Catalog optimization</li>
                <li className="flex items-center"><i className="ri-check-line text-[#007BFF] mr-2"></i>Online listing enhancement</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-3d-view-line text-green-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">3D Modeling & Visualization</h3>
              <p className="text-[#A8A8A8] mb-6">Advanced 3D models and interactive visualizations that provide immersive product experiences for enhanced presentations and customer engagement.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Interactive 3D models</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>360-degree product views</li>
                <li className="flex items-center"><i className="ri-check-line text-green-600 mr-2"></i>Virtual product experiences</li>
              </ul>
            </div>

            <div className="bg-white rounded-xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                <i className="ri-video-line text-purple-600 text-2xl"></i>
              </div>
              <h3 className="text-xl font-bold text-[#0A0A0A] mb-4">AI Video Production</h3>
              <p className="text-[#A8A8A8] mb-6">Automated video creation using AI tools for product demonstrations, presentations, and enhanced online listings with professional quality output.</p>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>AI-generated product videos</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Presentation enhancement</li>
                <li className="flex items-center"><i className="ri-check-line text-purple-600 mr-2"></i>Automated content creation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#0A0A0A]">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=AI%20content%20creation%20workflow%20showing%20automated%20video%20production%2C%203D%20modeling%20pipeline%2C%20virtual%20reality%20development%2C%20smart%20media%20analytics%20dashboard%2C%20blue%20technology%20interface&width=600&height=500&seq=aimedi3&orientation=portrait"
                alt="AI Media Workflow"
                className="rounded-2xl w-full object-cover object-top"
              />
            </div>

            <div className="text-white">
              <h2 className="text-4xl font-bold mb-6">AI Media Production Process</h2>
              <p className="text-xl text-[#A8A8A8] mb-8">
                Our streamlined AI-powered production process delivers professional-quality media content in record time.
              </p>

              <div className="space-y-6">
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#007BFF] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">1</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Content Analysis</h3>
                    <p className="text-[#A8A8A8]">AI analyzes your product specifications, brand guidelines, and target audience requirements.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#33A1FF] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">2</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Automated Creation</h3>
                    <p className="text-[#A8A8A8]">Advanced AI generates videos, 3D models, and interactive content with professional quality.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#007BFF] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">3</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Quality Optimization</h3>
                    <p className="text-[#A8A8A8]">Smart algorithms ensure brand consistency, visual appeal, and optimal performance across platforms.</p>
                  </div>
                </div>

                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-[#33A1FF] rounded-full flex items-center justify-center text-white font-bold flex-shrink-0">4</div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Delivery & Analytics</h3>
                    <p className="text-[#A8A8A8]">Instant delivery with performance analytics and engagement tracking for continuous improvement.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[#0A0A0A] mb-4">Media Impact Results</h2>
            <p className="text-xl text-[#A8A8A8] max-w-2xl mx-auto">
              See the dramatic improvements our AI-enhanced media solutions deliver for our clients
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-[#007BFF]/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-eye-line text-[#007BFF] text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">300%</div>
              <p className="text-[#A8A8A8]">Increase in Engagement</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-time-line text-green-500 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">85%</div>
              <p className="text-[#A8A8A8]">Faster Content Creation</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-yellow-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-money-dollar-circle-line text-yellow-500 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">60%</div>
              <p className="text-[#A8A8A8]">Cost Reduction</p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 bg-purple-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <i className="ri-medal-line text-purple-500 text-3xl"></i>
              </div>
              <div className="text-4xl font-bold text-[#0A0A0A] mb-2">95%</div>
              <p className="text-[#A8A8A8]">Quality Consistency</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-[#007BFF]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Revolutionize Your Media?</h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Experience the power of AI-enhanced media creation. Transform your marketing with professional-quality content generated in minutes.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/rfq" className="bg-white text-[#007BFF] px-8 py-4 rounded-lg text-lg font-semibold hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap">
              Start Media Project
            </Link>
            <Link href="/portfolio" className="border-2 border-white text-white px-8 py-4 rounded-lg text-lg font-semibold hover:bg-white hover:text-[#007BFF] transition-colors cursor-pointer whitespace-nowrap">
              View Media Portfolio
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}