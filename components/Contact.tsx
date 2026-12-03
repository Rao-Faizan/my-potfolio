import { ArrowUpRight } from "lucide-react";
import InquiryForm from "./InquiryForm";
import { Reveal } from "./ui";
import { contact } from "@/lib/content";

export default function Contact() {
  const links = [
    contact.email && { label: "Email", value: contact.email, href: `mailto:${contact.email}` },
    contact.linkedin && { label: "LinkedIn", value: contact.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: contact.linkedin },
    contact.github && { label: "GitHub", value: contact.github.replace(/^https?:\/\//, ""), href: contact.github },
  ].filter(Boolean) as { label: string; value: string; href: string }[];

  return (
    <section id="contact" data-theme="dark" aria-labelledby="contact-title" className="scroll-mt-16 bg-ink pt-24 text-paper md:pt-36">
      <div className="frame">
        <Reveal>
          <h2 id="contact-title" className="display-hero max-w-[14ch] text-[clamp(2.75rem,7vw,7.5rem)]">
            Have a system worth building?
          </h2>
        </Reveal>

        <div className="mt-12 grid gap-14 border-t border-ink-line pt-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          <Reveal className={contact.email ? "lg:col-span-4" : "grid gap-10 lg:col-span-12 lg:grid-cols-12 lg:gap-8"}>
            <p className="text-[1.1875rem] leading-relaxed text-paper/85 lg:col-span-4">
              Let&apos;s discuss the product, platform or engineering challenge you&apos;re working on.
            </p>
            <ul className={`ui border-t border-ink-line ${contact.email ? "mt-10" : "lg:col-span-6 lg:col-start-7"}`}>
              {links.map((l) => (
                <li key={l.label} className="border-b border-ink-line">
                  <a
                    href={l.href}
                    {...(l.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="group flex items-center justify-between gap-4 py-4"
                  >
                    <span>
                      <span className="block text-[0.8125rem] text-mist">{l.label}</span>
                      <span className="block break-all text-[1.0625rem] font-semibold">{l.value}</span>
                    </span>
                    <ArrowUpRight className="size-5 flex-none transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          {contact.email && (
            <Reveal delay={0.08} className="lg:col-span-7 lg:col-start-6">
              <h3 className="display-3 mb-6">Start a project inquiry</h3>
              <InquiryForm to={contact.email} />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  );
}
