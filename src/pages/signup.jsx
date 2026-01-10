import Head from "next/head";
import Link from "next/link";
import { useState } from 'react';

const Signup = () => {
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
    }

    return (
        <>
            <Head>
                <title>Get Started | CivicHub</title>
            </Head>
            <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden font-inter">

                {/* Animated Background Mesh (Shared) */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-10%] right-[-10%] w-[50%] h-[50%] bg-purple-900/30 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/30 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                </div>

                {/* Floating Glass Container */}
                <div className="relative z-10 w-full max-w-6xl h-[850px] bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex overflow-hidden lg:m-0 m-4">

                    {/* Left: Branding & Steps */}
                    <div className="hidden lg:flex w-5/12 relative flex-col justify-between p-12 bg-[#09090b] border-r border-white/5">
                        <div className="relative z-10">
                            <Link href="/">
                                <div className="flex items-center gap-3 cursor-pointer group w-fit">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg border border-white/20">C</div>
                                    <span className="text-2xl font-bold text-white tracking-tight">CivicHub</span>
                                </div>
                            </Link>
                        </div>

                        <div className="relative z-10 my-auto">
                            <h2 className="text-4xl font-bold text-white mb-2">Start your journey.</h2>
                            <p className="text-gray-400 mb-12">Join 45,000+ households digitizing their lives.</p>

                            <div className="space-y-8">
                                {[
                                    { title: 'Create Account', desc: 'Secure your unique CivicHub ID.' },
                                    { title: 'Verify Identity', desc: 'Instant KYC check.' },
                                    { title: 'Access Ecosystem', desc: 'Connect to your local grid.' }
                                ].map((s, i) => (
                                    <div key={i} className={`flex gap-4 transition-opacity duration-500 ${i + 1 === step ? 'opacity-100' : 'opacity-40'}`}>
                                        <div className="flex flex-col items-center">
                                            <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-sm transition-all duration-300 ${i + 1 === step ? 'bg-indigo-500 border-indigo-500 text-white shadow-[0_0_15px_rgba(99,102,241,0.5)]' : 'border-gray-600 text-gray-500'}`}>{i + 1}</div>
                                            {i !== 2 && <div className="w-0.5 flex-1 bg-white/10 my-2"></div>}
                                        </div>
                                        <div className="pt-1">
                                            <h4 className={`font-bold transition-colors ${i + 1 === step ? 'text-white' : 'text-gray-500'}`}>{s.title}</h4>
                                            <p className="text-sm text-gray-600">{s.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="text-xs text-gray-700">
                            Trusted by 150+ Village Councils
                        </div>
                    </div>

                    {/* Right: Form */}
                    <div className="w-full lg:w-7/12 p-12 flex flex-col justify-center relative bg-gradient-to-br from-white/5 to-transparent">
                        <div className="absolute top-8 right-8">
                            <p className="text-sm text-gray-400">Already a member? <Link href="/login"><span className="text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer transition-colors">Sign in</span></Link></p>
                        </div>

                        <div className="max-w-md w-full mx-auto">
                            <h2 className="text-3xl font-bold text-white mb-8">Create your account</h2>

                            <form onSubmit={handleSubmit} className="space-y-5">
                                <div className="grid grid-cols-2 gap-5">
                                    <div className="relative group">
                                        <input
                                            type="text" required
                                            className="peer w-full bg-black/20 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-indigo-500 focus:bg-black/40 transition-all"
                                            placeholder=" "
                                        />
                                        <label className="absolute left-4 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-400 pointer-events-none">First Name</label>
                                    </div>
                                    <div className="relative group">
                                        <input
                                            type="text" required
                                            className="peer w-full bg-black/20 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-indigo-500 focus:bg-black/40 transition-all"
                                            placeholder=" "
                                        />
                                        <label className="absolute left-4 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-400 pointer-events-none">Last Name</label>
                                    </div>
                                </div>

                                <div className="relative group">
                                    <input
                                        type="email" required
                                        className="peer w-full bg-black/20 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-indigo-500 focus:bg-black/40 transition-all"
                                        placeholder=" "
                                    />
                                    <label className="absolute left-4 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-400 pointer-events-none">Email Address</label>
                                </div>

                                <div className="relative group">
                                    <input
                                        type="password" required
                                        className="peer w-full bg-black/20 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-indigo-500 focus:bg-black/40 transition-all"
                                        placeholder=" "
                                    />
                                    <label className="absolute left-4 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-400 pointer-events-none">Create Password</label>
                                </div>

                                <div className="flex items-start gap-3 py-2">
                                    <input type="checkbox" className="mt-1 w-4 h-4 rounded bg-white/10 border-white/20 text-indigo-500 focus:ring-0" />
                                    <p className="text-sm text-gray-400 leading-tight">By creating an account, you agree to our <a href="#" className="text-white hover:underline">Terms of Service</a> and <a href="#" className="text-white hover:underline">Privacy Policy</a>.</p>
                                </div>

                                <button
                                    disabled={loading}
                                    className="w-full py-4 rounded-xl bg-white text-black font-bold text-lg hover:bg-gray-100 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-xl disabled:opacity-50"
                                >
                                    {loading ? 'Creating Account...' : 'Get Started'}
                                </button>

                            </form>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Signup;
