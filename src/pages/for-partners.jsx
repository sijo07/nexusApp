import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import Calculator from "@/components/sections/partners/Calculator";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";

const PartnerPage = () => {
  return (
    <>
      <Head>
        <title>Partners | CivicHub</title>
        <meta name="description" content="Grow your business with CivicHub." />
      </Head>
      <Menu />
      <main className="bg-primary min-h-screen pt-20">

        {/* Header */}
        <div className="text-center py-20 px-6">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">Grow with CivicHub.</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">Join the ecosystem that is digitizing the local economy. Whether you sell, deliver, or manage, there is a place for you.</p>
        </div>

        {/* Calculator Section */}
        <section className="py-12 px-6">
          <Calculator />
        </section>

        {/* Benefits Grid - Replacing the old 'Glass Cards' with this cleaner layout */}
        <section className="py-24 container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Vendor Card */}
            <div className="bg-secondary p-8 rounded-3xl border border-white/5 hover:border-accent/50 transition-colors">
              <div className="w-12 h-12 bg-blue-500/10 rounded-xl mb-6 flex items-center justify-center text-blue-400 text-2xl">🛍️</div>
              <h3 className="text-2xl font-bold text-white mb-2">For Vendors</h3>
              <p className="text-gray-400 mb-6">Instant online store. Manage inventory, track sales, and reach thousands of local customers.</p>
              <button className="w-full py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">Download Vendor App</button>
            </div>

            {/* Delivery Card */}
            <div className="bg-secondary p-8 rounded-3xl border border-white/5 hover:border-purple-500/50 transition-colors">
              <div className="w-12 h-12 bg-purple-500/10 rounded-xl mb-6 flex items-center justify-center text-purple-400 text-2xl">🛵</div>
              <h3 className="text-2xl font-bold text-white mb-2">For Delivery Partners</h3>
              <p className="text-gray-400 mb-6">Flexible hours, instant payouts. Be the bridge between shops and homes in your village.</p>
              <button className="w-full py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">Download Delivery App</button>
            </div>

            {/* Admin Card */}
            <div className="bg-secondary p-8 rounded-3xl border border-white/5 hover:border-green-500/50 transition-colors">
              <div className="w-12 h-12 bg-green-500/10 rounded-xl mb-6 flex items-center justify-center text-green-400 text-2xl">📊</div>
              <h3 className="text-2xl font-bold text-white mb-2">For Admins</h3>
              <p className="text-gray-400 mb-6">Manage the entire zone. Onboard vendors, resolve disputes, and oversee logistics.</p>
              <button className="w-full py-3 rounded-lg bg-white/5 text-white font-medium hover:bg-white/10 transition-colors">Login to Dashboard</button>
            </div>
          </div>
        </section>

        <FAQ />
        <Footer />
      </main>
    </>
  );
};

export default PartnerPage;
