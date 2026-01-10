import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import Timeline from "@/components/sections/about/Timeline";
import Footer from "@/components/layout/Footer";

const AboutUs = () => {
  return (
    <>
      <Head>
        <title>About CivicHub | Bridging the Digital Divide</title>
        <meta name="description" content="Building the digital infrastructure for the next billion. Our mission, journey, and the team behind CivicHub." />
      </Head>
      <Menu />
      <main className="bg-primary min-h-screen pt-32 pb-20">

        {/* Narrative Header */}
        <div className="container mx-auto px-6 mb-24 text-center">
          <h1 className="text-5xl font-bold text-white mb-8">Bridging the <br /><span className="text-accent">Digital Divide</span></h1>
          <div className="max-w-3xl mx-auto space-y-6 text-xl text-gray-400 leading-relaxed font-light">
            <p>Technology should be a right, not a luxury. At CivicHub, we build the digital infrastructure that empowers rural communities to thrive in the modern economy.</p>
            <p>We don't just build apps; we build ecosystems where commerce, governance, and daily life intersect seamlessly.</p>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="border-y border-white/5 bg-secondary/50 py-16 mb-24">
          <div className="container mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { l: 'Villages Connected', v: '150+' },
              { l: 'Households Served', v: '45k+' },
              { l: 'Local Commerce', v: '$2M+' },
              { l: 'Team Members', v: '24' },
            ].map((s, i) => (
              <div key={i}>
                <div className="text-4xl font-bold text-white mb-2">{s.v}</div>
                <div className="text-sm text-gray-500 uppercase tracking-widest">{s.l}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline */}
        <div className="container mx-auto px-6">
          <Timeline />
        </div>

        {/* Team Grid Placeholder (Clean cards) */}
        <div className="container mx-auto px-6 py-24">
          <h3 className="text-3xl font-bold text-white mb-12 text-center">The Builders</h3>
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map((_, i) => (
              <div key={i} className="bg-secondary p-8 rounded-2xl border border-white/5 text-center transition-transform hover:-translate-y-1">
                <div className="w-24 h-24 mx-auto bg-white/10 rounded-full mb-6"></div>
                <h4 className="text-lg font-bold text-white">Team Member {i + 1}</h4>
                <p className="text-accent text-sm mb-4">Core Engineer</p>
                <p className="text-gray-400 text-sm">Building scalable systems for the next billion users.</p>
              </div>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
};

export default AboutUs;
