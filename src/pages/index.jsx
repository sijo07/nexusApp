import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import Hero from "@/components/layout/Hero";
import Features from "@/components/sections/Features";
import Testimonials from "@/components/sections/Testimonials";
import FAQ from "@/components/sections/FAQ";
import Footer from "@/components/layout/Footer";

const Home = () => {
  return (
    <>
      <Head>
        <title>CivicHub | The Operating System for Local Communities</title>
        <meta name="description" content="CivicHub digitizes local commerce, logistics, and governance. One platform to manage your entire community ecosystem." />
        <meta name="keywords" content="local commerce, village app, delivery logistics, governance tools, CivicHub OS" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Menu />
      <main className="bg-primary min-h-screen">
        <Hero />
        <Features />
        <Testimonials />
        <FAQ />
        <Footer />
      </main>
    </>
  );
};

export default Home;
