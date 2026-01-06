import React from 'react';

const ReviewCard = ({ name, role, quote }) => (
    <div className="p-6 rounded-2xl bg-secondary border border-white/5 hover:border-white/10 transition-colors">
        <div className="flex items-center gap-1 mb-4 text-yellow-500 text-sm">
            {'⭐'.repeat(5)}
        </div>
        <p className="text-gray-300 font-inter leading-relaxed mb-6">"{quote}"</p>
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-tertiary flex items-center justify-center text-gray-500 font-bold">
                {name[0]}
            </div>
            <div>
                <h4 className="text-sm font-bold text-white">{name}</h4>
                <p className="text-xs text-gray-500 uppercase tracking-wider">{role}</p>
            </div>
        </div>
    </div>
);

const Testimonials = () => {
    // Mock data
    const reviews = [
        { name: "Sarah Jenkins", role: "Vendor", quote: "Nexus completely changed how I manage my shop. Sales are up 40% since I joined." },
        { name: "David Chen", role: "Council Member", quote: "The governance tools are a game changer. We can finally reach every household instantly." },
        { name: "Priya Patel", role: "Resident", quote: "It's so easy to use. I order groceries and pay my bills in one place. Love it." },
    ]

    return (
        <section className="py-24 bg-primary border-t border-white/5">
            <div className="container mx-auto px-6">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-white">Community Loved</h2>
                    <p className="text-gray-400">Join thousands of users transforming their daily lives.</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    {reviews.map((r, i) => <ReviewCard key={i} {...r} />)}
                </div>
            </div>
        </section>
    );
};

export default Testimonials;
