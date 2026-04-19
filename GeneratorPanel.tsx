import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Sparkles, Film, Clock, X, Zap } from "lucide-react";
import type { Template } from "../App";

interface GeneratorPanelProps {
  onGenerate: (prompt: string, model: "sora" | "sora2", duration: number) => void;
  isGenerating: boolean;
  selectedTemplate: Template | null;
  onClearTemplate: () => void;
}

export function GeneratorPanel({ onGenerate, isGenerating, selectedTemplate, onClearTemplate }: GeneratorPanelProps) {
  const [prompt, setPrompt] = useState("");
  const [model, setModel] = useState<"sora" | "sora2">("sora2");
  const [duration, setDuration] = useState(15);

  const handleGenerate = () => {
    if (prompt.trim() || selectedTemplate) {
      onGenerate(prompt || selectedTemplate?.prompt || "", model, duration);
    }
  };

  const handleUseTemplatePrompt = () => {
    if (selectedTemplate) {
      setPrompt(selectedTemplate.prompt);
      setDuration(selectedTemplate.duration);
    }
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
      <div className="flex items-center gap-2 mb-6">
        <Sparkles className="w-5 h-5 text-violet-400" />
        <h2 className="text-lg font-semibold text-white">Create Your Video</h2>
      </div>

      {/* Template Selection */}
      {selectedTemplate && (
        <div className="mb-4 p-4 rounded-xl bg-violet-500/10 border border-violet-500/30">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm text-violet-400 font-medium">Using Template</p>
              <p className="text-white font-semibold">{selectedTemplate.name}</p>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">{selectedTemplate.prompt}</p>
            </div>
            <div className="flex gap-2">
              <button
                onClick={handleUseTemplatePrompt}
                className="text-xs px-2 py-1 rounded bg-violet-500/20 text-violet-400 hover:bg-violet-500/30"
              >
                Use Prompt
              </button>
              <button
                onClick={onClearTemplate}
                className="p-1 rounded hover:bg-slate-700 text-slate-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Model Selection */}
      <div className="mb-4">
        <label className="text-sm font-medium text-slate-300 mb-2 block">AI Model</label>
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={() => setModel("sora")}
            className={`p-4 rounded-xl border-2 transition-all duration-200 ${
              model === "sora"
                ? "border-violet-500 bg-violet-500/10"
                : "border-slate-700 hover:border-slate-600"
            }`}
          >
            <div className="flex items-center gap-2 mb-1">
              <Film className="w-4 h-4 text-violet-400" />
              <span className="font-semibold text-white">Sora</span>
            </div>
            <p className="text-xs text-slate-400">Original model</p>
          </button>
          <button
            onClick={() => setModel("sora2")}
            className={`p-4 rounded-xl border-2 transition-all duration-200 relative overflow-hidden ${
              model === "sora2"
                ? "border-fuchsia-500 bg-fuchsia-500/10"
                : "border-slate-700 hover:border-slate-600"
            }`}
          >
            <div className="absolute top-0 right-0 px-2 py-0.5 bg-fuchsia-500 text-white text-xs font-bold">
              NEW
            </div>
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-4 h-4 text-fuchsia-400" />
              <span className="font-semibold text-white">Sora 2</span>
            </div>
            <p className="text-xs text-slate-400">Enhanced quality</p>
          </button>
        </div>
      </div>

      {/* Prompt Input */}
      <div className="mb-4">
        <label className="text-sm font-medium text-slate-300 mb-2 block">Video Prompt</label>
        <Textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="Describe your video in detail... The more specific, the better the result."
          className="bg-slate-800 border-slate-700 text-white placeholder-slate-500 min-h-32 resize-none focus:border-violet-500 focus:ring-violet-500/20"
        />
        <p className="text-xs text-slate-500 mt-2">
          {prompt.length} characters • Be descriptive for best results
        </p>
      </div>

      {/* Duration Slider */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <label className="text-sm font-medium text-slate-300 flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Duration
          </label>
          <span className="text-lg font-bold text-white">{duration}s</span>
        </div>
        <input
          type="range"
          min="5"
          max="120"
          value={duration}
          onChange={(e) => setDuration(Number(e.target.value))}
          className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-violet-500"
        />
        <div className="flex justify-between text-xs text-slate-500 mt-1">
          <span>5s</span>
          <span>60s</span>
          <span>120s</span>
        </div>
      </div>

      {/* Generate Button */}
      <Button
        onClick={handleGenerate}
        disabled={isGenerating || (!prompt.trim() && !selectedTemplate)}
        className="w-full py-6 text-lg font-semibold bg-gradient-to-r from-violet-500 to-fuchsia-500 hover:from-violet-600 hover:to-fuchsia-600 disabled:from-slate-600 disabled:to-slate-600 transition-all duration-300"
      >
        {isGenerating ? (
          <div className="flex items-center gap-3">
            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            <span>Generating Magic...</span>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5" />
            <span>Generate Video</span>
          </div>
        )}
      </Button>

      {/* Features */}
      <div className="mt-4 grid grid-cols-3 gap-2">
        <div className="text-center p-2 rounded-lg bg-slate-800/50">
          <p className="text-xs text-slate-400">No Limits</p>
          <p className="text-sm font-semibold text-emerald-400">Unlimited</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-slate-800/50">
          <p className="text-xs text-slate-400">Quality</p>
          <p className="text-sm font-semibold text-violet-400">4K HD</p>
        </div>
        <div className="text-center p-2 rounded-lg bg-slate-800/50">
          <p className="text-xs text-slate-400">Cost</p>
          <p className="text-sm font-semibold text-amber-400">Free</p>
        </div>
      </div>
    </div>
  );
}