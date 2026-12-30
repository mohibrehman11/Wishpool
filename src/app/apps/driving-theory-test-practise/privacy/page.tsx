import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, Info } from "lucide-react";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Driving Theory Test Practise",
  description:
    "Privacy Policy for Driving Theory Test Practise (uk.dvla.driving.theorytest) by Wishpool.",
};

const LAST_UPDATED = "December 30, 2026";
const APP_NAME = "Driving Theory Test Practise";
const PACKAGE_ID = "uk.dvla.driving.theorytest";
const APP_WEBSITE = "https://driving-theory-test.pages.dev/";

export default function DrivingTheoryPrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
      <Link
        href="/apps/driving-theory-test-practise"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 transition hover:text-slate-900"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to {APP_NAME}
      </Link>

      <p className="mt-8 text-xs font-semibold uppercase tracking-widest text-slate-400">
        App Privacy Policy
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        {APP_NAME}
      </h1>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
        <span>
          Developer: <strong className="text-slate-700">{siteConfig.developerName}</strong>
        </span>
        <span>
          Package: <code className="text-xs font-mono text-slate-700">{PACKAGE_ID}</code>
        </span>
        <span>
          Effective Date: <strong className="text-slate-700">{LAST_UPDATED}</strong>
        </span>
      </div>

      {/* Independent Government Non-Affiliation Disclaimer */}
      <div className="mt-7 flex gap-3 rounded-2xl border border-amber-200/80 bg-amber-50/70 p-4 text-sm text-amber-950">
        <Info className="h-5 w-5 shrink-0 text-amber-600 mt-0.5" />
        <div>
          <p className="font-semibold">Independent Study Tool — Not Affiliated with DVSA</p>
          <p className="mt-1 leading-relaxed">
            {APP_NAME} is an independent preparation app for the UK Driving Theory
            Test. It is <strong>not</strong> affiliated with, endorsed by, or connected
            to the Driver and Vehicle Standards Agency (DVSA) or any UK government
            agency. Practice materials are created by our team and inspired by publicly
            available DVSA information (
            <a
              href="https://www.gov.uk/theory-test"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 font-medium"
            >
              gov.uk/theory-test
            </a>{" "}
            and{" "}
            <a
              href="https://www.gov.uk/government/organisations/driver-and-vehicle-standards-agency"
              target="_blank"
              rel="noopener noreferrer"
              className="underline underline-offset-2 font-medium"
            >
              gov.uk/dvsa
            </a>
            ).
          </p>
        </div>
      </div>

      <div className="mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-slate-600">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">1. Overview</h2>
          <p className="mt-2">
            This Privacy Policy explains how {siteConfig.developerName} (&ldquo;we,&rdquo;
            &ldquo;us,&rdquo; or &ldquo;our&rdquo;) handles information when you use the{" "}
            <strong className="text-slate-900">{APP_NAME}</strong> mobile application (
            <code>{PACKAGE_ID}</code>) and its companion web pages (
            <a
              href={APP_WEBSITE}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
            >
              {APP_WEBSITE}
            </a>
            ).
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            2. Information We Collect &amp; Local Study Data
          </h2>
          <p className="mt-2">
            {APP_NAME} does <strong className="text-slate-900">not</strong> require
            account registration, login, or submission of personal identity details
            (such as your name, home address, or driving licence number).
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-slate-900">Local Study Progress:</strong> Practice
              answers, mock test scores, bookmarked questions, hazard perception scores,
              and app preferences are stored locally on your device. We do not upload
              your study history to Wishpool servers.
            </li>
            <li>
              <strong className="text-slate-900">Voluntary Support &amp; Feedback:</strong>{" "}
              If you email us with questions, bug reports, or question suggestions, we
              use your email address and message solely to respond and improve the app.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            3. Advertising, Consent &amp; Third-Party Services
          </h2>
          <p className="mt-2">
            To keep {APP_NAME} accessible and free to study, the app may display
            advertisements through <strong className="text-slate-900">Google AdMob</strong>{" "}
            and use standard platform diagnostics.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-slate-900">Google AdMob &amp; Advertising ID:</strong>{" "}
              Google AdMob may automatically collect device information (device model,
              OS version, language), the Android Advertising ID (<code>AD_ID</code>),
              IP-derived approximate location, and ad interaction diagnostics to serve
              and measure ads. See how Google uses data at{" "}
              <a
                href="https://policies.google.com/technologies/ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                policies.google.com/technologies/ads
              </a>
              .
            </li>
            <li>
              <strong className="text-slate-900">UK / EEA &amp; Regional Consent:</strong>{" "}
              Where required (including the UK and EEA), users are presented with a
              consent prompt via Google&apos;s User Messaging Platform (UMP) to choose
              personalized or non-personalized ads. You can also reset or limit
              personalized ads anytime in Android{" "}
              <em>Settings → Google → Ads</em> (or iOS{" "}
              <em>Settings → Privacy &amp; Security → Tracking</em>).
            </li>
            <li>
              <strong className="text-slate-900">Crash &amp; Stability Diagnostics:</strong>{" "}
              Anonymous crash reports and aggregate performance data may be collected
              via Google Play / Firebase diagnostics strictly to fix bugs and improve
              app reliability.
            </li>
          </ul>
          <p className="mt-3">
            We do not sell your personal information to third parties.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            4. Permissions Used
          </h2>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              <strong className="text-slate-900">Internet &amp; Network State:</strong>{" "}
              Used to load ads, fetch optional content updates, and open external links
              (such as official DVSA links or store rating pages).
            </li>
            <li>
              <strong className="text-slate-900">No Sensitive Device Permissions:</strong>{" "}
              {APP_NAME} does not request access to your Camera, Microphone, Contacts,
              SMS, Call Logs, or Precise GPS Location.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            5. In-App Purchases &amp; Subscriptions
          </h2>
          <p className="mt-2">
            If optional in-app purchases or auto-renewable subscriptions (such as
            ad-free access) are offered, payments are processed exclusively through
            Google Play or the Apple App Store. We never see or store your payment card
            details. Subscriptions renew automatically unless canceled at least 24 hours
            before the end of the current period in your store account settings.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            6. Data Security, Retention &amp; Deletion
          </h2>
          <p className="mt-2">
            All network traffic uses encrypted HTTPS. Because {APP_NAME} does not create
            user accounts or store your study progress on remote servers:
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>
              You can clear all locally stored quiz progress and preferences anytime via
              your device&apos;s App Settings (<em>Clear Storage</em>) or by uninstalling
              the app.
            </li>
            <li>
              If you previously contacted us by email and want your correspondence
              deleted, email{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                {siteConfig.email}
              </a>{" "}
              and we will remove it promptly.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            7. Children&apos;s Privacy
          </h2>
          <p className="mt-2">
            {APP_NAME} is designed for learner drivers preparing for the UK driving
            theory test and is not directed to children under 13 (or under 16 without
            parental consent in the UK/EEA). We do not knowingly collect personal
            information from children.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            8. Your Privacy Rights (UK GDPR, GDPR &amp; CCPA)
          </h2>
          <p className="mt-2">
            You have the right to request access to, correction of, or deletion of any
            personal data you have provided to us, and to opt out of personalized
            advertising through your device settings or consent preferences.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            9. Changes &amp; Contact Us
          </h2>
          <p className="mt-2">
            We may update this Privacy Policy as {APP_NAME} evolves. Updates will be
            posted on this page with a revised Effective Date.
          </p>
          <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4 text-sm space-y-1">
            <div>
              <strong className="text-slate-900">App:</strong> {APP_NAME} (
              <code>{PACKAGE_ID}</code>)
            </div>
            <div>
              <strong className="text-slate-900">Developer:</strong>{" "}
              {siteConfig.developerName}
            </div>
            <div>
              <strong className="text-slate-900">Email:</strong>{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                {siteConfig.email}
              </a>
            </div>
            <div>
              <strong className="text-slate-900">All Wishpool Apps Policy:</strong>{" "}
              <Link
                href="/privacy"
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                {siteConfig.url}/privacy
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
