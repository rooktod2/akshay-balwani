import React from "react";
import { otherWork } from "../../data/profile";
import { CaseStudy, Contact, Section, Timeline } from "../shared/Blocks";

function Projects() {
  return (
    <main id="main" className="page">
      <header className="page-head wrap">
        <h1>Work</h1>
        <p>
          Systems I have designed, built and kept running. Client and employer
          code is private, so this page describes the work rather than linking
          to it. I'm happy to walk through any of it on a call.
        </p>
      </header>

      <Section id="superfi" title="SuperFi, in full">
        <CaseStudy />
      </Section>

      <Section id="more" title="Other work">
        <div className="mini-grid">
          {otherWork.map((w) => (
            <article className="mini" key={w.title}>
              <h3>{w.title}</h3>
              <p>{w.text}</p>
            </article>
          ))}
        </div>
      </Section>

      <Section id="journey" title="Every role so far">
        <Timeline />
      </Section>

      <Contact />
    </main>
  );
}

export default Projects;
