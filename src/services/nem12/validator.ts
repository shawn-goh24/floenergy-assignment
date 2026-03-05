import {
  Nem12RecordTypes,
  type GroupedNem12Record,
  type Nem12RecordType,
} from "@/types";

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
// this value is based on https://www.aemo.com.au/-/media/files/electricity/nem/retail_and_metering/market_settlement_and_transfer_solutions/2022/mdff-specification-nem12-nem13-v25.pdf?la=en
const MANDATORY_CELL_VALUES_IN_300 = 6;
export function getTotalCellCountIn300(totalIntervals: number) {
  return totalIntervals + MANDATORY_CELL_VALUES_IN_300;
}

// To check for missing 300 block inside 200 block
export function checkForErrorsIn200Block(records: GroupedNem12Record[]) {
  const errors: Error[] = [];
  records.forEach((record) => {
    if (record.type === "200" && record.intervalData.length === 0) {
      errors.push({
        name: "Missing 300 block",
        message: "Missing 300 block",
        stack: undefined,
      });
    }
  });

  if (!errors.length) return { errors: null };

  return { errors };
}
