import React from 'react';
import { PiLogo } from './PiLogo';
import {
  RotateCw,
  Smartphone,
  Monitor,
  Lock,
  Wrench,
  Sparkles,
  ShieldCheck,
} from 'lucide-react';

interface PortalHeaderProps {
  isRefreshing: boolean;
  onRefresh: () => void;
  onReplayLoading: () => void;
  viewportMode: 'desktop' | 'mobile';
  onToggleViewport: () => void;
  onOpenTools: () => void;
}

export const PortalHeader: React.FC<PortalHeaderProps> = ({
  isRefreshing,
  onRefresh,
  onReplayLoading,
  viewportMode,
  onToggleViewport,
  onOpenTools,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#110722]/95 backdrop-blur-md border-b border-purple-900/40 text-slate-100">
      <div className="max-w-7xl mx-auto px-4 h-14 flex items-center justify-between gap-4">
        {/* Zone 1: Brand Wordmark & Icon */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onReplayLoading}
            title="Replay Loading Sequence"
            className="flex items-center gap-2 hover:opacity-90 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 rounded-lg p-1 -m-1"
            aria-label="Pay with Pi Home"
          >
            <PiLogo size="sm" animated={true} />
            <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-white whitespace-nowrap">
              Pay with Pi
            </span>
          </button>
          <span className="hidden sm:inline-block px-2.5 py-0.5 text-[11px] font-medium font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 rounded-md">
            Pioneer Gateway
          </span>
        </div>

        {/* Zone 2: Verified Security Status (Zero URL or address bar) */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-purple-950/40 border border-purple-800/40 text-xs text-slate-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span className="font-medium text-slate-200">Encrypted Gateway Active</span>
          <span className="text-slate-500">·</span>
          <span className="text-emerald-400 font-mono text-[11px] flex items-center gap-1">
            <Lock className="w-3 h-3" />
            TLS 1.3
          </span>
        </div>

        {/* Zone 3: Actions & Controls */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Refresh Gateway Button */}
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="p-2 text-slate-300 hover:text-amber-300 rounded-lg bg-purple-950/50 hover:bg-purple-900/60 border border-purple-800/40 transition-colors"
            title="Reload Gateway"
            aria-label="Reload Gateway"
          >
            <RotateCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin text-amber-400' : ''}`} />
          </button>

          {/* Mobile vs Desktop Toggle */}
          <button
            onClick={onToggleViewport}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-purple-950/50 hover:bg-purple-900/60 border border-purple-800/40 text-slate-200 transition-colors"
            title={`Switch to ${viewportMode === 'desktop' ? 'Mobile Phone' : 'Desktop'} View`}
            aria-label={`Switch to ${viewportMode === 'desktop' ? 'Mobile Phone' : 'Desktop'} View`}
          >
            {viewportMode === 'desktop' ? (
              <>
                <Smartphone className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Mobile Frame</span>
              </>
            ) : (
              <>
                <Monitor className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Full Desktop</span>
              </>
            )}
          </button>

          {/* Replay Loading Screen button */}
          <button
            onClick={onReplayLoading}
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-purple-950/50 hover:bg-purple-900/60 border border-purple-800/40 text-slate-200 transition-colors"
            title="Experience the Pi Loading Screen again"
            aria-label="Replay Pi Loading Screen"
          >
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden lg:inline">Replay Intro</span>
          </button>

          {/* Pioneer Tools Drawer Trigger (Primary CTA) */}
          <button
            onClick={onOpenTools}
            className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 shadow-md shadow-amber-500/20 active:scale-95 transition-all"
            aria-label="Open Pioneer Tools"
          >
            <Wrench className="w-3.5 h-3.5" />
            <span>Pioneer Tools</span>
          </button>
        </div>
      </div>
    </header>
  );
};
