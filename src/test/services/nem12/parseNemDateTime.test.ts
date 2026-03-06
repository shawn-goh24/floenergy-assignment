import { parseNemDateTime } from "@/services/nem12/parsers/parseNemDateTime";
import { describe, it, expect } from "vitest";

describe("parseNemDateTime", () => {
  it("parses YYYYMMDD correctly (8 digits)", () => {
    const result = parseNemDateTime("20240115");
    expect(result).toBe(new Date("2024-01-15T00:00:00").toISOString());
  });

  it("parses YYYYMMDDHHmm correctly (12 digits)", () => {
    const result = parseNemDateTime("202401151230");
    expect(result).toBe(new Date("2024-01-15T12:30:00").toISOString());
  });

  it("parses YYYYMMDDHHmmss correctly (14 digits)", () => {
    const result = parseNemDateTime("20240115123045");
    expect(result).toBe(new Date("2024-01-15T12:30:45").toISOString());
  });

  it("throws if datetime contains non-digit characters", () => {
    expect(() => parseNemDateTime("2024-01-15")).toThrow(
      "Invalid NEM datetime: must contain only digits",
    );
  });

  it("throws if datetime length is invalid", () => {
    expect(() => parseNemDateTime("202401")).toThrow(
      "Invalid NEM datetime length: expected 8, 12, or 14 but received 6",
    );
  });

  it("throws if constructed date is invalid", () => {
    expect(() => parseNemDateTime("20241301")).toThrow(
      "Invalid date constructed from NEM datetime: 20241301",
    );
  });
});
