import React, { useState, useEffect } from 'react';
import { Shield, Zap, Users } from 'lucide-react';

const WelcomePage = ({ onNavigate }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-white/95 backdrop-blur-sm shadow-sm z-50 transition-all">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="2.jpeg" alt="PAYG Logo" className="h-12 w-12 object-contain" />
            <span className="text-2xl font-bold text-emerald-700">PAYG</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">Features</a>
            <a href="#about" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">About</a>
            <a href="#contact" className="text-gray-700 hover:text-emerald-600 transition-colors font-medium">Contact</a>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('login')}
              className="px-6 py-2 text-emerald-700 font-semibold hover:text-emerald-800 transition-colors"
            >
              Sign In
            </button>
            <button
              onClick={() => onNavigate('signup')}
              className="px-6 py-2 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-block px-4 py-2 bg-emerald-50 rounded-full text-emerald-700 font-semibold text-sm">
                🌟 Simplifying Health Insurance Access
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
                Your Health,
                <span className="text-emerald-600"> Your Coverage</span>,
                <br />Simplified
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                PayG enables individuals to access insurance through safe, reliable, and affordable mobile-based payment solutions, ensuring coverage is consistent and always available.
              </p>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => onNavigate('signup')}
                  className="px-8 py-4 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl hover:scale-105"
                >
                  Start Your Journey
                </button>
                <button className="px-8 py-4 border-2 border-emerald-600 text-emerald-700 rounded-full font-semibold hover:bg-emerald-50 transition-all">
                  Learn More
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square bg-gradient-to-br from-emerald-100 to-emerald-50 rounded-3xl shadow-2xl p-8 relative overflow-hidden">
                <img src="1.jpg" alt="PAYG" className="w-full h-full object-contain relative z-10" />
                <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-200 rounded-full blur-3xl opacity-30"></div>
                <div className="absolute bottom-0 left-0 w-64 h-64 bg-amber-200 rounded-full blur-3xl opacity-30"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose PAYG?</h2>
            <p className="text-xl text-gray-600">Everything you need for seamless insurance management</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { icon: Shield, title: 'Secure Payments', desc: 'Bank-level encryption protects every transaction you make', color: 'emerald' },
              { icon: Zap, title: 'Instant Processing', desc: 'Get immediate confirmation for all your insurance payments', color: 'amber' },
              { icon: Users, title: 'Multiple Providers', desc: 'Access leading health insurance companies in one place', color: 'emerald' }
            ].map((feature, i) => (
              <div
                key={i}
                className="group bg-white p-8 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
              >
                <div className={`w-16 h-16 bg-${feature.color}-100 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className={`w-8 h-8 text-${feature.color}-600`} />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-emerald-600">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8 text-center text-white">
            {[
              { number: '10K+', label: 'Active Users' },
              { number: '50+', label: 'Insurance Partners' },
              { number: '99.9%', label: 'Uptime' }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <div className="text-5xl font-bold">{stat.number}</div>
                <div className="text-emerald-100 text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 mb-8">Join thousands of users who trust PAYG for their insurance needs</p>
          <button
            onClick={() => onNavigate('signup')}
            className="px-10 py-4 bg-emerald-600 text-white rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-lg hover:shadow-xl text-lg"
          >
            Create Free Account
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-3 mb-6">
            <img src="2.jpeg" alt="PAYG Logo" className="h-10 w-10 object-contain" />
            <span className="text-2xl font-bold text-white">PAYG</span>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <div className="space-y-2">
                <div className="hover:text-white cursor-pointer">Features</div>
                <div className="hover:text-white cursor-pointer">Pricing</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <div className="space-y-2">
                <div className="hover:text-white cursor-pointer">About</div>
                <div className="hover:text-white cursor-pointer">Contact</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Legal</h4>
              <div className="space-y-2">
                <div className="hover:text-white cursor-pointer">Privacy</div>
                <div className="hover:text-white cursor-pointer">Terms</div>
              </div>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Connect</h4>
              <div className="space-y-2">
                <div className="hover:text-white cursor-pointer">Twitter</div>
                <div className="hover:text-white cursor-pointer">LinkedIn</div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            © 2026 PAYG. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default WelcomePage;
