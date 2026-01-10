import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const Menu = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [isOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Products', href: '/products' },
    { name: 'Partners', href: '/for-partners' },
    { name: 'About', href: '/about-us' },
    { name: 'Contact', href: '/contact-us' },
  ];

  return (
    <>
      {/* Navbar Container */}
      <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-[#09090b]/80 backdrop-blur-xl py-4 border-b border-white/5 shadow-lg' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">

          {/* Logo */}
          <Link href="/">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg border border-white/20 transition-transform group-hover:scale-105">C</div>
              <span className="text-2xl font-bold text-white tracking-tight font-display">CivicHub</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link key={link.name} href={link.href}>
                <span className={`text-sm font-medium transition-colors hover:text-accent ${router.pathname === link.href ? 'text-white' : 'text-gray-400'}`}>
                  {link.name}
                </span>
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden lg:flex items-center gap-6">
            <Link href="/login">
              <span className="text-sm font-medium text-gray-400 hover:text-white transition-colors cursor-pointer">Log in</span>
            </Link>
            <Link href="/signup">
              <button className="px-6 py-2.5 rounded-xl bg-white text-black text-sm font-bold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] transform hover:-translate-y-0.5">
                Get Started
              </button>
            </Link>
          </div>

          {/* Mobile Toggle Button */}
          <button
            onClick={() => setIsOpen(true)}
            className="lg:hidden text-white p-2 focus:outline-none"
            aria-label="Open Menu"
          >
            <div className="space-y-1.5 w-6">
              <span className="block w-full h-0.5 bg-white rounded-full"></span>
              <span className="block w-2/3 h-0.5 bg-white rounded-full ml-auto"></span>
              <span className="block w-full h-0.5 bg-white rounded-full"></span>
            </div>
          </button>
        </div>
      </nav>

      {/* Mobile Full-Screen Overlay */}
      <div className={`fixed inset-0 z-[100] bg-[#050505]/95 backdrop-blur-3xl flex flex-col transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${isOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>

        {/* Animated Background Orbs */}
        <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/20 rounded-full blur-[100px]"></div>

        {/* Header (Logo + Close) */}
        <div className="w-full p-6 flex justify-between items-center z-10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg border border-white/20">C</div>
            <span className="text-2xl font-bold text-white tracking-tight font-display">CivicHub</span>
          </div>
          <button
            onClick={() => setIsOpen(false)}
            className="w-12 h-12 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/20 transition-colors border border-white/5"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Links Container - Centered */}
        <div className="flex-1 flex flex-col justify-center items-center px-6 relative z-0 overflow-y-auto">
          <nav className="space-y-8 text-center mb-8">
            {navLinks.map((link, i) => (
              <div
                key={link.name}
                className={`transform transition-all duration-500 delay-[${i * 100}ms] ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}
              >
                <Link href={link.href}>
                  <span
                    onClick={() => setIsOpen(false)}
                    className={`block text-5xl md:text-6xl font-bold tracking-tight hover:scale-105 transition-transform ${router.pathname === link.href ? 'text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400' : 'text-gray-500 hover:text-white'}`}
                  >
                    {link.name}
                  </span>
                </Link>
              </div>
            ))}
          </nav>
        </div>

        {/* Footer Buttons - Fixed at bottom */}
        <div className={`p-8 pb-10 w-full shrink-0 border-t border-white/5 bg-[#050505]/50 backdrop-blur-md transform transition-all duration-700 delay-500 ${isOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'}`}>
          <div className="flex flex-col gap-4 max-w-sm mx-auto">
            <Link href="/login">
              <button className="w-full py-4 rounded-xl bg-white/5 text-white font-bold border border-white/10 hover:bg-white/10 transition-colors">
                Log In
              </button>
            </Link>
            <Link href="/signup">
              <button className="w-full py-4 rounded-xl bg-accent text-white font-bold shadow-lg hover:bg-indigo-600 transition-colors">
                Get Started
              </button>
            </Link>
          </div>
        </div>

      </div>
    </>
  );
};

export default Menu;
