/**
 * Gateway and Pi ecosystem utilities
 */

export interface LoadingPhase {
  title: string;
  subtitle: string;
  step: number;
}

export const TARGET_GATEWAY_URL = 'https://paywithpi.site';
export const PI_GCV_PRICE_USD = 314159;

export function normalizeGatewayUrl(input: string): string {
  const trimmed = input.trim();
  if (!trimmed) {
    return TARGET_GATEWAY_URL;
  }
  if (!/^https?:\/\//i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return trimmed;
}

export function isValidUrl(input: string): boolean {
  try {
    const normalized = normalizeGatewayUrl(input);
    const url = new URL(normalized);
    if (url.protocol !== 'http:' && url.protocol !== 'https:') return false;
    if (!url.hostname || (!url.hostname.includes('.') && url.hostname !== 'localhost')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function getLoadingPhase(progress: number): LoadingPhase {
  const clamped = Math.max(0, Math.min(100, Math.round(progress)));

  if (clamped < 25) {
    return {
      title: 'Initializing Pi Network Handshake',
      subtitle: 'Locating nearest decentralized consensus nodes...',
      step: 1,
    };
  }
  if (clamped < 55) {
    return {
      title: 'Resolving Payment Gateway',
      subtitle: 'Securing encrypted handshake with payment gateway...',
      step: 2,
    };
  }
  if (clamped < 85) {
    return {
      title: 'Pioneer Cryptographic Verification',
      subtitle: 'Validating SSL transport layers and payment hooks...',
      step: 3,
    };
  }
  if (clamped < 100) {
    return {
      title: 'Synchronizing Mainnet State',
      subtitle: 'Finalizing readiness for pioneer merchant checkout...',
      step: 4,
    };
  }
  return {
    title: 'Gateway Verified & Ready',
    subtitle: 'Welcome Pioneer! Launching Pay with Pi portal...',
    step: 5,
  };
}

export function formatPiAmount(amount: number): string {
  if (isNaN(amount) || amount < 0) return '0.000000 π';
  return `${amount.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  })} π`;
}

export function calculateFiatValue(piAmount: number, rateUsd: number): number {
  if (piAmount <= 0 || rateUsd <= 0) return 0;
  return Number((piAmount * rateUsd).toFixed(2));
}

export function generatePioneerSessionId(): string {
  const timestamp = Date.now().toString(36);
  const randomPart = Math.random().toString(36).substring(2, 7);
  return `PIO-${timestamp.toUpperCase()}-${randomPart.toUpperCase()}`;
}
