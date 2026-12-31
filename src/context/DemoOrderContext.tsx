import React, { createContext, useContext, useRef, useState } from 'react';
import type { Product } from '../types/product';

export type CheckoutCart = {
  items: readonly { product: Product; quantity: number }[];
  subtotalPaisa: number;
  deliveryPaisa: number;
  totalPaisa: number;
};

export type DemoOrder = Readonly<
  Omit<CheckoutCart, 'items'> & {
    id: string;
    createdAt: number;
    items: readonly Readonly<{
      productId: string;
      name: string;
      quantity: number;
      unitPricePaisa: number;
    }>[];
  }
>;

type Orders = {
  orders: readonly DemoOrder[];
  recordOrder: (cart: CheckoutCart) => DemoOrder;
};

const Context = createContext<Orders | null>(null);

export function DemoOrderProvider({ children }: React.PropsWithChildren) {
  const [orders, setOrders] = useState<DemoOrder[]>([]);
  const sequence = useRef(0);

  function recordOrder({
    items,
    subtotalPaisa,
    deliveryPaisa,
    totalPaisa,
  }: CheckoutCart) {
    if (!items.length) {
      throw new Error('Empty cart');
    }
    const order: DemoOrder = {
      id: 'DEMO-' + String(++sequence.current).padStart(4, '0'),
      createdAt: Date.now(),
      items: items.map(({ product, quantity }) => ({
        productId: product.id,
        name: product.name,
        quantity,
        unitPricePaisa: product.pricePaisa,
      })),
      subtotalPaisa,
      deliveryPaisa,
      totalPaisa,
    };
    setOrders(previous => [order, ...previous]);
    return order;
  }

  return (
    <Context.Provider value={{ orders, recordOrder }}>
      {children}
    </Context.Provider>
  );
}

export function useDemoOrders() {
  const value = useContext(Context);
  if (!value) {
    throw new Error('Mount DemoOrderProvider above checkout screens');
  }
  return value;
}
