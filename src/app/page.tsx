import Link from "next/link";
import { ArrowRight, Layers, ShieldCheck, Smartphone } from "lucide-react";
import { apps } from "@/data/apps";
import { siteConfig } from "@/data/site";
import { AppCatalog } from "@/components/AppCatalog";

const values = [
  {
    icon: Smartphone,
    title: "Built for Android & iOS",
    description:
      "Fast, responsive mobile apps engineered to feel right at home on Google Play and the Apple App Store.",
  },
  {
    icon: Layers,
    title: "Focused & Clutter-Free",
    description:
      "Every screen is designed around clarity—helping you learn, focus, or unwind without unnecessary noise.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent & Privacy-First",
    description:
      "Clear privacy policies, honest subscription terms, and responsive direct support whenever you need help.",
  },
];

export default function HomePage() {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-gradient-to-b from-slate-50/90 to-white">
        <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1 text-xs font-medium text-slate-600 shadow-2xs">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Independent Mobile App Studio
            </div>

            <h1 className="mt-6 text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl leading-[1.08]">
              Simple, thoughtful apps for everyday life.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-slate-600">
              {siteConfig.name} creates focused mobile experiences for learning,
              productivity, and casual play—available on Android and expanding to iOS.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <a
                href="#apps"
                className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-medium text-white shadow-sm transition hover:bg-slate-800"
              >
                Explore Apps
                <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href={siteConfig.stores.googlePlayDeveloperUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-6 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                Google Play Store
              </a>
            </div>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 max-w-xl">
            <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5">
              <div className="text-2xl font-semibold tracking-tight text-slate-900">
                100K+
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Google Play Downloads</div>
            </div>
            <div className="rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5">
              <div className="text-2xl font-semibold tracking-tight text-slate-900">
                {apps.length} Apps
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Live on Android</div>
            </div>
            <div className="col-span-2 sm:col-span-1 rounded-2xl border border-slate-200/80 bg-white px-4 py-3.5">
              <div className="text-2xl font-semibold tracking-tight text-slate-900">
                iOS Next
              </div>
              <div className="text-xs text-slate-500 mt-0.5">Coming to App Store</div>
            </div>
          </div>
        </div>
      </section>

      {/* Apps Showcase */}
      <section id="apps" className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              Products
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Our Mobile Apps
            </h2>
          </div>
          <p className="max-w-md text-sm text-slate-600">
            Select any app to view features, platform availability, FAQs, and store links.
          </p>
        </div>

        <AppCatalog />
      </section>

      {/* About / Studio Values */}
      <section
        id="about"
        className="border-y border-slate-200/80 bg-slate-50/60 py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
              About {siteConfig.name}
            </p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900">
              Crafted with care, designed to stay useful.
            </h2>
            <p className="mt-3 text-base text-slate-600">
              We focus on clean interfaces, snappy performance, and practical utility so
              every app earns its spot on your home screen.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {values.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-3xl border border-slate-200/80 bg-white p-6"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Contact / Support CTA */}
      <section className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-slate-200 bg-slate-900 px-6 py-12 text-white sm:px-12 sm:py-14 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
              Have feedback, a question, or need support?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              We read every message. Reach out directly for app help, bug reports, or
              partnership inquiries.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={`mailto:${siteConfig.email}`}
              className="inline-flex items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:bg-slate-100"
            >
              Email Us
            </a>
            <a
              href={siteConfig.social.facebook}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Follow on Facebook
            </a>
            <Link
              href="/privacy"
              className="inline-flex items-center justify-center rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-slate-500 hover:text-white"
            >
              Privacy Policy
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
