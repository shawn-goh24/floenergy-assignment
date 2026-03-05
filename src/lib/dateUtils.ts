/**
 * Parses a NEM datetime string into an ISO 8601 timestamp.
 *
 * Supported formats:
 * YYYYMMDD (8)          -> Date only
 * YYYYMMDDHHmm (12)     -> Date + hours + minutes
 * YYYYMMDDHHmmss (14)   -> Date + hours + minutes + seconds
 *
 * @param nemDatetime - NEM formatted datetime string
 * @returns ISO 8601 timestamp
 * @throws Error if format is invalid
 */
export function parseNemDateTime(nemDatetime: string) {
  if (!/^\d+$/.test(nemDatetime)) {
    throw new Error(`Invalid NEM datetime: must contain only digits`);
  }

  const length = nemDatetime.length;

  if (![8, 12, 14].includes(length)) {
    throw new Error(
      `Invalid NEM datetime length: expected 8, 12, or 14 but received ${length}`,
    );
  }

  const year = nemDatetime.slice(0, 4);
  const month = nemDatetime.slice(4, 6);
  const day = nemDatetime.slice(6, 8);
  const hours = length >= 12 ? nemDatetime.slice(8, 10) : "00";
  const minutes = length >= 12 ? nemDatetime.slice(10, 12) : "00";
  const seconds = length === 14 ? nemDatetime.slice(12, 14) : "00";

  const isoString = `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;

  const date = new Date(isoString);

  if (Number.isNaN(date.getTime())) {
    throw new Error(
      `Invalid date constructed from NEM datetime: ${nemDatetime}`,
    );
  }

  return date.toISOString();
}
