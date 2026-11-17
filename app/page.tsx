import Loader, { type BootLine } from "@/components/Loader";
import Interactions from "@/components/Interactions";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import About, { Marquee } from "@/components/About";
import Ops from "@/components/Ops";
import Work from "@/components/Work";
import Stack from "@/components/Stack";
import Contact from "@/components/Contact";
import Motion from "@/components/Motion";
import { IN_PROGRESS, PROJECTS } from "@/lib/site";

const bootLines: BootLine[] = [
  { kind: "cmd", text: "ssh faizan@iak.ngo" },
  { kind: "text", text: `Connecting to ${PROJECTS.length + IN_PROGRESS.length} systems…` },
  ...PROJECTS.map((p): BootLine => ({ kind: "ok", text: p.domain })),
  { kind: "ok", text: "cms, infra-monitor (building)" },
  { kind: "text", text: "Ready. Welcome." },
];

export default function Home() {
  return (
    <>
      <Interactions />
      <Loader lines={bootLines} />
      <Nav />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Ops />
        <Work />
        <Stack />
        <Contact />
      </main>
      <Motion projectCount={PROJECTS.length} />
    </>
  );
}
