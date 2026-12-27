import { describe, expect, it } from "vitest";
import { extractRssItems, safeCodePoint } from "@/lib/rss";

describe("RSS parsing helpers", () => {
  it("extracts multiple RSS items with nested markup and attributes", () => {
    const xml = `<rss><channel>
      <item><title>Market update</title><description>First <b>story</b></description></item>
      <item data-id="2"><title>Technology update</title></item>
    </channel></rss>`;
    expect(extractRssItems(xml)).toHaveLength(2);
  });

  it("extracts Atom entries", () => {
    const xml = `<feed><entry><title>First entry</title></entry><entry><title>Second entry</title></entry></feed>`;
    expect(extractRssItems(xml)).toHaveLength(2);
  });

  it("replaces invalid numeric entities without throwing", () => {
    expect(safeCodePoint(0x1f600)).toBe("😀");
    expect(safeCodePoint(0x110000)).toBe("�");
    expect(safeCodePoint(0xd800)).toBe("�");
  });
});
