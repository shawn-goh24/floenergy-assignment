import Papa from "papaparse";
import { generateSql } from "./sql/sqlGenerator";

import type {
  DetectedErrorType,
  GroupedNem12NmiDataDetails,
  GroupedNem12Record,
  IntervalType,
  Nem12B2BDetails,
  Nem12IntervalData,
  Nem12IntervalEvent,
  Nem12NmiDataDetails,
  Nem12Record,
  ProcessedData,
} from "@/types";
import { parseNem12Row } from "@/services/nem12/parsers/parseNem12Row";

export const processNem12File = (file: File): Promise<ProcessedData> => {
  return new Promise((resolve, reject) => {
    const state = createProcessingState();
    let rowIndex = 1;

    Papa.parse<string[]>(file, {
      worker: true,
      header: false,
      dynamicTyping: false,
      skipEmptyLines: true,
      step: (results) => {
        handleRow(results.data, state, rowIndex);
        rowIndex++;
      }, // this does the streaming and process line by line
      complete: () => onCompletion(state, resolve),
      error: reject,
    });
  });
};

/**
 * Helpers
 */
type ProcessingState = {
  intervals: IntervalType | null;
  nem12Records: Nem12Record[];
  detectedErrors: DetectedErrorType[];
  groupedNem12Records: GroupedNem12Record[];
  current200: GroupedNem12NmiDataDetails | null;
  sqlOutputArray: string[][];
};
function createProcessingState(): ProcessingState {
  return {
    intervals: null,
    nem12Records: [],
    groupedNem12Records: [],
    detectedErrors: [],
    sqlOutputArray: [],
    current200: null,
  };
}

function handleRow(data: string[], state: ProcessingState, rowIndex: number) {
  try {
    const parsedData = parseNem12Row(data, state.intervals);

    if (!parsedData) return null;

    state.nem12Records.push(parsedData);

    switch (parsedData.type) {
      case "200":
        handle200(state, parsedData);
        break;

      case "300": {
        handle300(state, parsedData);
        break;
      }

      case "400":
        handle400(state, parsedData);
        break;

      case "500":
        handle500(state, parsedData);
        break;

      default:
        state.groupedNem12Records.push(parsedData);
        state.intervals = null;
    }
  } catch (error) {
    if (error instanceof Error) {
      const rowError = error as DetectedErrorType;
      rowError.rowErrorIndex = rowIndex;
      rowError.message = rowError.message + `@ line: ${rowIndex}`;
      state.detectedErrors.push(error as DetectedErrorType);
    } else {
      console.error("Unknown error", error);
    }
  }
}

function handle200(state: ProcessingState, block200: Nem12NmiDataDetails) {
  const grouped200 = {
    ...block200,
    intervalData: [],
    intervalEvents: [],
    b2bDetails: [],
  };

  state.current200 = grouped200;
  state.groupedNem12Records.push(grouped200);
  state.intervals = block200.intervalLength;
}

function handle300(state: ProcessingState, block300: Nem12IntervalData) {
  if (state.current200) {
    state.current200.intervalData.push(block300);
    const generatedSqlArray = generateSql(state.current200, block300);
    state.sqlOutputArray.push(generatedSqlArray);
  }
}

function handle400(state: ProcessingState, block400: Nem12IntervalEvent) {
  if (state.current200) {
    state.current200.intervalEvents.push(block400);
  }
}

function handle500(state: ProcessingState, block500: Nem12B2BDetails) {
  if (state.current200) {
    state.current200.b2bDetails.push(block500);
    state.intervals = null;
  }
}

function onCompletion(
  state: ProcessingState,
  resolve: (data: ProcessedData) => void,
) {
  resolve({
    nem12Records: state.nem12Records,
    groupedNem12Records: state.groupedNem12Records,
    detectedErrors: state.detectedErrors,
    sqlOutputArray: state.sqlOutputArray,
  });
}
