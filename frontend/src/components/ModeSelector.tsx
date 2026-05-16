import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ScanFace, Cctv, SunMedium, Palette, Wand2, CheckCircle2 } from 'lucide-react';
import { cn } from '../utils/cn';

export type AIMode = 'Standard' | 'Face' | 'CCTV' | 'Low Light' | 'Anime' | 'Denoise';

interface ModeSelectorProps {
  activeMode: AIMode;
  onChange: (mode: AIMode) => void;
}

const modeConfig: { id: AIMode; icon: React.FC<any>; title: string; desc: string }[] = [
  { id: 'Standard', icon: Sparkles, title: 'Standard', desc: 'Improve clarity and enhance details' },
  { id: 'Face', icon: ScanFace, title: 'Face Restore', desc: 'Restore faces naturally' },
  { id: 'CCTV', icon: Cctv, title: 'CCTV', desc: 'Enhance CCTV footage' },
  { id: 'Low Light', icon: SunMedium, title: 'Low Light', desc: 'Brighten dark images intelligently' },
  { id: 'Anime', icon: Palette, title: 'Anime', desc: 'Upscale anime images' },
  { id: 'Denoise', icon: Wand2, title: 'Denoise', desc: 'Remove noise and artifacts' },
];

const ModeSelector: React.FC<ModeSelectorProps> = ({ activeMode, onChange }) => {
  return (
    <div className="w-full max-w-6xl mt-12 mb-8">
      <h3 className="text-white font-semibold mb-4 pl-1">Choose Enhancement Mode</h3>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {modeConfig.map((mode) => {
          const Icon = mode.icon;
          const isActive = activeMode === mode.id;
          return (
            <motion.button
              key={mode.id}
              onClick={() => onChange(mode.id)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                "relative text-left p-4 rounded-2xl border transition-all duration-300 flex flex-col h-full",
                isActive 
                  ? "bg-purple-900/20 border-purple-500 shadow-[0_0_20px_rgba(168,85,247,0.15)]" 
                  : "bg-gray-900/40 border-white/5 hover:border-purple-500/50 hover:bg-gray-800/60"
              )}
            >
              <div className="flex items-center justify-between mb-3">
                <Icon className={cn("w-6 h-6", isActive ? "text-purple-400" : "text-gray-400")} />
                {isActive && <CheckCircle2 className="w-5 h-5 text-purple-500" />}
              </div>
              <span className={cn("font-semibold mb-1", isActive ? "text-white" : "text-gray-300")}>{mode.title}</span>
              <span className="text-xs text-gray-500 leading-snug">{mode.desc}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
};

export default ModeSelector;
