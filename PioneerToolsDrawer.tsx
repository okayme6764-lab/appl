import React, { useState } from 'react';
import {
  X,
  ExternalLink,
  ShieldCheck,
  Calculator,
  Lock,
  Radio,
  Zap,
} from 'lucide-react';
import { PiLogo } from './PiLogo';
import { calculateFiatValue, formatPiAmount, PI_GCV_PRICE_USD } from '../utils/gateway';

interface PioneerToolsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PioneerToolsDrawer: React.FC<PioneerToolsDrawerProps> = ({
  isOpen,
  onClose,
}) => {
  const [piInput, setPiInput] = useState<string>('3.14');
  const [selectedRate, setSelectedRate] = useState<number>(PI_GCV_PRICE_USD);

  if (!isOpen) return null;

  const parsedPi = parseFloat(piInput) || 0;
  const convertedUsd = calculateFiatValue(parsedPi, selectedRate);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer content */}
      <div className="relative w-full max-w-md bg-[#130826] border-l border-purple-800/40 text-slate-100 p-6 flex flex-col h-full shadow-2xl overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-purple-900/50">
          <div className="flex items-center gap-2.5">
            <PiLogo size="sm" />
            <div>
              <h2 className="text-base font-bold text-white font-display">Pioneer Gateway Tools</h2>
              <p className="text-xs text-slate-400">Utilities & Verified Security</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-purple-950 transition-colors"
            aria-label="Close Pioneer Tools"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Section 1: Gateway Connection Status */}
        <div className="mt-6">
          <label className="text-xs font-semibold text-amber-400 uppercase tracking-wider block mb-2 font-mono">
            Gateway Connection
          </label>
          <div className="bg-[#090312] border border-purple-900/60 rounded-xl p-3.5 space-y-2.5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-semibold text-slate-200">Verified Pioneer Tunnel</span>
              </div>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-950/80 border border-emerald-800/50 text-emerald-300">
                Active
              </span>
            </div>
            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-1 border-t border-purple-950/80">
              <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                <Radio className="w-3 h-3 text-emerald-400 animate-pulse" />
                Status: Operational
              </span>
              <span className="font-mono">Ping: ~18ms</span>
            </div>
          </div>
        </div>

        {/* Section 2: Pi Payment & Value Calculator */}
        <div className="mt-6 pt-6 border-t border-purple-900/40">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-amber-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Calculator className="w-3.5 h-3.5 text-amber-400" />
              Pi Payment Calculator
            </span>
          </div>

          <div className="bg-[#0b0416] border border-purple-800/40 rounded-xl p-4">
            <div className="mb-3">
              <label className="text-xs text-slate-400 block mb-1">Enter Amount in Pi (π)</label>
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={piInput}
                  onChange={(e) => setPiInput(e.target.value)}
                  className="w-full bg-[#180b30] border border-purple-700/50 rounded-lg px-3 py-2 text-sm text-white font-mono focus:outline-none focus:border-amber-400"
                  placeholder="0.00"
                />
                <span className="absolute right-3 top-2 text-sm font-bold text-amber-400">π</span>
              </div>
            </div>

            <div className="mb-4">
              <label className="text-xs text-slate-400 block mb-1">Benchmark Valuation Rate</label>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedRate(PI_GCV_PRICE_USD)}
                  className={`py-1.5 px-2.5 rounded-lg text-xs font-medium border text-center transition-all ${
                    selectedRate === PI_GCV_PRICE_USD
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-semibold'
                      : 'bg-[#180b30] border-purple-800/50 text-slate-300 hover:border-purple-600'
                  }`}
                >
                  GCV ($314,159/π)
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedRate(50.0)}
                  className={`py-1.5 px-2.5 rounded-lg text-xs font-medium border text-center transition-all ${
                    selectedRate === 50.0
                      ? 'bg-amber-500/20 border-amber-400 text-amber-300 font-semibold'
                      : 'bg-[#180b30] border-purple-800/50 text-slate-300 hover:border-purple-600'
                  }`}
                >
                  Standard ($50.00/π)
                </button>
              </div>
            </div>

            {/* Calculated Output */}
            <div className="bg-[#1c0d38] rounded-lg p-3 flex items-center justify-between border border-purple-600/30">
              <div>
                <span className="text-[11px] text-slate-400 block">Estimated Fiat Value</span>
                <span className="text-lg font-bold text-emerald-400 font-mono tabular-nums">
                  ${convertedUsd.toLocaleString('en-US', { minimumFractionDigits: 2 })} USD
                </span>
              </div>
              <div className="text-right">
                <span className="text-[11px] text-slate-400 block">Formatted Pi</span>
                <span className="text-xs font-semibold text-amber-300 font-mono">
                  {formatPiAmount(parsedPi)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Pioneer Safety & Security Guidelines */}
        <div className="mt-6 pt-6 border-t border-purple-900/40">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-400 uppercase tracking-wider mb-3 font-mono">
            <ShieldCheck className="w-3.5 h-3.5 text-amber-400" />
            Pioneer Security Protocol
          </div>

          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-purple-950/40 border border-purple-900/40">
              <Lock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-100 block">Never share your 24-word Passphrase</strong>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  The Pi Core Team and authentic merchants will NEVER ask for your secret passphrase.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-2.5 p-3 rounded-lg bg-purple-950/40 border border-purple-900/40">
              <Zap className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <div>
                <strong className="text-slate-100 block">Verified Pi App Environment</strong>
                <p className="text-slate-400 text-[11px] mt-0.5">
                  Always verify payment requests through the official Pi Browser or verified payment gateways.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Official Ecosystem Resources */}
        <div className="mt-6 pt-6 border-t border-purple-900/40 mb-4">
          <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2 font-mono">
            Ecosystem Directory
          </span>
          <div className="grid grid-cols-2 gap-2 text-xs">
            <a
              href="https://minepi.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors"
            >
              <span>MinePi.com</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
            <a
              href="https://minepi.com/white-paper/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-2.5 rounded-lg bg-slate-900/60 hover:bg-slate-800 border border-slate-800 text-slate-200 transition-colors"
            >
              <span>Pi Whitepaper</span>
              <ExternalLink className="w-3 h-3 text-slate-500" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
