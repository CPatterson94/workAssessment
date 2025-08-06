import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import ProgressSection from "../components/ProgressSection";

const mockCompletedSections = {
  start: false,
  download: false,
  reflect: false,
  nextSteps: false,
};

const mockOnSectionComplete = vi.fn();

test("renders all section cards", () => {
  render(
    <ProgressSection
      completedSections={mockCompletedSections}
      onSectionComplete={mockOnSectionComplete}
    />
  );

  // Check that all sections are rendered
  expect(screen.getByText("Click Here to Start")).toBeInTheDocument();
  expect(screen.getByText("Download")).toBeInTheDocument();
  expect(screen.getByText("Reflect")).toBeInTheDocument();
  expect(screen.getByText("Next Steps")).toBeInTheDocument();
});

test("expands section when clicked", () => {
  render(
    <ProgressSection
      completedSections={mockCompletedSections}
      onSectionComplete={mockOnSectionComplete}
    />
  );

  // Initially, the "start" section should be open by default
  expect(screen.getByText("January: Who and What Are We?")).toBeInTheDocument();

  // Click on Download section
  fireEvent.click(screen.getByText("Download"));

  // Download section content should now be visible
  expect(screen.getByText("My Spiritual Family Tree")).toBeInTheDocument();
});

test("handles section completion", () => {
  render(
    <ProgressSection
      completedSections={mockCompletedSections}
      onSectionComplete={mockOnSectionComplete}
    />
  );

  // The start section is open by default, find the Mark Complete button
  const markCompleteButtons = screen.getAllByText("Mark Complete");

  // Click the first mark complete button (for the start section)
  const firstButton = markCompleteButtons[0].nextElementSibling;
  fireEvent.click(firstButton);

  // Verify the callback was called
  expect(mockOnSectionComplete).toHaveBeenCalledWith("start");
});

test("shows completed status when section is completed", () => {
  const completedSections = {
    start: true,
    download: false,
    reflect: false,
    nextSteps: false,
  };

  render(
    <ProgressSection
      completedSections={completedSections}
      onSectionComplete={mockOnSectionComplete}
    />
  );

  // Should show COMPLETE! text for completed section
  expect(screen.getByText("COMPLETE!")).toBeInTheDocument();
});

test("renders separator lines between sections", () => {
  render(
    <ProgressSection
      completedSections={mockCompletedSections}
      onSectionComplete={mockOnSectionComplete}
    />
  );

  // Check for separator elements (blue lines) - should be exactly 3 separators for 4 sections
  const separators = document.querySelectorAll(".h-0\\.5.bg-blue-900\\/90");
  expect(separators).toHaveLength(3); // Should have 3 separators for 4 sections
});
