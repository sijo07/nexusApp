import Head from "next/head";
import Link from "next/link";
import { useState } from 'react';

const Login = () => {
    const [loading, setLoading] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => setLoading(false), 2000);
    }

    return (
        <>
            <Head>
                <title>Login | CivicHub</title>
            </Head>
            <div className="min-h-screen flex items-center justify-center bg-[#050505] relative overflow-hidden font-inter">

                {/* Animated Background Mesh */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/30 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-900/30 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
                    <div className="absolute top-[40%] left-[40%] w-[30%] h-[30%] bg-blue-900/20 rounded-full blur-[100px] animate-pulse"></div>
                </div>

                {/* Floating Glass Container */}
                <div className="relative z-10 w-full max-w-5xl h-[800px] bg-white/5 backdrop-blur-2xl rounded-3xl border border-white/10 shadow-[0_0_50px_rgba(0,0,0,0.5)] flex overflow-hidden lg:m-0 m-4">

                    {/* Left: Interactive Visual */}
                    <div className="hidden lg:flex w-1/2 relative flex-col justify-between p-12 bg-gradient-to-br from-white/5 to-transparent border-r border-white/5">
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20"></div>

                        <div className="relative z-10">
                            <Link href="/">
                                <div className="flex items-center gap-3 cursor-pointer group w-fit">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl shadow-lg border border-white/20">C</div>
                                    <span className="text-2xl font-bold text-white tracking-tight">CivicHub</span>
                                </div>
                            </Link>
                        </div>

                        <div className="relative z-10 space-y-6">
                            <h1 className="text-5xl font-bold text-white leading-tight">
                                Master your <br />
                                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Digital Ecosystem</span>
                            </h1>
                            <p className="text-gray-400 text-lg max-w-md">Log in to access your commerce dashboard, logistics center, and governance tools.</p>
                        </div>

                        <div className="relative z-10 p-6 rounded-2xl bg-black/40 border border-white/10 backdrop-blur-md">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="flex -space-x-2">
                                    {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-gray-700 border-2 border-black"></div>)}
                                </div>
                                <p className="text-sm text-gray-400"><span className="text-white font-bold">12k+</span> community leaders joined this week.</p>
                            </div>
                        </div>
                    </div>

                    {/* Right: Advanced Form */}
                    <div className="w-full lg:w-1/2 bg-[#09090b] p-12 flex flex-col justify-center relative">
                        <div className="absolute top-8 right-8">
                            <p className="text-sm text-gray-500">Not a member? <Link href="/signup"><span className="text-indigo-400 hover:text-indigo-300 font-medium cursor-pointer transition-colors">Sign up now</span></Link></p>
                        </div>

                        <div className="max-w-sm w-full mx-auto">
                            <h2 className="text-3xl font-bold text-white mb-2">Welcome back</h2>
                            <p className="text-gray-500 mb-8">Enter your details to access your account.</p>

                            <form onSubmit={handleSubmit} className="space-y-6">
                                {/* Floating Label Input Group */}
                                <div className="space-y-5">
                                    <div className="relative group">
                                        <input
                                            type="email"
                                            required
                                            className="peer w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all"
                                            placeholder=" "
                                        />
                                        <label className="absolute left-4 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-400 pointer-events-none">Email Address</label>
                                    </div>

                                    <div className="relative group">
                                        <input
                                            type="password"
                                            required
                                            className="peer w-full bg-white/5 border border-white/10 rounded-xl px-4 pt-6 pb-2 text-white outline-none focus:border-indigo-500 focus:bg-white/10 transition-all"
                                            placeholder=" "
                                        />
                                        <label className="absolute left-4 top-4 text-gray-500 text-sm transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-4 peer-focus:top-1 peer-focus:text-xs peer-focus:text-indigo-400 pointer-events-none">Password</label>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between text-sm">
                                    <label className="flex items-center gap-2 cursor-pointer group">
                                        <input type="checkbox" className="w-4 h-4 rounded bg-white/10 border-white/20 text-indigo-500 focus:ring-offset-0 focus:ring-0" />
                                        <span className="text-gray-400 group-hover:text-gray-300 transition-colors">Remember me</span>
                                    </label>
                                    <a href="#" className="text-gray-400 hover:text-white transition-colors">Forgot password?</a>
                                </div>

                                <button
                                    disabled={loading}
                                    className="w-full py-4 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold text-lg hover:shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {loading ? (
                                        <span className="flex items-center justify-center gap-2">
                                            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                            </svg>
                                            Loading...
                                        </span>
                                    ) : "Sign In"}
                                </button>

                                <div className="relative py-4">
                                    <div className="absolute inset-0 flex items-center">
                                        <div className="w-full border-t border-white/10"></div>
                                    </div>
                                    <div className="relative flex justify-center">
                                        <span className="bg-[#09090b] px-4 text-xs text-gray-500 uppercase tracking-widest">Or continue with</span>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <button type="button" className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group">
                                        {/* Google Icon SVG */}
                                        <svg className="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24" fill="white"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" /><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" /><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" /><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" /></svg>
                                    </button>
                                    <button type="button" className="flex items-center justify-center gap-2 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all group">
                                        {/* Apple Icon SVG */}
                                        <svg className="w-5 h-5 text-white group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24"><path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.45-1.11 3.67-1.06 1.6.1 2.86 1.02 3.42 2.04-3.15 1.66-2.4 5.7.53 7.1-.47 1.34-1.25 2.64-2.7 4.15zM12.03 7.25c-.15-2.23 1.66-4.04 3.74-4.25.17 2.29-2.2 4.12-3.74 4.25z" /></svg>
                                    </button>
                                </div>

                            </form>
                        </div>

                        {/* Footer Links */}
                        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-6 text-xs text-gray-600">
                            <a href="#" className="hover:text-gray-400">Terms of Service</a>
                            <a href="#" className="hover:text-gray-400">Privacy Policy</a>
                            <a href="#" className="hover:text-gray-400">Help Center</a>
                        </div>
                    </div>

                </div>
            </div>
        </>
    );
};

export default Login;
