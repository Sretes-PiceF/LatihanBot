"use client";

import "@/app/globals.css";

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-slate-50 dark:bg-[#030303] p-6 font-sans">
      {/* 1. BACKGROUND ATMOSPHERE - Animated Blobs */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Glow Orange Utama */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-orange-500/20 rounded-full blur-[120px] animate-pulse" />

        {/* Dekorasi Aksen */}
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-orange-600/10 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-orange-400/10 rounded-full blur-[100px]" />
      </div>

      {/* 2. GRID OVERLAY (Memberikan kesan modern & techy) */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:60px_60px] [mask-image:radial-gradient(ellipse_50%_50%_at_50%_50%,#000_70%,transparent_100%)]" />

      {/* 3. CONTENT AREA */}
      <div className="relative z-10 flex flex-col items-center">
        {/* MASIVE 404 TEXT WITH LAYERED EFFECTS */}
        <div className="relative group select-none">
          {/* Layer 1: Outer Glow Shadow */}
          <div className="absolute inset-0 blur-[100px] bg-orange-500/30 scale-75 animate-pulse" />

          {/* Layer 2: Reflection / Ghost Text */}
          <span className="absolute -inset-1 flex items-center justify-center text-[15rem] md:text-[25rem] lg:text-[32rem] font-black text-white/5 dark:text-white/[0.02] blur-sm transition-transform duration-700 group-hover:scale-110">
            404
          </span>

          {/* Layer 3: Main Text (Gradient & Stroke) */}
          <h1 className="relative text-[12rem] md:text-[22rem] lg:text-[28rem] font-black leading-none tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-orange-300 via-orange-500 to-orange-800 drop-shadow-[0_20px_50px_rgba(249,115,22,0.3)]">
            404
          </h1>
        </div>

        {/* MESSAGES WITH TYPOGRAPHY FOCUS */}
        <div className="max-w-3xl space-y-4 -mt-6 md:-mt-12 text-center">
          <div className="inline-block px-4 py-1.5 mb-4 rounded-full border border-orange-500/20 bg-orange-500/5 backdrop-blur-md">
            <span className="text-xs md:text-sm font-bold tracking-[0.3em] uppercase text-orange-500">
              Error: Page Not Found
            </span>
          </div>

          <h2 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white tracking-tight italic">
            Halaman Hilang.
          </h2>

          <p className="text-base md:text-xl text-slate-500 dark:text-slate-400 max-w-lg mx-auto leading-relaxed font-light">
            Kami tidak dapat menemukan apa pun di sini. Mungkin halaman telah
            dipindahkan ke dimensi lain.
          </p>
        </div>
      </div>

      {/* 4. DECORATIVE SIDE TEXT (Optional - Looks like UI code) */}
      <div className="absolute bottom-10 left-10 hidden lg:block">
        <div className="text-[10px] font-mono text-slate-400/50 uppercase tracking-widest leading-relaxed">
          System_Status: 404
          <br />
          Location: Unknown_Path
          <br />
          Request: Failed
        </div>
      </div>

      <div className="absolute top-1/2 right-10 -translate-y-1/2 hidden lg:block pointer-events-none">
        <div
          className="vertical-text text-[10px] font-mono text-slate-400/30 uppercase tracking-[1em] rotate-180"
          style={{ writingMode: "vertical-rl" }}
        >
          Void Navigation System
        </div>
      </div>
    </div>
  );
}
