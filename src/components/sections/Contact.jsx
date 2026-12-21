import { useRef, useState } from "react";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Bio } from "../../data/constants";
import Section from "../common/Section";

// EmailJS public identifiers (safe to ship in client code).
const EMAILJS = {
  service: "service_tox7kqs",
  template: "template_nv7k7mj",
  publicKey: "SybVGsYS52j2TfLbi",
};

const Layout = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 420px), 1fr));
  align-items: start;
  gap: 40px;
`;

const Side = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Intro = styled.div`
  margin-bottom: 8px;
  h3 {
    font-size: clamp(22px, 3vw, 28px);
    font-weight: 600;
    line-height: 1.3;
  }
  p {
    margin-top: 10px;
    max-width: 420px;
    color: ${({ theme }) => theme.text_secondary};
  }
`;

const DirectLink = styled.a`
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px 18px;
  border-radius: 12px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  text-decoration: none;
  font-size: 15px;
  overflow-wrap: anywhere;
  svg {
    flex-shrink: 0;
    color: ${({ theme }) => theme.primaryLight};
    font-size: 20px;
  }
  &:hover {
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: clamp(20px, 4vw, 32px);
  border-radius: 14px;
  background: ${({ theme }) => theme.surface};
  border: 1px solid ${({ theme }) => theme.border};
  h3 {
    font-size: 22px;
  }
`;

const Label = styled.label`
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 13px;
  color: ${({ theme }) => theme.text_secondary};
  input,
  textarea {
    width: 100%;
    padding: 12px 14px;
    border-radius: 10px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: #0b0c10;
    color: ${({ theme }) => theme.text_primary};
    font-size: 16px;
  }
  textarea {
    resize: vertical;
  }
  input:focus,
  textarea:focus {
    outline: none;
    border-color: ${({ theme }) => theme.primary};
  }
`;

const Honeypot = styled.input`
  position: absolute;
  left: -9999px;
`;

const Submit = styled.button`
  padding: 13px 16px;
  border: 0;
  border-radius: 10px;
  background: ${({ theme }) => theme.primary};
  color: #0b0c10;
  font-size: 16px;
  transition: background 0.2s;
  &:hover:not(:disabled) {
    background: ${({ theme }) => theme.primaryLight};
  }
  font-weight: 600;
  cursor: pointer;
  &:disabled {
    opacity: 0.6;
    cursor: wait;
  }
`;

const Status = styled.p`
  min-height: 1.5em;
  font-size: 14px;
  color: ${({ $error }) => ($error ? "#ff8a8a" : "#7ee2a8")};
`;

const messages = {
  sent: "Message sent. Thank you, I will get back to you soon.",
  error: `Could not send the message. Please email me at ${Bio.email}.`,
};

const Contact = () => {
  const form = useRef(null);
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (event) => {
    event.preventDefault();
    // Bots fill the hidden field; people never see it.
    if (form.current.elements.website.value) return;

    setStatus("sending");
    try {
      await emailjs.sendForm(EMAILJS.service, EMAILJS.template, form.current, {
        publicKey: EMAILJS.publicKey,
      });
      form.current.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <Section
      id="contact"
      title="Contact"
      subtitle="Questions, opportunities or a project in mind? I would like to hear about it."
    >
      <Layout>
        <Side>
          <Intro>
            <h3>Let's build something useful.</h3>
            <p>
              Open to Full Stack and React Native roles. Email is the quickest way
              to reach me.
            </p>
          </Intro>
          <DirectLink href={`mailto:${Bio.email}`}>
            <FaEnvelope aria-hidden="true" /> {Bio.email}
          </DirectLink>
          <DirectLink href={Bio.linkedin} target="_blank" rel="noreferrer">
            <FaLinkedinIn aria-hidden="true" /> Connect on LinkedIn
          </DirectLink>
          <DirectLink href={Bio.github} target="_blank" rel="noreferrer">
            <FaGithub aria-hidden="true" /> See my code on GitHub
          </DirectLink>
        </Side>

        <Form ref={form} onSubmit={handleSubmit}>
          <h3>Send a message</h3>
          <Label>
            Your email
            <input
              name="from_email"
              type="email"
              autoComplete="email"
              required
            />
          </Label>
          <Label>
            Your name
            <input name="from_name" autoComplete="name" required />
          </Label>
          <Label>
            Subject
            <input name="subject" />
          </Label>
          <Label>
            Message
            <textarea name="message" rows={5} required />
          </Label>
          <Honeypot
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
          />
          <Submit type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send"}
          </Submit>
          <Status role="status" $error={status === "error"}>
            {messages[status]}
          </Status>
        </Form>
      </Layout>
    </Section>
  );
};

export default Contact;
