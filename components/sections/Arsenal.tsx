"use client";

import Image from "next/image";
import { useState } from "react";
import { art } from "@/data/profile";
import { skills, craft } from "@/data/skills";
import { Chapter } from "@/components/ui/Shared";

export function Arsenal() {
  const [selected, select] = useState(0);
  const current = skills[selected];
  const [x, y] = current.point;
  function controls(i: number) {
    return {
      "aria-pressed": i === selected,
      "aria-controls": "skill-panel",
      onClick: () => select(i),
      onFocus: () => select(i),
      onPointerEnter: (event: React.PointerEvent) => {
        if (event.pointerType === "mouse") select(i);
      },
    };
  }

  return (
    <section className="chapter arsenal" id="arsenal" aria-label="Arsenal">
      <Chapter number="03" name="Arsenal" title="The Arsenal" subtitle="Every tool has a purpose." />
      <div className="arsenal-body">
        <div className="katana">
          <Image src={art.katana} alt="Ink drawing of a katana with a woven grip, carved guard and engraved blade" width={1920} height={1080} unoptimized />
          <svg className="leader" viewBox="0 0 1920 1080" aria-hidden="true">
            <path d={`M${x} ${y} V100 L${x+68} 32 H1920`} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke"/>
          </svg>
          {skills.map(({ part, name, point }, i) => (
            <button className="marker" key={part} aria-label={`${part} — ${name}`}
              style={{ left: point[0] / 19.2 + "%", top: point[1] / 10.8 + "%" }} {...controls(i)}>
              0{i+1}
            </button>
          ))}
        </div>
        <div className="readout">
          <div className="selector flex justify-between" role="group" aria-label="Skill categories">
            {skills.map(({part}, i) => (
              <button key={part} {...controls(i)}>0{i+1} <span>{part}</span></button>
            ))}
          </div>
          <div id="skill-panel" aria-live="polite" aria-atomic="true">
            <div key={selected} className="panel-in">
              <p className="mono">0{selected + 1} / The {current.part}</p>
              <h3>{current.name}</h3>
              <ul className="skill-list">{current.items.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          </div>
        </div>
      </div>
      <div className="craft">
        <div><p className="mono">05 / The Craft</p><h3>{craft.name}</h3></div>
        <ul className="skill-list">{craft.items.map(item => <li key={item}>{item}</li>)}</ul>
      </div>
      <details className="skill-index">
        <summary className="mono">Full skills index</summary>
        {[...skills, craft].map(group => <p key={group.name}><strong>{group.name}</strong> {group.items.join(" · ")}</p>)}
      </details>
    </section>
  );
}
