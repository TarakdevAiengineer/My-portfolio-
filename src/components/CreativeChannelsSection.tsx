import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  ChevronLeft,
  ChevronRight,
  Play,
  X,
} from 'lucide-react';
import { motion } from 'motion/react';
import { InstagramIcon, SOCIAL_LINKS, YouTubeIcon } from './SocialIcons';
import { SpotlightCard } from './SpotlightCard';

const YOUTUBE_CHANNEL_ID = 'UCC26iKI8hv9NExZBF6Ev2CA';
const YOUTUBE_CHANNEL_URL = 'https://www.youtube.com/@TARAKYT-i9z';
const YOUTUBE_RSS_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YOUTUBE_CHANNEL_ID}`;
const MAX_FEED_ITEMS = 6;

interface YouTubeVideoItem {
  id: string;
  title: string;
  url: string;
  published: string;
  isShort: boolean;
  primaryThumb: string;
  fallbackThumb: string;
}

type FeedStatus = 'loading' | 'live' | 'fallback';

const CURATED_FALLBACK_VIDEOS: YouTubeVideoItem[] = [
  {
    id: 'X3BRON3CTxA',
    title: 'Latest Motion Short · 4K 60fps Edit',
    url: 'https://www.youtube.com/shorts/X3BRON3CTxA',
    published: '2026-11-26T13:30:09Z',
    isShort: true,
    primaryThumb: 'https://i.ytimg.com/vi/X3BRON3CTxA/oar2.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/X3BRON3CTxA/hqdefault.jpg',
  },
  {
    id: 'CU1WH1PnRKY',
    title: 'Beat-Sync Visual Cut · Alight Motion Preset',
    url: 'https://www.youtube.com/shorts/CU1WH1PnRKY',
    published: '2026-11-25T13:30:39Z',
    isShort: true,
    primaryThumb: 'https://i.ytimg.com/vi/CU1WH1PnRKY/oar2.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/CU1WH1PnRKY/hqdefault.jpg',
  },
  {
    id: 'OyejQIF4GkA',
    title: 'High-Contrast Visual Pacing Reel',
    url: 'https://www.youtube.com/shorts/OyejQIF4GkA',
    published: '2026-11-24T13:30:06Z',
    isShort: true,
    primaryThumb: 'https://i.ytimg.com/vi/OyejQIF4GkA/oar2.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/OyejQIF4GkA/hqdefault.jpg',
  },
  {
    id: 'QoCyooRtaGY',
    title: 'Brazilian Phonk Rhythm Edit · 60fps',
    url: 'https://www.youtube.com/shorts/QoCyooRtaGY',
    published: '2026-11-23T13:30:31Z',
    isShort: true,
    primaryThumb: 'https://i.ytimg.com/vi/QoCyooRtaGY/oar2.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/QoCyooRtaGY/hqdefault.jpg',
  },
  {
    id: '7J3D9zjvjUU',
    title: 'Fast-Cut Highlights · Velocity Sync',
    url: 'https://www.youtube.com/shorts/7J3D9zjvjUU',
    published: '2026-11-22T13:30:36Z',
    isShort: true,
    primaryThumb: 'https://i.ytimg.com/vi/7J3D9zjvjUU/oar2.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/7J3D9zjvjUU/hqdefault.jpg',
  },
  {
    id: 'JFkpwqkkVvk',
    title: 'Undefeated Motion Sequence · 4K',
    url: 'https://www.youtube.com/shorts/JFkpwqkkVvk',
    published: '2026-11-21T13:30:18Z',
    isShort: true,
    primaryThumb: 'https://i.ytimg.com/vi/JFkpwqkkVvk/oar2.jpg',
    fallbackThumb: 'https://i.ytimg.com/vi/JFkpwqkkVvk/hqdefault.jpg',
  },
];

function decodeXmlEntities(input: string): string {
  return input
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function extractVideoIdFromUrlOrGuid(value: string): string | null {
  if (!value) return null;
  const guidMatch = value.match(/yt:video:([a-zA-Z0-9_-]{11})/);
  if (guidMatch) return guidMatch[1];

  const urlMatch = value.match(
    /(?:shorts\/|watch\?v=|youtu\.be\/|embed\/)([a-zA-Z0-9_-]{11})/,
  );
  return urlMatch ? urlMatch[1] : null;
}

function formatUploadDate(rawDate: string): string {
  if (!rawDate) return 'Recent';
  const normalized = rawDate.includes('T')
    ? rawDate
    : `${rawDate.replace(' ', 'T')}Z`;
  const parsed = new Date(normalized);
  if (Number.isNaN(parsed.getTime())) return 'Recent';
  return parsed.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

function buildVideoItem(
  id: string,
  rawTitle: string,
  rawLink: string,
  published: string,
): YouTubeVideoItem {
  const isShort = rawLink.includes('/shorts/');
  return {
    id,
    title: decodeXmlEntities(rawTitle) || 'TARAK YT Upload',
    url: rawLink || `https://www.youtube.com/watch?v=${id}`,
    published,
    isShort,
    primaryThumb: isShort
      ? `https://i.ytimg.com/vi/${id}/oar2.jpg`
      : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
    fallbackThumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
  };
}

