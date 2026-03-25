import { TreeNode, TreeFrame } from '@/types';

let nodeIdCounter = 0;
function makeNode(value: number): TreeNode {
  return { value, left: null, right: null, id: `node-${nodeIdCounter++}` };
}

export function insertBST(root: TreeNode | null, value: number): TreeNode {
  if (!root) return makeNode(value);
  if (value < root.value) root.left = insertBST(root.left, value);
  else root.right = insertBST(root.right, value);
  return root;
}

export function buildBST(values: number[]): TreeNode | null {
  nodeIdCounter = 0;
  let root: TreeNode | null = null;
  values.forEach(v => { root = insertBST(root, v); });
  return root;
}

// Assign x/y positions for rendering
export function layoutTree(
  node: TreeNode | null,
  depth = 0,
  counter = { value: 0 },
  spacing = 60
): void {
  if (!node) return;
  layoutTree(node.left, depth + 1, counter, spacing);
  node.x = counter.value * spacing;
  node.y = depth * 80;
  counter.value++;
  layoutTree(node.right, depth + 1, counter, spacing);
}

// ── Inorder traversal generator ──────────────────────────────────────────────
export function* inorderGenerator(root: TreeNode | null): Generator<TreeFrame> {
  const path: string[] = [];
  yield* inorderHelper(root, path);
  yield { highlighted: [...path], visiting: null, path: [...path] };
}

function* inorderHelper(node: TreeNode | null, path: string[]): Generator<TreeFrame> {
  if (!node) return;
  yield* inorderHelper(node.left, path);
  path.push(node.id);
  yield { highlighted: [...path], visiting: node.id, path: [...path] };
  yield* inorderHelper(node.right, path);
}

// ── Preorder traversal generator ─────────────────────────────────────────────
export function* preorderGenerator(root: TreeNode | null): Generator<TreeFrame> {
  const path: string[] = [];
  yield* preorderHelper(root, path);
  yield { highlighted: [...path], visiting: null, path: [...path] };
}

function* preorderHelper(node: TreeNode | null, path: string[]): Generator<TreeFrame> {
  if (!node) return;
  path.push(node.id);
  yield { highlighted: [...path], visiting: node.id, path: [...path] };
  yield* preorderHelper(node.left, path);
  yield* preorderHelper(node.right, path);
}

// ── BST search generator ─────────────────────────────────────────────────────
export function* searchGenerator(root: TreeNode | null, target: number): Generator<TreeFrame> {
  const path: string[] = [];
  yield* searchHelper(root, target, path);
}

function* searchHelper(node: TreeNode | null, target: number, path: string[]): Generator<TreeFrame> {
  if (!node) return;
  yield { highlighted: [...path], visiting: node.id, path: [...path] };
  if (node.value === target) {
    path.push(node.id);
    yield { highlighted: [...path], visiting: node.id, path: [...path] };
    return;
  }
  if (target < node.value) yield* searchHelper(node.left, target, path);
  else yield* searchHelper(node.right, target, path);
}

// Collect all nodes as flat array for rendering
export function flattenTree(node: TreeNode | null, result: TreeNode[] = []): TreeNode[] {
  if (!node) return result;
  result.push(node);
  flattenTree(node.left, result);
  flattenTree(node.right, result);
  return result;
}

// Collect all edges as pairs
export function getTreeEdges(node: TreeNode | null): { from: TreeNode; to: TreeNode }[] {
  const edges: { from: TreeNode; to: TreeNode }[] = [];
  function traverse(n: TreeNode | null) {
    if (!n) return;
    if (n.left) { edges.push({ from: n, to: n.left }); traverse(n.left); }
    if (n.right) { edges.push({ from: n, to: n.right }); traverse(n.right); }
  }
  traverse(node);
  return edges;
}

export const DEFAULT_BST_VALUES = [50, 30, 70, 20, 40, 60, 80, 10, 25];
