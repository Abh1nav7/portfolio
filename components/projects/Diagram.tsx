"use client";

import { useState, useId } from "react";
import type { Project } from "@/data/projects";

// Two columns in a continuous zigzag. Closetly branches from the API to storage and AI.
type DiagramProps = { project: Project; interactive?: boolean };

export function Diagram(props: DiagramProps) {
  return <ProjectDiagram key={props.project.slug} {...props} />;
}

function ProjectDiagram({ project, interactive = false }: DiagramProps) {
  const [active, select] = useState(0);
  const arrow = useId();
  const { steps, edges } = project;
  const links = edges ?? steps.slice(1).map((_, i) => [i, i + 1]);
  const rows = Math.ceil(steps.length / 2);
  const height = rows * 82;
  const points = steps.map((_, i) => {
    const row = Math.floor(i / 2);
    const col = edges ? i % 2 : (i + row) % 2;
    return { x: 103 + col * 246, y: 41 + row * 82 };
  });
  return (
    <figure className="diagram">
      <div className="schema" style={{aspectRatio: `452 / ${height}`}}>
        <svg viewBox={`0 0 452 ${height}`} aria-hidden="true">
          <defs>
            <marker id={arrow} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">
              <path d="M1 0 7 4 1 8" fill="none" stroke="#b3b3b3"/>
            </marker>
          </defs>
          {links.map(([a,b]) => {
            const from = points[a], to = points[b];
            const dx = Math.sign(to.x-from.x), dy = Math.sign(to.y-from.y);
            const path = dx && dy
              ? `M${from.x} ${from.y + 23}v18H${to.x}V${to.y-25}`
              : `M${from.x + dx*95} ${from.y + dy*23}L${to.x - dx*97} ${to.y - dy*25}`;
            return <path key={b} d={path} fill="none" stroke="#aaa" markerEnd={`url(#${arrow})`} />;
          })}
        </svg>
        {steps.map(([title], i) => {
          const style = { left: points[i].x / 4.52 + "%", top: (points[i].y / height) * 100 + "%" };
          return interactive ?
            <button key={title} style={style} aria-pressed={i === active} onClick={() => select(i)} onFocus={() => select(i)}>{title}</button> :
            <span key={title} style={style}>{title}</span>;
        })}
      </div>
      {interactive && <figcaption aria-live="polite"><span className="mono">0{active + 1} / {steps[active][0]}</span>{steps[active][1]}</figcaption>}
    </figure>
  );
}
