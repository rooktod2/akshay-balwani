import React from "react";
import { Link } from "react-router-dom";
import { FiMapPin } from "react-icons/fi";
import portrait from "../../Assets/akshay_avatar.jpg";
import { profile } from "../../data/profile";
import {
  CaseStudy,
  Contact,
  Ledger,
  PrimaryActions,
  Section,
  Skills,
  Timeline,
} from "../shared/Blocks";

function Home() {
  return (
    <main id="main">
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-text">
            <p className="hero-name">
              {profile.name}, {profile.title.toLowerCase()}
            </p>
            <h1 id="hero-title">{profile.headline}</h1>
            <p className="hero-intro">{profile.intro}</p>
            <PrimaryActions />
            <p className="hero-status">
              <span className="dot" aria-hidden="true" />
              {profile.availability}
            </p>
          </div>
          <figure className="hero-photo">
            <img
              src={portrait}
              alt="Portrait of Akshay Balwani"
              width="420"
              height="420"
            />
            <figcaption>
              <FiMapPin aria-hidden="true" /> {profile.location},{" "}
              {profile.timezone}
            </figcaption>
          </figure>
        </div>
      </section>

      <Section
        id="record"
        title="Track record"
        intro="The numbers behind the last two roles."
        className="section-tight"
      >
        <Ledger />
      </Section>

      <Section
        id="work"
        title="Featured work"
        intro="A fintech platform I built as the founding engineer, from the first commit to thousands of users."
      >
        <CaseStudy compact />
      </Section>

      <Section id="experience" title="Experience">
        <Timeline />
        <p className="after-note">
          Education: MS in Electrical Engineering, Cleveland State University.{" "}
          <Link className="text-link" to="/about">
            More about me
          </Link>
        </p>
      </Section>

      <Section
        id="skills"
        title="What I work with"
        intro="Strongest in backend systems, databases and the infrastructure that keeps them running."
      >
        <Skills />
      </Section>

      <Contact />
    </main>
  );
}

export default Home;
