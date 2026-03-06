import {
  Nem12RecordTypes,
  QualityFlags,
  type IntervalType,
  type Nem12B2BDetails,
  type Nem12FooterRecord,
  type Nem12HeaderRecord,
  type Nem12IntervalData,
  type Nem12IntervalEvent,
  type Nem12NmiDataDetails,
  type Nem12RecordType,
  type QualityMethodType,
} from "@/types";
import { parseNemDateTime } from "./parseNemDateTime";
import { getTotalCellCountIn300 } from "../validators/validate300Block";
import { validateNem12Row } from "../validators/validateNem12Row";

export function parseNem12Row(row: string[], interval: IntervalType | null) {
  validateNem12Row(row);

  const type = row[0] as Nem12RecordType;

  switch (type) {
    case Nem12RecordTypes[100]:
      return parse100(row);

    case Nem12RecordTypes[200]:
      return parse200(row);

    case Nem12RecordTypes[300]:
      return parse300(row, interval);

    case Nem12RecordTypes[400]:
      return parse400(row);

    case Nem12RecordTypes[500]:
      return parse500(row);

    case Nem12RecordTypes[900]:
      return parse900();

    default:
      throw new Error(`Unsupported NEM12 record type: ${type}`);
  }
}

function parse100(row: string[]): Nem12HeaderRecord {
  const header: Nem12HeaderRecord = {
    type: "100",
    versionHeader: row[1],
    dateTime: parseNemDateTime(row[2]),
    fromParticipant: row[3],
    toParticipant: row[4],
  };
  return header;
}

function parse200(row: string[]): Nem12NmiDataDetails {
  const nmiDataDetails: Nem12NmiDataDetails = {
    type: "200",
    nmi: row[1],
    nmiConfiguration: row[2],
    registerId: row[3],
    nmiSuffix: row[4],
    mdmDataStramIdentifier: row[5],
    meterSerialNumber: row[6],
    uom: row[7],
    intervalLength: row[8] as IntervalType,
    nextScheduledReadDate: parseNemDateTime(row[9]),
  };
  return nmiDataDetails;
}

// todo: find ways to refactor this
function parse300(
  row: string[],
  interval: IntervalType | null,
): Nem12IntervalData {
  if (!interval) {
    throw new Error(
      "300 record encountered before 200 record interval definition",
    );
  }

  const intervalMinutes = Number(interval);
  const totalIntervals = (24 * 60) / intervalMinutes;

  // validate correct number of interval data
  // todo: fix this to check if the row consist of reason code or not. getTotalCellCountIn300 extra value could be 6 or 7
  if (row.length !== getTotalCellCountIn300(totalIntervals)) {
    throw new Error(
      "Interval data count does not match interval length stated in NEM12",
    );
  }

  const qualityMethod = row[totalIntervals + 2] as QualityMethodType;
  const hasReasonCode =
    qualityMethod[0] !== QualityFlags.V &&
    totalIntervals + 3 === row.length - 4;

  const intervalData: Nem12IntervalData = {
    type: "300",
    intervalDate: parseNemDateTime(row[1]),
    intervalValues: row.slice(2, totalIntervals + 2),
    qualityMethod,
    ...(hasReasonCode ? { reasonCode: row[totalIntervals + 3] } : {}),
    reasonDescription: row[row.length - 3],
    updateDateTime: parseNemDateTime(row[row.length - 2]),
    msatsLoadDateTime: parseNemDateTime(row[row.length - 1]),
  };

  // todo: add validation here

  return intervalData;
}

function parse400(row: string[]): Nem12IntervalEvent {
  const intervalEvent: Nem12IntervalEvent = {
    type: "400",
    startInterval: row[1],
    endInterval: row[2],
    qualityMethod: row[3],
    reasonCode: row[4],
    reasonDescription: row[5],
  };
  return intervalEvent;
}

function parse500(row: string[]): Nem12B2BDetails {
  const b2bDetails: Nem12B2BDetails = {
    type: "500",
    transCode: row[1],
    retServiceOrder: row[2],
    readDateTime: parseNemDateTime(row[3]),
    indexRead: row[4],
  };
  return b2bDetails;
}

function parse900(): Nem12FooterRecord {
  const footer: Nem12FooterRecord = {
    type: "900",
  };
  return footer;
}
