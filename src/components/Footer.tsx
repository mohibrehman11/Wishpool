import Link from "next/link";
import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50/70">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <Link href="/" className="flex items-center gap-2.5 text-slate-900 font-semibold">
              <span
                className="flex h-7 w-7 items-center justify-center rounded-lg bg-slate-900 text-xs font-bold text-white"
                aria-hidden="true"
              >
                W
              </span>
              <span className="text-base">{siteConfig.name}</span>
            </Link>
            <p className="mt-2 max-w-sm text-sm text-slate-500">
              {siteConfig.tagline}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
            <Link href="/#apps" className="hover:text-slate-900 transition">
              Apps
            </Link>
            <Link href="/support" className="hover:text-slate-900 transition">
              Support
            </Link>
            <Link href="/privacy" className="hover:text-slate-900 transition">
              Privacy Policy
            </Link>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-slate-900 transition"
            >
              Facebook
            </a>
            <a href="/app-ads.txt" className="hover:text-slate-900 transition">
              app-ads.txt
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              className="hover:text-slate-900 transition"
            >
              {siteConfig.email}
            </a>
          </div>
        </div>

        <div className="mt-8 border-t border-slate-200/80 pt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-400">
          <p>
            © {year} {siteConfig.developerName}. All rights reserved.
          </p>
          <p>Built for Android &amp; iOS.</p>
        </div>
      </div>
    </footer>
  );
}
