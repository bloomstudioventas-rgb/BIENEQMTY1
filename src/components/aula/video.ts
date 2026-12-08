/** Convierte un enlace de YouTube, Vimeo o Bunny en la URL para incrustar el video. */
export function embedUrl(u?: string, start = 0) {
  if (!u) return null;
  const st = Math.max(0, Math.floor(start));
  const yt = u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|live\/))([\w-]{11})/);
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}?rel=0&modestbranding=1&enablejsapi=1${st ? `&start=${st}` : ""}`;
  const vm = u.match(/vimeo\.com\/(?:video\/)?(\d+)(?:\/(\w+))?/);
  if (vm) return `https://player.vimeo.com/video/${vm[1]}${vm[2] ? `?h=${vm[2]}` : ""}${st ? `#t=${st}s` : ""}`;
  /* Bunny Stream: iframe.mediadelivery.net/embed/… o /play/… */
  const bn = u.match(/(?:iframe|player)\.mediadelivery\.net\/(?:embed|play)\/(\d+)\/([\w-]+)/);
  if (bn) return `https://iframe.mediadelivery.net/embed/${bn[1]}/${bn[2]}?preload=true${st ? `&t=${st}` : ""}`;
  return u.startsWith("https://") ? u : null;
}
