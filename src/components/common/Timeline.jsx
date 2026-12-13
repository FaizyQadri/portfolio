import styled from "styled-components";

export const Timeline = styled.ol`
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
`;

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
