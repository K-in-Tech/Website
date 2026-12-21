"use client";

import { useState } from "react";
import QRCode from "qrcode";
import { QrCode, Download, Trash2 } from "lucide-react";
import ToolShell from "../components/ToolShell";

const SIZES = [
  { label: "Small (250px)", value: 250 },
  { label: "Medium (500px)", value: 500 },
  { label: "Large (800px)", value: 800 },
];

const EXAMPLES = [
  { title: "Website", value: "https://kintech.dev" },
  { title: "Email", value: "mailto:hello@kintech.dev" },
  { title: "Phone", value: "tel:+919999999999" },
  { title: "WiFi", value: "WIFI:T:WPA;S:MyWifi;P:password123;;" },
];

export default function QRGeneratorPage() {
  const [text, setText] = useState("");
  const [size, setSize] = useState(500);
  const [qrUrl, setQrUrl] = useState("");
  const [error, setError] = useState("");

  const generateQR = async () => {
    if (!text.trim()) {
      setError("Enter some text or a URL first.");
      return;
    }

    try {
      const url = await QRCode.toDataURL(text, {
        width: size,
        margin: 2,
      });

      setQrUrl(url);
      setError("");
    } catch {
      setError("Couldn't generate a QR code for that input. Try shortening the text.");
      setQrUrl("");
    }
  };

  const downloadQR = () => {
    if (!qrUrl) return;

    const a = document.createElement("a");
    a.href = qrUrl;
    a.download = "qr-code.png";
    a.click();
  };

  const clearAll = () => {
    setText("");
    setQrUrl("");
    setError("");
  };

  return (
    <ToolShell
      icon={QrCode}
      title="QR Generator"
      category="Utility"
      description="Generate QR codes instantly for websites, text, WiFi passwords, contact details, and more."
    >
      <div className="grid lg:grid-cols-2 gap-8">
        {/* Left */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6">
          <h2 className="text-xl font-bold mb-4">Enter Content</h2>

          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="https://kintech.dev"
            className="w-full h-48 rounded-2xl border border-white/10 bg-black/40 p-4 font-mono text-sm resize-none outline-none focus:border-blue-500"
          />

          <div className="mt-5">
            <label className="block text-sm text-gray-400 mb-2">Size</label>
            <select
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 outline-none focus:border-blue-500"
            >
              {SIZES.map((s) => (
                <option key={s.value} value={s.value}>
                  {s.label}
                </option>
              ))}
            </select>
          </div>

          {error && (
            <div className="mt-5 rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-red-400 text-sm">
              {error}
            </div>
          )}

          <div className="flex flex-wrap gap-3 mt-5">
            <button
              onClick={generateQR}
              className="px-5 py-3 rounded-xl bg-blue-500 hover:bg-blue-600 transition"
            >
              Generate QR
            </button>

            <button
              onClick={clearAll}
              className="px-5 py-3 rounded-xl border border-white/10 hover:bg-white/5 transition flex items-center gap-2"
            >
              <Trash2 size={16} />
              Clear
            </button>
          </div>
        </div>

        {/* Right */}
        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 flex flex-col items-center justify-center">
          {qrUrl ? (
            <>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={qrUrl}
                alt="Generated QR code"
                className="w-72 h-72 rounded-2xl bg-white p-4"
              />

              <button
                onClick={downloadQR}
                className="mt-6 px-6 py-3 rounded-xl bg-green-500 text-black font-semibold hover:bg-green-400 transition flex items-center gap-2"
              >
                <Download size={18} />
                Download PNG
              </button>
            </>
          ) : (
            <div className="text-center text-gray-500">
              <QrCode size={64} className="mx-auto mb-4 text-gray-600" />
              <p>Your QR code will appear here</p>
            </div>
          )}
        </div>
      </div>

      {/* Quick Examples */}
      <div className="mt-12">
        <h2 className="text-2xl font-bold mb-6">Quick Examples</h2>

        <div className="grid md:grid-cols-4 gap-4">
          {EXAMPLES.map((item) => (
            <button
              key={item.title}
              onClick={() => setText(item.value)}
              className="text-left p-5 rounded-2xl border border-white/10 bg-white/[0.03] hover:border-blue-500/30 hover:bg-white/[0.05] transition"
            >
              <h3 className="font-semibold">{item.title}</h3>
              <p className="text-xs text-gray-400 mt-2 break-all">{item.value}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="grid md:grid-cols-3 gap-6 mt-12">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Instant Generation</h3>
          <p className="text-gray-400 text-sm">
            Create QR codes for any text or URL in seconds.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Download PNG</h3>
          <p className="text-gray-400 text-sm">
            Save high-quality QR codes for printing and sharing.
          </p>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6">
          <h3 className="font-bold mb-2">Multiple Uses</h3>
          <p className="text-gray-400 text-sm">
            Works with URLs, emails, phone numbers, WiFi, and more.
          </p>
        </div>
      </div>
    </ToolShell>
  );
}
