import { Clock, Play, Subtitles, Droplet } from "lucide-react";
import { Button } from "./ui/button";
import type { VideoGeneration } from "../App";

interface GenerationHistoryProps {
  generations: VideoGeneration[];
  onSelectVideo: (video: VideoGeneration) => void;
  onRemoveWatermark: (videoId: string) => void;
  onToggleSubtitles: (videoId: string) => void;
}

const thumbnailColors: Record<string, string> = {
  "video-0": "from-rose-500 to-orange-500",
  "video-1": "from-violet-500 to-purple-500",
  "video-2": "from-blue-500 to-cyan-500",
  "video-3": "from-emerald-500 to-teal-500",
  "video-4": "from-amber-500 to-yellow-500",
  "video-5": "from-pink-500 to-rose-500",
};

export function GenerationHistory({ generations, onSelectVideo, onRemoveWatermark, onToggleSubtitles }: GenerationHistoryProps) {
  if (generations.length === 0) {
    return (
      <div className="text-center py-16">
        <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center mx-auto mb-4">
          <Clock className="w-8 h-8 text-slate-600" />
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">No videos yet</h3>
        <p className="text-slate-400">Your generated videos will appear here</p>
      </div>
    );
  }

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-white">Generation History</h2>
        <p className="text-slate-400">{generations.length} videos generated</p>
      </div>

      <div className="space-y-4">
        {generations.map((video) => (
          <div
            key={video.id}
            className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden hover:border-slate-700 transition-all duration-200"
          >
            <div className="flex flex-col md:flex-row">
              {/* Thumbnail */}
              <div className={`relative w-full md:w-48 h-32 md:h-auto bg-gradient-to-br ${thumbnailColors[video.thumbnail] || "from-slate-500 to-slate-700"} flex-shrink-0`}>
                <div className="absolute inset-0 flex items-center justify-center">
                  <button
                    onClick={() => onSelectVideo(video)}
                    className="w-12 h-12 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/30 transition-all duration-300"
                  >
                    <Play className="w-6 h-6 text-white ml-0.5" />
                  </button>
                </div>
                <div className="absolute bottom-2 left-2 flex gap-1">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium ${video.model === "sora2" ? "bg-fuchsia-500/80 text-white" : "bg-violet-500/80 text-white"}`}>
                    {video.model.toUpperCase()}
                  </span>
                </div>
              </div>

              {/* Info */}
              <div className="flex-1 p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="text-sm text-slate-400">
                      {video.createdAt.toLocaleDateString()} at {video.createdAt.toLocaleTimeString()}
                    </p>
                    <p className="text-xs text-slate-500 mt-1">{video.duration} seconds</p>
                  </div>
                  <div className="flex gap-2">
                    {video.hasWatermark && (
                      <span className="px-2 py-1 rounded text-xs bg-red-500/20 text-red-400">Watermark</span>
                    )}
                    {video.hasSubtitles && (
                      <span className="px-2 py-1 rounded text-xs bg-emerald-500/20 text-emerald-400">Subtitles</span>
                    )}
                  </div>
                </div>
                <p className="text-white line-clamp-2 mb-4">{video.prompt}</p>
                <div className="flex flex-wrap gap-2">
                  <Button
                    onClick={() => onSelectVideo(video)}
                    size="sm"
                    className="bg-violet-500 hover:bg-violet-600 text-white"
                  >
                    <Play className="w-3 h-3 mr-1" />
                    View
                  </Button>
                  <Button
                    onClick={() => onToggleSubtitles(video.id)}
                    size="sm"
                    variant="outline"
                    className="border-slate-700 text-slate-300 hover:bg-slate-800"
                  >
                    <Subtitles className="w-3 h-3 mr-1" />
                    {video.hasSubtitles ? "Hide" : "Show"} Subs
                  </Button>
                  {video.hasWatermark && (
                    <Button
                      onClick={() => onRemoveWatermark(video.id)}
                      size="sm"
                      variant="outline"
                      className="border-slate-700 text-slate-300 hover:bg-slate-800"
                    >
                      <Droplet className="w-3 h-3 mr-1" />
                      Remove Watermark
                    </Button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}