import { describe, expect, it } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { Board } from "./Board";
import { dummyTasks } from "@/lib/dummy-tasks";

describe("Board", () => {
  it("renders the 3 seeded dummy tasks", () => {
    render(<Board />);
    const cards = screen.getAllByTestId("task-card");
    expect(cards).toHaveLength(3);
    dummyTasks.forEach((task) => {
      expect(screen.getByText(task.title)).toBeInTheDocument();
    });
  });

  it("adds a task through the add-card form", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getByRole("button", { name: /add a card/i }));
    await user.type(screen.getByPlaceholderText("Title"), "Ship the feature");
    await user.type(screen.getByLabelText(/complete by/i), "2026-09-10");
    await user.click(screen.getByRole("button", { name: /^add card$/i }));

    expect(screen.getAllByTestId("task-card")).toHaveLength(4);
    expect(screen.getByText("Ship the feature")).toBeInTheDocument();
  });

  it("deletes a task when its delete button is clicked", async () => {
    const user = userEvent.setup();
    render(<Board />);

    const deleteButtons = screen.getAllByRole("button", { name: /delete task/i });
    await user.click(deleteButtons[0]);

    expect(screen.getAllByTestId("task-card")).toHaveLength(2);
  });

  it("edits a task through its edit form and shows the updated values", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getAllByRole("button", { name: /edit task/i })[0]);

    const titleInput = screen.getByPlaceholderText("Title");
    await user.clear(titleInput);
    await user.type(titleInput, "Renamed task");
    await user.click(screen.getByRole("button", { name: /^save$/i }));

    expect(screen.getByText("Renamed task")).toBeInTheDocument();
    expect(screen.getAllByTestId("task-card")).toHaveLength(3);
  });

  it("sorts cards alphabetically by title when 'Title' is clicked", async () => {
    const user = userEvent.setup();
    render(<Board />);

    await user.click(screen.getByRole("button", { name: "Title" }));

    const titles = screen.getAllByTestId("task-card").map((card) =>
      card.querySelector("h3")?.textContent
    );
    expect(titles).toEqual([...titles].sort((a, b) => (a ?? "").localeCompare(b ?? "")));
  });
});
