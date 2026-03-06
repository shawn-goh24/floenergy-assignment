/**
 * Converts a number of bytes into a human-readable string using binary units
 * (Bytes, KB, MB, GB, TB, PB)
 *
 * @param bytes - The number of bytes to format
 * @param decimals - The number of decimal places to include in the return value
 * Defaults to 2, negative treated as 0
 *
 * @returns - A formatted string representing the size
 */
export function formatBytes(bytes: number, decimals = 2): string {
  if (!+bytes) return "0 Bytes";

  const k = 1024;
  const dm = decimals < 0 ? 0 : decimals;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB", "PB"];

  const unitIndex = Math.min(
    Math.floor(Math.log(bytes) / Math.log(k)),
    sizes.length - 1,
  );

  return `${parseFloat((bytes / Math.pow(k, unitIndex)).toFixed(dm))} ${sizes[unitIndex]}`;
}
