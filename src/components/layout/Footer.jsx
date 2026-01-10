import Link from "next/link";
import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-[#050505] border-t border-white/10 pt-20 pb-10">
            <div className="container mx-auto px-6">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-12 mb-20">

                    {/* Brand Column */}
                    <div className="lg:col-span-2 space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-accent to-purple-600 flex items-center justify-center text-white font-bold font-display shadow-lg">C</div>
                            <span className="text-2xl font-bold text-white tracking-tight">CivicHub</span>
                        </div>
                        <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                            The operating system for the next billion. Digitizing commerce, logistics, and governance for local communities.
                        </p>
                        <div className="flex gap-4">
                            {/* Social Placeholders */}
                            {['Twitter', 'LinkedIn', 'GitHub', 'Instagram'].map((s, i) => (
                                <div key={i} className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:bg-white/10 hover:text-white transition-colors cursor-pointer">
                                    <span className="sr-only">{s}</span>
                                    <div className="w-4 h-4 bg-current rounded-sm opacity-50"></div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Links Columns */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Product</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="/products" className="hover:text-accent transition-colors">Commerce OS</Link></li>
                            <li><Link href="/products" className="hover:text-accent transition-colors">Logistics Grid</Link></li>
                            <li><Link href="/products" className="hover:text-accent transition-colors">Governance</Link></li>
                            <li><Link href="/products" className="hover:text-accent transition-colors">API Docs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="/about-us" className="hover:text-accent transition-colors">About Us</Link></li>
                            <li><Link href="/about-us" className="hover:text-accent transition-colors">Careers</Link></li>
                            <li><Link href="/for-partners" className="hover:text-accent transition-colors">Partners</Link></li>
                            <li><Link href="/contact-us" className="hover:text-accent transition-colors">Contact</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Legal</h4>
                        <ul className="space-y-4 text-sm text-gray-400">
                            <li><Link href="/privacy-policy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
                            <li><Link href="/terms-and-conditions" className="hover:text-accent transition-colors">Terms of Service</Link></li>
                            <li><Link href="/cookie-policy" className="hover:text-accent transition-colors">Cookie Policy</Link></li>
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div>
                        <h4 className="text-white font-bold mb-6">Stay Updated</h4>
                        <form className="space-y-3">
                            <input type="email" placeholder="Enter your email" className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2 text-white text-sm outline-none focus:border-accent transition-colors" />
                            <button className="w-full py-2 rounded-lg bg-accent text-white text-sm font-bold hover:bg-indigo-600 transition-colors">Subscribe</button>
                        </form>
                    </div>

                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-600">© 2026 CivicHub Inc. All rights reserved.</p>
                    <div className="flex gap-6 text-xs text-gray-600">
                        <span>Made with 🤍 in Kerala</span>
                        <span>System Status: <span className="text-green-500">Normal</span></span>
                    </div>
                </div>

            </div>
        </footer>
    );
};

export default Footer;
