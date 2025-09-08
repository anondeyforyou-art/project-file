export async function fetchWithCache<T = unknown>(key: string, url: string): Promise<T> {
  if (typeof window !== "undefined") {
    const cached = localStorage.getItem(key);
    if (cached) {
      console.log(`[cache] hit for ${key}`);
      return JSON.parse(cached) as T;
    }
  }

  console.log(`[cache] miss for ${key}, fetching ${url}`);
  const res = await fetch(url);
  const data = (await res.json()) as T;

  if (typeof window !== "undefined") {
    localStorage.setItem(key, JSON.stringify(data));
  }
  return data;
}