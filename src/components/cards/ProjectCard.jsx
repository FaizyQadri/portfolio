import styled from "styled-components";
import { FaArrowRight, FaGooglePlay } from "react-icons/fa6";

const Card = styled.article`
  width: 100%;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  border-radius: 16px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: 0 0 12px 4px rgba(0, 0, 0, 0.35);
  transition: transform 0.3s, border-color 0.3s;
  &:hover {
    transform: translateY(-8px);
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Preview = styled.div`
  height: 190px;
  padding: 18px 16px 0;
  display: flex;
  justify-content: center;
  gap: 10px;
  overflow: hidden;
  background: linear-gradient(180deg, #1a1b22 0%, #121318 100%);
  img {
    width: 30%;
    height: auto;
    align-self: flex-start;
    border-radius: 10px;
    box-shadow: 0 8px 20px rgba(0, 0, 0, 0.5);
  }
  img:nth-child(2) {
    margin-top: -8px;
  }
`;

const Body = styled.div`
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px 20px 20px;
`;

const Head = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  img {
    width: 48px;
    height: 48px;
    border-radius: 12px;
    background: #fff;
    object-fit: cover;
  }
  h3 {
    font-size: 17px;
    font-weight: 600;
    line-height: 1.35;
  }
  p {
    font-size: 12px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const Description = styled.p`
  font-size: 14px;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  li {
    padding: 2px 10px;
    border-radius: 10px;
    background: rgba(139, 127, 232, 0.12);
    color: ${({ theme }) => theme.primaryLight};
    font-size: 12px;
  }
`;

const Actions = styled.div`
  margin-top: auto;
  padding-top: 6px;
  display: flex;
  gap: 10px;
`;

const Action = styled.button`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 10px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.primary};
  background: ${({ theme, $solid }) => ($solid ? theme.primary : "transparent")};
  color: ${({ $solid }) => ($solid ? "#0b0c10" : "#ededef")};
  font-size: 13.5px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
`;

const ProjectCard = ({ project, onOpen }) => (
  <Card>
    <Preview aria-hidden="true">
      {project.screenshots.slice(0, 3).map((src) => (
        <img
          key={src}
          src={src}
          alt=""
          loading="lazy"
          referrerPolicy="no-referrer"
        />
      ))}
    </Preview>
    <Body>
      <Head>
        <img
          src={project.icon}
          alt=""
          width="48"
          height="48"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        <div>
          <h3>{project.title}</h3>
          <p>{project.date}</p>
        </div>
      </Head>
      <Description>{project.description}</Description>
      <Tags>
        {project.tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </Tags>
      <Actions>
        <Action
          $solid
          type="button"
          onClick={() => onOpen(project)}
          aria-label={`View ${project.title} details`}
        >
          Details <FaArrowRight aria-hidden="true" />
        </Action>
        <Action
          as="a"
          href={project.playStore}
          target="_blank"
          rel="noreferrer"
          aria-label={`${project.title} on Google Play`}
        >
          <FaGooglePlay aria-hidden="true" /> Play Store
        </Action>
      </Actions>
    </Body>
  </Card>
);

export default ProjectCard;
