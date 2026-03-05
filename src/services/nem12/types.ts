import type { ValueOf } from "../types";

export const Nem12RecordTypes = {
  100: "100",
  200: "200",
  300: "300",
  400: "400",
  500: "500",
  900: "900",
} as const;
export type Nem12RecordType = ValueOf<typeof Nem12RecordTypes>;

export interface Nem12HeaderRecord {
  type: "100";
  versionHeader: string;
  dateTime: string;
  fromParticipant: string;
  toParticipant: string;
}

export interface Nem12NmiDataDetails {
  type: "200";
  nmi: string;
  nmiConfiguration: string;
  registerId: string;
  nmiSuffix: string;
  mdmDataStramIdentifier: string;
  meterSerialNumber: string;
  uom: string;
  intervalLength: IntervalType;
  nextScheduledReadDate: string;
  intervalData?: Nem12IntervalData[];
  intervalEvents?: Nem12IntervalEvent[];
  b2bDetails?: Nem12B2BDetails[];
}

export type QualityMethodType = `${QualityFlagType}${number | undefined}`;
export interface Nem12IntervalData {
  type: "300";
  intervalDate: string;
  intervalValues: string[];
  qualityMethod: QualityMethodType;
  reasonCode?: string;
  reasonDescription: string;
  updateDateTime: string;
  msatsLoadDateTime: string;
}

export interface Nem12IntervalEvent {
  type: "400";
  startInterval: string;
  endInterval: string;
  qualityMethod: string;
  reasonCode: string;
  reasonDescription: string;
}

export interface Nem12B2BDetails {
  type: "500";
  transCode: string;
  retServiceOrder: string;
  readDateTime: string;
  indexRead: string;
}

export interface Nem12FooterRecord {
  type: "900";
}

export type Nem12Record =
  | Nem12HeaderRecord
  | Nem12NmiDataDetails
  | Nem12IntervalData
  | Nem12IntervalEvent
  | Nem12B2BDetails
  | Nem12FooterRecord;

export type GroupedNem12NmiDataDetails = Nem12NmiDataDetails & {
  intervalData: Nem12IntervalData[];
  intervalEvents: Nem12IntervalEvent[];
  b2bDetails: Nem12B2BDetails[];
};
export type GroupedNem12Record =
  | Nem12HeaderRecord
  | GroupedNem12NmiDataDetails
  | Nem12FooterRecord;

export const Intervals = {
  5: "5",
  10: "10",
  30: "30",
} as const;
export type IntervalType = ValueOf<typeof Intervals>;

export const QualityFlags = {
  A: "A",
  E: "E",
  F: "F",
  S: "S",
  V: "V",
} as const;
export type QualityFlagType = ValueOf<typeof QualityFlags>;
