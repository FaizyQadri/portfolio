import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import emailjs from "@emailjs/browser";
import App from "./App";
import { projects, sections } from "./data/constants";

// WebGL does not exist in jsdom.
jest.mock("./components/canvas/Stars", () => () => null);
jest.mock("./components/canvas/Earth", () => () => null);
jest.mock("@emailjs/browser", () => ({ sendForm: jest.fn() }));

beforeAll(() => {
  window.matchMedia = () => ({ matches: false });
});

test("renders every section the navigation points to", () => {
  const { container } = render(<App />);
  sections.forEach(({ id }) => {
    expect(container.querySelector(`#${id}`)).not.toBeNull();
  });
});

test("filters projects by category", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Fintech" }));
  expect(
    screen.getAllByRole("button", { name: /View .* details/ })
  ).toHaveLength(projects.filter((p) => p.category === "Fintech").length);
});

test("opens and closes project details", () => {
  render(<App />);
  fireEvent.click(
    screen.getByRole("button", { name: `View ${projects[0].title} details` })
  );
  expect(screen.getByRole("dialog")).toBeInTheDocument();
  fireEvent.click(screen.getByRole("button", { name: "Close" }));
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test.each([
  ["resolves", () => Promise.resolve(), /Message sent/],
  ["rejects", () => Promise.reject(new Error("x")), /Could not send/],
])("reports the result when sending %s", async (_, send, message) => {
  emailjs.sendForm.mockImplementation(send);
  render(<App />);
  fireEvent.submit(screen.getByRole("button", { name: "Send" }).closest("form"));
  await waitFor(() =>
    expect(screen.getByRole("status")).toHaveTextContent(message)
  );
});
