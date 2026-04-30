"use client";

import { WorkflowResponse } from "@/lib/types";
import { PhaseCard } from "./PhaseCard";
import { AlertTriangle, Lightbulb, ShieldCheck, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

interface ResultDisplayProps {
  data: WorkflowResponse | null;
}

export function ResultDisplay({ data }: ResultDisplayProps) {
  if (!data) return null;

  return (
    <div className="w-full max-w-5xl mx-auto mt-16 space-y-16">
      {/* Overview Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl p-8 shadow-lg hover:shadow-xl hover:border-border transition-all"
        >
          <div className="flex items-center gap-3 text-foreground font-bold text-xl mb-4">
            <div className="p-2 bg-yellow-500/10 rounded-xl text-yellow-500">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h2>Project Summary</h2>
          </div>
          <p className="text-muted/90 text-base leading-relaxed">{data.projectSummary}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card/80 backdrop-blur-sm border border-border/50 rounded-3xl p-8 shadow-lg hover:shadow-xl hover:border-border transition-all"
        >
          <div className="flex items-center gap-3 text-foreground font-bold text-xl mb-4">
            <div className="p-2 bg-green-500/10 rounded-xl text-green-500">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h2>Recommended Approach</h2>
          </div>
          <p className="text-muted/90 text-base leading-relaxed">{data.recommendedApproach}</p>
        </motion.div>
      </div>

      {/* Phases Section */}
      <div className="pt-8">
        <div className="flex flex-col items-center mb-12 text-center">
          <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-4 shadow-[0_0_20px_rgba(249,115,22,0.15)]">
            <Sparkles className="w-6 h-6 text-primary" />
          </div>
          <h2 className="text-4xl font-extrabold tracking-tight text-foreground mb-4">Workflow Roadmap</h2>
          <p className="text-muted max-w-2xl text-lg">
            Follow these phases sequentially to implement your project using AI. 
            Copy the prompts and paste them into your tool of choice.
          </p>
        </div>
        
        <div className="space-y-10 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-[39px] top-10 bottom-10 w-0.5 bg-gradient-to-b from-primary via-orange-400 to-transparent hidden md:block opacity-30" />
          
          {data.phases.map((phase, i) => (
            <div key={i} className="relative z-10 md:pl-20">
              {/* Node on the line */}
              <div className="absolute left-8 top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary shadow-[0_0_10px_rgba(249,115,22,0.5)] hidden md:block" />
              <PhaseCard phase={phase} index={i} />
            </div>
          ))}
        </div>
      </div>

      {/* Footer / Risks Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-12 border-t border-border/40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-red-950/20 border border-red-900/30 rounded-3xl p-8"
        >
          <div className="flex items-center gap-3 text-red-400 font-bold text-xl mb-6">
            <div className="p-2 bg-red-500/10 rounded-xl">
              <AlertTriangle className="w-6 h-6" />
            </div>
            <h2>Potential Risks</h2>
          </div>
          <ul className="space-y-4">
            {data.risks.map((risk, i) => (
              <li key={i} className="flex items-start gap-3 text-base text-red-200/70">
                <span className="text-red-500 mt-0.5">•</span>
                <span className="leading-relaxed">{risk}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-card/40 border border-border/30 rounded-3xl p-8"
        >
          <div className="flex items-center gap-3 text-foreground font-bold text-xl mb-4">
            <div className="p-2 bg-primary/10 rounded-xl text-primary">
              <Lightbulb className="w-6 h-6" />
            </div>
            <h2>Final Advice</h2>
          </div>
          <p className="text-muted/90 text-base leading-relaxed">{data.finalAdvice}</p>
        </motion.div>
      </div>
    </div>
  );
}
