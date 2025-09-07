"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  Zap,
  Globe,
  Server,
  Users,
  Lock,
  BarChart2,
  Check,
  ArrowRight,
} from "lucide-react";
import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  CartesianGrid,
  XAxis,
  YAxis,
} from "recharts";

/*
  Landing page component for GoShield: a premium, plug-n-play DDoS protection product.

  Notes:
  - Requires: tailwindcss, framer-motion, lucide-react, recharts
  - Place this file as `landing page.tsx` in your app (or convert to `page.tsx` as needed)
  - This is a client component ("use client") because of animations and charts
*/

const demoData = [
  { t: "00:00", traffic: 20, mitigated: 18 },
  { t: "01:00", traffic: 40, mitigated: 38 },
  { t: "02:00", traffic: 180, mitigated: 176 },
  { t: "03:00", traffic: 220, mitigated: 220 },
  { t: "04:00", traffic: 60, mitigated: 59 },
  { t: "05:00", traffic: 30, mitigated: 29 },
  { t: "06:00", traffic: 45, mitigated: 44 },
];

export default function GoShieldLandingPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-slate-950 to-black text-slate-100 antialiased">
      <header className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-gradient-to-r from-indigo-600 to-violet-500 p-2 rounded-2xl shadow-2xl">
            <div className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center backdrop-blur-sm">
              <ShieldCheck className="w-6 h-6 text-white" />
            </div>
            <div className="leading-tight">
              <div className="font-extrabold tracking-tight text-xl">GoShield</div>
              <div className="text-xs text-white/60 -mt-0.5">Plug n' Play DDoS Protection</div>
            </div>
          </div>
        </div>

        <nav className="hidden md:flex items-center gap-6 text-sm text-slate-300">
          <a className="hover:text-white transition">Product</a>
          <a className="hover:text-white transition">How it works</a>
          <a className="hover:text-white transition">Pricing</a>
          <a className="hover:text-white transition">Enterprise</a>
          <a className="hover:text-white transition">Docs</a>
          <button className="ml-4 rounded-lg px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-medium shadow-lg">
            Get Started
          </button>
        </nav>

        <div className="md:hidden">
          <button className="rounded-lg p-2 bg-white/5">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="text-white stroke-current">
              <path d="M4 6h16M4 12h16M4 18h16" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"></path>
            </svg>
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-24">
        <section className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="inline-flex items-center gap-2 text-sm rounded-full bg-white/5 px-3 py-4 text-indigo-300 w-max">
              <Zap className="w-4 h-4" />
              Instant deployment · Zero infra changes
            </p>

            <h1 className="mt-8 text-4xl md:text-5xl font-extrabold leading-tight">
              Enterprise-grade DDoS protection
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-300"> — built for every scale</span>
            </h1>

            <p className="mt-4 text-lg text-slate-300 max-w-xl">
              GoShield is a plug-and-play DDoS mitigation layer that keeps your services up and running during any volumetric attack. Deployed in minutes, monitored 24/7, and trusted by enterprises, MSMEs, and government portals.
            </p>

            <div className="mt-12 flex flex-wrap gap-4">
              <a href="#contact" className="inline-flex items-center gap-3 rounded-2xl bg-indigo-600 px-5 py-3 font-semibold hover:scale-[1.02] transition-shadow shadow-xl">
                <ShieldCheck className="w-5 h-5" />
                Start Protection
                <ArrowRight className="w-4 h-4 ml-1" />
              </a>

              <a href="#demo" className="inline-flex items-center gap-3 rounded-2xl border border-white/10 px-5 py-3 text-slate-200 hover:bg-white/2">
                Request Demo
              </a>
            </div>

            <div className="mt-16 mb-8 grid grid-cols-3 gap-4 sm:grid-cols-3">
              <div className="flex flex-col">
                <div className="text-2xl font-bold">99.999%</div>
                <div className="text-sm text-slate-400">Uptime during attacks</div>
              </div>

              <div className="flex flex-col">
                <div className="text-2xl font-bold"><span>400+</span>Gbps</div>
                <div className="text-sm text-slate-400">Mitigation capacity</div>
              </div>

              <div className="flex flex-col">
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-sm text-slate-400">Active SOC & Support</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Hero Card - premium glass look */}
            <div className="relative rounded-2xl overflow-hidden p-6 bg-gradient-to-br from-white/3 to-white/6 border border-white/6 shadow-2xl backdrop-blur-md">
              <div className="flex items-start justify-between gap-6">
                <div>
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-r from-indigo-500 to-violet-500 flex items-center justify-center shadow-md">
                      <Server className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-sm text-slate-200">Protected Asset</div>
                      <div className="font-semibold">api.corporate.example</div>
                    </div>
                  </div>

                  <div className="mt-6 w-full h-44">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={demoData} margin={{ top: 5, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                          <linearGradient id="colorTraffic" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.6} />
                            <stop offset="95%" stopColor="#7c3aed" stopOpacity={0.05} />
                          </linearGradient>
                          <linearGradient id="colorMitigated" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.6} />
                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0.05} />
                          </linearGradient>
                        </defs>
                        <XAxis dataKey="t" tick={{ fill: "#94a3b8" }} />
                        <YAxis tick={{ fill: "#94a3b8" }} />
                        <CartesianGrid strokeDasharray="3 3" stroke="#0f1724" />
                        <Tooltip contentStyle={{ background: "#0b1220", border: "none" }} />
                        <Area type="monotone" dataKey="traffic" stroke="#7c3aed" fillOpacity={1} fill="url(#colorTraffic)" />
                        <Area type="monotone" dataKey="mitigated" stroke="#06b6d4" fillOpacity={1} fill="url(#colorMitigated)" />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>

                  <div className="mt-4 flex items-center gap-4 text-sm text-slate-300">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-indigo-500" />
                      Live Attack Mitigated
                    </div>

                    <div className="inline-flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-teal-400" />
                      Traffic Observed
                    </div>
                  </div>
                </div>

                <div className="w-36 flex flex-col items-end gap-3">
                  <div className="text-xs text-slate-400">Protection</div>
                  <div className="text-3xl font-bold">Active</div>
                  <div className="px-3 py-1 rounded-full bg-white/4 text-xs">Latency +2ms</div>
                </div>
              </div>

              {/* subtle badge */}
              <div className="absolute -top-6 -right-6 rotate-12 bg-indigo-600/20 text-indigo-300 text-xs px-3 py-1 rounded-lg shadow">SOC • 24/7</div>
            </div>

            {/* Decorative glass orb */}
            <div className="absolute -right-10 -bottom-10 w-60 h-60 rounded-full bg-gradient-to-tr from-indigo-700/30 to-teal-600/10 blur-3xl pointer-events-none" />
          </motion.div>
        </section>

        {/* Trusted by */}
        <section className="mt-24 py-8 border-t border-white/6">
          <div className="max-w-5xl mx-auto text-center">
            <div className="text-slate-400">Trusted by mission-critical platforms</div>
            <div className="mt-6 flex items-center justify-center gap-8 flex-wrap">
              {['GovPortal', 'FinBank', 'RetailCo', 'CloudX', 'EduNet'].map((name) => (
                <div key={name} className="p-3 rounded-lg bg-white/3 px-6 py-4 flex items-center gap-3 shadow-md">
                  <div className="w-10 h-10 rounded-md bg-white/5 flex items-center justify-center">{name[0]}</div>
                  <div className="text-sm">{name}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="my-24 grid grid-cols-1 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<Globe className="w-6 h-6" />}
            title="Global Anycast Network"
            desc="Edge locations worldwide for nearest-path scrubbing and sub-10ms failover."
          />

          <FeatureCard
            icon={<Lock className="w-6 h-6" />}
            title="Zero Trust Mitigation"
            desc="Adaptive policies powered by ML to distinguish legitimate users from bad actors."
          />

          <FeatureCard
            icon={<BarChart2 className="w-6 h-6" />}
            title="Real-time Analytics & Alerts"
            desc="Live dashboards, forensic logs, and 24/7 SOC alerts for any anomaly."
          />
        </section>

        {/* How it works */}
        <section className="mt-24 bg-gradient-to-b from-white/2 to-white/3 p-8 rounded-2xl border border-white/6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div>
              <h2 className="text-2xl font-bold">How GoShield Protects You</h2>
              <p className="mt-6 text-slate-300">Deploy in minutes with a single DNS change, or integrate via our connector. We watch, detect, and mitigate. You keep serving customers without disruption.</p>

              <div className="mt-6 space-y-4">
                <Step num={1} title="Detect" desc="Telemetry-driven detection identifies volumetric & application attacks in seconds." />
                <Step num={2} title="Scrub" desc="Traffic reroutes to our scrubbing centers; bad traffic is filtered out with zero human latency." />
                <Step num={3} title="Restore" desc="Clean traffic forwarded to origin; detailed post-incident reports and logs provided to your team." />
              </div>

              <div className="mt-16 flex gap-4">
                <a className="rounded-xl bg-indigo-600 px-5 py-3 font-semibold">Enterprise Trial</a>
                <a className="rounded-xl border border-white/10 px-5 py-3">Contact Sales</a>
              </div>
            </div>

            <div>
              <div className="rounded-xl bg-gradient-to-br from-white/4 to-white/6 p-6 shadow-2xl">
                <div className="text-sm text-slate-300">Attack Log</div>
                <div className="mt-4 grid grid-cols-1 gap-3">
                  {[
                    { title: "Volumetric UDP Flood", mitigated: "220 Gbps", time: "03:12 UTC" },
                    { title: "SYN Amplification", mitigated: "43 Gbps", time: "02:41 UTC" },
                    { title: "HTTP Flood", mitigated: "6.5 Gbps", time: "01:18 UTC" },
                  ].map((a) => (
                    <div key={a.time} className="flex items-center justify-between bg-white/3 p-3 rounded-lg">
                      <div>
                        <div className="font-medium">{a.title}</div>
                        <div className="text-xs text-slate-400">{a.time}</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold">{a.mitigated}</div>
                        <div className="text-xs text-slate-400">Mitigated</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Pricing */}
        <section className="mt-36">
          <h3 className="text-2xl font-bold">Suits every organisation</h3>
          <p className="text-slate-300 mt-6">From MSMEs to Government — enterprise-grade protection with clear SLAs and dedicated support.</p>

          <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-6">
            <PricingCard tier="MSME" price="Custom" features={["Plug & play", "30Gbps protection", "Email support"]} highlight={false} />
            <PricingCard tier="Enterprise" price="Contact" features={["SLA 99.99%", "Multi-layer scrubbing", "Dedicated SOC"]} highlight={true} />
            <PricingCard tier="Government" price="Procurement" features={["FIPS-grade compliance", "On-prem connector", "Audit logs & SIEM"]} highlight={false} />
          </div>
        </section>

        {/* CTA / Contact */}
        <section id="contact" className="mt-32 rounded-2xl p-8 bg-gradient-to-r from-indigo-900/20 to-teal-900/8 border border-white/6">
          <div className="md:flex items-center justify-between gap-6">
            <div>
              <h3 className="text-2xl font-bold">Ready to secure your infrastructure?</h3>
              <p className="mt-2 text-slate-300">Book a demo, run a free trial, or connect with our enterprise team for procurement and compliance needs.</p>
            </div>

            <form className="mt-6 md:mt-0 flex gap-3">
              <input className="rounded-lg px-4 py-3 bg-white/3 placeholder:text-slate-400 outline-none w-72" placeholder="your work email" />
              <button className="rounded-lg px-5 py-3 bg-indigo-600 font-semibold">Request Demo</button>
            </form>
          </div>
        </section>

        <footer className="mt-32 border-t border-white/6 pt-8 pb-20 text-slate-400">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-md bg-gradient-to-r from-indigo-600 to-violet-500 flex items-center justify-center">
                <ShieldCheck className="w-5 h-5 text-white" />
              </div>
              <div>
                <div className="text-white font-semibold">GoShield</div>
                <div className="text-xs">© {new Date().getFullYear()} GoShield Inc. All rights reserved.</div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <a className="text-sm hover:text-white">Privacy</a>
              <a className="text-sm hover:text-white">Terms</a>
              <a className="text-sm hover:text-white">Docs</a>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}

function FeatureCard({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <motion.div
      whileHover={{ translateY: -6 }}
      className="rounded-2xl p-6 bg-white/3 border border-white/6 shadow-lg"
    >
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-lg bg-white/5 flex items-center justify-center">{icon}</div>
        <div>
          <div className="font-semibold">{title}</div>
          <div className="text-sm text-slate-300">{desc}</div>
        </div>
      </div>
    </motion.div>
  );
}

function Step({ num, title, desc }: { num: number; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="w-10 h-10 rounded-full bg-indigo-600 flex items-center justify-center font-semibold">{num}</div>
      <div>
        <div className="font-medium">{title}</div>
        <div className="text-sm text-slate-300">{desc}</div>
      </div>
    </div>
  );
}

function PricingCard({ tier, price, features, highlight }: { tier: string; price: string; features: string[]; highlight?: boolean }) {
  return (
    <motion.div whileHover={{ scale: 1.02 }} className={`rounded-2xl p-6 border ${highlight ? "bg-indigo-700/10 border-indigo-500" : "bg-white/3 border-white/6"}`}>
      <div className="flex items-center justify-between">
        <div>
          <div className="text-sm text-slate-300">{tier}</div>
          <div className="text-2xl font-bold mt-2">{price}</div>
        </div>
        {/* <div className="text-sm text-slate-400">/mo</div> */}
      </div>

      <ul className="mt-6 space-y-3">
        {features.map((f) => (
          <li key={f} className="flex items-center gap-3 text-sm">
            <div className="w-6 h-6 rounded-full bg-white/5 flex items-center justify-center">
              <Check className="w-4 h-4" />
            </div>
            {f}
          </li>
        ))}
      </ul>

      <div className="mt-6">
        <button className={`w-full rounded-xl py-3 font-semibold ${highlight ? "bg-indigo-600" : "bg-white/4"}`}>Choose {tier}</button>
      </div>
    </motion.div>
  );
}