import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { GlossaryFilter } from "@/components/GlossaryFilter";

function Article({ glossary }: { glossary: boolean }) {
  return (
    <>
      {glossary && <GlossaryFilter />}
      <div className="thought-body">
        <ul>
          <li id={glossary ? "cac" : undefined}>
            {glossary ? "CAC: Formula for acquisition cost" : "First checklist step"}
          </li>
          <li id={glossary ? "churn" : undefined}>
            {glossary ? "Churn: Customers leaving" : "Second checklist step"}
          </li>
        </ul>
      </div>
    </>
  );
}

describe("Glossary filter navigation", () => {
  it.each(["search", "formulas"])(
    "restores reused article bullets after leaving a glossary filtered by %s",
    (filter) => {
      const { container, rerender, unmount } = render(<Article glossary />);
      if (filter === "search") {
        fireEvent.change(screen.getByRole("searchbox"), { target: { value: "CAC" } });
      } else {
        fireEvent.click(screen.getByRole("button", { name: "Formulas only" }));
      }
      const filteredItem = container.querySelector("#churn");
      expect(filteredItem).not.toBeNull();
      expect(filteredItem).not.toBeVisible();

      rerender(<Article glossary={false} />);

      // Confirm the actual node was reused, rather than passing because it was replaced.
      expect(screen.getByText("Second checklist step")).toBe(filteredItem);
      expect(screen.getByText("First checklist step")).toBeVisible();
      expect(screen.getByText("Second checklist step")).toBeVisible();
      unmount();
    },
  );
});
