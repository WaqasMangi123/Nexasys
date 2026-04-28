import React from 'react';
import { motion } from 'framer-motion';

const CheckIcon = () => (
  <svg className="w-5 h-5 text-green-500 mr-3 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
  </svg>
);

export default function Pricing() {
  return (
    <div id="pricing" className="py-24 bg-slate-950 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">Simple, transparent pricing</h2>
          <p className="mt-4 text-lg text-slate-400">No hidden fees. Cancel anytime.</p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-8 flex flex-col"
          >
            <h3 className="text-lg font-medium text-slate-300">Starter</h3>
            <p className="mt-4 text-4xl font-bold text-white">$19<span className="text-lg text-slate-500 font-medium">/mo</span></p>
            <p className="mt-4 text-sm text-slate-400">Perfect for indie hackers and small projects.</p>
            <ul className="mt-8 space-y-4 flex-1">
              <li className="flex items-center text-slate-300"><CheckIcon /> Up to 5 users</li>
              <li className="flex items-center text-slate-300"><CheckIcon /> Basic analytics</li>
            </ul>
            <a href="#" className="mt-8 w-full block text-center px-4 py-2 border border-slate-700 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors">Get Starter</a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="rounded-2xl border border-indigo-500 bg-slate-900 p-8 flex flex-col relative transform md:-translate-y-4 shadow-[0_0_30px_rgba(99,102,241,0.15)]"
          >
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-indigo-500 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
              Most Popular
            </div>
            <h3 className="text-lg font-medium text-indigo-400">Professional</h3>
            <p className="mt-4 text-4xl font-bold text-white">$49<span className="text-lg text-slate-500 font-medium">/mo</span></p>
            <p className="mt-4 text-sm text-slate-400">For growing teams that need more power.</p>
            <ul className="mt-8 space-y-4 flex-1">
              <li className="flex items-center text-white"><CheckIcon /> Up to 20 users</li>
              <li className="flex items-center text-white"><CheckIcon /> Advanced analytics</li>
              <li className="flex items-center text-white"><CheckIcon /> Priority support</li>
            </ul>
            <a href="#" className="mt-8 w-full block text-center px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg font-medium transition-colors shadow-[0_0_15px_rgba(99,102,241,0.3)]">
              Start Free Trial
            </a>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="rounded-2xl border border-slate-800 bg-slate-900 p-8 flex flex-col"
          >
            <h3 className="text-lg font-medium text-slate-300">Enterprise</h3>
            <p className="mt-4 text-4xl font-bold text-white">$199<span className="text-lg text-slate-500 font-medium">/mo</span></p>
            <p className="mt-4 text-sm text-slate-400">For large scale organizations.</p>
            <ul className="mt-8 space-y-4 flex-1">
              <li className="flex items-center text-slate-300"><CheckIcon /> Unlimited users</li>
              <li className="flex items-center text-slate-300"><CheckIcon /> Custom reporting</li>
            </ul>
            <a href="#" className="mt-8 w-full block text-center px-4 py-2 border border-slate-700 hover:bg-slate-800 text-white rounded-lg font-medium transition-colors">Contact Sales</a>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
