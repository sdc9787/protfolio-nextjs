import { getDataServer } from "../lib/getData";


export default async function Home() {
  const data = await getDataServer();

  return (
    <main style={{ padding: "3rem", maxWidth: 900, margin: "0 auto" }}>
      <h1 style={{ marginTop: 0 }}>프로젝트 데이터 (서버에서 읽음)</h1>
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
    </main>
  );
}
