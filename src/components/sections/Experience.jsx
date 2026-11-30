import styled from "styled-components";
import { experiences } from "../../data/constants";
import Section from "../common/Section";
import { Timeline, TimelineItem } from "../common/Timeline";

const Points = styled.ul`
  list-style: disc;
  margin-top: 14px;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14.5px;
  line-height: 1.65;
  color: rgba(242, 243, 244, 0.85);
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
  li {
    padding: 3px 10px;
    border-radius: 8px;
    border: 1px solid rgba(242, 243, 244, 0.22);
    font-size: 12.5px;
  }
`;

const getInitials = (name) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

const Experience = () => (
  <Section
    id="experience"
    title="Experience"
    subtitle="Where I have worked and what I shipped there."
  >
    <Timeline>
      {experiences.map((job) => (
        <TimelineItem
          key={job.company}
          marker={getInitials(job.company)}
          title={job.role}
          subtitle={`${job.company} · ${job.location}`}
          date={job.date}
        >
          <Points>
            {job.desc.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </Points>
          <Tags aria-label="Skills used">
            {job.skills.map((tag) => (
              <li key={tag}>{tag}</li>
            ))}
          </Tags>
        </TimelineItem>
      ))}
    </Timeline>
  </Section>
);

export default Experience;
