import { nFormatter } from "@dub/utils";
import { describe, expect, it } from "vitest";

describe("nFormatter", () => {
  it("formats numbers with a unit suffix", () => {
    expect(nFormatter(0)).toBe("0");
    expect(nFormatter(undefined)).toBe("0");
    expect(nFormatter(0.5)).toBe("0.5");
    expect(nFormatter(999)).toBe("999");
    expect(nFormatter(1000)).toBe("1K");
    expect(nFormatter(1500)).toBe("1.5K");
    expect(nFormatter(2_500_000)).toBe("2.5M");
    expect(nFormatter(1_000_000_000)).toBe("1G");
    expect(nFormatter(BigInt(1_000_000))).toBe("1M");
  });

  it("respects the digits option", () => {
    expect(nFormatter(1234, { digits: 2 })).toBe("1.23K");
    expect(nFormatter(1234, { digits: 0 })).toBe("1K");
  });

  it("returns the full number when asked", () => {
    expect(nFormatter(1234567, { full: true })).toBe("1,234,567");
  });

  it("moves to the next unit when rounding reaches 1000", () => {
    expect(nFormatter(999_999)).toBe("1M");
    expect(nFormatter(999_950)).toBe("1M");
    expect(nFormatter(999_949)).toBe("999.9K");
    expect(nFormatter(999_999_999)).toBe("1G");
    expect(nFormatter(999.96)).toBe("1K");
    expect(nFormatter(999_999, { digits: 2 })).toBe("1M");
  });

  it("does not move past the largest unit", () => {
    expect(nFormatter(999.96e18)).toBe("1000E");
  });
});
