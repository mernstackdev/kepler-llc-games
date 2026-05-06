"use client";
import React, { useState, useEffect } from "react";
import {
  Rocket,
  Cpu,
  Zap,
  Users,
  Layers,
  ChevronRight,
  Menu,
  X,
  Globe,
  Database,
  Shield,
  Code2,
} from "lucide-react";

const LandingPage: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About Us", href: "#about" },
    { name: "Technologies", href: "#tech" },
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      {/* Navigation */}
      <nav
        className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? "bg-slate-950/80 backdrop-blur-md border-b border-slate-800 py-3" : "bg-transparent py-5"}`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-2">
              <div className="bg-linear-to-br from-indigo-500 to-purple-600 p-2 rounded-lg">
                <Rocket className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-linear-to-r from-white to-slate-400">
                KEPLER <span className="font-light">LLC</span>
              </span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="mailto:keplertechllc00@gmail.com"
                className="bg-white text-slate-950 px-5 py-2 rounded-full text-sm font-semibold hover:bg-slate-200 transition-all"
              >
                Contact Us
              </a>
            </div>

            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-400 hover:text-white p-2"
              >
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden bg-slate-900 border-b border-slate-800 px-4 pt-2 pb-6 space-y-1">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="block px-3 py-4 text-base font-medium text-slate-300 hover:text-white hover:bg-slate-800 rounded-md"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="mailto:keplertechllc00@gmail.com"
              className="block px-3 py-4 text-base font-medium text-indigo-400 hover:text-white hover:bg-slate-800 rounded-md"
            >
              Contact Us
            </a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/10 blur-[120px] rounded-full"></div>
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-purple-600/10 blur-[120px] rounded-full"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="inline-flex items-center space-x-2 bg-slate-900/50 border border-slate-800 px-3 py-1 rounded-full text-xs font-medium text-indigo-400 mb-8">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            <span>Innovating the Future of Play</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-linear-to-b from-white via-white to-slate-500">
            Next-Generation <br /> Digital Engineering
          </h1>

          <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
            Kepler LLC is a premier technology and game development studio
            specialized in building immersive worlds and high-performance
            software solutions.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="#about"
              className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-xl font-bold transition-all flex items-center justify-center shadow-lg shadow-indigo-500/20"
            >
              Our Vision <ChevronRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section id="about" className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 leading-tight">
                Crafting experiences that <br /> bridge reality and imagination.
              </h2>
              <p className="text-slate-400 text-lg mb-8 leading-relaxed">
                At Kepler LLC, our mission is to push the boundaries of
                what&apos;s possible in interactive entertainment. We combine
                technical excellence with artistic vision to deliver software
                that resonates.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  {
                    icon: <Zap className="text-amber-400 w-5 h-5" />,
                    title: "Agile Delivery",
                    text: "Rapid iteration without compromising quality.",
                  },
                  {
                    icon: <Users className="text-blue-400 w-5 h-5" />,
                    title: "User Centric",
                    text: "Design focused on the human experience.",
                  },
                  {
                    icon: <Layers className="text-purple-400 w-5 h-5" />,
                    title: "Scalable Architecture",
                    text: "Built to grow with your global audience.",
                  },
                  {
                    icon: <Globe className="text-emerald-400 w-5 h-5" />,
                    title: "Global Reach",
                    text: "Deploying solutions across every continent.",
                  },
                ].map((item, i) => (
                  <div
                    key={i}
                    className="flex items-start space-x-3 p-4 bg-slate-950/50 rounded-xl border border-slate-800"
                  >
                    <div className="mt-1">{item.icon}</div>
                    <div>
                      <h4 className="text-white font-bold text-sm">
                        {item.title}
                      </h4>
                      <p className="text-slate-500 text-xs mt-1">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative group">
              <div className="absolute inset-0 bg-indigo-600/20 rounded-3xl blur-3xl group-hover:bg-indigo-600/30 transition-all"></div>
              <div className="relative aspect-video bg-slate-900 rounded-3xl border border-slate-800 overflow-hidden flex items-center justify-center">
                <div className="text-center">
                  <div className="flex justify-center mb-4">
                    <Code2 className="w-16 h-16 text-indigo-500" />
                  </div>
                  <p className="text-slate-500 font-mono text-sm tracking-tighter">
                    KEPLER_CORE_v2.0.42
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section id="tech" className="py-24 border-t border-slate-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Our Technology Stack
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto mb-16 text-lg">
            We leverage industry-leading tools and custom-built frameworks to
            ensure every project is fast, secure, and future-proof.
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: "Game Engines", tech: "Unreal / Unity", icon: <Cpu /> },
              {
                name: "Core Languages",
                tech: "C++ / Rust / TS",
                icon: <Code2 />,
              },
              {
                name: "Cloud Infrastructure",
                tech: "AWS / GCP",
                icon: <Database />,
              },
              {
                name: "Security Layers",
                tech: "Zero Trust Architecture",
                icon: <Shield />,
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-8 bg-slate-900/40 border border-slate-800 rounded-2xl hover:border-indigo-500/50 transition-all group"
              >
                <div className="w-12 h-12 bg-slate-800 rounded-xl flex items-center justify-center mx-auto mb-6 text-indigo-400 group-hover:scale-110 transition-transform">
                  {item.icon}
                </div>
                <h4 className="text-white font-bold mb-2">{item.name}</h4>
                <p className="text-slate-500 text-sm">{item.tech}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Simplified Footer */}
      <footer className="py-12 border-t border-slate-900 bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <Rocket className="w-5 h-5 text-indigo-500" />
            <span className="text-lg font-bold text-white tracking-tight">
              KEPLER LLC
            </span>
          </div>

          <div className="text-xs text-slate-500 text-center md:text-right">
            <p className="mb-1">
              © {new Date().getFullYear()} Kepler Technology Pvt Ltd. All rights
              reserved.
            </p>
            <p className="font-medium text-slate-400 hover:text-indigo-400 transition-colors cursor-pointer">
              keplertechpvt.com
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
