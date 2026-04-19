import { Play, Download, Share2, Trash2, Subtitles, Droplet } from "lucide-react";
import { Button } from "./ui/button";
import type { VideoGeneration } from "../App";

interface SubtitleSettings {
  enabled: boolean;
  fontSize: number;
  position: "bottom" | "top" | "center";
  style: "modern" | "classic" | "minimal";
}

interface VideoPreviewProps {
  video: VideoGeneration | null;
  isGenerating: boolean;
  onRemoveWatermark: () => void;
  onToggleSubtitles: () => void;
  subtitleSettings: SubtitleSettings;
}

const thumbnailColors: Record<string, string> = {
  "video-0": "from-rose-500 to-orange-500",
  "video-1": "from-violet-500 to-purple-500",
  "video-2": "from-blue-500 to-cyan-500",
  "video-3": "from-emerald-500 to-teal-500",
  "video-4": "from-amber-500 to-yellow-500",
  "video-5": "from-pink-500 to-rose-500",
};

export function VideoPreview({ video, isGenerating, onRemoveWatermark, onToggleSubtitles, subtitleSettings }: VideoPreviewProps) {
  const colorClass = video ? thumbnailColors[video.thumbnail] || "from-violet-500 to-fuchsia-500" : "from-slate-600 to-slate-700";

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-white">Preview</h2>
        {video && (
          <div className="flex items-center gap-2">
            <span className={`px-2 py-1 rounded text-xs font-medium ${video.model === "sora2" ? "bg-fuchsia-500/20 text-fuchsia-400" : "bg-violet-500/20 text-violet-400"}`}>
              {video.model.toUpperCase()}
            </span>
            <span className="px-2 py-1 rounded text-xs font-medium bg-slate-700 text-slate-300">
              {video.duration}s
            </span>
          </div>
        )}
      </div>

      {/* Video Container */}
      <div className="relative aspect-video rounded-xl overflow-hidden bg-slate-800 mb-4">
        {isGenerating ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="w-16 h-16 border-4 border-violet-500/30 border-t-violet-500 rounded-full animate-spin mb-4" />
            <p className="text-white font-medium">Creating your video...</p>
            <p className="text-slate-400 text-sm mt-1">This may take a moment</p>
          </div>
        ) : video ? (
          <>
            <div className={`absolute inset-0 bg-gradient-to-br ${colorClass}`} />
            <div className="absolute inset-0 flex items-center justify-center">
              <button className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all duration-300 hover:scale-110">
                <Play className="w-8 h-8 text-white ml-1" />
              </button>
            </div>
            
            {/* Subtitles Overlay */}
            {video.hasSubtitles && subtitleSettings.enabled && (
              <div 
                className={`absolute left-4 right-4 ${subtitleSettings.position === "top" ? "top-4" : subtitleSettings.position === "center" ? "top-1/2 -translate-y-1/2" : "bottom-4"}`}
              >
                <div className={`px-4 py-2 rounded-lg ${subtitleSettings.style === "modern" ? "bg-black/70 backdrop-blur-sm" : subtitleSettings.style === "classic" ? "bg-black/90" : "bg-transparent"}`}>
                  <p style={{ fontSize: `${subtitleSettings.fontSize}px` }} className="text-white text-center font-medium">
                    AI-generated video content with captions
                  </p>
                </div>
              </div>
            )}

            {/* Watermark Badge */}
            {video.hasWatermark && (
              <div className="absolute top-4 right-4 px-3 py-1 bg-black/50 rounded-full text-xs text-white">
                WATERMARK
              </div>
            )}
          </>
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
            <Play className="w-12 h-12 mb-2 opacity-50" />
            <p>Your video will appear here</p>
          </div>
        )}
      </div>

      {/* Video Info */}
      {video && (
        <div className="mb-4 p-3 rounded-lg bg-slate-800/50">
          <p className="text-sm text-slate-400 line-clamp-2">{video.prompt}</p>
          <p className="text-xs text-slate-500 mt-1">
            Generated {video.createdAt.toLocaleDateString()} at {video.createdAt.toLocaleTimeString()}
          </p>
        </div>
      )}

      {/* Action Buttons */}
      {video && !isGenerating && (
        <div className="grid grid-cols-2 gap-3">
          <Button
            onClick={onToggleSubtitles}
            variant="outline"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <Subtitles className="w-4 h-4 mr-2" />
            {video.hasSubtitles ? "Hide" : "Show"} Subtitles
          </Button>
          <Button
            onClick={onRemoveWatermark}
            variant="outline"
            className="border-slate-700 text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <Droplet className="w-4 h-4 mr-2" />
            Remove Watermark
          </Button>
          <Button className="bg-emerald-500 hover:bg-emerald-600 text-white">
            <Download className="w-4 h-4 mr-2" />
            Download
          </Button>
          <Button className="bg-violet-500 hover:bg-violet-600 text-white">
            <Share2 className="w-4 h-4 mr-2" />
            Share
          </Button>
        </div>
      )}
    </div>
  );
}