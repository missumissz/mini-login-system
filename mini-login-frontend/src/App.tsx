import { useState } from "react";
import "./App.css";

type ApiResult = {
  ok: boolean;
  message: string;
};

export default function App() {
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("123456");

  const [loading, setLoading] = useState(false);
  const [apiResult, setApiResult] = useState<ApiResult | null>(null);
  const [statusCode, setStatusCode] = useState<number | null>(null);

  async function handlePing() {
    setLoading(true);
    setApiResult(null);
    setStatusCode(null);

    try {
      const res = await fetch("/api/ping");
      const text = await res.text();
      setStatusCode(res.status);
      setApiResult({ ok: res.ok, message: text });
    } catch (e) {
      setApiResult({ ok: false, message: "Network error: failed to reach server." });
    } finally {
      setLoading(false);
    }
  }

  async function handleLogin() {
    setLoading(true);
    setApiResult(null);
    setStatusCode(null);

    try {
      const res = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      // 现在后端返回 JSON，所以用 res.json()
      const data = (await res.json()) as ApiResult;

      setStatusCode(res.status);
      setApiResult(data);
    } catch (e) {
      setApiResult({ ok: false, message: "Network error: failed to reach server." });
    } finally {
      setLoading(false);
    }
  }

  const isSuccess = apiResult?.ok === true;
  const isError = apiResult?.ok === false;

  return (
    <div style={{ maxWidth: 420, margin: "40px auto", fontFamily: "system-ui" }}>
      <h2>Mini Login</h2>

      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <button onClick={handlePing} disabled={loading} style={{ padding: 10 }}>
          {loading ? "Loading..." : "Test Ping"}
        </button>

        <label>
          Username
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={{ width: "100%", padding: 8, marginTop: 6 }}
          />
        </label>

        <label>
          Password
          <input
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            type="password"
            style={{ width: "100%", padding: 8, marginTop: 6 }}
          />
        </label>

        <button onClick={handleLogin} disabled={loading} style={{ padding: 10 }}>
          {loading ? "Logging in..." : "Login"}
        </button>

        {apiResult && (
          <div
            style={{
              marginTop: 8,
              padding: 12,
              borderRadius: 8,
              border: "1px solid #e5e7eb",
              background: isSuccess ? "#ecfdf5" : isError ? "#fef2f2" : "#f6f8fa",
            }}
          >
            <div style={{ fontWeight: 600, marginBottom: 6 }}>
              {isSuccess ? "✅ Success" : "❌ Failed"}
              {statusCode !== null ? ` (HTTP ${statusCode})` : ""}
            </div>
            <div>{apiResult.message}</div>
          </div>
        )}
      </div>
    </div>
  );
}