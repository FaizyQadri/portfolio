import { useEffect, useRef } from "react";
import styled from "styled-components";
import { FaGooglePlay, FaXmark } from "react-icons/fa6";

const Dialog = styled.dialog`
  width: min(820px, calc(100% - 24px));
  max-height: calc(100dvh - 32px);
  margin: auto;
  padding: 0;
  overflow-y: auto;
  border: 1px solid ${({ theme }) => theme.border};
  border-radius: 18px;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  &::backdrop {
    background: rgba(0, 0, 0, 0.72);
    backdrop-filter: blur(3px);
  }
`;

const Content = styled.div`
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 18px;
`;

const Head = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  img {
    width: 60px;
    height: 60px;
    border-radius: 14px;
    background: #fff;
    object-fit: cover;
  }
  h2 {
    font-size: clamp(19px, 3.5vw, 26px);
    line-height: 1.3;
  }
  p {
    font-size: 13px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const Close = styled.button`
  margin-left: auto;
  align-self: flex-start;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 0;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.08);
  color: inherit;
  font-size: 18px;
  cursor: pointer;
`;

const Screenshots = styled.ul`
  flex-shrink: 0;
  display: flex;
  gap: 14px;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  padding-bottom: 10px;
  li {
    flex: 0 0 auto;
    scroll-snap-align: start;
  }
  img {
    height: 360px;
    width: auto;
    max-width: none;
    border-radius: 12px;
    background: #1c1d23;
  }
`;

const Highlights = styled.ul`
  list-style: disc;
  padding-left: 18px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14.5px;
  color: rgba(242, 243, 244, 0.85);
`;

const Tags = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  li {
    padding: 4px 12px;
    border-radius: 8px;
    background: rgba(139, 127, 232, 0.12);
    color: ${({ theme }) => theme.primaryLight};
    font-size: 13px;
  }
`;

const StoreLink = styled.a`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 13px;
  border-radius: 10px;
  background: ${({ theme }) => theme.primary};
  color: #0b0c10;
  font-weight: 600;
  text-decoration: none;
`;

const ProjectDetails = ({ project, onClose }) => {
  const ref = useRef(null);

  useEffect(() => {
    const dialog = ref.current;
    if (dialog.open) return;
    if (dialog.showModal) dialog.showModal();
    else dialog.setAttribute("open", "");
  }, []);

  return (
    <Dialog
      ref={ref}
      aria-labelledby="project-dialog-title"
      onClose={onClose}
      onCancel={onClose}
      onClick={(event) => event.target === ref.current && onClose()}
    >
      <Content>
        <Head>
          <img src={project.icon} alt="" referrerPolicy="no-referrer" />
          <div>
            <h2 id="project-dialog-title">{project.title}</h2>
            <p>
              {[project.company, project.date].filter(Boolean).join(" · ")}
            </p>
          </div>
          <Close type="button" onClick={onClose} aria-label="Close">
            <FaXmark />
          </Close>
        </Head>
        <p>{project.description}</p>
        <Screenshots tabIndex={0} aria-label="App screenshots">
          {project.screenshots.map((src, index) => (
            <li key={src}>
              <img
                src={src}
                alt={`${project.title} screenshot ${index + 1}`}
                loading="lazy"
                referrerPolicy="no-referrer"
              />
            </li>
          ))}
        </Screenshots>
        <Highlights>
          {project.highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </Highlights>
        <Tags>
          {project.tags.map((tag) => (
            <li key={tag}>{tag}</li>
          ))}
        </Tags>
        <StoreLink href={project.playStore} target="_blank" rel="noreferrer">
          <FaGooglePlay aria-hidden="true" /> View on Google Play
        </StoreLink>
      </Content>
    </Dialog>
  );
};

export default ProjectDetails;
