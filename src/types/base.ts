import type { GroupedNem12Record, Nem12Record } from "./nem12";

export type ValueOf<T> = T[keyof T];

export type ProcessedData = {
  nem12Records: Nem12Record[];
  groupedNem12Records: GroupedNem12Record[];
  detectedErrors: Error[];
  sqlOutputArray: string[][];
};

export type SummaryResultsType =
  | {
      totalNmis: number;
      total300Records: number;
      totalInserts: number;
      totalErrors: number;
    }
  | undefined;
