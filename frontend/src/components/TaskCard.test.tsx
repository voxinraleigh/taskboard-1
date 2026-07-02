import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { TaskCard } from "./TaskCard";
import type { Task } from "@/types/task";

const task: Task = {
  id: "task-1",
  title: "Write tests",
  details: "Cover the task card component",
  completed: false,
  completeBy: "2026-08-15",
};

describe("TaskCard", () => {
  it("renders title, details, and complete-by date", () => {
    render(<TaskCard task={task} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);

    expect(screen.getByText("Write tests")).toBeInTheDocument();
    expect(screen.getByText("Cover the task card component")).toBeInTheDocument();
    expect(screen.getByText(/Complete by/)).toBeInTheDocument();
  });

  it("calls onToggle with the task id when the checkbox is clicked", async () => {
    const onToggle = vi.fn();
    const user = userEvent.setup();
    render(<TaskCard task={task} onToggle={onToggle} onDelete={vi.fn()} onEdit={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /mark task as complete/i }));

    expect(onToggle).toHaveBeenCalledWith("task-1");
  });

  it("calls onDelete with the task id when the delete button is clicked", async () => {
    const onDelete = vi.fn();
    const user = userEvent.setup();
    render(<TaskCard task={task} onToggle={vi.fn()} onDelete={onDelete} onEdit={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /delete task/i }));

    expect(onDelete).toHaveBeenCalledWith("task-1");
  });

  it("shows a strike-through style when the task is completed", () => {
    render(
      <TaskCard
        task={{ ...task, completed: true }}
        onToggle={vi.fn()}
        onDelete={vi.fn()}
        onEdit={vi.fn()}
      />
    );

    expect(screen.getByText("Write tests")).toHaveClass("line-through");
  });

  it("switches to an edit form pre-filled with the task's values when Edit is clicked", async () => {
    const user = userEvent.setup();
    render(<TaskCard task={task} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={vi.fn()} />);

    await user.click(screen.getByRole("button", { name: /edit task/i }));

    expect(screen.getByPlaceholderText("Title")).toHaveValue("Write tests");
    expect(screen.getByPlaceholderText("Details")).toHaveValue(
      "Cover the task card component"
    );
    expect(screen.getByLabelText(/complete by/i)).toHaveValue("2026-08-15");
  });

  it("calls onEdit with the updated values and exits edit mode on save", async () => {
    const onEdit = vi.fn();
    const user = userEvent.setup();
    render(<TaskCard task={task} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />);

    await user.click(screen.getByRole("button", { name: /edit task/i }));
    const titleInput = screen.getByPlaceholderText("Title");
    await user.clear(titleInput);
    await user.type(titleInput, "Write more tests");
    await user.click(screen.getByRole("button", { name: /^save$/i }));

    expect(onEdit).toHaveBeenCalledWith("task-1", {
      title: "Write more tests",
      details: "Cover the task card component",
      completeBy: "2026-08-15",
    });
    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(screen.queryByPlaceholderText("Title")).not.toBeInTheDocument();
  });

  it("discards changes and exits edit mode when cancel is clicked", async () => {
    const onEdit = vi.fn();
    const user = userEvent.setup();
    render(<TaskCard task={task} onToggle={vi.fn()} onDelete={vi.fn()} onEdit={onEdit} />);

    await user.click(screen.getByRole("button", { name: /edit task/i }));
    const titleInput = screen.getByPlaceholderText("Title");
    await user.clear(titleInput);
    await user.type(titleInput, "Should not be saved");
    await user.click(screen.getByRole("button", { name: /cancel/i }));

    expect(onEdit).not.toHaveBeenCalled();
    expect(screen.getByText("Write tests")).toBeInTheDocument();
  });
});
