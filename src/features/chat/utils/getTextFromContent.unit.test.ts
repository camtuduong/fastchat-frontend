import { describe, expect, it } from "vitest";
import { getTextFromContent } from "./getTextFromContent";

describe("getTextFromContent", () => {
  it("returns an empty string for missing or empty content", () => {
    expect(getTextFromContent(null)).toBe("");
    expect(getTextFromContent({ type: "doc" })).toBe("");
    expect(getTextFromContent({ type: "doc", content: [] })).toBe("");
  });

  it("joins text within paragraphs and separates paragraphs with newlines", () => {
    expect(
      getTextFromContent({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              { type: "text", text: "Xin " },
              { type: "text", text: "chào" },
            ],
          },
          { type: "paragraph", content: [{ type: "text", text: "An" }] },
        ],
      }),
    ).toBe("Xin chào\nAn");
  });

  it("uses mention labels and falls back to IDs inline", () => {
    expect(
      getTextFromContent({
        type: "doc",
        content: [
          {
            type: "paragraph",
            content: [
              { type: "text", text: "Chào " },
              { type: "mention", attrs: { id: "1", label: "An" } },
              { type: "text", text: " và " },
              { type: "mention", attrs: { id: "binh" } },
            ],
          },
        ],
      }),
    ).toBe("Chào @An và @binh");
  });
});
