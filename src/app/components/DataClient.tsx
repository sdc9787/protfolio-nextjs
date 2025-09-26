"use client";

import { useEffect, useState } from "react";

type Sample = {
  site: string;
  version: string;
  updated: string;
  projects: { id: number; title: string; description: string }[];
};

export default function DataClient() {
  const [data, setData] = useState<Sample | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    fetch("/data/sample.json")
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (mounted) setData(json as Sample);
      })
      .catch((err) => {
        console.error(err);
        if (mounted) setError(String(err));
      });
    return () => {
      mounted = false;
    };
  }, []);

  if (error) return <div style={{ color: "crimson" }}>Error loading data: {error}</div>;
  if (!data) return <div>Loading...</div>;

  return (
    <section>
      <h2 style={{ marginTop: 0 }}>{data.site} — data</h2>
      <p>
        Version: {data.version} (updated {data.updated})
      </p>
      <ul>
        {data.projects.map((p) => (
          <li key={p.id} style={{ marginBottom: "0.5rem" }}>
            <strong>{p.title}</strong>
            <div style={{ color: "#444" }}>{p.description}</div>
          </li>
        ))}
      </ul>
    </section>
  );
}
