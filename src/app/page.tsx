// app/page.tsx (or your landing page route)
"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, Zap, Globe, BarChart, Server, Users, ArrowRight } from 'lucide-react';

// Main Landing Page Component
const GoShieldLandingPage = () => {
    const featureVariants = {
        hidden: { opacity: 0, y: 30 },
        visible: {
            opacity: 1,
            y: 0,
            transition: {
                duration: 0.6,
                ease: "easeOut"
            }
        }
    };

    return (
        <div className="bg-brand-dark text-gray-200 font-sans">
            {/* Background Aurora */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden -z-10">
                <div
                    className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(125%_125%_at_50%_10%,#0B0F19_40%,#00A9FF_100%)] opacity-20">
                </div>
            </div>

            <Navbar />

            <main className="overflow-x-hidden">
                <HeroSection />
                <TrustedBy />
                <FeaturesSection variants={featureVariants} />
                <HowItWorksSection variants={featureVariants} />
                <TargetAudienceSection variants={featureVariants} />
                <TestimonialSection variants={featureVariants} />
                <FinalCTA />
            </main>

            <Footer />
        </div>
    );
};


// Navigation Bar Component
const Navbar = () => (
    <header className="sticky top-0 z-50 w-full backdrop-blur-lg bg-brand-dark/50 border-b border-brand-gray/30">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
            <h1 className="text-2xl font-bold text-white tracking-wider">
                Go<span className="text-brand-blue">Shield</span>
            </h1>
            <nav className="hidden md:flex items-center space-x-8">
                <a href="#" className="hover:text-brand-blue transition-colors">Features</a>
                <a href="#" className="hover:text-brand-blue transition-colors">Solutions</a>
                <a href="#" className="hover:text-brand-blue transition-colors">Pricing</a>
                <a href="#" className="hover:text-brand-blue transition-colors">Contact</a>
            </nav>
            <motion.button 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-blue text-white font-semibold px-5 py-2 rounded-md hover:bg-blue-500 transition-all duration-300 shadow-lg shadow-brand-blue/20">
                Get a Demo
            </motion.button>
        </div>
    </header>
);

// Hero Section Component
const HeroSection = () => (
    <section className="relative min-h-screen flex items-center justify-center text-center px-6 pt-20 pb-40">
         <div className="z-10 flex flex-col items-center">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="bg-brand-gray/50 border border-brand-blue/30 rounded-full px-4 py-1 mb-6 text-sm"
            >
                Plug n' Play DDoS Protection for the Modern Web
            </motion.div>
            <motion.h2 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-4"
            >
                Unbreachable. Uninterrupted.
                <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">
                    Always Online.
                </span>
            </motion.h2>
            <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="max-w-3xl mx-auto text-lg text-gray-400 mb-10"
            >
                GoShield provides enterprise-grade DDoS mitigation with the simplicity of a single click. Protect your digital assets in minutes, not months.
            </motion.p>
            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4">
                <motion.button 
                    whileHover={{ scale: 1.05, boxShadow: '0px 0px 20px rgba(0, 169, 255, 0.5)' }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-brand-blue text-white font-bold px-8 py-4 rounded-lg text-lg transition-all duration-300">
                    Activate Protection Now
                </motion.button>
                <motion.button 
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="bg-brand-gray text-white font-bold px-8 py-4 rounded-lg text-lg border border-brand-gray hover:border-gray-500 transition-all duration-300">
                    Talk to an Expert
                </motion.button>
            </motion.div>
        </div>
        <div className="absolute bottom-0 left-0 w-full h-1/3 bg-gradient-to-t from-brand-dark to-transparent"></div>
    </section>
);


// Trusted By Component
const TrustedBy = () => (
    <section className="py-12 bg-brand-dark/50">
        <div className="container mx-auto px-6 text-center">
            <h3 className="text-gray-500 text-sm font-semibold uppercase tracking-widest">
                Powering Security For The World's Most Critical Infrastructure
            </h3>
            <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 mt-8 opacity-60">
                <span className="font-bold text-xl">GovSecure</span>
                <span className="font-bold text-xl">Nexus Corp</span>
                <span className="font-bold text-xl">QuantumLeap</span>
                <span className="font-bold text-xl">AetherBank</span>
                <span className="font-bold text-xl">InnovateIO</span>
            </div>
        </div>
    </section>
);

// Features Section Component
const features = [
    { icon: <ShieldCheck size={32} className="text-brand-blue" />, title: "Real-Time Threat Intelligence", description: "Our AI-powered engine analyzes global traffic patterns to proactively block emerging threats before they reach you." },
    { icon: <Zap size={32} className="text-brand-blue" />, title: "Instant Automated Mitigation", description: "GoShield detects and mitigates attacks in under 3 seconds, ensuring zero service disruption for your users." },
    { icon: <Globe size={32} className="text-brand-blue" />, title: "Global Edge Network", description: "With 280+ PoPs worldwide, we absorb even the largest volumetric attacks, keeping your latency low and performance high." },
    { icon: <BarChart size={32} className="text-brand-blue" />, title: "Actionable Analytics", description: "Our intuitive dashboard provides deep insights into attack vectors, traffic patterns, and mitigation effectiveness." },
    { icon: <Server size={32} className="text-brand-blue" />, title: "Layer 3, 4 & 7 Protection", description: "Comprehensive security covering network, transport, and application layers against all forms of DDoS attacks." },
    { icon: <Users size={32} className="text-brand-blue" />, title: "24/7 Expert SOC", description: "Our Security Operations Center is always on standby to provide expert support and custom rule implementation." },
];

const FeaturesSection = ({ variants }: { variants: any }) => (
    <section id="features" className="py-24">
        <div className="container mx-auto px-6">
            <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={variants}
                className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">The GoShield Advantage</h2>
                <p className="max-w-2xl mx-auto text-gray-400">
                    A suite of powerful, integrated features designed for ultimate resilience and peace of mind.
                </p>
            </motion.div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {features.map((feature, index) => (
                    <motion.div
                        key={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={variants}
                        transition={{ delay: index * 0.1 }}
                        className="bg-brand-gray/50 backdrop-blur-md p-8 rounded-xl border border-brand-gray hover:border-brand-blue/50 hover:scale-105 transition-all duration-300"
                    >
                        <div className="mb-4">{feature.icon}</div>
                        <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                        <p className="text-gray-400">{feature.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

// How It Works Section
const HowItWorksSection = ({ variants }: { variants: any }) => (
    <section className="py-24 bg-brand-dark">
        <div className="container mx-auto px-6 text-center">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={variants}
                className="mb-16"
            >
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Effortless Protection in 3 Steps</h2>
                <p className="max-w-2xl mx-auto text-gray-400">
                    Onboard your entire digital infrastructure in under 5 minutes.
                </p>
            </motion.div>
            <div className="relative grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
                {/* Dashed line for desktop */}
                <div className="hidden md:block absolute top-1/2 left-0 w-full h-px -translate-y-1/2">
                    <svg width="100%" height="100%"><line x1="0" y1="0" x2="100%" y2="0" strokeWidth="2" strokeDasharray="8 8" className="stroke-brand-gray"></line></svg>
                </div>

                {[
                    { number: '01', title: 'Connect Your Asset', description: 'Simply update your DNS records to route traffic through our global network. No hardware needed.' },
                    { number: '02', title: 'Intelligent Analysis', description: 'Our system instantly begins analyzing traffic, distinguishing legitimate users from malicious bots and attack patterns.' },
                    { number: '03', title: 'Automatic Mitigation', description: 'Attacks are detected and blocked at the edge in real-time. Only clean traffic reaches your servers.' }
                ].map((step, index) => (
                     <motion.div
                        key={index}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={variants}
                        transition={{ delay: index * 0.2 }}
                        className="relative z-10 bg-brand-dark p-8 rounded-lg"
                    >
                        <div className="text-5xl font-bold text-brand-blue mb-4">{step.number}</div>
                        <h3 className="text-xl font-bold mb-2">{step.title}</h3>
                        <p className="text-gray-400">{step.description}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);


// Target Audience Section
const TargetAudienceSection = ({ variants }: { variants: any }) => (
    <section className="py-24">
        <div className="container mx-auto px-6">
             <motion.div 
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={variants}
                className="text-center mb-16">
                <h2 className="text-4xl md:text-5xl font-bold mb-4">Built for Every Scale</h2>
                <p className="max-w-2xl mx-auto text-gray-400">
                    Whether you're a global enterprise, a growing business, or a public institution, GoShield has you covered.
                </p>
            </motion.div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {[{
                    title: 'Enterprise',
                    desc: 'Scalable solutions for complex architectures, ensuring compliance and business continuity with unparalleled performance.',
                    icon: <Server className="mx-auto mb-4 text-brand-blue" size={40} />
                }, {
                    title: 'MSMEs',
                    desc: 'Affordable, easy-to-use protection that lets you focus on growth without worrying about online threats.',
                    icon: <Zap className="mx-auto mb-4 text-brand-blue" size={40} />
                }, {
                    title: 'Government',
                    desc: 'Robust and reliable security for critical public services, safeguarding sensitive data and ensuring citizen trust.',
                    icon: <ShieldCheck className="mx-auto mb-4 text-brand-blue" size={40} />
                }].map((audience, i) => (
                    <motion.div
                        key={i}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true, amount: 0.3 }}
                        variants={variants}
                        transition={{ delay: i * 0.2 }}
                        className="text-center p-8 border border-brand-gray rounded-xl bg-brand-gray/30 hover:bg-brand-gray/60 transition-colors"
                    >
                        {audience.icon}
                        <h3 className="text-2xl font-bold mb-2">{audience.title}</h3>
                        <p className="text-gray-400">{audience.desc}</p>
                    </motion.div>
                ))}
            </div>
        </div>
    </section>
);

// Testimonial Section
const TestimonialSection = ({ variants }: { variants: any }) => (
    <section className="py-24 bg-brand-dark">
        <div className="container mx-auto px-6">
            <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.3 }}
                variants={variants}
                className="max-w-4xl mx-auto text-center"
            >
                <img src="https://i.pravatar.cc/100?u=a042581f4e29026704d" alt="CISO" className="w-24 h-24 rounded-full mx-auto mb-6 border-4 border-brand-blue/50"/>
                <p className="text-2xl md:text-3xl leading-snug text-white mb-6">
                    "GoShield's integration was seamless, and the results were immediate. During a recent massive attack, we experienced <span className="text-brand-blue font-semibold">zero downtime</span>. Their platform is now a cornerstone of our security posture."
                </p>
                <h4 className="text-xl font-bold">Jane Doe</h4>
                <p className="text-gray-400">Chief Information Security Officer, Nexus Corp</p>
            </motion.div>
        </div>
    </section>
);

// Final CTA Section
const FinalCTA = () => (
    <section className="relative py-32">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_500px_at_50%_200px,#00A9FF,transparent)] opacity-10 -z-10"></div>
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-4xl md:text-5xl font-extrabold mb-4">Ready to Fortify Your Defenses?</h2>
            <p className="max-w-2xl mx-auto text-lg text-gray-400 mb-10">
                Join hundreds of leading organizations that trust GoShield for uninterrupted service. Get started in minutes.
            </p>
            <motion.button 
                whileHover={{ scale: 1.05, boxShadow: '0px 0px 30px rgba(0, 169, 255, 0.6)' }}
                whileTap={{ scale: 0.95 }}
                className="bg-brand-blue text-white font-bold px-12 py-5 rounded-lg text-xl transition-all duration-300 inline-flex items-center gap-2">
                Secure Your Assets Today <ArrowRight />
            </motion.button>
        </div>
    </section>
);

// Footer Component
const Footer = () => (
    <footer className="bg-brand-dark border-t border-brand-gray/30">
        <div className="container mx-auto px-6 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div>
                    <h3 className="text-xl font-bold mb-4">Go<span className="text-brand-blue">Shield</span></h3>
                    <p className="text-gray-400">Ultimate DDoS Protection.</p>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Product</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#" className="hover:text-brand-blue">Features</a></li>
                        <li><a href="#" className="hover:text-brand-blue">Pricing</a></li>
                        <li><a href="#" className="hover:text-brand-blue">Integrations</a></li>
                        <li><a href="#" className="hover:text-brand-blue">API Docs</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Company</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#" className="hover:text-brand-blue">About Us</a></li>
                        <li><a href="#" className="hover:text-brand-blue">Careers</a></li>
                        <li><a href="#" className="hover:text-brand-blue">Contact</a></li>
                        <li><a href="#" className="hover:text-brand-blue">Blog</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="font-bold mb-4">Legal</h4>
                    <ul className="space-y-2 text-gray-400">
                        <li><a href="#" className="hover:text-brand-blue">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-brand-blue">Terms of Service</a></li>
                    </ul>
                </div>
            </div>
            <div className="mt-12 pt-8 border-t border-brand-gray/30 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} GoShield Technologies Inc. All rights reserved.</p>
            </div>
        </div>
    </footer>
);

export default GoShieldLandingPage;