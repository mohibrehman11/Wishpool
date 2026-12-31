import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, Globe, Info, Mail, ShieldCheck } from "lucide-react";
import { apps, getAppBySlug } from "@/data/apps";
import { siteConfig } from "@/data/site";
import { AppIcon } from "@/components/AppIcon";
import { StoreBadges } from "@/components/StoreBadges";

export function generateStaticParams() {
  return apps.map((app) => ({
    slug: app.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    return { title: "App Not Found" };
  }

  const ogImage = app.iconImage
    ? `${siteConfig.url}${app.iconImage}`
    : undefined;

  return {
    title: app.name,
    description: app.shortDescription,
    openGraph: {
      title: `${app.name} — ${siteConfig.name}`,
      description: app.shortDescription,
      type: "website",
      ...(ogImage ? { images: [{ url: ogImage, alt: app.name }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${app.name} — ${siteConfig.name}`,
      description: app.shortDescription,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export default async function AppDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const app = getAppBySlug(slug);

  if (!app) {
    notFound();
  }

  const otherApps = apps.filter((item) => item.slug !== app.slug);

  return (
    <div className="pb-20">
      {/* Top Breadcrumb + App Header */}
      <section className="border-b border-slate-200/80 bg-gradient-to-b from-slate-50/90 to-white">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <Link
            href="/#apps"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-900"
          >
            <ArrowLeft className="h-4 w-4" />
            All Apps
          </Link>

          <div className="mt-8 flex flex-col gap-6 sm:flex-row sm:items-start">
            <AppIcon app={app} size="lg" />

            <div className="flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: app.accentSoft,
                    color: app.accentText,
                  }}
                >
                  {app.category}
                </span>
                <span className="text-xs font-medium text-slate-400">
                  Version {app.version}
                </span>
              </div>

              <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
                {app.name}
              </h1>
              <p className="mt-2 max-w-2xl text-base sm:text-lg text-slate-600">
                {app.tagline}
              </p>

              <div className="mt-6">
                <StoreBadges
                  android={app.platforms.android}
                  ios={app.platforms.ios}
                  websiteUrl={app.websiteUrl}
                  facebookUrl={app.facebookUrl}
                />
              </div>
            </div>
          </div>

          {/* Highlights Strip */}
          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4 max-w-xl">
            {app.highlights.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3 text-center sm:text-left"
              >
                <div className="text-base sm:text-lg font-semibold text-slate-900">
                  {stat.value}
                </div>
                <div className="text-xs text-slate-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Visual Preview Cards */}
        <section className="py-14 border-b border-slate-200/80">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Screenshots
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {app.previews.map((preview, idx) => (
              <div
                key={preview.title}
                className="overflow-hidden rounded-3xl border border-slate-200/90 bg-slate-50 p-3 flex flex-col justify-between"
              >
                {preview.image ? (
                  <div className="flex flex-col h-full">
                    <div className="overflow-hidden rounded-2xl bg-slate-900/5 border border-slate-200/70">
                      <img
                        src={preview.image}
                        alt={`${app.name} — ${preview.title}`}
                        loading="lazy"
                        className="w-full h-auto object-cover"
                      />
                    </div>
                    <div className="px-1.5 pt-3 pb-1">
                      <div className="text-sm font-semibold text-slate-900">
                        {preview.title}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {preview.subtitle}
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between p-2">
                      <span
                        className="rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                        style={{
                          backgroundColor: app.accentSoft,
                          color: app.accentText,
                        }}
                      >
                        {preview.badge}
                      </span>
                      <span className="text-xs font-medium text-slate-400">
                        0{idx + 1}
                      </span>
                    </div>

                    <div
                      className="my-4 rounded-2xl p-4 text-white shadow-sm"
                      style={{
                        background: `linear-gradient(135deg, ${app.accentFrom}, ${app.accentTo})`,
                      }}
                    >
                      <div className="h-2 w-12 rounded-full bg-white/40" />
                      <div className="mt-3 text-base font-semibold">
                        {preview.title}
                      </div>
                      <div className="mt-1 text-xs text-white/85 leading-relaxed">
                        {preview.subtitle}
                      </div>
                    </div>

                    <p className="px-2 pb-2 text-xs text-slate-500">
                      Designed for smooth mobile use on Android &amp; iOS.
                    </p>
                  </>
                )}
              </div>
            ))}
          </div>
        </section>

        {/* Overview + App Info */}
        <section className="py-14 border-b border-slate-200/80 grid gap-10 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              About {app.name}
            </h2>
            {app.description.map((paragraph, i) => (
              <p key={i} className="text-base leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}

            {app.disclaimer && (
              <div className="mt-6 flex gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-sm text-amber-900">
                <Info className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
                <p className="leading-relaxed">{app.disclaimer}</p>
              </div>
            )}
          </div>

          <aside className="rounded-3xl border border-slate-200/90 bg-slate-50/70 p-6 h-fit">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-500">
              App Information
            </h3>
            <dl className="mt-4 space-y-3 text-sm">
              <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                <dt className="text-slate-500">Developer</dt>
                <dd className="font-medium text-slate-900">{siteConfig.developerName}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                <dt className="text-slate-500">Category</dt>
                <dd className="font-medium text-slate-900">{app.category}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                <dt className="text-slate-500">Version</dt>
                <dd className="font-medium text-slate-900">{app.version}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                <dt className="text-slate-500">Downloads</dt>
                <dd className="font-medium text-slate-900">{app.downloads}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                <dt className="text-slate-500">Download Size</dt>
                <dd className="font-medium text-slate-900">{app.size}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                <dt className="text-slate-500">Last Updated</dt>
                <dd className="font-medium text-slate-900">{app.updatedDate}</dd>
              </div>
              <div className="flex justify-between gap-4 border-b border-slate-200/70 pb-2.5">
                <dt className="text-slate-500">Android</dt>
                <dd className="font-medium text-slate-900">
                  {app.platforms.android.minOs ?? "Available"}
                </dd>
              </div>
              <div className="flex justify-between gap-4 pb-1">
                <dt className="text-slate-500">iOS</dt>
                <dd className="font-medium text-slate-900">
                  {app.platforms.ios.status === "live"
                    ? app.platforms.ios.minOs ?? "Available"
                    : "Coming Soon"}
                </dd>
              </div>
            </dl>

            <div className="mt-6 flex flex-col gap-2.5 pt-4 border-t border-slate-200/70">
              {app.websiteUrl && (
                <a
                  href={app.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  <Globe className="h-4 w-4 text-blue-500" />
                  Official App Website
                </a>
              )}
              {app.facebookUrl && (
                <a
                  href={app.facebookUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-blue-600 hover:text-blue-700"
                >
                  <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-4 w-4 text-[#1877F2]"
                    aria-hidden="true"
                  >
                    <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.78l-.44 2.91h-2.34V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
                  </svg>
                  Facebook Page
                </a>
              )}
              <Link
                href={app.privacyPolicyUrl ?? "/privacy"}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                <ShieldCheck className="h-4 w-4 text-slate-400" />
                Privacy Policy
              </Link>
              <a
                href={`mailto:${siteConfig.email}?subject=${encodeURIComponent(
                  `${app.name} Support`
                )}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-700 hover:text-slate-900"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                Contact Support
              </a>
            </div>
          </aside>
        </section>

        {/* Key Features */}
        <section className="py-14 border-b border-slate-200/80">
          <h2 className="text-xl font-semibold tracking-tight text-slate-900">
            Key Features
          </h2>
          <div className="mt-6 grid gap-5 sm:grid-cols-2">
            {app.features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-2xl border border-slate-200/80 bg-white p-5"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 mt-0.5"
                    style={{ color: app.accentFrom }}
                  />
                  <div>
                    <h3 className="text-base font-semibold text-slate-900">
                      {feature.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ */}
        {app.faq.length > 0 && (
          <section className="py-14 border-b border-slate-200/80">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              Frequently Asked Questions
            </h2>
            <div className="mt-6 space-y-4">
              {app.faq.map((item) => (
                <div
                  key={item.question}
                  className="rounded-2xl border border-slate-200/80 bg-slate-50/50 p-5"
                >
                  <h3 className="text-base font-semibold text-slate-900">
                    {item.question}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* More Apps from Wishpool */}
        {otherApps.length > 0 && (
          <section className="pt-14">
            <h2 className="text-xl font-semibold tracking-tight text-slate-900">
              More from {siteConfig.name}
            </h2>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {otherApps.map((other) => (
                <Link
                  key={other.slug}
                  href={`/apps/${other.slug}`}
                  className="flex items-center gap-4 rounded-2xl border border-slate-200/90 bg-white p-4 transition hover:border-slate-300 hover:shadow-sm"
                >
                  <AppIcon app={other} size="sm" />
                  <div className="min-w-0">
                    <div className="font-semibold text-slate-900 truncate">
                      {other.name}
                    </div>
                    <div className="text-xs text-slate-500 truncate">
                      {other.tagline}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
