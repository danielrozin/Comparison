import { describe, expect, it } from "vitest";
import { entityInitials } from "@/lib/utils/entity-initials";

describe("entityInitials", () => {
  it("skips words in brackets", () => {
    expect(entityInitials("Mac (macOS)")).toBe("M");
    expect(entityInitials("Sony WH-1000XM5 (2026 model)")).toBe("SW");
  });

  it("skips leading punctuation", () => {
    expect(entityInitials("AT&T / Verizon")).toBe("AV");
    expect(entityInitials("\"Quoted\" name")).toBe("QN");
  });

  it("keeps the first two words", () => {
    expect(entityInitials("F-35 Lightning II")).toBe("FL");
    expect(entityInitials("Windows")).toBe("W");
    expect(entityInitials("iPhone 17")).toBe("I1");
  });

  it("falls back to the first character", () => {
    expect(entityInitials("(beta)")).toBe("(");
    expect(entityInitials("")).toBe("?");
  });
});
