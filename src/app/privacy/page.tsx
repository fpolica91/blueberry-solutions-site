import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-heading">Privacy Policy</h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Last Updated: March 2026
      </p>

      <div className="space-y-8 text-[15px] leading-relaxed text-foreground/80">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            1. Introduction
          </h2>
          <p>
            Blueberry Solutions LLC (&quot;we,&quot; &quot;us,&quot; or
            &quot;our&quot;) operates the website blueberrysolutions.com and
            comforthands.care. This Privacy Policy explains how we collect, use,
            disclose, and safeguard your information when you visit our websites
            or purchase our products.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            2. Information We Collect
          </h2>
          <p className="mb-2">We may collect:</p>
          <ul className="ml-5 list-disc space-y-1">
            <li>
              <strong>Personal information:</strong> name, email address, phone
              number, mailing address when you contact us or make a purchase.
            </li>
            <li>
              <strong>Usage data:</strong> browser type, IP address, pages
              visited, time spent on pages, referring URLs.
            </li>
            <li>
              <strong>Cookies:</strong> small data files stored on your device
              to improve your browsing experience.
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            3. How We Use Your Information
          </h2>
          <ul className="ml-5 list-disc space-y-1">
            <li>To respond to your inquiries and provide customer support.</li>
            <li>To process transactions and send related information.</li>
            <li>
              To send promotional communications (you may opt out at any time).
            </li>
            <li>To improve our website and product offerings.</li>
            <li>To comply with legal obligations.</li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            4. Information Sharing
          </h2>
          <p>
            We do not sell your personal information. We may share information
            with trusted service providers who assist us in operating our
            website, conducting our business, or servicing you, provided they
            agree to keep this information confidential. We may also share
            information when required by law.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            5. Amazon Purchases
          </h2>
          <p>
            Products purchased through Amazon.com are subject to Amazon&apos;s
            privacy policy and terms of service. We do not have access to your
            payment information for Amazon purchases.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            6. Data Security
          </h2>
          <p>
            We implement appropriate technical and organizational measures to
            protect your personal information. However, no method of
            transmission over the Internet is 100% secure.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            7. Your Rights
          </h2>
          <p>You have the right to:</p>
          <ul className="ml-5 list-disc space-y-1">
            <li>Access the personal data we hold about you.</li>
            <li>Request correction of inaccurate data.</li>
            <li>Request deletion of your data.</li>
            <li>Opt out of marketing communications.</li>
            <li>
              Request that we do not sell your personal information (California
              residents under CCPA/CPRA).
            </li>
          </ul>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            8. Children&apos;s Privacy
          </h2>
          <p>
            Our website and products are not directed to children under 13. We
            do not knowingly collect personal information from children.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            9. Contact Us
          </h2>
          <p>
            If you have questions about this Privacy Policy, contact us at:
          </p>
          <p className="mt-2">
            Blueberry Solutions LLC
            <br />
            23 Comfort Street, Cozy Town, CT 06510
            <br />
            Email:{" "}
            <a
              href="mailto:support@comforthands.care"
              className="text-primary hover:underline"
            >
              support@comforthands.care
            </a>
            <br />
            Phone:{" "}
            <a href="tel:15613360847" className="text-primary hover:underline">
              1-561-336-0847
            </a>
          </p>
        </section>
      </div>
    </div>
  );
}
