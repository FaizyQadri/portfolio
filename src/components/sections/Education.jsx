import styled from "styled-components";
import { education } from "../../data/constants";
import Section from "../common/Section";
import { Timeline, TimelineItem } from "../common/Timeline";

const Text = styled.p`
  margin-top: 14px;
  font-size: 14.5px;
  color: rgba(242, 243, 244, 0.85);
`;

const Education = () => (
  <Section id="education" title="Education" subtitle="My academic background.">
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
    </Timeline>
  </Section>
);

export default Education;
