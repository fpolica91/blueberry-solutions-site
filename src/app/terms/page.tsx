import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms of Service" };

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-8 text-3xl font-bold text-heading">
        Terms of Service
      </h1>
      <p className="mb-6 text-sm text-muted-foreground">
        Last Updated: March 2026
      </p>

      <div className="space-y-8 text-[15px] leading-relaxed text-foreground/80">
        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using the websites operated by Blueberry Solutions
            LLC, you agree to be bound by these Terms of Service. If you do not
            agree, please do not use our websites.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            2. Products
          </h2>
          <p>
            Blueberry Solutions LLC manufactures and sells Comfort Hands Gloves
            — therapeutic gloves designed for hand comfort and stress relief.
            Our products are available for purchase through Amazon.com and
            authorized retailers.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            3. Purchases Through Amazon
          </h2>
          <p>
            All purchases made through Amazon.com are subject to Amazon&apos;s
            terms of service, return policies, and buyer protections. For
            order-related inquiries on Amazon purchases, please contact Amazon
            customer service directly.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            4. Intellectual Property
          </h2>
          <p>
            All content on our websites — including text, graphics, logos,
            images, and software — is the property of Blueberry Solutions LLC
            and is protected by intellectual property laws. You may not
            reproduce, distribute, or create derivative works without our
            written permission.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            5. Disclaimer
          </h2>
          <p>
            Our products are designed for general comfort and stress relief.
            They are not medical devices and are not intended to diagnose,
            treat, cure, or prevent any disease or medical condition. Consult a
            healthcare professional for medical advice.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            6. Limitation of Liability
          </h2>
          <p>
            Blueberry Solutions LLC shall not be liable for any indirect,
            incidental, special, or consequential damages arising out of or in
            connection with the use of our websites or products, to the fullest
            extent permitted by law.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            7. Governing Law
          </h2>
          <p>
            These terms shall be governed by and construed in accordance with
            the laws of the State of Connecticut, without regard to conflict of
            law principles.
          </p>
        </section>

        <section>
          <h2 className="mb-3 text-xl font-semibold text-heading">
            8. Contact
          </h2>
          <p>
            For questions about these Terms of Service:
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
          </p>
        </section>
      </div>
    </div>
  );
}
