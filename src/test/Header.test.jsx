import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import Header from "../components/Header";

test("renders header with logo", () => {
  render(<Header />);

  // Check for the logo images (there are multiple due to responsive design)
  const logos = screen.getAllByRole("img", { name: /The Whole Church Logo/i });
  expect(logos.length).toBeGreaterThan(0);
  expect(logos[0]).toHaveAttribute(
    "src",
    expect.stringContaining("1QTR_wholechurch_logo.png")
  );
});

test("renders call-to-action text", () => {
  render(<Header />);

  // Check for the main call-to-action text (split across lines)
  expect(screen.getByText(/CLICK HERE TO ORDER/)).toBeInTheDocument();
  expect(screen.getByText(/YOUR FREE GUIDE/)).toBeInTheDocument();
});

test("has proper styling classes", () => {
  render(<Header />);

  // Check that main container has proper background
  const container = document.querySelector(".bg-gray-100");
  expect(container).toBeInTheDocument();
});

test("renders order information", () => {
  render(<Header />);

  // Check for order-related text
  expect(screen.getByText(/CLICK HERE TO ORDER/)).toBeInTheDocument();
  expect(screen.getByText(/YOUR FREE GUIDE/)).toBeInTheDocument();
});

test("renders main heading", () => {
  render(<Header />);

  // Check for main heading text
  expect(screen.getByText(/Find Your Place in the/)).toBeInTheDocument();
  expect(screen.getByText(/Story of God's People/)).toBeInTheDocument();
});
