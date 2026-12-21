"use client";

import { useRef, useState } from "react";
import { Image as ImageIcon, Copy, Download, Trash2, UploadCloud } from "lucide-react";
import ToolShell from "../components/ToolShell";

const WARN_SIZE = 5 * 1024 * 1024; // 5MB — large but still usable
const MAX_SIZE = 15 * 1024 * 1024; // 15MB — refuse, would freeze the tab

export default function ImageBase64Page() {
  const [base64, setBase64] = useState("");
  const [preview, setPreview] = useState("");
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");
  const [copied, setCopied] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File | undefined) => {
    setError("");
    setWarning("");

    if (!file) return;

    if (!file.type.startsWith("image/")) {
      setError("That file isn't an image. Please choose a PNG, JPG, JPEG, SVG, or WebP file.");
      return;
    }

    if (file.size > MAX_SIZE) {
      setError(
        `This file is ${(file.size / (1024 * 1024)).toFixed(1)}MB, which is too large to convert in-browser (limit 15MB). Try a smaller image.`
      );
      return;
    }

    if (file.size > WARN_SIZE) {
      setWarning(
        `This is a large file (${(file.size / (1024 * 1024)).toFixed(1)}MB) — conversion may take a moment.`
      );
    }

    setFileName(file.name);
    setFileSize(`${(file.size / 1024).toFixed(2)} KB`);

    const reader = new FileReader();

    reader.onload = () => {
      const result = reader.result as string;
      setPreview(result);
      setBase64(result);
    };

    reader.onerror = () => {
      setError("Something went wrong while reading that file. Please try again.");
    };

    reader.readAsDataURL(file);
  };

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    processFile(e.target.files?.[0]);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    processFile(e.dataTransfer.files?.[0]);
  };

  const copyBase64 = async () => {
    if (!base64) return;
    await navigator.clipboard.writeText(base64);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  const downloadBase64 = () => {
    const blob = new Blob([base64], { type: "text/plain" });
    const url = URL.createObjectURL(blob);

    const a = document.createElement("a");
    a.href = url;
    a.download = "image-base64.txt";
    a.click();

    URL.revokeObjectURL(url);
  };

  const clearAll = () => {
    setBase64("");
    setPreview("");
    setFileName("");
    setFileSize("");
    setError("");
    setWarning("");
    if (inputRef.current) inputRef.current.value = "";
  };

  return (
    <ToolShell
      icon={ImageIcon}
      title="Image to Base64"
      category="Utility"
      description="Convert PNG, JPG, JPEG, SVG, and WebP images into Base64 instantly — entirely in your browser."
    >
      {/* Upload */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`rounded-3xl border border-dashed p-8 text-center cursor-pointer transition ${
          isDragging
            ? "border-blue-500 bg-blue-500/10"
            : "border-white/10 bg-white/[0.03] hover:border-blue-500/30 hover:bg-white/[0.05]"
        }`}
      >
        <UploadCloud size={32} className="mx-auto mb-3 text-blue-400" />
        <p className="font-semibold">Drag & drop an image here, or click to browse</p>
        <p className="text-sm text-gray-400 mt-1">PNG, JPG, JPEG, SVG, WebP — up to 15MB</p>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />

        {fileName && (
          <div className="mt-5 flex flex-wrap justify-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
              {fileName}
            </div>

            <div className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-sm">
              {fileSize}
            </div>
          </div>
        )}
      </div>

      {error && (
        <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 text-sm">
          {error}
        </div>
      )}

      {warning && !error && (
        <div className="mt-5 rounded-2xl border border-yellow-500/30 bg-yellow-500/10 p-4 text-yellow-400 text-sm">
          {warning}
        </div>
      )}

      {/* Content */}
      <div className="grid lg:grid-cols-2 gap-8 mt-8">
        {/* Preview */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-5">Image Preview</h2>

          <div className="rounded-2xl border border-white/10 bg-black/40 min-h-[420px] flex items-center justify-center overflow-hidden">
            {preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={preview} alt="Preview" className="max-h-[400px] object-contain" />
            ) : (
              <p className="text-gray-500">Upload an image</p>
            )}
          </div>
        </div>

        {/* Base64 */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <div className="flex items-center justify-between mb-5 flex-wrap gap-3">
            <h2 className="text-xl font-bold">Base64 Output</h2>

            <div className="flex items-center gap-2">
              {copied && <span className="text-xs text-green-400">Copied!</span>}

              <button
                onClick={copyBase64}
                disabled={!base64}
                className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 disabled:opacity-50 transition flex items-center gap-1.5 text-sm"
              >
                <Copy size={14} />
                Copy
              </button>

              <button
                onClick={downloadBase64}
                disabled={!base64}
                className="px-4 py-2 rounded-lg bg-green-500 text-black font-semibold hover:bg-green-400 disabled:opacity-50 transition flex items-center gap-1.5 text-sm"
              >
                <Download size={14} />
                Download
              </button>

              <button
                onClick={clearAll}
                className="px-4 py-2 rounded-lg border border-white/10 hover:bg-white/5 transition flex items-center gap-1.5 text-sm"
              >
                <Trash2 size={14} />
                Clear
              </button>
            </div>
          </div>

          <textarea
            readOnly
            value={base64}
            className="w-full h-[420px] rounded-2xl border border-white/10 bg-black/40 p-4 text-xs text-green-400 font-mono resize-none outline-none"
            placeholder="Base64 output will appear here..."
          />
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Instant Conversion</h3>
          <p className="text-sm text-gray-400">
            Convert images to Base64 locally in your browser.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Secure</h3>
          <p className="text-sm text-gray-400">Files never leave your device.</p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
          <h3 className="font-bold mb-2">Download & Copy</h3>
          <p className="text-sm text-gray-400">
            Easily export Base64 strings for APIs and frontend projects.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
