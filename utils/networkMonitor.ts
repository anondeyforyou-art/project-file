export function getNetworkQuality(): "high" | "medium" | "low" {
  if (typeof navigator !== "undefined" && "connection" in navigator) {
    const connection = (navigator as any).connection;
    const downlink: number = connection.downlink || 1;

    if (downlink >= 5) return "high";
    if (downlink >= 2) return "medium";
    return "low";
  }
  return "medium";
}