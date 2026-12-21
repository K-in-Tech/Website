// Client-side JavaScript test runner.
// Parses this dataset's informal test-case strings (arrays, named args,
// "a->b->c" linked-list notation, LeetCode-style tree arrays) into real
// values, calls the user's `solve`, and compares the result against the
// expected output. Runs entirely in the browser — no backend involved.

export type TestCase = { input: string; output: string };

export type TestResult = {
  input: string;
  expected: string;
  status: "pass" | "fail" | "error" | "skipped";
  actual?: string;
  message?: string;
};

class ListNode {
  val: unknown;
  next: ListNode | null = null;
  constructor(val: unknown) {
    this.val = val;
  }
}

class TreeNode {
  val: unknown;
  left: TreeNode | null = null;
  right: TreeNode | null = null;
  constructor(val: unknown) {
    this.val = val;
  }
}

function splitTopLevel(str: string): string[] {
  const parts: string[] = [];
  let depth = 0;
  let inStr = false;
  let quote = "";
  let cur = "";

  for (let i = 0; i < str.length; i++) {
    const c = str[i];

    if (inStr) {
      cur += c;
      if (c === quote && str[i - 1] !== "\\") inStr = false;
      continue;
    }

    if (c === '"' || c === "'") {
      inStr = true;
      quote = c;
      cur += c;
      continue;
    }

    if (c === "[" || c === "(" || c === "{") depth++;
    if (c === "]" || c === ")" || c === "}") depth--;

    if (c === "," && depth === 0) {
      parts.push(cur);
      cur = "";
      continue;
    }

    cur += c;
  }

  if (cur.trim().length) parts.push(cur);
  return parts.map((p) => p.trim());
}

function evalLiteral(raw: string): unknown {
  return Function(`"use strict"; return (${raw});`)();
}

function parseValue(raw: string): unknown {
  const trimmed = raw.trim();

  if (/->/.test(trimmed) && !trimmed.startsWith("[")) {
    return trimmed.split("->").map((s) => {
      const piece = s.trim();
      const n = Number(piece);
      return Number.isNaN(n) ? piece.replace(/^"|"$/g, "") : n;
    });
  }

  return evalLiteral(trimmed);
}

export type ParsedArgs = { names: string[]; values: unknown[] };

/**
 * A trailing `pos = N` argument on a Linked List problem (LeetCode's own
 * cycle-position convention) isn't a real function parameter — it only
 * describes where the list's tail should loop back to when building the
 * fixture. Split it out so callers can wire up the cycle without passing
 * it into the user's `solve()`.
 */
function extractCyclePos(
  parsed: ParsedArgs,
  category: string
): { names: string[]; values: unknown[]; cyclePos?: number } {
  if (!/linked list/i.test(category)) return parsed;

  const posIndex = parsed.names.findIndex((n) => n === "pos");
  if (posIndex === -1) return parsed;

  const posValue = parsed.values[posIndex];
  if (typeof posValue !== "number") return parsed;

  return {
    names: parsed.names.filter((_, i) => i !== posIndex),
    values: parsed.values.filter((_, i) => i !== posIndex),
    cyclePos: posValue,
  };
}

export function parseArgs(input: string, category: string): ParsedArgs {
  const segments = splitTopLevel(input);
  const names: string[] = [];
  const values: unknown[] = [];

  segments.forEach((seg, i) => {
    const m = seg.match(/^([A-Za-z_$][\w$]*)\s*=\s*([\s\S]+)$/);

    if (m) {
      names.push(m[1]);
      values.push(parseValue(m[2]));
      return;
    }

    const fallback =
      i === 0
        ? /linked list/i.test(category)
          ? "head"
          : /tree/i.test(category) && !/trie/i.test(category)
            ? "root"
            : `arg${i + 1}`
        : `arg${i + 1}`;

    names.push(fallback);
    values.push(parseValue(seg));
  });

  return { names, values };
}

function isTreeArray(arr: unknown): arr is (number | null)[] {
  return (
    Array.isArray(arr) &&
    arr.length > 0 &&
    arr.every((v) => v === null || typeof v === "number")
  );
}

function isPlainNumberArray(arr: unknown): arr is number[] {
  return (
    Array.isArray(arr) && arr.length > 0 && arr.every((v) => typeof v === "number")
  );
}

function buildTree(arr: (number | null)[]): TreeNode | null {
  if (!arr.length || arr[0] === null) return null;

  const root = new TreeNode(arr[0]);
  const queue: TreeNode[] = [root];
  let i = 1;

  while (queue.length && i < arr.length) {
    const node = queue.shift()!;

    if (i < arr.length) {
      const leftVal = arr[i++];
      if (leftVal !== null && leftVal !== undefined) {
        node.left = new TreeNode(leftVal);
        queue.push(node.left);
      }
    }

    if (i < arr.length) {
      const rightVal = arr[i++];
      if (rightVal !== null && rightVal !== undefined) {
        node.right = new TreeNode(rightVal);
        queue.push(node.right);
      }
    }
  }

  return root;
}

function serializeTree(node: TreeNode | null): (number | null)[] {
  if (!node) return [];

  const out: (number | null)[] = [];
  const queue: (TreeNode | null)[] = [node];

  while (queue.length) {
    const n = queue.shift();
    if (n) {
      out.push(n.val as number);
      queue.push(n.left ?? null);
      queue.push(n.right ?? null);
    } else {
      out.push(null);
    }
  }

  while (out.length && out[out.length - 1] === null) out.pop();
  return out;
}

