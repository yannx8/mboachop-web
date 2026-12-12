import type { Vendor } from "./menu.ts";

export function isOpenAt(
  vendor: Pick<Vendor, "opensAt" | "closesAt">,
  time: string,
): boolean {
  return time >= vendor.opensAt && time < vendor.closesAt;
}
