import Image from "next/image";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { profile } from "@/data/profile";
import { publicPath } from "@/lib/site";

export function Insignia() {
  return <Image src={publicPath("/icon.svg")} alt="" width={54} height={38} unoptimized />;
}

export function LeetCodeIcon() {
  return (
    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" aria-hidden="true">
      <path d="M15 2 4.8 12.2a3.6 3.6 0 0 0 0 5.1l3.5 3.5a4 4 0 0 0 5.7 0l2.2-2.2M8.3 8.7a4 4 0 0 1 5.7 0l2.2 2.2M10 14.7h11"/>
    </svg>
  );
}

export function Socials() {
  return (
    <div className="socials flex items-center">
      <a href={profile.github} className="link"><Github size={17} />GitHub<ArrowUpRight size={13}/></a>
      <a href={profile.linkedin} className="link"><Linkedin size={17} />LinkedIn<ArrowUpRight size={13}/></a>
      <a href={profile.leetcode} className="link"><LeetCodeIcon/>LeetCode<ArrowUpRight size={13}/></a>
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
