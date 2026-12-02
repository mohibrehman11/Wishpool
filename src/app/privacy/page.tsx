import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.name} mobile applications on Android and iOS.`,
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
        Legal
      </p>
      <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-base leading-relaxed text-slate-600">
        Your privacy is important to us. This privacy policy explains how{" "}
        {siteConfig.name} collects, uses, and protects your personal information
        across our suite of apps. Please read this policy carefully to understand
        our views and practices regarding your personal data and how we will treat
        it. We reserve the right to change our privacy policy anytime.
      </p>

      <div className="mt-10 space-y-8 text-sm sm:text-base leading-relaxed text-slate-600">
        <section>
          <h2 className="text-lg font-semibold text-slate-900">1. Introduction</h2>
          <p className="mt-2">
            This privacy policy applies to the mobile applications (the &ldquo;Apps&rdquo;)
            provided by the developer (&ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;). We are committed to
            ensuring your privacy while using our Apps. Please note, we do not collect
            any data on behalf of third-party platforms such as Apple Inc., Google
            Play, or other app stores.
          </p>
          <p className="mt-2">
            If you are under the age of 16, you must obtain consent from a parent or
            guardian before providing us with any personal information.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            2. Information We Collect
          </h2>
          <p className="mt-2">
            We may collect, store, and use the following types of personal information:
          </p>
          <ul className="mt-3 list-disc space-y-2 pl-5">
            <li>
              <strong className="text-slate-900">Device and Usage Information:</strong>{" "}
              Data about your device and interactions with the Apps, such as session
              durations, app launches, updates, in-app purchases, operating system,
              device model, geographic location, referral source, and usage patterns.
            </li>
            <li>
              <strong className="text-slate-900">User-Provided Information:</strong>{" "}
              Information you provide to us when you register, subscribe, sign up for
              email notifications, enter competitions, or interact with us in any
              other way.
            </li>
            <li>
              <strong className="text-slate-900">Other Information:</strong> Any
              additional information you choose to send us, whether through forms,
              feedback, or in-app communication.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            3. How We Use Your Personal Information
          </h2>
          <p className="mt-2">
            We use the personal information we collect for the following purposes:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>To send you email notifications or other communications you have requested.</li>
            <li>
              To provide newsletters or marketing materials that we believe may be of
              interest to you (you can opt out at any time).
            </li>
            <li>To send you prizes if you win a contest.</li>
            <li>To respond to your inquiries, feedback, and support requests.</li>
            <li>To improve the functionality and user experience of our Apps.</li>
            <li>
              To share aggregated, non-identifiable data with third parties for
              analytical purposes.
            </li>
            <li>
              To invite you to review our Apps or leave feedback on third-party
              platforms (e.g., App Store, Google Play, Trustpilot).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            4. Auto-Renewable Subscription Terms
          </h2>
          <p className="mt-2">
            Some of our Apps may offer subscriptions with automatic renewals. If a
            free trial is available, it is provided at our discretion and can be
            revoked at any time. Subscription plans will automatically renew as a
            paid service unless you disable auto-renewal at least 24 hours before the
            trial period ends.
          </p>
          <p className="mt-2">
            Payments for subscriptions will be processed through your app store
            account (e.g., Apple App Store, Google Play). If you make a purchase
            before your trial ends, you will forfeit any remaining portion of the
            free trial. You can manage your subscription settings, including
            cancellations and auto-renewals, directly through your app store account
            settings.
          </p>
          <p className="mt-2">
            If a payment fails, access to certain features may be suspended. You may
            resume your subscription at any time.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">5. Disclosures</h2>
          <p className="mt-2">
            We may share your personal information with our employees, agents,
            contractors, or service providers to fulfill the purposes outlined in
            this privacy policy. Additionally, we may disclose your information:
          </p>
          <ul className="mt-3 list-disc space-y-1.5 pl-5">
            <li>If required by law.</li>
            <li>In connection with any legal proceedings or potential legal actions.</li>
            <li>
              To protect our legal rights and interests, including fraud prevention
              and credit risk reduction.
            </li>
            <li>In the event of a business transfer or sale.</li>
            <li>To comply with court orders or other legal obligations, if necessary.</li>
          </ul>
          <p className="mt-3">
            We do not sell or share your personal data with third parties for
            marketing purposes without your explicit consent.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            6. International Data Transfers
          </h2>
          <p className="mt-2">
            Your personal data may be stored and processed in various countries,
            including those outside your home country. Some countries may have data
            protection laws that differ from those in your country. By using our Apps,
            you consent to these international transfers.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            7. Security of Your Data
          </h2>
          <p className="mt-2">
            We take reasonable steps to protect your personal information from loss,
            misuse, and unauthorized access. We use secure servers, encryption
            methods (SSL), and other industry-standard security measures to protect
            your data.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">
            8. Changes to This Privacy Policy
          </h2>
          <p className="mt-2">
            We may update this privacy policy periodically. When changes are made,
            they will be posted here with an updated date. In some cases, we may
            notify you via email or within the Apps. It is important to review the
            privacy policy regularly to stay informed of any updates.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">9. Your Rights</h2>
          <p className="mt-2">
            You have the right to request access to the personal information we hold
            about you, subject to providing proof of your identity. You may also
            request corrections to your personal information or ask us to stop
            processing it for marketing purposes by contacting us, and you may stop
            using our apps and products at any time.
          </p>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h2 className="text-lg font-semibold text-slate-900">10. Disclaimer</h2>
          <p className="mt-2">
            Our UK Driving Theory Test app is an independent preparation tool for the
            UK Driving Theory Test. It is not affiliated with or endorsed by the
            Driver and Vehicle Standards Agency (DVSA) or any UK government agency.
            All practice questions are based on publicly available DVSA materials.
          </p>
        </section>

        <section>
          <h2 className="text-lg font-semibold text-slate-900">11. Contact Us</h2>
          <p className="mt-2">
            If you have any questions or concerns regarding this privacy policy or
            our handling of your personal data, please contact us at:
          </p>
          <p className="mt-3">
            <strong className="text-slate-900">Email:</strong>{" "}
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-blue-600 underline underline-offset-4 hover:text-blue-700"
            >
              {siteConfig.email}
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
