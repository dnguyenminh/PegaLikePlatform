import { jsx as e, jsxs as r } from "react/jsx-runtime";
import { lazy as p, Suspense as y, useState as b } from "react";
import { Routes as v, Route as S, useNavigate as h, useParams as x } from "react-router-dom";
const k = p(() => Promise.resolve().then(() => z)), P = p(() => Promise.resolve().then(() => _)), R = p(() => Promise.resolve().then(() => B)), A = [
  { path: "/studio/security", element: /* @__PURE__ */ e(k, {}) },
  { path: "/studio/security/roles/:id", element: /* @__PURE__ */ e(P, {}) },
  { path: "/studio/security/privileges", element: /* @__PURE__ */ e(R, {}) }
], T = [
  { label: "Security", path: "/studio/security", icon: "🔒" }
];
function L() {
  return /* @__PURE__ */ e(y, { fallback: /* @__PURE__ */ e("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Security..." }), children: /* @__PURE__ */ e(v, { children: A.map((o) => /* @__PURE__ */ e(S, { path: o.path.replace("/studio/security", ""), element: o.element }, o.path)) }) });
}
const C = [
  { title: "Access Roles", icon: "🛡️", desc: "Manage roles and permissions matrix", path: "/studio/security/roles/list" },
  { title: "Privileges", icon: "🔑", desc: "Define privilege tokens for special actions", path: "/studio/security/privileges" }
], g = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: "1rem" },
  card: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.5rem", cursor: "pointer" },
  icon: { fontSize: "2rem", marginBottom: "0.75rem" },
  name: { color: "#f1f5f9", fontWeight: 700, marginBottom: "0.4rem" },
  desc: { color: "#64748b", fontSize: "0.85rem" }
};
function w() {
  const o = h();
  return /* @__PURE__ */ r("div", { style: g.page, children: [
    /* @__PURE__ */ e("h1", { style: g.title, children: "🔒 Security Designer" }),
    /* @__PURE__ */ e("div", { style: g.grid, children: C.map((s) => /* @__PURE__ */ r("div", { style: g.card, onClick: () => o(s.path), children: [
      /* @__PURE__ */ e("div", { style: g.icon, children: s.icon }),
      /* @__PURE__ */ e("div", { style: g.name, children: s.title }),
      /* @__PURE__ */ e("div", { style: g.desc, children: s.desc })
    ] }, s.title)) })
  ] });
}
const z = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: w
}, Symbol.toStringTag, { value: "Module" })), f = ["read", "write", "delete", "executeActivities", "executeReports"], O = ["FeCredit-LoanApp-Work", "FeCredit-CreditCard-Work", "FeCredit-Insurance-Work", "Data-Portal", "Rule-Obj-Flow"], i = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  btnSecondary: { padding: "0.5rem 1.25rem", background: "#334155", border: "none", borderRadius: "0.5rem", color: "#f1f5f9", fontWeight: 600, cursor: "pointer" },
  table: { width: "100%", borderCollapse: "collapse", background: "#1e293b", borderRadius: "0.75rem", overflow: "hidden" },
  th: { padding: "0.75rem 1rem", textAlign: "left", color: "#94a3b8", fontSize: "0.8rem", fontWeight: 700, borderBottom: "1px solid #334155", background: "#1e293b" },
  td: { padding: "0.5rem 1rem", borderBottom: "1px solid #334155" },
  className: { color: "#f1f5f9", fontWeight: 600, fontSize: "0.9rem" },
  select: { background: "#0f172a", border: "1px solid #334155", borderRadius: "0.4rem", color: "#f1f5f9", padding: "0.25rem 0.5rem", fontSize: "0.85rem", width: "60px", textAlign: "center" }
};
function W() {
  const { id: o } = x(), s = h(), [m, u] = b(
    O.reduce((t, c) => (t[c] = f.reduce((d, a) => (d[a] = 0, d), {}), t), {})
  ), l = (t, c, d) => {
    u((a) => ({ ...a, [t]: { ...a[t], [c]: Number(d) } }));
  };
  return /* @__PURE__ */ r("div", { style: i.page, children: [
    /* @__PURE__ */ r("div", { style: i.header, children: [
      /* @__PURE__ */ r("h1", { style: i.title, children: [
        "🛡️ Access Role — ",
        o === "list" ? "All Roles" : o
      ] }),
      /* @__PURE__ */ r("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ e("button", { style: i.btnSecondary, onClick: () => s("/studio/security"), children: "Back" }),
        /* @__PURE__ */ e("button", { style: i.btn, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ r("table", { style: i.table, children: [
      /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ r("tr", { children: [
        /* @__PURE__ */ e("th", { style: i.th, children: "Class" }),
        f.map((t) => /* @__PURE__ */ e("th", { style: { ...i.th, textAlign: "center" }, children: t }, t))
      ] }) }),
      /* @__PURE__ */ e("tbody", { children: Object.entries(m).map(([t, c]) => /* @__PURE__ */ r("tr", { children: [
        /* @__PURE__ */ e("td", { style: i.td, children: /* @__PURE__ */ e("span", { style: i.className, children: t }) }),
        f.map((d) => /* @__PURE__ */ e("td", { style: { ...i.td, textAlign: "center" }, children: /* @__PURE__ */ e("select", { style: i.select, value: c[d], onChange: (a) => l(t, d, a.target.value), children: [0, 1, 2, 3, 4, 5].map((a) => /* @__PURE__ */ e("option", { value: a, children: a }, a)) }) }, d))
      ] }, t)) })
    ] }),
    /* @__PURE__ */ e("p", { style: { color: "#64748b", fontSize: "0.8rem", marginTop: "0.75rem" }, children: "0 = denied, 1-5 = access level (higher = more access)" })
  ] });
}
const _ = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: W
}, Symbol.toStringTag, { value: "Module" })), j = [
  { name: "CanOverrideSLA", description: "Allow overriding SLA deadlines", granted: !0 },
  { name: "CanDeleteCase", description: "Allow permanent case deletion", granted: !1 },
  { name: "CanExportData", description: "Allow bulk data export", granted: !0 },
  { name: "CanManageRulesets", description: "Allow ruleset version management", granted: !1 }
], n = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  btnSecondary: { padding: "0.5rem 1.25rem", background: "#334155", border: "none", borderRadius: "0.5rem", color: "#f1f5f9", fontWeight: 600, cursor: "pointer" },
  card: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  name: { color: "#f1f5f9", fontWeight: 600 },
  desc: { color: "#64748b", fontSize: "0.8rem", marginTop: "0.2rem" },
  toggle: { width: "44px", height: "24px", borderRadius: "12px", border: "none", cursor: "pointer", position: "relative", transition: "background 0.2s" },
  toggleOn: { background: "#22c55e" },
  toggleOff: { background: "#334155" },
  toggleKnob: { width: "18px", height: "18px", borderRadius: "50%", background: "#fff", position: "absolute", top: "3px", transition: "left 0.2s" }
};
function E() {
  const o = h(), [s, m] = b(j), u = (l) => {
    m((t) => t.map((c, d) => d === l ? { ...c, granted: !c.granted } : c));
  };
  return /* @__PURE__ */ r("div", { style: n.page, children: [
    /* @__PURE__ */ r("div", { style: n.header, children: [
      /* @__PURE__ */ e("h1", { style: n.title, children: "🔑 Privilege Tokens" }),
      /* @__PURE__ */ r("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ e("button", { style: n.btnSecondary, onClick: () => o("/studio/security"), children: "Back" }),
        /* @__PURE__ */ e("button", { style: n.btn, children: "💾 Save" })
      ] })
    ] }),
    s.map((l, t) => /* @__PURE__ */ r("div", { style: n.card, children: [
      /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ e("div", { style: n.name, children: l.name }),
        /* @__PURE__ */ e("div", { style: n.desc, children: l.description })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          style: { ...n.toggle, ...l.granted ? n.toggleOn : n.toggleOff },
          onClick: () => u(t),
          "aria-label": `Toggle ${l.name}`,
          children: /* @__PURE__ */ e("div", { style: { ...n.toggleKnob, left: l.granted ? "22px" : "3px" } })
        }
      )
    ] }, l.name))
  ] });
}
const B = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: E
}, Symbol.toStringTag, { value: "Module" }));
export {
  L as default,
  T as navItems,
  A as routes
};
