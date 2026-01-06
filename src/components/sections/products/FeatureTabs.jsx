import React, { useState } from 'react';

const features = [
    {
        id: 'commerce',
        label: 'Commerce',
        title: 'Hyper-local Marketplace',
        description: 'Empower local businesses with digital storefronts. Support for inventory management, instant payments, and order tracking.',
        stats: [
            { label: 'Transaction Speed', value: '< 2s' },
            { label: 'Uptime', value: '99.99%' },
        ],
        bg: 'from-blue-500/10 to-blue-600/5'
    },
    {
        id: 'logistics',
        label: 'Logistics',
        title: 'Precision Last-Mile',
        description: 'Optimized routing specifically designed for unmapped village roads. Real-time dispatcher dashboard included.',
        stats: [
            { label: 'Delivery Cost', value: '-30%' },
            { label: 'Route Efficiency', value: '+45%' },
        ],
        bg: 'from-purple-500/10 to-purple-600/5'
    },
    {
        id: 'governance',
        label: 'Governance',
        title: 'Digital Council Hall',
        description: 'Direct line between residents and local administration. Polls, complaints, and digital notices in one place.',
        stats: [
            { label: 'Engagement', value: '85%' },
            { label: 'Resolution Time', value: '-24hr' },
        ],
        bg: 'from-green-500/10 to-green-600/5'
    }
];

const FeatureTabs = () => {
    const [activeTab, setActiveTab] = useState(features[0]);

    return (
        <section className="py-20 bg-secondary border-y border-white/5">
            <div className="container mx-auto px-6">

                {/* Tabs */}
                <div className="flex flex-wrap justify-center mb-16 gap-4">
                    {features.map((f) => (
                        <button
                            key={f.id}
                            onClick={() => setActiveTab(f)}
                            className={`px-8 py-3 rounded-full text-sm font-bold tracking-wide transition-all duration-300 border ${activeTab.id === f.id
                                ? 'bg-white text-primary border-white scale-105 shadow-xl'
                                : 'bg-transparent text-gray-500 border-white/10 hover:border-white/30 hover:text-white'
                                }`}
                        >
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Content Area */}
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

                    {/* Left: Text & Stats */}
                    <div className="space-y-8 animate-fade-in-up">
                        <h2 className="text-4xl font-bold text-white">{activeTab.title}</h2>
                        <p className="text-lg text-gray-400 leading-relaxed">{activeTab.description}</p>

                        <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
                            {activeTab.stats.map((s, i) => (
                                <div key={i}>
                                    <h4 className="text-3xl font-bold text-white mb-1">{s.value}</h4>
                                    <p className="text-xs text-gray-500 uppercase tracking-widest">{s.label}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right: Visual Mockup Showcase */}
                    <div className={`aspect-[4/3] rounded-3xl bg-gradient-to-br ${activeTab.bg} border border-white/10 relative p-8 flex items-center justify-center overflow-hidden transition-all duration-500`}>
                        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
                        {/* Abstract UI Representation */}
                        <div className="w-full h-full bg-primary/80 backdrop-blur-md rounded-2xl border border-white/5 shadow-2xl p-6 relative top-8 left-8 transition-transform duration-500 hover:-translate-y-2">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="space-y-4">
                                <div className="h-4 bg-white/10 rounded w-3/4"></div>
                                <div className="h-32 bg-white/5 rounded w-full border border-white/5 border-dashed"></div>
                                <div className="grid grid-cols-3 gap-4">
                                    <div className="h-20 bg-white/5 rounded"></div>
                                    <div className="h-20 bg-white/5 rounded"></div>
                                    <div className="h-20 bg-white/5 rounded"></div>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>

            </div>
        </section>
    );
};

export default FeatureTabs;
