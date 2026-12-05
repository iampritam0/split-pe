import Icon from "../Icon";
import { CATEGORIES, STEPS, USE_CASES } from "../data";
import SectionHead from "./SectionHead";

function UseChip({ cat, title, text, href, copy }: (typeof USE_CASES)[number] & { copy?: boolean }) {
  const c = CATEGORIES[cat];
  const body = (
    <>
      <span className="use-ic" style={{ color: c.fg, background: c.bg }}>
        <Icon name={c.icon} />
      </span>
      <span>
        <b>{title}</b>
        <small>{text}</small>
      </span>
    </>
  );
  // Chips with a guide link to it; the second (looping) copy stays out of the tab order.
  return href ? (
    <a className="use-chip glass-tile" href={href} tabIndex={copy ? -1 : undefined} aria-hidden={copy || undefined}>
      {body}
    </a>
  ) : (
    <div className="use-chip glass-tile" aria-hidden={copy || undefined}>{body}</div>
  );
}

export default function HowItWorks() {
  return (
    <section className="l-section" id="how-it-works">
      <div className="l-wrap">
        <SectionHead pill="How it works" title={<>Split in <span className="grad-text">three taps</span></>}>
          From the first chai to the final settle-up — here is how SplitPe keeps every balance clear.
        </SectionHead>
        <div className="steps">
          {STEPS.map((s, i) => (
            <article key={s.title} className="step glass-tile">
              {/* Fills as the visitor scrolls through the steps */}
              <span className="step-bar" aria-hidden><span /></span>
              <span className="step-num grad-text">0{i + 1}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <span className="step-chip">
                <Icon name={s.icon} />
                {s.chip}
              </span>
            </article>
          ))}
        </div>
      </div>
      {/* Doubled list so the marquee loops without a gap */}
      <div className="uses" data-scrub="rise" style={{ marginTop: "2.6rem" }} aria-label="What people split with SplitPe">
        {/* The marquee runs on its own; scrolling nudges the whole strip sideways too */}
        <div data-drift="-220">
          <div className="uses-track">
            {[...USE_CASES, ...USE_CASES].map((u, i) => (
              <UseChip key={i} {...u} copy={i >= USE_CASES.length} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
