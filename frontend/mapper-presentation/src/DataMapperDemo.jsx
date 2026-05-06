import React, { useEffect, useMemo, useState } from "react";
import axios from "axios";

const API_BASE = "https://localhost:7132/api";

const api = axios.create({
  baseURL: API_BASE,
});

const S = {
  mono: "'Courier New', 'Consolas', monospace",
  sans: "'Georgia', 'Times New Roman', serif",
  blue: "#3b82f6",
  amber: "#f59e0b",
  green: "#10b981",
  red: "#ef4444",
  purple: "#a855f7",
  cyan: "#06b6d4",
  dark: "#020817",
  card: "#0b1628",
  soft: "rgba(255,255,255,0.035)",
  border: "rgba(255,255,255,0.08)",
};

const safeText = (err, fallback) => {
  const data = err?.response?.data;
  if (typeof data === "string") return data;
  if (data?.message) return data.message;
  return fallback;
};

const money = (value) => {
  const n = Number(value ?? 0);
  return new Intl.NumberFormat("tr-TR", {
    style: "currency",
    currency: "TRY",
    maximumFractionDigits: 2,
  }).format(n);
};

const box = (color) => ({
  background: S.card,
  border: `1px solid ${S.border}`,
  borderTop: `3px solid ${color}`,
  borderRadius: 16,
  padding: 20,
  boxShadow: `0 20px 80px rgba(0,0,0,0.18)`,
});

const inputStyle = {
  width: "100%",
  boxSizing: "border-box",
  background: "#020d1a",
  border: "1px solid rgba(255,255,255,0.11)",
  borderRadius: 10,
  color: "#e2e8f0",
  padding: "11px 12px",
  outline: "none",
  fontSize: 13,
};

const buttonStyle = (color, disabled = false) => ({
  width: "100%",
  padding: "12px 14px",
  border: "none",
  borderRadius: 10,
  color: disabled ? "#64748b" : "#fff",
  background: disabled ? "rgba(255,255,255,0.06)" : `linear-gradient(135deg, ${color}, ${color}bb)`,
  cursor: disabled ? "not-allowed" : "pointer",
  fontWeight: 800,
  fontSize: 13,
});

const Label = ({ children }) => (
  <label style={{ display: "block", color: "#64748b", fontSize: 11, marginBottom: 6, letterSpacing: 0.6 }}>
    {children}
  </label>
);

const Field = ({ label, ...props }) => (
  <div style={{ marginBottom: 12 }}>
    <Label>{label}</Label>
    <input {...props} style={inputStyle} />
  </div>
);

const SelectField = ({ label, children, ...props }) => (
  <div style={{ marginBottom: 12 }}>
    <Label>{label}</Label>
    <select {...props} style={inputStyle}>{children}</select>
  </div>
);

const SectionTitle = ({ color, icon, title, sub }) => (
  <div style={{ marginBottom: 16 }}>
    <div style={{ color, fontSize: 11, letterSpacing: 2, fontWeight: 900, textTransform: "uppercase" }}>
      {icon} {title}
    </div>
    {sub && <div style={{ color: "#64748b", fontSize: 12, marginTop: 6, lineHeight: 1.6 }}>{sub}</div>}
  </div>
);

const CodeLine = ({ children, color = "#94a3b8" }) => (
  <div style={{ color, fontFamily: S.mono, fontSize: 12.2, lineHeight: 1.9 }}>{children}</div>
);

