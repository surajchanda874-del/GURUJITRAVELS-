"use client";

import { useState, type FormEvent } from "react";
import Image from "next/image";
import { Check, Copy, Loader2, Trash2, UploadCloud } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import type { GalleryImage } from "@/lib/types";

interface MediaManagerProps {
  gallery: GalleryImage[];
  onChange: (next: GalleryImage[]) => void;
}

export function MediaManager({ gallery, onChange }: MediaManagerProps) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<GalleryImage["category"]>("Darjeeling");
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  const handleUpload = async (e: FormEvent) => {
    e.preventDefault();
    if (!file) {
      setError("Please select an image file (JPG, PNG, or WebP, max 5 MB).");
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setError("Image file must be 5 MB or smaller.");
      return;
    }

    setUploading(true);
    setError(null);
    setNotice(null);

    try {
      const supabase = createClient();
      const ext = (file.name.split(".").pop() || "jpg").toLowerCase();
      const path = `${category.toLowerCase()}/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;

      const { error: uploadErr } = await supabase.storage
        .from("guruji-media")
        .upload(path, file, { cacheControl: "3600", upsert: false });

      if (uploadErr) throw uploadErr;

      const { data: urlData } = supabase.storage
        .from("guruji-media")
        .getPublicUrl(path);

      const { data: inserted, error: insertErr } = await supabase
        .from("gallery_images")
        .insert({
          title: title.trim() || file.name,
          category,
          caption: caption.trim() || null,
          image_url: urlData.publicUrl,
          storage_path: path,
          sort_order: 0,
          is_featured: false,
        })
        .select("*")
        .single();

      if (insertErr || !inserted) throw insertErr || new Error("Database insert failed");

      onChange([inserted as GalleryImage, ...gallery]);
      setTitle("");
      setCaption("");
      setFile(null);
      setNotice("Image uploaded to Supabase Storage and added to Gallery.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed.");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (img: GalleryImage) => {
    if (!window.confirm(`Delete "${img.title}" from the gallery?`)) return;
    setError(null);
    const supabase = createClient();

    if (img.storage_path) {
      await supabase.storage.from("guruji-media").remove([img.storage_path]);
    }
    const { error: err } = await supabase.from("gallery_images").delete().eq("id", img.id);
    if (err) {
      setError(err.message);
      return;
    }
    onChange(gallery.filter((g) => g.id !== img.id));
    setNotice(`Removed "${img.title}".`);
  };

  const handleCopy = async (img: GalleryImage) => {
    await navigator.clipboard.writeText(img.image_url);
    setCopiedId(img.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="space-y-6">
      <form onSubmit={handleUpload} className="rounded-2xl bg-white border border-border-soft p-6 space-y-4 shadow-xs">
        <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
          <UploadCloud className="w-5 h-5 text-orange-500" />
          Upload Photo to Supabase Storage
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <input
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Photo title (e.g. Tiger Hill Dawn)"
            className="h-10 rounded-lg border border-border-soft px-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as GalleryImage["category"])}
            className="h-10 rounded-lg border border-border-soft px-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          >
            <option value="Darjeeling">Darjeeling</option>
            <option value="Sikkim">Sikkim</option>
            <option value="Nepal">Nepal</option>
            <option value="Bhutan">Bhutan</option>
            <option value="Experiences">Experiences</option>
          </select>
          <input
            value={caption}
            onChange={(e) => setCaption(e.target.value)}
            placeholder="Short caption (optional)"
            className="h-10 rounded-lg border border-border-soft px-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500"
          />
        </div>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp"
            onChange={(e) => setFile(e.target.files?.[0] || null)}
            className="text-sm text-muted file:mr-3 file:rounded-lg file:border-0 file:bg-navy-100 file:px-4 file:py-2 file:text-xs file:font-bold file:text-navy-900 hover:file:bg-navy-200"
          />
          <button
            type="submit"
            disabled={uploading}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 hover:bg-orange-600 disabled:bg-orange-300 text-white px-5 py-2.5 text-sm font-bold cursor-pointer"
          >
            {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <UploadCloud className="w-4 h-4" />}
            Upload Photo
          </button>
        </div>
      </form>

      {notice && <div className="rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-sm text-emerald-900">{notice}</div>}
      {error && <div className="rounded-xl bg-red-50 border border-red-200 px-4 py-3 text-sm text-red-900">{error}</div>}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {gallery.map((img) => (
          <div key={img.id} className="rounded-2xl bg-white border border-border-soft overflow-hidden shadow-xs">
            <div className="relative h-44 bg-navy-900">
              <Image src={img.image_url} alt={img.title} fill className="object-cover" />
              <span className="absolute top-2.5 left-2.5 rounded-full bg-navy-900/85 text-white px-2.5 py-0.5 text-[10px] font-bold uppercase">
                {img.category}
              </span>
            </div>
            <div className="p-4 space-y-2.5">
              <h3 className="font-bold text-sm text-navy-900 truncate">{img.title}</h3>
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => handleCopy(img)}
                  className="flex-1 inline-flex items-center justify-center gap-1 rounded-lg border border-border-soft hover:border-orange-400 py-1.5 text-xs font-semibold text-navy-900 cursor-pointer"
                >
                  {copiedId === img.id ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                  {copiedId === img.id ? "Copied URL" : "Copy URL"}
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(img)}
                  className="inline-flex items-center justify-center rounded-lg border border-red-200 hover:bg-red-50 px-3 py-1.5 text-xs font-semibold text-red-700 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
