import Head from "next/head";
import Menu from "@/components/navigation/Menu";
import React, { useState } from 'react';
import Footer from "@/components/layout/Footer";

const ContactUs = () => {
  const [topic, setTopic] = useState('support');

  return (
    <>
      <Head>
        <title>Contact CivicHub | Support & Sales</title>
        <meta name="description" content="Get in touch. Contact our sales team for partnerships or our support team for assistance." />
      </Head>
      <Menu />
      <main className="bg-primary min-h-screen pt-32 pb-20">

        <div className="container mx-auto px-6 max-w-5xl">
          <div className="grid md:grid-cols-2 gap-16">

            {/* Left: Info */}
            <div>
              <h1 className="text-4xl font-bold text-white mb-6">Get in touch</h1>
              <p className="text-gray-400 text-lg mb-12">We are here to help. Chat with our support team or contact sales for partnership opportunities.</p>

              <div className="space-y-8">
                <div>
                  <h4 className="text-white font-bold mb-2">Office</h4>
                  <p className="text-gray-400">123 Innovation Park,<br />Kochi, Kerala, India 682001</p>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">Email</h4>
                  <a href="mailto:info@civichub.com" className="text-accent hover:underline">info@civichub.com</a>
                </div>
                <div>
                  <h4 className="text-white font-bold mb-2">Live Chat</h4>
                  <p className="text-gray-400">Available Mon-Fri, 9am - 6pm IST</p>
                </div>
              </div>
            </div>

            {/* Right: Smart Form */}
            <div className="bg-secondary p-8 rounded-3xl border border-white/10 shadow-2xl">
              <div className="mb-6 flex gap-4 p-1 bg-primary rounded-xl">
                <button
                  onClick={() => setTopic('support')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${topic === 'support' ? 'bg-white text-primary shadow' : 'text-gray-400 hover:text-white'}`}
                >
                  Support
                </button>
                <button
                  onClick={() => setTopic('sales')}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${topic === 'sales' ? 'bg-white text-primary shadow' : 'text-gray-400 hover:text-white'}`}
                >
                  Sales
                </button>
              </div>

              <form className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input type="text" placeholder="First Name" className="w-full bg-primary border border-white/5 rounded-lg px-4 py-3 text-white focus:border-accent outline-none transition-colors" />
                  <input type="text" placeholder="Last Name" className="w-full bg-primary border border-white/5 rounded-lg px-4 py-3 text-white focus:border-accent outline-none transition-colors" />
                </div>
                <input type="email" placeholder="Email Address" className="w-full bg-primary border border-white/5 rounded-lg px-4 py-3 text-white focus:border-accent outline-none transition-colors" />

                {topic === 'support' ? (
                  <input type="text" placeholder="Order ID or Issue Type" className="w-full bg-primary border border-white/5 rounded-lg px-4 py-3 text-white focus:border-accent outline-none transition-colors" />
                ) : (
                  <select className="w-full bg-primary border border-white/5 rounded-lg px-4 py-3 text-white focus:border-accent outline-none transition-colors">
                    <option>Company Size: 1-10</option>
                    <option>Company Size: 10-50</option>
                    <option>Company Size: 50+</option>
                  </select>
                )}

                <textarea rows="4" placeholder="How can we help?" className="w-full bg-primary border border-white/5 rounded-lg px-4 py-3 text-white focus:border-accent outline-none transition-colors"></textarea>

                <button className="w-full py-4 rounded-xl bg-accent text-white font-bold hover:bg-indigo-600 transition-all shadow-lg hover:shadow-accent/25">
                  Send Message
                </button>
              </form>
            </div>

          </div>
        </div>

      </main>
      <Footer />
    </>
  );
};

export default ContactUs;
