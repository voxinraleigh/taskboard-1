import { describe, expect, it, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { SortControls } from "./SortControls";

describe("SortControls", () => {
  it("renders a button for each sort field", () => {
    render(<SortControls onSort={vi.fn()} />);
    expect(screen.getByRole("button", { name: "Complete by" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Status" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: "Title" })).toBeInTheDocument();
  });

  it("calls onSort with the selected field", async () => {
    const onSort = vi.fn();
    const user = userEvent.setup();
    render(<SortControls onSort={onSort} />);

    await user.click(screen.getByRole("button", { name: "Title" }));
    expect(onSort).toHaveBeenCalledWith("title");

    await user.click(screen.getByRole("button", { name: "Status" }));
    expect(onSort).toHaveBeenCalledWith("status");

    await user.click(screen.getByRole("button", { name: "Complete by" }));
    expect(onSort).toHaveBeenCalledWith("completeBy");
  });
});
