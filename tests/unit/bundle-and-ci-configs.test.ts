import { describe, it, expect } from 'vitest';
import * as fs from 'fs';
import * as os from 'os';
import * as path from 'path';
import { checkBundleBudget, getGzipSize } from '../../scripts/check-bundle-budget';

describe('Bundle Analyzer CI Gate (scripts/check-bundle-budget.ts)', () => {
  it('throws when .next build directory does not exist', () => {
    const nonExistent = path.join(os.tmpdir(), 'does-not-exist-next-dir');
    expect(() => checkBundleBudget(nonExistent)).toThrow(/Next\.js build directory not found/);
  });

  it('passes when all routes and chunks are within gzip budget', () => {
    const tmpNext = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-gate-pass-'));
    try {
      const chunksDir = path.join(tmpNext, 'static', 'chunks');
      fs.mkdirSync(chunksDir, { recursive: true });
      fs.writeFileSync(path.join(chunksDir, 'main.js'), 'console.log("hello world");');
      fs.writeFileSync(
        path.join(tmpNext, 'app-build-manifest.json'),
        JSON.stringify({
          pages: {
            '/[locale]/page': ['static/chunks/main.js'],
          },
        })
      );

      const report = checkBundleBudget(tmpNext, 180 * 1024, 120 * 1024);
      expect(report.passed).toBe(true);
      expect(report.routes).toHaveLength(1);
      expect(report.routes[0].passed).toBe(true);
      expect(report.oversizedChunks).toHaveLength(0);
    } finally {
      fs.rmSync(tmpNext, { recursive: true, force: true });
    }
  });

  it('fails when a route or chunk exceeds the gzip budget', () => {
    const tmpNext = fs.mkdtempSync(path.join(os.tmpdir(), 'bundle-gate-fail-'));
    try {
      const chunksDir = path.join(tmpNext, 'static', 'chunks');
      fs.mkdirSync(chunksDir, { recursive: true });
      // Generate pseudo-random incompressible data > 2 KB
      const randomContent = Array.from(
        { length: 400 },
        (_, i) => `var x${i} = "${Math.random().toString(36)}_${i}";`
      ).join('\n');
      fs.writeFileSync(path.join(chunksDir, 'heavy.js'), randomContent);
      fs.writeFileSync(
        path.join(tmpNext, 'app-build-manifest.json'),
        JSON.stringify({
          pages: {
            '/[locale]/heavy': ['static/chunks/heavy.js'],
          },
        })
      );

      const { gzipBytes } = getGzipSize(path.join(chunksDir, 'heavy.js'));
      expect(gzipBytes).toBeGreaterThan(500);

      // Set tiny budget (500 bytes) to trigger failure
      const report = checkBundleBudget(tmpNext, 500, 500);
      expect(report.passed).toBe(false);
      expect(report.routes[0].passed).toBe(false);
      expect(report.oversizedChunks.length).toBeGreaterThan(0);
    } finally {
      fs.rmSync(tmpNext, { recursive: true, force: true });
    }
  });
});

describe('QA & CI Config Verification', () => {
  it('lighthouserc.json enforces required performance (>=0.8) and accessibility (>=0.95) budgets', () => {
    const lhciPath = path.resolve(process.cwd(), 'lighthouserc.json');
    const lhci = JSON.parse(fs.readFileSync(lhciPath, 'utf-8'));

    expect(lhci.ci.collect.settings.preset).toBe('mobile');
    expect(lhci.ci.collect.url.length).toBeGreaterThanOrEqual(3);
    expect(lhci.ci.assert.assertions['categories:performance'][1].minScore).toBeGreaterThanOrEqual(
      0.8
    );
    expect(
      lhci.ci.assert.assertions['categories:accessibility'][1].minScore
    ).toBeGreaterThanOrEqual(0.95);
    expect(
      lhci.ci.assert.assertions['categories:best-practices'][1].minScore
    ).toBeGreaterThanOrEqual(0.9);
    expect(lhci.ci.assert.assertions['categories:seo'][1].minScore).toBeGreaterThanOrEqual(0.9);
  });

  it('vitest.config.ts enforces coverage thresholds (80/75/80/80)', () => {
    const vitestConfig = fs.readFileSync(path.resolve(process.cwd(), 'vitest.config.ts'), 'utf-8');
    expect(vitestConfig).toContain('statements: 80');
    expect(vitestConfig).toContain('branches: 75');
    expect(vitestConfig).toContain('functions: 80');
    expect(vitestConfig).toContain('lines: 80');
  });

  it('playwright.config.ts includes mobile (375), tablet (768), desktop (1280), firefox, and webkit', () => {
    const pwConfig = fs.readFileSync(path.resolve(process.cwd(), 'playwright.config.ts'), 'utf-8');
    expect(pwConfig).toContain('chromium-mobile-375');
    expect(pwConfig).toContain('chromium-tablet-768');
    expect(pwConfig).toContain('chromium-desktop-1280');
    expect(pwConfig).toContain('firefox');
    expect(pwConfig).toContain('webkit');
  });
});
