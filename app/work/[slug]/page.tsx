import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { Diagram } from "@/components/projects/Diagram";
import { ProjectLinks } from "@/components/projects/ProjectLinks";
import { projects } from "@/data/projects";
import { art } from "@/data/profile";
import { publicPath, site } from "@/lib/site";

type Props = { params: Promise<{slug: string}> };
export const dynamicParams = false;
export const generateStaticParams = () => projects.map(({slug}) => ({slug}));

export async function generateMetadata({params}: Props): Promise<Metadata> {
  const {slug} = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  return {
    title: project.name,
    description: project.description,
    alternates: {canonical: new URL(`work/${slug}/`, site).href},
    openGraph: {
      title: project.name + " — Abhinav Dadwal",
      description: project.description,
      images: [new URL(project.screenshot ? publicPath(project.screenshot.src) : art.katana, site)],
    },
  };
}

export default async function CaseStudy({ params }: Props) {
  const {slug} = await params;
  const project = projects.find(p => p.slug === slug);
  if (!project) notFound();
  const index = projects.indexOf(project);
  const next = projects[(index + 1) % projects.length];
  return (
    <main className="case" id="main">
      <Link className="link" href="/#work"><ArrowLeft size={16}/>Selected work</Link>
      <article>
        <header>
          <p className="label">0{index+1} <span>/</span> {project.category}</p>
          <h1 className="project-title">{project.name}<em>.</em></h1>
          <p className="mono">{project.timeline}</p>
          <p className="overview">{project.description}</p>
          <ProjectLinks project={project}/>
        </header>
        {project.screenshot && <Image {...project.screenshot} src={publicPath(project.screenshot.src)} alt={project.screenshot.alt}/>}
        <div className="case-grid">
          <div>
            {[
              ["The problem", project.problem], ["Implementation", project.implementation],
              ["Engineering decisions", project.decisions], ["Results", project.results],
              ["Technology stack", project.stack.join(" · ")],
            ].map(([heading, text]) => (
              <section className="case-part" key={heading}><h2>{heading}</h2><p>{text}</p></section>
            ))}
          </div>
          <aside>
            <h2 className="mono">{project.slug === "stress-ml" ? "Model pipeline" : "Technical architecture"}</h2>
            <p>Select a stage to explore the system.</p>
            <Diagram project={project} interactive/>
          </aside>
        </div>
      </article>
      <Link className="next-project flex items-center justify-between gap-4" href={`/work/${next.slug}`}>
        <span><span className="mono block">Next project</span>{next.name}</span><ArrowRight size={36}/>
      </Link>
    </main>
  );
}
