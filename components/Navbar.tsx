"use client";

import Image from "next/image";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

        <div className="flex items-center gap-3">

          <Image
            src="/logo-destine.jpeg"
            alt="Destine Broker"
            width={80}
            height={80}
            className="h-10 w-auto"
            priority
          />

          <div>
            <h1 className="font-bold text-lg text-blue-700 leading-tight">
              Ovidiu Asafte
            </h1>

            <p className="text-xs text-slate-500 leading-tight">
              Destine Broker de Asigurare și Reasigurare
            </p>
          </div>

        </div>

        <nav className="hidden md:flex gap-8">
          <a href="#servicii">Servicii</a>
          <a href="#avantaje">Avantaje</a>
          <a href="#contact">Contact</a>
        </nav>

        <button className="bg-blue-600 text-white px-5 py-3 rounded-xl">
          Solicită ofertă
        </button>

      </div>
    </header>
  );
}