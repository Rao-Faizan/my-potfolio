import Dashboard from "./Dashboard";
import { Heading, Kicker } from "./About";
import { IN_PROGRESS } from "@/lib/site";

export default function Ops() {
  return (
    <section className="section ops" id="ops">
      <Kicker n="02">Building now</Kicker>
      <Heading a="Watching every" b="server, live" />
      <div className="ops-grid">
        <div className="ops-list">
          {IN_PROGRESS.map((item) => (
            <article className="ops-item" key={item.title}>
              <span className="st"><i />In progress</span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
              <ul>
                {item.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <Dashboard />
      </div>
    </section>
  );
}
