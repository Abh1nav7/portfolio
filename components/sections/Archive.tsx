"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { projects } from "@/data/projects";
import { Chapter } from "@/components/ui/Shared";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { Diagram } from "@/components/projects/Diagram";

function Preview({ index }: { index: number }) {
  const project = projects[index];
  const shot = project.screenshot;
  return (
    <div className="preview panel-in">
      <div className="mono">Fig. 0{index+1} / {project.name}</div>
      {shot ? <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height}/> : <Diagram project={project}/>}
    </div>
  );
}

export function Archive() {
  const [current, setCurrent] = useState(0);
  const list = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!list.current) return;
    const rows = Array.from(list.current.querySelectorAll("article"));

    function syncPreview() {
      const line = window.innerHeight / 3;
      const index = rows.findIndex(row => row.getBoundingClientRect().bottom > line);
      setCurrent(index === -1 ? rows.length - 1 : index);
    }

    syncPreview();
    window.addEventListener("scroll", syncPreview, { passive: true });
    window.addEventListener("resize", syncPreview);
    return () => {
      window.removeEventListener("scroll", syncPreview);
      window.removeEventListener("resize", syncPreview);
    };
  }, []);

  return (
    <section className="chapter archive" id="work" aria-label="Archive">
      <Chapter number="02" name="Archive" title="Selected work" subtitle="Ideas translated into working systems."/>
      <div className="work-list">
        <div ref={list}>
          {projects.map((project, i) => (
            <article key={project.slug} data-active={current === i} onFocus={() => setCurrent(i)}
              onPointerMove={event => {
                // Scrolling a row under a stationary pointer must not override the preview.
                if (event.pointerType === "mouse" && (event.movementX || event.movementY)) setCurrent(i);
              }}>
              <p className="mono">0{i+1} / {project.category}</p>
              <h3><Link href={`/work/${project.slug}`}>{project.name} <ArrowUpRight/></Link></h3>
              <p className="mono">{project.timeline}</p>
              <p className="description">{project.description}</p>
              <p className="stack">{project.stack.join(" · ")}</p>
              <div className="small-preview"><Preview index={i}/></div>
              <div className="flex flex-wrap items-center justify-between gap-x-5">
                <Link href={`/work/${project.slug}`} className="link">Case study <ArrowUpRight size={16}/></Link>
                <ProjectLinks project={project}/>
              </div>
            </article>
          ))}
        </div>
        <aside className="big-preview" aria-label="Project preview"><Preview index={current} key={current}/></aside>
      </div>
    </section>
  );
}
