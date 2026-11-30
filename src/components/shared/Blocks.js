import React from "react";
import { Link } from "react-router-dom";
import {
  FiDownload,
  FiGithub,
  FiLinkedin,
  FiMail,
  FiTwitter,
} from "react-icons/fi";
import resumePdf from "../../Assets/akshay_balwani.pdf";
import {
  caseStudy,
  experience,
  profile,
  skillGroups,
  trackRecord,
} from "../../data/profile";

export function Section({ id, title, intro, children, className = "" }) {
  return (
    <section
      id={id}
      className={`section ${className}`}
      aria-labelledby={`${id}-title`}
    >
      <div className="wrap">
        <header className="section-head">
          <h2 id={`${id}-title`}>{title}</h2>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </div>
    </section>
  );
}

export function Ledger() {
  return (
    <table className="ledger">
      <caption className="visually-hidden">Track record</caption>
      <tbody>
        {trackRecord.map((row) => (
          <tr key={row.item}>
            <th scope="row">{row.item}</th>
            <td>{row.figure}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function CaseStudy({ compact = false }) {
  const sections = compact
    ? caseStudy.sections.slice(0, 3)
    : caseStudy.sections;
  return (
    <article className="case">
      <div className="case-meta">
        <h3>{caseStudy.name}</h3>
        <p className="case-role">
          {caseStudy.role}, {caseStudy.context}
        </p>
        <p className="case-period">{caseStudy.period}</p>
        <ul className="tags" aria-label="Stack">
          {caseStudy.stack.map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
      <div className="case-body">
        <p className="case-summary">{caseStudy.summary}</p>
        {sections.map((s) => (
          <div className="case-part" key={s.heading}>
            <h4>{s.heading}</h4>
            <ul>
              {s.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
        ))}
        {compact && (
          <Link className="text-link" to="/work">
            Read the full SuperFi write-up
          </Link>
        )}
      </div>
    </article>
  );
}

export function Timeline({ detailedOnly = false }) {
  const rows = detailedOnly ? experience.filter((e) => e.points) : experience;
  return (
    <ol className="timeline">
      {rows.map((job) => (
        <li
          key={`${job.company}-${job.period}`}
          className={job.points ? "is-major" : ""}
        >
          <p className="tl-period">{job.period}</p>
          <div className="tl-body">
            <h3>
              {job.role} <span>at {job.company}</span>
            </h3>
            {job.place && <p className="tl-place">{job.place}</p>}
            {job.points && (
              <ul>
                {job.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

export function Skills() {
  return (
    <div className="skills">
      {skillGroups.map((g) => (
        <div className="skill-group" key={g.name}>
          <h3>{g.name}</h3>
          <ul>
            {g.items.map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function PrimaryActions() {
  return (
    <div className="actions">
      <a className="btn btn-solid" href={`mailto:${profile.email}`}>
        <FiMail aria-hidden="true" /> Email me
      </a>
      <a
        className="btn btn-ghost"
        href={resumePdf}
        download="Akshay-Balwani-CV.pdf"
      >
        <FiDownload aria-hidden="true" /> Download CV
      </a>
    </div>
  );
}

export function SocialLinks() {
  return (
    <ul className="social">
      <li>
        <a href={profile.links.linkedin} target="_blank" rel="noreferrer">
          <FiLinkedin aria-hidden="true" /> LinkedIn
        </a>
      </li>
      <li>
        <a href={profile.links.github} target="_blank" rel="noreferrer">
          <FiGithub aria-hidden="true" /> GitHub
        </a>
      </li>
      <li>
        <a href={profile.links.x} target="_blank" rel="noreferrer">
          <FiTwitter aria-hidden="true" /> X
        </a>
      </li>
    </ul>
  );
}

export function Contact() {
  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="wrap contact-inner">
        <div>
          <h2 id="contact-title">Hiring for a backend or full stack role?</h2>
          <p>
            {profile.availability} I'm based in {profile.location},{" "}
            {profile.timezone}, and have worked day to day with a UK team.
          </p>
        </div>
        <div className="contact-side">
          <a className="contact-email" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <SocialLinks />
        </div>
      </div>
    </section>
  );
}
