import { useMemo, useState } from "react";
import {
  domainTiles,
  foundationalTracks,
  proofProjects,
  skillTiles,
} from "../data/skills";

type ActiveSelection =
  | { kind: "project"; id: string }
  | { kind: "domain"; id: string }
  | { kind: "skill"; id: string }
  | null;

export function SkillsSection() {
  const [pinned, setPinned] = useState<ActiveSelection>(null);
  const [hovered, setHovered] = useState<ActiveSelection>(null);
  const [showTable, setShowTable] = useState(false);

  const active = hovered ?? pinned;

  const activeProject = useMemo(
    () => (active?.kind === "project" ? proofProjects.find((p) => p.id === active.id) ?? null : null),
    [active],
  );

  const activeDomain = useMemo(
    () => (active?.kind === "domain" ? domainTiles.find((d) => d.id === active.id) ?? null : null),
    [active],
  );

  const activeSkill = useMemo(
    () => (active?.kind === "skill" ? skillTiles.find((s) => s.id === active.id) ?? null : null),
    [active],
  );

  const togglePin = (next: Exclude<ActiveSelection, null>) => {
    setPinned((prev) =>
      prev && prev.kind === next.kind && prev.id === next.id ? null : next,
    );
  };

  const isProjectLit = (projectId: string) => {
    if (!active) return false;
    if (active.kind === "project") return active.id === projectId;
    if (active.kind === "domain") return activeDomain?.projects.includes(projectId) ?? false;
    if (active.kind === "skill") return activeSkill?.projects.includes(projectId) ?? false;
    return false;
  };

  const isProjectDimmed = (projectId: string) => {
    if (!active) return false;
    return !isProjectLit(projectId);
  };

  const isDomainLit = (domainId: string, projects: string[]) => {
    if (!active) return true;
    if (active.kind === "domain") return active.id === domainId;
    if (active.kind === "project") return projects.includes(active.id);
    if (active.kind === "skill") return activeSkill?.domain === domainTiles.find((d) => d.id === domainId)?.label;
    return true;
  };

  const isSkillLit = (skillId: string, domainLabel: string, projects: string[]) => {
    if (!active) return true;
    if (active.kind === "skill") return active.id === skillId;
    if (active.kind === "project") return projects.includes(active.id);
    if (active.kind === "domain") return activeDomain?.label === domainLabel;
    return true;
  };

  const noteText = useMemo(() => {
    if (activeProject) {
      const count = skillTiles.filter((s) => s.projects.includes(activeProject.id)).length;
      return `${activeProject.name.toUpperCase()} · ${count} SKILLS`;
    }
    if (activeSkill) {
      const count = activeSkill.projects.length;
      return `${activeSkill.label.toUpperCase()} · ${count} ${count === 1 ? "PROJECT" : "PROJECTS"}`;
    }
    if (activeDomain) {
      const count = activeDomain.projects.length;
      return `${activeDomain.label.toUpperCase()} · ${count} PROJECTS`;
    }
    return "POINT AT A PROJECT";
  }, [activeProject, activeSkill, activeDomain]);

  return (
    <section className="skills-proof-section" id="skills" aria-labelledby="skills-proof-heading">
      <div className="hero-container skills-proof-inner">
        <div className="skills-proof-header">
          <div className="skills-proof-copy">
            <h2 id="skills-proof-heading" className="skills-proof-title">
              Every skill, with proof
            </h2>
            <p className="skills-proof-sub">
              No self-rated skill bars here. Choose a project to see the skills behind it, or a skill to see exactly where I used it.
            </p>
          </div>

          <div className="skills-note-wrap">
            <div className={`sticky-note skills-sticky-note${active ? " is-engaged" : ""}`} aria-live="polite">
              <span className="sticky-pin" aria-hidden="true" />
              <span>{noteText}</span>
            </div>
            {pinned ? (
              <button
                type="button"
                className="skills-clear-btn"
                onClick={() => setPinned(null)}
              >
                Clear selection ✕
              </button>
            ) : null}
          </div>
        </div>

        {/* Project Filter Pills */}
        <div className="skills-project-bar" role="group" aria-label="Filter skills by project">
          {proofProjects.map((project) => {
            const lit = isProjectLit(project.id);
            const dimmed = isProjectDimmed(project.id);
            const isPinned = pinned?.kind === "project" && pinned.id === project.id;
            return (
              <button
                key={project.id}
                type="button"
                aria-pressed={isPinned}
                className={`skills-proj-pill${lit ? " is-lit" : ""}${dimmed ? " is-dimmed" : ""}`}
                onMouseEnter={() => setHovered({ kind: "project", id: project.id })}
                onMouseLeave={() => setHovered(null)}
                onFocus={() => setHovered({ kind: "project", id: project.id })}
                onBlur={() => setHovered(null)}
                onClick={() => togglePin({ kind: "project", id: project.id })}
                title={project.role}
              >
                {project.name}
              </button>
            );
          })}
        </div>

        {/* Perforated Interactive Pegboard */}
        <div className="pegboard" role="region" aria-label="Interactive skills pegboard">
          {/* Row 1: Core Domains */}
          <div className="pegboard-domains">
            {domainTiles.map((domain) => {
              const lit = isDomainLit(domain.id, domain.projects);
              const isSelected = active?.kind === "domain" && active.id === domain.id;
              return (
                <button
                  key={domain.id}
                  type="button"
                  className={`peg-tile peg-tile--domain${lit ? " is-lit" : " is-dimmed"}${isSelected ? " is-selected" : ""}`}
                  onMouseEnter={() => setHovered({ kind: "domain", id: domain.id })}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered({ kind: "domain", id: domain.id })}
                  onBlur={() => setHovered(null)}
                  onClick={() => togglePin({ kind: "domain", id: domain.id })}
                >
                  <span className={`peg-pin peg-pin--${domain.pinColor}`} aria-hidden="true" />
                  <span className="peg-label">{domain.label}</span>
                  <span className="peg-count">×{domain.projects.length}</span>
                </button>
              );
            })}
          </div>

          {/* Lower Rows: Verified Skill Plaques */}
          <div className="pegboard-skills">
            {skillTiles.map((skill) => {
              const lit = isSkillLit(skill.id, skill.domain, skill.projects);
              const isSelected = active?.kind === "skill" && active.id === skill.id;
              return (
                <button
                  key={skill.id}
                  type="button"
                  className={`peg-tile peg-tile--skill${lit ? " is-lit" : " is-dimmed"}${isSelected ? " is-selected" : ""}`}
                  onMouseEnter={() => setHovered({ kind: "skill", id: skill.id })}
                  onMouseLeave={() => setHovered(null)}
                  onFocus={() => setHovered({ kind: "skill", id: skill.id })}
                  onBlur={() => setHovered(null)}
                  onClick={() => togglePin({ kind: "skill", id: skill.id })}
                >
                  <span className={`peg-pin peg-pin--${skill.pinColor}`} aria-hidden="true" />
                  <span className="peg-label">{skill.label}</span>
                  {skill.projects.length > 1 ? (
                    <span className="peg-count">×{skill.projects.length}</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        {/* Show As A Table Toggle */}
        <div className="skills-table-toggle-row">
          <button
            type="button"
            className="skills-table-toggle"
            aria-expanded={showTable}
            onClick={() => setShowTable((prev) => !prev)}
          >
            <span aria-hidden="true">{showTable ? "▾" : "▸"}</span>
            <span>{showTable ? "HIDE TABLE" : "SHOW AS A TABLE"}</span>
          </button>

          <span className="skills-legend">
            <span><i className="legend-dot legend-dot--applied" /> Applied in shipped projects</span>
            <span><i className="legend-dot legend-dot--foundational" /> CS &amp; systems foundation</span>
          </span>
        </div>

        {showTable ? (
          <div className="skills-table-panel">
            <div className="skills-table-wrap">
              <table className="skills-table">
                <thead>
                  <tr>
                    <th>Domain</th>
                    <th>Skills</th>
                    <th>Project Proof</th>
                  </tr>
                </thead>
                <tbody>
                  {domainTiles.map((domain) => {
                    const domainSkills = skillTiles.filter((s) => s.domain === domain.label);
                    const projectNames = domain.projects
                      .map((pid) => proofProjects.find((p) => p.id === pid)?.name)
                      .filter(Boolean)
                      .join(", ");
                    return (
                      <tr key={domain.id}>
                        <td className="table-domain">{domain.label}</td>
                        <td className="table-skills">
                          {domainSkills.map((s) => s.label).join(" · ")}
                        </td>
                        <td className="table-proof">{projectNames}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="skills-foundational-strip">
              <span className="foundational-eyebrow">FOUNDATIONAL KNOWLEDGE &amp; COURSEWORK</span>
              <div className="foundational-grid">
                {foundationalTracks.map((track) => (
                  <div className="foundational-card" key={track.group}>
                    <strong>{track.group}</strong>
                    <p>{track.items.join(" · ")}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
