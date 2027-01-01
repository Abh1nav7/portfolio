import { Identity } from "@/components/sections/Identity";
import { Arsenal } from "@/components/sections/Arsenal";
import { Archive } from "@/components/sections/Archive";
import { CodingActivity } from "@/components/sections/CodingActivity";
import { Chronicle, Contact } from "@/components/sections/Closing";
import { Motion } from "@/components/animations/Motion";
import { profile } from "@/data/profile";
import { site } from "@/lib/site";

export const metadata = { alternates: { canonical: site.href } };

export default function Home() {
  const person = {
    "@context": "https://schema.org", "@type": "Person", name: profile.name,
    url: site.href, email: profile.email, sameAs: [profile.github, profile.linkedin, profile.leetcode, profile.credly],
    affiliation: { "@type": "CollegeOrUniversity", name: profile.university },
  };
  return (
    <main id="main">
      <Identity/>
      <Archive/>
      <Arsenal/>
      <Chronicle/>
      <CodingActivity/>
      <Contact/>
      <Motion/>
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(person)}}/>
    </main>
  );
}
