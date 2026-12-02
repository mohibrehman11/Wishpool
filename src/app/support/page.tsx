import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MessageSquare, ShieldCheck, Smartphone } from "lucide-react";
import { apps } from "@/data/apps";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Support",
  description: `Get help and support for ${siteConfig.name} Android and iOS apps.`,
};

export default function SupportPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Support
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        How can we help?
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600">
        Need help with one of our Android or iOS apps, want to report a bug, or have
        a feature suggestion? Reach out directly and we will get back to you as soon
        as possible.
      </p>

      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        <div className="rounded-3xl border border-slate-200 bg-white p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-100 text-slate-900">
            <Mail className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">Email Support</h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Send us the app name, your device model, and a quick description of your
            question or issue.
          </p>
          <a
            href={`mailto:${siteConfig.email}?subject=Wishpool%20App%20Support`}
            className="mt-5 inline-flex items-center rounded-full bg-slate-900 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            {siteConfig.email}
          </a>
        </div>

        <div className="rounded-3xl border border-slate-200 bg-slate-50/70 p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white border border-slate-200 text-slate-900">
            <ShieldCheck className="h-5 w-5" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900">
            Subscriptions &amp; Billing
          </h2>
          <p className="mt-2 text-sm text-slate-600 leading-relaxed">
            Subscriptions and in-app purchases are managed directly through your
            Google Play or Apple App Store account settings.
          </p>
          <Link
            href="/privacy"
            className="mt-5 inline-flex items-center text-sm font-medium text-slate-900 underline underline-offset-4 hover:text-slate-700"
          >
            Read Subscription &amp; Privacy Terms
          </Link>
        </div>
      </div>

      <section className="mt-14">
        <h2 className="text-lg font-semibold text-slate-900 flex items-center gap-2">
          <Smartphone className="h-5 w-5 text-slate-400" />
          Select an App
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-3">
          {apps.map((app) => (
            <Link
              key={app.slug}
              href={`/apps/${app.slug}`}
              className="rounded-2xl border border-slate-200 bg-white p-4 transition hover:border-slate-300 hover:shadow-xs"
            >
              <div className="font-semibold text-slate-900">{app.name}</div>
              <div className="mt-1 text-xs text-slate-500">{app.category}</div>
            </Link>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-3xl border border-slate-200 bg-slate-50/60 p-6">
        <div className="flex items-start gap-3">
          <MessageSquare className="h-5 w-5 text-slate-500 mt-0.5 shrink-0" />
          <div>
            <h2 className="text-base font-semibold text-slate-900">
              Helpful details to include when emailing us
            </h2>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-slate-600">
              <li>App name and version number</li>
              <li>Device type (Android or iPhone/iPad) and OS version</li>
              <li>Steps to reproduce the issue (or a screenshot if helpful)</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
