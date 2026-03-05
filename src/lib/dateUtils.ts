export function parseNemDateTime(nemDatetime: string) {
  const lengthOfNemDatetime = nemDatetime.length;

  switch (lengthOfNemDatetime) {
    case 8: {
      const year = nemDatetime.slice(0, 4);
      const month = nemDatetime.slice(4, 6);
      const day = nemDatetime.slice(6, 8);
      return new Date(`${year}-${month}-${day}T00:00`).toISOString();
    }
    case 12: {
      const year = nemDatetime.slice(0, 4);
      const month = nemDatetime.slice(4, 6);
      const day = nemDatetime.slice(6, 8);
      const hours = nemDatetime.slice(8, 10);
      const mins = nemDatetime.slice(10, 12);
      return new Date(`${year}-${month}-${day}T${hours}:${mins}`).toISOString();
    }
    case 14: {
      const year = nemDatetime.slice(0, 4);
      const month = nemDatetime.slice(4, 6);
      const day = nemDatetime.slice(6, 8);
      const hours = nemDatetime.slice(8, 10);
      const mins = nemDatetime.slice(10, 12);
      const secs = nemDatetime.slice(12, 14);
      return new Date(
        `${year}-${month}-${day}T${hours}:${mins}:${secs}`,
      ).toISOString();
    }

    default:
      return "Invalid datetime";
  }
}
