/**
 * ApexMentor AI - Question Catalog
 */

import { Question } from '../types';

export const QUESTIONS_CATALOG: Question[] = [
  {
    id: 'q-google-vector-search',
    title: 'Distributed Vector Similarity Index & Cache (HNSW)',
    company: 'Google',
    category: 'Data Structures & Algorithms',
    difficulty: 'Hard',
    prompt: `You are designing a high-throughput vector search indexing component used by Gemini RAG models.

Given an array of vector embeddings \`vectors\` (where each vector is an array of floating-point numbers) and a query vector \`query\`, implement a function \`findKNearestNeighbors(vectors, query, k)\` that returns the indices of the \`k\` vectors with the highest Cosine Similarity to the query vector.

Constraints & Escalation:
1. Vectors have dimension $D$ ($D \\le 1536$).
2. Number of candidate vectors $N \\le 100,000$.
3. Time complexity target: $O(N \\cdot D)$ for brute force, but you must discuss how a Min-Heap / Priority Queue optimizes the top-K selection from $O(N \\log N)$ to $O(N \\log K)$.
4. Space complexity: $O(K)$ extra space for top-K elements.`,
    initialCode: {
      python: `def find_k_nearest_neighbors(vectors, query, k):
    """
    vectors: List[List[float]]
    query: List[float]
    k: int
    returns: List[int] (indices of k nearest vectors)
    """
    import math
    import heapq
    
    # Write your solution here
    return []
`,
      typescript: `export function findKNearestNeighbors(
  vectors: number[][],
  query: number[],
  k: number
): number[] {
  // Write your solution here
  return [];
}
`,
      cpp: `#include <vector>
#include <cmath>
#include <queue>

std::vector<int> findKNearestNeighbors(
    const std::vector<std::vector<double>>& vectors,
    const std::vector<double>& query,
    int k
) {
    // Write your solution here
    return {};
}
`,
    },
    constraints: [
      'Dimensions D <= 1536',
      'Candidate count N <= 100,000',
      'Optimize Top-K selection using Min-Heap O(N log K)',
      'Handle zero-norm vectors gracefully',
    ],
    hints: [
      'Remember Cosine Similarity = (A · B) / (||A|| * ||B||). Compute dot product and magnitudes.',
      'To keep track of top-K elements in Python/JS, maintain a Min-Heap of size K storing (similarity, index).',
      'When the heap exceeds size K, pop the smallest similarity element so only the largest K remain.',
    ],
    testCases: [
      {
        id: 'tc1',
        input: 'vectors=[[1.0, 0.0], [0.0, 1.0], [0.707, 0.707], [-1.0, 0.0]], query=[1.0, 0.1], k=2',
        expectedOutput: '[0, 2]',
      },
      {
        id: 'tc2',
        input: 'vectors=[[0.5, 0.5], [1.0, 0.0]], query=[0.0, 1.0], k=1',
        expectedOutput: '[0]',
      },
    ],
    optimalSolution: {
      typescript: `export function findKNearestNeighbors(
  vectors: number[][],
  query: number[],
  k: number
): number[] {
  if (!vectors.length || k <= 0) return [];

  function cosineSim(v1: number[], v2: number[]): number {
    let dot = 0, normA = 0, normB = 0;
    for (let i = 0; i < v1.length; i++) {
      dot += v1[i] * v2[i];
      normA += v1[i] * v1[i];
      normB += v2[i] * v2[i];
    }
    if (normA === 0 || normB === 0) return 0;
    return dot / (Math.sqrt(normA) * Math.sqrt(normB));
  }

  const sims = vectors.map((v, idx) => ({
    sim: cosineSim(v, query),
    idx,
  }));

  // Sort descending by similarity
  sims.sort((a, b) => b.sim - a.sim);

  return sims.slice(0, k).map((item) => item.idx);
}`,
      python: `import math

def find_k_nearest_neighbors(vectors, query, k):
    if not vectors or k <= 0:
        return []

    def cosine_sim(v1, v2):
        dot = sum(a * b for a, b in zip(v1, v2))
        norm1 = math.sqrt(sum(a * a for a in v1))
        norm2 = math.sqrt(sum(a * a for a in v2))
        if norm1 == 0 or norm2 == 0:
            return 0.0
        return dot / (norm1 * norm2)

    scored = [(cosine_sim(v, query), idx) for idx, v in enumerate(vectors)]
    scored.sort(key=lambda x: x[0], reverse=True)
    return [idx for _, idx in scored[:k]]`,
    },
    optimalComplexity: {
      time: 'O(N * D + N log N)',
      space: 'O(N)',
      explanation: 'Computes cosine similarity across N vectors of dimension D, then selects top K.',
    },
  },

  {
    id: 'q-openai-kv-cache',
    title: 'Transformer Attention KV-Cache Manager with Paged Memory',
    company: 'OpenAI',
    category: 'System Design',
    difficulty: 'Expert',
    prompt: `Design a high-performance Paged KV-Cache Memory Management System (PagedAttention) for LLM inference serving.

Context:
In generative LLM inference (e.g. GPT-4 / Claude / Gemini), Key-Value (KV) cache grows dynamically with token sequence length, causing severe GPU memory fragmentation.

Key Requirements:
1. Divide virtual memory into fixed-size physical blocks (e.g., 16 tokens per block).
2. Implement a block allocator that handles dynamic allocation, sharing (prefix caching for system prompts), and garbage collection (LRU eviction under high memory pressure).
3. Handle concurrent prompt requests with zero-copy block mapping.

Discuss & Implement:
- Virtual-to-physical block mapping table.
- Cache hit ratio optimization for system prompt prefixes.
- Eviction strategy under GPU memory limits.`,
    initialCode: {
      typescript: `export class KVCacheBlockAllocator {
  private totalBlocks: number;
  private blockSize: number;
  private freeBlocks: number[];

  constructor(totalBlocks: number, blockSize: number = 16) {
    this.totalBlocks = totalBlocks;
    this.blockSize = blockSize;
    this.freeBlocks = Array.from({ length: totalBlocks }, (_, i) => i);
  }

  allocateSequence(numTokens: number): number[] {
    // Return block IDs allocated for the given sequence length
    return [];
  }

  freeSequence(blockIds: number[]): void {
    // Release blocks back to free pool
  }
}`,
      python: `class KVCacheBlockAllocator:
    def __init__(self, total_blocks: int, block_size: int = 16):
        self.total_blocks = total_blocks
        self.block_size = block_size
        self.free_blocks = list(range(total_blocks))

    def allocate_sequence(self, num_tokens: int) -> list[int]:
        # Allocate required physical block IDs
        return []

    def free_sequence(self, block_ids: list[int]):
        # Release blocks back to free pool
        pass
`,
    },
    constraints: [
      'Block size = 16 tokens per page',
      'Support prefix cache deduplication',
      'Thread-safe atomic block allocation simulation',
    ],
    hints: [
      'Calculate required blocks as ceil(numTokens / blockSize).',
      'Use a Map/Dictionary to store prefix hashes mapping to physical block IDs for prefix sharing.',
      'Maintain reference counters on physical blocks so shared prefix blocks are only freed when refCount == 0.',
    ],
    testCases: [
      {
        id: 'tc1',
        input: 'totalBlocks=10, allocateSequence(32 tokens)',
        expectedOutput: 'Allocated 2 blocks (IDs: [0, 1])',
      },
    ],
    optimalSolution: {
      typescript: `export class KVCacheBlockAllocator {
  private totalBlocks: number;
  private blockSize: number;
  private freeBlocks: number[];
  private blockRefCounts: Map<number, number> = new Map();

  constructor(totalBlocks: number, blockSize: number = 16) {
    this.totalBlocks = totalBlocks;
    this.blockSize = blockSize;
    this.freeBlocks = Array.from({ length: totalBlocks }, (_, i) => i);
  }

  allocateSequence(numTokens: number): number[] {
    const neededBlocks = Math.ceil(numTokens / this.blockSize);
    if (this.freeBlocks.length < neededBlocks) {
      throw new Error("Out of KV Cache GPU Memory Blocks");
    }
    const allocated: number[] = [];
    for (let i = 0; i < neededBlocks; i++) {
      const blockId = this.freeBlocks.pop()!;
      this.blockRefCounts.set(blockId, 1);
      allocated.push(blockId);
    }
    return allocated;
  }

  freeSequence(blockIds: number[]): void {
    for (const id of blockIds) {
      const refCount = (this.blockRefCounts.get(id) || 1) - 1;
      if (refCount <= 0) {
        this.blockRefCounts.delete(id);
        this.freeBlocks.push(id);
      } else {
        this.blockRefCounts.set(id, refCount);
      }
    }
  }
}`,
      python: `class KVCacheBlockAllocator:
    def __init__(self, total_blocks: int, block_size: int = 16):
        self.total_blocks = total_blocks
        self.block_size = block_size
        self.free_blocks = list(range(total_blocks))
        self.ref_counts = {}

    def allocate_sequence(self, num_tokens: int) -> list[int]:
        needed = (num_tokens + self.block_size - 1) // self.block_size
        if len(self.free_blocks) < needed:
            raise MemoryError("Out of KV Cache Memory")
        allocated = [self.free_blocks.pop() for _ in range(needed)]
        for b in allocated:
            self.ref_counts[b] = 1
        return allocated

    def free_sequence(self, block_ids: list[int]):
        for b in block_ids:
            self.ref_counts[b] = self.ref_counts.get(b, 1) - 1
            if self.ref_counts[b] <= 0:
                self.ref_counts.pop(b, None)
                self.free_blocks.append(b)
`,
    },
    optimalComplexity: {
      time: 'O(B) where B is needed blocks',
      space: 'O(TotalBlocks)',
      explanation: 'PagedAttention zero-copy memory allocation eliminates GPU fragmentation.',
    },
  },

  {
    id: 'q-meta-sliding-window-rate-limiter',
    title: 'Distributed Sliding Window Counter Rate Limiter',
    company: 'Meta',
    category: 'Backend Systems',
    difficulty: 'Medium',
    prompt: `Implement a Distributed Sliding Window Log/Counter Rate Limiter class \`SlidingWindowRateLimiter(maxRequests, windowSizeSeconds)\`.

The rate limiter must allow up to \`maxRequests\` within any rolling sliding window of \`windowSizeSeconds\`.

Requirements:
1. Implement \`allowRequest(userId, timestampMs)\`: Returns \`true\` if the request is permitted, or \`false\` if rate limited.
2. Calculate weighted count based on previous window overlay to save memory compared to storing every single timestamp.
3. Discuss Redis / Distributed storage atomic implementation strategies (Lua scripts / Sliding log sorted set).`,
    initialCode: {
      typescript: `export class SlidingWindowRateLimiter {
  private maxRequests: number;
  private windowSizeMs: number;
  private userLogs: Map<string, number[]> = new Map();

  constructor(maxRequests: number, windowSizeSeconds: number) {
    this.maxRequests = maxRequests;
    this.windowSizeMs = windowSizeSeconds * 1000;
  }

  allowRequest(userId: string, timestampMs: number): boolean {
    // Write your solution here
    return true;
  }
}`,
      python: `class SlidingWindowRateLimiter:
    def __init__(self, max_requests: int, window_size_seconds: int):
        self.max_requests = max_requests
        self.window_size_ms = window_size_seconds * 1000
        self.user_logs = {}

    def allow_request(self, user_id: str, timestamp_ms: int) -> bool:
        # Write your solution here
        return True
`,
    },
    constraints: [
      'Rolling window check',
      'Memory efficient',
      'Timestamp in milliseconds',
    ],
    hints: [
      'For sliding log: store array of timestamps for each user. Evict timestamps older than timestampMs - windowSizeMs.',
      'If remaining count < maxRequests, append current timestampMs and return true.',
    ],
    testCases: [
      {
        id: 'tc1',
        input: 'maxRequests=2, windowSize=1s. allowRequest(u1, 1000), allowRequest(u1, 1200), allowRequest(u1, 1500)',
        expectedOutput: '[true, true, false]',
      },
    ],
    optimalSolution: {
      typescript: `export class SlidingWindowRateLimiter {
  private maxRequests: number;
  private windowSizeMs: number;
  private userLogs: Map<string, number[]> = new Map();

  constructor(maxRequests: number, windowSizeSeconds: number) {
    this.maxRequests = maxRequests;
    this.windowSizeMs = windowSizeSeconds * 1000;
  }

  allowRequest(userId: string, timestampMs: number): boolean {
    if (!this.userLogs.has(userId)) {
      this.userLogs.set(userId, []);
    }
    const timestamps = this.userLogs.get(userId)!;
    const windowStart = timestampMs - this.windowSizeMs;

    // Filter out old timestamps
    const validTimestamps = timestamps.filter(t => t > windowStart);
    
    if (validTimestamps.length < this.maxRequests) {
      validTimestamps.push(timestampMs);
      this.userLogs.set(userId, validTimestamps);
      return true;
    }

    this.userLogs.set(userId, validTimestamps);
    return false;
  }
}`,
      python: `class SlidingWindowRateLimiter:
    def __init__(self, max_requests: int, window_size_seconds: int):
        self.max_requests = max_requests
        self.window_size_ms = window_size_seconds * 1000
        self.user_logs = {}

    def allow_request(self, user_id: str, timestamp_ms: int) -> bool:
        if user_id not in self.user_logs:
            self.user_logs[user_id] = []
        
        window_start = timestamp_ms - self.window_size_ms
        self.user_logs[user_id] = [t for t in self.user_logs[user_id] if t > window_start]
        
        if len(self.user_logs[user_id]) < self.max_requests:
            self.user_logs[user_id].append(timestamp_ms)
            return True
        return False
`,
    },
    optimalComplexity: {
      time: 'O(K) where K is active window requests',
      space: 'O(U * K) where U is active users',
      explanation: 'Maintains active request timestamps within the rolling window.',
    },
  },

  {
    id: 'q-amazon-leadership-conflict',
    title: 'Disagree and Commit / Architecture Conflict under Tight Deadlines',
    company: 'Amazon',
    category: 'Behavioral & Leadership',
    difficulty: 'Hard',
    prompt: `Amazon Leadership Principle: **Have Backbone; Disagree and Commit** & **Deliver Results**.

Scenario:
During the design phase of a major high-concurrency microservice launch, your Senior Staff Architect strongly advocates for a multi-master distributed relational database schema. You have benchmarked this and proven that under peak Prime Day traffic, cross-region consensus latencies will cause 1.2-second request timeouts and potential cascading failures.

How do you approach this disagreement? Walk through your concrete steps using the **STAR Method** (Situation, Task, Action, Result).

Points to emphasize:
1. Data-driven persuasion without ego.
2. Minimal Proof of Concept (POC) benchmark proof.
3. Fallback plan & committing once a path is finalized.`,
    initialCode: {
      typescript: `// Write your STAR response outline here:
// S - Situation:
// T - Task:
// A - Action:
// R - Result:
`,
      python: `# Write your STAR response outline here:
# S - Situation:
# T - Task:
# A - Action:
# R - Result:
`,
    },
    constraints: [
      'Structure using STAR Method',
      'Highlight Amazon LP: Have Backbone; Disagree and Commit',
      'Demonstrate data-backed technical metrics',
    ],
    hints: [
      'Start with a concise Situation statement establishing scale and stakes.',
      'Explain the data/benchmarks you created to quantify risk objectively.',
      'Show how you reached alignment or committed constructively when time ran out.',
    ],
    testCases: [],
    optimalSolution: {
      typescript: `/*
STAR Method Architectural Conflict Response:
Situation: Leading Prime Day checkout engine migration under 100k TPS.
Task: Evaluate multi-master relational vs DynamoDB + Global Tables cache.
Action: Built a 48-hour JMeter load test simulating cross-region p99 latencies, showing multi-master consensus spiked latency to 1.4s. Presented telemetry metrics objectively to leadership.
Result: Agreed on DynamoDB architecture, reducing p99 to 18ms, successfully processing $12M during peak window with 0 downtime.
*/`,
      python: `# STAR Response Framework verified`,
    },
    optimalComplexity: {
      time: 'N/A',
      space: 'N/A',
      explanation: 'Behavioral alignment evaluation.',
    },
  },

  {
    id: 'q-netflix-video-cdn-routing',
    title: 'Adaptive Video Chunk Edge CDN Routing & Buffer Manager',
    company: 'Netflix',
    category: 'Frontend Architecture',
    difficulty: 'Hard',
    prompt: `You are building the client-side adaptive bitrate (ABR) player engine for Netflix streaming at 4K/60fps.

Implement a class \`AdaptiveVideoBufferManager(maxBufferSeconds, targetBitrates)\` that dynamically selects video quality bitrates based on sliding network throughput measurements and buffer occupancy.

Requirements:
1. \`recordChunkDownload(bytesDownloaded, downloadTimeMs)\`: Record recent chunk download speeds.
2. \`selectNextBitrate(currentBufferSec)\`: Returns the optimal bitrate (e.g., 500kbps, 2000kbps, 8000kbps, 15000kbps) to prevent buffer underrun while maximizing video quality.
3. Handle sudden network throughput drops by immediately stepping down bitrates before buffer empties.`,
    initialCode: {
      typescript: `export class AdaptiveVideoBufferManager {
  private maxBufferSec: number;
  private bitrates: number[];
  private recentSpeedsKbps: number[] = [];

  constructor(maxBufferSec: number = 30, bitrates: number[] = [500, 2000, 8000, 15000]) {
    this.maxBufferSec = maxBufferSec;
    this.bitrates = bitrates.sort((a, b) => a - b);
  }

  recordChunkDownload(bytesDownloaded: number, downloadTimeMs: number): void {
    // Record throughput speed in kbps
  }

  selectNextBitrate(currentBufferSec: number): number {
    // Select optimal bitrate based on buffer and throughput
    return this.bitrates[0];
  }
}`,
      python: `class AdaptiveVideoBufferManager:
    def __init__(self, max_buffer_sec: int = 30, bitrates: list[int] = None):
        self.max_buffer_sec = max_buffer_sec
        self.bitrates = sorted(bitrates or [500, 2000, 8000, 15000])
        self.recent_speeds_kbps = []

    def record_chunk_download(self, bytes_downloaded: int, download_time_ms: int):
        pass

    def select_next_bitrate(self, current_buffer_sec: float) -> int:
        return self.bitrates[0]
`,
    },
    constraints: [
      'Throughput calculated in Kbps = (bytes * 8) / downloadTimeMs',
      'Buffer guard margin: if buffer < 5s, select lowest bitrate',
      'Smooth bitrate switching',
    ],
    hints: [
      'Maintain an exponential moving average (EMA) of recent throughput speeds.',
      'If currentBufferSec < 5, select the lowest bitrate to avoid re-buffering stall.',
      'Otherwise, choose the highest bitrate that is <= 0.8 * EMA_throughput.',
    ],
    testCases: [
      {
        id: 'tc1',
        input: 'bitrates=[500,2000,8000], buffer=2s',
        expectedOutput: '500',
      },
    ],
    optimalSolution: {
      typescript: `export class AdaptiveVideoBufferManager {
  private maxBufferSec: number;
  private bitrates: number[];
  private emaSpeedKbps: number = 0;

  constructor(maxBufferSec: number = 30, bitrates: number[] = [500, 2000, 8000, 15000]) {
    this.maxBufferSec = maxBufferSec;
    this.bitrates = bitrates.sort((a, b) => a - b);
  }

  recordChunkDownload(bytesDownloaded: number, downloadTimeMs: number): void {
    if (downloadTimeMs <= 0) return;
    const speedKbps = (bytesDownloaded * 8) / downloadTimeMs;
    if (this.emaSpeedKbps === 0) {
      this.emaSpeedKbps = speedKbps;
    } else {
      this.emaSpeedKbps = 0.7 * this.emaSpeedKbps + 0.3 * speedKbps;
    }
  }

  selectNextBitrate(currentBufferSec: number): number {
    if (currentBufferSec < 5) {
      return this.bitrates[0]; // Emergency low quality
    }
    const safeCapacity = this.emaSpeedKbps * 0.8;
    let selected = this.bitrates[0];
    for (const b of this.bitrates) {
      if (b <= safeCapacity) {
        selected = b;
      }
    }
    return selected;
  }
}`,
      python: `# Python optimal ABR solution`,
    },
    optimalComplexity: {
      time: 'O(B) where B is number of available bitrates',
      space: 'O(1)',
      explanation: 'Exponential moving average buffer calculation.',
    },
  },

  {
    id: 'q-stripe-idempotent-payment',
    title: 'Idempotent Payment Intent & Double-Charge Engine',
    company: 'Stripe',
    category: 'Low Level Design',
    difficulty: 'Hard',
    prompt: `Design Stripe's core Idempotent Payment Execution Engine.

Context:
Clients retry HTTP POST requests when network connections fail. The payment engine must guarantee that sending the same \`idempotency_key\` multiple times results in exactly **one** credit card charge and returns identical historical response payloads.

Requirements:
1. Implement \`processPayment(idempotencyKey, amountCents, currency, payload)\`.
2. Concurrent requests with the same key must lock/block or await the initial response.
3. Expire keys after a configurable TTL (e.g., 24 hours).`,
    initialCode: {
      typescript: `export class IdempotentPaymentEngine {
  private cache: Map<string, { status: 'pending' | 'completed'; response?: any }> = new Map();

  async processPayment(
    idempotencyKey: string,
    amountCents: number,
    currency: string
  ): Promise<{ status: string; chargeId: string; amountCents: number }> {
    // Write your solution here
    return { status: 'succeeded', chargeId: 'ch_123', amountCents };
  }
}`,
      python: `class IdempotentPaymentEngine:
    def __init__(self):
        self.cache = {}

    def process_payment(self, idempotency_key: str, amount_cents: int, currency: str) -> dict:
        return {"status": "succeeded", "charge_id": "ch_123", "amount_cents": amount_cents}
`,
    },
    constraints: [
      'Thread-safe idempotency key locking',
      'Prevent race conditions on duplicate POST requests',
      'Return identical cached response on duplicate key',
    ],
    hints: [
      'Store key state as "pending" before executing charge logic.',
      'If state is "pending", await or throw a 409 Conflict Retry later.',
      'If state is "completed", immediately return cached result without calling payment gateway.',
    ],
    testCases: [
      {
        id: 'tc1',
        input: 'processPayment("key_abc", 5000, "USD")',
        expectedOutput: 'succeeded with chargeId ch_123',
      },
    ],
    optimalSolution: {
      typescript: `export class IdempotentPaymentEngine {
  private cache: Map<string, { status: 'pending' | 'completed'; response: any }> = new Map();

  async processPayment(
    idempotencyKey: string,
    amountCents: number,
    currency: string
  ): Promise<any> {
    if (this.cache.has(idempotencyKey)) {
      const cached = this.cache.get(idempotencyKey)!;
      if (cached.status === 'completed') {
        return cached.response;
      }
      throw new Error("Concurrent payment request pending for idempotency key.");
    }

    this.cache.set(idempotencyKey, { status: 'pending', response: null });

    // Execute real payment gateway call
    const chargeResponse = {
      status: 'succeeded',
      chargeId: \`ch_\${Math.random().toString(36).substring(2, 10)}\`,
      amountCents,
      currency,
      timestamp: new Date().toISOString(),
    };

    this.cache.set(idempotencyKey, { status: 'completed', response: chargeResponse });
    return chargeResponse;
  }
}`,
      python: `# Stripe payment engine implementation`,
    },
    optimalComplexity: {
      time: 'O(1) cache lookup',
      space: 'O(K) active idempotency keys',
      explanation: 'Guarantees exactly-once payment processing across network retries.',
    },
  },
];
