import React, { useState } from "react";
import axios from "axios";

/*
  AdvancedDemoPanels.jsx

  Kullanım:
  1) Bu dosyayı src/components/AdvancedDemoPanels.jsx olarak koy.
  2) DataMapperDemo.jsx içinde import et:
       import AdvancedDemoPanels from "./components/AdvancedDemoPanels";
     Eğer components klasörü kullanmayacaksan:
       import AdvancedDemoPanels from "./AdvancedDemoPanels";
  3) Demo ekranında uygun bir yere ekle:
       <AdvancedDemoPanels apiBase="https://localhost:7132/api" />

  Gerekli backend endpointleri:
    GET /api/Order/n-plus-one-demo
    GET /api/Order/optimized-demo
    GET /api/User/sql-injection-demo?email=...
*/

const defaultApiBase = "https://localhost:7132/api";

const S = {
  dark: "#020817",
  card: "#0b1628",
  panel: "#020d1a",
  border: "rgba(255,255,255,0.08)",
  text: "#e2e8f0",
  muted: "#94a3b8",
  dim: "#64748b",
  blue: "#3b82f6",
  green: "#10b981",
  greenText: "#6ee7b7",
  red: "#ef4444",
  redText: "#fca5a5",
  amber: "#f59e0b",
};

const box = (borderColor) => ({
  background: S.panel,
  border: `1px solid ${borderColor}`,
  borderRadius: 12,
  padding: 16,
});

const button = (color = S.blue) => ({
  background: `${color}22`,
  border: `1px solid ${color}55`,
  color: S.text,
  borderRadius: 10,
  padding: "10px 14px",
  cursor: "pointer",
  fontWeight: 800,
});

const code = {
  background: "rgba(0,0,0,0.28)",
  border: "1px solid rgba(255,255,255,0.07)",
  borderRadius: 8,
  padding: 10,
  fontFamily: "Consolas, 'Courier New', monospace",
  fontSize: 12,
  lineHeight: 1.75,
  color: S.muted,
  overflowX: "auto",
};

const heading = {
  color: "#f1f5f9",
  marginTop: 0,
  marginBottom: 8,
};

const Section = ({ title, children }) => (
  <div
    style={{
      marginTop: 28,
      background: "rgba(255,255,255,0.025)",
      border: `1px solid ${S.border}`,
      borderRadius: 16,
      padding: 22,
    }}
  >
    <h3 style={heading}>{title}</h3>
    {children}
  </div>
);

