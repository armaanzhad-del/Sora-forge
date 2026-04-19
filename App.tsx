import { useState } from "react";
import { Header } from "./components/Header";
import { GeneratorPanel } from "./components/GeneratorPanel";
import { VideoPreview } from "./components/VideoPreview";
import { TemplateGallery } from "./components/TemplateGallery";
import { SubtitleControls } from "./components/SubtitleControls";
import { GenerationHistory } from "./components/GenerationHistory";

export type VideoGeneration = {
  id: string;
  prompt: string;
  model: "sora" | "sora2";
  duration: number;
  createdAt: Date;
  thumbnail: string;
  hasSubtitles: boolean;
  hasWatermark: boolean;
};

export type Template = {
  id: string;
  name: string;
  prompt: string;
  category: string;
  thumbnail: string;
  duration: number;
  isCustom: boolean;
};

function App() {
  const [activeTab, setActiveTab] = useState<"generate" | "templates" | "history">("generate");
  const [generations, setGenerations] = useState<VideoGeneration[]>([]);
  const [templates, setTemplates] = useState<Template[]>([
    { id: "1", name: "Cinematic Sunset", prompt: "A breathtaking sunset over the ocean with golden light reflecting on the waves, cinematic quality, 4K", category: "Nature", thumbnail: "sunset", duration: 15, isCustom: false },
    { id: "2", name: "Urban Timelapse", prompt: "Fast-paced city timelapse at night with cars creating light trails, neon signs reflecting on wet streets", category: "Urban", thumbnail: "city", duration: 20, isCustom: false },
    { id: "3", name: "Abstract Dreams", prompt: "Flowing abstract shapes and colors morphing seamlessly, dreamlike atmosphere, smooth transitions", category: "Abstract", thumbnail: "abstract", duration: 10, isCustom: false },
    { id: "4", name: "Product Showcase", prompt: "Professional product rotation on clean white background, studio lighting, premium feel", category: "Commercial", thumbnail: "product", duration: 12, isCustom: false },
    { id: "5", name: "Nature Documentary", prompt: "Wildlife in natural habitat, National Geographic style, close-up shots with shallow depth of field", category: "Nature", thumbnail: "wildlife", duration: 30, isCustom: false },
    { id: "6", name: "Sci-Fi Scene", prompt: "Futuristic cityscape with flying vehicles, holographic displays, cyberpunk atmosphere", category: "Sci-Fi", thumbnail: "scifi", duration: 25, isCustom: false },
  ]);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentVideo, setCurrentVideo] = useState<VideoGeneration | null>(null);
  const [subtitleSettings, setSubtitleSettings] = useState({
    enabled: true,
    fontSize: 24,
    position: "bottom" as "bottom" | "top" | "center",
    style: "modern" as "modern" | "classic" | "minimal",
  });

  const handleGenerate = (prompt: string, model: "sora" | "sora2", duration: number) => {
    setIsGenerating(true);
    setTimeout(() => {
      const newGeneration: VideoGeneration = {
        id: Date.now().toString(),
        prompt,
        model,
        duration,
        createdAt: new Date(),
        thumbnail: `video-${Math.floor(Math.random() * 6)}`,
        hasSubtitles: subtitleSettings.enabled,
        hasWatermark: false,
      };
      setGenerations((prev) => [newGeneration, ...prev]);
      setCurrentVideo(newGeneration);
      setIsGenerating(false);
    }, 3000);
  };

  const handleUseTemplate = (template: Template) => {
    setSelectedTemplate(template);
    setActiveTab("generate");
  };

  const handleCreateTemplate = (template: Omit<Template, "id" | "isCustom">) => {
    const newTemplate: Template = {
      ...template,
      id: Date.now().toString(),
      isCustom: true,
    };
    setTemplates((prev) => [newTemplate, ...prev]);
  };

  const handleRemoveWatermark = (videoId: string) => {
    setGenerations((prev) =>
      prev.map((v) => (v.id === videoId ? { ...v, hasWatermark: false } : v))
    );
    if (currentVideo?.id === videoId) {
      setCurrentVideo((prev) => prev ? { ...prev, hasWatermark: false } : null);
    }
  };

  const handleToggleSubtitles = (videoId: string) => {
    setGenerations((prev) =>
      prev.map((v) => (v.id === videoId ? { ...v, hasSubtitles: !v.hasSubtitles } : v))
    );
    if (currentVideo?.id === videoId) {
      setCurrentVideo((prev) => prev ? { ...prev, hasSubtitles: !prev.hasSubtitles } : null);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950">
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="max-w-7xl mx-auto px-4 py-6">
        {activeTab === "generate" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-6">
              <GeneratorPanel
                onGenerate={handleGenerate}
                isGenerating={isGenerating}
                selectedTemplate={selectedTemplate}
                onClearTemplate={() => setSelectedTemplate(null)}
              />
              <SubtitleControls
                settings={subtitleSettings}
                onSettingsChange={setSubtitleSettings}
              />
            </div>
            <VideoPreview
              video={currentVideo}
              isGenerating={isGenerating}
              onRemoveWatermark={() => currentVideo && handleRemoveWatermark(currentVideo.id)}
              onToggleSubtitles={() => currentVideo && handleToggleSubtitles(currentVideo.id)}
              subtitleSettings={subtitleSettings}
            />
          </div>
        )}

        {activeTab === "templates" && (
          <TemplateGallery
            templates={templates}
            onUseTemplate={handleUseTemplate}
            onCreateTemplate={handleCreateTemplate}
          />
        )}

        {activeTab === "history" && (
          <GenerationHistory
            generations={generations}
            onSelectVideo={setCurrentVideo}
            onRemoveWatermark={handleRemoveWatermark}
            onToggleSubtitles={handleToggleSubtitles}
          />
        )}
      </main>
    </div>
  );
}

export default App;