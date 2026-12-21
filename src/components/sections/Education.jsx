import styled from "styled-components";
import { certifications, education } from "../../data/constants";
import Section from "../common/Section";
import { Timeline, TimelineItem } from "../common/Timeline";

const Text = styled.p`
  margin-top: 14px;
  font-size: 14.5px;
  color: rgba(242, 243, 244, 0.85);
`;

const Tags = styled.ul`
  margin-top: 14px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  li {
    padding: 5px 12px;
    border-radius: 30px;
    background: rgba(139, 127, 232, 0.12);
    color: ${({ theme }) => theme.primaryLight};
    font-size: 13px;
  }
`;

const CertIcon = certifications.icon;

const Education = () => (
  <Section
    id="education"
    title="Education"
    subtitle="My academic background and certifications."
  >
    <Timeline>
      {education.map((item) => (
        <TimelineItem
          key={item.school}
          marker={<img src={item.img} alt="" />}
          title={item.degree}
          subtitle={item.school}
          date={item.date}
        >
          <Text>{item.desc}</Text>
        </TimelineItem>
      ))}
      <TimelineItem
        marker={<CertIcon size={20} />}
        title="Certifications"
        subtitle={certifications.issuer}
        date={certifications.year}
      >
        <Tags>
          {certifications.items.map((name) => (
            <li key={name}>{name}</li>
          ))}
        </Tags>
      </TimelineItem>
    </Timeline>
  </Section>
);

export default Education;
