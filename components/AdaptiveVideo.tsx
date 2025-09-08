"use client";

import { useEffect, useState } from "react";
import { getNetworkQuality } from "../utils/networkMonitor";

const sources = {
  high: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4",
  medium: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
  low: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
};

export default function AdaptiveVideo() {
  const [quality, setQuality] = useState<"high" | "medium" | "low">("medium");

  useEffect(() => {
    const update = () => setQuality(getNetworkQuality());
    update();

    const conn = (navigator as any)?.connection;
    if (conn?.addEventListener) {
      conn.addEventListener("change", update);
      return () => conn.removeEventListener("change", update);
    }
  }, []);

  return (
    <div>
      <p>Current quality: <strong>{quality}</strong></p>
      <video controls width="100%">
        <source src={sources[quality]} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </div>
  );
}