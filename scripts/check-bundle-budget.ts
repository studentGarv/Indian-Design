import * as fs from 'fs';
import * as path from 'path';
import * as zlib from 'zlib';

export interface RouteBudgetResult {
  route: string;
  rawBytes: number;
  gzipBytes: number;
  budgetBytes: number;
  passed: boolean;
}

export interface BundleBudgetReport {
  passed: boolean;
  maxRouteGzipBytes: number;
  maxChunkGzipBytes: number;
  routes: RouteBudgetResult[];
  oversizedChunks: Array<{ file: string; gzipBytes: number; budgetBytes: number }>;
}

/**
 * Default JS budget: 180 KB gzipped per route initial JS, 120 KB gzipped per individual chunk.
 */
export const DEFAULT_MAX_ROUTE_GZIP_BYTES = 180 * 1024;
export const DEFAULT_MAX_CHUNK_GZIP_BYTES = 120 * 1024;

/**
 * Computes the gzipped byte size of a file.
 */
export function getGzipSize(filePath: string): { rawBytes: number; gzipBytes: number } {
  const buffer = fs.readFileSync(filePath);
  const gzipped = zlib.gzipSync(buffer);
  return { rawBytes: buffer.length, gzipBytes: gzipped.length };
}

/**
 * Checks Next.js build output in `.next/` against route and chunk JS budgets.
 */
export function checkBundleBudget(
  nextDir: string = path.resolve(process.cwd(), '.next'),
  maxRouteGzipBytes: number = DEFAULT_MAX_ROUTE_GZIP_BYTES,
  maxChunkGzipBytes: number = DEFAULT_MAX_CHUNK_GZIP_BYTES
): BundleBudgetReport {
  if (!fs.existsSync(nextDir)) {
    throw new Error(`Next.js build directory not found at ${nextDir}. Run "npm run build" first.`);
  }

  const staticChunksDir = path.join(nextDir, 'static', 'chunks');
  const oversizedChunks: Array<{ file: string; gzipBytes: number; budgetBytes: number }> = [];
  const sizeCache = new Map<string, { rawBytes: number; gzipBytes: number }>();

  const measureStaticAsset = (relAssetPath: string): { rawBytes: number; gzipBytes: number } => {
    const normalized = relAssetPath.replace(/^\/+/, '');
    if (sizeCache.has(normalized)) {
      return sizeCache.get(normalized)!;
    }
    const fullPath = path.join(nextDir, normalized);
    if (!fs.existsSync(fullPath)) {
      return { rawBytes: 0, gzipBytes: 0 };
    }
    const sizes = getGzipSize(fullPath);
    sizeCache.set(normalized, sizes);
    return sizes;
  };

  // Scan all JS chunks in .next/static/chunks
  if (fs.existsSync(staticChunksDir)) {
    const walkChunks = (dir: string) => {
      for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
        const full = path.join(dir, entry.name);
        if (entry.isDirectory()) {
          walkChunks(full);
        } else if (entry.isFile() && entry.name.endsWith('.js')) {
          const { gzipBytes } = getGzipSize(full);
          if (gzipBytes > maxChunkGzipBytes) {
            oversizedChunks.push({
              file: path.relative(nextDir, full),
              gzipBytes,
              budgetBytes: maxChunkGzipBytes,
            });
          }
        }
      }
    };
    walkChunks(staticChunksDir);
  }

  // Parse app-build-manifest.json or build-manifest.json for per-route JS budgets
  const routes: RouteBudgetResult[] = [];
  const appManifestPath = path.join(nextDir, 'app-build-manifest.json');
  const pagesManifestPath = path.join(nextDir, 'build-manifest.json');

  if (fs.existsSync(appManifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(appManifestPath, 'utf-8')) as {
      pages?: Record<string, string[]>;
    };
    for (const [route, files] of Object.entries(manifest.pages ?? {})) {
      const jsFiles = files.filter((f) => f.endsWith('.js'));
      let rawBytes = 0;
      let gzipBytes = 0;
      for (const file of jsFiles) {
        const s = measureStaticAsset(file);
        rawBytes += s.rawBytes;
        gzipBytes += s.gzipBytes;
      }
      routes.push({
        route,
        rawBytes,
        gzipBytes,
        budgetBytes: maxRouteGzipBytes,
        passed: gzipBytes <= maxRouteGzipBytes,
      });
    }
  } else if (fs.existsSync(pagesManifestPath)) {
    const manifest = JSON.parse(fs.readFileSync(pagesManifestPath, 'utf-8')) as {
      pages?: Record<string, string[]>;
    };
    for (const [route, files] of Object.entries(manifest.pages ?? {})) {
      const jsFiles = files.filter((f) => f.endsWith('.js'));
      let rawBytes = 0;
      let gzipBytes = 0;
      for (const file of jsFiles) {
        const s = measureStaticAsset(file);
        rawBytes += s.rawBytes;
        gzipBytes += s.gzipBytes;
      }
      routes.push({
        route,
        rawBytes,
        gzipBytes,
        budgetBytes: maxRouteGzipBytes,
        passed: gzipBytes <= maxRouteGzipBytes,
      });
    }
  }

  const allRoutesPassed = routes.every((r) => r.passed);
  const passed = allRoutesPassed && oversizedChunks.length === 0;

  return {
    passed,
    maxRouteGzipBytes,
    maxChunkGzipBytes,
    routes,
    oversizedChunks,
  };
}

function formatKb(bytes: number): string {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

if (require.main === module) {
  const maxRouteKb = Number(process.env.BUNDLE_BUDGET_ROUTE_KB || '180');
  const maxChunkKb = Number(process.env.BUNDLE_BUDGET_CHUNK_KB || '120');

  const report = checkBundleBudget(
    path.resolve(process.cwd(), '.next'),
    maxRouteKb * 1024,
    maxChunkKb * 1024
  );

  console.log('=== Bundle Budget Report ===');
  for (const r of report.routes) {
    const status = r.passed ? 'PASS' : 'FAIL';
    console.log(
      `[${status}] ${r.route}: ${formatKb(r.gzipBytes)} gzip (${formatKb(r.rawBytes)} raw) / budget ${formatKb(r.budgetBytes)}`
    );
  }

  if (report.oversizedChunks.length > 0) {
    console.error('\nOversized chunks:');
    for (const c of report.oversizedChunks) {
      console.error(`  [FAIL] ${c.file}: ${formatKb(c.gzipBytes)} > ${formatKb(c.budgetBytes)}`);
    }
  }

  if (!report.passed) {
    console.error('\nBundle budget check FAILED.');
    process.exit(1);
  }

  console.log('\nBundle budget check PASSED.');
}
