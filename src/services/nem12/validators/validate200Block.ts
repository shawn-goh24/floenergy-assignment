import type { GroupedNem12Record } from "@/types";

// To check for missing 300 block inside 200 block
// todo: might not be needed
export function checkForErrorsIn200Block(records: GroupedNem12Record[]) {
  const errors: Error[] = [];
  records.forEach((record) => {
    if (record.type === "200" && record.intervalData.length === 0) {
      errors.push({
        name: "Missing 300 block",
        message: "Missing 300 block",
        stack: undefined,
      });
    }
  });

  if (!errors.length) return { errors: null };

  return { errors };
}
