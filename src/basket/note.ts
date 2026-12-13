import type { Basket } from "./basket.ts";

export const MAX_NOTE_LENGTH = 140;

export type NoteResult =
  | { ok: true; basket: Basket }
  | { ok: false; error: "NOTE_TOO_LONG" | "NOT_IN_BASKET" };

export function setNote(
  basket: Basket,
  productId: string,
  note: string,
): NoteResult {
  const inBasket = basket.some((line) => line.productId === productId);
  if (!inBasket) {
    return { ok: false, error: "NOT_IN_BASKET" };
  }

  const text = note.trim();
  if (text.length > MAX_NOTE_LENGTH) {
    return { ok: false, error: "NOTE_TOO_LONG" };
  }

  const newBasket = basket.map((line) => {
    if (line.productId !== productId) {
      return line; // another product: unchanged
    }
    if (text === "") {
      const { note: _removed, ...withoutNote } = line; // drop the note key
      return withoutNote;
    }
    return { ...line, note: text };
  });

  return { ok: true, basket: newBasket };
}
