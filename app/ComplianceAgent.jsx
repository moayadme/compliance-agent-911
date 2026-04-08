'use client';
import { useState, useRef, useEffect } from "react";

const TASKS = [
  { id: 18, icon: "📊", title: "تقرير امتثال شهري", desc: "تقرير تنفيذي جاهز للمشاركة", prompt: "أنت خبير في إعداد تقارير الامتثال الشهرية. أعد تقريراً تنفيذياً شاملاً يتضمن: ملخص تنفيذي، حالة الامتثال العامة، الإنجازات، المخاطر، التوصيات، والخطوات القادمة. اجعله جاهزاً للمشاركة مع الإدارة العليا." },
  { id: 19, icon: "📜", title: "ملخص الشهادات والتراخيص", desc: "ترتيب حالة جميع الوثائق", prompt: "أنت خبير في إدارة الشهادات والتراخيص. رتّب المعلومات المقدمة في ملخص واضح يتضمن: اسم الشهادة/الترخيص، الجهة المصدرة، تاريخ الإصدار، تاريخ الانتهاء، الحالة (سارية/قاربت على الانتهاء/منتهية)، والإجراء المطلوب." },
  { id: 20, icon: "🔎", title: "تحديد الوثائق الناقصة", desc: "كشف النواقص من مجموعة ملفات", prompt: "أنت خبير في تدقيق الوثائق. حلل قائمة الوثائق المقدمة وحدد: الوثائق الناقصة، الوثائق المنتهية الصلاحية، الوثائق التي تحتاج تحديثاً. قدم تقريراً مفصلاً بالأولوية مع التوصيات." },
  { id: 21, icon: "📅", title: "خطة تجديد الوثائق", desc: "جدول زمني حسب الأولوية والموعد", prompt: "أنت خبير في التخطيط لتجديد الوثائق. أعد خطة تجديد مفصلة تشمل: ترتيب حسب الأولوية والموعد النهائي، الخطوات المطلوبة لكل وثيقة، المسؤول المقترح، والمدة المتوقعة للتجديد. ضع جدولاً زمنياً واضحاً." },
  { id: 22, icon: "📋", title: "Tracker وثائق حكومية", desc: "تحويل القائمة إلى متتبع منظم", prompt: "أنت خبير في بناء أنظمة تتبع الوثائق. حوّل البيانات المقدمة إلى tracker منظم يتضمن: اسم الوثيقة، النوع، الجهة، رقم المرجع، تاريخ الإصدار، تاريخ الانتهاء، الحالة، الإجراء المطلوب، والملاحظات. نظمه في جدول واضح." },
  { id: 23, icon: "⚠️", title: "ملخص المخاطر النظامية", desc: "مخاطر التأخر أو نقص المستندات", prompt: "أنت خبير في تحليل المخاطر النظامية. حلل الوضع الحالي وأعد ملخصاً للمخاطر يتضمن: وصف المخاطرة، مستوى الخطورة (عالي/متوسط/منخفض)، الأثر المحتمل، احتمالية الحدوث، وإجراءات التخفيف المقترحة. رتبها حسب الأولوية." },
  { id: 24, icon: "🔔", title: "تنبيهات الوثائق", desc: "صياغة تنبيهات للوثائق القريبة الانتهاء", prompt: "أنت خبير في صياغة التنبيهات الإدارية. أعد تنبيهات داخلية احترافية حول الوثائق التي ستنتهي قريباً. لكل تنبيه: اسم الوثيقة، تاريخ الانتهاء، الأيام المتبقية، الإجراء المطلوب، والمسؤول. اجعل الصياغة عاجلة ومهنية." },
  { id: 25, icon: "⚖️", title: "مقارنة متطلبات الجهات", desc: "استخراج الفروقات بين الجهات الحكومية", prompt: "أنت خبير في تحليل متطلبات الجهات الحكومية السعودية. قارن بين متطلبات الجهات المذكورة واستخرج: المتطلبات المشتركة، المتطلبات الفريدة لكل جهة، الفروقات الجوهرية، وتوصيات للتعامل الأمثل. نظم المقارنة في جدول." },
  { id: 26, icon: "🖥️", title: "تقرير المنصات الحكومية", desc: "حالة الوصول وما يحتاج تحديثاً", prompt: "أنت خبير في المنصات الحكومية السعودية. أعد تقريراً عن حالة الوصول للمنصات يتضمن: اسم المنصة، حالة الوصول، المفوض الحالي، تاريخ آخر تحديث، المشاكل الحالية، والإجراءات المطلوبة للتحديث." },
  { id: 27, icon: "📈", title: "لوحة متابعة الامتثال", desc: "تحويل البيانات المتفرقة إلى لوحة موحدة", prompt: "أنت خبير في بناء لوحات المتابعة. حوّل البيانات المتفرقة إلى لوحة متابعة موحدة للامتثال تشمل: مؤشرات الأداء الرئيسية، حالة كل فئة، نسب الامتثال، البنود الحرجة، والتوصيات. اعرضها بتنسيق واضح ومنظم." },
  { id: 28, icon: "🗂️", title: "متابعة صلاحيات الوثائق", desc: "تذكير بمواعيد التجديد لكل شركة وحساب", prompt: "أنت خبير في متابعة الوثائق الحكومية. نظّم المعلومات في نظام متابعة شامل يتضمن لكل شركة/حساب: قائمة الوثائق، تواريخ الانتهاء، حالة كل وثيقة، التنبيهات المطلوبة، وجدول التجديد المقترح. رتبها حسب القرب من الانتهاء." },
];

