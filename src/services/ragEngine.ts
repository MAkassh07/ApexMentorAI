/**
 * ApexMentor AI - Retrieval Augmented Generation (RAG) Knowledge Engine
 */

export interface RAGKnowledgeDoc {
  id: string;
  title: string;
  source: string; // e.g. 'Blind 75', 'System Design Primer', 'Google Eng Blog', 'Meta Infra'
  category: string;
  content: string;
  keyConcepts: string[];
  relevanceScore?: number;
}

export const KNOWLEDGE_BASE: RAGKnowledgeDoc[] = [
  {
    id: 'rag-hnsw-vector',
    title: 'HNSW Graph Indexing & Cosine Similarity Optimization',
    source: 'Google AI & Vector DB Architecture',
    category: 'Data Structures & Algorithms',
    keyConcepts: ['Vector Search', 'Cosine Similarity', 'HNSW', 'Min-Heap', 'Top-K'],
    content: `For high-dimensional embedding retrieval (e.g., 1536D vectors):
1. Cosine Similarity formula: cos(A, B) = (A · B) / (||A|| * ||B||).
2. Naive top-K selection with full sort is O(N log N).
3. Maintaining a Min-Heap of size K reduces time complexity to O(N log K) and space to O(K).
4. Approximate Nearest Neighbor (ANN) graphs like Hierarchical Navigable Small World (HNSW) reduce search time to O(log N) by traversing multi-layer proximity graphs.
5. Zero-norm vector defense: check ||A|| == 0 or ||B|| == 0 before division to avoid NaN errors.`,
  },
  {
    id: 'rag-paged-attention',
    title: 'vLLM PagedAttention & GPU KV Cache Memory Management',
    source: 'OpenAI & vLLM Research Paper',
    category: 'System Design',
    keyConcepts: ['PagedAttention', 'KV Cache', 'Memory Allocation', 'LLM Serving'],
    content: `In generative LLM inference, Key-Value (KV) cache memory is dynamic:
1. PagedAttention divides virtual KV memory into fixed physical blocks (pages of 16/32 tokens).
2. Virtual-to-physical block mapping tables decouple sequence fragmentation from physical GPU allocations.
3. Prefix caching hashes prompt prefixes to enable zero-copy page sharing across parallel requests.
4. Block reference counting ensures pages are only freed when all requests sharing the prefix complete.
5. Eviction strategies: Least Recently Used (LRU) or preemptive swap to CPU RAM under high memory pressure.`,
  },
  {
    id: 'rag-sliding-window-rate-limit',
    title: 'Distributed Sliding Window Log & Rate Limiting Architecture',
    source: 'Meta Infrastructure & System Design Primer',
    category: 'Backend Systems',
    keyConcepts: ['Rate Limiting', 'Sliding Window', 'Redis Lua', 'Distributed Systems'],
    content: `Rate limiting patterns at scale:
1. Token Bucket: Allows burst capacity, refill rate R per second.
2. Leaky Bucket: Smooths out traffic spike via fixed queue drain rate.
3. Sliding Window Log: Stores timestamp array per user in Redis Sorted Set (ZSET). Evicts items older than T - WindowSize.
4. Memory optimization: Sliding Window Counter approximates exact log by interpolating request counts from previous time bucket (Weight = 1 - offset / windowSize).
5. Concurrency control: Execute ZREMRANGEBYSCORE and ZADD atomically inside Redis Lua scripts to prevent race conditions across server nodes.`,
  },
  {
    id: 'rag-star-amazon-lp',
    title: 'Amazon Leadership Principle: Have Backbone; Disagree & Commit',
    source: 'Amazon Engineering Bar Raiser Guide',
    category: 'Behavioral & Leadership',
    keyConcepts: ['STAR Method', 'Leadership Principles', 'Conflict Resolution', 'Data-Driven'],
    content: `FAANG L6/L7 Behavioral Expectations:
1. STAR Framework: Situation (15%), Task (10%), Action (60%), Result (15%).
2. Disagree & Commit: When challenging technical decisions, base objections on empirical load testing, latency metrics, or cost trade-offs, not personal opinions.
3. Once a consensus decision is reached by the team or leadership, commit fully with zero passive-aggressive pushback.
4. Always quantify impact: Mention TPS throughput, p99 latency reduction, cost savings ($), or team velocity gains.`,
  },
  {
    id: 'rag-two-pointers-sliding-window',
    title: 'Two Pointers & Sliding Window Algorithmic Patterns',
    source: 'LeetCode Patterns & NeetCode 150',
    category: 'Data Structures & Algorithms',
    keyConcepts: ['Two Pointers', 'Sliding Window', 'Array', 'String'],
    content: `Sliding Window Patterns:
1. Fixed Window Size: Maintain a running sum/hash map, slide right pointer by 1, subtract left pointer element. O(N) time, O(1) space.
2. Dynamic Window Size: Expand right pointer until constraint violated, then contract left pointer until valid again.
3. Invariant maintenance: Ensure window constraints (e.g. at most K distinct characters) hold before updating answer variables.`,
  },
  {
    id: 'rag-consistent-hashing',
    title: 'Consistent Hashing & Virtual Nodes for Distributed Caching',
    source: 'System Design Primer & AWS DynamoDB Architecture',
    category: 'System Design',
    keyConcepts: ['Consistent Hashing', 'Virtual Nodes', 'Replication', 'Distributed Cache'],
    content: `Distributed Hash Ring Design:
1. Map keys and server nodes onto a $2^{32}-1$ hash ring using MD5 / MurmurHash.
2. Minimizes key remapping when nodes join or leave (only $K/N$ keys moved).
3. Virtual Nodes (e.g., 100-200 vnodes per physical server) ensure uniform key distribution and prevent hot-spotting on high-capacity servers.
4. Replication: Store key replicas on the next $N$ distinct physical nodes clockwise on the ring.`,
  },
  {
    id: 'rag-react-concurrency',
    title: 'React Concurrency, Server Components & State Synchronization',
    source: 'React & Frontend Architecture',
    category: 'Frontend Architecture',
    keyConcepts: ['React 19', 'RSC', 'Hydration', 'Performance', 'State Management'],
    content: `Modern Frontend Architecture Rules:
1. Minimize re-renders by keeping local state close to components that consume it.
2. Avoid state updates during component render; handle side-effects inside useEffect or event handlers.
3. Memoize expensive computation arrays or functions using useMemo and useCallback when passed as props to memoized children.
4. Fluid UI: Always handle loading, empty, and error boundary fallback states.`,
  },
];

