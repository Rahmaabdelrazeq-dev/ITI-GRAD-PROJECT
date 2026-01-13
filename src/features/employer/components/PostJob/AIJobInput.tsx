import React, { useState } from "react";
import { Sparkles, ArrowRight, Loader2 } from "lucide-react";

interface AIJobInputProps {
  onGenerate: (description: string) => Promise<void>;
  isGenerating: boolean;
}

export const AIJobInput: React.FC<AIJobInputProps> = ({
  onGenerate,
  isGenerating,
}) => {
  const [input, setInput] = useState("");

  const handleGenerate = async () => {
    if (!input.trim() || isGenerating) return;
    await onGenerate(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleGenerate();
    }
  };

  return (
    <div className="relative group w-full max-w-4xl mx-auto mb-8 animate-in fade-in slide-in-from-top-4 duration-700">
      {/* Glow Effect - Red/Gray Gradient */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-red-500 to-gray-600 rounded-xl opacity-20 group-hover:opacity-40 transition duration-500 blur-md"></div>
      
      <div className="relative flex items-center bg-white rounded-xl p-1 shadow-lg ring-1 ring-gray-900/5">
        <div className="pl-4 text-red-700">
          <Sparkles size={20} />
        </div>
        
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe the job position... (e.g. 'Senior React Dev, remote, $120k-$150k, 5 years exp')"
          className="w-full bg-transparent border-none outline-none focus:outline-none focus:ring-0 focus:border-transparent text-gray-900 placeholder-gray-400 text-base py-3 px-4"
          disabled={isGenerating}
        />

        <button
          onClick={handleGenerate}
          disabled={!input.trim() || isGenerating}
          className={`flex items-center gap-2 px-4 py-2 m-1 rounded-lg text-sm font-medium transition-all duration-200
            ${
              input.trim() && !isGenerating
                ? "bg-red-700 text-white shadow-md hover:bg-red-800 disabled:opacity-50"
                : "bg-gray-100 text-gray-400 cursor-not-allowed"
            }`}
        >
          {isGenerating ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              <span>Generating...</span>
            </>
          ) : (
            <>
              <span>Generate</span>
              <ArrowRight size={16} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};
