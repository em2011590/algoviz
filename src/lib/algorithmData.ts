import { AlgorithmMeta } from '@/types';

export const ALGORITHMS: AlgorithmMeta[] = [
  // ── Sorting ──────────────────────────────────────────────────────────────
  {
    id: 'bubble-sort',
    name: 'Bubble Sort',
    category: 'sorting',
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    description: 'Repeatedly compares adjacent elements and swaps them if they are in the wrong order.',
    longDescription: 'Bubble Sort is a simple comparison-based algorithm where adjacent elements are compared and swapped if they are in the wrong order. The process is repeated until the array is sorted. While intuitive, it is inefficient for large datasets due to its O(n²) time complexity.',
    useCases: ['Educational purposes', 'Nearly-sorted datasets', 'Detecting if an array is already sorted'],
    tags: ['comparison', 'in-place', 'stable'],
    difficulty: 'Beginner',
    prerequisites: ['Arrays', 'Loops', 'Comparison operators'],
    commonMistakes: ['Forgetting to reduce inner loop range', 'Not detecting already-sorted pass'],
    whenToUse: ['Teaching sorting basics', 'Very small datasets', 'When code clarity matters most'],
    whenNotToUse: ['Large arrays', 'Performance-critical systems'],
    deepDiveQuestions: ['How can you early-exit Bubble Sort?', 'Why is Bubble Sort stable?'],
    pseudocode: `for i from 0 to n-1:
  for j from 0 to n-i-2:
    if arr[j] > arr[j+1]:
      swap(arr[j], arr[j+1])`,
    codeTemplate: `function bubbleSort(arr) {
  const n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}

const result = bubbleSort([64, 34, 25, 12, 22, 11, 90]);
console.log(result);`,
  },
  {
    id: 'merge-sort',
    name: 'Merge Sort',
    category: 'sorting',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    description: 'Divides the array into halves, recursively sorts them, then merges the sorted halves.',
    longDescription: 'Merge Sort is a divide-and-conquer algorithm that splits the array into halves, recursively sorts each half, and then merges them back together. It guarantees O(n log n) performance in all cases and is stable, making it ideal for sorting linked lists and large datasets.',
    useCases: ['Large datasets', 'External sorting (disk-based)', 'Stable sort requirements', 'Linked list sorting'],
    tags: ['divide-and-conquer', 'stable', 'recursive'],
    difficulty: 'Intermediate',
    prerequisites: ['Recursion', 'Arrays', 'Merging two sorted lists'],
    commonMistakes: ['Incorrect merge pointer logic', 'Forgetting extra memory cost'],
    whenToUse: ['Stable sorting requirements', 'Predictable O(n log n) runtime'],
    whenNotToUse: ['Very memory-constrained environments'],
    deepDiveQuestions: ['Why is Merge Sort stable?', 'How is external merge sort used on disk?'],
    pseudocode: `function mergeSort(arr):
  if length <= 1: return arr
  mid = length / 2
  left = mergeSort(arr[0..mid])
  right = mergeSort(arr[mid..end])
  return merge(left, right)`,
    codeTemplate: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}

function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return [...result, ...left.slice(i), ...right.slice(j)];
}

