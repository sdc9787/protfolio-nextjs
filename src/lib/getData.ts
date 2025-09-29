import fs from "fs/promises";
import path from "path";

export type Project = { id: number; title: string; description: string };
export type Sample = {
  site: string;
  version: string;
  updated: string;
  projects: Project[];
};

const dataFilePath = "data.json";

/**
 * 로컬 디스크에서 샘플 데이터를 읽어옴 (서버 측).
 * app 디렉터리의 서버 컴포넌트 내부에서 사용.
 */
export async function getDataServer(): Promise<Sample> {
  const filePath = path.join(process.cwd(), "public", "data", dataFilePath);
  const txt = await fs.readFile(filePath, "utf8");
  return JSON.parse(txt) as Sample;
}

/**
 * public 폴더에 있는 샘플 데이터를 브라우저에서 가져옴 (클라이언트 측).
 */
export async function getDataClient(): Promise<Sample> {
  const res = await fetch("/data/" + dataFilePath);
  if (!res.ok) throw new Error(`Failed to fetch ${dataFilePath}: ${res.status}`);
  return (await res.json()) as Sample;
}

/**
 * 환경에 따라 서버/클라이언트 구현을 자동 선택하는 편의용 참조입니다.
 * 참고: 번들러가 사용되지 않는 분기를 제거(tree-shake)할 수 있으므로,
 * 가능하면 서버/클라이언트용 함수를 명시적으로 import 하는 것을 권장합니다.
 */
export const getData = typeof window === "undefined" ? getDataServer : getDataClient;
