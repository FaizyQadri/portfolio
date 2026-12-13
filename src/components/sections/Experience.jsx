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

const Stack = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 10px 12px;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.border};
`;

const StackLabel = styled.span`
  font-size: 11.5px;
  font-weight: 600;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: ${({ theme }) => theme.text_secondary};
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  li {
    padding: 5px 12px;
    border-radius: 999px;
    background: ${({ theme }) => theme.accentSoft};
    border: 1px solid rgba(139, 127, 232, 0.35);
    color: ${({ theme }) => theme.primaryLight};
    font-size: 12.5px;
    font-weight: 500;
    transition: background 0.2s, border-color 0.2s, color 0.2s;
  }
  li:hover {
    background: rgba(139, 127, 232, 0.22);
    border-color: ${({ theme }) => theme.primary};
    color: #fff;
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
          <Stack>
            <StackLabel aria-hidden="true">Tech stack</StackLabel>
            <Tags aria-label="Tech stack">
              {job.skills.map((tag) => (
                <li key={tag}>{tag}</li>
              ))}
            </Tags>
          </Stack>
        </TimelineItem>
      ))}
    </Timeline>
  </Section>
);

export default Experience;
