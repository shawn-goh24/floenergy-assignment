import type { GroupedNem12NmiDataDetails, Nem12IntervalData } from "@/types";
import { add } from "date-fns";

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

export const BASE_INSERT_STATEMENT =
  "INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ";

function buildSqlValues(nmi: string, datetime: Date, value: string) {
  return `('${nmi}', '${datetime.toISOString()}', ${value})`;
}

function buildInsertStatement(nmi: string, datetime: Date, value: string) {
  return `INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('${nmi}', '${datetime.toISOString()}', ${value});`;
}
