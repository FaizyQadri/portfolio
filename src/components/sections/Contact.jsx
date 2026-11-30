import { lazy, useRef, useState } from "react";
import styled from "styled-components";
import emailjs from "@emailjs/browser";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { Bio } from "../../data/constants";
import useNearViewport from "../../hooks/useNearViewport";
import Section from "../common/Section";
import SafeCanvas from "../common/SafeCanvas";

const EarthCanvas = lazy(() => import("../canvas/Earth"));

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
  align-items: center;
  gap: 32px;
`;

const Side = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

const Globe = styled.div`
  height: 360px;
  @media (pointer: coarse) {
    /* Let touch users scroll the page past the globe. */
    pointer-events: none;
    height: 280px;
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
  box-shadow: rgba(23, 92, 230, 0.1) 0 4px 24px;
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
    border: 1px solid rgba(177, 178, 179, 0.35);
    background: transparent;
    color: ${({ theme }) => theme.text_primary};
    font-size: 16px;
  }
  textarea {
    resize: vertical;
  }
  input:focus,
  textarea:focus {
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
  background: ${({ theme }) => theme.gradient};
  color: #fff;
  font-size: 17px;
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
  const [globeRef, showGlobe] = useNearViewport();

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
      subtitle="Feel free to reach out to me for any questions or opportunities!"
    >
      <Layout>
        <Side>
          <Globe ref={globeRef} aria-hidden="true">
            {showGlobe && (
              <SafeCanvas>
                <EarthCanvas />
              </SafeCanvas>
            )}
          </Globe>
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
          <h3>Email Me 🚀</h3>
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
