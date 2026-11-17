import CopyEmail from "./CopyEmail";
import { Kicker } from "./About";
import { ArrowUpRight } from "./Icons";
import { EMAIL, NAME, SOCIALS } from "@/lib/site";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="glow" aria-hidden="true" />
      <Kicker n="05">Contact</Kicker>
      <h2 className="big" aria-label="Let's build something">
        <span className="row1" id="bigA" aria-hidden="true">
          {["Let's", "build"].map((word, w) => (
            <span className="word" key={word}>
              {[...word].map((c, i) => (
                <span className="wv" key={i}>
                  <i>{c}</i>
                </span>
              ))}
            </span>
          ))}
        </span>
        <span className="row2" aria-hidden="true">something</span>
      </h2>
      <div className="contact-row">
        <div>
          <a className="mail" href={`mailto:${EMAIL}`} data-cursor="Email">
            {EMAIL}
          </a>
          <br />
          <CopyEmail email={EMAIL} />
        </div>
        <div className="socials">
          {SOCIALS.map((s) => (
            <a href={s.url} target="_blank" rel="noopener noreferrer" key={s.url}>
              {s.label} <ArrowUpRight />
            </a>
          ))}
        </div>
      </div>
      <footer className="site-foot">
        <span>
          © {new Date().getFullYear()} {NAME}. Designed and built in Karachi.
        </span>
        <a href="#top">Back to top ↑</a>
      </footer>
    </section>
  );
}
