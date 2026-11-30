import styled, { keyframes } from "styled-components";
import { FaDownload, FaEnvelope, FaLocationDot } from "react-icons/fa6";
import { Bio, projects, stats } from "../../data/constants";
import useTypewriter from "../../hooks/useTypewriter";

// Movement only: the text must stay readable even if animations are paused.
const rise = keyframes`
  from { transform: translateY(18px); }
  to { transform: none; }
`;

const blink = keyframes`
  50% { opacity: 0; }
`;

const float = keyframes`
  50% { transform: translateY(-10px); }
`;

const Container = styled.section`
  padding: 56px 20px 24px;
  @media (max-width: 640px) {
    padding: 32px 16px 8px;
  }
`;

const Inner = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto;
  align-items: center;
  gap: 48px;
  animation: ${rise} 0.6s ease-out both;
  @media (max-width: 860px) {
    grid-template-columns: minmax(0, 1fr);
    justify-items: center;
    text-align: center;
  }
`;

const Location = styled.p`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 14px;
  font-size: 14px;
  color: ${({ theme }) => theme.primaryLight};
`;

const Title = styled.h1`
  font-size: clamp(36px, 7vw, 58px);
  font-weight: 700;
  line-height: 1.15;
  span {
    display: block;
  }
`;

const Role = styled.p`
  min-height: 1.6em;
  margin: 10px 0 16px;
  font-size: clamp(19px, 3.6vw, 30px);
  font-weight: 600;
  color: ${({ theme }) => theme.primaryLight};
`;

const Cursor = styled.span`
  margin-left: 2px;
  animation: ${blink} 1s step-end infinite;
`;

const Description = styled.p`
  max-width: 580px;
  font-size: clamp(15px, 2.2vw, 18px);
  line-height: 1.75;
  color: ${({ theme }) => theme.text_secondary};
`;

const Actions = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  margin-top: 30px;
  @media (max-width: 860px) {
    justify-content: center;
  }
`;

const Button = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  min-width: 180px;
  padding: 14px 26px;
  border-radius: 50px;
  border: 1px solid ${({ theme }) => theme.primary};
  background: ${({ theme, $solid }) => ($solid ? theme.gradient : "transparent")};
  color: #fff;
  font-weight: 600;
  text-decoration: none;
  transition: transform 0.2s;
  &:hover {
    transform: translateY(-3px);
  }
`;

const Phone = styled.div`
  width: 280px;
  padding: 12px;
  border-radius: 44px;
  background: #15152a;
  border: 1px solid ${({ theme }) => theme.border};
  box-shadow: 0 30px 80px rgba(133, 76, 230, 0.3);
  animation: ${float} 6s ease-in-out infinite;
`;

const Screen = styled.div`
  position: relative;
  min-height: 450px;
  padding: 44px 14px 20px;
  border-radius: 34px;
  background: linear-gradient(165deg, #1d1145 0%, #0c0c1f 60%, #240b3a 100%);
  display: flex;
  flex-direction: column;
  text-align: center;
  &::before {
    content: "";
    position: absolute;
    top: 12px;
    left: 50%;
    width: 90px;
    height: 20px;
    border-radius: 20px;
    background: #05050c;
    transform: translateX(-50%);
  }
`;

const ScreenTitle = styled.p`
  margin-bottom: 22px;
  font-size: 15px;
  font-weight: 600;
`;

const AppGrid = styled.ul`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 18px 8px;
`;

const AppButton = styled.button`
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  background: none;
  border: 0;
  color: ${({ theme }) => theme.text_primary};
  font-size: 11px;
  line-height: 1.3;
  cursor: pointer;
  img {
    width: 58px;
    height: 58px;
    border-radius: 15px;
    background: #fff;
    object-fit: cover;
    transition: transform 0.2s;
  }
  &:hover img {
    transform: scale(1.1);
  }
`;

const ScreenHint = styled.p`
  margin-top: auto;
  padding-top: 24px;
  font-size: 12px;
  color: ${({ theme }) => theme.text_secondary};
`;

const Stats = styled.ul`
  max-width: 1100px;
  margin: 56px auto 0;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  @media (max-width: 760px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
    margin-top: 40px;
  }
`;

const Stat = styled.li`
  padding: 20px 16px;
  border-radius: 16px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  text-align: center;
  strong {
    display: block;
    font-size: clamp(26px, 4vw, 34px);
    color: ${({ theme }) => theme.primaryLight};
  }
  span {
    font-size: 13px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const Hero = ({ onOpenProject }) => {
  const role = useTypewriter(Bio.roles);

  return (
    <Container id="about" aria-labelledby="hero-title">
      <Inner>
        <div>
          <Location>
            <FaLocationDot aria-hidden="true" /> {Bio.location}
          </Location>
          <Title id="hero-title">
            Hi, I am <span>{Bio.name}</span>
          </Title>
          <Role aria-label={Bio.roles.join(", ")}>
            <span aria-hidden="true">
              {role}
              <Cursor>|</Cursor>
            </span>
          </Role>
          <Description>{Bio.description}</Description>
          <Actions>
            <Button $solid href={Bio.resume} target="_blank" rel="noreferrer">
              <FaDownload aria-hidden="true" /> View Resume
            </Button>
            <Button href="#contact">
              <FaEnvelope aria-hidden="true" /> Contact Me
            </Button>
          </Actions>
        </div>

        <Phone>
          <Screen>
            <ScreenTitle>Apps I have worked on</ScreenTitle>
            <AppGrid>
              {projects.map((project) => (
                <li key={project.id}>
                  <AppButton
                    type="button"
                    onClick={() => onOpenProject(project)}
                    aria-label={`Open ${project.title} details`}
                  >
                    <img
                      src={project.icon}
                      alt=""
                      width="58"
                      height="58"
                      referrerPolicy="no-referrer"
                    />
                    {project.shortTitle}
                  </AppButton>
                </li>
              ))}
            </AppGrid>
            <ScreenHint>Tap an app to see what I built</ScreenHint>
          </Screen>
        </Phone>
      </Inner>

      <Stats>
        {stats.map((stat) => (
          <Stat key={stat.label}>
            <strong>{stat.value}</strong>
            <span>{stat.label}</span>
          </Stat>
        ))}
      </Stats>
    </Container>
  );
};

export default Hero;
