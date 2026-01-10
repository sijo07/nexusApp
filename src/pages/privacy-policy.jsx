import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import Footer from "@/components/layout/Footer";

const PrivacyPolicy = () => {
    return (
        <>
            <Head>
                <title>Privacy | CivicHub</title>
            </Head>
            <Menu />
            <main className="bg-primary min-h-screen pt-32 pb-20">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h1 className="text-4xl md:text-5xl font-bold text-white mb-8">Privacy Policy</h1>
                    <p className="text-gray-400 mb-12">Last updated: January 2026</p>

                    <div className="space-y-12 text-gray-300 leading-relaxed font-light">
                        <section>
                            <p className="text-xl text-gray-400 border-l-4 border-accent pl-6 py-2 bg-white/5 rounded-r-lg">
                                Your privacy is critically important to us. At CivicHub, we have a few fundamental principles:
                            </p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Information We Collect</h2>
                            <p className="mb-4">We collect information to provide better services to all our users. This includes:</p>
                            <ul className="list-disc ml-6 space-y-2 text-gray-400">
                                <li><strong className="text-white">Personal Information:</strong> Name, email address, phone number, and location data when you sign up.</li>
                                <li><strong className="text-white">Transaction Data:</strong> Details of purchases, orders, and deliveries made through the platform.</li>
                                <li><strong className="text-white">Usage Data:</strong> Information about how you interact with our services, including access times and pages viewed.</li>
                            </ul>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">How We Use Information</h2>
                            <p>We use the information we collect to operate, conduct, improve, and protect the Service. For example, we use location data to optimize delivery routes for our logistics partners and to connect residents with nearby vendors.</p>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Data Sharing</h2>
                            <p>We do not sell your personal data. We share information only in the following circumstances:</p>
                            <div className="grid md:grid-cols-2 gap-4 mt-6">
                                <div className="bg-secondary p-6 rounded-xl border border-white/5">
                                    <h4 className="font-bold text-white mb-2">With Consent</h4>
                                    <p className="text-sm text-gray-400">We will share personal information with companies, organizations, or individuals outside of CivicHub when we have your consent to do so.</p>
                                </div>
                                <div className="bg-secondary p-6 rounded-xl border border-white/5">
                                    <h4 className="font-bold text-white mb-2">For Legal Reasons</h4>
                                    <p className="text-sm text-gray-400">We will share personal information if we have a good-faith belief that access, use, preservation, or disclosure of the information is reasonably necessary to meet any applicable law.</p>
                                </div>
                            </div>
                        </section>

                        <section>
                            <h2 className="text-2xl font-bold text-white mb-4">Security</h2>
                            <p>We work hard to protect CivicHub and our users from unauthorized access to or unauthorized alteration, disclosure, or destruction of information we hold. We use state-of-the-art encryption (AES-256) for all data at rest and in transit.</p>
                        </section>
                    </div>
                </div>
            </main>
            <Footer />
        </>
    );
};

export default PrivacyPolicy;
