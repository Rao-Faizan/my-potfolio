import Hero from "@/components/Hero";
import About from "@/components/About";
import Work from "@/components/Work";
import Building from "@/components/Building";
import Expertise from "@/components/Expertise";
import Approach from "@/components/Approach";
import Experience from "@/components/Experience";
import Contact from "@/components/Contact";
import { contact, profile, SITE_URL } from "@/lib/content";

export default function Home() {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: "Full-stack developer",
    url: SITE_URL,
    address: { "@type": "PostalAddress", addressLocality: "Karachi", addressCountry: "PK" },
    worksFor: { "@type": "Organization", name: "Al-Khair Institute of Technology" },
    sameAs: [contact.github, contact.linkedin].filter(Boolean),
  };

  return (
    <div id="top">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
      <Hero />
      <About />
      <Work />
      <Building />
      <Expertise />
      <Approach />
      <Experience />
      <Contact />
    </div>
  );
}