function buildList(arr: unknown[], cyclePos?: number): ListNode | null {
  let head: ListNode | null = null;
  let tail: ListNode | null = null;
  const nodes: ListNode[] = [];

  for (const v of arr) {
    const node = new ListNode(v);
    nodes.push(node);
    if (!head) {
      head = node;
      tail = node;
    } else {
      tail!.next = node;
      tail = node;
    }
  }

  if (cyclePos !== undefined && cyclePos >= 0 && cyclePos < nodes.length && tail) {
    tail.next = nodes[cyclePos];
  }

  return head;
}

function serializeList(node: ListNode | null): unknown[] {
  const out: unknown[] = [];
  let cur = node;
  let guard = 0;

  while (cur && guard++ < 100000) {
    out.push(cur.val);
    cur = cur.next;
  }

  return out;
}

function looksLikeNode(v: unknown): v is { val: unknown } {
  return typeof v === "object" && v !== null && "val" in v;
}

function deepEqual(a: unknown, b: unknown): boolean {
  if (typeof a === "number" && typeof b === "number") {
    if (Number.isNaN(a) && Number.isNaN(b)) return true;
    return Math.abs(a - b) < 1e-4;
  }

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, i) => deepEqual(v, b[i]));
  }

  if (a && b && typeof a === "object" && typeof b === "object") {
    const ak = Object.keys(a as object);
    const bk = Object.keys(b as object);
    if (ak.length !== bk.length) return false;
    return ak.every((k) =>
      deepEqual((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k])
    );
  }

  return a === b;
}

function toDisplay(v: unknown): string {
  try {
    return JSON.stringify(v);
  } catch {
    return String(v);
  }
}

/** True when a test case encodes a sequence of method calls on a class
 * (e.g. LRUCache, MinStack) rather than a single function call. The
 * single-function runner below can't simulate that, so callers should
 * skip it rather than guess at a verdict. */
function isSequenceSimulation(values: unknown[]): boolean {
  return (
    values.length === 2 &&
    Array.isArray(values[0]) &&
    values[0].every((v) => typeof v === "string") &&
    Array.isArray(values[1]) &&
    (values[1] as unknown[]).every((v) => Array.isArray(v))
  );
}

export function runJavaScript(
  code: string,
  problem: { category: string; testCases: TestCase[] }
): TestResult[] {
  let solveFn: ((...args: unknown[]) => unknown) | null = null;

  try {
    const factory = new Function(
      "ListNode",
      "TreeNode",
      `"use strict";\n${code}\nreturn typeof solve === "function" ? solve : null;`
    );
    solveFn = factory(ListNode, TreeNode);
  } catch (e) {
    const message = "Compile error: " + (e instanceof Error ? e.message : String(e));
    return problem.testCases.map((tc) => ({
      input: tc.input,
      expected: tc.output,
      status: "error",
      message,
    }));
  }

  if (typeof solveFn !== "function") {
    return problem.testCases.map((tc) => ({
      input: tc.input,
      expected: tc.output,
      status: "error",
      message: 'No "solve" function found in your code.',
    }));
  }

  const isTreeCategory = /tree/i.test(problem.category) && !/trie/i.test(problem.category);
  const isListCategory = /linked list/i.test(problem.category);

  return problem.testCases.map((tc): TestResult => {
    try {
      const parsed = parseArgs(tc.input, problem.category);

      if (isSequenceSimulation(parsed.values)) {
        return {
          input: tc.input,
          expected: tc.output,
          status: "skipped",
          message:
            "This problem calls a sequence of methods on a class (e.g. a cache or data structure). The automatic runner only supports single-function problems right now — write and test this one manually.",
        };
      }

      const { values, cyclePos } = extractCyclePos(parsed, problem.category);

      const callArgs = values.map((v) => {
        if (isTreeCategory && isTreeArray(v)) return buildTree(v);
        if (isListCategory && isPlainNumberArray(v)) return buildList(v, cyclePos);
        return v;
      });

      const actual = (solveFn as (...args: unknown[]) => unknown)(...callArgs);

      let actualNormalized: unknown = actual;
      if (isTreeCategory && looksLikeNode(actual)) {
        actualNormalized = serializeTree(actual as TreeNode);
      } else if (isListCategory && looksLikeNode(actual)) {
        actualNormalized = serializeList(actual as ListNode);
      }

      let expected: unknown;
      try {
        expected = parseValue(tc.output);
      } catch {
        expected = tc.output.replace(/^"|"$/g, "");
      }

      const pass = deepEqual(actualNormalized, expected);

      return {
        input: tc.input,
        expected: tc.output,
        status: pass ? "pass" : "fail",
        actual: toDisplay(actualNormalized),
      };
    } catch (e) {
      return {
        input: tc.input,
        expected: tc.output,
        status: "error",
        message: e instanceof Error ? e.message : String(e),
      };
    }
  });
}

/** Tailored starter signature, e.g. `function solve(nums, target)`. */
export function inferParamNames(
  sampleInput: string,
  category: string
): string[] {
  try {
    return extractCyclePos(parseArgs(sampleInput, category), category).names;
  } catch {
    return ["input"];
  }
}
