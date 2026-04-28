import React from 'react';
import { motion } from 'framer-motion';

export default function Cta() {
  return (
    <div className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/20"></div>
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
      >
        <h2 className="text-3xl font-bold tracking-tight sm:text-4xl mb-6 text-white">Ready to transform your workflow?</h2>
        <p className="text-xl text-slate-300 mb-10">Join thousands of companies building the future on NexaSaaS.</p>
        <a href="#" className="inline-flex items-center justify-center px-8 py-4 text-lg font-medium rounded-xl text-slate-950 bg-white hover:bg-slate-100 transition-colors shadow-xl">
          Get Started for Free
        </a>
      </motion.div>
    </div>
  );
}
