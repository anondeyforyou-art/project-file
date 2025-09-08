"use client";

import { useEffect, useState } from "react";
import { fetchWithCache } from "../utils/cache";

type Item = { id: number; title: string };

export default function DataFetcher() {
  const [items, setItems] = useState<Item[] | null>(null);

  useEffect(() => {
    fetchWithCache<Item[]>("posts", "/api/posts").then(setItems);
  }, []);

  if (!items) return <p>Loading data…</p>;

  return (
    <ul>
      {items.map((it) => (
        <li key={it.id}>{it.title}</li>
      ))}
    </ul>
  );
}