import { generateSql } from "@/services/sql/sqlGenerator";
import type { GroupedNem12NmiDataDetails, Nem12IntervalData } from "@/types";
import { describe, expect, it } from "vitest";

// Helper to build a minimal GroupedNem12NmiDataDetails fixture
function makeNmiDetails(
  overrides: Partial<GroupedNem12NmiDataDetails> = {},
): GroupedNem12NmiDataDetails {
  return {
    nmi: "NMI12345678",
    intervalLength: "30",
    ...overrides,
  } as GroupedNem12NmiDataDetails;
}

// Helper to build a minimal Nem12IntervalData fixture
function makeIntervalData(
  overrides: Partial<Nem12IntervalData> = {},
): Nem12IntervalData {
  return {
    intervalDate: "2024-01-15T16:00:00.000Z",
    intervalValues: ["1.5", "2.0", "0.75"],
    ...overrides,
  } as Nem12IntervalData;
}

describe("generateSql", () => {
  it("returns one SQL statement per interval value", () => {
    const nmiDetails = makeNmiDetails();
    const intervalData = makeIntervalData({
      intervalValues: ["1.0", "2.0", "3.0"],
    });

    const result = generateSql(nmiDetails, intervalData);

    expect(result).toHaveLength(3);
  });

  it("returns an empty array when there are no interval values", () => {
    const nmiDetails = makeNmiDetails();
    const intervalData = makeIntervalData({ intervalValues: [] });

    const result = generateSql(nmiDetails, intervalData);

    expect(result).toEqual([]);
  });

  it("starts the first timestamp at intervalDate + intervalLength minutes", () => {
    const nmiDetails = makeNmiDetails({ intervalLength: "30" });
    const intervalData = makeIntervalData({
      intervalDate: "2024-01-15T16:00:00.000Z",
      intervalValues: ["1.0"],
    });

    const [firstStatement] = generateSql(nmiDetails, intervalData);

    // First interval ends at 00:30 on 2024-01-15
    expect(firstStatement).toContain("2024-01-15T16:30:00.000Z");
  });

  it("increments the timestamp by intervalLength minutes for each value", () => {
    const nmiDetails = makeNmiDetails({ intervalLength: "15" });
    const intervalData = makeIntervalData({
      intervalDate: "2024-06-01T16:00:00.000Z",
      intervalValues: ["1.0", "2.0", "3.0"],
    });

    const result = generateSql(nmiDetails, intervalData);

    // Timestamps should be 00:15, 00:30, 00:45
    expect(result[0]).toContain("2024-06-01T16:15:00.000Z");
    expect(result[1]).toContain("2024-06-01T16:30:00.000Z");
    expect(result[2]).toContain("2024-06-01T16:45:00.000Z");
  });

  it("includes the NMI in every SQL statement", () => {
    const nmiDetails = makeNmiDetails({ nmi: "UNIQUENMI99" });
    const intervalData = makeIntervalData({ intervalValues: ["1.0", "2.0"] });

    const result = generateSql(nmiDetails, intervalData);

    for (const statement of result) {
      expect(statement).toContain("UNIQUENMI99");
    }
  });

  it("includes each interval value in the corresponding SQL statement", () => {
    const nmiDetails = makeNmiDetails();
    const intervalData = makeIntervalData({
      intervalValues: ["9.99", "0.01", "42"],
    });

    const result = generateSql(nmiDetails, intervalData);

    expect(result[0]).toContain("9.99");
    expect(result[1]).toContain("0.01");
    expect(result[2]).toContain("42");
  });
});
