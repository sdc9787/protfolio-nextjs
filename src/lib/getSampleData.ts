import fs from "fs/promises";
import path from "path";

export type Project = { id: number; title: string; description: string };
export type Sample = {
  site: string;
  version: string;
  updated: string;
  projects: Project[];
};

/**
 * Read sample data from disk (server-side). Use inside server components.
 */
export async function getSampleDataServer(): Promise<Sample> {
  const filePath = path.join(process.cwd(), "public", "data", "sample.json");
  const txt = await fs.readFile(filePath, "utf8");
  return JSON.parse(txt) as Sample;
}

/**
 * Fetch sample data from the public folder (client-side).
 */
export async function getSampleDataClient(): Promise<Sample> {
  const res = await fetch("/data/sample.json");
  if (!res.ok) throw new Error(`Failed to fetch sample.json: ${res.status}`);
  return (await res.json()) as Sample;
}

/**
 * Convenience: pick server or client implementation depending on environment.
 * Note: bundlers may tree-shake unused branches; prefer importing server/client directly when possible.
 */
export const getSampleData = typeof window === "undefined" ? getSampleDataServer : getSampleDataClient;