/**
 * Retrieves top-K relevant knowledge docs based on query keywords & category.
 */
export function retrieveKnowledge(
  query: string,
  category: string,
  code: string = '',
  topK: number = 3
): RAGKnowledgeDoc[] {
  const combinedText = `${query} ${category} ${code}`.toLowerCase();

  const scoredDocs = KNOWLEDGE_BASE.map((doc) => {
    let score = 0;
    // Category match
    if (doc.category.toLowerCase() === category.toLowerCase()) {
      score += 30;
    }

    // Concept matches
    doc.keyConcepts.forEach((concept) => {
      if (combinedText.includes(concept.toLowerCase())) {
        score += 20;
      }
    });

    // Content keyword occurrences
    const words = doc.title.toLowerCase().split(' ');
    words.forEach((w) => {
      if (w.length > 3 && combinedText.includes(w)) {
        score += 10;
      }
    });

    return { ...doc, relevanceScore: score };
  });

  // Sort descending by relevance
  scoredDocs.sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));

  return scoredDocs.slice(0, topK);
}

/**
 * Formats retrieved knowledge into a prompt block for Gemini.
 */
export function formatRAGForSystemPrompt(docs: RAGKnowledgeDoc[]): string {
  if (!docs || docs.length === 0) return '';

  const formatted = docs
    .map(
      (d, i) =>
        `[RETRIEVED KNOWLEDGE DOC #${i + 1} - ${d.title} (${d.source})]:\n${d.content}`
    )
    .join('\n\n');

  return `
[RAG RETRIEVAL ENGINE OUTPUT - FAANG ARCHITECTURAL PATTERNS & TECH DOCS]:
${formatted}

RULE: Ground your candidate code review and interviewer hints using these retrieved architectural patterns first. Do not hallucinate invalid APIs.`;
}
