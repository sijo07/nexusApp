import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import ProductHero from "@/components/sections/products/ProductHero";
import FeatureTabs from "@/components/sections/products/FeatureTabs";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";

const Products = () => {
    return (
        <>
            <Head>
                <title>CivicHub Products | Commerce, Logistics & Governance</title>
                <meta name="description" content="Explore our modular operating system: Hyper-local Marketplace, Precision Logistics, and Digital Governance tools." />
            </Head>
            <Menu />
            <main className="bg-primary min-h-screen">
                <ProductHero />
                <FeatureTabs />

                {/* Tech Specs Micro-Section */}
                <section className="py-24 bg-primary container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h3 className="text-2xl font-bold text-white mb-4">Built for Scale</h3>
                        <p className="text-gray-400">Technically superior, by design.</p>
                    </div>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center bg-secondary rounded-3xl p-12 border border-white/5">
                        {[
                            { l: 'API Latency', v: '15ms' },
                            { l: 'Encryption', v: 'AES-256' },
                            { l: 'Global Edge', v: 'CDN' },
                            { l: 'Support', v: '24/7' },
                        ].map((item, i) => (
                            <div key={i} className="space-y-2">
                                <h4 className="text-3xl font-mono font-bold text-accent">{item.v}</h4>
                                <p className="text-sm text-gray-500">{item.l}</p>
                            </div>
                        ))}
                    </div>
                </section>

                <FAQ />
            </main>
            <Footer />
        </>
    );
};

export default Products;
