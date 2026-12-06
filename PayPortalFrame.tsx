import React, { useState, useEffect } from 'react';
import { RotateCw, ExternalLink, ShieldCheck, AlertCircle, Wifi } from 'lucide-react';
import { PiLogo } from './PiLogo';

interface PayPortalFrameProps {
  url: string;
  isRefreshing: boolean;
  viewportMode: 'desktop' | 'mobile';
  onExternalOpen: () => void;
}

export const PayPortalFrame: React.FC<PayPortalFrameProps> = ({
  url,
  isRefreshing,
  viewportMode,
  onExternalOpen,
}) => {
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const [hasTimeout, setHasTimeout] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  // Reset loading state on URL or refresh trigger
  useEffect(() => {
    setIframeLoaded(false);
    setHasTimeout(false);
    setReloadKey((prev) => prev + 1);

    // If iframe takes > 8s or is blocked by browser cross-origin policy, show helper prompt
    const timer = setTimeout(() => {
      setHasTimeout(true);
    }, 8000);

    return () => clearTimeout(timer);
  }, [url, isRefreshing]);

  const handleManualReload = () => {
    setIframeLoaded(false);
    setHasTimeout(false);
    setReloadKey((prev) => prev + 1);
  };

  return (
    <div className="relative w-full h-[calc(100vh-3.5rem)] bg-[#090312] overflow-hidden flex flex-col items-center justify-center">
      {/* Subtle background ambient mesh */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/15 via-[#0d0617] to-[#090312] pointer-events-none" />

      {/* Desktop Mode */}
      {viewportMode === 'desktop' ? (
        <div className="relative w-full h-full flex flex-col">
          {/* Iframe Loading Overlay Indicator */}
          {!iframeLoaded && (
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0d0617]/90 backdrop-blur-sm transition-opacity">
              <PiLogo size="lg" animated={true} className="mb-4" />
              <div className="flex items-center gap-2 text-sm font-medium text-amber-400 font-display">
                <RotateCw className="w-4 h-4 animate-spin" />
                <span>Connecting to Pay with Pi...</span>
              </div>
              <p className="text-xs text-slate-400 mt-1">Connecting to pioneer merchant endpoint</p>
            </div>
          )}

          {/* Fallback Banner if connection is delayed or restricted */}
          {hasTimeout && !iframeLoaded && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-11/12 max-w-lg bg-slate-900/95 border border-amber-500/40 rounded-xl p-4 shadow-2xl backdrop-blur-md">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                <div className="flex-1 text-xs">
                  <h4 className="font-semibold text-slate-200">Taking longer to load in preview?</h4>
                  <p className="text-slate-400 mt-0.5">
                    Some browsers restrict interactive iframes with third-party headers. You can launch directly in a new window or continue waiting.
                  </p>
                  <div className="flex items-center gap-2 mt-3">
                    <button
                      onClick={onExternalOpen}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 font-semibold transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open in Browser Window</span>
                    </button>
                    <button
                      onClick={handleManualReload}
                      className="px-3 py-1.5 rounded-lg bg-purple-950 hover:bg-purple-900 border border-purple-800 text-slate-200 transition-colors"
                    >
                      Retry Embed
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Actual Embedded Frame */}
          <iframe
            key={`desktop-frame-${reloadKey}`}
            src={url}
            title="Pay with Pi Portal"
            className="w-full h-full border-0 relative z-10 bg-white"
            onLoad={() => setIframeLoaded(true)}
            allow="payment; camera; clipboard-write; geolocation"
            sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
          />
        </div>
      ) : (
        /* Mobile Smartphone Frame Mode */
        <div className="relative py-4 w-full h-full flex items-center justify-center">
          {/* Phone Shell */}
          <div className="relative w-[380px] h-[780px] max-h-[92vh] bg-slate-950 rounded-[44px] p-3 border-4 border-slate-800 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8),0_0_30px_rgba(168,85,247,0.15)] flex flex-col overflow-hidden">
            {/* Top Phone Speaker & Camera Pill */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 w-28 h-5 bg-black rounded-full z-30 flex items-center justify-center">
              <div className="w-3 h-3 rounded-full bg-slate-900 mr-2 border border-slate-800" />
              <div className="w-10 h-1 bg-slate-900 rounded-full" />
            </div>

            {/* Simulated Mobile Status Bar */}
            <div className="w-full h-6 pt-1 px-5 flex items-center justify-between text-[11px] font-mono text-slate-300 z-30 select-none bg-slate-950">
              <span className="font-semibold">3:14</span>
              <div className="flex items-center gap-1.5 text-xs">
                <Wifi className="w-3 h-3 text-amber-400" />
                <span>5G</span>
                <span className="text-[10px] font-bold text-emerald-400">100%</span>
              </div>
            </div>

            {/* Mobile Viewport Screen */}
            <div className="relative flex-1 w-full bg-white rounded-[32px] overflow-hidden mt-1">
              {!iframeLoaded && (
                <div className="absolute inset-0 z-20 flex flex-col items-center justify-center bg-[#0d0617] text-white p-4">
                  <PiLogo size="md" animated={true} className="mb-3" />
                  <span className="text-xs font-semibold text-amber-400">Connecting to Pay with Pi...</span>
                </div>
              )}

              <iframe
                key={`mobile-frame-${reloadKey}`}
                src={url}
                title="Pay with Pi Mobile View"
                className="w-full h-full border-0 bg-white"
                onLoad={() => setIframeLoaded(true)}
                allow="payment; camera; clipboard-write"
                sandbox="allow-forms allow-modals allow-popups allow-popups-to-escape-sandbox allow-same-origin allow-scripts"
              />
            </div>

            {/* Mobile Home Indicator Bar */}
            <div className="w-full h-4 flex items-center justify-center mt-1">
              <div className="w-32 h-1 rounded-full bg-slate-700" />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
