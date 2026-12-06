import React, { useEffect, useState, useRef } from 'react';
import { PiLogo } from './PiLogo';
import { getLoadingPhase, TARGET_GATEWAY_URL } from '../utils/gateway';
import { soundEffects } from '../utils/audio';
import { Volume2, VolumeX, Zap, ShieldCheck, ArrowRight, Lock, Radio } from 'lucide-react';

interface LoadingExperienceProps {
  onComplete: () => void;
  targetUrl?: string;
}

export const LoadingExperience: React.FC<LoadingExperienceProps> = ({
  onComplete,
  targetUrl = TARGET_GATEWAY_URL,
}) => {
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState<'normal' | 'fast'>('normal');
  const [isMuted, setIsMuted] = useState(false);
  const lastChimeRef = useRef<number>(0);

  // Check URL params for autostart/skip
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1' || params.get('skip') === '1') {
        onComplete();
      }
    }
  }, [onComplete]);

  // Loading progress interval
  useEffect(() => {
    const stepDuration = speed === 'fast' ? 20 : 45;
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }

        // Variable increments to feel natural and authentic like a real blockchain handshake
        let increment = 1;
        if (prev < 20) increment = Math.random() > 0.4 ? 2 : 1;
        else if (prev >= 20 && prev < 30) increment = 0.5; // slight pause at gateway resolve
        else if (prev >= 30 && prev < 65) increment = 1.8;
        else if (prev >= 65 && prev < 80) increment = 0.6; // verification phase
        else if (prev >= 80 && prev < 98) increment = 2.2;
        else increment = 1;

        const next = Math.min(100, prev + increment);

        // Sound trigger at 50% and 100%
        if (next >= 50 && lastChimeRef.current < 50) {
          lastChimeRef.current = 50;
          soundEffects.playTick();
        }
        if (next >= 100 && lastChimeRef.current < 100) {
          lastChimeRef.current = 100;
          soundEffects.playChime();
        }

        return next;
      });
    }, stepDuration);

    return () => clearInterval(interval);
  }, [speed]);

  // Trigger completion after a brief moment when reaching 100%
  useEffect(() => {
    if (progress >= 100) {
      const timer = setTimeout(() => {
        onComplete();
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [progress, onComplete]);

  const currentPhase = getLoadingPhase(progress);

  const toggleSound = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    soundEffects.setMuted(nextMuted);
    if (!nextMuted) {
      soundEffects.playTick();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[#0d0617] text-slate-100 overflow-hidden select-none p-6">
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-b from-purple-700/20 via-amber-500/10 to-transparent rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-violet-900/15 rounded-full blur-[90px] pointer-events-none" />
      <div className="absolute top-10 right-10 w-[250px] h-[250px] bg-amber-600/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Top Bar / Telemetry */}
      <div className="w-full max-w-4xl flex items-center justify-between text-xs text-slate-400 relative z-10 pt-2">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-purple-950/60 border border-purple-800/40 text-purple-300">
            <Radio className="w-3.5 h-3.5 text-amber-400 animate-pulse" />
            <span className="font-medium tracking-wide">Pi Mainnet Gateway</span>
          </div>
          <span className="hidden sm:inline text-slate-500">·</span>
          <span className="hidden sm:inline font-mono text-slate-400">TLS 1.3 Secured</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={toggleSound}
            className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-900/80 hover:bg-slate-800 border border-slate-700/50 text-slate-300 transition-colors"
            aria-label={isMuted ? 'Unmute sounds' : 'Mute sounds'}
          >
            {isMuted ? (
              <>
                <VolumeX className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Muted</span>
              </>
            ) : (
              <>
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden sm:inline">Audio On</span>
              </>
            )}
          </button>

          <button
            onClick={() => setSpeed(speed === 'normal' ? 'fast' : 'normal')}
            className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md border transition-colors ${
              speed === 'fast'
                ? 'bg-amber-950/50 border-amber-500/50 text-amber-300'
                : 'bg-slate-900/80 hover:bg-slate-800 border-slate-700/50 text-slate-300'
            }`}
            aria-label="Toggle load speed"
          >
            <Zap className={`w-3.5 h-3.5 ${speed === 'fast' ? 'text-amber-400' : 'text-slate-400'}`} />
            <span className="hidden sm:inline">{speed === 'fast' ? 'Turbo' : 'Standard'}</span>
          </button>
        </div>
      </div>

      {/* Centerpiece Hero */}
      <div className="w-full max-w-xl flex flex-col items-center text-center my-auto py-8 relative z-10">
        {/* Animated Pi Emblem */}
        <div className="mb-8 transform hover:scale-105 transition-transform duration-500">
          <PiLogo size="xl" animated={true} />
        </div>

        {/* Brand Kicker */}
        <div className="flex items-center gap-2 mb-2">
          <span className="text-xs uppercase tracking-widest font-semibold text-amber-400/90 font-mono">
            Decentralized Pioneer Portal
          </span>
        </div>

        {/* Title */}
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white mb-2 font-display">
          Connecting to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-amber-500">Pay with Pi</span>
        </h1>

        <p className="text-sm text-slate-400 max-w-md mx-auto mb-6">
          Resolving secure encrypted pioneer payment gateway
        </p>

        {/* Progress Bar Container */}
        <div className="w-full max-w-md bg-slate-900/90 border border-purple-900/50 rounded-xl p-4 shadow-2xl shadow-purple-950/50 mb-6 backdrop-blur-md">
          {/* Header with Phase & Percentage */}
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
              {currentPhase.title}
            </span>
            <span className="font-mono text-base font-bold text-amber-400 tabular-nums">
              {Math.round(progress)}%
            </span>
          </div>

          {/* Progress Track */}
          <div className="h-2.5 w-full bg-slate-950 rounded-full overflow-hidden p-0.5 border border-slate-800">
            <div
              className="h-full rounded-full bg-gradient-to-r from-purple-600 via-amber-500 to-yellow-400 shadow-[0_0_12px_#f59e0b] transition-all duration-150 ease-out relative"
              style={{ width: `${progress}%` }}
            >
              {/* Shimmer light bar */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-pulse" />
            </div>
          </div>

          {/* Subtitle feedback */}
          <p className="text-xs text-slate-400 text-left mt-2.5 truncate font-mono">
            {currentPhase.subtitle}
          </p>
        </div>

        {/* 5-Step Milestone indicators */}
        <div className="grid grid-cols-5 gap-2 w-full max-w-md mb-6">
          {[
            { step: 1, label: 'Handshake' },
            { step: 2, label: 'Resolve' },
            { step: 3, label: 'Crypto' },
            { step: 4, label: 'Sync' },
            { step: 5, label: 'Ready' },
          ].map((item) => {
            const isDone = currentPhase.step > item.step || progress >= 100;
            const isCurrent = currentPhase.step === item.step && progress < 100;
            return (
              <div key={item.step} className="flex flex-col items-center">
                <div
                  className={`w-full h-1 rounded-full transition-all duration-300 mb-1.5 ${
                    isDone
                      ? 'bg-amber-400 shadow-[0_0_6px_#fbbf24]'
                      : isCurrent
                      ? 'bg-purple-500 animate-pulse'
                      : 'bg-slate-800'
                  }`}
                />
                <span
                  className={`text-[10px] tracking-tight font-medium ${
                    isDone
                      ? 'text-amber-300'
                      : isCurrent
                      ? 'text-purple-300'
                      : 'text-slate-600'
                  }`}
                >
                  {item.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Fast Action Skip / Launch Button */}
        <button
          onClick={onComplete}
          className="group inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-gradient-to-r from-purple-600 to-amber-600 hover:from-purple-500 hover:to-amber-500 text-white font-medium text-sm shadow-lg shadow-amber-500/10 active:scale-[0.98] transition-all"
        >
          <span>{progress >= 100 ? 'Entering Gateway...' : 'Launch Immediately'}</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      {/* Bottom Footer Info */}
      <div className="w-full max-w-4xl flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 border-t border-purple-950/60 pt-4 gap-2 relative z-10">
        <div className="flex items-center gap-3">
          <span className="flex items-center gap-1 text-slate-400">
            <Lock className="w-3.5 h-3.5 text-amber-400/80" />
            <span>End-to-End Encrypted Tunnel</span>
          </span>
          <span>·</span>
          <span>Decentralized Consensus Verified</span>
        </div>

        <div className="flex items-center gap-2 text-slate-400 font-mono">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
          <span>Pioneer Ecosystem Gateway Verified</span>
        </div>
      </div>
    </div>
  );
};
