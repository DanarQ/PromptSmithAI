"use client";

import { useState } from "react";
import { WorkflowRequest } from "@/lib/types";
import { SAMPLE_IDEA } from "@/lib/sample-data";
import { Loader2, Wand2, Sparkles, Settings2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface PromptBuilderProps {
  onGenerate: (data: WorkflowRequest) => void;
  isLoading: boolean;
}

export function PromptBuilder({ onGenerate, isLoading }: PromptBuilderProps) {
  const [formData, setFormData] = useState<WorkflowRequest>({
    projectIdea: "",
    targetTool: "ChatGPT",
    workflowType: "Full Project Build",
    techStack: "",
    skillLevel: "Intermediate",
    timeline: "",
    constraints: "",
  });

  const [showAdvanced, setShowAdvanced] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSample = () => {
    setFormData((prev) => ({
      ...prev,
      projectIdea: SAMPLE_IDEA,
      targetTool: "ChatGPT",
      workflowType: "Full Project Build",
      techStack: "Next.js, Express, Prisma, PostgreSQL",
      timeline: "2 weeks",
      constraints: "Deployable to Vercel, simple UI",
    }));
    setShowAdvanced(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.projectIdea) return;
    onGenerate(formData);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
      className="w-full max-w-4xl mx-auto bg-card/80 backdrop-blur-xl border border-border/50 rounded-3xl shadow-2xl overflow-hidden relative"
    >
      {/* Top subtle gradient line */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-primary/80 to-transparent opacity-70" />

      <div className="p-6 md:p-10">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 mb-8">
          <div>
            <h2 className="text-3xl font-extrabold tracking-tight text-foreground flex items-center gap-2">
              Build Workflow
            </h2>
            <p className="text-sm text-muted mt-1.5">
              Describe your idea and configure the AI parameters
            </p>
          </div>
          <button
            type="button"
            onClick={handleSample}
            disabled={isLoading}
            className="text-sm font-medium flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary transition-all disabled:opacity-50"
          >
            <Sparkles className="w-4 h-4" />
            Try Sample
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Main Idea Input */}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-foreground flex items-center gap-2">
              Rough Project Idea
              <span className="text-red-400">*</span>
            </label>
            <textarea
              name="projectIdea"
              required
              disabled={isLoading}
              value={formData.projectIdea}
              onChange={handleChange}
              placeholder="e.g. I want to build a SaaS dashboard for tracking gym memberships..."
              className="w-full min-h-[140px] bg-background/50 border border-border rounded-2xl p-5 text-foreground placeholder:text-muted/60 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all resize-y disabled:opacity-50 text-base leading-relaxed"
            />
          </div>

          {/* Advanced Settings Toggle */}
          <div>
            <button
              type="button"
              onClick={() => setShowAdvanced(!showAdvanced)}
              className="flex items-center gap-2 text-sm font-medium text-muted hover:text-foreground transition-colors"
            >
              <Settings2 className="w-4 h-4" />
              {showAdvanced ? "Hide Configuration" : "Show Configuration"}
            </button>
          </div>

          <AnimatePresence>
            {showAdvanced && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6 pt-4 pb-2">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Target AI Tool</label>
                    <select
                      name="targetTool"
                      disabled={isLoading}
                      value={formData.targetTool}
                      onChange={handleChange}
                      className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all disabled:opacity-50"
                    >
                      <option>ChatGPT</option>
                      <option>Claude</option>
                      <option>Gemini</option>
                      <option>Codex</option>
                      <option>Image AI</option>
                      <option>Business AI</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Workflow Type</label>
                    <select
                      name="workflowType"
                      disabled={isLoading}
                      value={formData.workflowType}
                      onChange={handleChange}
                      className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all disabled:opacity-50"
                    >
                      <option>Full Project Build</option>
                      <option>Coding Task</option>
                      <option>Debugging Workflow</option>
                      <option>Image Prompt Workflow</option>
                      <option>Business Analysis Workflow</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Tech Stack</label>
                    <input
                      type="text"
                      name="techStack"
                      disabled={isLoading}
                      value={formData.techStack}
                      onChange={handleChange}
                      placeholder="e.g. Next.js, Tailwind..."
                      className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all disabled:opacity-50"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Your Skill Level</label>
                    <select
                      name="skillLevel"
                      disabled={isLoading}
                      value={formData.skillLevel}
                      onChange={handleChange}
                      className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all disabled:opacity-50"
                    >
                      <option>Beginner</option>
                      <option>Junior Developer</option>
                      <option>Intermediate</option>
                      <option>Advanced</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-foreground/80">Timeline</label>
                    <input
                      type="text"
                      name="timeline"
                      disabled={isLoading}
                      value={formData.timeline}
                      onChange={handleChange}
                      placeholder="e.g. 1 weekend, 2 weeks..."
                      className="w-full bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all disabled:opacity-50"
                    />
                  </div>
                  
                  <div className="space-y-2 md:col-span-2">
                    <label className="text-sm font-medium text-foreground/80">Constraints</label>
                    <textarea
                      name="constraints"
                      disabled={isLoading}
                      value={formData.constraints}
                      onChange={handleChange}
                      placeholder="e.g. Avoid complex DB, must be free tier..."
                      className="w-full min-h-[80px] bg-background/50 border border-border rounded-xl px-4 py-3 text-foreground placeholder:text-muted/50 focus:outline-none focus:ring-2 focus:ring-primary/40 focus:border-primary/50 transition-all resize-y disabled:opacity-50"
                    />
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Submit Button */}
          <div className="pt-4">
            <button
              type="submit"
              disabled={isLoading || !formData.projectIdea}
              className={cn(
                "w-full py-4 rounded-2xl font-bold text-lg flex items-center justify-center gap-3 transition-all duration-300",
                isLoading
                  ? "bg-primary/50 text-white/80 cursor-not-allowed shadow-[0_0_15px_rgba(249,115,22,0.2)]"
                  : "bg-primary hover:bg-primary-hover text-white shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_35px_rgba(249,115,22,0.5)] hover:-translate-y-0.5"
              )}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-6 h-6 animate-spin" />
                  Generating Roadmap...
                </>
              ) : (
                <>
                  <Wand2 className="w-6 h-6" />
                  Generate AI Workflow
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
