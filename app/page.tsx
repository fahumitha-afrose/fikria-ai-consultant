import Link from "next/link";
import { ArrowRight, Bot, PenTool, LineChart, Globe, Video, Search } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import faq from "@/knowledge/faq.json";

const SERVICES = [
  { icon: Bot, title: "Artificial Intelligence", desc: "AI chatbots, business assistants, and custom AI applications." },
  { icon: Globe, title: "Website Development", desc: "Business websites, landing pages, and full redesigns." },
  { icon: PenTool, title: "Branding & Design", desc: "Logo design, brand identity, and marketing materials." },
  { icon: Video, title: "Content & Video", desc: "Promotional videos, motion graphics, and social content." },
  { icon: Search, title: "Digital Growth", desc: "SEO, Google Business Profile, and digital strategy." },
  { icon: LineChart, title: "Data Analytics", desc: "Dashboards, KPI monitoring, and business intelligence." },
];

export default function LandingPage() {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <header className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="h-7 w-7 rounded-lg bg-[var(--primary)]" />
          <span className="font-semibold">Fikria</span>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <Link href="/login" className="text-sm font-medium hover:underline">
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90"
          >
            Sign up
          </Link>
        </div>
      </header>

      {/* Hero */}
      <section className="mx-auto max-w-4xl px-6 py-24 text-center">
        <p className="mb-4 inline-block rounded-full border border-[var(--border)] px-3 py-1 text-xs text-[var(--muted)]">
          AI & Digital Innovation Agency
        </p>
        <h1 className="mb-5 text-4xl font-semibold tracking-tight sm:text-5xl">
          Turning Ideas into Intelligent Solutions
        </h1>
        <p className="mx-auto mb-8 max-w-2xl text-lg text-[var(--muted)]">
          Talk to Fikria&apos;s AI Consultant — a chatbot that actually understands your
          business, recommends the right services, and remembers your conversation.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90"
        >
          Chat with the AI Consultant <ArrowRight size={16} />
        </Link>
      </section>

      {/* Company intro */}
      <section className="mx-auto max-w-3xl px-6 py-12 text-center text-[var(--muted)]">
        <p>
          Fikria is an AI-first Digital Innovation Agency that brings AI development,
          software, branding, content, and analytics together under one roof — so
          businesses no longer need to juggle multiple agencies to grow.
        </p>
      </section>

      {/* Services */}
      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-center text-2xl font-semibold">What We Do</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ icon: Icon, title, desc }) => (
            <div
              key={title}
              className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5 transition-colors hover:border-[var(--primary)]"
            >
              <Icon className="mb-3 text-[var(--primary)]" size={22} />
              <h3 className="mb-1 font-medium">{title}</h3>
              <p className="text-sm text-[var(--muted)]">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Why Fikria */}
      <section className="mx-auto max-w-4xl px-6 py-12 text-center">
        <h2 className="mb-4 text-2xl font-semibold">Why Choose Fikria</h2>
        <p className="text-[var(--muted)]">
          One collaborative team instead of five agencies. Consistent quality,
          faster timelines, and a single point of contact for every digital need —
          powered by AI-first thinking from day one.
        </p>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-3xl px-6 py-12">
        <h2 className="mb-6 text-center text-2xl font-semibold">Frequently Asked Questions</h2>
        <div className="space-y-3">
          {faq.slice(0, 6).map((item) => (
            <details
              key={item.question}
              className="rounded-lg border border-[var(--border)] bg-[var(--card)] p-4"
            >
              <summary className="cursor-pointer text-sm font-medium">
                {item.question}
              </summary>
              <p className="mt-2 text-sm text-[var(--muted)]">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-3xl px-6 py-20 text-center">
        <h2 className="mb-4 text-2xl font-semibold">Ready to talk?</h2>
        <p className="mb-6 text-[var(--muted)]">
          Start a conversation with the AI Consultant and find the right solution for your business.
        </p>
        <Link
          href="/signup"
          className="inline-flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-3 text-sm font-medium text-[var(--primary-foreground)] hover:opacity-90"
        >
          Get Started <ArrowRight size={16} />
        </Link>
      </section>

      <footer className="border-t border-[var(--border)] px-6 py-8 text-center text-sm text-[var(--muted)]">
        © {new Date().getFullYear()} Fikria. All rights reserved.
      </footer>
    </main>
  );
}
