import { lazy, useState } from "react";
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
import SafeCanvas from "./components/common/SafeCanvas";

// three.js is large, so the 3D background loads after the page content.
const StarCanvas = lazy(() => import("./components/canvas/Stars"));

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

const Background = styled.div`
  position: fixed;
  inset: 0;
  z-index: 0;
  pointer-events: none;
`;

const Main = styled.main`
  position: relative;
  z-index: 1;
`;

const Tinted = styled.div`
  background: linear-gradient(
      38.73deg,
      rgba(204, 0, 187, 0.12) 0%,
      rgba(201, 32, 184, 0) 50%
    ),
    linear-gradient(
      141.27deg,
      rgba(0, 70, 209, 0) 50%,
      rgba(0, 70, 209, 0.14) 100%
    );
`;

function App() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <ThemeProvider theme={darkTheme}>
      <SkipLink href="#main">Skip to content</SkipLink>
      <Background aria-hidden="true">
        <SafeCanvas>
          <StarCanvas />
        </SafeCanvas>
      </Background>
      <Navbar />
      <Main id="main">
        <Hero onOpenProject={setActiveProject} />
        <Tinted>
          <Skills />
          <Experience />
        </Tinted>
        <Projects onOpenProject={setActiveProject} />
        <Tinted>
          <Education />
          <Contact />
        </Tinted>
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
