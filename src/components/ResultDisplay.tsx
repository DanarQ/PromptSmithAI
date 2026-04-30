"use client";

import { WorkflowResponse } from "@/lib/types";
import { PhaseCard } from "./PhaseCard";
import { AlertTriangle, Lightbulb, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

interface ResultDisplayProps {
  data: WorkflowResponse | null;
}

export function ResultDisplay({ data }: ResultDisplayProps) {
  if (!data) return null;

  return (
    <div className="w-full max-w-5xl mx-auto mt-16 space-y-12">
      {/* Overview Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 text-foreground font-bold text-lg mb-3">
            <Lightbulb className="w-5 h-5 text-yellow-500" />
            <h2>Project Summary</h2>
          </div>
          <p className="text-muted text-sm leading-relaxed">{data.projectSummary}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-card border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 text-foreground font-bold text-lg mb-3">
            <ShieldCheck className="w-5 h-5 text-green-500" />
            <h2>Recommended Approach</h2>
          </div>
          <p className="text-muted text-sm leading-relaxed">{data.recommendedApproach}</p>
        </motion.div>
      </div>

      {/* Phases Section */}
      <div>
        <div className="flex items-center gap-3 mb-8">
          <div className="h-px bg-border flex-1" />
          <h2 className="text-2xl font-bold tracking-tight text-foreground">Workflow Phases</h2>
          <div className="h-px bg-border flex-1" />
        </div>
        
        <div className="space-y-8 relative">
          {/* Vertical connecting line */}
          <div className="absolute left-4 top-10 bottom-10 w-0.5 bg-border hidden md:block" />
          
          {data.phases.map((phase, i) => (
            <div key={i} className="relative z-10 md:pl-12">
              <PhaseCard phase={phase} index={i} />
            </div>
          ))}
        </div>
      </div>

      {/* Footer / Risks Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card/50 border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 text-red-400 font-bold text-lg mb-3">
            <AlertTriangle className="w-5 h-5" />
            <h2>Potential Risks</h2>
          </div>
          <ul className="space-y-2">
            {data.risks.map((risk, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted">
                <span className="text-red-400/50 mt-0.5">•</span>
                <span>{risk}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-card/50 border border-border rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 text-primary font-bold text-lg mb-3">
            <Lightbulb className="w-5 h-5" />
            <h2>Final Advice</h2>
          </div>
          <p className="text-muted text-sm leading-relaxed">{data.finalAdvice}</p>
        </motion.div>
      </div>
    </div>
  );
}
