import React, { useState, useEffect } from "react";
import axios from "axios";

const API_URL = "https://localhost:7132/api/User";

const S = {
  mono: "'Courier New', 'Consolas', monospace",
  sans: "'Georgia', 'Times New Roman', serif",
  blue: "#3b82f6",
  amber: "#f59e0b",
  green: "#10b981",
  dark: "#020817",
  card: "#0b1628",
  border: "rgba(255,255,255,0.07)",
};

// ─── INTRO ────────────────────────────────────────────────────────────────────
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

// ─── DEMO ─────────────────────────────────────────────────────────────────────
const DemoScreen = ({ onBack }) => {
  const [fullName, setFullName] = useState("Sümeyye Nur Altun");
  const [age, setAge] = useState(21);
  const [isMapping, setIsMapping] = useState(false);
  const [phase, setPhase] = useState(null);
  const [log, setLog] = useState([]);
  const [dbRows, setDbRows] = useState([]);
  const [newRowId, setNewRowId] = useState(null);
  const [apiError, setApiError] = useState(null);

  const fetchUsers = async () => {
    try {
      const res = await axios.get(API_URL);
      setDbRows(res.data);
    } catch {
      setApiError("API bağlantısı kurulamadı — backend çalışıyor mu?");
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const delay = (ms) => new Promise((r) => setTimeout(r, ms));
  const addLog = (msg) =>
    setLog((p) => [
      ...p,
      { msg, time: new Date().toLocaleTimeString("tr-TR") },
    ]);

  const runFlow = async () => {
    if (isMapping) return;
    setIsMapping(true);
    setLog([]);
    setApiError(null);
    setNewRowId(null);

    setPhase("extract");
    addLog("📤 User nesnesi oluşturuldu (User.cs)");
    await delay(500);
    addLog(`   FullName = "${fullName}"`);
    await delay(400);
    addLog(`   Age = ${age}`);
    await delay(600);

    setPhase("transform");
    addLog("⚙️  _mapper.Map<UserEntity>(user) çağrıldı");
    await delay(600);
    addLog("   UserProfile.cs devreye girdi");
    await delay(500);
    addLog(`   FullName → Name: "${fullName}"`);
    await delay(400);
    addLog(`   Age → Age: ${age}`);
    await delay(500);
    addLog("   UserEntity nesnesi hazır ✓");
    await delay(400);

    setPhase("save");
    addLog("💾 _context.Users.Add(entity)");
    await delay(400);
    addLog("   _context.SaveChanges() çağrıldı...");

    try {
      await axios.post(API_URL, { fullName, age: parseInt(age) });
      addLog("✅ Veritabanına başarıyla kaydedildi!");
      const res = await axios.get(API_URL);
      setDbRows(res.data);
      if (res.data.length > 0) setNewRowId(res.data[res.data.length - 1].id);
      setPhase("done");
    } catch {
      addLog("❌ API hatası — backend çalışıyor mu?");
      setApiError("POST isteği başarısız.");
      setPhase(null);
    }

    await delay(2000);
    setPhase(null);
    setIsMapping(false);
  };

  const panel = (borderColor, glowing) => ({
    background: S.card,
    border: `1px solid ${S.border}`,
    borderTop: `3px solid ${borderColor}`,
    borderRadius: 16,
    padding: "22px",
    display: "flex",
    flexDirection: "column",
    gap: 14,
    boxShadow: glowing ? `0 0 36px ${borderColor}22` : "none",
    transition: "box-shadow 0.5s",
  });

  const codeBox = (active, color) => ({
    background: "#020d1a",
    border: `1px solid ${active ? color + "55" : "rgba(255,255,255,0.05)"}`,
    borderRadius: 10,
    padding: "14px 16px",
    fontFamily: S.mono,
    fontSize: 12.5,
    lineHeight: 1.9,
    boxShadow: active ? `0 0 18px ${color}18` : "none",
    transition: "all 0.5s",
  });

  const ph = (p) => phase === p;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: S.dark,
        color: "#e2e8f0",
        fontFamily: S.sans,
        padding: "24px",
        boxSizing: "border-box",
      }}
    >
      {/* header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          marginBottom: 22,
        }}
      >
        <button
          onClick={onBack}
          style={{
            background: "rgba(255,255,255,0.04)",
            border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8,
            padding: "8px 18px",
            color: "#64748b",
            cursor: "pointer",
            fontSize: 13,
          }}
        >
          ← Geri
        </button>
        <div>
          <h2
            style={{
              margin: 0,
              fontWeight: 900,
              fontSize: "1.25rem",
              color: "#f1f5f9",
            }}
          >
            Data Mapper
          </h2>
        </div>
        {apiError && (
          <div
            style={{
              marginLeft: "auto",
              background: "rgba(239,68,68,0.1)",
              border: "1px solid rgba(239,68,68,0.3)",
              borderRadius: 8,
              padding: "8px 16px",
              color: "#fca5a5",
              fontSize: 12,
            }}
          >
            {apiError}
          </div>
        )}
      </div>

      {/* flow bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.06)",
          borderRadius: 10,
          padding: "10px 20px",
          marginBottom: 22,
          gap: 0,
        }}
      >
        {[
          {
            label: "User.cs",
            sub: "Domain Model",
            color: S.blue,
            p: "extract",
          },
          { arrow: true },
          {
            label: "AutoMapper (UserProfile.cs)",
            sub: "FullName → Name",
            color: S.amber,
            p: "transform",
          },
          { arrow: true },
          {
            label: "UserEntity → DB",
            sub: "EF Core",
            color: S.green,
            p: "save",
          },
        ].map((x, i) =>
          x.arrow ? (
            <div
              key={i}
              style={{
                flex: 1,
                height: 2,
                background: phase
                  ? `linear-gradient(90deg,${S.blue}44,${S.green}44)`
                  : "rgba(255,255,255,0.04)",
                transition: "background 0.8s",
              }}
            />
          ) : (
            <div
              key={i}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 8,
                padding: "0 12px",
                opacity: phase === x.p || phase === "done" ? 1 : 0.3,
                transition: "opacity 0.4s",
              }}
            >
              <div
                style={{
                  width: 8,
                  height: 8,
                  borderRadius: "50%",
                  background: x.color,
                }}
              />
              <div>
                <div
                  style={{
                    color: phase === x.p ? x.color : "#64748b",
                    fontSize: 12,
                    fontWeight: 700,
                    transition: "color 0.3s",
                  }}
                >
                  {x.label}
                </div>
                <div style={{ color: "#1e3a5f", fontSize: 10 }}>{x.sub}</div>
              </div>
            </div>
          ),
        )}
      </div>

      {/* 3 panels */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1.1fr 1fr",
          gap: 18,
          marginBottom: 16,
        }}
      >
        {/* LEFT: DOMAIN */}
        <div style={panel(S.blue, ph("extract"))}>
          <div
            style={{
              color: S.blue,
              fontSize: 11,
              letterSpacing: 2,
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            📦 User.cs — Domain Model
          </div>
          <div style={codeBox(ph("extract"), S.blue)}>
            <div>
              <span style={{ color: "#818cf8" }}>public class</span>{" "}
              <span style={{ color: "#fbbf24" }}>User</span>
            </div>
            <div>{"{"}</div>
            <div style={{ paddingLeft: 16 }}>
              <span style={{ color: "#94a3b8" }}>FullName: </span>
              <input
                disabled={isMapping}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                style={{
                  background: "rgba(59,130,246,0.1)",
                  border: "1px solid rgba(59,130,246,0.3)",
                  borderRadius: 5,
                  padding: "3px 8px",
                  color: "#e2e8f0",
                  fontFamily: S.mono,
                  fontSize: 12,
                  width: 148,
                  outline: "none",
                }}
              />
            </div>
            <div style={{ paddingLeft: 16 }}>
              <span style={{ color: "#94a3b8" }}>Age: </span>
              <input
                disabled={isMapping}
                value={age}
                onChange={(e) => setAge(e.target.value)}
                type="number"
                style={{
                  background: "rgba(59,130,246,0.1)",
                  border: "1px solid rgba(59,130,246,0.3)",
                  borderRadius: 5,
                  padding: "3px 8px",
                  color: "#e2e8f0",
                  fontFamily: S.mono,
                  fontSize: 12,
                  width: 56,
                  outline: "none",
                }}
              />
            </div>
            <div>{"}"}</div>
          </div>

          <div
            style={{
              background: "rgba(59,130,246,0.05)",
              border: "1px solid rgba(59,130,246,0.15)",
              borderRadius: 8,
              padding: "10px 14px",
              fontFamily: S.mono,
              fontSize: 11,
              color: "#475569",
              lineHeight: 1.9,
            }}
          >
            <div style={{ color: "#93c5fd", fontWeight: 700, marginBottom: 4 }}>
              UserController.cs
            </div>
            <div>
              [HttpPost] <span style={{ color: "#6ee7b7" }}>Add</span>(User
              user)
            </div>
            <div style={{ paddingLeft: 10, color: "#334155" }}>
              → _service.AddUser(user)
            </div>
            <div>
              [HttpGet] <span style={{ color: "#6ee7b7" }}>GetAll</span>()
            </div>
            <div style={{ paddingLeft: 10, color: "#334155" }}>
              → _service.GetAll()
            </div>
          </div>

          <button
            onClick={runFlow}
            disabled={isMapping}
            style={{
              marginTop: "auto",
              padding: "13px",
              background: isMapping
                ? "rgba(59,130,246,0.12)"
                : "linear-gradient(135deg,#3b82f6,#2563eb)",
              border: "none",
              borderRadius: 10,
              color: isMapping ? "#334155" : "#fff",
              fontWeight: 800,
              cursor: isMapping ? "not-allowed" : "pointer",
              fontSize: 14,
              transition: "all 0.3s",
            }}
          >
            {isMapping ? "⏳ Akış sürüyor..." : "▶ Kaydet & Map Et"}
          </button>
        </div>

        {/* MIDDLE: MAPPER */}
        <div style={panel(S.amber, ph("transform"))}>
          <div
            style={{
              color: S.amber,
              fontSize: 11,
              letterSpacing: 2,
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            ⚙️ UserProfile.cs — AutoMapper
          </div>

          <div style={codeBox(ph("transform"), S.amber)}>
            <div style={{ color: "#475569", fontSize: 11, marginBottom: 10 }}>
              // UserProfile.cs
            </div>

            {/* CreateMap<User, UserEntity> */}
            <div style={{ marginBottom: 12 }}>
              <div style={{ color: "#6ee7b7", fontSize: 12, marginBottom: 6 }}>
                CreateMap&lt;<span style={{ color: "#60a5fa" }}>User</span>,{" "}
                <span style={{ color: "#fbbf24" }}>UserEntity</span>&gt;()
              </div>
              <div
                style={{
                  padding: "10px 14px",
                  marginLeft: 8,
                  background: ph("transform")
                    ? "rgba(245,158,11,0.12)"
                    : "rgba(255,255,255,0.02)",
                  borderRadius: 8,
                  transition: "background 0.5s",
                  borderLeft: `2px solid ${ph("transform") ? S.amber : "#1e293b"}`,
                }}
              >
                <div
                  style={{ color: "#94a3b8", fontSize: 11.5, marginBottom: 6 }}
                >
                  .ForMember(dest =&gt; dest.
                  <span style={{ color: "#6ee7b7" }}>Name</span>,
                </div>
                <div
                  style={{ color: "#94a3b8", fontSize: 11.5, paddingLeft: 12 }}
                >
                  opt =&gt; opt.MapFrom(src =&gt; src.
                  <span style={{ color: "#60a5fa" }}>FullName</span>))
                </div>
                {ph("transform") && (
                  <div
                    style={{
                      marginTop: 8,
                      color: "#fbbf24",
                      fontSize: 11,
                      animation: "fadeIn 0.3s ease",
                    }}
                  >
                    ✓ "{fullName}" aktarıldı
                  </div>
                )}
              </div>
            </div>

            {/* CreateMap<UserEntity, User> (ters yön) */}
            <div>
              <div style={{ color: "#6ee7b7", fontSize: 12, marginBottom: 6 }}>
                CreateMap&lt;
                <span style={{ color: "#fbbf24" }}>UserEntity</span>,{" "}
                <span style={{ color: "#60a5fa" }}>User</span>&gt;()
              </div>
              <div
                style={{
                  padding: "10px 14px",
                  marginLeft: 8,
                  background: "rgba(255,255,255,0.02)",
                  borderRadius: 8,
                  borderLeft: "2px solid #1e293b",
                }}
              >
                <div
                  style={{ color: "#94a3b8", fontSize: 11.5, marginBottom: 6 }}
                >
                  .ForMember(dest =&gt; dest.
                  <span style={{ color: "#60a5fa" }}>FullName</span>,
                </div>
                <div
                  style={{ color: "#94a3b8", fontSize: 11.5, paddingLeft: 12 }}
                >
                  opt =&gt; opt.MapFrom(src =&gt; src.
                  <span style={{ color: "#6ee7b7" }}>Name</span>))
                </div>
                <div style={{ color: "#334155", fontSize: 11, marginTop: 6 }}>
                  // GET için ters dönüşüm
                </div>
              </div>
            </div>
          </div>

          {/* log */}
          <div
            style={{
              background: "#020d1a",
              border: "1px solid rgba(255,255,255,0.05)",
              borderRadius: 10,
              padding: "12px 14px",
              flex: 1,
              overflowY: "auto",
              maxHeight: 180,
              fontFamily: S.mono,
              fontSize: 11.5,
              lineHeight: 1.9,
            }}
          >
            <div
              style={{
                color: "#1e293b",
                marginBottom: 6,
                fontSize: 10,
                letterSpacing: 1,
                textTransform: "uppercase",
              }}
            >
              Mapper Log
            </div>
            {log.length === 0 && (
              <div style={{ color: "#1e293b" }}>Henüz işlem başlamadı...</div>
            )}
            {log.map((l, i) => (
              <div
                key={i}
                style={{
                  color: l.msg.includes("✅")
                    ? S.green
                    : l.msg.includes("❌")
                      ? "#ef4444"
                      : "#475569",
                  display: "flex",
                  gap: 8,
                  animation: "fadeIn 0.25s ease",
                }}
              >
                <span style={{ color: "#1e3a5f", flexShrink: 0 }}>
                  {l.time}
                </span>
                <span>{l.msg}</span>
              </div>
            ))}
          </div>

          {isMapping && (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                justifyContent: "center",
              }}
            >
              <div
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: "50%",
                  border: "2px solid rgba(245,158,11,0.2)",
                  borderTop: "2px solid #f59e0b",
                  animation: "spin 0.7s linear infinite",
                }}
              />
              <span style={{ color: "#f59e0b", fontSize: 12 }}>
                {ph("extract")
                  ? "Domain verisi hazırlanıyor..."
                  : ph("transform")
                    ? "Mapping yapılıyor..."
                    : "Veritabanına yazılıyor..."}
              </span>
            </div>
          )}
        </div>

        {/* RIGHT: DB */}
        <div style={panel(S.green, ph("save") || ph("done"))}>
          <div
            style={{
              color: S.green,
              fontSize: 11,
              letterSpacing: 2,
              fontWeight: 800,
              textTransform: "uppercase",
            }}
          >
            🗄️ UserEntity — Veritabanı
          </div>

          <div style={codeBox(false, S.green)}>
            <div>
              <span style={{ color: "#818cf8" }}>public class</span>{" "}
              <span style={{ color: "#fbbf24" }}>UserEntity</span>
            </div>
            <div>{"{"}</div>
            <div style={{ paddingLeft: 14, color: "#94a3b8" }}>
              Id: <span style={{ color: "#6ee7b7" }}>int</span>
            </div>
            <div style={{ paddingLeft: 14 }}>
              <span style={{ color: "#94a3b8" }}>Name: </span>
              <span style={{ color: "#6ee7b7" }}>string</span>
              <span style={{ color: S.amber, fontSize: 10, marginLeft: 8 }}>
                ← FullName'den
              </span>
            </div>
            <div style={{ paddingLeft: 14, color: "#94a3b8" }}>
              Age: <span style={{ color: "#6ee7b7" }}>int</span>
            </div>
            <div>{"}"}</div>
          </div>

          <div
            style={{
              background: "#020d1a",
              border: `1px solid ${ph("save") || ph("done") ? S.green + "44" : "rgba(255,255,255,0.05)"}`,
              borderRadius: 10,
              flex: 1,
              overflow: "auto",
              boxShadow: ph("done") ? `0 0 24px ${S.green}22` : "none",
              transition: "all 0.5s",
            }}
          >
            <table
              style={{
                width: "100%",
                borderCollapse: "collapse",
                fontFamily: S.mono,
                fontSize: 12,
              }}
            >
              <thead>
                <tr
                  style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
                >
                  {["id", "name", "age"].map((h) => (
                    <th
                      key={h}
                      style={{
                        padding: "10px 12px",
                        textAlign: "left",
                        color: S.green,
                        fontWeight: 700,
                        letterSpacing: 1,
                      }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {dbRows.length === 0 && (
                  <tr>
                    <td
                      colSpan={3}
                      style={{
                        padding: "16px 12px",
                        color: "#1e293b",
                        fontSize: 12,
                      }}
                    >
                      Henüz kayıt yok
                    </td>
                  </tr>
                )}
                {dbRows.map((row) => (
                  <tr
                    key={row.id}
                    style={{
                      borderBottom: "1px solid rgba(255,255,255,0.03)",
                      background:
                        row.id === newRowId
                          ? "rgba(16,185,129,0.1)"
                          : "transparent",
                      transition: "background 1.2s",
                    }}
                  >
                    <td style={{ padding: "8px 12px", color: "#334155" }}>
                      {row.id}
                    </td>
                    <td
                      style={{
                        padding: "8px 12px",
                        color: "#e2e8f0",
                        fontWeight: 600,
                      }}
                    >
                      {row.fullName || row.name}
                    </td>
                    <td style={{ padding: "8px 12px", color: "#64748b" }}>
                      {row.age}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button
            onClick={fetchUsers}
            style={{
              padding: "8px",
              background: "rgba(16,185,129,0.07)",
              border: "1px solid rgba(16,185,129,0.2)",
              borderRadius: 8,
              color: S.green,
              cursor: "pointer",
              fontSize: 12,
              fontWeight: 600,
              transition: "background 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.background = "rgba(16,185,129,0.14)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.background = "rgba(16,185,129,0.07)")
            }
          >
            ↻ Tabloyu Yenile
          </button>
        </div>
      </div>

      {/* legend */}
      <div
        style={{
          background: "rgba(255,255,255,0.02)",
          border: "1px solid rgba(255,255,255,0.05)",
          borderRadius: 10,
          padding: "12px 20px",
          display: "flex",
          gap: 32,
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <span
          style={{
            color: "#1e293b",
            fontSize: 11,
            letterSpacing: 1,
            textTransform: "uppercase",
          }}
        >
          Kilit Nokta:
        </span>
        {[
          {
            c: S.blue,
            t: "User.cs — FullName alanı var, DB'den tamamen habersiz",
          },
          {
            c: S.amber,
            t: "ForMember ile FullName → Name dönüşümü tanımlandı",
          },
          {
            c: S.green,
            t: "UserEntity.cs — Name alanı var, domain'den habersiz",
          },
        ].map((x, i) => (
          <div
            key={i}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              color: "#475569",
              fontSize: 12,
            }}
          >
            <div
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: x.c,
              }}
            />
            {x.t}
          </div>
        ))}
      </div>

      <style>{`
        @keyframes spin { to { transform: rotate(360deg); } }
        @keyframes fadeIn { from { opacity:0; transform:translateX(-4px); } to { opacity:1; transform:none; } }
      `}</style>
    </div>
  );
};

const DataMapperDemo = () => {
  const [screen, setScreen] = useState("intro");
  return screen === "intro" ? (
    <IntroScreen onStart={() => setScreen("demo")} />
  ) : (
    <DemoScreen onBack={() => setScreen("intro")} />
  );
};

export default DataMapperDemo;
