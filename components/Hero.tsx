import React from 'react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] opacity-20 bg-indigo-500 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-700 bg-slate-800/50 backdrop-blur-sm text-sm text-slate-300 mb-8"
        >
          <span className="flex h-2 w-2 rounded-full bg-indigo-500 animate-pulse"></span>
          v2.0 is now live. <a href="#" className="text-indigo-400 hover:text-indigo-300 font-medium">Read the announcement &rarr;</a>
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-8 text-white"
        >
          Build faster with <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-purple-500">intelligent workflows</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-slate-400 mb-10"
        >
          NexaSaaS provides developers and teams with the ultimate platform to ship products, manage resources, and scale infinitely without the operational headache.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a href="#" className="w-full sm:w-auto px-8 py-3 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white font-medium text-lg transition-all shadow-[0_0_20px_rgba(99,102,241,0.4)]">Start Free Trial</a>
          <a href="#" className="w-full sm:w-auto px-8 py-3 rounded-lg border border-slate-700 bg-slate-800/50 hover:bg-slate-800 text-white font-medium text-lg backdrop-blur-sm transition-all">Book a Demo</a>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 relative mx-auto max-w-5xl"
        >
          <div className="rounded-xl border border-slate-800 bg-slate-900 shadow-2xl overflow-hidden relative z-10">
            <div className="border-b border-slate-800 bg-slate-950 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
            </div>
            <div className="aspect-[16/9] bg-gradient-to-br from-slate-900 to-slate-950 p-8 flex items-center justify-center">
              <p className="text-slate-600 font-mono text-sm">[ Dashboard Interface Visualization ]</p>
            </div>
          </div>
          <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-xl blur-lg opacity-30 z-0"></div>
        </motion.div>
      </div>
    </div>
  );
}