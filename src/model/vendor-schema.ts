import { z } from "zod";

// "HH:MM": hour 00-23, minute 00-59
const Time = z.string().regex(/^([01][0-9]|2[0-3]):[0-5][0-9]$/);

export const VendorSchema = z
  .strictObject({
    id: z.uuid(),
    name: z.string().min(1),
    kind: z.string(),
    market_id: z.uuid(),
    phone: z.string().regex(/^6[0-9]{8}$/),
    opensAt: Time,
    closesAt: Time,
  })
  .refine(
    (v) => v.opensAt < v.closesAt,
    { message: "A vendor must open before it closes", path: ["closesAt"] },
  );