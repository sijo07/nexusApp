import React from 'react';

const QAItem = ({ q, a }) => (
    <div className="border-b border-white/5 py-8">
        <h3 className="text-lg font-bold text-white mb-2 cursor-pointer hover:text-accent transition-colors">{q}</h3>
        <p className="text-gray-400 leading-relaxed max-w-2xl">{a}</p>
    </div>
);

const FAQ = () => {
    return (
        <section className="py-24 bg-secondary">
            <div className="container mx-auto px-6 max-w-4xl">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">Frequently Asked Questions</h2>
                    <p className="text-gray-400">Everything you need to know about the Nexus platform.</p>
                </div>

                <div>
                    <QAItem q="How do I register as a vendor?" a="Download the Partner App, sign up with your business details, and our team will verify your account within 24 hours." />
                    <QAItem q="Is the app free for villagers?" a="Yes, the Nexus User App is completely free to download and use for all households." />
                    <QAItem q="What areas do you currently cover?" a="We are currently operational in select districts of Kerala and Karnataka, with rapid expansion plans." />
                    <QAItem q="Is my data secure?" a="Absolutely. We use enterprise-grade encryption and follow strict data privacy protocols to ensure your information is safe." />
                </div>
            </div>
        </section>
    );
};

export default FAQ;
