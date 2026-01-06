import React from 'react';

const ProductHero = () => {
    return (
        <section className="relative py-32 bg-primary text-center overflow-hidden">
            <div className="absolute inset-0 bg-dotted-pattern opacity-10"></div>
            <div className="container mx-auto px-6 relative z-10">
                <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-6 text-white animate-fade-in-up">
                    The <span className="text-accent">Nexus</span> OS
                </h1>
                <p className="max-w-2xl mx-auto text-xl text-gray-400 leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    One platform to manage your entire community. Modular, scalable, and designed for the real world.
                </p>
            </div>
        </section>
    );
};

export default ProductHero;
