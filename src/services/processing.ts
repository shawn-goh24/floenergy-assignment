import Papa from "papaparse";
import { generateSql } from "./sql/sqlGenerator";

import type {
  GroupedNem12NmiDataDetails,
  GroupedNem12Record,
  IntervalType,
  Nem12Record,
  ProcessedData,
} from "@/types";
import { parseNem12Row } from "@/services/nem12/parsers/parseNem12Row";
import { checkForErrorsIn200Block } from "@/services/nem12/validators/validate200Block";

export const processNem12File = (file: File): Promise<ProcessedData> => {
  return new Promise((resolve, reject) => {
    let intervals: IntervalType | null = null;
    const nem12Records: Nem12Record[] = [];
    const detectedErrors: Error[] = [];
    const groupedNem12Records: GroupedNem12Record[] = [];
    let current200: GroupedNem12NmiDataDetails | null = null;
    const sqlOutputArray: string[][] = [];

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
                  sqlOutputArray.push(generatedSqlArray);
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
          console.log(error);
          if (error instanceof Error) {
            detectedErrors.push(error);
          } else {
            console.error("Unknown error", error);
          }
        }
      },
      complete: function () {
        const { errors } = checkForErrorsIn200Block(groupedNem12Records);
        if (errors) {
          detectedErrors.push(...errors);
        }
        resolve({
          nem12Records,
          groupedNem12Records,
          detectedErrors,
          sqlOutputArray,
        });
      },
      error: reject,
    });
  });
};
