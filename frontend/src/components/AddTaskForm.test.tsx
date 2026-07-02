import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { AddTaskForm } from "./AddTaskForm";

describe("AddTaskForm", () => {
  it("shows an 'Add a card' trigger by default", () => {
    render(<AddTaskForm onAdd={vi.fn()} />);
    expect(screen.getByRole("button", { name: /add a card/i })).toBeInTheDocument();
  });

  it("opens the form and submits a new task", async () => {
    const onAdd = vi.fn();
    const user = userEvent.setup();
    render(<AddTaskForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: /add a card/i }));
    await user.type(screen.getByPlaceholderText("Title"), "New task");
    await user.type(screen.getByPlaceholderText("Details"), "Task details");
    await user.type(screen.getByLabelText(/complete by/i), "2026-09-01");
    await user.click(screen.getByRole("button", { name: /^add card$/i }));

    expect(onAdd).toHaveBeenCalledWith({
      title: "New task",
      details: "Task details",
      completeBy: "2026-09-01",
    });
  });

  it("does not submit when the title is empty", async () => {
    const onAdd = vi.fn();
    const user = userEvent.setup();
    render(<AddTaskForm onAdd={onAdd} />);

    await user.click(screen.getByRole("button", { name: /add a card/i }));
    await user.type(screen.getByLabelText(/complete by/i), "2026-09-01");
    await user.click(screen.getByRole("button", { name: /^add card$/i }));

    expect(onAdd).not.toHaveBeenCalled();
  });

  it("closes the form when cancel is clicked", async () => {
    const user = userEvent.setup();
    render(<AddTaskForm onAdd={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /add a card/i }));
    await user.click(screen.getByRole("button", { name: /cancel/i }));

    expect(screen.getByRole("button", { name: /add a card/i })).toBeInTheDocument();
  });
});
