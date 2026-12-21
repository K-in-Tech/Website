"use client";

import { useMemo, useState } from "react";
import { Server } from "lucide-react";
import ToolShell from "../components/ToolShell";

type StatusClass = "1xx" | "2xx" | "3xx" | "4xx" | "5xx";

type StatusCode = {
  code: number;
  name: string;
  description: string;
  statusClass: StatusClass;
};

const STATUS_CODES: StatusCode[] = [
  { code: 100, name: "Continue", description: "The server has received the request headers and the client should proceed to send the request body.", statusClass: "1xx" },
  { code: 101, name: "Switching Protocols", description: "The server is switching protocols as requested by the client via the Upgrade header.", statusClass: "1xx" },
  { code: 200, name: "OK", description: "The request has succeeded and the response body contains the requested resource or result.", statusClass: "2xx" },
  { code: 201, name: "Created", description: "The request has succeeded and a new resource has been created as a result.", statusClass: "2xx" },
  { code: 202, name: "Accepted", description: "The request has been accepted for processing, but the processing has not been completed.", statusClass: "2xx" },
  { code: 204, name: "No Content", description: "The server successfully processed the request but is not returning any content.", statusClass: "2xx" },
  { code: 206, name: "Partial Content", description: "The server is delivering only part of the resource due to a range header sent by the client.", statusClass: "2xx" },
  { code: 301, name: "Moved Permanently", description: "The requested resource has been permanently moved to a new URL.", statusClass: "3xx" },
  { code: 302, name: "Found", description: "The requested resource temporarily resides under a different URL.", statusClass: "3xx" },
  { code: 304, name: "Not Modified", description: "The resource has not been modified since the version specified by the request headers.", statusClass: "3xx" },
  { code: 307, name: "Temporary Redirect", description: "The request should be repeated with another URL, but future requests should still use the original URL and method.", statusClass: "3xx" },
  { code: 308, name: "Permanent Redirect", description: "The resource has been permanently moved to another URL, and future requests should use the new URL with the same method.", statusClass: "3xx" },
  { code: 400, name: "Bad Request", description: "The server cannot process the request due to malformed syntax or invalid data.", statusClass: "4xx" },
  { code: 401, name: "Unauthorized", description: "Authentication is required and has failed or has not yet been provided.", statusClass: "4xx" },
  { code: 402, name: "Payment Required", description: "Reserved for future use, originally intended for digital payment systems.", statusClass: "4xx" },
  { code: 403, name: "Forbidden", description: "The server understood the request but refuses to authorize it.", statusClass: "4xx" },
  { code: 404, name: "Not Found", description: "The server cannot find the requested resource.", statusClass: "4xx" },
  { code: 405, name: "Method Not Allowed", description: "The request method is not supported for the requested resource.", statusClass: "4xx" },
  { code: 406, name: "Not Acceptable", description: "The server cannot produce a response matching the client's Accept headers.", statusClass: "4xx" },
  { code: 408, name: "Request Timeout", description: "The server timed out waiting for the request from the client.", statusClass: "4xx" },
  { code: 409, name: "Conflict", description: "The request conflicts with the current state of the target resource.", statusClass: "4xx" },
  { code: 410, name: "Gone", description: "The requested resource is no longer available and has been permanently removed.", statusClass: "4xx" },
  { code: 413, name: "Payload Too Large", description: "The request entity is larger than the server is willing or able to process.", statusClass: "4xx" },
  { code: 415, name: "Unsupported Media Type", description: "The server refuses to accept the request because the payload format is unsupported.", statusClass: "4xx" },
  { code: 418, name: "I'm a teapot", description: "A playful response from RFC 2324 in which the server refuses to brew coffee because it is a teapot.", statusClass: "4xx" },
  { code: 422, name: "Unprocessable Entity", description: "The server understands the content type and syntax but cannot process the contained instructions.", statusClass: "4xx" },
  { code: 425, name: "Too Early", description: "The server is unwilling to process a request that might be replayed, as it was sent in early data.", statusClass: "4xx" },
  { code: 429, name: "Too Many Requests", description: "The user has sent too many requests in a given amount of time (rate limiting).", statusClass: "4xx" },
  { code: 500, name: "Internal Server Error", description: "The server encountered an unexpected condition that prevented it from fulfilling the request.", statusClass: "5xx" },
  { code: 501, name: "Not Implemented", description: "The server does not support the functionality required to fulfill the request.", statusClass: "5xx" },
  { code: 502, name: "Bad Gateway", description: "The server, acting as a gateway, received an invalid response from an upstream server.", statusClass: "5xx" },
  { code: 503, name: "Service Unavailable", description: "The server is currently unable to handle the request due to overload or maintenance.", statusClass: "5xx" },
  { code: 504, name: "Gateway Timeout", description: "The server, acting as a gateway, did not receive a timely response from an upstream server.", statusClass: "5xx" },
  { code: 507, name: "Insufficient Storage", description: "The server cannot store the representation needed to complete the request (WebDAV).", statusClass: "5xx" },
];

