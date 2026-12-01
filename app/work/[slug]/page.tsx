import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import DeviceFrame from "@/components/DeviceFrame";
import { projects } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return {
    title: p.name,
    description: p.summary,
    alternates: { canonical: `/work/${p.slug}` },
    openGraph: { title: p.name, description: p.summary, url: `/work/${p.slug}`, images: [{ url: p.desktop.src, width: 1440, height: 900, alt: p.desktop.alt }] },
  };
}

export default async function CaseStudy({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const i = projects.findIndex((x) => x.slug === slug);
  if (i < 0) notFound();
  const p = projects[i];
  const next = projects[(i + 1) % projects.length];

  return (
    <article data-theme="light" aria-labelledby="cs-title" className="bg-paper pb-24 pt-28 md:pb-36 md:pt-36">
      <div className="frame">
        <Link href={`/#${p.slug}`} className="ui group inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-slate hover:text-ink">
          <ArrowLeft className="size-4 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
          All work
        </Link>

        <header className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-8">
            <p className="ui text-[0.9375rem] font-semibold text-slate">{p.category}</p>
            <h1 id="cs-title" className="display-1 mt-3 text-ink">
              {p.name}
            </h1>
            <p className="prose-lead measure mt-6 text-charcoal">{p.summary}</p>
          </div>
          <dl className="ui grid content-end gap-5 text-[0.9375rem] lg:col-span-4">
            <div className="border-t border-ink pt-3">
              <dt className="text-slate">Role</dt>
              <dd className="mt-1 font-semibold text-ink">{p.role}</dd>
            </div>
            <div className="border-t border-rule pt-3">
              <dt className="text-slate">Stack</dt>
              <dd className="mt-1 font-semibold text-ink">{p.stack.join(", ")}</dd>
            </div>
            <div className="border-t border-rule pt-3">
              <dt className="text-slate">Live</dt>
              <dd className="mt-1">
                <a href={p.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-1.5 font-semibold text-ink">
                  <span className="link">{p.urlLabel}</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </dd>
            </div>
          </dl>
        </header>

        <div className="mt-14 md:mt-20">
          <DeviceFrame project={p} priority />
        </div>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-8">
          <section aria-labelledby="cs-context" className="lg:col-span-6">
            <h2 id="cs-context" className="display-3 text-ink">Context</h2>
            <div className="mt-5 space-y-5 text-charcoal">
              {p.context.map((c, k) => (
                <p key={k} className="measure">{c}</p>
              ))}
            </div>
          </section>
          <div className="space-y-12 lg:col-span-5 lg:col-start-8">
            <section aria-labelledby="cs-focus">
              <h2 id="cs-focus" className="display-3 text-ink">Engineering focus</h2>
              <p className="mt-5 text-charcoal">{p.focus}</p>
            </section>
            <section aria-labelledby="cs-features">
              <h2 id="cs-features" className="display-3 text-ink">What it does</h2>
              <ul className="mt-5 border-t border-rule">
                {p.features.map((f) => (
                  <li key={f} className="border-b border-rule py-3 text-charcoal">{f}</li>
                ))}
              </ul>
              <p className="ui mt-4 text-[0.8125rem] text-slate">Features listed are the ones visible on the live product.</p>
            </section>
          </div>
        </div>

        <nav aria-label="Next project" className="mt-24 border-t border-ink pt-8 md:mt-32">
          <Link href={`/work/${next.slug}`} className="group flex flex-wrap items-end justify-between gap-6">
            <span>
              <span className="ui block text-[0.9375rem] font-semibold text-slate">Next project</span>
              <span className="display-2 mt-2 block text-ink">{next.name}</span>
            </span>
            <ArrowRight className="size-8 text-ink transition-transform group-hover:translate-x-2" aria-hidden="true" />
          </Link>
        </nav>
      </div>
    </article>
  );
}
