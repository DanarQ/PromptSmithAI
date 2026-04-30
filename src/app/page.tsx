"use client";

import { useState } from "react";
import { Hero } from "@/components/Hero";
import { BrandSection } from "@/components/BrandSection";
import { PromptBuilder } from "@/components/PromptBuilder";
import { ResultDisplay } from "@/components/ResultDisplay";
import { Footer } from "@/components/Footer";
import { WorkflowResponse, WorkflowRequest } from "@/lib/types";

export default function Home() {
  const [result, setResult] = useState<WorkflowResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async (formData: WorkflowRequest) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const res = await fetch("/api/generate-workflow", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.error || "Failed to generate workflow");
      }

      setResult(data);
      
      // Scroll to result after a short delay
      setTimeout(() => {
        window.scrollTo({
          top: window.innerHeight * 0.8,
          behavior: 'smooth'
        });
      }, 100);

    } catch (err: any) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col font-sans selection:bg-primary/30 text-foreground overflow-x-hidden">
      {/* Header */}
      <header className="w-full max-w-7xl mx-auto px-4 py-6 flex items-center justify-between z-10 relative">
        <BrandSection />
        <a 
          href="https://github.com/google/generative-ai" 
          target="_blank" 
          rel="noreferrer"
          className="text-sm font-medium text-muted hover:text-primary transition-colors flex items-center gap-2"
        >
          Powered by Gemini
        </a>
      </header>

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 pb-24 relative z-10">
        <Hero />
        
        <div className="mt-8">
          <PromptBuilder onGenerate={handleGenerate} isLoading={isLoading} />
        </div>

        {error && (
          <div className="max-w-3xl mx-auto mt-8 p-4 bg-red-500/10 border border-red-500/20 text-red-400 rounded-xl text-center shadow-[0_0_20px_rgba(239,68,68,0.1)]">
            <p className="font-bold mb-1">Error Generating Workflow</p>
            <p className="text-sm">{error}</p>
          </div>
        )}

        {result && <ResultDisplay data={result} />}
      </main>

      <Footer />
      
      {/* Background ambient light */}
      <div className="fixed top-[20%] right-[-10%] w-[600px] h-[600px] bg-orange-600/10 blur-[150px] rounded-full pointer-events-none z-0" />
    </div>
  );
}