function parseAtomFeedXml(xmlText: string): YouTubeVideoItem[] {
  const items: YouTubeVideoItem[] = [];
  const entries = [...xmlText.matchAll(/<entry>([\s\S]*?)<\/entry>/g)];

  for (const match of entries) {
    const block = match[1];
    const id = block.match(/<yt:videoId>([^<]+)<\/yt:videoId>/)?.[1]?.trim();
    if (!id) continue;
    const rawTitle =
      block.match(/<title>([\s\S]*?)<\/title>/)?.[1] ?? 'TARAK YT Upload';
    const altLink =
      block.match(/<link[^>]+rel="alternate"[^>]+href="([^"]+)"/)?.[1] ??
      `https://www.youtube.com/watch?v=${id}`;
    const published =
      block.match(/<published>([^<]+)<\/published>/)?.[1]?.trim() ?? '';

    items.push(buildVideoItem(id, rawTitle, altLink, published));
    if (items.length >= MAX_FEED_ITEMS) break;
  }

  return items;
}

async function fetchWithTimeout(url: string, timeoutMs = 6500): Promise<Response> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), timeoutMs);
  try {
    return await fetch(url, { signal: controller.signal });
  } finally {
    window.clearTimeout(timer);
  }
}

async function fetchLiveYouTubeFeed(): Promise<YouTubeVideoItem[] | null> {
  try {
    const rss2JsonUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(YOUTUBE_RSS_URL)}`;
    const res = await fetchWithTimeout(rss2JsonUrl);
    if (res.ok) {
      const data = (await res.json()) as {
        status?: string;
        items?: Array<{
          guid?: string;
          link?: string;
          title?: string;
          pubDate?: string;
        }>;
      };
      if (data.status === 'ok' && Array.isArray(data.items) && data.items.length > 0) {
        const parsed: YouTubeVideoItem[] = [];
        for (const entry of data.items) {
          const id =
            extractVideoIdFromUrlOrGuid(entry.guid ?? '') ??
            extractVideoIdFromUrlOrGuid(entry.link ?? '');
          if (!id) continue;
          parsed.push(
            buildVideoItem(
              id,
              entry.title ?? 'TARAK YT Upload',
              entry.link ?? `https://www.youtube.com/watch?v=${id}`,
              entry.pubDate ?? '',
            ),
          );
          if (parsed.length >= MAX_FEED_ITEMS) break;
        }
        if (parsed.length > 0) return parsed;
      }
    }
  } catch {
    // Fall through
  }

  try {
    const allOriginsUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(YOUTUBE_RSS_URL)}`;
    const res = await fetchWithTimeout(allOriginsUrl);
    if (res.ok) {
      const xmlText = await res.text();
      if (xmlText.includes('<entry>')) {
        const parsed = parseAtomFeedXml(xmlText);
        if (parsed.length > 0) return parsed;
      }
    }
  } catch {
    // Fall through
  }

  try {
    const res = await fetchWithTimeout(`/api/shorts?limit=${MAX_FEED_ITEMS}`, 4500);
    if (res.ok) {
      const contentType = res.headers.get('content-type') ?? '';
      if (contentType.includes('application/json')) {
        const data = (await res.json()) as {
          shorts?: Array<{
            id?: string;
            title?: string;
            url?: string;
            published?: string;
          }>;
        };
        if (Array.isArray(data.shorts) && data.shorts.length > 0) {
          const parsed = data.shorts
            .filter((item): item is Required<Pick<typeof item, 'id'>> & typeof item =>
              Boolean(item.id),
            )
            .slice(0, MAX_FEED_ITEMS)
            .map((item) =>
              buildVideoItem(
                item.id,
                item.title ?? 'TARAK YT Upload',
                item.url ?? `https://www.youtube.com/shorts/${item.id}`,
                item.published ?? '',
              ),
            );
          if (parsed.length > 0) return parsed;
        }
      }
    }
  } catch {
    // Fall through
  }

  return null;
}

