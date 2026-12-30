import { ArrowUpRight, ArrowUp } from "lucide-react";
import { credentials, profile } from "@/data/profile";
import { Chapter, ResumeLink, Socials } from "@/components/ui/Shared";
import { Terminal } from "@/components/ui/Terminal";
import { CopyEmail } from "@/components/ui/CopyEmail";

export function Chronicle() {
  return (
    <section className="chapter split" id="about" aria-label="Education and credentials">
      <Chapter number="04" name="About" title="The chronicle"/>
      <div className="timeline">
        <div>
          <p className="mono">{profile.dates} / {profile.location}</p>
          <h3>{profile.university}</h3>
          <p>{profile.degree}</p>
          <p>{profile.specialization}</p>
          <p className="mono mt-4">CGPA {profile.cgpa}</p>
        </div>
        <div>
          <p className="mono">Microsoft certifications</p>
          <ol>
            {credentials.map(([code, title], i) => (
              <li key={code}><span className="mono">0{i+1}</span><strong>{code}</strong> {title}</li>
            ))}
          </ol>
          <a href={profile.credly} className="link">Credly profile <ArrowUpRight size={15}/></a>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="chapter contact" id="contact" aria-label="Contact">
      <p className="label">06 <span>/</span> Contact</p>
      <h2 className="display">Let’s build<br/>something<em>.</em></h2>
      <div className="email-row flex items-center">
        <a id="email" href={`mailto:${profile.email}`}>{profile.email}</a><CopyEmail/>
      </div>
      <div className="contact-links flex flex-wrap justify-between items-center gap-4"><Socials/><ResumeLink/></div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mono flex flex-wrap items-center justify-between gap-6">
      <div className="flex items-center gap-5"><Terminal/> © {new Date().getFullYear()} {profile.name}</div>
      <p>Designed with intention.<br/>Built with curiosity.</p>
      <a href="#top" className="link">Back to top <ArrowUp size={15}/></a>
    </footer>
  );
}
