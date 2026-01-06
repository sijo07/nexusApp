import React from 'react';

const milestones = [
    { year: '2023', title: 'The Inception', desc: 'Started with a mission to digitize a single village in Kerala.' },
    { year: '2024', title: 'Expansion to 50+ Zones', desc: 'Rapid adoption by local councils and vendor networks.' },
    { year: '2025', title: 'Nexus 2.0 Launch', desc: 'Rebuilt the core engine for massive scale and speed.' },
    { year: '2026', title: 'Going Global', desc: 'Piloting the operating system in international markets.' },
];

const Timeline = () => {
    return (
        <div className="max-w-3xl mx-auto py-12">
            <h3 className="text-2xl font-bold text-white mb-12 text-center">Our Journey</h3>
            <div className="relative border-l border-white/10 ml-6 md:ml-0">
                {milestones.map((m, i) => (
                    <div key={i} className="mb-12 ml-6 md:ml-12 relative">
                        <div className="absolute -left-[30px] md:-left-[54px] w-3 h-3 bg-accent rounded-full border-4 border-primary"></div>
                        <div className="flex flex-col md:flex-row md:items-baseline md:gap-8">
                            <span className="text-accent font-mono font-bold text-xl">{m.year}</span>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">{m.title}</h4>
                                <p className="text-gray-400 leading-relaxed">{m.desc}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;
