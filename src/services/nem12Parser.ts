import Papa from "papaparse";
import {
  Nem12RecordTypes,
  QualityFlags,
  type GroupedNem12NmiDataDetails,
  type GroupedNem12Record,
  type IntervalType,
  type Nem12B2BDetails,
  type Nem12FooterRecord,
  type Nem12HeaderRecord,
  type Nem12IntervalData,
  type Nem12IntervalEvent,
  type Nem12NmiDataDetails,
  type Nem12Record,
  type Nem12RecordType,
  type QualityMethodType,
} from "./nem12/types";
import { validateNem12Row } from "./nem12/validator";
import { parseNemDateTime } from "@/lib/dateUtils";
import { generateSql } from "./sql/sqlGenerator";

export function parseNem12Row(row: string[], interval: IntervalType | null) {
  validateNem12Row(row);

  const type = row[0] as Nem12RecordType;

  switch (type) {
    case Nem12RecordTypes[100]: {
      const header: Nem12HeaderRecord = {
        type: "100",
        versionHeader: row[1],
        dateTime: parseNemDateTime(row[2]),
        fromParticipant: row[3],
        toParticipant: row[4],
      };
      return header;
    }

    case Nem12RecordTypes[200]: {
      const nmiDataDetails: Nem12NmiDataDetails = {
        type: "200",
        nmi: row[1],
        nmiConfiguration: row[2],
        registerId: row[3],
        nmiSuffix: row[4],
        mdmDataStramIdentifier: row[5],
        meterSerialNumber: row[6],
        uom: row[7],
        intervalLength: row[8] as IntervalType,
        nextScheduledReadDate: parseNemDateTime(row[9]),
      };
      return nmiDataDetails;
    }

    case Nem12RecordTypes[300]: {
      if (!interval) {
        throw new Error("No valid interval");
      }

      const totalIntervals = (24 * 60) / +interval;
      const qualityMethod = row[totalIntervals + 2] as QualityMethodType;
      const reasonCode =
        qualityMethod[0] === QualityFlags.V ||
        totalIntervals + 3 !== row.length - 4
          ? {}
          : { reasonCode: row[totalIntervals + 3] };

      const intervalData: Nem12IntervalData = {
        type: "300",
        intervalDate: parseNemDateTime(row[1]),
        intervalValues: row.slice(2, totalIntervals + 2),
        qualityMethod,
        ...reasonCode,
        reasonDescription: row[row.length - 3],
        updateDateTime: parseNemDateTime(row[row.length - 2]),
        msatsLoadDateTime: parseNemDateTime(row[row.length - 1]),
      };

      // todo: add validation here

      return intervalData;
    }

    case Nem12RecordTypes[400]: {
      const intervalEvent: Nem12IntervalEvent = {
        type: "400",
        startInterval: row[1],
        endInterval: row[2],
        qualityMethod: row[3],
        reasonCode: row[4],
        reasonDescription: row[5],
      };
      return intervalEvent;
    }

    case Nem12RecordTypes[500]: {
      const b2bDetails: Nem12B2BDetails = {
        type: "500",
        transCode: row[1],
        retServiceOrder: row[2],
        readDateTime: parseNemDateTime(row[3]),
        indexRead: row[4],
      };
      return b2bDetails;
    }

    case Nem12RecordTypes[900]: {
      const footer: Nem12FooterRecord = {
        type: "900",
      };
      return footer;
    }

    default:
      return null;
  }
}

export function groupNem12Records(nem12Records: Nem12Record[]) {
  const result: GroupedNem12Record[] = [];
  let current200: GroupedNem12Record | null = null;

  for (const record of nem12Records) {
    switch (record.type) {
      case "200":
        current200 = {
          ...record,
          intervalData: [],
          intervalEvents: [],
          b2bDetails: [],
        };
        result.push(current200);
        break;

      case "300":
        if (current200) {
          current200.intervalData.push(record);
        }
        break;

      case "400":
        if (current200) {
          current200.intervalEvents.push(record);
        }
        break;

      case "500":
        if (current200) {
          current200.b2bDetails.push(record);
        }
        break;

      default:
        result.push(record);
    }
  }

  return result;
}

export const parseNem12File = (
  file: File,
): Promise<{
  nem12Records: Nem12Record[];
  groupedNem12Records: GroupedNem12Record[];
  detectedErrors: string[];
  sqlOutput: string[];
}> => {
  return new Promise((resolve, reject) => {
    let intervals: IntervalType | null = null;
    const nem12Records: Nem12Record[] = [];
    const detectedErrors: string[] = [];
    const groupedNem12Records: GroupedNem12Record[] = [];
    let current200: GroupedNem12NmiDataDetails | null = null;
    const sqlOutput: string[] = [];

    Papa.parse<string[]>(file, {
      worker: true,
      header: false,
      dynamicTyping: false,
      skipEmptyLines: true,
      step: function (results) {
        try {
          const parsedData = parseNem12Row(results.data, intervals);

          if (parsedData) {
            nem12Records.push(parsedData);

            switch (parsedData.type) {
              case "200":
                current200 = {
                  ...parsedData,
                  intervalData: [],
                  intervalEvents: [],
                  b2bDetails: [],
                };
                groupedNem12Records.push(current200);
                intervals = parsedData.intervalLength;
                break;

              case "300": {
                if (current200) {
                  current200.intervalData.push(parsedData);
                  const generatedSqlArray = generateSql(current200, parsedData);
                  sqlOutput.push(...generatedSqlArray);
                }
                break;
              }

              case "400":
                if (current200) {
                  current200.intervalEvents.push(parsedData);
                }
                break;

              case "500":
                if (current200) {
                  current200.b2bDetails.push(parsedData);
                  intervals = null;
                }
                break;

              default:
                groupedNem12Records.push(parsedData);
                intervals = null;
            }
          }
        } catch (error) {
          if (error instanceof Error) {
            detectedErrors.push(error.message);
          } else {
            console.error("Unknown error", error);
          }
        }
      },
      complete: function () {
        resolve({
          nem12Records,
          groupedNem12Records,
          detectedErrors,
          sqlOutput,
        });
      },
      error: reject,
    });
  });
};
