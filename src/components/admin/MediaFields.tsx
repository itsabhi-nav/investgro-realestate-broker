"use client";
// Samvad-style media fields: thumbnail preview + Choose/Replace upload button.
// Values are stored as hidden inputs (photo key, URL, or "url | w | h | alt").

import { useState } from "react";

const UPLOAD_ERRORS: Record<string, string> = {
  r2: "File storage is not ready yet.",
  upload: "This file could not be uploaded. Use a JPG, PNG, WebP or PDF under the size limit.",
  validation: "Please choose a file.",
  csrf: "Security check failed. Reload the page and try again.",
  "file-type": "Choose a JPG, PNG, WebP, GIF, AVIF or PDF file.",
  "image-size": "This photo is too large. Choose one under 10 MB.",
  "pdf-size": "This PDF is too large. Choose one under 25 MB.",
};

function srcOf(value: string): string {
  const first = String(value || "").split("|")[0].trim();
  return first;
}

async function uploadPhoto(file: File, csrf: string): Promise<{ url: string; width?: number | null; height?: number | null }> {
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
  if (!res.ok || !data?.url) throw new Error(data?.error || "upload");
  return data;
}

function valueFromUpload(data: { url: string; width?: number | null; height?: number | null }): string {
  return data.width && data.height ? `${data.url} | ${data.width} | ${data.height} | ` : data.url;
}

// ---------- single photo (cover / city photo / builder image) ----------

export function MediaField({ name, initialValue, initialPreview, csrf }: { name: string; initialValue: string; initialPreview: string; csrf: string }) {
  const [url, setUrl] = useState(initialValue || "");
  const [preview, setPreview] = useState(initialPreview || "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const isPdf = /\.pdf($|\?)/i.test(url);

  async function onPick(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(true);
    setError("");
    try {
      const data = await uploadPhoto(file, csrf);
      setUrl(valueFromUpload(data));
      setPreview(data.url);
    } catch {
      setError("This file could not be uploaded. Use a JPG, PNG, WebP or PDF under the size limit.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="admin-upload" data-uploading={busy}>
      <input type="hidden" name={name} value={url} />
      {preview ? (
        <div className="admin-upload__preview">
          {isPdf ? (
            <a className="admin-btn" href={preview} target="_blank" rel="noreferrer">Open uploaded PDF</a>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={preview} alt="" loading="lazy" />
          )}
          <button type="button" className="admin-btn" onClick={() => { setUrl(""); setPreview(""); }}>
            Remove
          </button>
        </div>
      ) : null}
      <label className={`admin-upload__pick${busy ? " is-busy" : ""}`}>
        <span>{busy ? "Uploading…" : preview ? "Replace photo" : "Choose photo to upload"}</span>
        <input type="file" accept="image/*" onChange={onPick} disabled={busy} hidden />
      </label>
      <span className="admin-help">JPG, PNG, WebP, GIF or AVIF · Max 10 MB · upload straight from phone or computer</span>
      {error ? <span className="admin-help admin-help--error">{error}</span> : null}
    </div>
  );
}

// ---------- gallery (multiple photos with alt text) ----------

export interface GalleryRow {
  value: string; // stored ref: key, url, or "url | w | h | alt"
  preview: string;
  alt: string;
}

export function GalleryField({ name, initialRows, csrf }: { name: string; initialRows: GalleryRow[]; csrf: string }) {
  const [rows, setRows] = useState<GalleryRow[]>(initialRows.length ? initialRows : []);
  const [busy, setBusy] = useState(-1);
  const [error, setError] = useState("");

  function setRow(i: number, patch: Partial<GalleryRow>) {
    setRows((all) => all.map((r, n) => (n === i ? { ...r, ...patch } : r)));
  }

  function move(i: number, dir: -1 | 1) {
    setRows((all) => {
      const j = i + dir;
      if (j < 0 || j >= all.length) return all;
      const next = [...all];
      [next[i], next[j]] = [next[j], next[i]];
      return next;
    });
  }

  async function onPick(i: number, e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setBusy(i);
    setError("");
    try {
      const data = await uploadPhoto(file, csrf);
      setRow(i, { value: valueFromUpload(data), preview: data.url });
    } catch {
      setError("This file could not be uploaded. Use a JPG, PNG, WebP or PDF under the size limit.");
    } finally {
      setBusy(-1);
    }
  }

  return (
    <div className="admin-repeat" data-uploading={busy !== -1}>
      {rows.map((row, i) => (
        <div className="admin-repeat__row admin-repeat__row--gallery" key={i}>
          <div className="admin-gallery__photo">
            {row.preview ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={row.preview} alt="" className="admin-upload__thumb" />
            ) : (
              <span className="admin-muted">No photo</span>
            )}
            <label className={`admin-btn admin-btn--small${busy === i ? " is-busy" : ""}`}>
              {busy === i ? "Uploading…" : row.preview ? "Replace" : "Upload photo"}
              <input type="file" accept="image/*" onChange={(e) => onPick(i, e)} disabled={busy !== -1} hidden />
            </label>
            {row.value ? (
              <button type="button" className="admin-btn admin-btn--small" disabled={busy !== -1} onClick={() => setRow(i, { value: "", preview: "" })}>
                Remove photo
              </button>
            ) : null}
          </div>
          <label className="admin-gallery__alt">
            Photo caption / alt text
            <input type="text" value={row.alt} onChange={(e) => setRow(i, { alt: e.target.value })} placeholder="e.g. Clubhouse and pool view" />
          </label>
          <div className="admin-row">
            <button type="button" className="admin-btn admin-btn--small" disabled={busy !== -1 || i === 0} onClick={() => move(i, -1)}>↑ Up</button>
            <button type="button" className="admin-btn admin-btn--small" disabled={busy !== -1 || i === rows.length - 1} onClick={() => move(i, 1)}>↓ Down</button>
            <button type="button" className="admin-btn admin-btn--small admin-btn--danger" disabled={busy !== -1} onClick={() => setRows((all) => all.filter((_, n) => n !== i))}>
              Remove row
            </button>
          </div>
        </div>
      ))}
      <div>
        <button type="button" className="admin-btn" disabled={busy !== -1} onClick={() => setRows((all) => [...all, { value: "", preview: "", alt: "" }])}>
          + Add photo
        </button>
      </div>
      <span className="admin-help">Max 40 photos · each Max 10 MB · first photo of the whole set is the Cover photo above</span>
      {error ? <span className="admin-help admin-help--error">{error}</span> : null}
      <input
        type="hidden"
        name={name}
        value={JSON.stringify(
          rows
            .filter((r) => r.value)
            .map((r) => {
              const parts = r.value.split("|").map((s) => s.trim());
              if (parts.length >= 3 && /^\d+$/.test(parts[1] || "") && /^\d+$/.test(parts[2] || "")) {
                return { src: parts[0], w: Number(parts[1]), h: Number(parts[2]), alt: r.alt || parts.slice(3).join(" | ") };
              }
              return r.alt ? { src: srcOf(r.value), w: 1600, h: 1000, alt: r.alt } : srcOf(r.value);
            })
        )}
      />
    </div>
  );
}
