import React, { useState } from 'react';

const Calculator = () => {
    const [orders, setOrders] = useState(25);
    const [avgValue, setAvgValue] = useState(500);

    // Mock calculation logic
    const monthlyRevenue = orders * avgValue * 30; // Monthly GMV
    const commission = monthlyRevenue * 0.95; // Assuming 5% platform fee for example

    // Formatting currency
    const formatCurrency = (val) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumSignificantDigits: 3 }).format(val);

    return (
        <div className="w-full max-w-2xl mx-auto bg-secondary rounded-3xl p-8 border border-white/10 shadow-2xl">
            <h3 className="text-2xl font-bold text-white mb-8 text-center">Estimate your earnings</h3>

            {/* Slider 1: Orders per day */}
            <div className="mb-10">
                <div className="flex justify-between mb-4">
                    <label className="text-gray-400 font-medium">Daily Orders</label>
                    <span className="text-white font-mono font-bold">{orders} orders/day</span>
                </div>
                <input
                    type="range"
                    min="1" max="100"
                    value={orders}
                    onChange={(e) => setOrders(parseInt(e.target.value))}
                    className="w-full h-2 bg-primary rounded-lg appearance-none cursor-pointer accent-accent"
                />
            </div>

            {/* Slider 2: Average Order Value */}
            <div className="mb-12">
                <div className="flex justify-between mb-4">
                    <label className="text-gray-400 font-medium">Average Order Value</label>
                    <span className="text-white font-mono font-bold">₹{avgValue}</span>
                </div>
                <input
                    type="range"
                    min="100" max="5000" step="100"
                    value={avgValue}
                    onChange={(e) => setAvgValue(parseInt(e.target.value))}
                    className="w-full h-2 bg-primary rounded-lg appearance-none cursor-pointer accent-accent"
                />
            </div>

            {/* Result Box */}
            <div className="bg-primary rounded-2xl p-6 text-center border border-white/5">
                <p className="text-gray-500 uppercase text-xs tracking-widest mb-2">Projected Monthly Revenue</p>
                <div className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">
                    {formatCurrency(commission)}
                </div>
                <p className="text-xs text-gray-600 mt-2">*Estimates only. Actual earnings may vary.</p>
            </div>

        </div>
    );
};

export default Calculator;
