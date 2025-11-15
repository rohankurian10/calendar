import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import Calendar from "./Calendar";

describe("Calendar Component", () => {
  it("should display the date passed as prop with highlight", () => {
    const testDate = "15/03/2024";
    render(<Calendar date={testDate} />);

    const allDates = screen.getAllByText("15");
    const highlightedDate = allDates.find((el) => el.classList.contains("bg-pink-500"));

    expect(highlightedDate).toBeInTheDocument();
    expect(highlightedDate).toHaveClass("bg-pink-500");
  });

  it("should display March 2024", () => {
    const testDate = "15/03/2024";
    render(<Calendar date={testDate} />);

    expect(screen.getByText("March")).toBeInTheDocument();
    expect(screen.getByText("2024")).toBeInTheDocument();
  });

  it("should display correct number of days for the month", () => {
    const testDate = "10/02/2024";
    render(<Calendar date={testDate} />);
    expect(screen.getByText("29")).toBeInTheDocument();
  });
});
