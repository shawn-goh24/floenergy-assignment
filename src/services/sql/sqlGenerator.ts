import { add } from "date-fns";
import type {
  GroupedNem12NmiDataDetails,
  Nem12IntervalData,
} from "../nem12/types";

export function generateSql(
  current200: GroupedNem12NmiDataDetails,
  data: Nem12IntervalData,
): string[] {
  const nmi = current200.nmi;
  const interval = +current200.intervalLength;
  const initialDatatime = add(new Date(data.intervalDate), {
    minutes: interval,
  });

  const result = data.intervalValues.reduce(
    (acc: { datetime: Date; sqls: string[] }, curr) => {
      acc.sqls.push(
        `INSERT INTO meter_readings (nmi, timestamp, value, quality_flag) VALUES ('${nmi}', '${acc.datetime.toISOString()}', ${curr});`,
      );

      return {
        datetime: add(acc.datetime, {
          minutes: interval,
        }),
        sqls: acc.sqls,
      };
    },
    {
      datetime: initialDatatime,
      sqls: [],
    },
  );

  return result.sqls;
}