const IntroScreen = ({ onStart }) => {
  const [fade, setFade] = useState(false);
  useEffect(() => {
    setTimeout(() => setFade(true), 80);
  }, []);

  const Card = ({ icon, title, sub, color }) => (
    <div
      style={{
        background: "rgba(255,255,255,0.025)",
        border: `1px solid ${color}33`,
        borderTop: `3px solid ${color}`,
        borderRadius: 14,
        padding: "24px 20px",
      }}
    >
      <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
      <div
        style={{
          color,
          fontWeight: 800,
          fontSize: 13,
          letterSpacing: 1.5,
          textTransform: "uppercase",
          marginBottom: 10,
        }}
      >
        {title}
      </div>
      <div style={{ color: "#64748b", fontSize: 13.5, lineHeight: 1.8 }}>
        {sub}
      </div>
    </div>
  );

  const Check = ({ children }) => (
    <div
      style={{
        display: "flex",
        gap: 10,
        alignItems: "flex-start",
        marginBottom: 12,
      }}
    >
      <span
        style={{ color: S.blue, fontWeight: 900, flexShrink: 0, marginTop: 1 }}
      >
        ✓
      </span>
      <span style={{ color: "#94a3b8", fontSize: 13.5, lineHeight: 1.65 }}>
        {children}
      </span>
    </div>
  );

  const Problem = ({ left, right }) => (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        marginBottom: 12,
      }}
    >
      <div
        style={{
          flex: 1,
          background: "rgba(239,68,68,0.08)",
          border: "1px solid rgba(239,68,68,0.2)",
          borderRadius: 8,
          padding: "10px 14px",
          fontFamily: S.mono,
          fontSize: 12,
          color: "#fca5a5",
        }}
      >
        {left}
      </div>
      <div style={{ color: "#334155", fontSize: 20 }}>≠</div>
      <div
        style={{
          flex: 1,
          background: "rgba(16,185,129,0.08)",
          border: "1px solid rgba(16,185,129,0.2)",
          borderRadius: 8,
          padding: "10px 14px",
          fontFamily: S.mono,
          fontSize: 12,
          color: "#6ee7b7",
        }}
      >
        {right}
      </div>
    </div>
  );

  return (
    <div
      style={{
        minHeight: "100vh",
        background: S.dark,
        fontFamily: S.sans,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "48px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          pointerEvents: "none",
          backgroundImage:
            "linear-gradient(rgba(99,179,237,0.04) 1px, transparent 1px), linear-gradient(90deg,rgba(99,179,237,0.04) 1px,transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 800,
          height: 800,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 65%)",
          top: "50%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          pointerEvents: "none",
        }}
      />

      <div
        style={{
          maxWidth: 900,
          width: "100%",
          position: "relative",
          zIndex: 1,
          opacity: fade ? 1 : 0,
          transform: fade ? "translateY(0)" : "translateY(24px)",
          transition: "all 0.9s cubic-bezier(0.16,1,0.3,1)",
        }}
      >
        {/* badge */}
        <div style={{ textAlign: "center", marginBottom: 28 }}>
          <span
            style={{
              display: "inline-block",
              background: "rgba(59,130,246,0.12)",
              border: "1px solid rgba(59,130,246,0.3)",
              borderRadius: 999,
              padding: "6px 22px",
              color: "#93c5fd",
              fontSize: 11,
              letterSpacing: 3,
              textTransform: "uppercase",
            }}
          >
            Yazılım Mimarisi · Design Patterns · Martin Fowler
          </span>
        </div>

        {/* title */}
        <h1
          style={{
            textAlign: "center",
            margin: "0 0 12px",
            fontSize: "clamp(2.4rem,5.5vw,4.2rem)",
            fontWeight: 900,
            color: "#f1f5f9",
            lineHeight: 1.1,
            letterSpacing: -1,
          }}
        >
          ORM
          <br />
          <span
            style={{
              background: "linear-gradient(120deg,#3b82f6,#06b6d4)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Data Mapper
          </span>
        </h1>

        <div
          style={{
            width: 56,
            height: 3,
            background: "linear-gradient(90deg,#3b82f6,#06b6d4)",
            borderRadius: 3,
            margin: "20px auto 32px",
          }}
        />

        {/* temel tanım */}
        <div
          style={{
            background: "rgba(59,130,246,0.06)",
            border: "1px solid rgba(59,130,246,0.2)",
            borderRadius: 16,
            padding: "28px 32px",
            marginBottom: 36,
            textAlign: "center",
          }}
        >
          <p
            style={{
              color: "#e2e8f0",
              fontSize: "1.1rem",
              lineHeight: 1.9,
              margin: 0,
            }}
          >
            <strong style={{ color: "#93c5fd" }}>Data Mapper</strong>, nesne
            yönelimli domain modelleri ile ilişkisel veritabanı tabloları
            arasındaki veri transferini gerçekleştiren{" "}
            <strong style={{ color: "#93c5fd" }}>
              ayrı ve bağımsız bir katmandır
            </strong>
            . Bu pattern'i ilk kez{" "}
            <em style={{ color: "#64748b" }}>Martin Fowler</em> "Patterns of
            Enterprise Application Architecture" kitabında tanımlamıştır.
          </p>
        </div>

        {/* neden gerekli */}
        <div style={{ marginBottom: 36 }}>
          <p
            style={{
              color: "#64748b",
              fontSize: 12,
              letterSpacing: 2,
              textTransform: "uppercase",
              fontWeight: 700,
              marginBottom: 20,
              textAlign: "center",
            }}
          >
            Neden İhtiyaç Duyulur?
          </p>
          <div
            style={{
              background: "rgba(255,255,255,0.02)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: 14,
              padding: "24px",
            }}
          >
            <p
              style={{
                color: "#94a3b8",
                fontSize: 13,
                marginBottom: 16,
                lineHeight: 1.8,
              }}
            >
              Uygulamada nesnelerle çalışırız, veritabanında ise tablolar
              vardır. Ancak bu iki yapı birebir aynı değildir. Bu yüzden
              doğrudan iletişim kuramazlar.
            </p>
            <Problem
              left="User.FullName (string)"
              right="users.full_name (VARCHAR)"
            />
            <Problem
              left="Order.TotalPrice (decimal)"
              right="orders.total_cents (INT)"
            />
            <Problem
              left="Customer.Address (object)"
              right="customers.street, city, zip (3 sütun)"
            />
            <p
              style={{
                color: "#cbd5f5",
                fontSize: 13,
                marginTop: 16,
                lineHeight: 1.8,
              }}
            >
              İşte bu farkı çözmek için araya bir{" "}
              <strong style={{ color: "#f1f5f9" }}>Data Mapper</strong> girer.
              Nesneleri veritabanına uygun hale getirir, veritabanındaki veriyi
              de nesnelere çevirir.
            </p>
          </div>
        </div>

        {/* 3 katman */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(3,1fr)",
            gap: 16,
            marginBottom: 36,
          }}
        >
          <Card
            icon="🏛️"
            color={S.blue}
            title="Domain Layer"
            sub="İş mantığını temsil eden saf nesneler. Veritabanının nasıl çalıştığını bilmez. Sadece iş kurallarıyla ilgilenir."
          />
          <Card
            icon="🔄"
            color={S.amber}
            title="Data Mapper"
            sub="İki dünya arasında çevirmen. Hem domain'i hem DB'yi tanır, ancak ikisini birbirine bağımlı kılmaz. Tek sorumluluğu: veri taşımak."
          />
          <Card
            icon="🗄️"
            color={S.green}
            title="Database Layer"
            sub="Ham veriyi depolayan tablolar. Domain nesnelerinden tamamen habersizdir. Sadece satır ve sütunlar vardır."
          />
        </div>

        {/* avantajlar ve diğer patternlerle fark */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 20,
            marginBottom: 36,
          }}
        >
          <div
            style={{
              background: "rgba(16,185,129,0.04)",
              border: "1px solid rgba(16,185,129,0.18)",
              borderRadius: 14,
              padding: "24px",
            }}
          >
            <p
              style={{
                color: S.green,
                fontWeight: 800,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Pattern Avantajları
            </p>
            <Check>
              Domain nesneleri ve veritabanı birbirinden tamamen bağımsızdır
            </Check>
            <Check>Veritabanı şeması değişse sadece Mapper güncellenir</Check>
            <Check>Domain nesneleri kalıtım ve kompozisyon kullanabilir</Check>
            <Check>Birim testi (Unit Test) yazmak kolaylaşır</Check>
            <Check>Tek Sorumluluk İlkesi (SRP) eksiksiz uygulanır</Check>
          </div>

          <div
            style={{
              background: "rgba(245,158,11,0.04)",
              border: "1px solid rgba(245,158,11,0.18)",
              borderRadius: 14,
              padding: "24px",
            }}
          >
            <p
              style={{
                color: S.amber,
                fontWeight: 800,
                fontSize: 12,
                letterSpacing: 2,
                textTransform: "uppercase",
                marginBottom: 16,
              }}
            >
              Diğer Pattern'lerden Farkı
            </p>
            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  color: "#e2e8f0",
                  fontWeight: 700,
                  fontSize: 13,
                  marginBottom: 4,
                }}
              >
                Active Record
              </div>
              <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.7 }}>
                Nesne kendi DB işlemini yapar (
                <code style={{ color: "#f59e0b" }}>user.Save()</code>). Domain
                ve DB iç içe geçer.
              </div>
            </div>
            <div style={{ marginBottom: 14 }}>
              <div
                style={{
                  color: "#e2e8f0",
                  fontWeight: 700,
                  fontSize: 13,
                  marginBottom: 4,
                }}
              >
                Table Data Gateway
              </div>
              <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.7 }}>
                Bir tablo için tüm SQL işlemlerini barındırır. Nesne modeli
                yoktur.
              </div>
            </div>
            <div>
              <div
                style={{
                  color: S.amber,
                  fontWeight: 700,
                  fontSize: 13,
                  marginBottom: 4,
                }}
              >
                Data Mapper ✓
              </div>
              <div style={{ color: "#64748b", fontSize: 13, lineHeight: 1.7 }}>
                Domain tamamen bağımsız. Karmaşık alan eşlemeleri desteklenir.
                En temiz ayrım.
              </div>
            </div>
          </div>
        </div>

        {/* genel akış */}
        <div
          style={{
            background: "rgba(255,255,255,0.02)",
            border: "1px solid rgba(255,255,255,0.07)",
            borderRadius: 14,
            padding: "20px 28px",
            marginBottom: 44,
          }}
        >
          <p
            style={{
              color: "#334155",
              fontSize: 11,
              letterSpacing: 2,
              textTransform: "uppercase",
              marginBottom: 16,
              margin: "0 0 16px",
            }}
          >
            Genel Çalışma Akışı
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 0,
              flexWrap: "wrap",
            }}
          >
            {[
              {
                label: "Domain Nesnesi",
                sub: "Uygulama katmanı",
                color: S.blue,
              },
              null,
              { label: "Mapper", sub: "Dönüşüm & Çeviri", color: S.amber },
              null,
              { label: "Veritabanı", sub: "SQL tabloları", color: S.green },
            ].map((item, i) =>
              item === null ? (
                <div
                  key={i}
                  style={{
                    flex: 1,
                    height: 2,
                    minWidth: 20,
                    background:
                      "linear-gradient(90deg,rgba(59,130,246,0.3),rgba(16,185,129,0.3))",
                    borderRadius: 2,
                  }}
                />
              ) : (
                <div
                  key={i}
                  style={{
                    background: `${item.color}12`,
                    border: `1px solid ${item.color}33`,
                    borderRadius: 10,
                    padding: "12px 20px",
                    textAlign: "center",
                  }}
                >
                  <div
                    style={{ color: item.color, fontWeight: 800, fontSize: 13 }}
                  >
                    {item.label}
                  </div>
                  <div style={{ color: "#334155", fontSize: 11, marginTop: 3 }}>
                    {item.sub}
                  </div>
                </div>
              ),
            )}
          </div>
          <p
            style={{
              color: "#1e3a5f",
              fontSize: 12,
              textAlign: "center",
              marginTop: 16,
              margin: "16px 0 0",
            }}
          >
            ↑ Her iki yönde de çalışır: kayıt için Domain → DB, okuma için DB →
            Domain
          </p>
        </div>

        <div style={{ textAlign: "center" }}>
          <p style={{ color: "#334155", fontSize: 13, marginBottom: 20 }}>
            Aşağıdaki demoda bu pattern'i ASP.NET Core + AutoMapper ile gerçek
            bir API üzerinde görebilirsiniz
          </p>
          <button
            onClick={onStart}
            style={{
              background: "linear-gradient(135deg,#3b82f6,#06b6d4)",
              border: "none",
              borderRadius: 999,
              padding: "17px 56px",
              color: "#fff",
              fontSize: "1rem",
              fontWeight: 800,
              cursor: "pointer",
              boxShadow: "0 0 48px rgba(59,130,246,0.35)",
              letterSpacing: 0.5,
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "scale(1.06)";
              e.currentTarget.style.boxShadow =
                "0 0 64px rgba(59,130,246,0.55)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "scale(1)";
              e.currentTarget.style.boxShadow =
                "0 0 48px rgba(59,130,246,0.35)";
            }}
          >
            Demo
          </button>
        </div>
      </div>
    </div>
  );
};

