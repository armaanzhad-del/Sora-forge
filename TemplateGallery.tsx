import { useState } from "react";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Film, Plus, X, Star, Clock } from "lucide-react";
import type { Template } from "../App";

interface TemplateGalleryProps {
  templates: Template[];
  onUseTemplate: (template: Template) => void;
  onCreateTemplate: (template: Omit<Template, "id" | "isCustom">) => void;
}

const categoryColors: Record<string, string> = {
  Nature: "from-emerald-500 to-teal-500",
  Urban: "from-blue-500 to-indigo-500",
  Abstract: "from-purple-500 to-pink-500",
  Commercial: "from-amber-500 to-orange-500",
  "Sci-Fi": "from-cyan-500 to-blue-500",
  Custom: "from-violet-500 to-fuchsia-500",
};

const thumbnailColors: Record<string, string> = {
  sunset: "from-orange-400 to-rose-500",
  city: "from-blue-500 to-purple-600",
  abstract: "from-pink-500 to-violet-500",
  product: "from-slate-400 to-slate-600",
  wildlife: "from-emerald-500 to-green-600",
  scifi: "from-cyan-400 to-blue-600",
};

export function TemplateGallery({ templates, onUseTemplate, onCreateTemplate }: TemplateGalleryProps) {
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [newTemplate, setNewTemplate] = useState({
    name: "",
    prompt: "",
    category: "Custom",
    duration: 15,
  });

  const categories = ["All", ...Array.from(new Set(templates.map((t) => t.category)))];

  const filteredTemplates = selectedCategory === "All"
    ? templates
    : templates.filter((t) => t.category === selectedCategory);

  const handleCreateTemplate = () => {
    if (newTemplate.name && newTemplate.prompt) {
      onCreateTemplate({
        ...newTemplate,
        thumbnail: `custom-${Date.now()}`,
      });
      setNewTemplate({ name: "", prompt: "", category: "Custom", duration: 15 });
      setShowCreateModal(false);
    }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Template Gallery</h2>
          <p className="text-slate-400">Start with a template or create your own</p>
        </div>
        <Button
          onClick={() => setShowCreateModal(true)}
          className="bg-violet-500 hover:bg-violet-600"
        >
          <Plus className="w-4 h-4 mr-2" />
          Create Template
        </Button>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-6">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
              selectedCategory === category
                ? "bg-violet-500 text-white"
                : "bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => (
          <div
            key={template.id}
            className="group bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:border-violet-500/50 transition-all duration-300"
          >
            {/* Thumbnail */}
            <div className={`relative aspect-video bg-gradient-to-br ${thumbnailColors[template.thumbnail] || "from-slate-500 to-slate-700"}`}>
              <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-black/40">
                <Button
                  onClick={() => onUseTemplate(template)}
                  className="bg-white text-slate-900 hover:bg-slate-100"
                >
                  Use Template
                </Button>
              </div>
              {template.isCustom && (
                <div className="absolute top-2 right-2 px-2 py-1 bg-violet-500 rounded text-xs text-white font-medium">
                  Custom
                </div>
              )}
              <div className="absolute bottom-2 left-2 flex items-center gap-2">
                <span className="px-2 py-1 bg-black/50 rounded text-xs text-white flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {template.duration}s
                </span>
              </div>
            </div>

            {/* Info */}
            <div className="p-4">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-semibold text-white">{template.name}</h3>
                <span className={`px-2 py-0.5 rounded text-xs font-medium bg-gradient-to-r ${categoryColors[template.category] || "from-slate-500 to-slate-600"} text-white`}>
                  {template.category}
                </span>
              </div>
              <p className="text-sm text-slate-400 line-clamp-2">{template.prompt}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Create Template Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-slate-900 rounded-2xl border border-slate-800 max-w-lg w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Create Template</h3>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-2 rounded-lg hover:bg-slate-800 text-slate-400"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Template Name</label>
                <Input
                  value={newTemplate.name}
                  onChange={(e) => setNewTemplate({ ...newTemplate, name: e.target.value })}
                  placeholder="My Awesome Template"
                  className="bg-slate-800 border-slate-700 text-white"
                />
              </div>

              <div>
                <label className="text-sm font-medium text-slate-300 mb-2 block">Prompt</label>
                <Textarea
                  value={newTemplate.prompt}
                  onChange={(e) => setNewTemplate({ ...newTemplate, prompt: e.target.value })}
                  placeholder="Describe what this template creates..."
                  className="bg-slate-800 border-slate-700 text-white min-h-24"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Category</label>
                  <select
                    value={newTemplate.category}
                    onChange={(e) => setNewTemplate({ ...newTemplate, category: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg bg-slate-800 border border-slate-700 text-white"
                  >
                    <option value="Custom">Custom</option>
                    <option value="Nature">Nature</option>
                    <option value="Urban">Urban</option>
                    <option value="Abstract">Abstract</option>
                    <option value="Commercial">Commercial</option>
                    <option value="Sci-Fi">Sci-Fi</option>
                  </select>
                </div>
                <div>
                  <label className="text-sm font-medium text-slate-300 mb-2 block">Duration (seconds)</label>
                  <Input
                    type="number"
                    min="5"
                    max="120"
                    value={newTemplate.duration}
                    onChange={(e) => setNewTemplate({ ...newTemplate, duration: Number(e.target.value) })}
                    className="bg-slate-800 border-slate-700 text-white"
                  />
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  onClick={() => setShowCreateModal(false)}
                  variant="outline"
                  className="flex-1 border-slate-700 text-slate-300"
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleCreateTemplate}
                  className="flex-1 bg-violet-500 hover:bg-violet-600"
                >
                  Create Template
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}