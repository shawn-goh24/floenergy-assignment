// this value is based on https://www.aemo.com.au/-/media/files/electricity/nem/retail_and_metering/market_settlement_and_transfer_solutions/2022/mdff-specification-nem12-nem13-v25.pdf?la=en
const MANDATORY_CELL_VALUES_IN_300 = 6;

export function getTotalCellCountIn300(totalIntervals: number) {
  return totalIntervals + MANDATORY_CELL_VALUES_IN_300;
}
