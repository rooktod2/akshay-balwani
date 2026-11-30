import React from "react";
import portrait from "../../Assets/akshay_avatar.jpg";
import { education, profile } from "../../data/profile";
import { Contact, Section, Skills } from "../shared/Blocks";

function About() {
  return (
    <main id="main" className="page">
      <header className="page-head wrap about-head">
        <div>
          <h1>About</h1>
          <p>
            I'm {profile.name}, a full stack engineer from {profile.location}. I
            started on Node.js APIs in 2019 and have spent most of my career on
            the backend: payments, financial data, databases and the AWS
            infrastructure underneath them.
          </p>
          <p>
            At SuperFi I was the founding engineer on a UK fintech, which meant
            owning everything from the payment flows to production uptime.
            Before that, at Acquaint Softtech, I grew from developer to leading
            a team of 6–7 engineers.
          </p>
        </div>
        <img
          className="about-photo"
          src={portrait}
          alt="Portrait of Akshay Balwani"
          width="260"
          height="260"
        />
      </header>

      <Section id="how" title="How I work">
        <ul className="principles">
          <li>
            <h3>Reliability first</h3>
            <p>
              Real-money systems leave no room for "mostly works". I put
              validation, edge cases and safeguards in early.
            </p>
          </li>
          <li>
            <h3>Own it end to end</h3>
            <p>
              I'm comfortable across frontend, backend and infrastructure, and
              I'd rather fix a production issue myself than hand it off.
            </p>
          </li>
          <li>
            <h3>Close to product</h3>
            <p>
              I've worked directly with product on system design and roadmap
              decisions, not just the tickets that come out of them.
            </p>
          </li>
          <li>
            <h3>AI in the toolbox</h3>
            <p>
              I use ChatGPT, Copilot and Claude for research, debugging,
              documentation and refactoring, and review what they produce.
            </p>
          </li>
        </ul>
      </Section>

      <Section id="skills" title="Skills">
        <Skills />
      </Section>

      <Section id="education" title="Education">
        <ul className="edu">
          {education.map((e) => (
            <li key={e.degree}>
              <h3>{e.degree}</h3>
              <p>
                {e.school}, {e.period}
              </p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="outside" title="Outside work">
        <p className="plain">
          Games, long walks with my dog, travel and finding new music.
        </p>
      </Section>

      <Contact />
    </main>
  );
}

export default About;
