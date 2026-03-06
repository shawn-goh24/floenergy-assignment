import {
  Nem12RecordTypes,
  type IntervalType,
  type Nem12B2BDetails,
  type Nem12FooterRecord,
  type Nem12HeaderRecord,
  type Nem12IntervalData,
  type Nem12IntervalEvent,
  type Nem12NmiDataDetails,
  type Nem12RecordType,
  type QualityMethodType,
} from "@/types";
import { parseNemDateTime } from "./parseNemDateTime";
import { getTotalCellCountIn300 } from "../validators/validate300Block";
import { validateNem12Row } from "../validators/validateNem12Row";
import {
  NEM12_100_INDEX,
  NEM12_200_INDEX,
  NEM12_300_INDEX_END,
  NEM12_300_INDEX_START,
  NEM12_400_INDEX,
  NEM12_500_INDEX,
  NEM12_900_INDEX,
} from "../constants/nem12Indexes";

export function parseNem12Row(row: string[], interval: IntervalType | null) {
  validateNem12Row(row);

  const type = row[0] as Nem12RecordType;

  switch (type) {
    case Nem12RecordTypes[100]:
      return parse100(row);

    case Nem12RecordTypes[200]:
      return parse200(row);

    case Nem12RecordTypes[300]:
      return parse300(row, interval);

    case Nem12RecordTypes[400]:
      return parse400(row);

    case Nem12RecordTypes[500]:
      return parse500(row);

    case Nem12RecordTypes[900]:
      return parse900(row);

    default:
      throw new Error(`Unsupported NEM12 record type: ${type}`);
  }
}

/**
 * Maps a CSV row array to an object using a column index mapping.
 *
 * This utility converts positional CSV data into a structured object
 * based on a mapping definition where each field corresponds to a
 * column index in the row.
 *
 * It is useful for parsing structured formats such as NEM12 where
 * records are defined by fixed column positions.
 *
 * @template T - The expected return type of the mapped object.
 *
 * @param row - The raw CSV row represented as an array of string values.
 * @param mapping - An object where keys are field names and values are
 * the column indexes in the CSV row.
 *
 * @returns An object containing values from the row mapped to their
 * corresponding field names.
 */
export function mapRow<T>(row: string[], mapping: Record<string, number>) {
  const result: Record<string, unknown> = {};

  for (const key in mapping) {
    result[key] = row[mapping[key]];
  }

  return result as T;
}

function parse100(row: string[]): Nem12HeaderRecord {
  const header = mapRow<Nem12HeaderRecord>(row, NEM12_100_INDEX);
  header.dateTime = parseNemDateTime(header.dateTime);
  return header;
}

function parse200(row: string[]): Nem12NmiDataDetails {
  const nmiDataDetails = mapRow<Nem12NmiDataDetails>(row, NEM12_200_INDEX);
  nmiDataDetails.nextScheduledReadDate = parseNemDateTime(
    nmiDataDetails.nextScheduledReadDate,
  );
  return nmiDataDetails;
}

function parse300(
  row: string[],
  interval: IntervalType | null,
): Nem12IntervalData {
  if (!interval) {
    throw new Error(
      "300 record encountered before 200 record interval definition",
    );
  }

  const intervalMinutes = Number(interval);
  const totalIntervals = (24 * 60) / intervalMinutes;

  // Validation to check for total field length in 300 block
  if (row.length !== getTotalCellCountIn300(totalIntervals)) {
    throw new Error(
      "Interval data count does not match interval length stated in NEM12",
    );
  }

  const baseIntervalData = mapRow<Nem12IntervalData>(
    row,
    NEM12_300_INDEX_START,
  );
  baseIntervalData.intervalDate = parseNemDateTime(
    baseIntervalData.intervalDate,
  );
  const intervalData: Nem12IntervalData = {
    ...baseIntervalData,
    intervalValues: row.slice(2, totalIntervals + 2),
    qualityMethod: row[
      row.length + NEM12_300_INDEX_END.qualityMethod
    ] as QualityMethodType,
    reasonCode: row[row.length + NEM12_300_INDEX_END.reasonCode],
    reasonDescription: row[row.length + NEM12_300_INDEX_END.reasonDescription],
    updateDateTime: parseNemDateTime(
      row[row.length + NEM12_300_INDEX_END.updateDateTime],
    ),
    msatsLoadDateTime: parseNemDateTime(
      row[row.length + NEM12_300_INDEX_END.msatsLoadDateTime],
    ),
  };

  return intervalData;
}

function parse400(row: string[]): Nem12IntervalEvent {
  const intervalEvent = mapRow<Nem12IntervalEvent>(row, NEM12_400_INDEX);
  return intervalEvent;
}

function parse500(row: string[]): Nem12B2BDetails {
  const b2bDetails = mapRow<Nem12B2BDetails>(row, NEM12_500_INDEX);
  b2bDetails.readDateTime = parseNemDateTime(b2bDetails.readDateTime);
  return b2bDetails;
}

function parse900(row: string[]): Nem12FooterRecord {
  const footer = mapRow<Nem12FooterRecord>(row, NEM12_900_INDEX);
  return footer;
}