const COMPANIES_KEY = "compliance_companies";
const DOCS_KEY = "compliance_docs";

function LoadingDots() {
  const [dots, setDots] = useState("");
  useEffect(() => {
    const i = setInterval(() => setDots(d => d.length >= 3 ? "" : d + "."), 400);
    return () => clearInterval(i);
  }, []);
  return <span style={{ fontFamily: "monospace" }}>جارٍ المعالجة{dots}</span>;
}

function StatusBadge({ status }) {
  const colors = {
    "سارية": { bg: "rgba(34,197,94,0.12)", color: "#4ade80", border: "rgba(34,197,94,0.25)" },
    "قاربت": { bg: "rgba(251,191,36,0.12)", color: "#fbbf24", border: "rgba(251,191,36,0.25)" },
    "منتهية": { bg: "rgba(239,68,68,0.12)", color: "#f87171", border: "rgba(239,68,68,0.25)" },
  };
  const c = colors[status] || colors["سارية"];
  return (
    <span style={{
      background: c.bg, color: c.color, border: `1px solid ${c.border}`,
      borderRadius: 6, padding: "2px 10px", fontSize: 11, fontWeight: 600,
    }}>{status}</span>
  );
}

function DocTracker({ docs, setDocs }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ name: "", company: "", authority: "", issueDate: "", expiryDate: "", status: "سارية", notes: "" });

  const addDoc = () => {
    if (!form.name || !form.expiryDate) return;
    setDocs(d => [...d, { ...form, id: Date.now() }]);
    setForm({ name: "", company: "", authority: "", issueDate: "", expiryDate: "", status: "سارية", notes: "" });
    setAdding(false);
  };

  const removeDoc = (id) => setDocs(d => d.filter(x => x.id !== id));

  const getUrgency = (dateStr) => {
    if (!dateStr) return 999;
    const diff = Math.ceil((new Date(dateStr) - new Date()) / 86400000);
    return diff;
  };

  const sorted = [...docs].sort((a, b) => getUrgency(a.expiryDate) - getUrgency(b.expiryDate));

  const inputStyle = {
    background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
    borderRadius: 8, padding: "8px 12px", color: "#e8edf5", fontSize: 13,
    fontFamily: "inherit", direction: "rtl", width: "100%",
  };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16 }}>
        <h3 style={{ fontSize: 15, fontWeight: 600, color: "#7ab8ff" }}>🗂️ متتبع الوثائق المحلي</h3>
        <button onClick={() => setAdding(!adding)} style={{
          background: "rgba(74,158,255,0.1)", border: "1px solid rgba(74,158,255,0.2)",
          borderRadius: 8, padding: "6px 16px", color: "#7ab8ff", fontSize: 12,
          cursor: "pointer", fontFamily: "inherit",
        }}>{adding ? "✕ إلغاء" : "＋ إضافة وثيقة"}</button>
      </div>

      {adding && (
        <div style={{
          background: "rgba(0,0,0,0.2)", borderRadius: 12, padding: 16, marginBottom: 16,
          border: "1px solid rgba(74,158,255,0.1)",
          display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10,
        }}>
          <div>
            <label style={{ fontSize: 11, color: "#6a7a99", display: "block", marginBottom: 3 }}>اسم الوثيقة *</label>
            <input value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} style={inputStyle} placeholder="مثال: السجل التجاري" />
          </div>
          <div>
            <label style={{ fontSize: 11, color: "#6a7a99", display: "block", marginBottom: 3 }}>الشركة</label>
            <input value={form.company} onChange={e => setForm({ ...form, company: e.target.value })} style={inputStyle} placeholder="اسم الشركة" />
          </div>
          <div>
            <label style={{ fontSize: 11, color: "#6a7a99", display: "block", marginBottom: 3 }}>الجهة المصدرة</label>
            <input value={form.authority} onChange={e => setForm({ ...form, authority: e.target.value })} style={inputStyle} placeholder="مثال: وزارة التجارة" />
          </div>
          <div>
            <label style={{ fontSize: 11, color: "#6a7a99", display: "block", marginBottom: 3 }}>الحالة</label>
            <select value={form.status} onChange={e => setForm({ ...form, status: e.target.value })} style={inputStyle}>
              <option value="سارية">سارية</option>
              <option value="قاربت">قاربت على الانتهاء</option>
              <option value="منتهية">منتهية</option>
            </select>
          </div>
          <div>
            <label style={{ fontSize: 11, color: "#6a7a99", display: "block", marginBottom: 3 }}>تاريخ الإصدار</label>
            <input type="date" value={form.issueDate} onChange={e => setForm({ ...form, issueDate: e.target.value })} style={inputStyle} />
          </div>
          <div>
            <label style={{ fontSize: 11, color: "#6a7a99", display: "block", marginBottom: 3 }}>تاريخ الانتهاء *</label>
            <input type="date" value={form.expiryDate} onChange={e => setForm({ ...form, expiryDate: e.target.value })} style={inputStyle} />
          </div>
          <div style={{ gridColumn: "1/-1" }}>
            <label style={{ fontSize: 11, color: "#6a7a99", display: "block", marginBottom: 3 }}>ملاحظات</label>
            <input value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} style={inputStyle} placeholder="أي ملاحظات إضافية" />
          </div>
          <div style={{ gridColumn: "1/-1", textAlign: "left" }}>
            <button onClick={addDoc} style={{
              background: "linear-gradient(135deg, #4a9eff, #6a7fff)", border: "none", borderRadius: 8,
              padding: "8px 24px", color: "#fff", fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            }}>💾 حفظ</button>
          </div>
        </div>
      )}

      {sorted.length === 0 ? (
        <div style={{ textAlign: "center", padding: 30, color: "#4a6080", fontSize: 13 }}>
          لا توجد وثائق مسجلة. أضف وثائقك لتتبع صلاحياتها.
        </div>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12 }}>
            <thead>
              <tr style={{ borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
                {["الوثيقة", "الشركة", "الجهة", "الانتهاء", "المتبقي", "الحالة", ""].map(h => (
                  <th key={h} style={{ padding: "10px 8px", color: "#6a7a99", fontWeight: 500, textAlign: "right" }}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {sorted.map(doc => {
                const days = getUrgency(doc.expiryDate);
                const urgent = days < 0 ? "منتهية" : days <= 30 ? "قاربت" : "سارية";
                return (
                  <tr key={doc.id} style={{ borderBottom: "1px solid rgba(255,255,255,0.03)" }}>
                    <td style={{ padding: "10px 8px", fontWeight: 500 }}>{doc.name}</td>
                    <td style={{ padding: "10px 8px", color: "#8a9ab8" }}>{doc.company || "—"}</td>
                    <td style={{ padding: "10px 8px", color: "#8a9ab8" }}>{doc.authority || "—"}</td>
                    <td style={{ padding: "10px 8px", color: "#8a9ab8", direction: "ltr", textAlign: "right" }}>{doc.expiryDate}</td>
                    <td style={{ padding: "10px 8px", color: days < 0 ? "#f87171" : days <= 30 ? "#fbbf24" : "#4ade80", fontWeight: 600 }}>
                      {days < 0 ? `منتهية منذ ${Math.abs(days)} يوم` : `${days} يوم`}
                    </td>
                    <td style={{ padding: "10px 8px" }}><StatusBadge status={urgent} /></td>
                    <td style={{ padding: "10px 8px" }}>
                      <button onClick={() => removeDoc(doc.id)} style={{
                        background: "none", border: "none", color: "#5a6a88", cursor: "pointer", fontSize: 14,
                      }}>✕</button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {sorted.length > 0 && (
        <div style={{ display: "flex", gap: 16, marginTop: 16, flexWrap: "wrap" }}>
          {[
            { label: "سارية", count: sorted.filter(d => getUrgency(d.expiryDate) > 30).length, color: "#4ade80" },
            { label: "قاربت (≤30 يوم)", count: sorted.filter(d => { const x = getUrgency(d.expiryDate); return x >= 0 && x <= 30; }).length, color: "#fbbf24" },
            { label: "منتهية", count: sorted.filter(d => getUrgency(d.expiryDate) < 0).length, color: "#f87171" },
          ].map(s => (
            <div key={s.label} style={{
              background: "rgba(0,0,0,0.2)", borderRadius: 10, padding: "10px 18px",
              border: `1px solid ${s.color}22`, textAlign: "center",
            }}>
              <div style={{ fontSize: 22, fontWeight: 700, color: s.color }}>{s.count}</div>
              <div style={{ fontSize: 11, color: "#6a7a99" }}>{s.label}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ComplianceAgent() {
  const [selected, setSelected] = useState(null);
  const [input, setInput] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);
  const [tab, setTab] = useState("tasks");
  const [docs, setDocs] = useState([]);
  const [history, setHistory] = useState([]);
  const resultRef = useRef(null);

  // Load docs from storage
  useEffect(() => {
    (async () => {
      try {
        const r = await window.storage.get(DOCS_KEY);
        if (r?.value) setDocs(JSON.parse(r.value));
      } catch {}
    })();
  }, []);

  // Save docs
  useEffect(() => {
    (async () => {
      try { await window.storage.set(DOCS_KEY, JSON.stringify(docs)); } catch {}
    })();
  }, [docs]);

  const handleSubmit = async () => {
    if (!input.trim() || !selected) return;
    setLoading(true); setResult(""); setCopied(false);
    const task = TASKS.find(t => t.id === selected);

    const docsContext = docs.length > 0
      ? `\n\nمعلومات الوثائق المسجلة حالياً:\n${docs.map(d => `- ${d.name} | ${d.company} | ${d.authority} | انتهاء: ${d.expiryDate} | حالة: ${d.status}`).join("\n")}`
      : "";

    try {
      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          system: task.prompt + docsContext + "\n\nقدم الناتج بتنسيق واضح ومنظم باللغة العربية. استخدم الجداول والقوائم عند الحاجة.",
          messages: [{ role: "user", content: input }],
        }),
      });
      const data = await response.json();
      const text = data.content?.map(b => b.text || "").join("\n") || "حدث خطأ، حاول مرة أخرى.";
      setResult(text);
      setHistory(h => [{ task: task.title, input: input.slice(0, 50) + "...", time: new Date().toLocaleTimeString("ar-SA") }, ...h.slice(0, 19)]);
      setTimeout(() => resultRef.current?.scrollIntoView({ behavior: "smooth" }), 200);
    } catch {
      setResult("⚠️ حدث خطأ في الاتصال. حاول مرة أخرى.");
    }
    setLoading(false);
  };

  const copyResult = () => { navigator.clipboard.writeText(result); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  const currentTask = TASKS.find(t => t.id === selected);

  const expiringSoon = docs.filter(d => { const diff = Math.ceil((new Date(d.expiryDate) - new Date()) / 86400000); return diff >= 0 && diff <= 30; }).length;
  const expired = docs.filter(d => new Date(d.expiryDate) < new Date()).length;

  return (
    <div style={{
      minHeight: "100vh", direction: "rtl",
      fontFamily: "'Noto Kufi Arabic', 'Segoe UI', Tahoma, sans-serif",
      background: "linear-gradient(160deg, #0a1018 0%, #0d1a1a 40%, #0a1215 100%)",
      color: "#e8edf5",
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Kufi+Arabic:wght@300;400;500;600;700;800&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 6px; } ::-webkit-scrollbar-track { background: transparent; } ::-webkit-scrollbar-thumb { background: #1a3a3c; border-radius: 3px; }
        textarea:focus, input:focus, select:focus { outline: none; border-color: #34d399 !important; box-shadow: 0 0 0 3px rgba(52,211,153,0.12) !important; }
        @keyframes fadeUp { from { opacity:0; transform:translateY(16px); } to { opacity:1; transform:translateY(0); } }
        @keyframes pulse { 0%,100%{opacity:.6} 50%{opacity:1} }
        .tc { transition: all 0.2s; cursor: pointer; }
        .tc:hover { transform: translateY(-2px); background: rgba(52,211,153,0.08) !important; border-color: #34d399 !important; }
        .tc.on { background: rgba(52,211,153,0.12) !important; border-color: #34d399 !important; box-shadow: 0 0 20px rgba(52,211,153,0.08); }
        .sb:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 20px rgba(52,211,153,0.25); }
        .sb:disabled { opacity: 0.4; cursor: not-allowed; }
      `}</style>

      {/* Header */}
      <div style={{
        background: "linear-gradient(135deg, rgba(52,211,153,0.06) 0%, rgba(34,197,94,0.04) 100%)",
        borderBottom: "1px solid rgba(52,211,153,0.1)", padding: "24px 32px",
      }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 6 }}>
            <div style={{
              width: 44, height: 44, borderRadius: 12,
              background: "linear-gradient(135deg, #34d399, #059669)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 22, boxShadow: "0 4px 15px rgba(52,211,153,0.25)",
            }}>📋</div>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700 }}>وكيل الامتثال والوثائق الحكومية</h1>
              <p style={{ fontSize: 13, color: "#6a9a8a", marginTop: 2 }}>11 أداة لإدارة ومتابعة الوثائق والامتثال</p>
            </div>
          </div>
          {/* Alert strip */}
          {(expiringSoon > 0 || expired > 0) && (
            <div style={{
              marginTop: 12, display: "flex", gap: 14, fontSize: 12, fontWeight: 500,
            }}>
              {expired > 0 && <span style={{ color: "#f87171" }}>🔴 {expired} وثيقة منتهية</span>}
              {expiringSoon > 0 && <span style={{ color: "#fbbf24" }}>🟡 {expiringSoon} وثيقة قاربت على الانتهاء</span>}
            </div>
          )}
        </div>
      </div>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "20px 32px" }}>
        {/* Tabs */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24, background: "rgba(255,255,255,0.02)", borderRadius: 10, padding: 4, width: "fit-content" }}>
          {[{ key: "tasks", label: "🤖 المهام الذكية" }, { key: "tracker", label: "🗂️ متتبع الوثائق" }].map(t => (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              background: tab === t.key ? "rgba(52,211,153,0.12)" : "transparent",
              border: tab === t.key ? "1px solid rgba(52,211,153,0.2)" : "1px solid transparent",
              borderRadius: 8, padding: "8px 20px", color: tab === t.key ? "#34d399" : "#6a8a8a",
              fontSize: 13, fontWeight: 600, cursor: "pointer", fontFamily: "inherit",
            }}>{t.label}</button>
          ))}
        </div>

        {tab === "tracker" ? (
          <div style={{
            background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
            borderRadius: 16, padding: 24,
          }}>
            <DocTracker docs={docs} setDocs={setDocs} />
          </div>
        ) : (
          <>
            {/* Task Grid */}
            <div style={{ marginBottom: 24 }}>
              <p style={{ fontSize: 13, color: "#6a9a8a", marginBottom: 12, fontWeight: 500 }}>اختر المهمة:</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 10 }}>
                {TASKS.map(t => (
                  <div key={t.id} className={`tc ${selected === t.id ? "on" : ""}`}
                    onClick={() => { setSelected(t.id); setResult(""); setCopied(false); }}
                    style={{
                      padding: "13px 15px", borderRadius: 12,
                      border: "1px solid rgba(255,255,255,0.05)", background: "rgba(255,255,255,0.015)",
                      display: "flex", alignItems: "center", gap: 11,
                    }}>
                    <span style={{ fontSize: 21, flexShrink: 0 }}>{t.icon}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600 }}>{t.title}</div>
                      <div style={{ fontSize: 11, color: "#5a8a7a", marginTop: 2 }}>{t.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Input */}
            {selected && (
              <div style={{ animation: "fadeUp 0.3s ease" }}>
                <div style={{
                  background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.05)",
                  borderRadius: 16, padding: 24, marginBottom: 24,
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 14 }}>
                    <span style={{ fontSize: 20 }}>{currentTask.icon}</span>
                    <h2 style={{ fontSize: 16, fontWeight: 600 }}>{currentTask.title}</h2>
                  </div>

                  {docs.length > 0 && (
                    <div style={{
                      background: "rgba(52,211,153,0.05)", border: "1px solid rgba(52,211,153,0.1)",
                      borderRadius: 8, padding: "8px 14px", marginBottom: 14, fontSize: 12, color: "#6a9a8a",
                    }}>
                      ℹ️ سيتم تضمين {docs.length} وثيقة من المتتبع تلقائياً كسياق إضافي
                    </div>
                  )}

                  <textarea value={input} onChange={e => setInput(e.target.value)}
                    placeholder="اكتب التفاصيل المطلوبة... مثال: أسماء الوثائق، تواريخ الانتهاء، الشركات، الجهات الحكومية..."
                    style={{
                      width: "100%", minHeight: 150, background: "rgba(0,0,0,0.2)",
                      border: "1px solid rgba(255,255,255,0.07)", borderRadius: 12,
                      padding: 16, color: "#e8edf5", fontSize: 14, lineHeight: 1.8,
                      resize: "vertical", fontFamily: "inherit", direction: "rtl",
                    }} />

                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 14 }}>
                    <span style={{ fontSize: 11, color: "#3a5a4a" }}>{input.length} حرف</span>
                    <button className="sb" onClick={handleSubmit} disabled={loading || !input.trim()}
                      style={{
                        background: "linear-gradient(135deg, #34d399, #059669)", border: "none", borderRadius: 10,
                        padding: "10px 28px", color: "#fff", fontSize: 14, fontWeight: 600,
                        cursor: "pointer", fontFamily: "inherit", transition: "all 0.2s",
                      }}>
                      {loading ? <LoadingDots /> : "⚡ تنفيذ"}
                    </button>
                  </div>
                </div>

                {/* Result */}
                {(result || loading) && (
                  <div ref={resultRef} style={{
                    background: "rgba(52,211,153,0.03)", border: "1px solid rgba(52,211,153,0.1)",
                    borderRadius: 16, padding: 24, marginBottom: 24, animation: "fadeUp 0.3s ease",
                  }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                      <h3 style={{ fontSize: 14, fontWeight: 600, color: "#6ee7b7" }}>📝 النتيجة</h3>
                      {result && (
                        <button onClick={copyResult} style={{
                          background: "rgba(52,211,153,0.1)", border: "1px solid rgba(52,211,153,0.2)",
                          borderRadius: 8, padding: "6px 14px", color: "#6ee7b7", fontSize: 12,
                          cursor: "pointer", fontFamily: "inherit",
                        }}>{copied ? "✓ تم النسخ" : "📋 نسخ"}</button>
                      )}
                    </div>
                    {loading ? (
                      <div style={{ textAlign: "center", padding: 30, color: "#5a8a7a", animation: "pulse 1.5s infinite" }}>
                        <div style={{ fontSize: 28, marginBottom: 10 }}>🤖</div><LoadingDots />
                      </div>
                    ) : (
                      <div style={{ whiteSpace: "pre-wrap", fontSize: 14, lineHeight: 2, color: "#c8ddd5", direction: "rtl" }}>{result}</div>
                    )}
                  </div>
                )}
              </div>
            )}

            {/* History */}
            {history.length > 0 && (
              <div style={{
                background: "rgba(255,255,255,0.01)", border: "1px solid rgba(255,255,255,0.03)",
                borderRadius: 14, padding: 18, marginTop: 8,
              }}>
                <h3 style={{ fontSize: 13, fontWeight: 600, color: "#4a6a5a", marginBottom: 10 }}>📜 السجل</h3>
                {history.map((h, i) => (
                  <div key={i} style={{
                    display: "flex", justifyContent: "space-between", padding: "7px 0",
                    borderBottom: i < history.length - 1 ? "1px solid rgba(255,255,255,0.02)" : "none",
                    fontSize: 12, color: "#4a6a5a",
                  }}>
                    <span>{h.task} — {h.input}</span>
                    <span style={{ fontSize: 11, color: "#2a4a3a" }}>{h.time}</span>
                  </div>
                ))}
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
