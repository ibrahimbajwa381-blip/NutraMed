/** YouTube/Vimeo URL → privacy-friendly embed URL, or null if unrecognised. */
export function embedUrl(url: string) {
  const yt = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?autoplay=1`;
  const vm = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}?autoplay=1&dnt=1`;
  return null;
}

/** A video file we host ourselves (Supabase Storage via /api/media), played with <video> instead of an iframe. */
export const isVideoFile = (url: string) => /\.(mp4|webm)(\?|$)/i.test(url);
