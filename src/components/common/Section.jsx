import styled from "styled-components";

const Container = styled.section`
  padding: 72px 20px 24px;
  @media (max-width: 640px) {
    padding: 48px 16px 16px;
  }
`;

const Inner = styled.div`
  width: 100%;
  max-width: 1100px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  align-items: center;
`;

const Title = styled.h2`
  font-size: clamp(32px, 6vw, 48px);
  font-weight: 600;
  text-align: center;
  line-height: 1.2;
`;

const Subtitle = styled.p`
  margin: 12px 0 36px;
  max-width: 640px;
  text-align: center;
  font-size: clamp(15px, 2.4vw, 18px);
  color: ${({ theme }) => theme.text_secondary};
`;

const Section = ({ id, title, subtitle, children }) => (
  <Container id={id} aria-labelledby={`${id}-title`}>
    <Inner>
      <Title id={`${id}-title`}>{title}</Title>
      <Subtitle>{subtitle}</Subtitle>
      {children}
    </Inner>
  </Container>
);

export default Section;
