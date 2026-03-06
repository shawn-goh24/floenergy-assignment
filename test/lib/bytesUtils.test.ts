import { formatBytes } from "@/lib/bytesUtils";
import { describe, it, expect } from "vitest";

describe("formatBytes", () => {
  it("returns 0 Bytes when input is 0", () => {
    expect(formatBytes(0)).toBe("0 Bytes");
  });

  it("returns 0 Bytes when input is NaN", () => {
    expect(formatBytes(Number.NaN)).toBe("0 Bytes");
  });

  it("formats bytes correctly", () => {
    expect(formatBytes(500)).toBe("500 Bytes");
  });

  it("formats KB correctly", () => {
    expect(formatBytes(1024)).toBe("1 KB");
  });

  it("formats MB correctly", () => {
    expect(formatBytes(1024 ** 2)).toBe("1 MB");
  });

  it("formats GB correctly", () => {
    expect(formatBytes(1024 ** 3)).toBe("1 GB");
  });

  it("formats with decimal precision", () => {
    expect(formatBytes(1536)).toBe("1.5 KB"); // 1536 / 1024
  });

  it("respects custom decimal places", () => {
    expect(formatBytes(1536, 3)).toBe("1.5 KB");
  });

  it("handles decimal rounding correctly", () => {
    expect(formatBytes(1550, 2)).toBe("1.51 KB");
  });

  it("treats negative decimals as 0", () => {
    expect(formatBytes(1536, -1)).toBe("2 KB");
  });

  it("handles very large numbers (beyond defined units)", () => {
    const result = formatBytes(1024 ** 7);
    expect(result).toBe("1048576 PB");
  });

  it("handles fractional bytes", () => {
    expect(formatBytes(1.5)).toBe("1.5 Bytes");
  });
});
