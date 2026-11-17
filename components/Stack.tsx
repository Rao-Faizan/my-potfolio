import Terminal from "./Terminal";
import { Heading, Kicker } from "./About";

const Icon = ({ children }: { children: React.ReactNode }) => (
  <div className="ic">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      {children}
    </svg>
  </div>
);

const Chips = ({ items }: { items: string[] }) => (
  <div className="chips">
    {items.map((c) => (
      <span key={c}>{c}</span>
    ))}
  </div>
);

export default function Stack() {
  return (
    <section className="section" id="stack">
      <Kicker n="04">What I do</Kicker>
      <Heading a="Full stack," b="down to the metal" />
      <div className="bento" id="bento">
        <div className="bx w4">
          <Icon>
            <rect x="3" y="4" width="18" height="16" rx="2" />
            <path d="M3 9h18M8 14l-2 2 2 2M16 14l2 2-2 2" />
          </Icon>
          <h3>Frontend</h3>
          <p>Fast, responsive interfaces that work on the cheapest phone a student owns, in English and Urdu.</p>
          <Chips items={["React", "Next.js", "TypeScript", "Tailwind", "GSAP"]} />
        </div>
        <div className="bx w2">
          <Icon>
            <ellipse cx="12" cy="6" rx="8" ry="3" />
            <path d="M4 6v6c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12v6c0 1.7 3.6 3 8 3s8-1.3 8-3v-6" />
          </Icon>
          <h3>Backend</h3>
          <p>APIs, auth and databases behind portals with thousands of users.</p>
          <Chips items={["Node.js", "NestJS", "PostgreSQL", "MySQL"]} />
        </div>
        <div className="bx w3">
          <Icon>
            <rect x="3" y="3" width="18" height="7" rx="1.5" />
            <rect x="3" y="14" width="18" height="7" rx="1.5" />
            <path d="M7 6.5h.01M7 17.5h.01" />
          </Icon>
          <h3>Servers and DevOps</h3>
          <p>Linux servers, containers and deployments that don&apos;t need babysitting.</p>
          <Terminal />
        </div>
        <div className="bx w3">
          <Icon>
            <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6l8-3z" />
            <path d="M9 12l2 2 4-4" />
          </Icon>
          <h3>Monitoring and security</h3>
          <p>Metrics, alerts and hardening, so problems get caught at 3 a.m. by a machine, not at 9 a.m. by a user.</p>
          <Chips items={["Prometheus", "Grafana", "Alerting", "Fail2ban", "SSH hardening", "Firewalls"]} />
        </div>
      </div>
    </section>
  );
}
