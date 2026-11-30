import { describe, it, expect, vi } from 'vitest';

/**
 * Resilient fetch helper pattern for slow-3G Indian network conditions:
 * - Enforces an AbortController timeout
 * - Retries transient network/5xx errors with bounded backoff
 */
async function fetchWithTimeoutAndRetry(
  fetcher: (signal: AbortSignal) => Promise<Response>,
  options: { timeoutMs: number; maxRetries: number; retryDelayMs?: number }
): Promise<Response> {
  const { timeoutMs, maxRetries, retryDelayMs = 10 } = options;
  let lastError: unknown;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetcher(controller.signal);
      clearTimeout(timer);
      if (response.ok || response.status < 500) {
        return response;
      }
      lastError = new Error(`HTTP ${response.status}`);
    } catch (err) {
      clearTimeout(timer);
      lastError = err;
    }

    if (attempt < maxRetries) {
      await new Promise((r) => setTimeout(r, retryDelayMs * (attempt + 1)));
    }
  }

  throw lastError;
}

describe('Slow-3G Network Resilience', () => {
  it('aborts and retries when a slow-3G request exceeds timeout, then succeeds on retry', async () => {
    let callCount = 0;
    const mockFetcher = vi.fn((signal: AbortSignal) => {
      callCount++;
      if (callCount === 1) {
        // Simulate hung slow-3G request that gets aborted by timeout
        return new Promise<Response>((_, reject) => {
          signal.addEventListener('abort', () => {
            reject(new DOMException('The operation was aborted.', 'AbortError'));
          });
        });
      }
      return Promise.resolve(new Response(JSON.stringify({ ok: true }), { status: 200 }));
    });

    const res = await fetchWithTimeoutAndRetry(mockFetcher, {
      timeoutMs: 30,
      maxRetries: 2,
      retryDelayMs: 5,
    });

    expect(res.ok).toBe(true);
    expect(mockFetcher).toHaveBeenCalledTimes(2);
  });

  it('surfaces error after exhausting retries on persistent 503 slow-3G failure', async () => {
    const mockFetcher = vi.fn(() =>
      Promise.resolve(new Response('Service Unavailable', { status: 503 }))
    );

    await expect(
      fetchWithTimeoutAndRetry(mockFetcher, {
        timeoutMs: 100,
        maxRetries: 2,
        retryDelayMs: 5,
      })
    ).rejects.toThrow('HTTP 503');

    expect(mockFetcher).toHaveBeenCalledTimes(3);
  });

  it('does not retry 4xx client validation errors', async () => {
    const mockFetcher = vi.fn(() =>
      Promise.resolve(new Response('Bad Request', { status: 400 }))
    );

    const res = await fetchWithTimeoutAndRetry(mockFetcher, {
      timeoutMs: 100,
      maxRetries: 2,
      retryDelayMs: 5,
    });

    expect(res.status).toBe(400);
    expect(mockFetcher).toHaveBeenCalledTimes(1);
  });
});