const OrderTable = ({ orders }) => {
  if (!orders || orders.length === 0) {
    return <div style={{ color: S.dim }}>Gösterilecek sipariş yok.</div>;
  }

  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ color: "#93c5fd", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <th style={th}>OrderId</th>
            <th style={th}>UserId</th>
            <th style={th}>UserName</th>
            <th style={th}>ProductId</th>
            <th style={th}>ProductName</th>
            <th style={th}>Quantity</th>
            <th style={th}>TotalPrice</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((o) => (
            <tr key={o.id} style={{ color: S.text, borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <td style={td}>{o.id}</td>
              <td style={td}>{o.userId}</td>
              <td style={td}>{o.userName ?? o.UserName ?? "-"}</td>
              <td style={td}>{o.productId}</td>
              <td style={td}>{o.productName ?? o.ProductName ?? "-"}</td>
              <td style={td}>{o.quantity}</td>
              <td style={td}>{o.totalPrice}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const UserResultTable = ({ users }) => {
  if (!users || users.length === 0) {
    return <div style={{ color: S.dim, marginTop: 12 }}>Kullanıcı dönmedi.</div>;
  }

  return (
    <div style={{ overflowX: "auto", marginTop: 12 }}>
      <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
        <thead>
          <tr style={{ color: "#93c5fd", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
            <th style={th}>Id</th>
            <th style={th}>Name</th>
            <th style={th}>Age</th>
            <th style={th}>Email</th>
          </tr>
        </thead>
        <tbody>
          {users.map((u) => (
            <tr key={u.id} style={{ color: S.text, borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <td style={td}>{u.id}</td>
              <td style={td}>{u.name ?? u.fullName}</td>
              <td style={td}>{u.age}</td>
              <td style={td}>{u.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const th = {
  textAlign: "left",
  padding: "8px 10px",
  whiteSpace: "nowrap",
};

const td = {
  padding: "8px 10px",
  color: S.text,
  whiteSpace: "nowrap",
};

const NPlusOneLiveDemo = ({ apiBase }) => {
  const [nPlusOneResult, setNPlusOneResult] = useState(null);
  const [optimizedResult, setOptimizedResult] = useState(null);
  const [loadingType, setLoadingType] = useState(null);
  const [error, setError] = useState("");

  const runNPlusOneDemo = async () => {
    setLoadingType("n1");
    setError("");
    try {
      const res = await axios.get(`${apiBase}/Order/n-plus-one-demo`);
      setNPlusOneResult(res.data);
    } catch (err) {
      setError(err.response?.data || err.message || "N+1 demo endpoint'i çalışmadı.");
    } finally {
      setLoadingType(null);
    }
  };

  const runOptimizedDemo = async () => {
    setLoadingType("opt");
    setError("");
    try {
      const res = await axios.get(`${apiBase}/Order/optimized-demo`);
      setOptimizedResult(res.data);
    } catch (err) {
      setError(err.response?.data || err.message || "Optimized demo endpoint'i çalışmadı.");
    } finally {
      setLoadingType(null);
    }
  };

  const shownOrders = optimizedResult?.data || nPlusOneResult?.data || [];

  return (
    <Section title="Orders Üzerinden N+1 / Include Karşılaştırması">
      <p style={{ color: S.muted, lineHeight: 1.7 }}>
        Aynı sipariş verisi iki farklı backend akışıyla okunur. N+1 tarafı her sipariş için User ve Product bilgisini ayrı ayrı sorgular.
        Optimize tarafı ilişkili User/Product bilgisini Include/Select mantığıyla birlikte yükler.
      </p>

      <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
        <button style={button(S.red)} onClick={runNPlusOneDemo} disabled={!!loadingType}>
          {loadingType === "n1" ? "Çalışıyor..." : "N+1 Demo Çalıştır"}
        </button>
        <button style={button(S.green)} onClick={runOptimizedDemo} disabled={!!loadingType}>
          {loadingType === "opt" ? "Çalışıyor..." : "Optimize Demo Çalıştır"}
        </button>
      </div>

      {error && (
        <div style={{ ...box("rgba(239,68,68,0.35)"), color: S.redText, marginBottom: 16 }}>
          {String(error)}
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
        <div style={box("rgba(239,68,68,0.25)")}>
          <h4 style={{ ...heading, color: S.redText }}>N+1 Yaklaşımı</h4>

          {!nPlusOneResult && <p style={{ color: S.dim }}>Henüz çalıştırılmadı.</p>}

          {nPlusOneResult && (
            <>
              <div style={{ color: S.text, marginBottom: 8 }}>
                Sipariş sayısı: <b>{nPlusOneResult.orderCount}</b>
              </div>
              <div style={{ color: S.text, marginBottom: 8 }}>
                Formül: <b>{nPlusOneResult.formula}</b>
              </div>
              <div style={{ color: S.redText, marginBottom: 14 }}>
                Yaklaşık sorgu sayısı: <b>{nPlusOneResult.queryCount}</b>
              </div>

              <div style={code}>
                {nPlusOneResult.steps?.map((step, i) => (
                  <div key={i} style={{ marginBottom: 6 }}>
                    {step}
                  </div>
                ))}
              </div>
            </>
          )}
        </div>

        <div style={box("rgba(16,185,129,0.25)")}>
          <h4 style={{ ...heading, color: S.greenText }}>Include / Optimize Yaklaşımı</h4>

          {!optimizedResult && <p style={{ color: S.dim }}>Henüz çalıştırılmadı.</p>}

          {optimizedResult && (
            <>
              <div style={{ color: S.text, marginBottom: 8 }}>
                Kullanılan yöntem:
              </div>
              <div style={{ ...code, color: S.greenText, marginBottom: 12 }}>
                {optimizedResult.usedMethod}
              </div>

              <div style={{ color: S.greenText, marginBottom: 12 }}>
                Yaklaşık sorgu sayısı: <b>{optimizedResult.approximateQueryCount}</b>
              </div>

              <div style={{ color: S.muted, lineHeight: 1.7 }}>
                Sonuçta aynı Order listesi UserName ve ProductName ile döner;
                fark, her satır için ayrı User/Product sorgusu atılmamasıdır.
              </div>
            </>
          )}
        </div>
      </div>

      {shownOrders.length > 0 && (
        <div style={{ marginTop: 20 }}>
          <h4 style={{ color: "#f1f5f9" }}>Backend'den Dönen Sipariş Verisi</h4>
          <OrderTable orders={shownOrders} />
        </div>
      )}
    </Section>
  );
};

const SqlInjectionLiveDemo = ({ apiBase }) => {
  const [emailInput, setEmailInput] = useState("ali@example.com' OR '1'='1");
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const runSqlInjectionDemo = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(`${apiBase}/User/sql-injection-demo`, {
        params: { email: emailInput },
      });
      setResult(res.data);
    } catch (err) {
      setError(err.response?.data || err.message || "SQL injection demo endpoint'i çalışmadı.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section title="Users Tablosu Üzerinden SQL Injection Denemesi">
      <p style={{ color: S.muted, lineHeight: 1.7 }}>
        Aynı email girdisi iki farklı backend akışıyla karşılaştırılır:
        güvenli EF Core / LINQ araması ve riskli string SQL simülasyonu.
      </p>

      <div style={{ display: "flex", gap: 12, marginBottom: 18, flexWrap: "wrap" }}>
        <input
          value={emailInput}
          onChange={(e) => setEmailInput(e.target.value)}
          style={{
            flex: 1,
            minWidth: 280,
            background: S.panel,
            border: "1px solid rgba(255,255,255,0.12)",
            borderRadius: 10,
            padding: "12px 14px",
            color: S.text,
            fontFamily: "Consolas, 'Courier New', monospace",
          }}
        />

        <button style={button(S.blue)} onClick={runSqlInjectionDemo} disabled={loading}>
          {loading ? "Çalışıyor..." : "Denemeyi Çalıştır"}
        </button>
      </div>

      {error && (
        <div style={{ ...box("rgba(239,68,68,0.35)"), color: S.redText, marginBottom: 16 }}>
          {String(error)}
        </div>
      )}

      {result && (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 18 }}>
          <div style={box("rgba(16,185,129,0.25)")}>
            <h4 style={{ ...heading, color: S.greenText }}>Güvenli EF Core / LINQ</h4>

            <div style={code}>
              <div>LINQ: {result.safeEfCoreLinq.linq}</div>
              <div>SQL: {result.safeEfCoreLinq.sqlShape}</div>
              <div>{result.safeEfCoreLinq.parameter}</div>
            </div>

            <div
              style={{
                marginTop: 14,
                background: "rgba(16,185,129,0.08)",
                border: "1px solid rgba(16,185,129,0.18)",
                borderRadius: 8,
                padding: 12,
                color: S.greenText,
                fontWeight: 800,
              }}
            >
              Sonuç: {result.safeEfCoreLinq.resultCount} kullanıcı
            </div>

            <p style={{ color: S.muted, lineHeight: 1.7 }}>
              {result.safeEfCoreLinq.meaning}
            </p>

            <UserResultTable users={result.safeEfCoreLinq.result} />
          </div>

          <div style={box("rgba(239,68,68,0.25)")}>
            <h4 style={{ ...heading, color: S.redText }}>Riskli String SQL Simülasyonu</h4>

            <div style={{ ...code, color: S.redText, border: "1px solid rgba(239,68,68,0.18)" }}>
              {result.unsafeStringSqlSimulation.sqlIfConcatenated}
            </div>

            <div
              style={{
                marginTop: 14,
                background: "rgba(239,68,68,0.08)",
                border: "1px solid rgba(239,68,68,0.18)",
                borderRadius: 8,
                padding: 12,
                color: S.redText,
                fontWeight: 800,
              }}
            >
              Simülasyon sonucu: {result.unsafeStringSqlSimulation.resultCount} kullanıcı
            </div>

            <p style={{ color: S.muted, lineHeight: 1.7 }}>
              {result.unsafeStringSqlSimulation.meaning}
            </p>

            <UserResultTable users={result.unsafeStringSqlSimulation.result} />
          </div>
        </div>
      )}
    </Section>
  );
};

export default function AdvancedDemoPanels({ apiBase = defaultApiBase }) {
  return (
    <div style={{ marginTop: 28 }}>
      <NPlusOneLiveDemo apiBase={apiBase} />
      <SqlInjectionLiveDemo apiBase={apiBase} />
    </div>
  );
}
