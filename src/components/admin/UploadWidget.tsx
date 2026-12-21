"use client";
// Uploads one photo/PDF to /api/admin/upload (R2) and puts the returned URL
// into the target textarea (append, for photo lists) or input (replace, for single photo).
import { useRef, useState } from "react";

export function UploadWidget({ targetId, csrf, mode = "append" }: { targetId: string; csrf: string; mode?: "append" | "replace" }) {
  const [status, setStatus] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  async function onChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setStatus("Uploading…");
    try {
      let width = 0;
      let height = 0;
      if (file.type.startsWith("image/")) {
        const url = URL.createObjectURL(file);
        const img = await new Promise<HTMLImageElement>((resolve, reject) => {
          const i = new Image();
          i.onload = () => resolve(i);
          i.onerror = reject;
          i.src = url;
        }).catch(() => null);
        if (img) {
          width = img.naturalWidth;
          height = img.naturalHeight;
        }
        URL.revokeObjectURL(url);
      }
      const fd = new FormData();
      fd.append("file", file);
      fd.append("_csrf", csrf);
      if (width) fd.append("width", String(width));
      if (height) fd.append("height", String(height));
      const res = await fetch("/api/admin/upload", { method: "POST", headers: { Accept: "application/json" }, body: fd });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.url) throw new Error(data?.error || "upload failed");
      const line = width && height ? `${data.url} | ${width} | ${height} | ` : data.url;
      const target = document.getElementById(targetId) as HTMLTextAreaElement | HTMLInputElement | null;
      if (target) {
        if (mode === "replace") {
          target.value = data.url;
        } else {
          target.value = target.value.trim() ? `${target.value.replace(/\s+$/, "")}\n${line}` : line;
        }
        target.dispatchEvent(new Event("input", { bubbles: true }));
      }
      setStatus("Uploaded ✓");
    } catch {
      setStatus("Upload failed. Please try again.");
    } finally {
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  return (
    <span className="admin-upload">
      <input ref={inputRef} type="file" accept="image/jpeg,image/png,image/webp,image/avif,image/gif,application/pdf" onChange={onChange} aria-label="Upload photo" />
      {status ? <span className="admin-muted">{status}</span> : null}
    </span>
  );
}
