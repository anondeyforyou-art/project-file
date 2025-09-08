import AdaptiveVideo from "../components/AdaptiveVideo";
import ContentPrioritization from "../components/ContentPrioritization";
import DataFetcher from "../components/DataFetcher";

export default function Page() {
  return (
    <main style={{ maxWidth: 900, margin: "0 auto", padding: "1rem" }}>
      <h1>Adaptive Web Prototype</h1>
      <p>Demonstration of multimedia quality adjustment, content prioritization, and caching.</p>

      <h2 style={{ marginTop: 24 }}>1) Dynamic Multimedia Quality</h2>
      <AdaptiveVideo />

      <h2 style={{ marginTop: 24 }}>2) Content Prioritization</h2>
      <ContentPrioritization />

      <h2 style={{ marginTop: 24 }}>3) Resource Allocation (Caching)</h2>
      <DataFetcher />
    </main>
  );
}