"use client";

import { useState } from "react";
import { Copy, Check, TerminalSquare, Target, FlaskConical, ArrowRight, ClipboardCheck } from "lucide-react";
import { Phase } from "@/lib/types";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface PhaseCardProps {
  phase: Phase;
  index: number;
}

export function PhaseCard({ phase, index }: PhaseCardProps) {
  const [copiedMain, setCopiedMain] = useState(false);
  const [copiedVerification, setCopiedVerification] = useState(false);

  const handleCopy = (text: string, type: "main" | "verification") => {
    navigator.clipboard.writeText(text);
    if (type === "main") {
      setCopiedMain(true);
      setTimeout(() => setCopiedMain(false), 2000);
    } else {
      setCopiedVerification(true);
      setTimeout(() => setCopiedVerification(false), 2000);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
      className="bg-card/90 backdrop-blur-md border border-border/60 rounded-3xl p-6 md:p-8 shadow-xl hover:border-primary/40 transition-all group relative overflow-hidden flex flex-col"
    >
      <div className="absolute top-0 left-0 w-1.5 h-full bg-gradient-to-b from-primary/80 to-orange-300/40" />
      
      <div className="flex items-center gap-4 mb-6">
        <div className="flex shrink-0 items-center justify-center w-10 h-10 rounded-full bg-primary/10 border border-primary/20 text-primary font-bold text-lg shadow-[0_0_10px_rgba(249,115,22,0.2)]">
          {index + 1}
        </div>
        <h3 className="text-2xl font-extrabold text-foreground tracking-tight">{phase.title}</h3>
      </div>

      <div className="space-y-6 flex-1">
        {/* Goal */}
        <div className="bg-background/40 rounded-2xl p-5 border border-border/40">
          <div className="flex items-center gap-2 text-primary font-semibold mb-2 tracking-wide text-sm uppercase">
            <Target className="w-4 h-4" />
            <h4>Phase Goal</h4>
          </div>
          <p className="text-muted/90 text-base leading-relaxed">{phase.goal}</p>
        </div>

        {/* Main Prompt */}
        <div className="relative group/prompt">
          <div className="flex items-center gap-2 text-orange-400 font-semibold mb-3 tracking-wide text-sm uppercase">
            <TerminalSquare className="w-4 h-4" />
            <h4>Main Prompt</h4>
          </div>
          <div className="bg-[#0a0a0c] rounded-2xl p-5 font-mono text-sm text-foreground/90 border border-border/80 leading-relaxed relative shadow-inner">
            {phase.mainPrompt}
            <button
              onClick={() => handleCopy(phase.mainPrompt, "main")}
              className="absolute top-3 right-3 p-2 bg-card/60 hover:bg-card border border-border rounded-xl text-muted hover:text-foreground transition-all backdrop-blur-sm"
              title="Copy main prompt"
            >
              {copiedMain ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Acceptance Criteria */}
        <div className="pl-2">
          <div className="flex items-center gap-2 text-green-400 font-semibold mb-3 tracking-wide text-sm uppercase">
            <ClipboardCheck className="w-4 h-4" />
            <h4>Acceptance Criteria</h4>
          </div>
          <ul className="space-y-3">
            {phase.acceptanceCriteria.map((criteria, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-muted">
                <div className="w-1.5 h-1.5 rounded-full bg-green-500/60 mt-1.5 shrink-0" />
                <span className="leading-relaxed">{criteria}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verification Prompt */}
        <div className="relative">
          <div className="flex items-center gap-2 text-blue-400 font-semibold mb-3 tracking-wide text-sm uppercase">
            <FlaskConical className="w-4 h-4" />
            <h4>Verification Prompt</h4>
          </div>
          <div className="bg-[#0a0a0c]/80 rounded-2xl p-5 font-mono text-sm text-blue-100/70 border border-blue-900/30 leading-relaxed relative shadow-inner">
            {phase.verificationPrompt}
            <button
              onClick={() => handleCopy(phase.verificationPrompt, "verification")}
              className="absolute top-3 right-3 p-2 bg-card/60 hover:bg-card border border-border rounded-xl text-muted hover:text-foreground transition-all backdrop-blur-sm"
              title="Copy verification prompt"
            >
              {copiedVerification ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>

      {/* Next Prompt Suggestion */}
      <div className="mt-6 bg-primary/5 rounded-2xl p-5 border border-primary/10">
        <div className="flex items-center gap-2 text-primary font-semibold mb-2 text-sm tracking-wide uppercase">
          <ArrowRight className="w-4 h-4" />
          <h4>Next Step</h4>
        </div>
        <p className="text-sm text-muted/80 italic font-medium">"{phase.nextPrompt}"</p>
      </div>
    </motion.div>
  );
}
