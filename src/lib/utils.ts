import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/* For testing */
export function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
