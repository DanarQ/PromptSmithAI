"use client";

import { useState } from "react";
import { WorkflowRequest } from "@/lib/types";
import { SAMPLE_IDEA } from "@/lib/sample-data";
import { Loader2, Wand2, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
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
    constraints: ""
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSample = () => {
    setFormData(prev => ({
      ...prev,
      projectIdea: SAMPLE_IDEA,
      techStack: "Next.js, Express, Prisma, PostgreSQL",
      timeline: "2 weeks",
      constraints: "Deployable to Vercel, simple UI"
    }));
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
      transition={{ duration: 0.5, delay: 0.3 }}
      className="w-full max-w-3xl mx-auto bg-card border border-border rounded-2xl shadow-xl overflow-hidden relative"
    >
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-400 to-primary" />
      
      <div className="p-6 sm:p-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <h2 className="text-2xl font-bold text-foreground">Build Workflow</h2>
            <p className="text-sm text-muted mt-1">Configure your AI prompt sequence</p>
          </div>
          <button
            type="button"
            onClick={handleSample}
            className="text-sm flex items-center gap-2 px-4 py-2 rounded-xl bg-secondary hover:bg-secondary/80 border border-border text-foreground transition-colors w-fit"
          >
            <Sparkles className="w-4 h-4 text-yellow-500" />
            Use Sample Idea
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Project Idea */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Rough Project Idea *</label>
            <textarea
              name="projectIdea"
              required
              value={formData.projectIdea}
              onChange={handleChange}
              placeholder="Describe what you want to build..."
              className="w-full min-h-[120px] bg-background border border-border rounded-xl p-4 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-y"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Target Tool */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Target AI Tool</label>
              <select
                name="targetTool"
                value={formData.targetTool}
                onChange={handleChange}
                className="w-full bg-background border border-border rounded-xl p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option>ChatGPT</option>
                <option>Claude</option>
                <option>Gemini</option>
                <option>Codex</option>
                <option>Image AI</option>
                <option>Business AI</option>
              </select>
            </div>

            {/* Workflow Type */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Workflow Type</label>
              <select
                name="workflowType"
                value={formData.workflowType}
                onChange={handleChange}
                className="w-full bg-background border border-border rounded-xl p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option>Full Project Build</option>
                <option>Coding Task</option>
                <option>Debugging Workflow</option>
                <option>Image Prompt Workflow</option>
                <option>Business Analysis Workflow</option>
              </select>
            </div>

            {/* Tech Stack */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Tech Stack (Optional)</label>
              <input
                type="text"
                name="techStack"
                value={formData.techStack}
                onChange={handleChange}
                placeholder="e.g. Next.js, Tailwind..."
                className="w-full bg-background border border-border rounded-xl p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>

            {/* Skill Level */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Your Skill Level</label>
              <select
                name="skillLevel"
                value={formData.skillLevel}
                onChange={handleChange}
                className="w-full bg-background border border-border rounded-xl p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option>Beginner</option>
                <option>Junior Developer</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            {/* Timeline */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Timeline (Optional)</label>
              <input
                type="text"
                name="timeline"
                value={formData.timeline}
                onChange={handleChange}
                placeholder="e.g. 1 weekend, 2 weeks..."
                className="w-full bg-background border border-border rounded-xl p-3 text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>

          {/* Constraints */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-foreground">Constraints (Optional)</label>
            <textarea
              name="constraints"
              value={formData.constraints}
              onChange={handleChange}
              placeholder="e.g. Avoid complex DB, must be free tier..."
              className="w-full min-h-[80px] bg-background border border-border rounded-xl p-4 text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-y"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading || !formData.projectIdea}
            className="w-full py-4 rounded-xl bg-primary hover:bg-primary-hover text-white font-bold text-lg flex items-center justify-center gap-2 transition-all disabled:opacity-70 disabled:cursor-not-allowed shadow-[0_0_20px_rgba(249,115,22,0.3)] hover:shadow-[0_0_30px_rgba(249,115,22,0.5)]"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Workflow...
              </>
            ) : (
              <>
                <Wand2 className="w-5 h-5" />
                Generate Workflow
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
}
