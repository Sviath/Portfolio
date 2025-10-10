"use client";
import { motion } from "framer-motion";

export default function Page() {
  return (
    <div className="bg-black text-white min-h-screen font-sans relative overflow-hidden">
      {/* Geometric shape overlays */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-gradient-to-br from-white/10 to-transparent rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-gradient-to-tr from-white/10 to-transparent rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <header className="flex justify-between items-center px-8 py-6 border-b border-zinc-800 relative z-10">
        <h1 className="font-bold text-xl tracking-wide">Alan Cisneros</h1>
        <nav className="flex gap-8 text-sm text-zinc-400">
          <a href="#projects" className="hover:text-white transition">Projects</a>
          <a href="#about" className="hover:text-white transition">About</a>
          <a href="#contact" className="hover:text-white transition">Contact</a>
        </nav>
      </header>

      {/* Hero */}
      <section className="text-center py-32 relative z-10">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-6xl md:text-7xl font-extrabold tracking-tight"
        >
          Simplicity
        </motion.h2>
        <p className="mt-6 text-zinc-400 max-w-xl mx-auto text-lg">
          is the ultimate sophistication
        </p>
      </section>

      {/* Projects / Grid */}
      <section id="projects" className="px-8 py-24 max-w-6xl mx-auto relative z-10">
        <h3 className="text-2xl font-semibold mb-12">Latest Work</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* AnyDesk project */}
          <a
            href="https://my.anydesk.com/v2"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative h-64 border border-zinc-800 rounded-2xl bg-gradient-to-br from-zinc-900 to-black flex flex-col items-center justify-center hover:border-white transition p-6 text-center"
          >
            <span className="text-lg font-semibold text-white group-hover:underline">
              My AnyDesk V2
            </span>
            <p className="mt-3 text-sm text-zinc-400 max-w-xs">
              Led UI redesign, translated platform into 16+ languages, and built new license
              management flows in React/Next.js. Helped migrate thousands of users to the new
              platform with a 50%+ traffic increase.
            </p>
            <div className="absolute inset-0 rounded-2xl bg-white/0 group-hover:bg-white/5 transition" />
          </a>

          {/* You can keep placeholder projects until you add more */}
          <div className="group relative h-64 border border-zinc-800 rounded-2xl bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center hover:border-white transition">
            <span className="text-zinc-500 group-hover:text-white transition">Coming Soon</span>
          </div>
          <div className="group relative h-64 border border-zinc-800 rounded-2xl bg-gradient-to-br from-zinc-900 to-black flex items-center justify-center hover:border-white transition">
            <span className="text-zinc-500 group-hover:text-white transition">Coming Soon</span>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="px-8 py-24 border-t border-zinc-800 text-center relative z-10">
        <h3 className="text-2xl font-semibold mb-6">About Me</h3>
        <p className="text-zinc-400 max-w-2xl mx-auto leading-relaxed">
          I’m a Software Engineer passionate about crafting minimal, functional, and bold designs.
          My focus is clean code, performance, and interfaces that make a statement.
        </p>
      </section>

      {/* Contact */}
      <section id="contact" className="px-8 py-24 border-t border-zinc-800 text-center relative z-10">
        <h3 className="text-2xl font-semibold mb-6">Let’s Connect</h3>
        <p className="text-zinc-400">Email me at <a href="mailto:you@example.com" className="underline">Sviathc@gmail.com</a></p>
      </section>

      {/* Footer */}
      <footer className="px-8 py-6 border-t border-zinc-800 text-center text-sm text-zinc-500 relative z-10">
        © {new Date().getFullYear()} Alan Cisneros. All rights reserved.
      </footer>
    </div>
  );
}
