/**
 * These indexes consists of column index mapping for a each NEM12 record block.
 *
 * Each property represents the column position in the CSV row
 * according to the NEM12 specification.
 *
 * This mapping allows the parser to reference columns by name
 * instead of hard-coded numeric indexes, making it easier to
 * update if the NEM12 format changes in the future.
 *
 * Example row format:
 * 200,NMI,NMI_CONFIGURATION,REGISTER_ID,NMI_SUFFIX,MDM_DATA_STREAM_IDENTIFIER,
 * METER_SERIAL_NUMBER,UOM,INTERVAL_LENGTH,NEXT_SCHEDULED_READ_DATE
 */

export const NEM12_100_INDEX = {
  type: 0,
  versionHeader: 1,
  dateTime: 2,
  fromParticipant: 3,
  toParticipant: 4,
} as const;

export const NEM12_200_INDEX = {
  type: 0,
  nmi: 1,
  nmiConfiguration: 2,
  registerId: 3,
  nmiSuffix: 4,
  mdmDataStramIdentifier: 5,
  meterSerialNumber: 6,
  uom: 7,
  intervalLength: 8,
  nextScheduledReadDate: 9,
} as const;

export const NEM12_300_INDEX_START = {
  type: 0,
  intervalDate: 1,
} as const;
export const NEM12_300_INDEX_END = {
  qualityMethod: -5,
  reasonCode: -4,
  reasonDescription: -3,
  updateDateTime: -2,
  msatsLoadDateTime: -1,
} as const;

export const NEM12_400_INDEX = {
  type: 0,
  startInterval: 1,
  endInterval: 2,
  qualityMethod: 3,
  reasonCode: 4,
  reasonDescription: 5,
} as const;

export const NEM12_500_INDEX = {
  type: 0,
  transCode: 1,
  retServiceOrder: 2,
  readDateTime: 3,
  indexRead: 4,
} as const;

export const NEM12_900_INDEX = {
  type: 0,
} as const;
