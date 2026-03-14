import type { Metadata } from "next";
import { Mail, Phone, MapPin } from "lucide-react";

export const metadata: Metadata = { title: "Contact Us" };

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="mb-4 text-3xl font-bold text-heading">Contact Us</h1>
      <p className="mb-10 text-muted-foreground">
        We&apos;d love to hear from you. Reach out with any questions about our
        products or company.
      </p>

      <div className="grid gap-8 sm:grid-cols-2">
        <div className="space-y-6">
          <div className="flex items-start gap-3">
            <MapPin className="mt-1 size-5 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-heading">Address</h3>
              <p className="text-sm text-muted-foreground">
                Blueberry Solutions LLC
                <br />
                23 Comfort Street
                <br />
                Cozy Town, CT 06510
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Phone className="mt-1 size-5 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-heading">Phone</h3>
              <a
                href="tel:15613360847"
                className="text-sm text-muted-foreground hover:underline"
              >
                1-561-336-0847
              </a>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <Mail className="mt-1 size-5 text-primary flex-shrink-0" />
            <div>
              <h3 className="font-semibold text-heading">Email</h3>
              <a
                href="mailto:support@comforthands.care"
                className="text-sm text-muted-foreground hover:underline"
              >
                support@comforthands.care
              </a>
            </div>
          </div>
        </div>

        <div className="rounded-xl bg-cream p-6">
          <h3 className="mb-2 font-semibold text-heading">Shopping</h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Our Comfort Hands Gloves are available exclusively on Amazon.
          </p>
          <a
            href="https://www.amazon.com/dp/B0G7699CR7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full bg-secondary px-6 py-2.5 text-sm font-medium text-white hover:bg-secondary/90"
          >
            Shop on Amazon
          </a>

          <h3 className="mb-2 mt-6 font-semibold text-heading">
            Product Website
          </h3>
          <p className="mb-4 text-sm text-muted-foreground">
            Visit our product website for exercises, wellness tips, and more.
          </p>
          <a
            href="https://comforthands.care"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-full border border-secondary px-6 py-2.5 text-sm font-medium text-secondary hover:bg-secondary/5"
          >
            ComfortHands.care
          </a>
        </div>
      </div>
    </div>
  );
}
