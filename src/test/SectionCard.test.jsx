import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, vi } from "vitest";
import SectionCard from "../components/SectionCard";

const mockSection = {
  id: "test-section",
  title: "Test Section",
  content: {
    title: "Test Content Title",
    description: "Test content description",
    isCompleted: false,
  },
};

const mockOnClick = vi.fn();
const mockOnComplete = vi.fn();

test("renders section card with title", () => {
  render(
    <SectionCard
      section={mockSection}
      isOpen={false}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  expect(screen.getByText("Test Section")).toBeInTheDocument();
});

test("shows content when section is open", () => {
  render(
    <SectionCard
      section={mockSection}
      isOpen={true}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  expect(screen.getByText("Test Content Title")).toBeInTheDocument();
  expect(screen.getByText("Test content description")).toBeInTheDocument();
});

test("hides content when section is closed", () => {
  render(
    <SectionCard
      section={mockSection}
      isOpen={false}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  expect(screen.queryByText("Test Content Title")).not.toBeInTheDocument();
  expect(
    screen.queryByText("Test content description")
  ).not.toBeInTheDocument();
});

test("calls onClick when header is clicked", () => {
  render(
    <SectionCard
      section={mockSection}
      isOpen={false}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  fireEvent.click(screen.getByText("Test Section"));
  expect(mockOnClick).toHaveBeenCalled();
});

test("shows Mark Complete button when section is incomplete", () => {
  render(
    <SectionCard
      section={mockSection}
      isOpen={true}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  expect(screen.getByText("Mark Complete")).toBeInTheDocument();
});

test("shows COMPLETE! status when section is completed", () => {
  const completedSection = {
    ...mockSection,
    content: {
      ...mockSection.content,
      isCompleted: true,
    },
  };

  render(
    <SectionCard
      section={completedSection}
      isOpen={true}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  expect(screen.getByText("COMPLETE!")).toBeInTheDocument();
});

test("calls onComplete when mark complete button is clicked (section open)", () => {
  render(
    <SectionCard
      section={mockSection}
      isOpen={true}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  // Find the mark complete circle button
  const markCompleteText = screen.getByText("Mark Complete");
  const buttonContainer = markCompleteText.nextElementSibling;
  fireEvent.click(buttonContainer);

  expect(mockOnComplete).toHaveBeenCalled();
});

test("does not call onComplete when mark complete button is clicked and section is closed", () => {
  const mockOnCompleteTest = vi.fn();

  render(
    <SectionCard
      section={mockSection}
      isOpen={false}
      onClick={mockOnClick}
      onComplete={mockOnCompleteTest}
    />
  );

  // Find the mark complete circle button
  const markCompleteText = screen.getByText("Mark Complete");
  const buttonContainer = markCompleteText.nextElementSibling;

  // The button should have cursor-not-allowed class when section is closed
  expect(buttonContainer).toHaveClass("cursor-not-allowed");

  // Click should not trigger onComplete because the button has no onClick when closed
  fireEvent.click(buttonContainer);

  // Since the section is closed, the button should not be functional
  expect(mockOnCompleteTest).not.toHaveBeenCalled();
});

test("allows toggling completion status when completed", () => {
  const completedSection = {
    ...mockSection,
    content: {
      ...mockSection.content,
      isCompleted: true,
    },
  };

  render(
    <SectionCard
      section={completedSection}
      isOpen={true}
      onClick={mockOnClick}
      onComplete={mockOnComplete}
    />
  );

  // Find the green checkmark button
  const completeButton = document.querySelector(".bg-green-500");
  fireEvent.click(completeButton);

  expect(mockOnComplete).toHaveBeenCalled();
});
