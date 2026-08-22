import React, { useEffect, useState } from "react";

const roles = [
  "Full Stack Software Engineer",
  "Backend Engineer — Node.js & PostgreSQL",
  "React & React Native Developer",
  "Cloud & DevOps Engineer — AWS & CI/CD",
  "API & Integration Engineer",
];

function Type() {
  const [activeRole, setActiveRole] = useState(0);
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let transitionTimer;
    const changeRole = window.setInterval(() => {
      setIsVisible(false);

      transitionTimer = window.setTimeout(() => {
        setActiveRole((currentRole) => (currentRole + 1) % roles.length);
        setIsVisible(true);
      }, 220);
    }, 2400);

    return () => {
      window.clearInterval(changeRole);
      window.clearTimeout(transitionTimer);
    };
  }, []);

  return (
    <div className="role-rotator">
      <span className="role-rotator-label">OPEN TO</span>
      <span
        className={`role-rotator-text ${isVisible ? "is-visible" : "is-hidden"}`}
        aria-live="polite"
      >
        {roles[activeRole]}
      </span>
    </div>
  );
}

export default Type;
