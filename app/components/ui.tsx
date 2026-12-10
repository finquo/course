import type { CSSProperties } from "react";
import { Icon } from "./icon";

export function Brand({ href = "#top" }: { href?: string }) {
  return (
    <a className="brand" href={href} aria-label="Finquo Junior home">
      <svg aria-hidden="true"><use href="#logo" /></svg>
      <div><b>FINQUO</b><span>Junior</span></div>
    </a>
  );
}

export function PriceBox() {
  return (
    <div className="pricebox">
      <div className="row"><span className="price">₹11,950</span><span className="gst">incl. GST</span></div>
      <div className="row"><span className="was"><s>₹14,870 + GST</s></span><span className="save">60% off</span></div>
    </div>
  );
}

export function SectionHead({ title, lead, id }: { title: string; lead: string; id?: string }) {
  return (
    <div className="sec-head">
      <h2 id={id}>{title}</h2>
      <p>{lead}</p>
    </div>
  );
}

export function Avatar({ initials, color, on }: { initials: string; color: string; on: string }) {
  return <span className="av" style={{ "--lc": color, "--on": on } as CSSProperties} aria-hidden="true">{initials}</span>;
}

export function TagIcon({ id, text }: { id: string; text: string }) {
  return <span><Icon id={id} />{text}</span>;
}
