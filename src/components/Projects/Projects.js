import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import {
  FiBell,
  FiCloud,
  FiCode,
  FiCreditCard,
  FiGift,
  FiLayers,
} from "react-icons/fi";
import Particle from "../Particle";

const projectWork = [
  {
    icon: FiLayers,
    label: "Featured product",
    title: "SuperFi",
    description:
      "A UK-based fintech platform developed end to end across customer experiences, mobile applications, backend services, data, and cloud infrastructure.",
    technologies: ["React", "Node.js", "PostgreSQL", "AWS"],
  },
  {
    icon: FiCreditCard,
    label: "Fintech integrations",
    title: "Open Banking & Payments",
    description:
      "Backend integration work supporting Open Banking experiences and payment flows, with an emphasis on dependable APIs and secure product architecture.",
    technologies: ["Node.js", "Express", "REST APIs", "PostgreSQL"],
  },
  {
    icon: FiGift,
    label: "Third-party integration",
    title: "Voucher Experiences",
    description:
      "Product and integration work around Tillo-powered voucher systems, connecting external services to a cohesive customer experience.",
    technologies: ["Tillo", "Node.js", "React", "API Integration"],
  },
  {
    icon: FiBell,
    label: "Engagement systems",
    title: "Notifications & Data Features",
    description:
      "Real-time notification and data-driven product features built across the application stack, including work with Firebase and AI-assisted capabilities.",
    technologies: ["Firebase", "PostgreSQL", "AI"],
  },
  {
    icon: FiCloud,
    label: "Cloud & DevOps",
    title: "Production Infrastructure",
    description:
      "AWS infrastructure and delivery workflows covering EC2 and RDS, load balancing, WAF security, GitLab CI/CD pipelines, and PM2 process management.",
    technologies: ["AWS", "GitLab CI/CD", "ALB", "WAF", "PM2"],
  },
  {
    icon: FiCode,
    label: "Engineering practice",
    title: "Full-stack Product Delivery",
    description:
      "End-to-end engineering across web, mobile, backend, integrations, production support, and the practical work required to keep live products reliable.",
    technologies: ["JavaScript", "Redux", "Express", "React"],
  },
];

const experience = [
  {
    period: "2024 - Present",
    role: "Full-stack Developer",
    company: "Independent",
  },
  {
    period: "2021 - 2024",
    role: "Full-stack Developer",
    company: "Acquaint Softtech",
  },
  {
    period: "2020 - 2021",
    role: "Node.js Developer",
    company: "XongoLab Technologies",
  },
  { period: "2020", role: "Node.js Developer", company: "DOT Infotech" },
  { period: "2019", role: "Junior Engineer", company: "Kevin Technologies" },
  {
    period: "2015 - 2016",
    role: "Engineering Intern",
    company: "Forbes Marshall",
  },
];

function Projects() {
  return (
    <Container fluid className="project-section">
      <Particle />
      <Container className="projects-container">
        <header className="projects-hero">
          <span className="projects-eyebrow">SELECTED ENGINEERING WORK</span>
          <h1 className="project-heading">
            Products built for the{" "}
            <strong className="purple">real world.</strong>
          </h1>
          <p>
            A view of the systems, integrations, and product experiences I have
            worked on across full-stack engineering and DevOps.
          </p>
        </header>

        <section aria-labelledby="featured-work-heading">
          <div className="projects-section-heading">
            <span>01</span>
            <h2 id="featured-work-heading">Featured work</h2>
          </div>
          <Row className="projects-grid">
            {projectWork.map((project, index) => {
              const Icon = project.icon;
              return (
                <Col lg={4} md={6} key={project.title}>
                  <article
                    className={`work-card ${index === 0 ? "work-card-featured" : ""}`}
                  >
                    <div className="work-card-topline">
                      <span className="work-card-icon">
                        <Icon />
                      </span>
                      <span className="work-card-number">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <span className="work-card-label">{project.label}</span>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul
                      className="work-card-tags"
                      aria-label={`${project.title} technologies`}
                    >
                      {project.technologies.map((technology) => (
                        <li key={technology}>{technology}</li>
                      ))}
                    </ul>
                  </article>
                </Col>
              );
            })}
          </Row>
        </section>

        <section
          className="experience-section"
          aria-labelledby="journey-heading"
        >
          <div className="projects-section-heading">
            <span>02</span>
            <h2 id="journey-heading">Engineering journey</h2>
          </div>
          <div className="experience-list">
            {experience.map((item) => (
              <div
                className="experience-row"
                key={`${item.company}-${item.period}`}
              >
                <span className="experience-period">{item.period}</span>
                <strong>{item.role}</strong>
                <span>{item.company}</span>
              </div>
            ))}
          </div>
        </section>

        <p className="projects-note">
          This page highlights public, non-confidential work. Additional project
          details and case studies can be shared where appropriate.
        </p>
      </Container>
    </Container>
  );
}

export default Projects;
