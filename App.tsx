import { useState, useCallback } from 'react';
import { LoadingExperience } from './components/LoadingExperience';
import { PortalHeader } from './components/PortalHeader';
import { PayPortalFrame } from './components/PayPortalFrame';
import { PioneerToolsDrawer } from './components/PioneerToolsDrawer';
import { TARGET_GATEWAY_URL } from './utils/gateway';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [viewportMode, setViewportMode] = useState<'desktop' | 'mobile'>('desktop');
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isToolsOpen, setIsToolsOpen] = useState(false);

  const handleLoadingComplete = useCallback(() => {
    setIsLoading(false);
  }, []);

  const handleReplayLoading = useCallback(() => {
    setIsLoading(true);
  }, []);

  const handleRefresh = useCallback(() => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 600);
  }, []);

  const handleToggleViewport = useCallback(() => {
    setViewportMode((prev) => (prev === 'desktop' ? 'mobile' : 'desktop'));
  }, []);

  const handleOpenExternal = useCallback(() => {
    if (typeof window !== 'undefined') {
      window.open(TARGET_GATEWAY_URL, '_blank', 'noopener,noreferrer');
    }
  }, []);

  return (
    <div className="min-h-screen bg-[#0d0617] text-slate-100 flex flex-col font-sans">
      {/* Loading Experience Overlay */}
      {isLoading ? (
        <LoadingExperience
          onComplete={handleLoadingComplete}
          targetUrl={TARGET_GATEWAY_URL}
        />
      ) : (
        /* Loaded Application Portal */
        <div className="flex-1 flex flex-col">
          <PortalHeader
            isRefreshing={isRefreshing}
            onRefresh={handleRefresh}
            onReplayLoading={handleReplayLoading}
            viewportMode={viewportMode}
            onToggleViewport={handleToggleViewport}
            onOpenTools={() => setIsToolsOpen(true)}
          />

          <main className="flex-1 relative">
            <PayPortalFrame
              url={TARGET_GATEWAY_URL}
              isRefreshing={isRefreshing}
              viewportMode={viewportMode}
              onExternalOpen={handleOpenExternal}
            />
          </main>

          {/* Pioneer Tools Drawer */}
          <PioneerToolsDrawer
            isOpen={isToolsOpen}
            onClose={() => setIsToolsOpen(false)}
          />
        </div>
      )}
    </div>
  );
}
