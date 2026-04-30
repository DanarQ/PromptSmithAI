"use client";

import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 flex flex-col items-center text-center px-4 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-primary/10 blur-[150px] rounded-full pointer-events-none" />
      
      <motion.h1
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="text-6xl md:text-8xl font-black tracking-tight mb-8 max-w-5xl leading-[1.1] relative z-10 text-foreground"
      >
        Forge rough ideas into <br className="hidden md:block" />
        <span className="text-transparent bg-clip-text bg-gradient-to-br from-primary via-orange-400 to-yellow-500 drop-shadow-[0_0_30px_rgba(249,115,22,0.4)]">
          reliable AI workflows.
        </span>
      </motion.h1>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-muted/90 text-xl md:text-2xl max-w-3xl mb-12 relative z-10 leading-relaxed font-medium"
      >
        PromptSmith AI helps builders turn rough ideas into structured AI
        workflows with prompts, acceptance criteria, and verification steps.
      </motion.p>
    </section>
  );
}
