import React from 'react';

const FeatureCard = ({ title, desc, icon, className }) => (
    <div className={`p-8 rounded-3xl bg-secondary border border-white/5 hover:border-white/10 transition-all duration-300 hover:shadow-2xl group ${className}`}>
        <div className="w-12 h-12 rounded-xl bg-primary border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
            <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
        <p className="text-gray-400 leading-relaxed font-inter">{desc}</p>
    </div>
);

const Features = () => {
    return (
        <section className="py-24 bg-primary text-white">
            <div className="container mx-auto px-6">

                <div className="mb-20">
                    <h2 className="text-sm font-bold text-accent uppercase tracking-widest mb-3">Capabilities</h2>
                    <h3 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">Everything you need to <br /> run a smart community.</h3>
                    <p className="text-gray-400 max-w-2xl text-lg">Nexus consolidates fragmented services into a single, cohesive ecosystem. Designed for scale, built for people.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:auto-rows-[300px]">

                    {/* Card 1 - Large */}
                    <FeatureCard
                        title="Unified Commerce"
                        desc="A complete marketplace backbone. Connect local vendors with households seamlessly."
                        icon="🛍️"
                        className="md:col-span-2 bg-gradient-to-br from-secondary to-tertiary"
                    />

                    {/* Card 2 */}
                    <FeatureCard
                        title="Hyper-local Logistics"
                        desc="Optimized routing for village roads. Real-time tracking and dispatch."
                        icon="🚚"
                        className=""
                    />

                    {/* Card 3 */}
                    <FeatureCard
                        title="Digital Payments"
                        desc="Secure, instant transactions. QR codes, UPI, and wallet integration."
                        icon="💳"
                        className=""
                    />

                    {/* Card 4 - Large */}
                    <FeatureCard
                        title="Governance Tools"
                        desc="Digital notices, polls, and complaint redressal systems for local councils."
                        icon="🏛️"
                        className="md:col-span-2"
                    />

                    {/* Card 5 */}
                    <FeatureCard
                        title="Smart Assistance"
                        desc="AI-powered voice support for elderly and digital novices."
                        icon="🤖"
                        className=""
                    />
                </div>
            </div>
        </section>
    );
};

export default Features;
