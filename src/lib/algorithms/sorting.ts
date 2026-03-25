import { SortingFrame } from '@/types';

// ── Bubble Sort ──────────────────────────────────────────────────────────────
export function* bubbleSortGenerator(input: number[]): Generator<SortingFrame> {
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = [];

  for (let i = 0; i < n - 1; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      yield { array: [...arr], comparing: [j, j + 1], swapped: [], sorted: [...sorted] };
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        yield { array: [...arr], comparing: [], swapped: [j, j + 1], sorted: [...sorted] };
      }
    }
    sorted.push(n - 1 - i);
  }
  sorted.push(0);
  yield { array: [...arr], comparing: [], swapped: [], sorted: [...sorted] };
}

// ── Merge Sort ───────────────────────────────────────────────────────────────
export function* mergeSortGenerator(input: number[]): Generator<SortingFrame> {
  const arr = [...input];
  const sorted: number[] = [];
  yield* mergeSortHelper(arr, 0, arr.length - 1, sorted);
  yield { array: [...arr], comparing: [], swapped: [], sorted: Array.from({ length: arr.length }, (_, i) => i) };
}

function* mergeSortHelper(arr: number[], left: number, right: number, sorted: number[]): Generator<SortingFrame> {
  if (left >= right) return;
  const mid = Math.floor((left + right) / 2);
  yield* mergeSortHelper(arr, left, mid, sorted);
  yield* mergeSortHelper(arr, mid + 1, right, sorted);
  yield* merge(arr, left, mid, right, sorted);
}

function* merge(arr: number[], left: number, mid: number, right: number, sorted: number[]): Generator<SortingFrame> {
  const leftArr = arr.slice(left, mid + 1);
  const rightArr = arr.slice(mid + 1, right + 1);
  let i = 0, j = 0, k = left;

  while (i < leftArr.length && j < rightArr.length) {
    yield { array: [...arr], comparing: [left + i, mid + 1 + j], swapped: [], sorted: [...sorted] };
    if (leftArr[i] <= rightArr[j]) arr[k++] = leftArr[i++];
    else arr[k++] = rightArr[j++];
    yield { array: [...arr], comparing: [], swapped: [k - 1], sorted: [...sorted] };
  }
  while (i < leftArr.length) arr[k++] = leftArr[i++];
  while (j < rightArr.length) arr[k++] = rightArr[j++];
}

// ── Quick Sort ───────────────────────────────────────────────────────────────
export function* quickSortGenerator(input: number[]): Generator<SortingFrame> {
  const arr = [...input];
  const sorted: number[] = [];
  yield* quickSortHelper(arr, 0, arr.length - 1, sorted);
  yield { array: [...arr], comparing: [], swapped: [], sorted: Array.from({ length: arr.length }, (_, i) => i) };
}

function* quickSortHelper(arr: number[], low: number, high: number, sorted: number[]): Generator<SortingFrame> {
  if (low >= high) return;
  const pivot = arr[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    yield { array: [...arr], comparing: [j, high], swapped: [], sorted: [...sorted], pivot: high };
    if (arr[j] < pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
      yield { array: [...arr], comparing: [], swapped: [i, j], sorted: [...sorted], pivot: high };
    }
  }
  [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
  const pi = i + 1;
  yield { array: [...arr], comparing: [], swapped: [pi], sorted: [...sorted, pi], pivot: pi };

  yield* quickSortHelper(arr, low, pi - 1, sorted);
  yield* quickSortHelper(arr, pi + 1, high, sorted);
}

// ── Heap Sort ────────────────────────────────────────────────────────────────
export function* heapSortGenerator(input: number[]): Generator<SortingFrame> {
  const arr = [...input];
  const n = arr.length;
  const sorted: number[] = [];

  // Build max heap
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    yield* heapify(arr, n, i, sorted);
  }

  // Extract elements
  for (let i = n - 1; i > 0; i--) {
    yield { array: [...arr], comparing: [0, i], swapped: [], sorted: [...sorted] };
    [arr[0], arr[i]] = [arr[i], arr[0]];
    sorted.push(i);
    yield { array: [...arr], comparing: [], swapped: [0, i], sorted: [...sorted] };
    yield* heapify(arr, i, 0, sorted);
  }
  sorted.push(0);
  yield { array: [...arr], comparing: [], swapped: [], sorted: [...sorted] };
}

function* heapify(arr: number[], n: number, i: number, sorted: number[]): Generator<SortingFrame> {
  let largest = i, left = 2 * i + 1, right = 2 * i + 2;
  yield { array: [...arr], comparing: [i, left < n ? left : i], swapped: [], sorted: [...sorted] };
  if (left < n && arr[left] > arr[largest]) largest = left;
  if (right < n && arr[right] > arr[largest]) largest = right;
  if (largest !== i) {
    [arr[i], arr[largest]] = [arr[largest], arr[i]];
    yield { array: [...arr], comparing: [], swapped: [i, largest], sorted: [...sorted] };
    yield* heapify(arr, n, largest, sorted);
  }
}

export type SortAlgorithm = 'bubble' | 'merge' | 'quick' | 'heap';

export function getSortGenerator(algo: SortAlgorithm, arr: number[]) {
  switch (algo) {
    case 'bubble': return bubbleSortGenerator(arr);
    case 'merge': return mergeSortGenerator(arr);
    case 'quick': return quickSortGenerator(arr);
    case 'heap': return heapSortGenerator(arr);
  }
}
