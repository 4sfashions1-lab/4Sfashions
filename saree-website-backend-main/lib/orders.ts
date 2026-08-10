import { prisma } from "@/lib/prisma";
import { Prisma } from "@prisma/client";

export type CartItemInput = {
  sareeId: string;
  quantity: number;
};

export class OrderError extends Error {
  status: number;
  constructor(message: string, status = 400) {
    super(message);
    this.status = status;
  }
}

/**
 * Validates a cart against live DB stock/prices and computes the trusted total.
 * Always recompute price server-side — never trust a client-supplied amount.
 */
export async function priceCart(items: CartItemInput[]) {
  if (!items?.length) {
    throw new OrderError("Cart is empty.");
  }

  const sareeIds = items.map((i) => i.sareeId);
  const sarees = await prisma.saree.findMany({ where: { id: { in: sareeIds } } });
  const sareeById = new Map(sarees.map((s) => [s.id, s]));

  let totalPrice = 0;
  const lines = items.map((item) => {
    const saree = sareeById.get(item.sareeId);
    if (!saree) {
      throw new OrderError(`Saree ${item.sareeId} was not found.`, 404);
    }
    if (item.quantity < 1) {
      throw new OrderError(`Invalid quantity for ${saree.name}.`);
    }
    if (saree.stock < item.quantity) {
      throw new OrderError(
        `Only ${saree.stock} unit(s) of "${saree.name}" left in stock.`,
        409
      );
    }
    const lineTotal = saree.price * item.quantity;
    totalPrice += lineTotal;
    return { saree, quantity: item.quantity, lineTotal };
  });

  return { lines, totalPrice };
}

/**
 * Creates one Order row per cart line and decrements Saree stock, all inside
 * a single transaction so a partial failure never leaves stock out of sync
 * with recorded orders.
 */
export async function createOrdersFromCart(
  customerName: string,
  items: CartItemInput[]
) {
  const { lines } = await priceCart(items);

  const orders = await prisma.$transaction(async (tx) => {
    const created = [];
    for (const line of lines) {
      // Re-check stock inside the transaction to avoid a race between two
      // simultaneous checkouts for the same saree.
      const updated = await tx.saree.updateMany({
        where: { id: line.saree.id, stock: { gte: line.quantity } },
        data: { stock: { decrement: line.quantity } },
      });
      if (updated.count === 0) {
        throw new OrderError(
          `"${line.saree.name}" just went out of stock. Please update your cart.`,
          409
        );
      }
      const order = await tx.order.create({
        data: {
          customerName,
          quantity: line.quantity,
          totalPrice: line.lineTotal,
          sareeId: line.saree.id,
        },
      });
      created.push(order);
    }
    return created;
  });

  return orders;
}

export function isPrismaKnownError(e: unknown): e is Prisma.PrismaClientKnownRequestError {
  return e instanceof Prisma.PrismaClientKnownRequestError;
}
