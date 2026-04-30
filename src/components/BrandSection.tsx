import { Hammer } from "lucide-react";

export function BrandSection() {
  return (
    <div className="flex items-center gap-2 p-4">
      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-orange-400 flex items-center justify-center shadow-[0_0_20px_rgba(249,115,22,0.4)]">
        <Hammer className="w-6 h-6 text-white" />
      </div>
      <span className="text-xl font-bold tracking-tight text-foreground">
        PromptSmith <span className="text-primary">AI</span>
      </span>
    </div>
  );
}
