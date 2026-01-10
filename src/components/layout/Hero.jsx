import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/router';

const Hero = () => {
    const router = useRouter();

    return (
        <section className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden bg-primary text-white pt-20">

            {/* Background Gradient - Subtle & Professional */}
            <div className="absolute top-0 inset-x-0 h-[600px] bg-gradient-to-b from-blue-900/20 via-primary to-primary opacity-50 pointer-events-none" />
            <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-accent/10 blur-[120px] rounded-full pointer-events-none" />

            <div className="container mx-auto px-6 z-10 flex flex-col items-center text-center">

                {/* Trust Pill */}
                <div className="mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '0.1s' }}>
                    <div className="px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                        <span className="text-sm font-medium text-gray-300">CivicHub 2.0 is now live</span>
                    </div>
                </div>

                {/* Main Title - Typography Led */}
                <h1 className="max-w-4xl text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s' }}>
                    Future of <br className="hidden md:block" />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-gray-500">
                        Community Living
                    </span>
                </h1>

                {/* Subtitle */}
                <p className="max-w-2xl text-lg md:text-xl text-gray-400 font-inter mb-10 leading-relaxed animate-fade-in-up opacity-0" style={{ animationDelay: '0.3s' }}>
                    The operating system for modern villages. Integrate commerce, logistics, and governance in one unified platform.
                </p>

                {/* CTA Buttons - High Contrast */}
                <div className="flex flex-col sm:flex-row gap-4 animate-fade-in-up opacity-0" style={{ animationDelay: '0.4s' }}>
                    <Link href="/signup">
                        <button className="px-8 py-4 rounded-full bg-white text-primary font-semibold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:-translate-y-1">
                            Start your journey
                        </button>
                    </Link>
                    <button className="px-8 py-4 rounded-full border border-white/10 bg-white/5 text-white font-semibold hover:bg-white/10 transition-all hover:-translate-y-1">
                        View Documentation
                    </button>
                </div>

                {/* Social Proof Strip */}
                <div className="mt-20 border-t border-white/5 pt-10 w-full max-w-5xl animate-fade-in-up opacity-0" style={{ animationDelay: '0.6s' }}>
                    <p className="text-sm text-gray-500 uppercase tracking-widest mb-6 font-semibold">Trusted by forward-thinking communities</p>
                    <div className="flex flex-wrap justify-center gap-12 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                        {/* Placeholders for logos (abstract shapes for now) */}
                        <div className="h-8 w-24 bg-white/20 rounded"></div>
                        <div className="h-8 w-24 bg-white/20 rounded"></div>
                        <div className="h-8 w-24 bg-white/20 rounded"></div>
                        <div className="h-8 w-24 bg-white/20 rounded"></div>
                    </div>
                </div>

            </div>
        </section>
    );
};

export default Hero;
