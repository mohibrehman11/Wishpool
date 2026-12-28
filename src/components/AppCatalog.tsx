"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { apps, appCategories, type AppCategory, type AppProduct } from "@/data/apps";
import { AppIcon } from "@/components/AppIcon";
import { StoreBadges } from "@/components/StoreBadges";

function shuffleApps(items: AppProduct[]): AppProduct[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function AppCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | AppCategory>("All");
  const [orderedApps, setOrderedApps] = useState<AppProduct[]>(apps);

  useEffect(() => {
    setOrderedApps(shuffleApps(apps));
  }, []);

  const filteredApps =
    selectedCategory === "All"
      ? orderedApps
      : orderedApps.filter((app) => app.category === selectedCategory);

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 mb-8">
        {appCategories.map((category) => {
          const active = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active
                  ? "bg-slate-900 text-white shadow-xs"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-900"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredApps.map((app) => (
          <Link
            key={app.slug}
            href={`/apps/${app.slug}`}
            className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 transition hover:-translate-y-0.5 hover:border-slate-300 hover:shadow-lg hover:shadow-slate-900/5"
          >
            <div>
              <div className="flex items-start justify-between gap-4">
                <AppIcon app={app} size="md" />
                <span
                  className="inline-flex items-center rounded-full px-3 py-1 text-xs font-medium"
                  style={{
                    backgroundColor: app.accentSoft,
                    color: app.accentText,
                  }}
                >
                  {app.category}
                </span>
              </div>

              <h3 className="mt-5 text-xl font-semibold tracking-tight text-slate-900 group-hover:text-slate-700 transition">
                {app.name}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {app.shortDescription}
              </p>
            </div>

            <div className="mt-6 pt-5 border-t border-slate-100 flex items-center justify-between gap-3">
              <StoreBadges
                android={app.platforms.android}
                ios={app.platforms.ios}
                websiteUrl={app.websiteUrl}
                compact
              />
              <span className="inline-flex items-center gap-1 text-sm font-medium text-slate-900 shrink-0">
                Details
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
