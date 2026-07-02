import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("/");
});

test("loads with 3 dummy cards", async ({ page }) => {
  await expect(page.getByTestId("task-card")).toHaveCount(3);
  await expect(page.getByRole("heading", { name: "Task Board" })).toBeVisible();
});

test("adds a new card", async ({ page }) => {
  await page.getByRole("button", { name: "+ Add a card" }).click();
  await page.getByPlaceholder("Title").fill("Buy groceries");
  await page.getByPlaceholder("Details").fill("Milk, eggs, bread");
  await page.getByLabel("Complete by").fill("2026-08-01");
  await page.getByRole("button", { name: "Add card", exact: true }).click();

  await expect(page.getByTestId("task-card")).toHaveCount(4);
  await expect(page.getByText("Buy groceries")).toBeVisible();
});

test("deletes a card", async ({ page }) => {
  const firstCard = page.getByTestId("task-card").first();
  const firstTitle = await firstCard.locator("h3").innerText();

  await firstCard.getByRole("button", { name: "Delete task" }).click();

  await expect(page.getByTestId("task-card")).toHaveCount(2);
  await expect(page.getByText(firstTitle)).not.toBeVisible();
});

test("toggles a card's completed state", async ({ page }) => {
  const initiallyIncomplete = page
    .getByTestId("task-card")
    .filter({ has: page.getByRole("button", { name: "Mark task as complete" }) })
    .first();
  const title = await initiallyIncomplete.locator("h3").innerText();

  const card = page.getByTestId("task-card").filter({ hasText: title });

  await card.getByRole("button", { name: "Mark task as complete" }).click();
  await expect(card.getByRole("button", { name: "Mark task as not complete" })).toBeVisible();
  await expect(card.locator("h3")).toHaveClass(/line-through/);

  await card.getByRole("button", { name: "Mark task as not complete" }).click();
  await expect(card.locator("h3")).not.toHaveClass(/line-through/);
});

test("edits a card's title, details, and complete-by date", async ({ page }) => {
  const firstCard = page.getByTestId("task-card").first();
  const originalTitle = await firstCard.locator("h3").innerText();

  await firstCard.getByRole("button", { name: "Edit task" }).click();
  await expect(page.getByPlaceholder("Title")).toHaveValue(originalTitle);

  await page.getByPlaceholder("Title").fill("Renamed via edit");
  await page.getByPlaceholder("Details").fill("Updated details via edit");
  await page.getByLabel("Complete by").fill("2026-10-05");
  await page.getByRole("button", { name: "Save", exact: true }).click();

  const editedCard = page.getByTestId("task-card").filter({ hasText: "Renamed via edit" });
  await expect(editedCard).toHaveCount(1);
  await expect(editedCard.getByText("Updated details via edit")).toBeVisible();
  await expect(editedCard.getByText("Complete by Oct 5, 2026")).toBeVisible();
  await expect(page.getByText(originalTitle)).not.toBeVisible();
  await expect(page.getByTestId("task-card")).toHaveCount(3);
});

test("cancelling an edit discards changes", async ({ page }) => {
  const firstCard = page.getByTestId("task-card").first();
  const originalTitle = await firstCard.locator("h3").innerText();

  await firstCard.getByRole("button", { name: "Edit task" }).click();
  await page.getByPlaceholder("Title").fill("Should not be saved");
  await page.getByRole("button", { name: "Cancel" }).click();

  await expect(page.getByText(originalTitle)).toBeVisible();
  await expect(page.getByText("Should not be saved")).not.toBeVisible();
});

test("sorts cards using the sort controls", async ({ page }) => {
  await page.getByRole("button", { name: "Title" }).click();

  const titles = await page.getByTestId("task-card").locator("h3").allInnerTexts();
  expect(titles).toEqual([...titles].sort((a, b) => a.localeCompare(b)));

  await page.getByRole("button", { name: "Status" }).click();
  const completionOrder = await page
    .getByTestId("task-card")
    .evaluateAll((cards) =>
      cards.map((card) => card.querySelector("h3")?.classList.contains("line-through"))
    );
  expect(completionOrder).toEqual([...completionOrder].sort((a, b) => Number(a) - Number(b)));
});

test("reorders cards via drag and drop", async ({ page }) => {
  const cards = page.getByTestId("task-card");
  const titlesBefore = await cards.locator("h3").allInnerTexts();

  const firstHandle = cards.nth(0).getByRole("button", { name: "Drag to reorder task" });
  const thirdCard = cards.nth(2);

  const source = await firstHandle.boundingBox();
  const target = await thirdCard.boundingBox();
  if (!source || !target) throw new Error("Could not measure drag elements");

  await page.mouse.move(source.x + source.width / 2, source.y + source.height / 2);
  await page.mouse.down();
  await page.mouse.move(source.x + source.width / 2, target.y + target.height / 2, {
    steps: 10,
  });
  await page.mouse.move(source.x + source.width / 2, target.y + target.height - 5, {
    steps: 5,
  });
  await page.mouse.up();

  const titlesAfter = await cards.locator("h3").allInnerTexts();
  expect(titlesAfter).not.toEqual(titlesBefore);
  expect(titlesAfter[0]).toBe(titlesBefore[1]);
});