const MiniTable = ({ columns, rows, emptyText, renderRow }) => (
  <div style={{ background: "#020d1a", border: "1px solid rgba(255,255,255,0.06)", borderRadius: 12, overflow: "auto" }}>
    <table style={{ width: "100%", borderCollapse: "collapse", fontFamily: S.mono, fontSize: 12 }}>
      <thead>
        <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
          {columns.map((c) => (
            <th key={c} style={{ padding: "10px 12px", textAlign: "left", color: "#93c5fd", fontWeight: 800, whiteSpace: "nowrap" }}>{c}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr><td colSpan={columns.length} style={{ padding: 14, color: "#334155" }}>{emptyText}</td></tr>
        ) : rows.map(renderRow)}
      </tbody>
    </table>
  </div>
);

const MappingShowcase = () => (
  <div style={{ ...box(S.amber), marginBottom: 18 }}>
    <SectionTitle color={S.amber} icon="🔄" title="Data Mapper / AutoMapper Akışı" sub="Domain modeller API'de kullanılır; Entity modeller veritabanı tarafını temsil eder. Mapper ikisi arasında çeviri yapar." />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
      <div style={{ background: "#020d1a", borderRadius: 12, padding: 14, border: "1px solid rgba(59,130,246,0.2)" }}>
        <CodeLine color={S.blue}>User.cs</CodeLine>
        <CodeLine>FullName</CodeLine>
        <CodeLine>Email</CodeLine>
        <CodeLine>Age</CodeLine>
      </div>
      <div style={{ background: "#020d1a", borderRadius: 12, padding: 14, border: "1px solid rgba(245,158,11,0.2)" }}>
        <CodeLine color={S.amber}>UserProfile.cs</CodeLine>
        <CodeLine>FullName → Name</CodeLine>
        <CodeLine>ProductName → Name</CodeLine>
        <CodeLine>Entity ↔ Model</CodeLine>
      </div>
      <div style={{ background: "#020d1a", borderRadius: 12, padding: 14, border: "1px solid rgba(16,185,129,0.2)" }}>
        <CodeLine color={S.green}>OrderEntity.cs</CodeLine>
        <CodeLine>UserId → User</CodeLine>
        <CodeLine>ProductId → Product</CodeLine>
        <CodeLine>TotalPrice backend'de</CodeLine>
      </div>
    </div>
  </div>
);

const RelationshipDiagram = () => (
  <div style={{ ...box(S.cyan), marginBottom: 18 }}>
    <SectionTitle color={S.cyan} icon="🧬" title="3 Tablo İlişkisi" sub="Order tablosu iki ayrı foreign key ile User ve Product tablolarına bağlanır." />
    <div style={{ display: "grid", gridTemplateColumns: "1fr 70px 1fr 70px 1fr", alignItems: "center", gap: 10 }}>
      <div style={{ background: "rgba(59,130,246,0.08)", border: "1px solid rgba(59,130,246,0.24)", borderRadius: 14, padding: 16 }}>
        <CodeLine color={S.blue}>Users</CodeLine>
        <CodeLine>Id PK</CodeLine>
        <CodeLine>Name</CodeLine>
        <CodeLine>Email</CodeLine>
      </div>
      <div style={{ textAlign: "center", color: "#64748b", fontFamily: S.mono, fontSize: 12 }}>1 → N</div>
      <div style={{ background: "rgba(245,158,11,0.08)", border: "1px solid rgba(245,158,11,0.24)", borderRadius: 14, padding: 16 }}>
        <CodeLine color={S.amber}>Orders</CodeLine>
        <CodeLine>Id PK</CodeLine>
        <CodeLine>UserId FK</CodeLine>
        <CodeLine>ProductId FK</CodeLine>
        <CodeLine>Quantity</CodeLine>
      </div>
      <div style={{ textAlign: "center", color: "#64748b", fontFamily: S.mono, fontSize: 12 }}>N ← 1</div>
      <div style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.24)", borderRadius: 14, padding: 16 }}>
        <CodeLine color={S.green}>Products</CodeLine>
        <CodeLine>Id PK</CodeLine>
        <CodeLine>Name</CodeLine>
        <CodeLine>Price</CodeLine>
        <CodeLine>Stock</CodeLine>
      </div>
    </div>
  </div>
);

