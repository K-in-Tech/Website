"use client";

import { useEffect, useState } from "react";
import { Hash } from "lucide-react";
import ToolShell from "../components/ToolShell";

/**
 * Minimal, self-contained MD5 implementation.
 * Web Crypto's SubtleCrypto does not support MD5, so we implement it here.
 * Verified against known test vectors:
 *   md5("")      -> d41d8cd98f00b204e9800998ecf8427e
 *   md5("hello") -> 5d41402abc4b2a76b9719d911017c592
 */
function md5(input: string): string {
  function rotl(x: number, c: number) {
    return (x << c) | (x >>> (32 - c));
  }

  const s = [
    7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 7, 12, 17, 22, 5, 9, 14, 20,
    5, 9, 14, 20, 5, 9, 14, 20, 5, 9, 14, 20, 4, 11, 16, 23, 4, 11, 16, 23, 4,
    11, 16, 23, 4, 11, 16, 23, 6, 10, 15, 21, 6, 10, 15, 21, 6, 10, 15, 21, 6,
    10, 15, 21,
  ];

  const K = new Int32Array([
    -680876936, -389564586, 606105819, -1044525330, -176418897, 1200080426,
    -1473231341, -45705983, 1770035416, -1958414417, -42063, -1990404162,
    1804603682, -40341101, -1502002290, 1236535329, -165796510, -1069501632,
    643717713, -373897302, -701558691, 38016083, -660478335, -405537848,
    568446438, -1019803690, -187363961, 1163531501, -1444681467, -51403784,
    1735328473, -1926607734, -378558, -2022574463, 1839030562, -35309556,
    -1530992060, 1272893353, -155497632, -1094730640, 681279174, -358537222,
    -722521979, 76029189, -640364487, -421815835, 530742520, -995338651,
    -198630844, 1126891415, -1416354905, -57434055, 1700485571, -1894986606,
    -1051523, -2054922799, 1873313359, -30611744, -1560198380, 1309151649,
    -145523070, -1120210379, 718787259, -343485551,
  ]);

  const bytes = new TextEncoder().encode(input);
  const bitLen = bytes.length * 8;

  const paddedLen = (((bytes.length + 8) >> 6) + 1) << 6;
  const padded = new Uint8Array(paddedLen);
  padded.set(bytes);
  padded[bytes.length] = 0x80;

  const dv = new DataView(padded.buffer);
  dv.setUint32(paddedLen - 8, bitLen >>> 0, true);
  dv.setUint32(paddedLen - 4, Math.floor(bitLen / 0x100000000) >>> 0, true);

  let a0 = 0x67452301;
  let b0 = 0xefcdab89;
  let c0 = 0x98badcfe;
  let d0 = 0x10325476;

  for (let chunkStart = 0; chunkStart < padded.length; chunkStart += 64) {
    const M = new Int32Array(16);
    for (let i = 0; i < 16; i++) {
      M[i] = dv.getInt32(chunkStart + i * 4, true);
    }

    let A = a0,
      B = b0,
      C = c0,
      D = d0;

    for (let i = 0; i < 64; i++) {
      let F: number;
      let g: number;
      if (i < 16) {
        F = (B & C) | (~B & D);
        g = i;
      } else if (i < 32) {
        F = (D & B) | (~D & C);
        g = (5 * i + 1) % 16;
      } else if (i < 48) {
        F = B ^ C ^ D;
        g = (3 * i + 5) % 16;
      } else {
        F = C ^ (B | ~D);
        g = (7 * i) % 16;
      }

      F = (F + A + K[i] + M[g]) | 0;
      A = D;
      D = C;
      C = B;
      B = (B + rotl(F, s[i])) | 0;
    }

    a0 = (a0 + A) | 0;
    b0 = (b0 + B) | 0;
    c0 = (c0 + C) | 0;
    d0 = (d0 + D) | 0;
  }

  function toHexLE(n: number) {
    const buf = new ArrayBuffer(4);
    new DataView(buf).setInt32(0, n, true);
    const u8 = new Uint8Array(buf);
    return Array.from(u8)
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  }

  return toHexLE(a0) + toHexLE(b0) + toHexLE(c0) + toHexLE(d0);
}

async function sha(input: string, algo: "SHA-1" | "SHA-256" | "SHA-512") {
  const data = new TextEncoder().encode(input);
  const digest = await crypto.subtle.digest(algo, data);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

type HashRow = {
  label: string;
  value: string;
  note?: string;
};

export default function HashGeneratorPage() {
  const [text, setText] = useState("");
  const [hashes, setHashes] = useState<HashRow[]>([]);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;

    async function compute() {
      if (!text) {
        if (!cancelled) setHashes([]);
        return;
      }

      const [sha1, sha256, sha512] = await Promise.all([
        sha(text, "SHA-1"),
        sha(text, "SHA-256"),
        sha(text, "SHA-512"),
      ]);
      const md5Hash = md5(text);

      if (!cancelled) {
        setHashes([
          { label: "MD5", value: md5Hash, note: "Not cryptographically secure — for checksums only." },
          { label: "SHA-1", value: sha1 },
          { label: "SHA-256", value: sha256 },
          { label: "SHA-512", value: sha512 },
        ]);
      }
    }

    compute();

    return () => {
      cancelled = true;
    };
  }, [text]);

  const copyValue = async (key: string, value: string) => {
    await navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey((k) => (k === key ? null : k)), 1500);
  };

  return (
    <ToolShell
      icon={Hash}
      title="Hash Generator"
      category="Security"
      description="Generate MD5, SHA-1, SHA-256, and SHA-512 hashes from any text, entirely in your browser."
    >
      <div className="max-w-4xl mx-auto">
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:p-7">
          <label className="text-sm text-gray-400">Input Text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Type or paste text to hash..."
            rows={6}
            className="w-full mt-3 rounded-2xl border border-white/10 bg-black/40 p-4 outline-none focus:border-blue-500 font-mono text-sm resize-y"
          />

          <div className="flex flex-col gap-4 mt-6">
            {hashes.length === 0 && (
              <div className="rounded-2xl border border-white/10 bg-black/40 p-4 text-gray-500 text-sm">
                Hashes will appear here as you type.
              </div>
            )}

            {hashes.map((row) => (
              <div
                key={row.label}
                className="rounded-2xl border border-white/10 bg-black/40 p-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm font-semibold text-gray-300">
                    {row.label}
                  </span>
                  <button
                    onClick={() => copyValue(row.label, row.value)}
                    className="relative px-3 py-1.5 rounded-xl bg-blue-500 hover:bg-blue-600 transition text-xs"
                  >
                    {copiedKey === row.label ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="mt-2 font-mono text-sm break-all text-gray-200">
                  {row.value}
                </div>
                {row.note && (
                  <p className="mt-2 text-xs text-yellow-500/80">{row.note}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-10">
          <InfoCard
            title="Client-Side Only"
            text="All hashing happens locally in your browser using the Web Crypto API (and a small self-contained MD5 implementation) — your text never leaves your device."
          />
          <InfoCard
            title="Multiple Algorithms"
            text="Generate MD5, SHA-1, SHA-256, and SHA-512 digests simultaneously from the same input."
          />
          <InfoCard
            title="Use Cases"
            text="Verify file integrity, generate checksums, or create fingerprints for data comparison and deduplication."
          />
        </div>
      </div>
    </ToolShell>
  );
}

function InfoCard({ title, text }: { title: string; text: string }) {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
      <h3 className="font-bold mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{text}</p>
    </div>
  );
}
