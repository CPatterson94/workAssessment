import { render, screen, fireEvent } from "@testing-library/react";
import { expect, test, describe } from "vitest";
import App from "../App";

describe("Integration Tests - Full User Flow", () => {
  test("user can complete the full discipleship program flow", () => {
    render(<App />);

    // 1. User sees welcome message
    expect(screen.getByText(/We're so glad you're here!/)).toBeInTheDocument();

    // 2. First section (Start) should be open by default
    expect(
      screen.getByText("January: Who and What Are We?")
    ).toBeInTheDocument();

    // 3. User can complete the first section
    const markCompleteButtons = screen.getAllByText("Mark Complete");
    const firstButton = markCompleteButtons[0].nextElementSibling;
    fireEvent.click(firstButton);
    expect(screen.getByText("COMPLETE!")).toBeInTheDocument();

    // 4. User can open and complete the download section
    fireEvent.click(screen.getByText("Download"));
    expect(screen.getByText("My Spiritual Family Tree")).toBeInTheDocument();

    const downloadMarkComplete =
      screen.getAllByText("Mark Complete")[0].nextElementSibling;
    fireEvent.click(downloadMarkComplete);

    // Should now have 2 completed sections
    expect(screen.getAllByText("COMPLETE!")).toHaveLength(2);

    // 5. User can open and complete the reflect section
    fireEvent.click(screen.getByText("Reflect"));
    expect(screen.getByText(/Let.*s Pray/)).toBeInTheDocument();

    const reflectMarkComplete =
      screen.getAllByText("Mark Complete")[0].nextElementSibling;
    fireEvent.click(reflectMarkComplete);

    // Should now have 3 completed sections
    expect(screen.getAllByText("COMPLETE!")).toHaveLength(3);

    // 6. User can complete the final section
    fireEvent.click(screen.getByText("Next Steps"));
    expect(screen.getByText("Great Job!")).toBeInTheDocument();

    const nextStepsMarkComplete =
      screen.getAllByText("Mark Complete")[0].nextElementSibling;
    fireEvent.click(nextStepsMarkComplete);

    // All sections should now be completed
    expect(screen.getAllByText("COMPLETE!")).toHaveLength(4);
    expect(screen.queryByText("Mark Complete")).not.toBeInTheDocument();
  });

  test("user can toggle sections open and closed", () => {
    render(<App />);

    // Start section is open by default
    expect(
      screen.getByText("January: Who and What Are We?")
    ).toBeInTheDocument();

    // Click start section to close it
    fireEvent.click(screen.getByText("Click Here to Start"));
    expect(
      screen.queryByText("January: Who and What Are We?")
    ).not.toBeInTheDocument();

    // Open download section
    fireEvent.click(screen.getByText("Download"));
    expect(screen.getByText("My Spiritual Family Tree")).toBeInTheDocument();

    // Close download section
    fireEvent.click(screen.getByText("Download"));
    expect(
      screen.queryByText("My Spiritual Family Tree")
    ).not.toBeInTheDocument();
  });

  test("user can uncomplete sections by clicking the green checkmark", () => {
    render(<App />);

    // Complete the start section first
    const markCompleteButtons = screen.getAllByText("Mark Complete");
    const firstButton = markCompleteButtons[0].nextElementSibling;
    fireEvent.click(firstButton);

    // Should show COMPLETE!
    expect(screen.getByText("COMPLETE!")).toBeInTheDocument();

    // Click the green checkmark to uncomplete
    const greenCheckmark = document.querySelector(".bg-green-500");
    fireEvent.click(greenCheckmark);

    // Should go back to Mark Complete state
    expect(screen.queryByText("COMPLETE!")).not.toBeInTheDocument();
    expect(screen.getAllByText("Mark Complete")).toHaveLength(4); // All 4 sections should show Mark Complete
  });

  test("mark complete button is only functional when section is open", () => {
    render(<App />);

    // Verify the start section is open initially
    expect(
      screen.getByText("January: Who and What Are We?")
    ).toBeInTheDocument();

    // Click the mark complete button for the open section
    const markCompleteButtons = screen.getAllByText("Mark Complete");
    const buttonContainer = markCompleteButtons[0].nextElementSibling;
    fireEvent.click(buttonContainer);

    // Should now be completed
    expect(screen.getByText("COMPLETE!")).toBeInTheDocument();

    // Close the section
    fireEvent.click(screen.getByText("Click Here to Start"));

    // Content should be hidden
    expect(
      screen.queryByText("January: Who and What Are We?")
    ).not.toBeInTheDocument();

    // Open the section again - it should still be completed
    fireEvent.click(screen.getByText("Click Here to Start"));
    expect(screen.getByText("COMPLETE!")).toBeInTheDocument();
  });
});
