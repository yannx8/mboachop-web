import { priceIndex, totals } from "../basket/totals.ts";
import type { Money } from "../model/catalogue.ts";
import type { OrderStatus } from "../model/orders.ts";
import { loadShop, type Loaded } from "./load-shop.ts";
import { formatFcfa } from "./money.ts";

export interface PricedOrder {
  id: string;
  created: string;
  status: OrderStatus;
  total: Money;
}

export async function priceOrders(
  fetchFn: typeof fetch = fetch,
): Promise<Loaded<PricedOrder[]>> {
  const shop = await loadShop(fetchFn);
  if (!shop.ok) {
    return shop; // a failed load is passed on, not priced
  }

  const prices = priceIndex(shop.data.products);
  const priced = shop.data.orders.map((order) => {
    const basket = order.items.map((item) => ({
      productId: item.product_id,
      quantity: item.quantity,
    }));
    return {
      id: order.id,
      created: order.created,
      status: order.status,
      total: totals(basket, prices).total,
    };
  });

  // UTC timestamps ending in Z compare correctly as plain strings
  priced.sort((a, b) => a.created.localeCompare(b.created));
  return { ok: true, data: priced };
}

export const row = (order: PricedOrder): string =>
  `${order.created} ${order.status} ${formatFcfa(order.total)}`;
