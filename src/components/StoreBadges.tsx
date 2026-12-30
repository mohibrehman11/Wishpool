import { ExternalLink, Globe } from "lucide-react";
import type { AppPlatformLink } from "@/data/apps";

interface StoreBadgesProps {
  android: AppPlatformLink;
  ios: AppPlatformLink;
  websiteUrl?: string;
  facebookUrl?: string;
  compact?: boolean;
}

function FacebookIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
    </svg>
  );
}

function PlayIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M3.609 1.814 13.792 12 3.61 22.186a1.75 1.75 0 0 1-.61-1.334V3.148c0-.517.224-.993.609-1.334Zm11.24 11.24 2.77 2.77-11.28 6.425 8.51-9.195Zm3.747-2.133 2.553 1.454c.795.453.795 1.597 0 2.05l-2.553 1.454-3.035-3.035 3.035-1.923ZM6.339 1.751l11.28 6.425-2.77 2.77-8.51-9.195Z" />
    </svg>
  );
}

function AppleIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43Zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45Z" />
    </svg>
  );
}

export function StoreBadges({
  android,
  ios,
  websiteUrl,
  facebookUrl,
  compact = false,
}: StoreBadgesProps) {
  if (compact) {
    return (
      <div className="flex flex-wrap items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
          <PlayIcon className="w-3.5 h-3.5 text-slate-700" />
          {android.status === "live" ? "Android" : "Android Soon"}
        </span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-500">
          <AppleIcon className="w-3.5 h-3.5 text-slate-500" />
          {ios.status === "live" ? "iOS" : "iOS Soon"}
        </span>
        {websiteUrl && (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700">
            <Globe className="w-3.5 h-3.5" />
            Web
          </span>
        )}
      </div>
    );
  }

  return (
    <div className="flex flex-wrap items-center gap-3">
      {android.status === "live" && android.url ? (
        <a
          href={android.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-800 shadow-sm"
        >
          <PlayIcon className="w-5 h-5" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-slate-300">
              Get it on
            </div>
            <div className="text-sm font-semibold">Google Play</div>
          </div>
        </a>
      ) : (
        <div className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-slate-500">
          <PlayIcon className="w-5 h-5" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">
              Coming Soon
            </div>
            <div className="text-sm font-semibold text-slate-600">Google Play</div>
          </div>
        </div>
      )}

      {ios.status === "live" && ios.url ? (
        <a
          href={ios.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-xl bg-slate-900 px-5 py-3 text-white transition hover:bg-slate-800 shadow-sm"
        >
          <AppleIcon className="w-5 h-5" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-slate-300">
              Download on the
            </div>
            <div className="text-sm font-semibold">App Store</div>
          </div>
        </a>
      ) : (
        <div className="inline-flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 px-5 py-3 text-slate-500">
          <AppleIcon className="w-5 h-5" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">
              Coming Soon
            </div>
            <div className="text-sm font-semibold text-slate-600">App Store</div>
          </div>
        </div>
      )}
      {websiteUrl && (
        <a
          href={websiteUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-5 py-3 text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 shadow-2xs"
        >
          <Globe className="w-5 h-5 text-blue-600" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">
              Official Site
            </div>
            <div className="text-sm font-semibold inline-flex items-center gap-1">
              Visit Website
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>
        </a>
      )}

      {facebookUrl && (
        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-3 rounded-xl border border-slate-300 bg-white px-5 py-3 text-slate-900 transition hover:border-slate-400 hover:bg-slate-50 shadow-2xs"
        >
          <FacebookIcon className="w-5 h-5 text-[#1877F2]" />
          <div className="text-left leading-tight">
            <div className="text-[10px] uppercase tracking-wider text-slate-400">
              Follow on
            </div>
            <div className="text-sm font-semibold inline-flex items-center gap-1">
              Facebook
              <ExternalLink className="w-3.5 h-3.5 text-slate-400" />
            </div>
          </div>
        </a>
      )}
    </div>
  );
}
