"use client";

import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white flex items-center">
      <div className="max-w-7xl mx-auto px-6">

        <motion.h1
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-6xl md:text-7xl font-black"
        >
          Asigurări rapide.
          <span className="block text-blue-400">
            Consultanță profesionistă.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-xl text-slate-300 max-w-2xl"
        >
          Comparăm ofertele principalilor asiguratori și găsim
          cea mai bună soluție pentru tine și familia ta.
        </motion.p>

        <div className="mt-10 flex gap-4">
          <button className="bg-blue-600 px-8 py-4 rounded-xl">
            Solicită ofertă
          </button>

          <button className="border border-white/20 px-8 py-4 rounded-xl">
            Vezi servicii
          </button>
        </div>

      </div>
    </section>
  );
}