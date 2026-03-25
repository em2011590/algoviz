export type DataStructureItem = {
  id: string;
  name: string;
  family: 'linear' | 'non-linear' | 'hashing' | 'advanced';
  description: string;
  operations: Array<{ name: string; time: string }>;
  useCases: string[];
  pitfalls: string[];
};

export const DATA_STRUCTURES: DataStructureItem[] = [
  {
    id: 'array',
    name: 'Array',
    family: 'linear',
    description: 'Contiguous memory structure for index-based access.',
    operations: [
      { name: 'Access', time: 'O(1)' },
      { name: 'Search', time: 'O(n)' },
      { name: 'Insert at end', time: 'O(1)' },
      { name: 'Insert/Delete middle', time: 'O(n)' },
    ],
    useCases: ['Buffers', 'Dynamic lists', 'Matrix representation'],
    pitfalls: ['Costly middle inserts/deletes', 'Fixed-size in low-level contexts'],
  },
  {
    id: 'linked-list',
    name: 'Linked List',
    family: 'linear',
    description: 'Node-based structure with pointers to next (and optionally prev) nodes.',
    operations: [
      { name: 'Access by index', time: 'O(n)' },
      { name: 'Insert/Delete at head', time: 'O(1)' },
      { name: 'Search', time: 'O(n)' },
    ],
    useCases: ['Frequent insert/delete workloads', 'LRU cache internals'],
    pitfalls: ['Poor cache locality', 'No random access'],
  },
  {
    id: 'stack',
    name: 'Stack',
    family: 'linear',
    description: 'LIFO structure with push/pop at one end.',
    operations: [
      { name: 'Push', time: 'O(1)' },
      { name: 'Pop', time: 'O(1)' },
      { name: 'Peek', time: 'O(1)' },
    ],
    useCases: ['Undo systems', 'Function call stack', 'DFS'],
    pitfalls: ['Limited to top access patterns'],
  },
  {
    id: 'queue',
    name: 'Queue',
    family: 'linear',
    description: 'FIFO structure with enqueue/dequeue operations.',
    operations: [
      { name: 'Enqueue', time: 'O(1)' },
      { name: 'Dequeue', time: 'O(1)' },
      { name: 'Peek front', time: 'O(1)' },
    ],
    useCases: ['Task scheduling', 'BFS traversal', 'Rate limiting buffers'],
    pitfalls: ['Need circular buffer/deque for efficient implementation'],
  },
  {
    id: 'hash-table',
    name: 'Hash Table',
    family: 'hashing',
    description: 'Key-value structure using hash functions for near-constant lookup.',
    operations: [
      { name: 'Insert', time: 'Avg O(1)' },
      { name: 'Lookup', time: 'Avg O(1)' },
      { name: 'Delete', time: 'Avg O(1)' },
    ],
    useCases: ['Caching', 'Indexing', 'Frequency maps'],
    pitfalls: ['Collisions degrade performance', 'No ordering guarantee'],
  },
  {
    id: 'heap',
    name: 'Heap (Priority Queue)',
    family: 'advanced',
    description: 'Complete binary tree optimized for min/max element extraction.',
    operations: [
      { name: 'Insert', time: 'O(log n)' },
      { name: 'Extract top', time: 'O(log n)' },
      { name: 'Peek top', time: 'O(1)' },
    ],
    useCases: ['Dijkstra', 'Job schedulers', 'Top-K problems'],
    pitfalls: ['Not ideal for arbitrary search'],
  },
  {
    id: 'trie',
    name: 'Trie',
    family: 'advanced',
    description: 'Prefix tree for efficient string prefix and dictionary queries.',
    operations: [
      { name: 'Insert', time: 'O(L)' },
      { name: 'Search', time: 'O(L)' },
      { name: 'Prefix query', time: 'O(L)' },
    ],
    useCases: ['Autocomplete', 'Spell-check', 'Prefix filtering'],
    pitfalls: ['High memory footprint'],
  },
];
