import { useState } from "react";
import styled, { ThemeProvider } from "styled-components";
import { darkTheme } from "./utils/Themes";
import Navbar from "./components/Navbar";
import Hero from "./components/sections/Hero";
import Skills from "./components/sections/Skills";
import Experience from "./components/sections/Experience";
import Projects from "./components/sections/Projects";
import Education from "./components/sections/Education";
import Contact from "./components/sections/Contact";
import Footer from "./components/sections/Footer";
import ProjectDetails from "./components/Dialog/ProjectDetails";

const SkipLink = styled.a`
  position: absolute;
  left: 16px;
  top: -60px;
  z-index: 100;
  padding: 10px 16px;
  border-radius: 8px;
  background: ${({ theme }) => theme.primary};
  color: #fff;
  &:focus {
    top: 12px;
  }
`;

const Main = styled.main`
  position: relative;
  z-index: 1;
`;

function App() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <ThemeProvider theme={darkTheme}>
      <SkipLink href="#main">Skip to content</SkipLink>
      <Navbar />
      <Main id="main">
        <Hero onOpenProject={setActiveProject} />
        <Skills />
        <Experience />
        <Projects onOpenProject={setActiveProject} />
        <Education />
        <Contact />
      </Main>
      <Footer />
      {activeProject && (
        <ProjectDetails
          project={activeProject}
          onClose={() => setActiveProject(null)}
        />
      )}
    </ThemeProvider>
  );
}

export default App;
