import React, { createContext, useContext, useState } from 'react';

type Saved = { ids: string[]; toggle: (id: string) => void };
const Wishlist = createContext<Saved | null>(null);
export function WishlistProvider({ children }: { children: React.ReactNode }) {
  const [ids, setIds] = useState<string[]>([]);
  function toggle(id: string) {
    setIds(old =>
      old.includes(id) ? old.filter(key => key !== id) : [...old, id],
    );
  }
  return (
    <Wishlist.Provider value={{ ids, toggle }}>{children}</Wishlist.Provider>
  );
}
export function useWishlist() {
  const value = useContext(Wishlist);
  if (!value)
    throw new Error('Mount WishlistProvider above the shopping screens');
  return value;
}
