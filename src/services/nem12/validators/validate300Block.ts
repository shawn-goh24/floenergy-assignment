// this value is based on https://www.aemo.com.au/-/media/files/electricity/nem/retail_and_metering/market_settlement_and_transfer_solutions/2022/mdff-specification-nem12-nem13-v25.pdf?la=en
const MANDATORY_CELL_VALUES_IN_300 = 6;

/**
 * Calculates the total number of cells in a 300 block by combining the interval
 * count, mandatory fields, and an optional reason code cell.
 *
 * The 300 block has a fixed set of mandatory cells plus one cell per interval.
 * When a reason code is present, an additional cell must be accounted for to
 * ensure the total length is accurate for parsing or layout purposes.
 *
 * @param totalIntervals - The number of interval cells in the 300 block
 * @param hasReasonCode - Whether the 300 block includes a reason code cell
 * @returns The total cell count for the 300 block
 */
export function getTotalCellCountIn300(
  totalIntervals: number,
  hasReasonCode: boolean,
) {
  return (
    totalIntervals + MANDATORY_CELL_VALUES_IN_300 + (hasReasonCode ? 1 : 0)
  );
}
