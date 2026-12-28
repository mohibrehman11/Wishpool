import type { Metadata } from "next";
import Link from "next/link";
import { apps } from "@/data/apps";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} Android and iOS mobile applications.`,
};

const LAST_UPDATED = "December 28, 2026";

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Legal &amp; Compliance
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        Effective / Last Updated: <strong className="text-slate-700">{LAST_UPDATED}</strong>
      </p>
      <p className="mt-5 text-base leading-relaxed text-slate-600">
        {siteConfig.name} (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;) builds
        offline-first, privacy-respecting mobile applications for Android and iOS.
        This Privacy Policy explains how information is handled across our website (
        <a
          href={siteConfig.url}
          className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
        >
          {siteConfig.url}
        </a>
        ) and our suite of mobile applications (the &ldquo;Apps&rdquo;).
      </p>

      <div className="mt-10 space-y-9 text-sm sm:text-base leading-relaxed text-slate-600">
        {/* 1. Scope & Apps Covered */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            1. Scope &amp; Apps Covered
          </h2>
          <p className="mt-2">
            This Privacy Policy applies to all mobile applications published by{" "}
            <strong className="text-slate-900">{siteConfig.developerName}</strong> on
            Google Play and the Apple App Store, including:
          </p>
          <ul className="mt-3 grid gap-1.5 sm:grid-cols-2 list-disc pl-5 text-sm">
            {apps.map((app) => (
              <li key={app.slug}>
                <Link
                  href={`/apps/${app.slug}`}
                  className="font-medium text-slate-800 hover:text-blue-600 transition"
                >
                  {app.name}
                </Link>{" "}
                <span className="text-xs text-slate-400">({app.packageId})</span>
              </li>
            ))}
          </ul>
          <p className="mt-3">
            We do not collect data on behalf of third-party app stores such as Google
            Play or Apple Inc.
          </p>
        </section>

        {/* 2. Privacy-First, Offline-First Design */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            2. Offline-First &amp; Account-Free Design
          </h2>
          <p className="mt-2">
            Our Apps are designed to work without user registration or accounts. We do
            not require your name, phone number, or account login to use core features.
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-slate-900">Your Files Stay on Your Device:</strong>{" "}
              Photos, videos, sketches, cutouts, compressed images, scanned documents,
              ID cards, OCR text, BMI entries, calculation history, and prayer tracker
              logs are processed and stored locally on your device. We do not upload or
              store your personal files on Wishpool servers.
            </li>
            <li>
              <strong className="text-slate-900">Support Communications:</strong> If you
              voluntarily email us for support, we use your email address and message
              solely to respond to your inquiry.
            </li>
          </ul>
        </section>

        {/* 3. Permissions & On-Device Processing */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            3. Device Permissions &amp; Feature-Specific Disclosures
          </h2>
          <p className="mt-2">
            Each App requests only the minimum permissions needed for its user-facing
            features:
          </p>
          <ul className="mt-3 list-disc space-y-2.5 pl-5">
            <li>
              <strong className="text-slate-900">
                Documents, ID Cards &amp; Offline OCR (DocID Scanner):
              </strong>{" "}
              Document scanning, ID card stitching, e-signatures, OCR text extraction
              (via on-device Google ML Kit), and PDF exports run 100% locally on your
              device. Sensitive local scan folders and databases are excluded from
              unencrypted cloud backups.
            </li>
            <li>
              <strong className="text-slate-900">
                Photos &amp; Image Editing (BG Eraser &amp; Cutout, TinyScale, Pencil
                Sketch):
              </strong>{" "}
              Photo selection uses Android&apos;s privacy-preserving System Photo Picker
              and Storage Access Framework (SAF) / Scoped Storage so broad gallery read
              access is not required. All AI cutout segmentation, compression, resizing,
              and sketching run locally on-device.
            </li>
            <li>
              <strong className="text-slate-900">
                Camera &amp; Microphone (OneTake Cam):
              </strong>{" "}
              Camera and microphone access are used strictly to record your video clips
              and stitch them locally on your device using native hardware acceleration
              (Android Media3 / iOS AVFoundation). Recordings never leave your device
              unless you explicitly share them.
            </li>
            <li>
              <strong className="text-slate-900">
                Optional Location, Maps &amp; Audio Streaming (SalahWay):
              </strong>{" "}
              GPS location is strictly optional and used on-device to calculate prayer
              times and Qibla direction; you may decline GPS and choose any city
              manually offline. When you actively use the optional{" "}
              <em>Nearby Mosque Finder</em> or map view, queried coordinates are sent
              transiently over HTTPS to OpenStreetMap&apos;s Overpass API and tile
              servers to display public mosque locations. When you press Play on Quran
              audio recitations, audio streams are requested from Islamic Network CDN.
            </li>
            <li>
              <strong className="text-slate-900">
                Device Sensors (Bubble Level 3D, SalahWay):
              </strong>{" "}
              Accelerometer, gyroscope, and magnetometer/compass sensors are read
              locally in real time for leveling, angle measurement, and Qibla compass
              alignment.
            </li>
            <li>
              <strong className="text-slate-900">
                Notifications &amp; Alarms (SalahWay):
              </strong>{" "}
              Notification and optional exact-alarm permissions are used solely to
              deliver user-enabled prayer reminders.
            </li>
          </ul>
        </section>

        {/* 4. Advertising, Consent & Third-Party Services */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            4. Advertising, Consent &amp; Third-Party Services
          </h2>
          <p className="mt-2">
            Some Wishpool Apps are completely ad-free (such as{" "}
            <em>TinyScale: Image Compressor</em>, <em>SalahWay</em>,{" "}
            <em>BG Eraser &amp; Cutout</em>, <em>PrimeBuild: Construction Calc</em>,
            and <em>UK ID &amp; Passport Photo Checker</em>), while others display ads
            to remain free to use.
          </p>
          <ul className="mt-3 list-disc space-y-2.5 pl-5">
            <li>
              <strong className="text-slate-900">
                Google AdMob &amp; Advertising ID (AD_ID):
              </strong>{" "}
              Ad-supported Apps use Google AdMob, which may collect device identifiers
              (such as the Android Advertising ID), IP-derived approximate location, and
              ad interaction diagnostics to serve and measure ads. You can reset or
              limit ad personalization anytime in your device settings (Android:{" "}
              <em>Settings → Google → Ads</em>; iOS:{" "}
              <em>Settings → Privacy &amp; Security → Tracking</em>). Learn how Google
              uses data at{" "}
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
              <strong className="text-slate-900">
                Regional Consent (Google UMP):
              </strong>{" "}
              Where required by law (including the EEA, UK, and applicable US states),
              ad-supported Apps present Google&apos;s User Messaging Platform (UMP)
              consent dialog so you can choose personalized or non-personalized ads and
              update your choice anytime in App settings.
            </li>
            <li>
              <strong className="text-slate-900">
                On-Device Google ML Kit:
              </strong>{" "}
              Apps using Google Play Services ML Kit (document scanning, OCR, subject
              segmentation) process your images and documents locally on-device. Google
              Play Services may collect minimal ephemeral diagnostics for model
              delivery; see{" "}
              <a
                href="https://developers.google.com/ml-kit/android-data-disclosure"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                Google ML Kit Data Disclosure
              </a>
              .
            </li>
            <li>
              <strong className="text-slate-900">
                Crash Diagnostics &amp; Stability:
              </strong>{" "}
              Certain Apps may use Firebase Crashlytics or aggregate app diagnostics to
              identify crashes and improve stability. Personal photos, scanned
              documents, ID cards, and OCR text are never included in crash reports.
            </li>
          </ul>
          <p className="mt-3">
            We do not sell your personal information to third parties.
          </p>
        </section>

        {/* 5. In-App Purchases & Subscriptions */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            5. In-App Purchases &amp; Auto-Renewable Subscriptions
          </h2>
          <p className="mt-2">
            If any Wishpool App offers optional in-app purchases or auto-renewable
            subscriptions, all billing and payment processing is handled securely by
            Google Play or the Apple App Store. We never receive or store your payment
            card details.
          </p>
          <p className="mt-2">
            Where subscriptions are offered, plans renew automatically unless canceled
            at least 24 hours before the end of the current period or free trial. You
            can manage or cancel subscriptions at any time in your Google Play or Apple
            App Store account settings.
          </p>
        </section>

        {/* 6. Data Security, Retention & Deletion */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            6. Data Security, Retention &amp; Deletion
          </h2>
          <p className="mt-2">
            All network communications made by our Apps (such as ad requests, optional
            map/audio lookups, or ML model downloads) use encrypted HTTPS transport.
          </p>
          <p className="mt-2">
            <strong className="text-slate-900">How to Delete Your Data:</strong> Because
            we do not create user accounts or host your files on Wishpool servers, you
            have full control over your local data at all times:
          </p>
          <ul className="mt-2 list-disc space-y-1.5 pl-5">
            <li>Delete individual scans, drafts, or history items directly inside the App.</li>
            <li>Clear all local app data via your device&apos;s App Settings, or uninstall the App to permanently remove all local databases and files.</li>
            <li>
              If you previously emailed us at{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                {siteConfig.email}
              </a>{" "}
              and want your support correspondence deleted, email us and we will delete
              it promptly.
            </li>
          </ul>
        </section>

        {/* 7. Children's Privacy */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            7. Children&apos;s Privacy
          </h2>
          <p className="mt-2">
            Our Apps are intended for a general audience and are not directed to
            children under 13 (or under 16 in the EEA/UK where applicable). We do not
            knowingly collect personal information from children. If you believe a child
            has sent us personal information via support email, please contact us so we
            can promptly remove it.
          </p>
        </section>

        {/* 8. Your Privacy Rights */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            8. Your Privacy Rights (GDPR, UK GDPR &amp; CCPA/CPRA)
          </h2>
          <p className="mt-2">
            Depending on your jurisdiction, you may have the right to request access to,
            correction of, or deletion of personal data we hold, or to opt out of
            personalized advertising. You can exercise ad preferences directly in-app
            (where available) or via your device settings, and contact us directly for
            any privacy request.
          </p>
        </section>

        {/* 9. App-Specific Disclaimers */}
        <section className="space-y-4">
          <h2 className="text-lg font-semibold text-slate-900">
            9. App-Specific Disclaimers
          </h2>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              Driving Theory Test Practise (UK DVSA Independence Notice)
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Our Driving Theory Test Practise app is an independent preparation tool
              for the UK Driving Theory Test. It is not affiliated with, endorsed by, or
              connected to the Driver and Vehicle Standards Agency (DVSA) or any UK
              government agency. Practice questions are created by our team and inspired
              by publicly available DVSA information (
              <a
                href="https://www.gov.uk/theory-test"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                gov.uk/theory-test
              </a>
              ).
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              UK ID &amp; Passport Photo Checker (Government Non-Affiliation Notice)
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              UK ID &amp; Passport Photo Checker is an independent utility application
              and is not affiliated with, endorsed by, sponsored by, or officially
              connected to GOV.UK, HM Passport Office (HMPO), UK Visas and Immigration
              (UKVI), DVLA, or any other government body. Photo rules referenced in
              the app are based on publicly available official guidelines (
              <a
                href="https://www.gov.uk/photos-for-passports"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                gov.uk/photos-for-passports
              </a>{" "}
              and{" "}
              <a
                href="https://www.gov.uk/visa-photo-rules"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                gov.uk/visa-photo-rules
              </a>
              ). Final acceptance of any submitted photo always rests with the issuing
              government authority.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-sm font-semibold text-slate-900">
              BMI Calculator - Weight Track (Health Information Disclaimer)
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
              Body Mass Index (BMI) calculations and weight range estimates provided by
              our app are for general informational screening purposes only and are not
              a substitute for professional medical advice, diagnosis, or treatment.
              Always consult a qualified healthcare provider regarding personal health
              or weight goals.
            </p>
          </div>
        </section>

        {/* 10. Changes & Contact */}
        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            10. Changes to This Policy &amp; Contact Us
          </h2>
          <p className="mt-2">
            We may update this Privacy Policy from time to time to reflect new apps,
            features, or regulatory requirements. Updates will be posted on this page
            with a revised &ldquo;Last Updated&rdquo; date.
          </p>
          <p className="mt-3">
            If you have any questions, data deletion requests, or privacy concerns,
            contact us at:
          </p>
          <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 text-sm space-y-1">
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
              <strong className="text-slate-900">Support Page:</strong>{" "}
              <Link
                href="/support"
                className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700"
              >
                {siteConfig.url}/support
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
