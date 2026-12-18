"use client";

import { useAdmin } from "@/components/admin/store";
import { CollectionManager } from "@/components/admin/CollectionManager";
import { AdminPageHeader } from "@/components/admin/ui";
import { embedUrl, isVideoFile } from "@/lib/video";
import type { Video } from "@/lib/content";

// FR-28: add, remove or reorder YouTube/Vimeo links (SRS: 1–3 videos).
export default function VideosAdmin() {
  const { state, update } = useAdmin();
  return (
    <>
      <AdminPageHeader title="Videos" text="Paste a YouTube or Vimeo link, or upload an MP4/WebM video, and give it a title in both languages. Up to 3 videos appear on the News & Events page." />
      <CollectionManager<Video>
        noun="Video"
        max={3}
        items={state.videos}
        onChange={(items) => update("videos", () => items)}
        summary={(v) => ({ title: v.title.en, subtitle: v.url.startsWith("blob:") ? "Uploaded video file" : v.url || "No link yet" })}
        newItem={() => ({ id: crypto.randomUUID(), url: "", title: { en: "", ur: "" }, visible: true })}
        fields={[
          { path: "url", label: "YouTube or Vimeo link, or a video file", type: "url", accept: "video/mp4,video/webm", required: true, hint: "e.g. https://www.youtube.com/watch?v=…", validate: (v) => (embedUrl(v) || isVideoFile(v) || v.startsWith("blob:") ? undefined : "Use a YouTube or Vimeo link, or upload an MP4/WebM file.") },
          { path: "title.en", label: "Title (English)", required: true },
          { path: "title.ur", label: "Title (Urdu)", dir: "rtl", required: true },
        ]}
      />
    </>
  );
}
