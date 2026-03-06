import { Nem12RecordTypes, type Nem12RecordType } from "@/types";

export function validateNem12Row(row: string[]): void {
  if (!row.length) {
    throw new Error("Empty row");
  }

  const recordType = row[0] as Nem12RecordType;

  // Record type invalid
  if (!Object.values(Nem12RecordTypes).includes(recordType)) {
    throw new Error(`Invalid record type: ${recordType}`);
  }

  // Invalid record type format
  // NOTE: Simple validation to make sure the length of record is reasonable
  if (
    recordType === Nem12RecordTypes[recordType] &&
    row.length < 3 &&
    recordType !== Nem12RecordTypes[900]
  ) {
    throw new Error(`Invalid ${recordType} record format`);
  }

  // Validation to make sure 900 block does not have any data
  if (recordType === Nem12RecordTypes[900] && row.length !== 1) {
    throw new Error("Invalid 900 record format");
  }
}
