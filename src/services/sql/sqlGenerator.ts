import type { GroupedNem12NmiDataDetails, Nem12IntervalData } from "@/types";
import { add } from "date-fns";

export const BASE_INSERT_STATEMENT =
  "INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ";

/**
 * Generates an array of SQL value statements for a single NEM12 interval data record.
 *
 * @param current200 - The NMI data block (200 record) providing the meter identifier
 *                     and the interval length in minutes for this data stream.
 * @param data       - A single 300 record containing the interval date and its
 *                     corresponding ordered list of consumption values.
 * @returns          An array of SQL value strings, one per interval, ready to be
 *                   inserted into a time-series table.
 */
export function generateSql(
  current200: GroupedNem12NmiDataDetails,
  data: Nem12IntervalData,
): string[] {
  const { nmi, intervalLength } = current200;
  const intervalMinutes = +intervalLength;

  let currentTimestamp = add(new Date(data.intervalDate), {
    minutes: intervalMinutes,
  });
  const sqlStatements: string[] = [];

  for (const value of data.intervalValues) {
    sqlStatements.push(buildSqlValues(nmi, currentTimestamp, value));

    currentTimestamp = add(currentTimestamp, {
      minutes: intervalMinutes,
    });
  }

  return sqlStatements;
}

function buildSqlValues(nmi: string, datetime: Date, value: string) {
  return `('${nmi}', '${datetime.toISOString()}', ${value})`;
}
