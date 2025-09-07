"use client";

import React, { useState, useEffect } from 'react';
import { Shield, Zap, Globe, Lock, ArrowRight, CheckCircle, Users, Building, Gauge, Award, Play, Menu, X, TrendingUp, Clock, Eye } from 'lucide-react';

const GoShieldLanding = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [animatedStats, setAnimatedStats] = useState({ attacks: 0, uptime: 0, response: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedStats({ attacks: 50000000, uptime: 99.99, response: 0.3 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  const NavigationMenu = () => (
    <nav className="flex items-center space-x-8">
      <a href="#features" className="text-gray-300 hover:text-white transition-colors">Features</a>
      <a href="#solutions" className="text-gray-300 hover:text-white transition-colors">Solutions</a>
      <a href="#pricing" className="text-gray-300 hover:text-white transition-colors">Pricing</a>
      <a href="#contact" className="text-gray-300 hover:text-white transition-colors">Contact</a>
      <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-lg text-white font-medium hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105">
        Get Started
      </button>
    </nav>
  );

  const StatCard = ({ value, label, prefix = "", suffix = "" }) => (
    <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-6 text-center">
      <div className="text-3xl font-bold text-white mb-2">
        {prefix}{typeof value === 'number' ? value.toLocaleString() : value}{suffix}
      </div>
      <div className="text-gray-400">{label}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-900 text-white relative overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-full h-full">
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5"></div>
        </div>
      </div>

      {/* Navigation */}
      <header className="relative z-50 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <Shield className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold">GoShield</span>
          </div>
          
          <div className="hidden lg:block">
            <NavigationMenu />
          </div>
          
          <button 
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-gray-800/95 backdrop-blur-sm border-b border-gray-700 px-6 py-4">
            <div className="flex flex-col space-y-4">
              <a href="#features" className="text-gray-300 hover:text-white">Features</a>
              <a href="#solutions" className="text-gray-300 hover:text-white">Solutions</a>
              <a href="#pricing" className="text-gray-300 hover:text-white">Pricing</a>
              <a href="#contact" className="text-gray-300 hover:text-white">Contact</a>
              <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-2 rounded-lg text-white font-medium w-full">
                Get Started
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center space-x-2 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-full px-4 py-2 mb-8">
            <Zap className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-medium">Enterprise-Grade DDoS Protection</span>
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold mb-6 bg-gradient-to-r from-white via-blue-100 to-purple-200 bg-clip-text text-transparent">
            Shield Your Digital
            <br />
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Infrastructure</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
            GoShield delivers military-grade DDoS protection with zero-latency mitigation, 
            AI-powered threat detection, and 99.99% uptime guarantee for enterprises, MSMEs, and government entities.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6 mb-16">
            <button className="group bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl">
              Start Free Trial
              <ArrowRight className="inline-block ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="group flex items-center space-x-3 bg-gray-800/50 backdrop-blur-sm border border-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-700/50 transition-all">
              <Play className="w-5 h-5" />
              <span>Watch Demo</span>
            </button>
          </div>

          {/* Live Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <StatCard value={animatedStats.attacks} label="Attacks Blocked" suffix="+" />
            <StatCard value={animatedStats.uptime} label="Uptime Guarantee" suffix="%" />
            <StatCard value={animatedStats.response} label="Response Time" suffix="ms" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Next-Generation
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Protection</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Advanced AI-powered security infrastructure that adapts and evolves with emerging threats
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Shield className="w-8 h-8" />,
                title: "AI-Powered Detection",
                description: "Machine learning algorithms identify and neutralize threats in real-time with 99.9% accuracy",
                gradient: "from-blue-500 to-cyan-500"
              },
              {
                icon: <Zap className="w-8 h-8" />,
                title: "Zero-Latency Mitigation",
                description: "Instant threat response with global edge network ensuring zero impact on legitimate traffic",
                gradient: "from-purple-500 to-pink-500"
              },
              {
                icon: <Globe className="w-8 h-8" />,
                title: "Global Edge Network",
                description: "200+ PoPs worldwide with 50+ Tbps capacity for ultimate protection and performance",
                gradient: "from-green-500 to-emerald-500"
              },
              {
                icon: <Lock className="w-8 h-8" />,
                title: "Enterprise Security",
                description: "SOC 2 Type II, ISO 27001 certified with end-to-end encryption and compliance",
                gradient: "from-orange-500 to-red-500"
              },
              {
                icon: <Gauge className="w-8 h-8" />,
                title: "Real-time Analytics",
                description: "Comprehensive dashboards with threat intelligence and performance metrics",
                gradient: "from-indigo-500 to-purple-500"
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: "SLA Guarantee",
                description: "99.99% uptime SLA with financial penalties for any downtime incidents",
                gradient: "from-yellow-500 to-orange-500"
              }
            ].map((feature, index) => (
              <div key={index} className="group bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:bg-gray-800/50 transition-all duration-300 transform hover:scale-105">
                <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  {feature.icon}
                </div>
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-300 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="relative z-10 px-6 py-20 bg-gray-800/20">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold mb-6">
              Tailored
              <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Solutions</span>
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Comprehensive protection for every scale of operation
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {[
              {
                icon: <Building className="w-12 h-12" />,
                title: "Enterprise",
                subtitle: "Fortune 500 Companies",
                features: [
                  "Unlimited bandwidth protection",
                  "Dedicated security team",
                  "Custom rule engine",
                  "24/7 white-glove support",
                  "Advanced threat intelligence"
                ],
                highlight: "Most Popular"
              },
              {
                icon: <Users className="w-12 h-12" />,
                title: "MSME",
                subtitle: "Growing Businesses",
                features: [
                  "Scalable protection tiers",
                  "Easy integration APIs",
                  "Business-hour support",
                  "Cost-effective pricing",
                  "Growth-ready infrastructure"
                ]
              },
              {
                icon: <Shield className="w-12 h-12" />,
                title: "Government",
                subtitle: "Public Sector",
                features: [
                  "Compliance-ready solutions",
                  "National security protocols",
                  "Data sovereignty options",
                  "Emergency response team",
                  "Classified environment support"
                ]
              }
            ].map((solution, index) => (
              <div key={index} className="relative bg-gray-800/40 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 hover:bg-gray-800/60 transition-all">
                {solution.highlight && (
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="bg-gradient-to-r from-blue-600 to-purple-600 px-4 py-1 rounded-full text-sm font-medium">
                      {solution.highlight}
                    </span>
                  </div>
                )}
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    {solution.icon}
                  </div>
                  <h3 className="text-2xl font-bold mb-2">{solution.title}</h3>
                  <p className="text-gray-400">{solution.subtitle}</p>
                </div>
                <ul className="space-y-3">
                  {solution.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center space-x-3">
                      <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0" />
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full mt-8 bg-gradient-to-r from-blue-600 to-purple-600 px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all">
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="relative z-10 px-6 py-20">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-12">
            Trusted by
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Industry Leaders</span>
          </h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {[
              { metric: "500+", label: "Enterprise Clients" },
              { metric: "50M+", label: "Attacks Mitigated" },
              { metric: "200+", label: "Countries Protected" },
              { metric: "99.99%", label: "Uptime Achieved" }
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl lg:text-5xl font-bold text-white mb-2">{stat.metric}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </div>

          <div className="bg-gray-800/30 backdrop-blur-sm border border-gray-700 rounded-2xl p-8 lg:p-12">
            <blockquote className="text-2xl lg:text-3xl font-light italic text-gray-100 mb-8">
              "GoShield has been instrumental in protecting our critical infrastructure. Their AI-powered detection stopped attacks we didn't even know were happening."
            </blockquote>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                <span className="text-xl font-bold">JS</span>
              </div>
              <div className="text-left">
                <div className="font-semibold">John Smith</div>
                <div className="text-gray-400">CTO, TechCorp Industries</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 py-20 bg-gradient-to-r from-blue-600/10 to-purple-600/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6">
            Ready to Secure Your
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"> Digital Assets?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-12 max-w-2xl mx-auto">
            Join thousands of organizations worldwide who trust GoShield to protect their critical infrastructure.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <button className="bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 rounded-xl text-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all transform hover:scale-105 shadow-xl">
              Start 30-Day Free Trial
            </button>
            <button className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 px-8 py-4 rounded-xl text-lg font-semibold hover:bg-gray-700/50 transition-all">
              Schedule Demo
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center space-x-8 text-sm text-gray-400">
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span>No setup fees</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center space-x-2">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span>24/7 support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col lg:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-6 lg:mb-0">
              <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold">GoShield</span>
            </div>
            
            <div className="text-gray-400 text-center lg:text-right">
              <p>&copy; 2025 GoShield. All rights reserved. | Enterprise DDoS Protection</p>
              <p className="mt-2">SOC 2 Type II Certified | ISO 27001 Compliant</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default GoShieldLanding;