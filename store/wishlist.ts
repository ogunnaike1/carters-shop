"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type State = { ids: string[]; toggle: (id: string) => void };
export const useWishlist = create<State>()(
  persist((set) => ({ ids: [], toggle: (id) => set((s) => ({ ids: s.ids.includes(id) ? s.ids.filter((x) => x !== id) : [...s.ids, id] })) }), { name: "carters-wishlist", version: 1 }),
);
