import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import Footer from "@/components/layout/Footer";

const TermsAndConditions = () => {
    return (
        <>
            <Head>
                <title>Terms | CivicHub</title>
            </Head>
            <Menu />
            <main className="bg-primary min-h-screen pt-32 pb-20">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Terms of Service</h1>
                    <p className="text-gray-400 mb-12">Last updated: January 2026</p>

                    <div className="space-y-12 text-gray-300 leading-relaxed font-light">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">1. Acceptance of Terms</h2>
                            <p>By accessing and using the CivicHub platform ("Service"), you accept and agree to be bound by the terms and provision of this agreement. In addition, when using these particular services, you shall be subject to any posted guidelines or rules applicable to such services.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">2. Description of Service</h2>
                            <p>CivicHub provides a digital operating system for local communities, including but not limited to commerce facilitation, logistics management, and governance tools. You are responsible for obtaining access to the Service and that access may involve third party fees (such as Internet service provider or airtime charges).</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">3. User Accounts</h2>
                            <p>To access certain features of the platform, you must register for an account. You agree to provide accurate, current, and complete information during the registration process and to update such information to keep it accurate, current, and complete.</p>
                            <ul className="list-disc ml-6 mt-4 space-y-2 text-gray-400">
                                <li>You are responsible for safeguarding your password.</li>
                                <li>You agree not to disclose your password to any third party.</li>
                                <li>You must notify us immediately upon becoming aware of any breach of security or unauthorized use of your account.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">4. Commercial Use</h2>
                            <p>If you are using the Service for commercial purposes (e.g., as a Vendor or Delivery Partner), you agree to comply with our Merchant Policies and remit any applicable transaction fees as outlined in your specific partnership agreement.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">5. Termination</h2>
                            <p>We may terminate or suspend access to our Service immediately, without prior notice or liability, for any reason whatsoever, including without limitation if you breach the Terms.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default TermsAndConditions;