const DemoScreen = ({ onBack }) => {
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState(null);

  const [userForm, setUserForm] = useState({ fullName: "Ali Yılmaz", age: 21, email: "ali@example.com" });
  const [productForm, setProductForm] = useState({ productName: "Laptop", category: "Elektronik", price: 30000, stock: 5 });
  const [orderForm, setOrderForm] = useState({ userId: "", productId: "", quantity: 1 });

  const selectedProduct = useMemo(
    () => products.find((p) => String(p.id) === String(orderForm.productId)),
    [products, orderForm.productId]
  );

  const estimatedTotal = selectedProduct ? Number(selectedProduct.price) * Number(orderForm.quantity || 0) : 0;

  const showMessage = (type, text) => setMessage({ type, text });

  const loadData = async () => {
    try {
      setLoading(true);
      setMessage(null);
      const [u, p, o] = await Promise.all([
        api.get("/User"),
        api.get("/Product"),
        api.get("/Order"),
      ]);
      setUsers(u.data ?? []);
      setProducts(p.data ?? []);
      setOrders(o.data ?? []);
    } catch (err) {
      showMessage("error", safeText(err, "API bağlantısı kurulamadı. Backend portu veya HTTPS sertifikası kontrol edilmeli."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadData(); }, []);

  const addUser = async (e) => {
    e.preventDefault();
    try {
      await api.post("/User", {
        fullName: userForm.fullName,
        age: Number(userForm.age),
        email: userForm.email,
      });
      showMessage("success", "Kullanıcı eklendi. User modeli UserEntity'ye map edildi.");
      setUserForm({ fullName: "", age: "", email: "" });
      await loadData();
    } catch (err) {
      showMessage("error", safeText(err, "Kullanıcı eklenemedi."));
    }
  };

  const addProduct = async (e) => {
    e.preventDefault();
    try {
      await api.post("/Product", {
        productName: productForm.productName,
        category: productForm.category,
        price: Number(productForm.price),
        stock: Number(productForm.stock),
      });
      showMessage("success", "Ürün eklendi. ProductName alanı ProductEntity.Name alanına map edildi.");
      setProductForm({ productName: "", category: "", price: "", stock: "" });
      await loadData();
    } catch (err) {
      showMessage("error", safeText(err, "Ürün eklenemedi."));
    }
  };

  const addOrder = async (e) => {
    e.preventDefault();
    try {
      await api.post("/Order", {
        userId: Number(orderForm.userId),
        productId: Number(orderForm.productId),
        quantity: Number(orderForm.quantity),
      });
      showMessage("success", "Sipariş oluşturuldu. Order kaydı User ve Product tablolarına bağlandı; stok backend'de güncellendiyse ürün listesinde azalır.");
      setOrderForm({ userId: "", productId: "", quantity: 1 });
      await loadData();
    } catch (err) {
      showMessage("error", safeText(err, "Sipariş oluşturulamadı."));
    }
  };

  return (
    <div style={{ minHeight: "100vh", background: S.dark, color: "#e2e8f0", fontFamily: S.sans, padding: 24, boxSizing: "border-box" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
        <button onClick={onBack} style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "8px 18px", color: "#94a3b8", cursor: "pointer", fontSize: 13 }}>← Geri</button>
        <div>
          <h2 style={{ margin: 0, fontWeight: 900, fontSize: "1.35rem", color: "#f8fafc" }}>Canlı Data Mapper Demo</h2>
          <div style={{ color: "#64748b", fontSize: 12, marginTop: 4 }}>User + Product + Order endpointleri kullanılır.</div>
        </div>
        <button onClick={loadData} disabled={loading} style={{ marginLeft: "auto", width: 130, ...buttonStyle(S.cyan, loading) }}>{loading ? "Yükleniyor..." : "↻ Yenile"}</button>
      </div>

      {message && (
        <div style={{ marginBottom: 18, padding: "12px 16px", borderRadius: 12, border: `1px solid ${message.type === "error" ? "rgba(239,68,68,0.35)" : "rgba(16,185,129,0.35)"}`, background: message.type === "error" ? "rgba(239,68,68,0.09)" : "rgba(16,185,129,0.08)", color: message.type === "error" ? "#fca5a5" : "#86efac", fontSize: 13 }}>
          {message.text}
        </div>
      )}

      <MappingShowcase />
      <RelationshipDiagram />

      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 18, marginBottom: 18 }}>
        <form onSubmit={addUser} style={box(S.blue)}>
          <SectionTitle color={S.blue} icon="👤" title="Kullanıcı Ekle" sub="POST /api/User → UserService → AutoMapper → Users tablosu" />
          <Field label="FullName" value={userForm.fullName} onChange={(e) => setUserForm({ ...userForm, fullName: e.target.value })} required />
          <Field label="Age" type="number" value={userForm.age} onChange={(e) => setUserForm({ ...userForm, age: e.target.value })} required />
          <Field label="Email" type="email" value={userForm.email} onChange={(e) => setUserForm({ ...userForm, email: e.target.value })} required />
          <button type="submit" style={buttonStyle(S.blue)}>Kullanıcıyı Kaydet</button>
        </form>

        <form onSubmit={addProduct} style={box(S.green)}>
          <SectionTitle color={S.green} icon="📦" title="Ürün Ekle" sub="POST /api/Product → ProductName, Entity tarafında Name alanına dönüşür" />
          <Field label="ProductName" value={productForm.productName} onChange={(e) => setProductForm({ ...productForm, productName: e.target.value })} required />
          <Field label="Category" value={productForm.category} onChange={(e) => setProductForm({ ...productForm, category: e.target.value })} />
          <Field label="Price" type="number" min="0" value={productForm.price} onChange={(e) => setProductForm({ ...productForm, price: e.target.value })} required />
          <Field label="Stock" type="number" min="0" value={productForm.stock} onChange={(e) => setProductForm({ ...productForm, stock: e.target.value })} required />
          <button type="submit" style={buttonStyle(S.green)}>Ürünü Kaydet</button>
        </form>

        <form onSubmit={addOrder} style={box(S.amber)}>
          <SectionTitle color={S.amber} icon="🧾" title="Sipariş Oluştur" sub="POST /api/Order → UserId + ProductId ile ilişki kurulur" />
          <SelectField label="Kullanıcı" value={orderForm.userId} onChange={(e) => setOrderForm({ ...orderForm, userId: e.target.value })} required>
            <option value="">Kullanıcı seç</option>
            {users.map((u) => <option key={u.id} value={u.id}>#{u.id} — {u.fullName ?? u.name}</option>)}
          </SelectField>
          <SelectField label="Ürün" value={orderForm.productId} onChange={(e) => setOrderForm({ ...orderForm, productId: e.target.value })} required>
            <option value="">Ürün seç</option>
            {products.map((p) => <option key={p.id} value={p.id}>#{p.id} — {p.productName ?? p.name} / {money(p.price)} / stok: {p.stock}</option>)}
          </SelectField>
          <Field label="Quantity" type="number" min="1" value={orderForm.quantity} onChange={(e) => setOrderForm({ ...orderForm, quantity: e.target.value })} required />
          <div style={{ background: "#020d1a", border: "1px solid rgba(245,158,11,0.18)", borderRadius: 10, padding: 12, marginBottom: 12, color: "#fbbf24", fontFamily: S.mono, fontSize: 12 }}>
            Tahmini toplam: {money(estimatedTotal)}
            <div style={{ color: "#64748b", marginTop: 5 }}>Not: Asıl toplam fiyatı backend hesaplamalı.</div>
          </div>
          <button type="submit" style={buttonStyle(S.amber)}>Siparişi Oluştur</button>
        </form>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, marginBottom: 18 }}>
        <div style={box(S.blue)}>
          <SectionTitle color={S.blue} icon="👥" title="Users Tablosu" />
          <MiniTable
            columns={["id", "fullName/name", "age", "email"]}
            rows={users}
            emptyText="Henüz kullanıcı yok"
            renderRow={(u) => (
              <tr key={u.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.035)" }}>
                <td style={{ padding: "9px 12px", color: "#64748b" }}>{u.id}</td>
                <td style={{ padding: "9px 12px", color: "#e2e8f0", fontWeight: 700 }}>{u.fullName ?? u.name}</td>
                <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{u.age}</td>
                <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{u.email}</td>
              </tr>
            )}
          />
        </div>

        <div style={box(S.green)}>
          <SectionTitle color={S.green} icon="📦" title="Products Tablosu" />
          <MiniTable
            columns={["id", "productName/name", "category", "price", "stock"]}
            rows={products}
            emptyText="Henüz ürün yok"
            renderRow={(p) => (
              <tr key={p.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.035)" }}>
                <td style={{ padding: "9px 12px", color: "#64748b" }}>{p.id}</td>
                <td style={{ padding: "9px 12px", color: "#e2e8f0", fontWeight: 700 }}>{p.productName ?? p.name}</td>
                <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{p.category}</td>
                <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{money(p.price)}</td>
                <td style={{ padding: "9px 12px", color: Number(p.stock) <= 0 ? "#fca5a5" : "#86efac" }}>{p.stock}</td>
              </tr>
            )}
          />
        </div>
      </div>

      <div style={box(S.amber)}>
        <SectionTitle color={S.amber} icon="🧾" title="Orders Tablosu ve İlişkili Listeleme" sub="Backend Include/Select ile UserName ve ProductName döndürürse burada ilişkili kayıt net görünür." />
        <MiniTable
          columns={["id", "userId", "userName", "productId", "productName", "quantity", "totalPrice", "date"]}
          rows={orders}
          emptyText="Henüz sipariş yok"
          renderRow={(o, index) => (
            <tr key={o.id ?? index} style={{ borderBottom: "1px solid rgba(255,255,255,0.035)" }}>
              <td style={{ padding: "9px 12px", color: "#64748b" }}>{o.id ?? "-"}</td>
              <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{o.userId}</td>
              <td style={{ padding: "9px 12px", color: "#e2e8f0", fontWeight: 700 }}>{o.userName ?? "backend'e eklenmeli"}</td>
              <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{o.productId}</td>
              <td style={{ padding: "9px 12px", color: "#e2e8f0", fontWeight: 700 }}>{o.productName ?? "backend'e eklenmeli"}</td>
              <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{o.quantity}</td>
              <td style={{ padding: "9px 12px", color: "#fbbf24" }}>{money(o.totalPrice)}</td>
              <td style={{ padding: "9px 12px", color: "#94a3b8" }}>{o.orderDateFormatted ?? "-"}</td>
            </tr>
          )}
        />
      </div>

      <div style={{ marginTop: 18, ...box(S.purple) }}>
        <SectionTitle color={S.purple} icon="🧭" title="Demo İşlem Akışı" />
        <div style={{ color: "#94a3b8", lineHeight: 1.8, fontSize: 13 }}>
          Kullanıcı ve ürün kayıtları oluşturulduktan sonra sipariş formu bu iki kaydı dropdown üzerinden seçer. Sipariş kaydı UserId ve ProductId alanlarını taşıdığı için Order tablosu hem Users hem de Products tablosuyla ilişkilendirilir. Backend tarafında ilişkili veri Include veya Select ile döndürülürse sipariş listesinde kullanıcı adı ve ürün adı da görüntülenir.
        </div>
      </div>
    </div>
  );
};

const DataMapperDemo = () => {
  const [screen, setScreen] = useState("intro");
  return screen === "intro" ? <IntroScreen onStart={() => setScreen("demo")} /> : <DemoScreen onBack={() => setScreen("intro")} />;
};

export default DataMapperDemo;
