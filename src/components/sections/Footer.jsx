import styled from "styled-components";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Bio, sections } from "../../data/constants";

const Container = styled.footer`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 22px;
  padding: 48px 16px 32px;
  border-top: 1px solid rgba(255, 255, 255, 0.06);
`;

const Logo = styled.p`
  font-size: 20px;
  font-weight: 600;
  color: ${({ theme }) => theme.primaryLight};
`;

const Links = styled.ul`
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 28px;
  a {
    text-decoration: none;
    font-size: 15px;
  }
  a:hover {
    color: ${({ theme }) => theme.primaryLight};
  }
`;

const Socials = styled.ul`
  display: flex;
  gap: 16px;
  a {
    width: 44px;
    height: 44px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 50%;
    border: 1px solid ${({ theme }) => theme.border};
    font-size: 19px;
  }
  a:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primaryLight};
  }
`;

const Copyright = styled.p`
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  text-align: center;
`;

const socials = [
  { label: "GitHub", href: Bio.github, Icon: FaGithub },
  { label: "LinkedIn", href: Bio.linkedin, Icon: FaLinkedinIn },
  { label: "Email", href: `mailto:${Bio.email}`, Icon: FaEnvelope },
];

const Footer = () => (
  <Container>
    <Logo>{Bio.name}</Logo>
    <nav aria-label="Footer">
      <Links>
        {sections.map(({ id, label }) => (
          <li key={id}>
            <a href={`#${id}`}>{label}</a>
          </li>
        ))}
      </Links>
    </nav>
    <Socials>
      {socials.map(({ label, href, Icon }) => (
        <li key={label}>
          <a
            href={href}
            aria-label={label}
            target={href.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
          >
            <Icon aria-hidden="true" />
          </a>
        </li>
      ))}
    </Socials>
    <Copyright>
      &copy; {new Date().getFullYear()} {Bio.name}. All rights reserved.
    </Copyright>
  </Container>
);

export default Footer;
