import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Truck, HeartHandshake } from "lucide-react";

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-primary">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-10 px-4 py-16 sm:px-6 lg:flex-row lg:py-24">
          <div className="flex-1 text-center lg:text-left">
            <h1 className="text-4xl font-bold leading-tight text-white lg:text-5xl">
              Blueberry Solutions LLC
            </h1>
            <p className="mt-2 text-lg font-light text-white/80">
              Makers of Comfort Hands Gloves
            </p>
            <p className="mt-6 max-w-xl text-white/90 leading-relaxed">
              We create thoughtfully designed therapeutic gloves that provide
              gentle compression, soothing warmth, and breathable relaxation —
              helping to ease stress, anxiety, and restlessness.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:justify-center lg:justify-start">
              <a
                href="https://www.amazon.com/dp/B0G7699CR7"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-secondary px-8 py-3 text-sm font-medium text-white hover:bg-secondary/90"
              >
                Shop on Amazon <ArrowRight className="size-4" />
              </a>
              <a
                href="https://comforthands.care"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-sm font-medium text-white hover:bg-white/10"
              >
                Visit ComfortHands.care
              </a>
            </div>
          </div>
          <div className="flex-shrink-0">
            <Image
              src="/images/hero-product.jpg"
              alt="Comfort Hands Gloves product"
              width={500}
              height={400}
              className="rounded-2xl shadow-lg"
              priority
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="bg-white py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-6 text-center text-3xl font-bold text-heading">
            About Blueberry Solutions
          </h2>
          <div className="mx-auto max-w-3xl space-y-4 text-center text-muted-foreground leading-relaxed">
            <p>
              Blueberry Solutions LLC was founded in April 2024, born from a
              personal mission to bring relief and comfort to those experiencing
              hand discomfort. Our founder, with over 20 years of experience in
              psychology and elderly care, developed our therapeutic gloves after
              observing patients struggling with hand tension and clenching.
            </p>
            <p>
              Partnering with skilled artisans in Peru, we create gloves made
              from breathable, soft, anti-allergenic materials featuring a palm
              insert and soft shape-retaining stress ball. Our mission is to keep
              hands open, reduce stress, and provide a deep sense of calm.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Signals */}
      <section className="bg-muted py-16 lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="grid gap-8 sm:grid-cols-3">
            {[
              {
                icon: ShieldCheck,
                title: "Quality Guaranteed",
                text: "Premium, anti-allergenic materials crafted by skilled artisans.",
              },
              {
                icon: Truck,
                title: "Available on Amazon",
                text: "Fast, reliable shipping through Amazon Prime.",
              },
              {
                icon: HeartHandshake,
                title: "Made with Care",
                text: "Every pair is thoughtfully designed to bring comfort and relief.",
              },
            ].map((item) => (
              <div key={item.title} className="text-center">
                <item.icon className="mx-auto mb-4 size-10 text-secondary" />
                <h3 className="mb-2 text-lg font-semibold text-heading">
                  {item.title}
                </h3>
                <p className="text-sm text-muted-foreground">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-secondary py-16 text-center text-white lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <h2 className="mb-4 text-3xl font-bold">
            Experience Comfort Today
          </h2>
          <p className="mx-auto mb-8 max-w-xl text-white/80">
            Join thousands who have discovered the soothing benefits of our
            therapeutic gloves.
          </p>
          <a
            href="https://www.amazon.com/dp/B0G7699CR7"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3 font-medium text-secondary hover:bg-primary/90"
          >
            Shop on Amazon <ArrowRight className="size-4" />
          </a>
        </div>
      </section>

      {/* Legal Links */}
      <section className="bg-white py-10">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-sm text-muted-foreground">
            <Link href="/privacy" className="hover:underline">
              Privacy Policy
            </Link>
            {" · "}
            <Link href="/terms" className="hover:underline">
              Terms of Service
            </Link>
            {" · "}
            <Link href="/contact" className="hover:underline">
              Contact Us
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
