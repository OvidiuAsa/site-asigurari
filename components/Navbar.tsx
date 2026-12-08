"use client";

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur border-b border-slate-200">
      <div className="max-w-7xl mx-auto h-20 px-6 flex items-center justify-between">

        <div className="text-2xl font-black text-blue-600">
          INSUREPRO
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
