import { GraphFrame, GraphNode, GraphEdge } from '@/types';

export const DEFAULT_GRAPH_NODES: GraphNode[] = [
  { id: 'A', label: 'A', x: 300, y: 80 },
  { id: 'B', label: 'B', x: 150, y: 200 },
  { id: 'C', label: 'C', x: 450, y: 200 },
  { id: 'D', label: 'D', x: 80, y: 320 },
  { id: 'E', label: 'E', x: 230, y: 320 },
  { id: 'F', label: 'F', x: 380, y: 320 },
  { id: 'G', label: 'G', x: 520, y: 320 },
];

export const DEFAULT_GRAPH_EDGES: GraphEdge[] = [
  { from: 'A', to: 'B', weight: 4 },
  { from: 'A', to: 'C', weight: 2 },
  { from: 'B', to: 'D', weight: 5 },
  { from: 'B', to: 'E', weight: 1 },
  { from: 'C', to: 'F', weight: 8 },
  { from: 'C', to: 'G', weight: 3 },
  { from: 'E', to: 'F', weight: 2 },
];

type AdjacencyList = Record<string, string[]>;
type WeightedList = Record<string, [string, number][]>;

function buildAdjacency(edges: GraphEdge[]): AdjacencyList {
  const adj: AdjacencyList = {};
  edges.forEach(({ from, to }) => {
    if (!adj[from]) adj[from] = [];
    if (!adj[to]) adj[to] = [];
    adj[from].push(to);
    adj[to].push(from);
  });
  return adj;
}

function buildWeightedAdjacency(edges: GraphEdge[]): WeightedList {
  const adj: WeightedList = {};
  edges.forEach(({ from, to, weight = 1 }) => {
    if (!adj[from]) adj[from] = [];
    if (!adj[to]) adj[to] = [];
    adj[from].push([to, weight]);
    adj[to].push([from, weight]);
  });
  return adj;
}

// ── BFS ──────────────────────────────────────────────────────────────────────
export function* bfsGenerator(nodes: GraphNode[], edges: GraphEdge[], startId: string): Generator<GraphFrame> {
  const adj = buildAdjacency(edges);
  const visited = new Set<string>([startId]);
  const queue = [startId];
  const path: string[] = [];

  while (queue.length) {
    const current = queue.shift()!;
    path.push(current);
    yield { visited: new Set(visited), current, queue: [...queue], path: [...path] };

    for (const neighbor of adj[current] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
        yield { visited: new Set(visited), current, queue: [...queue], path: [...path] };
      }
    }
  }
  yield { visited: new Set(visited), current: null, queue: [], path: [...path] };
}

// ── DFS ──────────────────────────────────────────────────────────────────────
export function* dfsGenerator(nodes: GraphNode[], edges: GraphEdge[], startId: string): Generator<GraphFrame> {
  const adj = buildAdjacency(edges);
  const visited = new Set<string>();
  const path: string[] = [];

  function* explore(nodeId: string): Generator<GraphFrame> {
    visited.add(nodeId);
    path.push(nodeId);
    yield { visited: new Set(visited), current: nodeId, queue: [], path: [...path] };

    for (const neighbor of adj[nodeId] || []) {
      if (!visited.has(neighbor)) {
        yield* explore(neighbor);
      }
    }
  }

  yield* explore(startId);
  yield { visited: new Set(visited), current: null, queue: [], path: [...path] };
}

// ── Dijkstra ─────────────────────────────────────────────────────────────────
export function* dijkstraGenerator(nodes: GraphNode[], edges: GraphEdge[], startId: string): Generator<GraphFrame> {
  const adj = buildWeightedAdjacency(edges);
  const dist: Record<string, number> = {};
  const visited = new Set<string>();
  const path: string[] = [];

  nodes.forEach(n => dist[n.id] = Infinity);
  dist[startId] = 0;

  while (true) {
    let u: string | null = null;
    for (const node of nodes) {
      if (!visited.has(node.id) && (u === null || dist[node.id] < dist[u])) {
        u = node.id;
      }
    }
    if (!u || dist[u] === Infinity) break;

    visited.add(u);
    path.push(u);
    yield {
      visited: new Set(visited),
      current: u,
      queue: [],
      path: [...path],
      distances: { ...dist },
    };

    for (const [v, w] of adj[u] || []) {
      if (!visited.has(v) && dist[u] + w < dist[v]) {
        dist[v] = dist[u] + w;
        yield {
          visited: new Set(visited),
          current: u,
          queue: [v],
          path: [...path],
          distances: { ...dist },
        };
      }
    }
  }
  yield { visited: new Set(visited), current: null, queue: [], path: [...path], distances: { ...dist } };
}

export type GraphAlgorithm = 'bfs' | 'dfs' | 'dijkstra';

export function getGraphGenerator(algo: GraphAlgorithm, nodes: GraphNode[], edges: GraphEdge[], start: string) {
  switch (algo) {
    case 'bfs': return bfsGenerator(nodes, edges, start);
    case 'dfs': return dfsGenerator(nodes, edges, start);
    case 'dijkstra': return dijkstraGenerator(nodes, edges, start);
  }
}
