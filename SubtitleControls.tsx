import { Subtitles } from "lucide-react";

interface SubtitleSettings {
  enabled: boolean;
  fontSize: number;
  position: "bottom" | "top" | "center";
  style: "modern" | "classic" | "minimal";
}

interface SubtitleControlsProps {
  settings: SubtitleSettings;
  onSettingsChange: (settings: SubtitleSettings) => void;
}

export function SubtitleControls({ settings, onSettingsChange }: SubtitleControlsProps) {
  const updateSetting = <K extends keyof SubtitleSettings>(key: K, value: SubtitleSettings[K]) => {
    onSettingsChange({ ...settings, [key]: value });
  };

  return (
    <div className="bg-slate-900 rounded-2xl border border-slate-800 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Subtitles className="w-5 h-5 text-violet-400" />
        <h2 className="text-lg font-semibold text-white">Subtitle Settings</h2>
      </div>

      {/* Enable Toggle */}
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-800">
        <span className="text-slate-300">Enable Subtitles</span>
        <button
          onClick={() => updateSetting("enabled", !settings.enabled)}
          className={`w-12 h-6 rounded-full transition-colors duration-200 ${
            settings.enabled ? "bg-violet-500" : "bg-slate-700"
          }`}
        >
          <div
            className={`w-5 h-5 rounded-full bg-white shadow-md transform transition-transform duration-200 ${
              settings.enabled ? "translate-x-6" : "translate-x-0.5"
            }`}
          />
        </button>
      </div>

      {settings.enabled && (
        <div className="space-y-4">
          {/* Font Size */}
          <div>
            <div className="flex items-center justify-between mb-2">
              <label className="text-sm text-slate-300">Font Size</label>
              <span className="text-sm font-medium text-white">{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min="12"
              max="48"
              value={settings.fontSize}
              onChange={(e) => updateSetting("fontSize", Number(e.target.value))}
              className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-violet-500"
            />
          </div>

          {/* Position */}
          <div>
            <label className="text-sm text-slate-300 mb-2 block">Position</label>
            <div className="grid grid-cols-3 gap-2">
              {(["top", "center", "bottom"] as const).map((pos) => (
                <button
                  key={pos}
                  onClick={() => updateSetting("position", pos)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${
                    settings.position === pos
                      ? "bg-violet-500 text-white"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  {pos}
                </button>
              ))}
            </div>
          </div>

          {/* Style */}
          <div>
            <label className="text-sm text-slate-300 mb-2 block">Style</label>
            <div className="grid grid-cols-3 gap-2">
              {(["modern", "classic", "minimal"] as const).map((style) => (
                <button
                  key={style}
                  onClick={() => updateSetting("style", style)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium capitalize transition-all duration-200 ${
                    settings.style === style
                      ? "bg-violet-500 text-white"
                      : "bg-slate-800 text-slate-400 hover:bg-slate-700"
                  }`}
                >
                  {style}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}