function VideoPoster({ video }: { video: YouTubeVideoItem }) {
  const [src, setSrc] = useState(video.primaryThumb);
  const [exhausted, setExhausted] = useState(false);

  useEffect(() => {
    setSrc(video.primaryThumb);
    setExhausted(false);
  }, [video.id, video.primaryThumb]);

  const handleFallback = () => {
    if (src !== video.fallbackThumb) {
      setSrc(video.fallbackThumb);
    } else {
      setExhausted(true);
    }
  };

  if (exhausted) {
    return (
      <div className="flex h-full w-full flex-col items-center justify-center bg-[#11100E] p-4 text-center">
        <YouTubeIcon className="h-8 w-8 text-[#C8B08A]" />
        <span className="mt-2 font-mono text-xs font-semibold text-[#FFFDF9]">
          TARAK YT
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={video.title}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      onError={handleFallback}
      onLoad={(e) => {
        if (
          e.currentTarget.naturalWidth <= 120 &&
          src !== video.fallbackThumb
        ) {
          setSrc(video.fallbackThumb);
        }
      }}
      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-105"
    />
  );
}

export function CreativeChannelsSection() {
  const [videos, setVideos] = useState<YouTubeVideoItem[]>([]);
  const [feedStatus, setFeedStatus] = useState<FeedStatus>('loading');
  const [desktopStartIndex, setDesktopStartIndex] = useState(0);
  const [activeVideo, setActiveVideo] = useState<YouTubeVideoItem | null>(null);

  useEffect(() => {
    let active = true;
    (async () => {
      const liveItems = await fetchLiveYouTubeFeed();
      if (!active) return;
      if (liveItems && liveItems.length > 0) {
        setVideos(liveItems);
        setFeedStatus('live');
      } else {
        setVideos(CURATED_FALLBACK_VIDEOS);
        setFeedStatus('fallback');
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeVideo]);

  const maxDesktopStart = Math.max(0, videos.length - 4);
  const safeDesktopStart = Math.min(desktopStartIndex, maxDesktopStart);
  const desktopVideos = videos.slice(safeDesktopStart, safeDesktopStart + 4);
  const hasDesktopOverflow = videos.length > 4;

  const renderReelCard = (video: YouTubeVideoItem, extraClass = '') => (
    <button
      key={video.id}
      type="button"
      onClick={() => setActiveVideo(video)}
      aria-label={`Play ${video.title}`}
      className={`group porcelain-media-frame relative aspect-[9/16] overflow-hidden text-left transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 active:scale-[0.97] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#161412] ${extraClass}`}
    >
      <div className="porcelain-glare-sweep" aria-hidden="true" />
      <div className="relative h-full w-full overflow-hidden rounded-[18px] bg-[#11100E]">
        <div className="absolute inset-0">
          <VideoPoster video={video} />
        </div>

        {/* Top-Left Floating Date Pill */}
        <span className="pointer-events-none absolute top-3 left-3 inline-flex items-center rounded-full border border-white/25 bg-[#11100E]/78 px-2.5 py-1 font-mono text-[10px] font-medium text-white backdrop-blur-md tabular-nums">
          {formatUploadDate(video.published)}
        </span>

        {/* Deep Bottom Gradient Scrim + Title + Play Pill */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#12100E]/95 via-[#12100E]/45 to-transparent px-3.5 pt-16 pb-3.5 sm:px-4 sm:pb-4">
          <div className="flex items-end justify-between gap-2.5">
            <p className="line-clamp-2 flex-1 text-sm font-semibold leading-snug text-white drop-shadow-sm">
              {video.title}
            </p>
            <span
              aria-hidden="true"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/95 text-[#11100E] shadow-sm transition-transform duration-200 group-hover:scale-105"
            >
              <Play className="ml-0.5 h-3.5 w-3.5 fill-current" />
            </span>
          </div>
        </div>
      </div>
    </button>
  );

  return (
    <section
      id="channels"
      className="relative scroll-mt-24 border-t border-[#E7E1D6] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.08 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Section Header */}
          <div className="mb-8 flex flex-col justify-between gap-4 sm:mb-10 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#E7E1D6] bg-white px-3.5 py-1 font-mono text-xs font-semibold tracking-[0.12em] text-[#8C6A36] uppercase">
                MOTION &amp; BUILD-IN-PUBLIC
              </span>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.02em] leading-[1.1] text-[#11100E] sm:text-4xl lg:text-5xl">
                Creative Studio &amp;{' '}
                <em className="italic text-[#8C6A36]">Live Channels</em>
              </h2>
            </div>
            <p className="max-w-md text-sm font-medium leading-[1.6] text-[#3D3832] sm:text-[15px]">
              Behind-the-scenes full-stack builds, 3D UI experiments, and
              high-energy 4K 60fps motion production.
            </p>
          </div>

          {/* 2-Column Bento Channel Cards */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {/* LEFT CARD — INSTAGRAM (@tarakdevp) */}
            <SpotlightCard
              accent="pink"
              className="flex flex-col p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[#8C6A36] uppercase">
                    Instagram &middot; Dev &amp; 3D Build Lab
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#1F5C46] uppercase whitespace-nowrap">
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>ACTIVE CREATOR</span>
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#11100E]">
                    <InstagramIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#11100E] sm:text-xl">
                      {SOCIAL_LINKS.instagram.handle}
                    </h3>
                    <p className="text-xs font-medium text-[#3D3832]">
                      TARAK.DEV &middot; Engineering &amp; Visual Lab
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
                  3D UI builds, Three.js interactive prototypes, full-stack dev
                  logs &amp; AI systems engineering breakdowns.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {['3D UI Builds', 'Full-Stack Dev Logs', 'Direct DMs Open'].map(
                    (pill) => (
                      <span
                        key={pill}
                        className="rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1 font-mono text-[11px] font-medium text-[#3D3832] whitespace-nowrap"
                      >
                        {pill}
                      </span>
                    ),
                  )}
                </div>

                <div className="mt-auto pt-6">
                  <a
                    href={SOCIAL_LINKS.instagram.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#11100E] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(31,28,24,0.12)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#332E28] active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                  >
                    <InstagramIcon className="h-4 w-4 text-[#C8B08A]" />
                    <span>Follow @tarakdevp</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SpotlightCard>

            {/* RIGHT CARD — YOUTUBE (TARAK YT · @tarakyt-i9z) */}
            <SpotlightCard
              accent="cyan"
              className="flex flex-col p-5 transition-all duration-300 hover:-translate-y-0.5 sm:p-7"
            >
              <div className="flex h-full flex-col">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-semibold tracking-[0.1em] text-[#8C6A36] uppercase">
                    YouTube &middot; Motion &amp; Visual Production
                  </span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-3 py-1 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#1F5C46] uppercase whitespace-nowrap">
                    <BadgeCheck className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>ACTIVE CHANNEL</span>
                  </span>
                </div>

                <div className="mt-4 flex items-center gap-3.5">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-[#E7E1D6] bg-[#FAF8F3] text-[#11100E]">
                    <YouTubeIcon className="h-5 w-5 sm:h-6 sm:w-6" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-lg font-semibold tracking-tight text-[#11100E] sm:text-xl">
                      TARAK YT
                    </h3>
                    <p className="text-xs font-medium text-[#3D3832]">
                      @tarakyt-i9z &middot; 4K 60fps Motion
                    </p>
                  </div>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#3D3832] sm:text-[15px]">
                  High-energy 4K 60fps motion production, beat-sync product
                  showcases &amp; high-contrast visual pacing for launch reels.
                </p>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  {[
                    '4K 60fps Motion',
                    'Product Launch Reels',
                    'Visual Pacing',
                  ].map((pill) => (
                    <span
                      key={pill}
                      className="rounded-full border border-[#E7E1D6] bg-[#FAF8F3] px-3 py-1 font-mono text-[11px] font-medium text-[#3D3832] whitespace-nowrap"
                    >
                      {pill}
                    </span>
                  ))}
                </div>

                <div className="mt-auto pt-6">
                  <a
                    href={YOUTUBE_CHANNEL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-6 py-3 text-sm font-semibold text-[#11100E] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C8B08A] hover:bg-white active:scale-[0.97] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#11100E]"
                  >
                    <YouTubeIcon className="h-4 w-4 text-[#8C6A36]" />
                    <span>Open YouTube Channel</span>
                    <ArrowUpRight className="h-4 w-4 text-[#8C6A36]" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </SpotlightCard>
          </div>

          {/* AUTO-UPDATING YOUTUBE MOTION REELS SHOWCASE */}
          <div className="mt-10 sm:mt-12">
            <div className="mb-5 flex items-center justify-between gap-4">
              <div className="flex min-w-0 items-center gap-2.5">
                <h3 className="truncate font-display text-lg font-semibold tracking-tight text-[#11100E] sm:text-xl">
                  Latest Motion Reels
                </h3>
                <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#1F5C46]/25 bg-[#1F5C46]/[0.08] px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-[#1F5C46]">
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      feedStatus === 'live'
                        ? 'animate-pulse bg-[#1F5C46]'
                        : 'bg-[#9A7D50]'
                    }`}
                  />
                  <span>Live</span>
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-3">
                {feedStatus !== 'loading' && hasDesktopOverflow && (
                  <div className="hidden lg:flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() =>
                        setDesktopStartIndex((prev) => Math.max(0, prev - 1))
                      }
                      disabled={safeDesktopStart === 0}
                      aria-label="Previous reels"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD5C7] bg-white text-[#11100E] transition-colors hover:border-[#C8B08A] disabled:opacity-35 disabled:cursor-default cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setDesktopStartIndex((prev) =>
                          Math.min(maxDesktopStart, prev + 1),
                        )
                      }
                      disabled={safeDesktopStart >= maxDesktopStart}
                      aria-label="Next reels"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD5C7] bg-white text-[#11100E] transition-colors hover:border-[#C8B08A] disabled:opacity-35 disabled:cursor-default cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                )}

                <a
                  href={YOUTUBE_CHANNEL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#3D3832] transition-colors hover:text-[#11100E] whitespace-nowrap sm:text-sm"
                >
                  <span>View all</span>
                  <span aria-hidden="true">{'\u2197'}</span>
                </a>
              </div>
            </div>

            {feedStatus === 'loading' ? (
              <>
                <div
                  aria-label="Loading latest motion reels"
                  className="no-scrollbar flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 lg:hidden"
                >
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      className="aspect-[9/16] w-[62vw] max-w-[230px] shrink-0 snap-start overflow-hidden rounded-3xl border border-[#E7E1D6] bg-[#EFECE4]"
                    >
                      <div className="h-full w-full animate-pulse bg-gradient-to-b from-white/50 via-transparent to-white/40" />
                    </div>
                  ))}
                </div>

                <div
                  aria-hidden="true"
                  className="hidden lg:grid lg:grid-cols-4 lg:gap-5"
                >
                  {[0, 1, 2, 3].map((idx) => (
                    <div
                      key={idx}
                      className="aspect-[9/16] w-full overflow-hidden rounded-3xl border border-[#E7E1D6] bg-[#EFECE4]"
                    >
                      <div className="h-full w-full animate-pulse bg-gradient-to-b from-white/50 via-transparent to-white/40" />
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <>
                <div className="no-scrollbar flex gap-3.5 overflow-x-auto snap-x snap-mandatory pb-2 lg:hidden">
                  {videos.slice(0, MAX_FEED_ITEMS).map((video) =>
                    renderReelCard(
                      video,
                      'w-[62vw] max-w-[230px] shrink-0 snap-start',
                    ),
                  )}
                </div>

                <div className="hidden lg:grid lg:grid-cols-4 lg:gap-5">
                  {desktopVideos.map((video) =>
                    renderReelCard(video, 'w-full'),
                  )}
                </div>
              </>
            )}
          </div>
        </motion.div>
      </div>

      {/* 9:16 Theater Modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Playing ${activeVideo.title}`}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-[#11100E]/60 p-4 backdrop-blur-md"
          onClick={() => setActiveVideo(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-[min(90vw,360px,calc((90vh-52px)*9/16))] flex-col overflow-hidden rounded-3xl border border-[#E7E1D6] bg-[#FFFDF9] shadow-[0_24px_80px_rgba(31,28,24,0.35)]"
          >
            <div className="flex items-center justify-between gap-2.5 border-b border-[#E7E1D6] bg-white px-3.5 py-2.5">
              <h4 className="min-w-0 flex-1 truncate text-xs font-semibold text-[#11100E] sm:text-[13px]">
                {activeVideo.title}
              </h4>

              <div className="flex shrink-0 items-center gap-1.5">
                <a
                  href={activeVideo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open on YouTube"
                  className="inline-flex h-8 items-center gap-1 rounded-full border border-[#DDD5C7] bg-[#F7F4EE] px-2.5 font-mono text-[11px] font-medium text-[#11100E] transition-colors hover:border-[#C8B08A] hover:bg-white whitespace-nowrap"
                >
                  <span>YouTube</span>
                  <span aria-hidden="true">{'\u2197'}</span>
                </a>
                <button
                  type="button"
                  onClick={() => setActiveVideo(null)}
                  aria-label="Close video player"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-[#DDD5C7] bg-[#F7F4EE] text-[#11100E] transition-colors hover:border-[#C8B08A] hover:bg-white cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="relative aspect-[9/16] w-full bg-black">
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${activeVideo.id}?autoplay=1&rel=0&playsinline=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
