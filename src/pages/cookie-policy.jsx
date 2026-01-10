import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import Footer from "@/components/layout/Footer";

const CookiePolicy = () => {
    return (
        <>
            <Head>
                <title>Cookie Policy | CivicHub</title>
            </Head>
            <Menu />
            <main className="bg-primary min-h-screen pt-32 pb-20">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Cookie Policy</h1>
                    <p className="text-gray-400 mb-12">Last updated: January 2026</p>

                    <div className="space-y-12 text-gray-300 leading-relaxed font-light">
                        <section>
                            <p className="text-xl text-gray-400 border-l-4 border-accent pl-6 py-2 bg-white/5 rounded-r-lg">
                                This policy explains how CivicHub uses cookies and similar technologies to recognize you when you visit our website or use our app.
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">What are cookies?</h2>
                            <p>Cookies are small data files that are placed on your computer or mobile device when you visit a website. Cookies are widely used by website owners in order to make their websites work, or to work more efficiently, as well as to provide reporting information.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Why do we use cookies?</h2>
                            <p>We use first-party and third-party cookies for several reasons:</p>
                            <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-400">
                                <li><strong className="text-white">Essential Cookies:</strong> Required for technical reasons for our Website to operate (e.g., maintaining your login session).</li>
                                <li><strong className="text-white">Performance Cookies:</strong> Allow us to track and target the interests of our users to enhance the experience on our Online Properties.</li>
                                <li><strong className="text-white">Analytics Cookies:</strong> Help us understand how our visitors engage with the website.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">How can I control cookies?</h2>
                            <p>We work hard to protect CivicHub and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold. We use state-of-the-art encryption (AES-256) for all data at rest and in transit.</p>
                            <p>You have the right to decide whether to accept or reject cookies. You can set or amend your web browser controls to accept or refuse cookies. If you choose to reject cookies, you may still use our website though your access to some functionality and areas of our website may be restricted.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default CookiePolicy;
