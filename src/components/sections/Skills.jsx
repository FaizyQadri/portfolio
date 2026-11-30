import styled from "styled-components";
import { domains, skills } from "../../data/constants";
import Section from "../common/Section";

const Grid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 320px), 1fr));
  gap: 24px;
`;

const Group = styled.div`
  padding: 24px 20px;
  border-radius: 16px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: rgba(23, 92, 230, 0.15) 0 4px 24px;
  transition: transform 0.25s, border-color 0.25s;
  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.primary};
  }
`;

const GroupTitle = styled.h3`
  margin-bottom: 18px;
  font-size: 20px;
  font-weight: 600;
  text-align: center;
`;

const List = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 10px;
`;

const Item = styled.li`
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 12px;
  border-radius: 10px;
  border: 1px solid rgba(242, 243, 244, 0.22);
  font-size: 13.5px;
  svg {
    flex-shrink: 0;
    font-size: 17px;
  }
`;

const Domains = styled.div`
  margin-top: 36px;
  text-align: center;
  h3 {
    margin-bottom: 14px;
    font-size: 18px;
    font-weight: 600;
  }
`;

const Domain = styled.li`
  padding: 6px 16px;
  border-radius: 30px;
  background: rgba(133, 76, 230, 0.18);
  color: ${({ theme }) => theme.primaryLight};
  font-size: 13.5px;
`;

const Skills = () => (
  <Section
    id="skills"
    title="Skills"
    subtitle="The tools and technologies I have been using over the past 4+ years."
  >
    <Grid>
      {skills.map((group) => (
        <Group key={group.title}>
          <GroupTitle>{group.title}</GroupTitle>
          <List>
            {group.skills.map(({ name, icon: Icon, color }) => (
              <Item key={name}>
                <Icon aria-hidden="true" color={color || "#B18CFF"} />
                {name}
              </Item>
            ))}
          </List>
        </Group>
      ))}
    </Grid>
    <Domains>
      <h3>Domains I have worked in</h3>
      <List>
        {domains.map((domain) => (
          <Domain key={domain}>{domain}</Domain>
        ))}
      </List>
    </Domains>
  </Section>
);

export default Skills;
