import test from 'node:test';
import assert from 'node:assert/strict';
import {
  normalizeGatewayUrl,
  isValidUrl,
  getLoadingPhase,
  formatPiAmount,
  calculateFiatValue,
  generatePioneerSessionId,
  TARGET_GATEWAY_URL,
  PI_GCV_PRICE_USD,
} from './gateway';

test('normalizeGatewayUrl adds https if missing', () => {
  assert.equal(normalizeGatewayUrl('www.paywithpi.site'), 'https://www.paywithpi.site');
  assert.equal(normalizeGatewayUrl('paywithpi.site'), 'https://paywithpi.site');
  assert.equal(normalizeGatewayUrl('https://paywithpi.site'), 'https://paywithpi.site');
  assert.equal(normalizeGatewayUrl(''), TARGET_GATEWAY_URL);
});

test('isValidUrl validates correctly', () => {
  assert.equal(isValidUrl('www.paywithpi.site'), true);
  assert.equal(isValidUrl('https://paywithpi.site'), true);
  assert.equal(isValidUrl('invalid://///::'), false);
});

test('getLoadingPhase progresses across 5 distinct milestones', () => {
  const p1 = getLoadingPhase(10);
  assert.equal(p1.step, 1);
  assert.match(p1.title, /Initializing Pi Network/);

  const p2 = getLoadingPhase(35);
  assert.equal(p2.step, 2);
  assert.match(p2.title, /Resolving Payment Gateway/);

  const p3 = getLoadingPhase(70);
  assert.equal(p3.step, 3);
  assert.match(p3.title, /Pioneer Cryptographic/);

  const p4 = getLoadingPhase(90);
  assert.equal(p4.step, 4);
  assert.match(p4.title, /Synchronizing Mainnet/);

  const p5 = getLoadingPhase(100);
  assert.equal(p5.step, 5);
  assert.match(p5.title, /Gateway Verified/);
});

test('formatPiAmount displays standard Pi symbol and precision', () => {
  assert.equal(formatPiAmount(3.14159), '3.14159 π');
  assert.equal(formatPiAmount(100), '100.00 π');
  assert.equal(formatPiAmount(-5), '0.000000 π');
});

test('calculateFiatValue computes conversion accurately with GCV rate of $314,159', () => {
  assert.equal(PI_GCV_PRICE_USD, 314159);
  assert.equal(calculateFiatValue(1, PI_GCV_PRICE_USD), 314159);
  assert.equal(calculateFiatValue(10, PI_GCV_PRICE_USD), 3141590);
  assert.equal(calculateFiatValue(0, 50), 0);
  assert.equal(calculateFiatValue(5, -10), 0);
});

test('generatePioneerSessionId produces formatted identifier', () => {
  const sessionId = generatePioneerSessionId();
  assert.match(sessionId, /^PIO-[A-Z0-9]+-[A-Z0-9]+$/);
});