const CLASS_FILTERS: { key: StatusClass | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "1xx", label: "1xx Informational" },
  { key: "2xx", label: "2xx Success" },
  { key: "3xx", label: "3xx Redirection" },
  { key: "4xx", label: "4xx Client Error" },
  { key: "5xx", label: "5xx Server Error" },
];

const CLASS_STYLES: Record<StatusClass, { text: string; border: string; bg: string }> = {
  "1xx": { text: "text-sky-400", border: "border-sky-500/30", bg: "bg-sky-500/10" },
  "2xx": { text: "text-green-400", border: "border-green-500/30", bg: "bg-green-500/10" },
  "3xx": { text: "text-blue-400", border: "border-blue-500/30", bg: "bg-blue-500/10" },
  "4xx": { text: "text-amber-400", border: "border-amber-500/30", bg: "bg-amber-500/10" },
  "5xx": { text: "text-red-400", border: "border-red-500/30", bg: "bg-red-500/10" },
};

export default function HttpStatusCodesPage() {
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<StatusClass | "all">("all");

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STATUS_CODES.filter((s) => {
      if (filter !== "all" && s.statusClass !== filter) return false;
      if (!q) return true;
      return (
        s.code.toString().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
      );
    });
  }, [query, filter]);

  return (
    <ToolShell
      icon={Server}
      title="HTTP Status Codes"
      category="Reference"
      description="A searchable reference of standard HTTP status codes, their names, and what they mean."
    >
      <div className="max-w-5xl mx-auto">
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by code, name, or keyword..."
          className="w-full rounded-2xl border border-white/10 bg-black/40 p-4 outline-none focus:border-blue-500 text-sm"
        />

        <div className="flex flex-wrap gap-2 mt-4">
          {CLASS_FILTERS.map((c) => (
            <button
              key={c.key}
              onClick={() => setFilter(c.key)}
              className={`px-4 py-2 rounded-full text-sm border transition ${
                filter === c.key
                  ? "border-blue-500/50 bg-blue-500/20 text-white"
                  : "border-white/10 bg-white/[0.04] text-gray-400 hover:bg-white/[0.08]"
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <p className="mt-4 text-sm text-gray-500">
          {results.length} code{results.length === 1 ? "" : "s"} found
        </p>

        <div className="grid sm:grid-cols-2 gap-4 mt-4">
          {results.map((s) => {
            const style = CLASS_STYLES[s.statusClass];
            return (
              <div
                key={s.code}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-6 hover:border-blue-500/30 hover:bg-white/[0.05] transition"
              >
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-flex px-3 py-1 rounded-full text-sm font-bold border ${style.border} ${style.bg} ${style.text}`}
                  >
                    {s.code}
                  </span>
                  <h3 className="font-semibold">{s.name}</h3>
                </div>
                <p className="mt-3 text-gray-400 text-sm">{s.description}</p>
              </div>
            );
          })}
        </div>

        {results.length === 0 && (
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-8 text-center text-gray-400">
            No status codes match your search.
          </div>
        )}
      </div>
    </ToolShell>
  );
}
