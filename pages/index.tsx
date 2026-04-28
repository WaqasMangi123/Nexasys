import React from 'react';
import Head from 'next/head';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Pricing from '../components/Pricing';
import Cta from '../components/Cta';

export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 font-sans antialiased selection:bg-indigo-500 selection:text-white">
      <Head>
        <title>NexaSaaS - Elevate Your Workflow</title>
        <meta name="description" content="NexaSaaS provides developers and teams with the ultimate platform to ship products, manage resources, and scale infinitely." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <Navbar />

      <main>
        <Hero />
        <Features />
        <Pricing />
        <Cta />
      </main>

      <footer className="bg-slate-950 border-t border-slate-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm text-slate-500">&copy; 2024 NexaSaaS Inc. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}
