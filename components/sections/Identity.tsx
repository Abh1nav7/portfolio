import Image from "next/image";
import { ArrowDown, ArrowDownRight } from "lucide-react";
import { art, profile } from "@/data/profile";
import { Wordmark } from "@/components/ui/Wordmark";
import { ResumeLink } from "@/components/ui/ResumeLink";
import { Socials } from "@/components/ui/Shared";

export function Identity() {
  return (
    <section id="identity" className="hero" aria-label="Identity">
      <div className="hero-frame">
        <picture className="hero-art">
          <source media="(prefers-reduced-motion: reduce)" srcSet={art.heroStill} />
          <Image src={art.hero} alt="" width={1920} height={990} loading="eager" fetchPriority="high" unoptimized />
        </picture>
      </div>
      <div className="hero-copy">
        <Wordmark />
        <p className="tagline">AI. Software. Experimentation.</p>
        <p className="bio">{profile.bio}</p>
        <p className="motto">Whatever it takes</p>
        <div className="actions flex items-center">
          <a className="primary" href="#work">Explore my work <ArrowDownRight size={18}/></a>
          <ResumeLink />
        </div>
      </div>
      <div className="hero-base flex items-center justify-between">
        <Socials />
        <a className="scroll link" href="#work">Scroll <ArrowDown size={15} /></a>
        <a className="counter" href="#work" aria-label="Chapter 1 of 6, go to Selected work">
          01 <span className="track" /> <span>06</span>
        </a>
      </div>
    </section>
  );
}
