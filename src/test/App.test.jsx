import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import App from "../App";

test("renders the main app component", () => {
  render(<App />);

  // Check that the main discipleship program content is rendered
  expect(screen.getByText(/We're so glad you're here!/)).toBeInTheDocument();
  expect(
    screen.getByText(
      /We hope you'll join us for this special discipleship program/
    )
  ).toBeInTheDocument();
});

test("renders the header with logo", () => {
  render(<App />);

  // Check for the header elements (multiple logos due to responsive design)
  const logos = screen.getAllByRole("img", { name: /The Whole Church Logo/i });
  expect(logos.length).toBeGreaterThan(0);
});

test("renders all section cards", () => {
  render(<App />);

  // Check that all main sections are present
  expect(screen.getByText("Click Here to Start")).toBeInTheDocument();
  expect(screen.getByText("Download")).toBeInTheDocument();
  expect(screen.getByText("Reflect")).toBeInTheDocument();
  expect(screen.getByText("Next Steps")).toBeInTheDocument();
});