console.log(mergeSort([38, 27, 43, 3, 9, 82, 10]));`,
  },
  {
    id: 'quick-sort',
    name: 'Quick Sort',
    category: 'sorting',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    description: 'Selects a pivot element and partitions the array around it, recursively sorting sub-arrays.',
    longDescription: 'Quick Sort is an efficient divide-and-conquer sorting algorithm. It picks a pivot element and partitions the array so that elements smaller than the pivot come before it and elements larger come after. This process is repeated recursively on the two sub-arrays.',
    useCases: ['General-purpose sorting', 'In-memory sorting', 'Systems programming', 'Large datasets with random order'],
    tags: ['divide-and-conquer', 'in-place', 'unstable'],
    difficulty: 'Intermediate',
    prerequisites: ['Recursion', 'Partitioning', 'Pointers/indices'],
    commonMistakes: ['Bad pivot choice on nearly sorted data', 'Infinite recursion from wrong bounds'],
    whenToUse: ['Fast average-case in-memory sorting', 'General purpose sorting in practice'],
    whenNotToUse: ['Need strict worst-case guarantees', 'Need stable sorting'],
    deepDiveQuestions: ['How does randomized pivot reduce worst-case risk?', 'When should you switch to insertion sort?'],
    pseudocode: `function quickSort(arr, low, high):
  if low < high:
    pivot = partition(arr, low, high)
    quickSort(arr, low, pivot-1)
    quickSort(arr, pivot+1, high)`,
    codeTemplate: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}

function partition(arr, low, high) {
  const pivot = arr[high];
  let i = low - 1;
  for (let j = low; j < high; j++) {
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  return i + 1;
}

const arr = [10, 7, 8, 9, 1, 5];
console.log(quickSort(arr));`,
  },
  {
    id: 'heap-sort',
    name: 'Heap Sort',
    category: 'sorting',
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(1)',
    description: 'Builds a max-heap from the array and repeatedly extracts the maximum element.',
    longDescription: 'Heap Sort uses a binary heap data structure to sort elements. It first builds a max-heap from the input, then repeatedly extracts the max element and places it at the end of the array. This achieves guaranteed O(n log n) performance with O(1) extra space.',
    useCases: ['Systems requiring guaranteed performance', 'Embedded systems (low memory)', 'Real-time systems'],
    tags: ['comparison', 'in-place', 'unstable'],
    difficulty: 'Advanced',
    prerequisites: ['Binary heap', 'Tree indexing in arrays'],
    commonMistakes: ['Wrong heapify bounds after extraction', 'Confusing min-heap vs max-heap logic'],
    whenToUse: ['Need O(1) extra space', 'Need guaranteed O(n log n)'],
    whenNotToUse: ['If stability is required'],
    deepDiveQuestions: ['Why is heap build O(n), not O(n log n)?', 'How does heap shape property help performance?'],
    pseudocode: `function heapSort(arr):
  buildMaxHeap(arr)
  for i from n-1 to 1:
    swap(arr[0], arr[i])
    heapify(arr, 0, i)`,
    codeTemplate: `function heapSort(arr) {
  const n = arr.length;
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i);
  for (let i = n - 1; i > 0; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, i, 0);
  }
  return arr;
}

function heapify(arr, n, i) {
  let largest = i, left = 2*i+1, right = 2*i+2;
  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    heapify(arr, n, largest);
  }
}

console.log(heapSort([12, 11, 13, 5, 6, 7]));`,
  },
  // ── Searching ────────────────────────────────────────────────────────────
  {
    id: 'binary-search',
    name: 'Binary Search',
    category: 'searching',
    timeComplexity: { best: 'O(1)', average: 'O(log n)', worst: 'O(log n)' },
    spaceComplexity: 'O(1)',
    description: 'Searches a sorted array by repeatedly dividing the search interval in half.',
    longDescription: 'Binary Search is an efficient algorithm for finding an element in a sorted array. It works by comparing the target value with the middle element, then eliminating the half in which the target cannot lie. This achieves O(log n) time complexity.',
    useCases: ['Searching sorted arrays', 'Finding insertion positions', 'Number guessing problems', 'Database indexing'],
    tags: ['divide-and-conquer', 'iterative', 'sorted-required'],
    difficulty: 'Beginner',
    prerequisites: ['Sorted arrays', 'Index boundaries', 'Loop invariants'],
    commonMistakes: ['Using on unsorted input', 'Overflow bugs in midpoint calculation'],
    whenToUse: ['Fast lookup in sorted arrays', 'Lower/upper bound problems'],
    whenNotToUse: ['Data not sorted', 'Frequent inserts in arrays without re-sorting'],
    deepDiveQuestions: ['How do lower_bound and upper_bound variants work?', 'Why are invariants important here?'],
    pseudocode: `function binarySearch(arr, target):
  low = 0, high = n-1
  while low <= high:
    mid = (low + high) / 2
    if arr[mid] == target: return mid
    if arr[mid] < target: low = mid + 1
    else: high = mid - 1
  return -1`,
    codeTemplate: `function binarySearch(arr, target) {
  let low = 0, high = arr.length - 1;
  while (low <= high) {
    const mid = Math.floor((low + high) / 2);
    if (arr[mid] === target) return mid;
    if (arr[mid] < target) low = mid + 1;
    else high = mid - 1;
  }
  return -1;
}

const arr = [1, 3, 5, 7, 9, 11, 13, 15];
console.log(binarySearch(arr, 7));  // 3
console.log(binarySearch(arr, 6));  // -1`,
  },
  // ── Graph ─────────────────────────────────────────────────────────────────
  {
    id: 'bfs',
    name: 'Breadth-First Search',
    category: 'graph',
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    description: 'Explores all vertices of a graph level by level using a queue.',
    longDescription: 'BFS (Breadth-First Search) is a graph traversal algorithm that visits all vertices level by level. Starting from a source vertex, it explores all neighboring vertices first before moving to the next level. It uses a queue (FIFO) and is ideal for finding shortest paths in unweighted graphs.',
    useCases: ['Shortest path in unweighted graphs', 'Level-order traversal', 'Web crawlers', 'Social network friend suggestions'],
    tags: ['graph', 'traversal', 'queue-based'],
    difficulty: 'Intermediate',
    pseudocode: `BFS(graph, start):
  queue = [start], visited = {start}
  while queue not empty:
    node = queue.dequeue()
    for neighbor of graph[node]:
      if neighbor not visited:
        visited.add(neighbor)
        queue.enqueue(neighbor)`,
    codeTemplate: `function bfs(graph, start) {
  const visited = new Set([start]);
  const queue = [start];
  const order = [];

  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}

const graph = { A: ['B', 'C'], B: ['D'], C: ['D', 'E'], D: [], E: [] };
console.log(bfs(graph, 'A'));`,
  },
  {
    id: 'dfs',
    name: 'Depth-First Search',
    category: 'graph',
    timeComplexity: { best: 'O(V+E)', average: 'O(V+E)', worst: 'O(V+E)' },
    spaceComplexity: 'O(V)',
    description: 'Explores as far as possible along each branch before backtracking.',
    longDescription: 'DFS (Depth-First Search) explores a graph by going as deep as possible along each branch before backtracking. It uses a stack (or recursion) and naturally finds paths, detects cycles, and is used in topological sorting.',
    useCases: ['Maze solving', 'Cycle detection', 'Topological sorting', 'Path finding', 'Puzzle solving'],
    tags: ['graph', 'traversal', 'stack-based', 'recursive'],
    difficulty: 'Intermediate',
    pseudocode: `DFS(graph, node, visited):
  visited.add(node)
  for neighbor of graph[node]:
    if neighbor not visited:
      DFS(graph, neighbor, visited)`,
    codeTemplate: `function dfs(graph, start) {
  const visited = new Set();
  const order = [];

  function explore(node) {
    visited.add(node);
    order.push(node);
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) explore(neighbor);
    }
  }

  explore(start);
  return order;
}

const graph = { A: ['B', 'C'], B: ['D'], C: ['E'], D: [], E: [] };
console.log(dfs(graph, 'A'));`,
  },
  {
    id: 'dijkstra',
    name: "Dijkstra's Algorithm",
    category: 'graph',
    timeComplexity: { best: 'O(E log V)', average: 'O(E log V)', worst: 'O(V²)' },
    spaceComplexity: 'O(V)',
    description: 'Finds the shortest path from a source to all other vertices in a weighted graph.',
    longDescription: "Dijkstra's Algorithm finds the shortest paths from a source vertex to all other vertices in a weighted graph with non-negative edge weights. It uses a priority queue (min-heap) to always process the vertex with the smallest known distance next, guaranteeing optimal paths.",
    useCases: ['GPS navigation', 'Network routing protocols', 'Game AI pathfinding', 'Airline route planning'],
    tags: ['graph', 'shortest-path', 'greedy', 'weighted'],
    difficulty: 'Advanced',
    prerequisites: ['Graphs', 'Priority queues', 'Greedy strategy'],
    commonMistakes: ['Using with negative edges', 'Not skipping stale heap entries'],
    whenToUse: ['Shortest paths with non-negative weights', 'Routing and navigation'],
    whenNotToUse: ['Graphs with negative edges (use Bellman-Ford)'],
    deepDiveQuestions: ['Why does greedy choice work for non-negative weights?', 'How does complexity change with heap type?'],
    pseudocode: `Dijkstra(graph, start):
  dist = {all: ∞, start: 0}
  priority_queue = [(0, start)]
  while pq not empty:
    (d, u) = pq.pop_min()
    for (v, w) in graph[u]:
      if dist[u] + w < dist[v]:
        dist[v] = dist[u] + w
        pq.push((dist[v], v))`,
    codeTemplate: `function dijkstra(graph, start) {
  const dist = {};
  const visited = new Set();
  Object.keys(graph).forEach(n => dist[n] = Infinity);
  dist[start] = 0;
  
  while (true) {
    // Find unvisited node with min distance
    let u = null;
    for (const node of Object.keys(dist)) {
      if (!visited.has(node) && (u === null || dist[node] < dist[u])) u = node;
    }
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  return dist;
}

const graph = {
  A: [['B', 4], ['C', 2]], B: [['D', 3], ['C', 1]],
  C: [['B', 1], ['D', 5]], D: []
};
console.log(dijkstra(graph, 'A'));`,
  },
  // ── Tree ──────────────────────────────────────────────────────────────────
  {
    id: 'bst',
    name: 'Binary Search Tree',
    category: 'tree',
    timeComplexity: { best: 'O(log n)', average: 'O(log n)', worst: 'O(n)' },
    spaceComplexity: 'O(n)',
    description: 'A tree where each node has at most two children, with left < root < right property.',
    longDescription: 'A Binary Search Tree (BST) is a hierarchical data structure where each node has at most two children. The left subtree contains only nodes with values less than the node, and the right subtree contains only nodes with values greater. This property enables efficient insertion, deletion, and search operations.',
    useCases: ['Dynamic sorted data', 'Database indices', 'Symbol tables in compilers', 'Priority queues'],
    tags: ['tree', 'hierarchical', 'ordered', 'recursive'],
    difficulty: 'Intermediate',
    prerequisites: ['Trees', 'Recursion', 'Ordering invariants'],
    commonMistakes: ['Not handling duplicates consistently', 'Degenerate tree from sorted inserts'],
    whenToUse: ['Ordered dynamic set operations', 'Range queries (with augmentations)'],
    whenNotToUse: ['Unbalanced workload without self-balancing variants'],
    deepDiveQuestions: ['Why can BST degrade to O(n)?', 'How do AVL/Red-Black trees fix this?'],
    pseudocode: `insert(node, value):
  if node is null: return new Node(value)
  if value < node.value: node.left = insert(node.left, value)
  else: node.right = insert(node.right, value)
  return node`,
    codeTemplate: `class BST {
  constructor() { this.root = null; }
  
  insert(value) {
    const node = { value, left: null, right: null };
    if (!this.root) { this.root = node; return; }
    let curr = this.root;
    while (true) {
      if (value < curr.value) {
        if (!curr.left) { curr.left = node; break; }
        curr = curr.left;
      } else {
        if (!curr.right) { curr.right = node; break; }
        curr = curr.right;
      }
    }
  }
  
  inorder(node = this.root, result = []) {
    if (!node) return result;
    this.inorder(node.left, result);
    result.push(node.value);
    this.inorder(node.right, result);
    return result;
  }
}

const bst = new BST();
[5, 3, 7, 1, 4, 6, 8].forEach(v => bst.insert(v));
console.log(bst.inorder());`,
  },
];

export const getAlgorithmById = (id: string) => ALGORITHMS.find(a => a.id === id);
export const getAlgorithmsByCategory = (cat: string) => ALGORITHMS.filter(a => a.category === cat);
