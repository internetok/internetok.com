import React, { useState, useEffect } from 'react';
import { Shield, Globe, Users, Lock, Zap, ChevronRight, Menu, X, CheckCircle, ArrowRight, Server, Cpu, Gift } from 'lucide-react';

export default function HomePage() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-800 to-slate-900 text-white">
      {/* Navigation */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-slate-900/95 backdrop-blur-lg shadow-lg' : 'bg-transparent'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">
                Internet OK
              </h1>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
              <a href="#how-it-works" className="text-gray-300 hover:text-white transition-colors">How It Works</a>
              <a href="#providers" className="text-gray-300 hover:text-white transition-colors">For Providers</a>
              <a href="#mission" className="text-gray-300 hover:text-white transition-colors">Our Mission</a>
              <button className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-6 py-2 rounded-full font-medium transition-all transform hover:scale-105 shadow-lg">
                Join Waitlist
              </button>
            </div>

            <button
              className="md:hidden text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-slate-900/95 backdrop-blur-lg">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <a href="#features" className="block px-3 py-2 text-gray-300 hover:text-white">Features</a>
              <a href="#how-it-works" className="block px-3 py-2 text-gray-300 hover:text-white">How It Works</a>
              <a href="#providers" className="block px-3 py-2 text-gray-300 hover:text-white">For Providers</a>
              <a href="#mission" className="block px-3 py-2 text-gray-300 hover:text-white">Our Mission</a>
              <button className="w-full mt-4 bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-2 rounded-full font-medium">
                Join Waitlist
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full filter blur-3xl opacity-20 animate-pulse"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center bg-slate-800/50 backdrop-blur-sm rounded-full px-4 py-2 text-sm">
                <Shield className="w-4 h-4 text-green-400 mr-2" />
                <span className="text-gray-300">Powered by digital rights experts</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                The Most <span className="bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent">Censorship-Resistant</span> VPN Marketplace
              </h1>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                Access the open internet through a decentralized network of ethical VPN providers. One subscription, unlimited possibilities. Supporting internet freedom globally.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-4 rounded-full font-medium transition-all transform hover:scale-105 shadow-xl flex items-center justify-center">
                  Request Early Access
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <button className="px-8 py-4 rounded-full font-medium border border-gray-600 hover:border-gray-400 transition-colors flex items-center justify-center">
                  <Server className="mr-2 w-5 h-5" />
                  Become a Provider
                </button>
              </div>
              
              <div className="flex items-center gap-8 pt-4">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-300">No logs policy</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-300">Open source</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-gray-300">EU privacy laws</span>
                </div>
              </div>
            </div>


            <div className="relative">
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-8 shadow-2xl border border-slate-700 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-purple-600/10 rounded-2xl"></div>
                <div className="relative">
                  {/* Hero Image */}
                  <img
                    src="src/pixel-wave-flow.svg"
                    alt="Internet OK VPN Network"
                    className="w-full h-auto rounded-lg shadow-xl"
                  />

                  {/* Optional overlay text on image */}
                  <div className="absolute bottom-4 left-4 right-4 bg-slate-900/80 backdrop-blur-sm rounded-lg p-4">
                    <h3 className="text-lg font-semibold text-white">Decentralized Network</h3>
                    <p className="text-sm text-gray-300">Multiple providers, one seamless experience</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Built Different, Built Better</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Unlike traditional VPNs, we're a marketplace that connects you with multiple ethical providers, ensuring resilience against censorship and superior privacy protection.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Censorship Resistant</h3>
              <p className="text-gray-300">
                Powered by OONI's decade of expertise in measuring global internet censorship. Our advanced obfuscation protocols work where others fail.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg flex items-center justify-center mb-6">
                <Users className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Provider Marketplace</h3>
              <p className="text-gray-300">
                Choose from multiple vetted providers. Switch seamlessly without new subscriptions. Providers compete on quality, not marketing.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-600 rounded-lg flex items-center justify-center mb-6">
                <Lock className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">True Privacy</h3>
              <p className="text-gray-300">
                We never see your traffic. Billing is separated from usage. Providers undergo security audits. EU privacy laws protection.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center mb-6">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Pay What You Can</h3>
              <p className="text-gray-300">
                Regional pricing ensures everyone has access. Users in wealthier regions help subsidize access for those in censored areas.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center mb-6">
                <Cpu className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Open Source</h3>
              <p className="text-gray-300">
                All our technology is free and open source, benefiting the entire internet freedom community. Transparency you can verify.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-slate-700/50 to-slate-800/50 backdrop-blur-sm rounded-xl p-8 border border-slate-700 hover:border-purple-500 transition-all hover:transform hover:scale-105">
              <div className="w-12 h-12 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center mb-6">
                <Gift className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Social Impact</h3>
              <p className="text-gray-300">
                Profits reinvested into digital rights. Supporting internet freedom isn't just our mission—it's our business model.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">How It Works</h2>
            <p className="text-xl text-gray-300">Simple for users, powerful for freedom</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-2xl font-bold">1</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Get Invited</h3>
              <p className="text-gray-300">
                Join through our invite-only launch. Each invite supports the provider who shared it with you.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-2xl font-bold">2</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Choose Your Provider</h3>
              <p className="text-gray-300">
                Pick from vetted providers or let our system automatically select the best one for your needs.
              </p>
            </div>
            
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-xl">
                <span className="text-2xl font-bold">3</span>
              </div>
              <h3 className="text-xl font-semibold mb-3">Access Everything</h3>
              <p className="text-gray-300">
                Enjoy unrestricted internet access. Switch providers anytime. Your subscription, your choice.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Provider CTA */}
      <section id="providers" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-900/50 to-purple-900/50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Are You a VPN Provider?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Join our marketplace and reach users globally. We handle the apps, billing, and technology. You focus on providing great service and get paid fairly per GB.
          </p>
          <div className="grid md:grid-cols-3 gap-6 mb-8">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
              <h3 className="font-semibold mb-2">Fair Compensation</h3>
              <p className="text-sm text-gray-300">Get paid based on actual usage, not subscriptions</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
              <h3 className="font-semibold mb-2">Technical Support</h3>
              <p className="text-sm text-gray-300">We provide all software and infrastructure</p>
            </div>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
              <h3 className="font-semibold mb-2">Ethical Standards</h3>
              <p className="text-sm text-gray-300">Join a network committed to internet freedom</p>
            </div>
          </div>
          <button className="bg-white text-slate-900 hover:bg-gray-100 px-8 py-4 rounded-full font-medium transition-all transform hover:scale-105 shadow-xl">
            Apply as Provider
          </button>
        </div>
      </section>

      {/* Mission Section */}
      <section id="mission" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl p-12 border border-slate-700">
            <h2 className="text-3xl font-bold mb-6 text-center">Our Mission</h2>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Founded by digital rights experts with over a decade of experience measuring internet censorship globally, Internet OK is more than a VPN service—it's a movement for internet freedom.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              We're building technology that not only serves as a solution to privacy and censorship challenges but also fosters economic opportunities and embodies our values of transparency, security, and inclusivity in the digital space.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              By reinvesting our profits into the digital rights space and operating as a social enterprise, we're creating sustainable change. Every subscription supports not just your privacy, but internet freedom for those who need it most.
            </p>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-t from-slate-900 to-slate-800">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Join the Revolution?</h2>
          <p className="text-xl text-gray-300 mb-8">
            Be part of building a more open, private, and accessible internet for everyone.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="group bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 px-8 py-4 rounded-full font-medium transition-all transform hover:scale-105 shadow-xl flex items-center justify-center">
              Request Early Access
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full font-medium border border-gray-600 hover:border-gray-400 transition-colors">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-600 bg-clip-text text-transparent mb-4">
                Internet OK
              </h3>
              <p className="text-sm text-gray-400">
                Building an ethical, censorship-resistant VPN marketplace for a free and open internet.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Providers</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">About</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Mission</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Transparency Report</a></li>
              </ul>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-slate-800 text-center text-sm text-gray-400">
            <p>© 2025 Internet OK SRL. All rights reserved. Built with ❤️ for internet freedom.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
