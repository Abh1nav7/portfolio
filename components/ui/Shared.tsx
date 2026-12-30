import Image from "next/image";
import { ArrowUpRight, Download, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { publicPath } from "@/lib/site";

export function Insignia() {
  return <Image src={publicPath("/icon.svg")} alt="" width={54} height={38} unoptimized />;
}

export function ResumeLink() {
  if (!profile.resume) return null;
  return <a className="resume link" href={profile.resume} download><Download size={16} />Download résumé</a>;
}

export function Socials() {
  return (
    <div className="socials flex items-center">
      <a href={profile.github} className="link"><Github size={17} />GitHub<ArrowUpRight size={13}/></a>
      <a href={profile.linkedin} className="link"><Linkedin size={17} />LinkedIn<ArrowUpRight size={13}/></a>
    </div>
  );
}

export function Chapter({ number, name, title, subtitle }: {
  number: string; name: string; title: string; subtitle?: string;
}) {
  return (
    <header className="chapter-heading">
      <p className="label">{number} <span>/</span> {name}</p>
      <h2 className="display">{title}<em>.</em></h2>
      {subtitle && <p className="subtitle">{subtitle}</p>}
    </header>
  );
}
