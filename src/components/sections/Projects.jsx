import { useState } from "react";
import styled from "styled-components";
import { projectFilters, projects } from "../../data/constants";
import Section from "../common/Section";
import ProjectCard from "../cards/ProjectCard";

const Filters = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
  margin-bottom: 32px;
`;

const Filter = styled.button`
  padding: 8px 20px;
  border-radius: 30px;
  border: 1px solid ${({ theme }) => theme.primary};
  background: ${({ theme, $active }) =>
    $active ? theme.primary : "transparent"};
  color: ${({ theme, $active }) => ($active ? "#0b0c10" : theme.primaryLight)};
  font-size: 14px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.2s;
`;

const Grid = styled.ul`
  width: 100%;
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 28px;
  > li {
    display: flex;
    width: min(100%, 340px);
  }
`;

const Projects = ({ onOpenProject }) => {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(
    (project) => filter === "All" || project.category === filter
  );

  return (
    <Section
      id="projects"
      title="Projects"
      subtitle="Production Android and iOS apps I have worked on across fintech, ERP, logistics and consumer products."
    >
      <Filters role="group" aria-label="Filter projects">
        {projectFilters.map((name) => (
          <Filter
            key={name}
            type="button"
            $active={filter === name}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </Filter>
        ))}
      </Filters>
      <Grid>
        {visible.map((project) => (
          <li key={project.id}>
            <ProjectCard project={project} onOpen={onOpenProject} />
          </li>
        ))}
      </Grid>
    </Section>
  );
};

export default Projects;
