import { NEM12_200_INDEX } from "@/services/nem12/constants/nem12Indexes";
import { mapRow, parseNem12Row } from "@/services/nem12/parsers/parseNem12Row";
import type { Nem12NmiDataDetails } from "@/types";
import { describe, expect, it } from "vitest";

describe("parseNem12Row", () => {
  it("parses 100 record", () => {
    const row = ["100", "NEM12", "200506081149", "UNITEDDP", "NEMMCO"];
    const expected = {
      type: "100",
      versionHeader: "NEM12",
      dateTime: "2005-06-08T03:49:00.000Z",
      toParticipant: "NEMMCO",
      fromParticipant: "UNITEDDP",
    };

    const result = parseNem12Row(row, null);

    expect(result).toEqual(expected);
  });

  it("parses 200 record", () => {
    const row = [
      "200",
      "NEM1201009",
      "E1E2",
      "1",
      "E1",
      "N1",
      "01009",
      "kWh",
      "30",
      "20050610",
    ];
    const expected = {
      type: "200",
      nmi: "NEM1201009",
      nmiConfiguration: "E1E2",
      registerId: "1",
      nmiSuffix: "E1",
      mdmDataStramIdentifier: "N1",
      meterSerialNumber: "01009",
      uom: "kWh",
      intervalLength: "30",
      nextScheduledReadDate: "2005-06-09T16:00:00.000Z",
    };

    const result = parseNem12Row(row, null);

    expect(result).toEqual(expected);
  });

  it("parses 300 record with interval", () => {
    const row = [
      "300",
      "20050301",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0.461",
      "0.81",
      "0.568",
      "1.234",
      "1.353",
      "1.507",
      "1.344",
      "1.773",
      "0.487",
      "1.302",
      "1.685",
      "0.354",
      "1.391",
      "1.335",
      "1.695",
      "0.568",
      "1.098",
      "1.702",
      "1.208",
      "0.361",
      "0.796",
      "0.869",
      "1.615",
      "0.874",
      "1.056",
      "0.723",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "0",
      "A",
      "0",
      "",
      "20050310121004",
      "20050310121004",
    ];
    const interval = "30";
    const expected = {
      type: "300",
      intervalDate: "2005-02-28T16:00:00.000Z",
      intervalValues: [
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0.461",
        "0.81",
        "0.568",
        "1.234",
        "1.353",
        "1.507",
        "1.344",
        "1.773",
        "0.487",
        "1.302",
        "1.685",
        "0.354",
        "1.391",
        "1.335",
        "1.695",
        "0.568",
        "1.098",
        "1.702",
        "1.208",
        "0.361",
        "0.796",
        "0.869",
        "1.615",
        "0.874",
        "1.056",
        "0.723",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
        "0",
      ],
      qualityMethod: "A",
      reasonCode: "0",
      reasonDescription: "",
      updateDateTime: "2005-03-10T04:10:04.000Z",
      msatsLoadDateTime: "2005-03-10T04:10:04.000Z",
    };

    const result = parseNem12Row(row, interval);

    expect(result).toEqual(expected);
  });

  it("parses 400 record", () => {
    const row = ["400", "", "", "", "", ""];
    const expected = {
      type: "400",
      startInterval: "",
      endInterval: "",
      qualityMethod: "",
      reasonCode: "",
      reasonDescription: "",
    };

    const result = parseNem12Row(row, null);

    expect(result).toEqual(expected);
  });

  it("parses 500 record", () => {
    const row = ["500", "O", "S01009", "20050310121004", ""];
    const expected = {
      type: "500",
      transCode: "O",
      retServiceOrder: "S01009",
      readDateTime: "2005-03-10T04:10:04.000Z",
      indexRead: "",
    };

    const result = parseNem12Row(row, null);

    expect(result).toEqual(expected);
  });

  it("parses 900 record", () => {
    const row = ["900"];
    const expected = { type: "900" };

    const result = parseNem12Row(row, null);

    expect(result).toEqual(expected);
  });

  it("throws error for unsupported record type", () => {
    const row = ["999"];

    expect(() => parseNem12Row(row, null)).toThrow("Invalid record type: 999");
  });
});

describe("mapRow", () => {
  const record200 = [
    "200",
    "NEM1201009",
    "E1E2",
    "2",
    "E2",
    "",
    "01009",
    "kWh",
    "30",
    "20050610",
  ];

  it("maps row values to object based on mapping indexes", () => {
    expect(
      mapRow<Nem12NmiDataDetails>(record200, NEM12_200_INDEX),
    ).toStrictEqual({
      type: "200",
      nmi: "NEM1201009",
      nmiConfiguration: "E1E2",
      registerId: "2",
      nmiSuffix: "E2",
      mdmDataStramIdentifier: "",
      meterSerialNumber: "01009",
      uom: "kWh",
      intervalLength: "30",
      nextScheduledReadDate: "20050610",
    });
  });

  it("returns undefined when index does not exist in row", () => {
    const testRecord200 = record200.slice(0, 8);
    expect(
      mapRow<Nem12NmiDataDetails>(testRecord200, NEM12_200_INDEX),
    ).toStrictEqual({
      type: "200",
      nmi: "NEM1201009",
      nmiConfiguration: "E1E2",
      registerId: "2",
      nmiSuffix: "E2",
      mdmDataStramIdentifier: "",
      meterSerialNumber: "01009",
      uom: "kWh",
      intervalLength: undefined,
      nextScheduledReadDate: undefined,
    });
  });
});
