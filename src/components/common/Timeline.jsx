import { useEffect, useRef } from "react";
import styled from "styled-components";

const STAGGER_MS = 140;

const List = styled.ol`
  list-style: none;
  width: 100%;
  max-width: 860px;
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 28px;
  &::before {
    content: "";
    position: absolute;
    top: 8px;
    bottom: 8px;
    left: 23px;
    width: 2px;
    background: rgba(255, 255, 255, 0.1);
  }
  @media (max-width: 640px) {
    &::before {
      display: none;
    }
  }

  /* Cards start hidden only once JS has marked them, so nothing is lost
     without JS. Each one rises into place when it scrolls into view. */
  & > li[data-reveal] {
    opacity: 0;
    transform: translateY(32px) scale(0.97);
    transition: opacity 0.6s ease-out,
      transform 0.6s cubic-bezier(0.22, 1, 0.36, 1);
  }
  & > li[data-reveal] > div:first-child {
    transform: scale(0.4);
    transition: transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1);
    transition-delay: inherit;
  }
  & > li[data-reveal="shown"] {
    opacity: 1;
    transform: none;
  }
  & > li[data-reveal="shown"] > div:first-child {
    transform: none;
  }
`;

export const Timeline = ({ children }) => {
  const ref = useRef(null);

  useEffect(() => {
    const list = ref.current;
    const reduced = window.matchMedia?.(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (!list || reduced || !("IntersectionObserver" in window)) return undefined;

    const items = [...list.children];
    items.forEach((item) => item.setAttribute("data-reveal", "hidden"));

    const observer = new IntersectionObserver(
      (entries) => {
        // Cards that appear together still pop in one after another.
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry, order) => {
            entry.target.style.transitionDelay = `${order * STAGGER_MS}ms`;
            entry.target.setAttribute("data-reveal", "shown");
            observer.unobserve(entry.target);
          });
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return <List ref={ref}>{children}</List>;
};

const Row = styled.li`
  display: grid;
  grid-template-columns: 48px minmax(0, 1fr);
  gap: 20px;
  @media (max-width: 640px) {
    grid-template-columns: minmax(0, 1fr);
  }
`;

const Marker = styled.div`
  position: relative;
  z-index: 1;
  width: 48px;
  height: 48px;
  border-radius: 50%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.bgLight};
  border: 1px solid ${({ theme }) => theme.border};
  color: ${({ theme }) => theme.primaryLight};
  font-weight: 700;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    background: #fff;
  }
  @media (max-width: 640px) {
    display: none;
  }
`;

const Card = styled.article`
  padding: 22px;
  border-radius: 14px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
`;

const Head = styled.div`
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px 16px;
  h3 {
    font-size: 18px;
    font-weight: 600;
    line-height: 1.4;
  }
  p {
    font-size: 14px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const DateBadge = styled.span`
  padding: 4px 12px;
  border-radius: 30px;
  background: rgba(139, 127, 232, 0.12);
  color: ${({ theme }) => theme.primaryLight};
  font-size: 12.5px;
  white-space: nowrap;
`;

export const TimelineItem = ({ marker, title, subtitle, date, children }) => (
  <Row>
    <Marker aria-hidden="true">{marker}</Marker>
    <Card>
      <Head>
        <div>
          <h3>{title}</h3>
          <p>{subtitle}</p>
        </div>
        <DateBadge>{date}</DateBadge>
      </Head>
      {children}
    </Card>
  </Row>
);
