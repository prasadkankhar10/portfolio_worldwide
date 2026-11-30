import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Compass, Sparkles, ArrowRight, Eye } from 'lucide-react';
import { getStationTheme } from '../../data/stationThemes';
import { portfolioData } from '../../data/portfolioData';
import { soundEngine } from '../../utils/soundEngine';

export const StationHUDPrompt: React.FC = () => {
  const activeStationPrompt = useGameStore((state) => state.activeStationPrompt);
  const activeStationId = useGameStore((state) => state.activeStationId);
  const isStationModalOpen = useGameStore((state) => state.isStationModalOpen);
  const setStationModalOpen = useGameStore((state) => state.setStationModalOpen);
  const hasStarted = useGameStore((state) => state.hasStarted);

  if (!hasStarted || !activeStationPrompt || isStationModalOpen) return null;

  const theme = getStationTheme(activeStationId || '');
  const stationData = activeStationId ? portfolioData[activeStationId] : null;

  const handleOpen = () => {
    soundEngine.playClickSound();
    if (typeof document !== 'undefined' && document.pointerLockElement) {
      document.exitPointerLock();
    }
    setStationModalOpen(true);
  };

  return (
    <div className="fixed bottom-20 sm:bottom-24 left-1/2 -translate-x-1/2 z-40 pointer-events-auto animate-in fade-in slide-in-from-bottom-3 duration-300">
      <button
        onClick={handleOpen}
        style={{
          boxShadow: theme.buttonGlow || '0 12px 32px rgba(10,18,16,0.7)',
          borderColor: theme.cardBorder || 'rgba(214,188,131,0.5)'
        }}
        className="flex items-center gap-3.5 px-5 sm:px-6 py-2.5 sm:py-3 rounded-full bg-[#141F1A]/95 hover:bg-[#1B2822] border-2 text-[#F0E9DA] backdrop-blur-xl transition-all hover:scale-105 active:scale-95 cursor-pointer select-none group"
      >
        {/* Animated Icon Pin */}
        <div className="relative w-8 h-8 rounded-full bg-[#3A4B40]/30 border border-[#D6BC83]/40 flex items-center justify-center text-[#D6BC83] shrink-0 group-hover:scale-110 transition-transform">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#D6BC83] opacity-20" />
          <Compass className="w-4 h-4 group-hover:rotate-45 transition-transform duration-300" />
        </div>

        {/* Text Context */}
        <div className="flex flex-col items-start text-left">
          {stationData ? (
            <>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono uppercase tracking-wider text-[#D6BC83] font-bold">
                  {stationData.category}
                </span>
                {stationData.badge && (
                  <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-[#3A4B40]/40 text-[#F0E9DA]/80 border border-[#D6BC83]/20">
                    {stationData.badge}
                  </span>
                )}
              </div>
              <span className="text-xs sm:text-sm font-heading font-extrabold text-[#F0E9DA] tracking-tight group-hover:text-[#D6BC83] transition-colors">
                {stationData.title}
              </span>
            </>
          ) : (
            <span className="text-xs sm:text-sm font-heading font-medium tracking-tight text-[#F0E9DA]">
              {activeStationPrompt}
            </span>
          )}
        </div>

        {/* Tactical Keybind Callout [E] */}
        <div className="flex items-center gap-1.5 pl-2 border-l border-[#3A4B40]/40 shrink-0">
          <span className="px-2 py-0.5 rounded-lg bg-gradient-to-b from-[#F5E2B3] to-[#D6BC83] text-[#111916] text-[11px] font-mono font-black shadow-md group-hover:scale-110 transition-transform">
            E
          </span>
          <span className="text-[10px] font-mono text-[#F0E9DA]/70 hidden sm:inline">
            Inspect
          </span>
        </div>
      </button>
    </div>
  );
};
