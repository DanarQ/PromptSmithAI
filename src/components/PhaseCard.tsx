"use client";

import { useState } from "react";
import { Copy, Check, TerminalSquare, Target, FlaskConical, ArrowRight } from "lucide-react";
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
      className="bg-card border border-border rounded-2xl p-6 shadow-sm hover:border-primary/50 hover:shadow-[0_0_15px_rgba(249,115,22,0.1)] transition-all group relative overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-1 h-full bg-primary/80" />
      
      <div className="flex items-center gap-3 mb-4">
        <div className="flex items-center justify-center w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm">
          {index + 1}
        </div>
        <h3 className="text-xl font-bold text-foreground">{phase.title}</h3>
      </div>

      <div className="space-y-6">
        {/* Goal */}
        <div className="bg-background/50 rounded-xl p-4 border border-border/50">
          <div className="flex items-center gap-2 text-primary font-medium mb-2">
            <Target className="w-4 h-4" />
            <h4>Goal</h4>
          </div>
          <p className="text-muted text-sm leading-relaxed">{phase.goal}</p>
        </div>

        {/* Main Prompt */}
        <div className="relative group/prompt">
          <div className="flex items-center gap-2 text-primary font-medium mb-2">
            <TerminalSquare className="w-4 h-4" />
            <h4>Main Prompt</h4>
          </div>
          <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-foreground/90 border border-border/50 leading-relaxed relative">
            {phase.mainPrompt}
            <button
              onClick={() => handleCopy(phase.mainPrompt, "main")}
              className="absolute top-3 right-3 p-2 bg-card/80 hover:bg-card border border-border rounded-lg text-muted hover:text-foreground transition-colors"
              title="Copy main prompt"
            >
              {copiedMain ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Acceptance Criteria */}
        <div>
          <div className="flex items-center gap-2 text-foreground font-medium mb-3">
            <Check className="w-4 h-4 text-green-500" />
            <h4>Acceptance Criteria</h4>
          </div>
          <ul className="space-y-2">
            {phase.acceptanceCriteria.map((criteria, i) => (
              <li key={i} className="flex items-start gap-2 text-sm text-muted">
                <div className="w-1.5 h-1.5 rounded-full bg-primary/50 mt-1.5 shrink-0" />
                <span>{criteria}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Verification Prompt */}
        <div className="relative">
          <div className="flex items-center gap-2 text-blue-400 font-medium mb-2">
            <FlaskConical className="w-4 h-4" />
            <h4>Verification Prompt</h4>
          </div>
          <div className="bg-black/40 rounded-xl p-4 font-mono text-sm text-foreground/90 border border-border/50 leading-relaxed relative">
            {phase.verificationPrompt}
            <button
              onClick={() => handleCopy(phase.verificationPrompt, "verification")}
              className="absolute top-3 right-3 p-2 bg-card/80 hover:bg-card border border-border rounded-lg text-muted hover:text-foreground transition-colors"
              title="Copy verification prompt"
            >
              {copiedVerification ? <Check className="w-4 h-4 text-green-500" /> : <Copy className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Next Prompt */}
        <div className="bg-primary/5 rounded-xl p-4 border border-primary/20">
          <div className="flex items-center gap-2 text-primary font-medium mb-2">
            <ArrowRight className="w-4 h-4" />
            <h4>Next Step Suggestion</h4>
          </div>
          <p className="text-sm text-muted/90 italic">"{phase.nextPrompt}"</p>
        </div>
      </div>
    </motion.div>
  );
}
