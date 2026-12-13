import { useEffect, useState } from "react";
import styled from "styled-components";
import { FaBars, FaGithub, FaXmark } from "react-icons/fa6";
import { Bio, sections } from "../data/constants";
import useActiveSection from "../hooks/useActiveSection";

const sectionIds = sections.map((section) => section.id);
const BREAKPOINT = 900;

const Header = styled.header`
  position: sticky;
  top: 0;
  z-index: 20;
  background: rgba(11, 12, 16, 0.8);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-bottom: 1px solid rgba(255, 255, 255, 0.06);
`;

const Bar = styled.div`
  max-width: 1200px;
  height: 72px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
`;

const Logo = styled.a`
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 18px;
  font-weight: 600;
  text-decoration: none;
  white-space: nowrap;
  img {
    width: 34px;
    height: 34px;
  }
  span span {
    color: ${({ theme }) => theme.primaryLight};
  }
`;

const Links = styled.ul`
  display: flex;
  gap: 28px;
  @media (max-width: ${BREAKPOINT}px) {
    display: none;
  }
`;

const NavLink = styled.a`
  position: relative;
  font-weight: 500;
  font-size: 15px;
  text-decoration: none;
  color: ${({ theme, $active }) =>
    $active ? theme.primaryLight : theme.text_primary};
  transition: color 0.2s;
  &:hover {
    color: ${({ theme }) => theme.primaryLight};
  }
`;

const GithubButton = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 8px 18px;
  border: 1px solid ${({ theme }) => theme.primary};
  border-radius: 20px;
  color: ${({ theme }) => theme.primaryLight};
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  transition: background 0.2s, color 0.2s;
  &:hover {
    background: ${({ theme }) => theme.primary};
    color: #fff;
  }
`;

const DesktopOnly = styled.div`
  @media (max-width: ${BREAKPOINT}px) {
    display: none;
  }
`;

const MenuButton = styled.button`
  display: none;
  width: 44px;
  height: 44px;
  align-items: center;
  justify-content: center;
  background: none;
  border: 0;
  color: ${({ theme }) => theme.text_primary};
  font-size: 22px;
  cursor: pointer;
  @media (max-width: ${BREAKPOINT}px) {
    display: flex;
  }
`;

const MobileMenu = styled.div`
  display: none;
  @media (max-width: ${BREAKPOINT}px) {
    display: flex;
  }
  position: absolute;
  top: 72px;
  left: 0;
  right: 0;
  flex-direction: column;
  align-items: flex-start;
  gap: 18px;
  padding: 20px 24px 28px;
  background: #121318;
  border-radius: 0 0 20px 20px;
  box-shadow: 0 16px 32px rgba(0, 0, 0, 0.45);
  ul {
    display: flex;
    flex-direction: column;
    gap: 16px;
    width: 100%;
  }
  a {
    display: inline-flex;
  }
`;

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const active = useActiveSection(sectionIds);
  const close = () => setIsOpen(false);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => event.key === "Escape" && setIsOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  const links = sections.map(({ id, label }) => (
    <li key={id}>
      <NavLink
        href={`#${id}`}
        onClick={close}
        $active={active === id}
        aria-current={active === id ? "true" : undefined}
      >
        {label}
      </NavLink>
    </li>
  ));

  const github = (
    <GithubButton href={Bio.github} target="_blank" rel="noreferrer">
      <FaGithub aria-hidden="true" /> GitHub Profile
    </GithubButton>
  );

  return (
    <Header>
      <Bar as="nav" aria-label="Main">
        <Logo href="#about" onClick={close} aria-label={`${Bio.name}, home`}>
          <img
            src={`${process.env.PUBLIC_URL}/favicon.svg`}
            alt=""
            width="34"
            height="34"
          />
          <span>
            faizan<span>.</span>ansari
          </span>
        </Logo>
        <Links>{links}</Links>
        <DesktopOnly>{github}</DesktopOnly>
        <MenuButton
          type="button"
          onClick={() => setIsOpen((open) => !open)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <FaXmark /> : <FaBars />}
        </MenuButton>
      </Bar>
      {isOpen && (
        <MobileMenu>
          <ul>{links}</ul>
          {github}
        </MobileMenu>
      )}
    </Header>
  );
};

export default Navbar;
