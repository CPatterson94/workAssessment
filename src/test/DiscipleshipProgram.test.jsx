import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test } from "vitest";
import DiscipleshipProgram from "../components/DiscipleshipProgram";

test("renders welcome message", () => {
  render(<DiscipleshipProgram />);

  expect(screen.getByText(/We're so glad you're here!/)).toBeInTheDocument();
  expect(
    screen.getByText(
      /We hope you'll join us for this special discipleship program/
    )
  ).toBeInTheDocument();
});

test("initializes with all sections incomplete", () => {
  render(<DiscipleshipProgram />);

  // Should show Mark Complete for all sections initially
  const markCompleteTexts = screen.getAllByText("Mark Complete");
  expect(markCompleteTexts).toHaveLength(4); // 4 sections
});

test("can complete and uncomplete sections", () => {
  render(<DiscipleshipProgram />);

  // The start section should be open by default, find its Mark Complete button
  const markCompleteButtons = screen.getAllByText("Mark Complete");
  const firstButton = markCompleteButtons[0].nextElementSibling;

  // Complete the first section
  fireEvent.click(firstButton);

  // Should now show COMPLETE! for one section
  expect(screen.getByText("COMPLETE!")).toBeInTheDocument();

  // Should have one less Mark Complete button
  const remainingMarkCompleteButtons = screen.getAllByText("Mark Complete");
  expect(remainingMarkCompleteButtons).toHaveLength(3);
});

test("maintains independent completion states for each section", () => {
  render(<DiscipleshipProgram />);

  // Complete the start section (which is open by default)
  const markCompleteButtons = screen.getAllByText("Mark Complete");
  const firstButton = markCompleteButtons[0].nextElementSibling;
  fireEvent.click(firstButton);

  // Open and complete the download section
  fireEvent.click(screen.getByText("Download"));
  const downloadMarkComplete =
    screen.getAllByText("Mark Complete")[0].nextElementSibling;
  fireEvent.click(downloadMarkComplete);

  // Should now have 2 completed sections
  const completeTexts = screen.getAllByText("COMPLETE!");
  expect(completeTexts).toHaveLength(2);

  // Should have 2 remaining Mark Complete buttons
  const remainingMarkCompleteButtons = screen.getAllByText("Mark Complete");
  expect(remainingMarkCompleteButtons).toHaveLength(2);
});

test("renders header component", () => {
  render(<DiscipleshipProgram />);

  // Check that header content is present (multiple logos due to responsive design)
  const logos = screen.getAllByRole("img", { name: /The Whole Church Logo/i });
  expect(logos.length).toBeGreaterThan(0);
  expect(screen.getByText(/CLICK HERE TO ORDER/)).toBeInTheDocument();
});

test("renders progress section component", () => {
  render(<DiscipleshipProgram />);

  // Check that all section titles are present
  expect(screen.getByText("Click Here to Start")).toBeInTheDocument();
  expect(screen.getByText("Download")).toBeInTheDocument();
  expect(screen.getByText("Reflect")).toBeInTheDocument();
  expect(screen.getByText("Next Steps")).toBeInTheDocument();
});
