"use client";
import { useSyncExternalStore } from "react";
import { PRODUCTS } from "./data";
import { track } from "./track";

export type CartItem = { id: string; q: number };
type State = { items: CartItem[]; open: boolean };

const KEY = "bq-cart";
const EMPTY: State = { items: [], open: false };
let state: State = EMPTY;
let loaded = false;
const subs = new Set<() => void>();

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "[]");
    if (Array.isArray(v)) state = { ...state, items: v.filter(i => PRODUCTS.some(p => p.id === i?.id && p.price != null) && i.q > 0) };
  } catch {}
}
function set(next: Partial<State>) {
  state = { ...state, ...next };
  if (next.items) try { localStorage.setItem(KEY, JSON.stringify(state.items)); } catch {}
  subs.forEach(f => f());
}

export const cart = {
  add(id: string, q = 1) {
    load();
    if (PRODUCTS.find(p => p.id === id)?.price == null) return;
    track("add_to_cart", { id, q });
    const has = state.items.some(i => i.id === id);
    set({ items: has ? state.items.map(i => (i.id === id ? { ...i, q: i.q + q } : i)) : [...state.items, { id, q }], open: true });
  },
  setQ(id: string, q: number) { set({ items: state.items.map(i => (i.id === id ? { ...i, q } : i)).filter(i => i.q > 0) }); },
  open() { set({ open: true }); },
  close() { set({ open: false }); },
};

const subscribe = (f: () => void) => { load(); subs.add(f); queueMicrotask(f); return () => { subs.delete(f); }; };
export const useCart = () => useSyncExternalStore(subscribe, () => { load(); return state; }, () => EMPTY);

export const cartTotal = (items: CartItem[]) => items.reduce((s, i) => s + (PRODUCTS.find(p => p.id === i.id)?.price || 0) * i.q, 0);
export const cartCount = (items: CartItem[]) => items.reduce((s, i) => s + i.q, 0);
