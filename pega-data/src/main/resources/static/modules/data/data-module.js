import { jsx as d, jsxs as y, Fragment as Pt } from "react/jsx-runtime";
import { lazy as ue, Suspense as _t, useState as I, useCallback as Lt, useEffect as vt, useMemo as Ae } from "react";
import { Routes as Nt, Route as kt, useNavigate as Bt } from "react-router-dom";
const It = ue(() => Promise.resolve().then(() => Mt)), Ft = ue(() => Promise.resolve().then(() => Jt)), Ut = ue(() => Promise.resolve().then(() => Zt)), jt = ue(() => Promise.resolve().then(() => Wn)), zt = [
  { path: "/", element: /* @__PURE__ */ d(It, {}) },
  { path: "/transforms", element: /* @__PURE__ */ d(Ft, {}) },
  { path: "/pages", element: /* @__PURE__ */ d(Ut, {}) },
  { path: "/classes", element: /* @__PURE__ */ d(jt, {}) }
], Kn = [
  { label: "Data", path: "/studio/data", icon: "📦" }
];
function Xn() {
  return /* @__PURE__ */ d(_t, { fallback: /* @__PURE__ */ d("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Loading Data Model..." }), children: /* @__PURE__ */ d(Nt, { children: zt.map((e) => /* @__PURE__ */ d(kt, { path: e.path, element: e.element }, e.path)) }) });
}
const H = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 0.5rem" },
  sub: { color: "#64748b", fontSize: "0.9rem", marginBottom: "2rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "1rem" },
  card: {
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: "0.75rem",
    padding: "1.5rem",
    cursor: "pointer",
    transition: "border-color 0.2s"
  },
  cardIcon: { fontSize: "2rem", marginBottom: "0.75rem" },
  cardTitle: { color: "#f1f5f9", fontWeight: 700, fontSize: "1rem", marginBottom: "0.35rem" },
  cardDesc: { color: "#64748b", fontSize: "0.85rem", lineHeight: 1.5 }
}, Ht = [
  { icon: "🔄", title: "Data Transforms", desc: "Design data mapping with Set, Append, Remove, Apply-DataTransform actions.", path: "/transforms" },
  { icon: "📄", title: "Data Pages", desc: "Configure data pages with scope, refresh strategy, and data sources.", path: "/pages" },
  { icon: "🗄️", title: "Class Inventory", desc: "Browse class hierarchy, properties, rules, and inheritance chains.", path: "/classes" }
];
function qt() {
  const e = Bt();
  return /* @__PURE__ */ y("div", { style: H.page, children: [
    /* @__PURE__ */ d("h1", { style: H.title, children: "📦 Data Model" }),
    /* @__PURE__ */ d("p", { style: H.sub, children: "Manage data transforms, data pages, and class definitions." }),
    /* @__PURE__ */ d("div", { style: H.grid, children: Ht.map((t) => /* @__PURE__ */ y(
      "div",
      {
        style: H.card,
        onClick: () => e(t.path),
        onMouseEnter: (r) => r.currentTarget.style.borderColor = "#6366f1",
        onMouseLeave: (r) => r.currentTarget.style.borderColor = "#334155",
        role: "button",
        tabIndex: 0,
        onKeyDown: (r) => r.key === "Enter" && e(t.path),
        children: [
          /* @__PURE__ */ d("div", { style: H.cardIcon, children: t.icon }),
          /* @__PURE__ */ d("div", { style: H.cardTitle, children: t.title }),
          /* @__PURE__ */ d("div", { style: H.cardDesc, children: t.desc })
        ]
      },
      t.path
    )) })
  ] });
}
const Mt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: qt
}, Symbol.toStringTag, { value: "Module" })), Wt = ["Set", "Append", "Remove", "Apply-DataTransform"], $t = [
  ".pyWorkPage.pyStatusWork",
  ".pyWorkPage.pyLabel",
  ".pyWorkPage.pyID",
  ".pyWorkPage.pxUrgencyWork",
  ".pyWorkPage.pxCreateDateTime",
  ".Customer.FirstName",
  ".Customer.LastName",
  ".Customer.Email",
  ".Customer.Address.Street",
  ".Customer.Address.City",
  ".Loan.Amount",
  ".Loan.Term",
  ".Loan.InterestRate"
], Se = () => ({ id: crypto.randomUUID(), action: "Set", target: "", source: "", comment: "" }), w = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.75rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  actions: { display: "flex", gap: "0.5rem" },
  btn: { padding: "0.5rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  btnSec: { padding: "0.5rem 1rem", background: "#334155", border: "none", borderRadius: "0.5rem", color: "#f1f5f9", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  nameInput: { padding: "0.5rem 0.75rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem", width: "300px", marginBottom: "1rem" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "0.6rem 0.75rem", color: "#64748b", fontSize: "0.8rem", fontWeight: 600, borderBottom: "1px solid #334155", background: "#1e293b" },
  td: { padding: "0.4rem 0.5rem", borderBottom: "1px solid #1e293b" },
  select: { padding: "0.4rem 0.5rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#f1f5f9", fontSize: "0.85rem", width: "100%" },
  input: { padding: "0.4rem 0.5rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#f1f5f9", fontSize: "0.85rem", width: "100%", boxSizing: "border-box" },
  delBtn: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "1rem", padding: "0.25rem" },
  wrap: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", overflow: "hidden" },
  acWrap: { position: "relative" },
  acList: {
    position: "absolute",
    top: "100%",
    left: 0,
    right: 0,
    zIndex: 10,
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: "0 0 0.5rem 0.5rem",
    maxHeight: "160px",
    overflowY: "auto"
  },
  acItem: { padding: "0.35rem 0.6rem", color: "#f1f5f9", fontSize: "0.8rem", cursor: "pointer" },
  acItemHover: { background: "#334155" }
};
function He({ value: e, onChange: t, placeholder: r }) {
  const [n, o] = I(!1), [s, i] = I(-1), a = e ? $t.filter((c) => c.toLowerCase().includes(e.toLowerCase())).slice(0, 8) : [], p = (c) => {
    t(c), o(!1);
  };
  return /* @__PURE__ */ y("div", { style: w.acWrap, children: [
    /* @__PURE__ */ d(
      "input",
      {
        style: w.input,
        value: e,
        placeholder: r,
        onChange: (c) => {
          t(c.target.value), o(!0);
        },
        onFocus: () => o(!0),
        onBlur: () => setTimeout(() => o(!1), 150),
        "aria-label": r
      }
    ),
    n && a.length > 0 && /* @__PURE__ */ d("div", { style: w.acList, role: "listbox", children: a.map((c, u) => /* @__PURE__ */ d(
      "div",
      {
        role: "option",
        "aria-selected": u === s,
        style: { ...w.acItem, ...u === s ? w.acItemHover : {} },
        onMouseEnter: () => i(u),
        onMouseDown: () => p(c),
        children: c
      },
      c
    )) })
  ] });
}
function Vt() {
  const [e, t] = I("xformNewCase"), [r, n] = I([Se(), Se()]), o = () => n((a) => [...a, Se()]), s = (a) => n((p) => p.filter((c) => c.id !== a)), i = Lt((a, p, c) => {
    n((u) => u.map((b) => b.id === a ? { ...b, [p]: c } : b));
  }, []);
  return /* @__PURE__ */ y("div", { style: w.page, children: [
    /* @__PURE__ */ y("div", { style: w.header, children: [
      /* @__PURE__ */ d("h1", { style: w.title, children: "🔄 Data Transform Designer" }),
      /* @__PURE__ */ y("div", { style: w.actions, children: [
        /* @__PURE__ */ d("button", { style: w.btnSec, onClick: o, children: "+ Add Action" }),
        /* @__PURE__ */ d("button", { style: w.btn, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: { marginBottom: "1rem" }, children: [
      /* @__PURE__ */ d("label", { style: { color: "#64748b", fontSize: "0.8rem", display: "block", marginBottom: "0.3rem" }, children: "Transform Name" }),
      /* @__PURE__ */ d("input", { style: w.nameInput, value: e, onChange: (a) => t(a.target.value), "aria-label": "Transform name" })
    ] }),
    /* @__PURE__ */ d("div", { style: w.wrap, children: /* @__PURE__ */ y("table", { style: w.table, children: [
      /* @__PURE__ */ d("thead", { children: /* @__PURE__ */ y("tr", { children: [
        /* @__PURE__ */ d("th", { style: { ...w.th, width: "40px" }, children: "#" }),
        /* @__PURE__ */ d("th", { style: { ...w.th, width: "160px" }, children: "Action" }),
        /* @__PURE__ */ d("th", { style: w.th, children: "Target Property" }),
        /* @__PURE__ */ d("th", { style: w.th, children: "Source / Value" }),
        /* @__PURE__ */ d("th", { style: { ...w.th, width: "180px" }, children: "Comment" }),
        /* @__PURE__ */ d("th", { style: { ...w.th, width: "40px" } })
      ] }) }),
      /* @__PURE__ */ d("tbody", { children: r.map((a, p) => /* @__PURE__ */ y("tr", { children: [
        /* @__PURE__ */ d("td", { style: { ...w.td, color: "#64748b", textAlign: "center", fontSize: "0.8rem" }, children: p + 1 }),
        /* @__PURE__ */ d("td", { style: w.td, children: /* @__PURE__ */ d(
          "select",
          {
            style: w.select,
            value: a.action,
            onChange: (c) => i(a.id, "action", c.target.value),
            "aria-label": "Action type",
            children: Wt.map((c) => /* @__PURE__ */ d("option", { value: c, children: c }, c))
          }
        ) }),
        /* @__PURE__ */ d("td", { style: w.td, children: /* @__PURE__ */ d(
          He,
          {
            value: a.target,
            onChange: (c) => i(a.id, "target", c),
            placeholder: ".Target.Property"
          }
        ) }),
        /* @__PURE__ */ d("td", { style: w.td, children: a.action === "Apply-DataTransform" ? /* @__PURE__ */ d(
          "input",
          {
            style: w.input,
            value: a.source,
            onChange: (c) => i(a.id, "source", c.target.value),
            placeholder: "DataTransform name",
            "aria-label": "Data transform name"
          }
        ) : /* @__PURE__ */ d(
          He,
          {
            value: a.source,
            onChange: (c) => i(a.id, "source", c),
            placeholder: a.action === "Remove" ? "(n/a)" : '.Source.Property or "literal"'
          }
        ) }),
        /* @__PURE__ */ d("td", { style: w.td, children: /* @__PURE__ */ d(
          "input",
          {
            style: w.input,
            value: a.comment,
            onChange: (c) => i(a.id, "comment", c.target.value),
            placeholder: "Note",
            "aria-label": "Comment"
          }
        ) }),
        /* @__PURE__ */ d("td", { style: w.td, children: /* @__PURE__ */ d("button", { style: w.delBtn, onClick: () => s(a.id), title: "Remove", "aria-label": "Remove row", children: "✕" }) })
      ] }, a.id)) })
    ] }) }),
    /* @__PURE__ */ y("div", { style: { marginTop: "1rem", color: "#64748b", fontSize: "0.8rem" }, children: [
      r.length,
      " action(s) · Actions: Set, Append, Remove, Apply-DataTransform"
    ] })
  ] });
}
const Jt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vt
}, Symbol.toStringTag, { value: "Module" })), Kt = ["PAGE", "PAGE_LIST"], Xt = ["THREAD", "REQUESTOR", "NODE"], Gt = ["RELOAD_IF_OLDER_THAN", "RELOAD_ONCE", "MANUAL"], Yt = ["REST_CONNECTOR", "ACTIVITY", "REPORT_DEFINITION"], S = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem", flexWrap: "wrap", gap: "0.75rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  form: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.5rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.25rem" },
  field: { display: "flex", flexDirection: "column", gap: "0.3rem" },
  label: { color: "#94a3b8", fontSize: "0.8rem", fontWeight: 600 },
  input: { padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem" },
  select: { padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem" },
  section: { color: "#64748b", fontWeight: 700, fontSize: "0.85rem", marginTop: "1.5rem", marginBottom: "0.75rem", borderBottom: "1px solid #334155", paddingBottom: "0.4rem" },
  full: { gridColumn: "1 / -1" }
};
function Qt() {
  const [e, t] = I({
    name: "D_OperatorList",
    objectClass: "Data-Admin-Operator-ID",
    structure: "PAGE_LIST",
    scope: "NODE",
    refreshStrategy: "RELOAD_ONCE",
    refreshInterval: 3600,
    dataSource: "REPORT_DEFINITION",
    dataSourceRef: "",
    description: ""
  }), r = (n) => (o) => t((s) => ({ ...s, [n]: o.target.value }));
  return /* @__PURE__ */ y("div", { style: S.page, children: [
    /* @__PURE__ */ y("div", { style: S.header, children: [
      /* @__PURE__ */ d("h1", { style: S.title, children: "📄 Data Page Designer" }),
      /* @__PURE__ */ d("button", { style: S.btn, "data-testid": "save-button", children: "💾 Save" })
    ] }),
    /* @__PURE__ */ y("div", { style: S.form, "data-testid": "data-page-designer-form", children: [
      /* @__PURE__ */ d("div", { style: S.section, children: "General" }),
      /* @__PURE__ */ y("div", { style: S.grid, children: [
        /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Page Name" }),
          /* @__PURE__ */ d("input", { style: S.input, value: e.name, onChange: r("name"), "aria-label": "Page name", "data-testid": "data-page-name-input" })
        ] }),
        /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Object Class" }),
          /* @__PURE__ */ d("input", { style: S.input, value: e.objectClass, onChange: r("objectClass"), placeholder: "e.g. Data-Admin-Operator-ID", "aria-label": "Object class" })
        ] }),
        /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Structure" }),
          /* @__PURE__ */ d("select", { style: S.select, value: e.structure, onChange: r("structure"), "aria-label": "Structure", "data-testid": "data-page-structure-select", children: Kt.map((n) => /* @__PURE__ */ d("option", { value: n, children: n }, n)) })
        ] }),
        /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Scope" }),
          /* @__PURE__ */ d("select", { style: S.select, value: e.scope, onChange: r("scope"), "aria-label": "Scope", "data-testid": "data-page-scope-select", children: Xt.map((n) => /* @__PURE__ */ d("option", { value: n, children: n }, n)) })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { style: S.section, children: "Refresh Strategy" }),
      /* @__PURE__ */ y("div", { style: S.grid, children: [
        /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Strategy" }),
          /* @__PURE__ */ d("select", { style: S.select, value: e.refreshStrategy, onChange: r("refreshStrategy"), "aria-label": "Refresh strategy", children: Gt.map((n) => /* @__PURE__ */ d("option", { value: n, children: n }, n)) })
        ] }),
        e.refreshStrategy === "RELOAD_IF_OLDER_THAN" && /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Interval (seconds)" }),
          /* @__PURE__ */ d("input", { style: S.input, type: "number", value: e.refreshInterval, onChange: r("refreshInterval"), "aria-label": "Refresh interval" })
        ] })
      ] }),
      /* @__PURE__ */ d("div", { style: S.section, children: "Data Source" }),
      /* @__PURE__ */ y("div", { style: S.grid, children: [
        /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Source Type" }),
          /* @__PURE__ */ d("select", { style: S.select, value: e.dataSource, onChange: r("dataSource"), "aria-label": "Data source type", "data-testid": "data-source-select", children: Yt.map((n) => /* @__PURE__ */ d("option", { value: n, children: n }, n)) })
        ] }),
        /* @__PURE__ */ y("div", { style: S.field, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Source Reference" }),
          /* @__PURE__ */ d("input", { style: S.input, value: e.dataSourceRef, onChange: r("dataSourceRef"), placeholder: "Connector / Activity / Report name", "aria-label": "Source reference" })
        ] }),
        /* @__PURE__ */ y("div", { style: { ...S.field, ...S.full }, children: [
          /* @__PURE__ */ d("label", { style: S.label, children: "Description" }),
          /* @__PURE__ */ d("input", { style: S.input, value: e.description, onChange: r("description"), placeholder: "Optional description", "aria-label": "Description" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: { marginTop: "1rem", color: "#64748b", fontSize: "0.8rem" }, children: [
      "Data Page: ",
      e.name,
      " · ",
      e.structure,
      " · Scope: ",
      e.scope,
      " · Refresh: ",
      e.refreshStrategy
    ] })
  ] });
}
const Zt = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Qt
}, Symbol.toStringTag, { value: "Module" }));
function st(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: er } = Object.prototype, { getPrototypeOf: Pe } = Object, { iterator: fe, toStringTag: it } = Symbol, pe = /* @__PURE__ */ ((e) => (t) => {
  const r = er.call(t);
  return e[r] || (e[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), U = (e) => (e = e.toLowerCase(), (t) => pe(t) === e), he = (e) => (t) => typeof t === e, { isArray: X } = Array, K = he("undefined");
function Q(e) {
  return e !== null && !K(e) && e.constructor !== null && !K(e.constructor) && _(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const at = U("ArrayBuffer");
function tr(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && at(e.buffer), t;
}
const rr = he("string"), _ = he("function"), lt = he("number"), Z = (e) => e !== null && typeof e == "object", nr = (e) => e === !0 || e === !1, ae = (e) => {
  if (pe(e) !== "object")
    return !1;
  const t = Pe(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(it in e) && !(fe in e);
}, or = (e) => {
  if (!Z(e) || Q(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, sr = U("Date"), ir = U("File"), ar = (e) => !!(e && typeof e.uri < "u"), lr = (e) => e && typeof e.getParts < "u", cr = U("Blob"), dr = U("FileList"), ur = (e) => Z(e) && _(e.pipe);
function fr() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const qe = fr(), Me = typeof qe.FormData < "u" ? qe.FormData : void 0, pr = (e) => {
  let t;
  return e && (Me && e instanceof Me || _(e.append) && ((t = pe(e)) === "formdata" || // detect form-data instance
  t === "object" && _(e.toString) && e.toString() === "[object FormData]"));
}, hr = U("URLSearchParams"), [mr, br, yr, gr] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(U), Sr = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ee(e, t, { allOwnKeys: r = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let n, o;
  if (typeof e != "object" && (e = [e]), X(e))
    for (n = 0, o = e.length; n < o; n++)
      t.call(null, e[n], n, e);
  else {
    if (Q(e))
      return;
    const s = r ? Object.getOwnPropertyNames(e) : Object.keys(e), i = s.length;
    let a;
    for (n = 0; n < i; n++)
      a = s[n], t.call(null, e[a], a, e);
  }
}
function ct(e, t) {
  if (Q(e))
    return null;
  t = t.toLowerCase();
  const r = Object.keys(e);
  let n = r.length, o;
  for (; n-- > 0; )
    if (o = r[n], t === o.toLowerCase())
      return o;
  return null;
}
const W = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, dt = (e) => !K(e) && e !== W;
function Ce() {
  const { caseless: e, skipUndefined: t } = dt(this) && this || {}, r = {}, n = (o, s) => {
    if (s === "__proto__" || s === "constructor" || s === "prototype")
      return;
    const i = e && ct(r, s) || s;
    ae(r[i]) && ae(o) ? r[i] = Ce(r[i], o) : ae(o) ? r[i] = Ce({}, o) : X(o) ? r[i] = o.slice() : (!t || !K(o)) && (r[i] = o);
  };
  for (let o = 0, s = arguments.length; o < s; o++)
    arguments[o] && ee(arguments[o], n);
  return r;
}
const Er = (e, t, r, { allOwnKeys: n } = {}) => (ee(
  t,
  (o, s) => {
    r && _(o) ? Object.defineProperty(e, s, {
      value: st(o, r),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, s, {
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: n }
), e), Rr = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), wr = (e, t, r, n) => {
  e.prototype = Object.create(t.prototype, n), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), r && Object.assign(e.prototype, r);
}, Tr = (e, t, r, n) => {
  let o, s, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
      i = o[s], (!n || n(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = r !== !1 && Pe(e);
  } while (e && (!r || r(e, t)) && e !== Object.prototype);
  return t;
}, Ar = (e, t, r) => {
  e = String(e), (r === void 0 || r > e.length) && (r = e.length), r -= t.length;
  const n = e.indexOf(t, r);
  return n !== -1 && n === r;
}, Cr = (e) => {
  if (!e) return null;
  if (X(e)) return e;
  let t = e.length;
  if (!lt(t)) return null;
  const r = new Array(t);
  for (; t-- > 0; )
    r[t] = e[t];
  return r;
}, Or = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Pe(Uint8Array)), xr = (e, t) => {
  const n = (e && e[fe]).call(e);
  let o;
  for (; (o = n.next()) && !o.done; ) {
    const s = o.value;
    t.call(e, s[0], s[1]);
  }
}, Dr = (e, t) => {
  let r;
  const n = [];
  for (; (r = e.exec(t)) !== null; )
    n.push(r);
  return n;
}, Pr = U("HTMLFormElement"), _r = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(r, n, o) {
  return n.toUpperCase() + o;
}), We = (({ hasOwnProperty: e }) => (t, r) => e.call(t, r))(Object.prototype), Lr = U("RegExp"), ut = (e, t) => {
  const r = Object.getOwnPropertyDescriptors(e), n = {};
  ee(r, (o, s) => {
    let i;
    (i = t(o, s, e)) !== !1 && (n[s] = i || o);
  }), Object.defineProperties(e, n);
}, vr = (e) => {
  ut(e, (t, r) => {
    if (_(e) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = e[r];
    if (_(n)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, Nr = (e, t) => {
  const r = {}, n = (o) => {
    o.forEach((s) => {
      r[s] = !0;
    });
  };
  return X(e) ? n(e) : n(String(e).split(t)), r;
}, kr = () => {
}, Br = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Ir(e) {
  return !!(e && _(e.append) && e[it] === "FormData" && e[fe]);
}
const Fr = (e) => {
  const t = new Array(10), r = (n, o) => {
    if (Z(n)) {
      if (t.indexOf(n) >= 0)
        return;
      if (Q(n))
        return n;
      if (!("toJSON" in n)) {
        t[o] = n;
        const s = X(n) ? [] : {};
        return ee(n, (i, a) => {
          const p = r(i, o + 1);
          !K(p) && (s[a] = p);
        }), t[o] = void 0, s;
      }
    }
    return n;
  };
  return r(e, 0);
}, Ur = U("AsyncFunction"), jr = (e) => e && (Z(e) || _(e)) && _(e.then) && _(e.catch), ft = ((e, t) => e ? setImmediate : t ? ((r, n) => (W.addEventListener(
  "message",
  ({ source: o, data: s }) => {
    o === W && s === r && n.length && n.shift()();
  },
  !1
), (o) => {
  n.push(o), W.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(typeof setImmediate == "function", _(W.postMessage)), zr = typeof queueMicrotask < "u" ? queueMicrotask.bind(W) : typeof process < "u" && process.nextTick || ft, Hr = (e) => e != null && _(e[fe]), l = {
  isArray: X,
  isArrayBuffer: at,
  isBuffer: Q,
  isFormData: pr,
  isArrayBufferView: tr,
  isString: rr,
  isNumber: lt,
  isBoolean: nr,
  isObject: Z,
  isPlainObject: ae,
  isEmptyObject: or,
  isReadableStream: mr,
  isRequest: br,
  isResponse: yr,
  isHeaders: gr,
  isUndefined: K,
  isDate: sr,
  isFile: ir,
  isReactNativeBlob: ar,
  isReactNative: lr,
  isBlob: cr,
  isRegExp: Lr,
  isFunction: _,
  isStream: ur,
  isURLSearchParams: hr,
  isTypedArray: Or,
  isFileList: dr,
  forEach: ee,
  merge: Ce,
  extend: Er,
  trim: Sr,
  stripBOM: Rr,
  inherits: wr,
  toFlatObject: Tr,
  kindOf: pe,
  kindOfTest: U,
  endsWith: Ar,
  toArray: Cr,
  forEachEntry: xr,
  matchAll: Dr,
  isHTMLForm: Pr,
  hasOwnProperty: We,
  hasOwnProp: We,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: ut,
  freezeMethods: vr,
  toObjectSet: Nr,
  toCamelCase: _r,
  noop: kr,
  toFiniteNumber: Br,
  findKey: ct,
  global: W,
  isContextDefined: dt,
  isSpecCompliantForm: Ir,
  toJSONObject: Fr,
  isAsyncFn: Ur,
  isThenable: jr,
  setImmediate: ft,
  asap: zr,
  isIterable: Hr
};
let g = class pt extends Error {
  static from(t, r, n, o, s, i) {
    const a = new pt(t.message, r || t.code, n, o, s);
    return a.cause = t, a.name = t.name, t.status != null && a.status == null && (a.status = t.status), i && Object.assign(a, i), a;
  }
  /**
   * Create an Error with the specified message, config, error code, request and response.
   *
   * @param {string} message The error message.
   * @param {string} [code] The error code (for example, 'ECONNABORTED').
   * @param {Object} [config] The config.
   * @param {Object} [request] The request.
   * @param {Object} [response] The response.
   *
   * @returns {Error} The created error.
   */
  constructor(t, r, n, o, s) {
    super(t), Object.defineProperty(this, "message", {
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, r && (this.code = r), n && (this.config = n), o && (this.request = o), s && (this.response = s, this.status = s.status);
  }
  toJSON() {
    return {
      // Standard
      message: this.message,
      name: this.name,
      // Microsoft
      description: this.description,
      number: this.number,
      // Mozilla
      fileName: this.fileName,
      lineNumber: this.lineNumber,
      columnNumber: this.columnNumber,
      stack: this.stack,
      // Axios
      config: l.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
};
g.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
g.ERR_BAD_OPTION = "ERR_BAD_OPTION";
g.ECONNABORTED = "ECONNABORTED";
g.ETIMEDOUT = "ETIMEDOUT";
g.ERR_NETWORK = "ERR_NETWORK";
g.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
g.ERR_DEPRECATED = "ERR_DEPRECATED";
g.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
g.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
g.ERR_CANCELED = "ERR_CANCELED";
g.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
g.ERR_INVALID_URL = "ERR_INVALID_URL";
const qr = null;
function Oe(e) {
  return l.isPlainObject(e) || l.isArray(e);
}
function ht(e) {
  return l.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ee(e, t, r) {
  return e ? e.concat(t).map(function(o, s) {
    return o = ht(o), !r && s ? "[" + o + "]" : o;
  }).join(r ? "." : "") : t;
}
function Mr(e) {
  return l.isArray(e) && !e.some(Oe);
}
const Wr = l.toFlatObject(l, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function me(e, t, r) {
  if (!l.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), r = l.toFlatObject(
    r,
    {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    },
    !1,
    function(m, h) {
      return !l.isUndefined(h[m]);
    }
  );
  const n = r.metaTokens, o = r.visitor || u, s = r.dots, i = r.indexes, p = (r.Blob || typeof Blob < "u" && Blob) && l.isSpecCompliantForm(t);
  if (!l.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(f) {
    if (f === null) return "";
    if (l.isDate(f))
      return f.toISOString();
    if (l.isBoolean(f))
      return f.toString();
    if (!p && l.isBlob(f))
      throw new g("Blob is not supported. Use a Buffer instead.");
    return l.isArrayBuffer(f) || l.isTypedArray(f) ? p && typeof Blob == "function" ? new Blob([f]) : Buffer.from(f) : f;
  }
  function u(f, m, h) {
    let T = f;
    if (l.isReactNative(t) && l.isReactNativeBlob(f))
      return t.append(Ee(h, m, s), c(f)), !1;
    if (f && !h && typeof f == "object") {
      if (l.endsWith(m, "{}"))
        m = n ? m : m.slice(0, -2), f = JSON.stringify(f);
      else if (l.isArray(f) && Mr(f) || (l.isFileList(f) || l.endsWith(m, "[]")) && (T = l.toArray(f)))
        return m = ht(m), T.forEach(function(O, D) {
          !(l.isUndefined(O) || O === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? Ee([m], D, s) : i === null ? m : m + "[]",
            c(O)
          );
        }), !1;
    }
    return Oe(f) ? !0 : (t.append(Ee(h, m, s), c(f)), !1);
  }
  const b = [], E = Object.assign(Wr, {
    defaultVisitor: u,
    convertValue: c,
    isVisitable: Oe
  });
  function C(f, m) {
    if (!l.isUndefined(f)) {
      if (b.indexOf(f) !== -1)
        throw Error("Circular reference detected in " + m.join("."));
      b.push(f), l.forEach(f, function(T, N) {
        (!(l.isUndefined(T) || T === null) && o.call(t, T, l.isString(N) ? N.trim() : N, m, E)) === !0 && C(T, m ? m.concat(N) : [N]);
      }), b.pop();
    }
  }
  if (!l.isObject(e))
    throw new TypeError("data must be an object");
  return C(e), t;
}
function $e(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(n) {
    return t[n];
  });
}
function _e(e, t) {
  this._pairs = [], e && me(e, this, t);
}
const mt = _e.prototype;
mt.append = function(t, r) {
  this._pairs.push([t, r]);
};
mt.toString = function(t) {
  const r = t ? function(n) {
    return t.call(this, n, $e);
  } : $e;
  return this._pairs.map(function(o) {
    return r(o[0]) + "=" + r(o[1]);
  }, "").join("&");
};
function $r(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function bt(e, t, r) {
  if (!t)
    return e;
  const n = r && r.encode || $r, o = l.isFunction(r) ? {
    serialize: r
  } : r, s = o && o.serialize;
  let i;
  if (s ? i = s(t, o) : i = l.isURLSearchParams(t) ? t.toString() : new _e(t, o).toString(n), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class Ve {
  constructor() {
    this.handlers = [];
  }
  /**
   * Add a new interceptor to the stack
   *
   * @param {Function} fulfilled The function to handle `then` for a `Promise`
   * @param {Function} rejected The function to handle `reject` for a `Promise`
   * @param {Object} options The options for the interceptor, synchronous and runWhen
   *
   * @return {Number} An ID used to remove interceptor later
   */
  use(t, r, n) {
    return this.handlers.push({
      fulfilled: t,
      rejected: r,
      synchronous: n ? n.synchronous : !1,
      runWhen: n ? n.runWhen : null
    }), this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(t) {
    this.handlers[t] && (this.handlers[t] = null);
  }
  /**
   * Clear all interceptors from the stack
   *
   * @returns {void}
   */
  clear() {
    this.handlers && (this.handlers = []);
  }
  /**
   * Iterate over all the registered interceptors
   *
   * This method is particularly useful for skipping over any
   * interceptors that may have become `null` calling `eject`.
   *
   * @param {Function} fn The function to call for each interceptor
   *
   * @returns {void}
   */
  forEach(t) {
    l.forEach(this.handlers, function(n) {
      n !== null && t(n);
    });
  }
}
const Le = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, Vr = typeof URLSearchParams < "u" ? URLSearchParams : _e, Jr = typeof FormData < "u" ? FormData : null, Kr = typeof Blob < "u" ? Blob : null, Xr = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Vr,
    FormData: Jr,
    Blob: Kr
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ve = typeof window < "u" && typeof document < "u", xe = typeof navigator == "object" && navigator || void 0, Gr = ve && (!xe || ["ReactNative", "NativeScript", "NS"].indexOf(xe.product) < 0), Yr = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Qr = ve && window.location.href || "http://localhost", Zr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ve,
  hasStandardBrowserEnv: Gr,
  hasStandardBrowserWebWorkerEnv: Yr,
  navigator: xe,
  origin: Qr
}, Symbol.toStringTag, { value: "Module" })), x = {
  ...Zr,
  ...Xr
};
function en(e, t) {
  return me(e, new x.classes.URLSearchParams(), {
    visitor: function(r, n, o, s) {
      return x.isNode && l.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function tn(e) {
  return l.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function rn(e) {
  const t = {}, r = Object.keys(e);
  let n;
  const o = r.length;
  let s;
  for (n = 0; n < o; n++)
    s = r[n], t[s] = e[s];
  return t;
}
function yt(e) {
  function t(r, n, o, s) {
    let i = r[s++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), p = s >= r.length;
    return i = !i && l.isArray(o) ? o.length : i, p ? (l.hasOwnProp(o, i) ? o[i] = [o[i], n] : o[i] = n, !a) : ((!o[i] || !l.isObject(o[i])) && (o[i] = []), t(r, n, o[i], s) && l.isArray(o[i]) && (o[i] = rn(o[i])), !a);
  }
  if (l.isFormData(e) && l.isFunction(e.entries)) {
    const r = {};
    return l.forEachEntry(e, (n, o) => {
      t(tn(n), o, r, 0);
    }), r;
  }
  return null;
}
function nn(e, t, r) {
  if (l.isString(e))
    try {
      return (t || JSON.parse)(e), l.trim(e);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(e);
}
const te = {
  transitional: Le,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, r) {
      const n = r.getContentType() || "", o = n.indexOf("application/json") > -1, s = l.isObject(t);
      if (s && l.isHTMLForm(t) && (t = new FormData(t)), l.isFormData(t))
        return o ? JSON.stringify(yt(t)) : t;
      if (l.isArrayBuffer(t) || l.isBuffer(t) || l.isStream(t) || l.isFile(t) || l.isBlob(t) || l.isReadableStream(t))
        return t;
      if (l.isArrayBufferView(t))
        return t.buffer;
      if (l.isURLSearchParams(t))
        return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (s) {
        if (n.indexOf("application/x-www-form-urlencoded") > -1)
          return en(t, this.formSerializer).toString();
        if ((a = l.isFileList(t)) || n.indexOf("multipart/form-data") > -1) {
          const p = this.env && this.env.FormData;
          return me(
            a ? { "files[]": t } : t,
            p && new p(),
            this.formSerializer
          );
        }
      }
      return s || o ? (r.setContentType("application/json", !1), nn(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const r = this.transitional || te.transitional, n = r && r.forcedJSONParsing, o = this.responseType === "json";
      if (l.isResponse(t) || l.isReadableStream(t))
        return t;
      if (t && l.isString(t) && (n && !this.responseType || o)) {
        const i = !(r && r.silentJSONParsing) && o;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (a) {
          if (i)
            throw a.name === "SyntaxError" ? g.from(a, g.ERR_BAD_RESPONSE, this, null, this.response) : a;
        }
      }
      return t;
    }
  ],
  /**
   * A timeout in milliseconds to abort a request. If set to 0 (default) a
   * timeout is not created.
   */
  timeout: 0,
  xsrfCookieName: "XSRF-TOKEN",
  xsrfHeaderName: "X-XSRF-TOKEN",
  maxContentLength: -1,
  maxBodyLength: -1,
  env: {
    FormData: x.classes.FormData,
    Blob: x.classes.Blob
  },
  validateStatus: function(t) {
    return t >= 200 && t < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
l.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  te.headers[e] = {};
});
const on = l.toObjectSet([
  "age",
  "authorization",
  "content-length",
  "content-type",
  "etag",
  "expires",
  "from",
  "host",
  "if-modified-since",
  "if-unmodified-since",
  "last-modified",
  "location",
  "max-forwards",
  "proxy-authorization",
  "referer",
  "retry-after",
  "user-agent"
]), sn = (e) => {
  const t = {};
  let r, n, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), r = i.substring(0, o).trim().toLowerCase(), n = i.substring(o + 1).trim(), !(!r || t[r] && on[r]) && (r === "set-cookie" ? t[r] ? t[r].push(n) : t[r] = [n] : t[r] = t[r] ? t[r] + ", " + n : n);
  }), t;
}, Je = Symbol("internals");
function Y(e) {
  return e && String(e).trim().toLowerCase();
}
function le(e) {
  return e === !1 || e == null ? e : l.isArray(e) ? e.map(le) : String(e);
}
function an(e) {
  const t = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(e); )
    t[n[1]] = n[2];
  return t;
}
const ln = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Re(e, t, r, n, o) {
  if (l.isFunction(n))
    return n.call(this, t, r);
  if (o && (t = r), !!l.isString(t)) {
    if (l.isString(n))
      return t.indexOf(n) !== -1;
    if (l.isRegExp(n))
      return n.test(t);
  }
}
function cn(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, r, n) => r.toUpperCase() + n);
}
function dn(e, t) {
  const r = l.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((n) => {
    Object.defineProperty(e, n + r, {
      value: function(o, s, i) {
        return this[n].call(this, t, o, s, i);
      },
      configurable: !0
    });
  });
}
let L = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, r, n) {
    const o = this;
    function s(a, p, c) {
      const u = Y(p);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const b = l.findKey(o, u);
      (!b || o[b] === void 0 || c === !0 || c === void 0 && o[b] !== !1) && (o[b || p] = le(a));
    }
    const i = (a, p) => l.forEach(a, (c, u) => s(c, u, p));
    if (l.isPlainObject(t) || t instanceof this.constructor)
      i(t, r);
    else if (l.isString(t) && (t = t.trim()) && !ln(t))
      i(sn(t), r);
    else if (l.isObject(t) && l.isIterable(t)) {
      let a = {}, p, c;
      for (const u of t) {
        if (!l.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        a[c = u[0]] = (p = a[c]) ? l.isArray(p) ? [...p, u[1]] : [p, u[1]] : u[1];
      }
      i(a, r);
    } else
      t != null && s(r, t, n);
    return this;
  }
  get(t, r) {
    if (t = Y(t), t) {
      const n = l.findKey(this, t);
      if (n) {
        const o = this[n];
        if (!r)
          return o;
        if (r === !0)
          return an(o);
        if (l.isFunction(r))
          return r.call(this, o, n);
        if (l.isRegExp(r))
          return r.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, r) {
    if (t = Y(t), t) {
      const n = l.findKey(this, t);
      return !!(n && this[n] !== void 0 && (!r || Re(this, this[n], n, r)));
    }
    return !1;
  }
  delete(t, r) {
    const n = this;
    let o = !1;
    function s(i) {
      if (i = Y(i), i) {
        const a = l.findKey(n, i);
        a && (!r || Re(n, n[a], a, r)) && (delete n[a], o = !0);
      }
    }
    return l.isArray(t) ? t.forEach(s) : s(t), o;
  }
  clear(t) {
    const r = Object.keys(this);
    let n = r.length, o = !1;
    for (; n--; ) {
      const s = r[n];
      (!t || Re(this, this[s], s, t, !0)) && (delete this[s], o = !0);
    }
    return o;
  }
  normalize(t) {
    const r = this, n = {};
    return l.forEach(this, (o, s) => {
      const i = l.findKey(n, s);
      if (i) {
        r[i] = le(o), delete r[s];
        return;
      }
      const a = t ? cn(s) : String(s).trim();
      a !== s && delete r[s], r[a] = le(o), n[a] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const r = /* @__PURE__ */ Object.create(null);
    return l.forEach(this, (n, o) => {
      n != null && n !== !1 && (r[o] = t && l.isArray(n) ? n.join(", ") : n);
    }), r;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, r]) => t + ": " + r).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(t) {
    return t instanceof this ? t : new this(t);
  }
  static concat(t, ...r) {
    const n = new this(t);
    return r.forEach((o) => n.set(o)), n;
  }
  static accessor(t) {
    const n = (this[Je] = this[Je] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function s(i) {
      const a = Y(i);
      n[a] || (dn(o, i), n[a] = !0);
    }
    return l.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
L.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
l.reduceDescriptors(L.prototype, ({ value: e }, t) => {
  let r = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(n) {
      this[r] = n;
    }
  };
});
l.freezeMethods(L);
function we(e, t) {
  const r = this || te, n = t || r, o = L.from(n.headers);
  let s = n.data;
  return l.forEach(e, function(a) {
    s = a.call(r, s, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), s;
}
function gt(e) {
  return !!(e && e.__CANCEL__);
}
let re = class extends g {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(t, r, n) {
    super(t ?? "canceled", g.ERR_CANCELED, r, n), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function St(e, t, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? e(r) : t(
    new g(
      "Request failed with status code " + r.status,
      [g.ERR_BAD_REQUEST, g.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
      r.config,
      r.request,
      r
    )
  );
}
function un(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function fn(e, t) {
  e = e || 10;
  const r = new Array(e), n = new Array(e);
  let o = 0, s = 0, i;
  return t = t !== void 0 ? t : 1e3, function(p) {
    const c = Date.now(), u = n[s];
    i || (i = c), r[o] = p, n[o] = c;
    let b = s, E = 0;
    for (; b !== o; )
      E += r[b++], b = b % e;
    if (o = (o + 1) % e, o === s && (s = (s + 1) % e), c - i < t)
      return;
    const C = u && c - u;
    return C ? Math.round(E * 1e3 / C) : void 0;
  };
}
function pn(e, t) {
  let r = 0, n = 1e3 / t, o, s;
  const i = (c, u = Date.now()) => {
    r = u, o = null, s && (clearTimeout(s), s = null), e(...c);
  };
  return [(...c) => {
    const u = Date.now(), b = u - r;
    b >= n ? i(c, u) : (o = c, s || (s = setTimeout(() => {
      s = null, i(o);
    }, n - b)));
  }, () => o && i(o)];
}
const de = (e, t, r = 3) => {
  let n = 0;
  const o = fn(50, 250);
  return pn((s) => {
    const i = s.loaded, a = s.lengthComputable ? s.total : void 0, p = i - n, c = o(p), u = i <= a;
    n = i;
    const b = {
      loaded: i,
      total: a,
      progress: a ? i / a : void 0,
      bytes: p,
      rate: c || void 0,
      estimated: c && a && u ? (a - i) / c : void 0,
      event: s,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(b);
  }, r);
}, Ke = (e, t) => {
  const r = e != null;
  return [
    (n) => t[0]({
      lengthComputable: r,
      total: e,
      loaded: n
    }),
    t[1]
  ];
}, Xe = (e) => (...t) => l.asap(() => e(...t)), hn = x.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (r) => (r = new URL(r, x.origin), e.protocol === r.protocol && e.host === r.host && (t || e.port === r.port)))(
  new URL(x.origin),
  x.navigator && /(msie|trident)/i.test(x.navigator.userAgent)
) : () => !0, mn = x.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, r, n, o, s, i) {
      if (typeof document > "u") return;
      const a = [`${e}=${encodeURIComponent(t)}`];
      l.isNumber(r) && a.push(`expires=${new Date(r).toUTCString()}`), l.isString(n) && a.push(`path=${n}`), l.isString(o) && a.push(`domain=${o}`), s === !0 && a.push("secure"), l.isString(i) && a.push(`SameSite=${i}`), document.cookie = a.join("; ");
    },
    read(e) {
      if (typeof document > "u") return null;
      const t = document.cookie.match(new RegExp("(?:^|; )" + e + "=([^;]*)"));
      return t ? decodeURIComponent(t[1]) : null;
    },
    remove(e) {
      this.write(e, "", Date.now() - 864e5, "/");
    }
  }
) : (
  // Non-standard browser env (web workers, react-native) lack needed support.
  {
    write() {
    },
    read() {
      return null;
    },
    remove() {
    }
  }
);
function bn(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function yn(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Et(e, t, r) {
  let n = !bn(t);
  return e && (n || r == !1) ? yn(e, t) : t;
}
const Ge = (e) => e instanceof L ? { ...e } : e;
function V(e, t) {
  t = t || {};
  const r = {};
  function n(c, u, b, E) {
    return l.isPlainObject(c) && l.isPlainObject(u) ? l.merge.call({ caseless: E }, c, u) : l.isPlainObject(u) ? l.merge({}, u) : l.isArray(u) ? u.slice() : u;
  }
  function o(c, u, b, E) {
    if (l.isUndefined(u)) {
      if (!l.isUndefined(c))
        return n(void 0, c, b, E);
    } else return n(c, u, b, E);
  }
  function s(c, u) {
    if (!l.isUndefined(u))
      return n(void 0, u);
  }
  function i(c, u) {
    if (l.isUndefined(u)) {
      if (!l.isUndefined(c))
        return n(void 0, c);
    } else return n(void 0, u);
  }
  function a(c, u, b) {
    if (b in t)
      return n(c, u);
    if (b in e)
      return n(void 0, c);
  }
  const p = {
    url: s,
    method: s,
    data: s,
    baseURL: i,
    transformRequest: i,
    transformResponse: i,
    paramsSerializer: i,
    timeout: i,
    timeoutMessage: i,
    withCredentials: i,
    withXSRFToken: i,
    adapter: i,
    responseType: i,
    xsrfCookieName: i,
    xsrfHeaderName: i,
    onUploadProgress: i,
    onDownloadProgress: i,
    decompress: i,
    maxContentLength: i,
    maxBodyLength: i,
    beforeRedirect: i,
    transport: i,
    httpAgent: i,
    httpsAgent: i,
    cancelToken: i,
    socketPath: i,
    responseEncoding: i,
    validateStatus: a,
    headers: (c, u, b) => o(Ge(c), Ge(u), b, !0)
  };
  return l.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const b = l.hasOwnProp(p, u) ? p[u] : o, E = b(e[u], t[u], u);
    l.isUndefined(E) && b !== a || (r[u] = E);
  }), r;
}
const Rt = (e) => {
  const t = V({}, e);
  let { data: r, withXSRFToken: n, xsrfHeaderName: o, xsrfCookieName: s, headers: i, auth: a } = t;
  if (t.headers = i = L.from(i), t.url = bt(
    Et(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && i.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), l.isFormData(r)) {
    if (x.hasStandardBrowserEnv || x.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (l.isFunction(r.getHeaders)) {
      const p = r.getHeaders(), c = ["content-type", "content-length"];
      Object.entries(p).forEach(([u, b]) => {
        c.includes(u.toLowerCase()) && i.set(u, b);
      });
    }
  }
  if (x.hasStandardBrowserEnv && (n && l.isFunction(n) && (n = n(t)), n || n !== !1 && hn(t.url))) {
    const p = o && s && mn.read(s);
    p && i.set(o, p);
  }
  return t;
}, gn = typeof XMLHttpRequest < "u", Sn = gn && function(e) {
  return new Promise(function(r, n) {
    const o = Rt(e);
    let s = o.data;
    const i = L.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: p, onDownloadProgress: c } = o, u, b, E, C, f;
    function m() {
      C && C(), f && f(), o.cancelToken && o.cancelToken.unsubscribe(u), o.signal && o.signal.removeEventListener("abort", u);
    }
    let h = new XMLHttpRequest();
    h.open(o.method.toUpperCase(), o.url, !0), h.timeout = o.timeout;
    function T() {
      if (!h)
        return;
      const O = L.from(
        "getAllResponseHeaders" in h && h.getAllResponseHeaders()
      ), F = {
        data: !a || a === "text" || a === "json" ? h.responseText : h.response,
        status: h.status,
        statusText: h.statusText,
        headers: O,
        config: e,
        request: h
      };
      St(
        function(k) {
          r(k), m();
        },
        function(k) {
          n(k), m();
        },
        F
      ), h = null;
    }
    "onloadend" in h ? h.onloadend = T : h.onreadystatechange = function() {
      !h || h.readyState !== 4 || h.status === 0 && !(h.responseURL && h.responseURL.indexOf("file:") === 0) || setTimeout(T);
    }, h.onabort = function() {
      h && (n(new g("Request aborted", g.ECONNABORTED, e, h)), h = null);
    }, h.onerror = function(D) {
      const F = D && D.message ? D.message : "Network Error", q = new g(F, g.ERR_NETWORK, e, h);
      q.event = D || null, n(q), h = null;
    }, h.ontimeout = function() {
      let D = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const F = o.transitional || Le;
      o.timeoutErrorMessage && (D = o.timeoutErrorMessage), n(
        new g(
          D,
          F.clarifyTimeoutError ? g.ETIMEDOUT : g.ECONNABORTED,
          e,
          h
        )
      ), h = null;
    }, s === void 0 && i.setContentType(null), "setRequestHeader" in h && l.forEach(i.toJSON(), function(D, F) {
      h.setRequestHeader(F, D);
    }), l.isUndefined(o.withCredentials) || (h.withCredentials = !!o.withCredentials), a && a !== "json" && (h.responseType = o.responseType), c && ([E, f] = de(c, !0), h.addEventListener("progress", E)), p && h.upload && ([b, C] = de(p), h.upload.addEventListener("progress", b), h.upload.addEventListener("loadend", C)), (o.cancelToken || o.signal) && (u = (O) => {
      h && (n(!O || O.type ? new re(null, e, h) : O), h.abort(), h = null);
    }, o.cancelToken && o.cancelToken.subscribe(u), o.signal && (o.signal.aborted ? u() : o.signal.addEventListener("abort", u)));
    const N = un(o.url);
    if (N && x.protocols.indexOf(N) === -1) {
      n(
        new g(
          "Unsupported protocol " + N + ":",
          g.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    h.send(s || null);
  });
}, En = (e, t) => {
  const { length: r } = e = e ? e.filter(Boolean) : [];
  if (t || r) {
    let n = new AbortController(), o;
    const s = function(c) {
      if (!o) {
        o = !0, a();
        const u = c instanceof Error ? c : this.reason;
        n.abort(
          u instanceof g ? u : new re(u instanceof Error ? u.message : u)
        );
      }
    };
    let i = t && setTimeout(() => {
      i = null, s(new g(`timeout of ${t}ms exceeded`, g.ETIMEDOUT));
    }, t);
    const a = () => {
      e && (i && clearTimeout(i), i = null, e.forEach((c) => {
        c.unsubscribe ? c.unsubscribe(s) : c.removeEventListener("abort", s);
      }), e = null);
    };
    e.forEach((c) => c.addEventListener("abort", s));
    const { signal: p } = n;
    return p.unsubscribe = () => l.asap(a), p;
  }
}, Rn = function* (e, t) {
  let r = e.byteLength;
  if (r < t) {
    yield e;
    return;
  }
  let n = 0, o;
  for (; n < r; )
    o = n + t, yield e.slice(n, o), n = o;
}, wn = async function* (e, t) {
  for await (const r of Tn(e))
    yield* Rn(r, t);
}, Tn = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: r, value: n } = await t.read();
      if (r)
        break;
      yield n;
    }
  } finally {
    await t.cancel();
  }
}, Ye = (e, t, r, n) => {
  const o = wn(e, t);
  let s = 0, i, a = (p) => {
    i || (i = !0, n && n(p));
  };
  return new ReadableStream(
    {
      async pull(p) {
        try {
          const { done: c, value: u } = await o.next();
          if (c) {
            a(), p.close();
            return;
          }
          let b = u.byteLength;
          if (r) {
            let E = s += b;
            r(E);
          }
          p.enqueue(new Uint8Array(u));
        } catch (c) {
          throw a(c), c;
        }
      },
      cancel(p) {
        return a(p), o.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, Qe = 64 * 1024, { isFunction: ie } = l, An = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(l.global), { ReadableStream: Ze, TextEncoder: et } = l.global, tt = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Cn = (e) => {
  e = l.merge.call(
    {
      skipUndefined: !0
    },
    An,
    e
  );
  const { fetch: t, Request: r, Response: n } = e, o = t ? ie(t) : typeof fetch == "function", s = ie(r), i = ie(n);
  if (!o)
    return !1;
  const a = o && ie(Ze), p = o && (typeof et == "function" ? /* @__PURE__ */ ((f) => (m) => f.encode(m))(new et()) : async (f) => new Uint8Array(await new r(f).arrayBuffer())), c = s && a && tt(() => {
    let f = !1;
    const m = new r(x.origin, {
      body: new Ze(),
      method: "POST",
      get duplex() {
        return f = !0, "half";
      }
    }).headers.has("Content-Type");
    return f && !m;
  }), u = i && a && tt(() => l.isReadableStream(new n("").body)), b = {
    stream: u && ((f) => f.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((f) => {
    !b[f] && (b[f] = (m, h) => {
      let T = m && m[f];
      if (T)
        return T.call(m);
      throw new g(
        `Response type '${f}' is not supported`,
        g.ERR_NOT_SUPPORT,
        h
      );
    });
  });
  const E = async (f) => {
    if (f == null)
      return 0;
    if (l.isBlob(f))
      return f.size;
    if (l.isSpecCompliantForm(f))
      return (await new r(x.origin, {
        method: "POST",
        body: f
      }).arrayBuffer()).byteLength;
    if (l.isArrayBufferView(f) || l.isArrayBuffer(f))
      return f.byteLength;
    if (l.isURLSearchParams(f) && (f = f + ""), l.isString(f))
      return (await p(f)).byteLength;
  }, C = async (f, m) => {
    const h = l.toFiniteNumber(f.getContentLength());
    return h ?? E(m);
  };
  return async (f) => {
    let {
      url: m,
      method: h,
      data: T,
      signal: N,
      cancelToken: O,
      timeout: D,
      onDownloadProgress: F,
      onUploadProgress: q,
      responseType: k,
      headers: ye,
      withCredentials: ne = "same-origin",
      fetchOptions: Be
    } = Rt(f), Ie = t || fetch;
    k = k ? (k + "").toLowerCase() : "text";
    let oe = En(
      [N, O && O.toAbortSignal()],
      D
    ), G = null;
    const M = oe && oe.unsubscribe && (() => {
      oe.unsubscribe();
    });
    let Fe;
    try {
      if (q && c && h !== "get" && h !== "head" && (Fe = await C(ye, T)) !== 0) {
        let z = new r(m, {
          method: "POST",
          body: T,
          duplex: "half"
        }), J;
        if (l.isFormData(T) && (J = z.headers.get("content-type")) && ye.setContentType(J), z.body) {
          const [ge, se] = Ke(
            Fe,
            de(Xe(q))
          );
          T = Ye(z.body, Qe, ge, se);
        }
      }
      l.isString(ne) || (ne = ne ? "include" : "omit");
      const P = s && "credentials" in r.prototype, Ue = {
        ...Be,
        signal: oe,
        method: h.toUpperCase(),
        headers: ye.normalize().toJSON(),
        body: T,
        duplex: "half",
        credentials: P ? ne : void 0
      };
      G = s && new r(m, Ue);
      let j = await (s ? Ie(G, Be) : Ie(m, Ue));
      const je = u && (k === "stream" || k === "response");
      if (u && (F || je && M)) {
        const z = {};
        ["status", "statusText", "headers"].forEach((ze) => {
          z[ze] = j[ze];
        });
        const J = l.toFiniteNumber(j.headers.get("content-length")), [ge, se] = F && Ke(
          J,
          de(Xe(F), !0)
        ) || [];
        j = new n(
          Ye(j.body, Qe, ge, () => {
            se && se(), M && M();
          }),
          z
        );
      }
      k = k || "text";
      let Dt = await b[l.findKey(b, k) || "text"](
        j,
        f
      );
      return !je && M && M(), await new Promise((z, J) => {
        St(z, J, {
          data: Dt,
          headers: L.from(j.headers),
          status: j.status,
          statusText: j.statusText,
          config: f,
          request: G
        });
      });
    } catch (P) {
      throw M && M(), P && P.name === "TypeError" && /Load failed|fetch/i.test(P.message) ? Object.assign(
        new g(
          "Network Error",
          g.ERR_NETWORK,
          f,
          G,
          P && P.response
        ),
        {
          cause: P.cause || P
        }
      ) : g.from(P, P && P.code, f, G, P && P.response);
    }
  };
}, On = /* @__PURE__ */ new Map(), wt = (e) => {
  let t = e && e.env || {};
  const { fetch: r, Request: n, Response: o } = t, s = [n, o, r];
  let i = s.length, a = i, p, c, u = On;
  for (; a--; )
    p = s[a], c = u.get(p), c === void 0 && u.set(p, c = a ? /* @__PURE__ */ new Map() : Cn(t)), u = c;
  return c;
};
wt();
const Ne = {
  http: qr,
  xhr: Sn,
  fetch: {
    get: wt
  }
};
l.forEach(Ne, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const rt = (e) => `- ${e}`, xn = (e) => l.isFunction(e) || e === null || e === !1;
function Dn(e, t) {
  e = l.isArray(e) ? e : [e];
  const { length: r } = e;
  let n, o;
  const s = {};
  for (let i = 0; i < r; i++) {
    n = e[i];
    let a;
    if (o = n, !xn(n) && (o = Ne[(a = String(n)).toLowerCase()], o === void 0))
      throw new g(`Unknown adapter '${a}'`);
    if (o && (l.isFunction(o) || (o = o.get(t))))
      break;
    s[a || "#" + i] = o;
  }
  if (!o) {
    const i = Object.entries(s).map(
      ([p, c]) => `adapter ${p} ` + (c === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = r ? i.length > 1 ? `since :
` + i.map(rt).join(`
`) : " " + rt(i[0]) : "as no adapter specified";
    throw new g(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return o;
}
const Tt = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Dn,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Ne
};
function Te(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new re(null, e);
}
function nt(e) {
  return Te(e), e.headers = L.from(e.headers), e.data = we.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Tt.getAdapter(e.adapter || te.adapter, e)(e).then(
    function(n) {
      return Te(e), n.data = we.call(e, e.transformResponse, n), n.headers = L.from(n.headers), n;
    },
    function(n) {
      return gt(n) || (Te(e), n && n.response && (n.response.data = we.call(
        e,
        e.transformResponse,
        n.response
      ), n.response.headers = L.from(n.response.headers))), Promise.reject(n);
    }
  );
}
const At = "1.13.6", be = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  be[e] = function(n) {
    return typeof n === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const ot = {};
be.transitional = function(t, r, n) {
  function o(s, i) {
    return "[Axios v" + At + "] Transitional option '" + s + "'" + i + (n ? ". " + n : "");
  }
  return (s, i, a) => {
    if (t === !1)
      throw new g(
        o(i, " has been removed" + (r ? " in " + r : "")),
        g.ERR_DEPRECATED
      );
    return r && !ot[i] && (ot[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), t ? t(s, i, a) : !0;
  };
};
be.spelling = function(t) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${t}`), !0);
};
function Pn(e, t, r) {
  if (typeof e != "object")
    throw new g("options must be an object", g.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(e);
  let o = n.length;
  for (; o-- > 0; ) {
    const s = n[o], i = t[s];
    if (i) {
      const a = e[s], p = a === void 0 || i(a, s, e);
      if (p !== !0)
        throw new g(
          "option " + s + " must be " + p,
          g.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (r !== !0)
      throw new g("Unknown option " + s, g.ERR_BAD_OPTION);
  }
}
const ce = {
  assertOptions: Pn,
  validators: be
}, B = ce.validators;
let $ = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Ve(),
      response: new Ve()
    };
  }
  /**
   * Dispatch a request
   *
   * @param {String|Object} configOrUrl The config specific for this request (merged with this.defaults)
   * @param {?Object} config
   *
   * @returns {Promise} The Promise to be fulfilled
   */
  async request(t, r) {
    try {
      return await this._request(t, r);
    } catch (n) {
      if (n instanceof Error) {
        let o = {};
        Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error();
        const s = o.stack ? o.stack.replace(/^.+\n/, "") : "";
        try {
          n.stack ? s && !String(n.stack).endsWith(s.replace(/^.+\n.+\n/, "")) && (n.stack += `
` + s) : n.stack = s;
        } catch {
        }
      }
      throw n;
    }
  }
  _request(t, r) {
    typeof t == "string" ? (r = r || {}, r.url = t) : r = t || {}, r = V(this.defaults, r);
    const { transitional: n, paramsSerializer: o, headers: s } = r;
    n !== void 0 && ce.assertOptions(
      n,
      {
        silentJSONParsing: B.transitional(B.boolean),
        forcedJSONParsing: B.transitional(B.boolean),
        clarifyTimeoutError: B.transitional(B.boolean),
        legacyInterceptorReqResOrdering: B.transitional(B.boolean)
      },
      !1
    ), o != null && (l.isFunction(o) ? r.paramsSerializer = {
      serialize: o
    } : ce.assertOptions(
      o,
      {
        encode: B.function,
        serialize: B.function
      },
      !0
    )), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), ce.assertOptions(
      r,
      {
        baseUrl: B.spelling("baseURL"),
        withXsrfToken: B.spelling("withXSRFToken")
      },
      !0
    ), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let i = s && l.merge(s.common, s[r.method]);
    s && l.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (f) => {
      delete s[f];
    }), r.headers = L.concat(i, s);
    const a = [];
    let p = !0;
    this.interceptors.request.forEach(function(m) {
      if (typeof m.runWhen == "function" && m.runWhen(r) === !1)
        return;
      p = p && m.synchronous;
      const h = r.transitional || Le;
      h && h.legacyInterceptorReqResOrdering ? a.unshift(m.fulfilled, m.rejected) : a.push(m.fulfilled, m.rejected);
    });
    const c = [];
    this.interceptors.response.forEach(function(m) {
      c.push(m.fulfilled, m.rejected);
    });
    let u, b = 0, E;
    if (!p) {
      const f = [nt.bind(this), void 0];
      for (f.unshift(...a), f.push(...c), E = f.length, u = Promise.resolve(r); b < E; )
        u = u.then(f[b++], f[b++]);
      return u;
    }
    E = a.length;
    let C = r;
    for (; b < E; ) {
      const f = a[b++], m = a[b++];
      try {
        C = f(C);
      } catch (h) {
        m.call(this, h);
        break;
      }
    }
    try {
      u = nt.call(this, C);
    } catch (f) {
      return Promise.reject(f);
    }
    for (b = 0, E = c.length; b < E; )
      u = u.then(c[b++], c[b++]);
    return u;
  }
  getUri(t) {
    t = V(this.defaults, t);
    const r = Et(t.baseURL, t.url, t.allowAbsoluteUrls);
    return bt(r, t.params, t.paramsSerializer);
  }
};
l.forEach(["delete", "get", "head", "options"], function(t) {
  $.prototype[t] = function(r, n) {
    return this.request(
      V(n || {}, {
        method: t,
        url: r,
        data: (n || {}).data
      })
    );
  };
});
l.forEach(["post", "put", "patch"], function(t) {
  function r(n) {
    return function(s, i, a) {
      return this.request(
        V(a || {}, {
          method: t,
          headers: n ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: s,
          data: i
        })
      );
    };
  }
  $.prototype[t] = r(), $.prototype[t + "Form"] = r(!0);
});
let _n = class Ct {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let r;
    this.promise = new Promise(function(s) {
      r = s;
    });
    const n = this;
    this.promise.then((o) => {
      if (!n._listeners) return;
      let s = n._listeners.length;
      for (; s-- > 0; )
        n._listeners[s](o);
      n._listeners = null;
    }), this.promise.then = (o) => {
      let s;
      const i = new Promise((a) => {
        n.subscribe(a), s = a;
      }).then(o);
      return i.cancel = function() {
        n.unsubscribe(s);
      }, i;
    }, t(function(s, i, a) {
      n.reason || (n.reason = new re(s, i, a), r(n.reason));
    });
  }
  /**
   * Throws a `CanceledError` if cancellation has been requested.
   */
  throwIfRequested() {
    if (this.reason)
      throw this.reason;
  }
  /**
   * Subscribe to the cancel signal
   */
  subscribe(t) {
    if (this.reason) {
      t(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(t) : this._listeners = [t];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(t) {
    if (!this._listeners)
      return;
    const r = this._listeners.indexOf(t);
    r !== -1 && this._listeners.splice(r, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), r = (n) => {
      t.abort(n);
    };
    return this.subscribe(r), t.signal.unsubscribe = () => this.unsubscribe(r), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new Ct(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Ln(e) {
  return function(r) {
    return e.apply(null, r);
  };
}
function vn(e) {
  return l.isObject(e) && e.isAxiosError === !0;
}
const De = {
  Continue: 100,
  SwitchingProtocols: 101,
  Processing: 102,
  EarlyHints: 103,
  Ok: 200,
  Created: 201,
  Accepted: 202,
  NonAuthoritativeInformation: 203,
  NoContent: 204,
  ResetContent: 205,
  PartialContent: 206,
  MultiStatus: 207,
  AlreadyReported: 208,
  ImUsed: 226,
  MultipleChoices: 300,
  MovedPermanently: 301,
  Found: 302,
  SeeOther: 303,
  NotModified: 304,
  UseProxy: 305,
  Unused: 306,
  TemporaryRedirect: 307,
  PermanentRedirect: 308,
  BadRequest: 400,
  Unauthorized: 401,
  PaymentRequired: 402,
  Forbidden: 403,
  NotFound: 404,
  MethodNotAllowed: 405,
  NotAcceptable: 406,
  ProxyAuthenticationRequired: 407,
  RequestTimeout: 408,
  Conflict: 409,
  Gone: 410,
  LengthRequired: 411,
  PreconditionFailed: 412,
  PayloadTooLarge: 413,
  UriTooLong: 414,
  UnsupportedMediaType: 415,
  RangeNotSatisfiable: 416,
  ExpectationFailed: 417,
  ImATeapot: 418,
  MisdirectedRequest: 421,
  UnprocessableEntity: 422,
  Locked: 423,
  FailedDependency: 424,
  TooEarly: 425,
  UpgradeRequired: 426,
  PreconditionRequired: 428,
  TooManyRequests: 429,
  RequestHeaderFieldsTooLarge: 431,
  UnavailableForLegalReasons: 451,
  InternalServerError: 500,
  NotImplemented: 501,
  BadGateway: 502,
  ServiceUnavailable: 503,
  GatewayTimeout: 504,
  HttpVersionNotSupported: 505,
  VariantAlsoNegotiates: 506,
  InsufficientStorage: 507,
  LoopDetected: 508,
  NotExtended: 510,
  NetworkAuthenticationRequired: 511,
  WebServerIsDown: 521,
  ConnectionTimedOut: 522,
  OriginIsUnreachable: 523,
  TimeoutOccurred: 524,
  SslHandshakeFailed: 525,
  InvalidSslCertificate: 526
};
Object.entries(De).forEach(([e, t]) => {
  De[t] = e;
});
function Ot(e) {
  const t = new $(e), r = st($.prototype.request, t);
  return l.extend(r, $.prototype, t, { allOwnKeys: !0 }), l.extend(r, t, null, { allOwnKeys: !0 }), r.create = function(o) {
    return Ot(V(e, o));
  }, r;
}
const A = Ot(te);
A.Axios = $;
A.CanceledError = re;
A.CancelToken = _n;
A.isCancel = gt;
A.VERSION = At;
A.toFormData = me;
A.AxiosError = g;
A.Cancel = A.CanceledError;
A.all = function(t) {
  return Promise.all(t);
};
A.spread = Ln;
A.isAxiosError = vn;
A.mergeConfig = V;
A.AxiosHeaders = L;
A.formToJSON = (e) => yt(l.isHTMLForm(e) ? new FormData(e) : e);
A.getAdapter = Tt.getAdapter;
A.HttpStatusCode = De;
A.default = A;
const {
  Axios: Zn,
  AxiosError: eo,
  CanceledError: to,
  isCancel: ro,
  CancelToken: no,
  VERSION: oo,
  all: so,
  Cancel: io,
  isAxiosError: ao,
  spread: lo,
  toFormData: co,
  AxiosHeaders: uo,
  HttpStatusCode: fo,
  formToJSON: po,
  getAdapter: ho,
  mergeConfig: mo
} = A, v = A.create({
  baseURL: "http://localhost:8080/api/v1",
  timeout: 3e4,
  headers: { "Content-Type": "application/json" }
});
v.interceptors.request.use((e) => {
  var t;
  try {
    const r = JSON.parse(localStorage.getItem("bpm-auth-storage") || "{}"), n = (t = r == null ? void 0 : r.state) == null ? void 0 : t.accessToken;
    n && (e.headers.Authorization = `Bearer ${n}`);
  } catch {
  }
  return e;
});
const Nn = {
  // Classes
  listClasses: (e) => v.get("/classes", { params: e }),
  getClass: (e) => v.get(`/classes/${e}`),
  createClass: (e) => v.post("/classes", e),
  getClassSchema: (e) => v.get(`/classes/${e}/schema`),
  // Data Transforms
  listTransforms: (e) => v.get("/data/transforms", { params: e }),
  getTransform: (e) => v.get(`/data/transforms/${e}`),
  saveTransform: (e) => v.post("/data/transforms", e),
  // Data Pages
  listDataPages: (e) => v.get("/data/pages", { params: e }),
  getDataPage: (e) => v.get(`/data/pages/${e}`),
  saveDataPage: (e) => v.post("/data/pages", e),
  loadDataPage: (e, t) => v.post(`/data/pages/${e}/load`, t),
  // Properties (for auto-complete)
  listProperties: (e) => v.get(`/classes/${e}/properties`)
}, R = {
  page: { display: "flex", height: "100vh", background: "#0f172a" },
  left: {
    width: "300px",
    minWidth: "240px",
    borderRight: "1px solid #334155",
    background: "#1e293b",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0
  },
  leftHeader: { padding: "1rem", borderBottom: "1px solid #334155" },
  leftTitle: { color: "#f1f5f9", fontWeight: 700, fontSize: "0.95rem", margin: "0 0 0.5rem" },
  search: {
    width: "100%",
    padding: "0.4rem 0.6rem",
    background: "#0f172a",
    border: "1px solid #334155",
    borderRadius: "0.4rem",
    color: "#f1f5f9",
    fontSize: "0.85rem",
    boxSizing: "border-box"
  },
  treeWrap: { flex: 1, overflowY: "auto", padding: "0.5rem 0" },
  right: { flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" },
  rightHeader: { padding: "1rem 1.5rem", borderBottom: "1px solid #334155" },
  rightTitle: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.25rem", margin: 0 },
  rightSub: { color: "#64748b", fontSize: "0.8rem", marginTop: "0.25rem" },
  tabs: { display: "flex", gap: 0, borderBottom: "1px solid #334155", background: "#1e293b" },
  tab: {
    padding: "0.6rem 1.25rem",
    color: "#64748b",
    fontSize: "0.85rem",
    fontWeight: 600,
    cursor: "pointer",
    border: "none",
    background: "none",
    borderBottom: "2px solid transparent"
  },
  tabActive: { color: "#6366f1", borderBottomColor: "#6366f1" },
  content: { flex: 1, overflowY: "auto", padding: "1.25rem 1.5rem" },
  table: { width: "100%", borderCollapse: "collapse" },
  th: { textAlign: "left", padding: "0.6rem 0.75rem", color: "#64748b", fontSize: "0.8rem", fontWeight: 600, borderBottom: "1px solid #334155" },
  td: { padding: "0.6rem 0.75rem", color: "#f1f5f9", borderBottom: "1px solid #1e293b", fontSize: "0.85rem" },
  badge: { padding: "0.15rem 0.5rem", borderRadius: "9999px", fontSize: "0.7rem", fontWeight: 700, background: "#6366f120", color: "#6366f1" },
  muted: { color: "#64748b", fontSize: "0.85rem" },
  err: { color: "#f87171", fontSize: "0.85rem" },
  empty: { color: "#64748b", textAlign: "center", padding: "2rem", fontSize: "0.9rem" }
}, kn = [
  { name: "@baseclass", parent: null, type: "ABSTRACT", description: "Root of all classes" },
  { name: "Data-", parent: "@baseclass", type: "DATA", description: "Base data class" },
  { name: "Data-Admin-Operator-ID", parent: "Data-", type: "DATA", description: "Operator identity" },
  { name: "Data-Portal", parent: "Data-", type: "DATA", description: "Portal configuration" },
  { name: "Work-", parent: "@baseclass", type: "ABSTRACT", description: "Base work class" },
  { name: "FeCredit-", parent: "Work-", type: "ABSTRACT", description: "FeCredit namespace" },
  { name: "FeCredit-LoanApp-", parent: "FeCredit-", type: "ABSTRACT", description: "Loan application" },
  { name: "FeCredit-LoanApp-Work", parent: "FeCredit-LoanApp-", type: "CASE", description: "Loan case type" },
  { name: "FeCredit-LoanApp-Work-PersonalLoan", parent: "FeCredit-LoanApp-Work", type: "CASE", description: "Personal loan case" },
  { name: "Embed-", parent: "@baseclass", type: "EMBED", description: "Embedded pages" },
  { name: "Embed-Address", parent: "Embed-", type: "EMBED", description: "Address embed" },
  { name: "Code-", parent: "@baseclass", type: "CODE", description: "Code/utility classes" },
  { name: "Code-Pega-List", parent: "Code-", type: "CODE", description: "List utility" }
], Bn = {
  "@baseclass": [
    { name: "pxObjClass", type: "TEXT", mode: "System", required: !1 },
    { name: "pxCreateDateTime", type: "DATETIME", mode: "System", required: !1 }
  ],
  "FeCredit-LoanApp-Work-PersonalLoan": [
    { name: "LoanAmount", type: "DECIMAL", mode: "Local", required: !0 },
    { name: "LoanTerm", type: "INTEGER", mode: "Local", required: !0 },
    { name: "InterestRate", type: "DECIMAL", mode: "Local", required: !1 },
    { name: "CustomerName", type: "TEXT", mode: "Local", required: !0 },
    { name: "Status", type: "TEXT", mode: "Inherited", required: !1 }
  ]
}, In = {
  "FeCredit-LoanApp-Work-PersonalLoan": [
    { name: "pyDefault", ruleType: "Data Transform", status: "AVAILABLE" },
    { name: "Eligibility", ruleType: "When Rule", status: "AVAILABLE" },
    { name: "LoanDecision", ruleType: "Decision Table", status: "CHECKED_IN" }
  ]
}, ke = {
  ABSTRACT: "📁",
  CONCRETE: "📄",
  DATA: "💾",
  CASE: "💼",
  EMBED: "📎",
  CODE: "⚙️"
};
function Fn(e) {
  const t = {};
  e.forEach((n) => {
    t[n.name] = { ...n, children: [] };
  });
  const r = [];
  return e.forEach((n) => {
    n.parent && t[n.parent] ? t[n.parent].children.push(t[n.name]) : (n.parent, r.push(t[n.name]));
  }), r;
}
function Un(e, t) {
  const r = [e];
  let n = e;
  const o = /* @__PURE__ */ new Set();
  for (; n && !o.has(n); ) {
    o.add(n);
    const s = t[n];
    if (s != null && s.parent)
      r.push(s.parent), n = s.parent;
    else if (n !== "@baseclass") {
      const i = n.lastIndexOf("-");
      if (i > 0) {
        const a = n.substring(0, i + 1);
        if (t[a]) {
          r.push(a), n = a;
          continue;
        }
      }
      n !== "@baseclass" && r.push("@baseclass");
      break;
    } else
      break;
  }
  return r;
}
function xt({ node: e, depth: t, selected: r, onSelect: n, search: o }) {
  const [s, i] = I(t < 2), a = e.children && e.children.length > 0, p = !o || e.name.toLowerCase().includes(o.toLowerCase()), c = a && e.children.some(
    (E) => E.name.toLowerCase().includes((o || "").toLowerCase())
  );
  if (o && !p && !c) return null;
  const u = r === e.name, b = ke[e.type] || "📄";
  return /* @__PURE__ */ y(Pt, { children: [
    /* @__PURE__ */ y(
      "div",
      {
        role: "treeitem",
        "aria-selected": u,
        "aria-expanded": a ? s : void 0,
        tabIndex: 0,
        onClick: () => n(e.name),
        onKeyDown: (E) => E.key === "Enter" && n(e.name),
        style: {
          display: "flex",
          alignItems: "center",
          gap: "0.3rem",
          padding: "0.3rem 0.5rem",
          paddingLeft: `${t * 16 + 8}px`,
          cursor: "pointer",
          fontSize: "0.82rem",
          color: u ? "#f1f5f9" : "#94a3b8",
          background: u ? "#334155" : "transparent",
          borderLeft: u ? "2px solid #6366f1" : "2px solid transparent"
        },
        children: [
          a ? /* @__PURE__ */ d(
            "span",
            {
              onClick: (E) => {
                E.stopPropagation(), i(!s);
              },
              style: { cursor: "pointer", fontSize: "0.7rem", width: "14px", textAlign: "center", flexShrink: 0 },
              children: s ? "▼" : "▶"
            }
          ) : /* @__PURE__ */ d("span", { style: { width: "14px", flexShrink: 0 } }),
          /* @__PURE__ */ d("span", { children: b }),
          /* @__PURE__ */ d("span", { style: { overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: e.name })
        ]
      }
    ),
    s && a && e.children.map((E) => /* @__PURE__ */ d(
      xt,
      {
        node: E,
        depth: t + 1,
        selected: r,
        onSelect: n,
        search: o
      },
      E.name
    ))
  ] });
}
function jn({ className: e }) {
  const t = Bn[e] || [];
  return t.length === 0 ? /* @__PURE__ */ d("div", { style: R.empty, children: "No properties defined for this class." }) : /* @__PURE__ */ y("table", { style: R.table, children: [
    /* @__PURE__ */ d("thead", { children: /* @__PURE__ */ y("tr", { children: [
      /* @__PURE__ */ d("th", { style: R.th, children: "Name" }),
      /* @__PURE__ */ d("th", { style: R.th, children: "Type" }),
      /* @__PURE__ */ d("th", { style: R.th, children: "Mode" }),
      /* @__PURE__ */ d("th", { style: R.th, children: "Required" })
    ] }) }),
    /* @__PURE__ */ d("tbody", { children: t.map((r) => /* @__PURE__ */ y("tr", { children: [
      /* @__PURE__ */ d("td", { style: { ...R.td, color: "#a5f3fc", fontWeight: 600 }, children: r.name }),
      /* @__PURE__ */ d("td", { style: R.td, children: /* @__PURE__ */ d("span", { style: R.badge, children: r.type }) }),
      /* @__PURE__ */ d("td", { style: { ...R.td, color: "#64748b" }, children: r.mode }),
      /* @__PURE__ */ d("td", { style: R.td, children: r.required ? "✓" : "—" })
    ] }, r.name)) })
  ] });
}
function zn({ className: e }) {
  const t = In[e] || [];
  return t.length === 0 ? /* @__PURE__ */ d("div", { style: R.empty, children: "No rules defined for this class." }) : /* @__PURE__ */ y("table", { style: R.table, children: [
    /* @__PURE__ */ d("thead", { children: /* @__PURE__ */ y("tr", { children: [
      /* @__PURE__ */ d("th", { style: R.th, children: "Rule Name" }),
      /* @__PURE__ */ d("th", { style: R.th, children: "Type" }),
      /* @__PURE__ */ d("th", { style: R.th, children: "Status" })
    ] }) }),
    /* @__PURE__ */ d("tbody", { children: t.map((r) => /* @__PURE__ */ y("tr", { children: [
      /* @__PURE__ */ d("td", { style: { ...R.td, color: "#a5f3fc", fontWeight: 600 }, children: r.name }),
      /* @__PURE__ */ d("td", { style: R.td, children: /* @__PURE__ */ d("span", { style: R.badge, children: r.ruleType }) }),
      /* @__PURE__ */ d("td", { style: { ...R.td, color: r.status === "AVAILABLE" ? "#4ade80" : "#fbbf24" }, children: r.status })
    ] }, r.name)) })
  ] });
}
function Hn({ className: e, classMap: t }) {
  const r = Ae(() => Un(e, t), [e, t]);
  return /* @__PURE__ */ y("div", { children: [
    /* @__PURE__ */ y("div", { style: { color: "#94a3b8", fontSize: "0.8rem", marginBottom: "1rem" }, children: [
      "Inheritance chain from ",
      e,
      " to @baseclass:"
    ] }),
    /* @__PURE__ */ d("div", { style: { display: "flex", flexDirection: "column", gap: "0.5rem" }, children: r.map((n, o) => {
      var s;
      return /* @__PURE__ */ y("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
        o > 0 && /* @__PURE__ */ d("span", { style: { color: "#64748b", marginLeft: "0.5rem" }, children: "↑" }),
        /* @__PURE__ */ y("div", { style: {
          padding: "0.5rem 1rem",
          background: o === 0 ? "#6366f120" : "#1e293b",
          border: `1px solid ${o === 0 ? "#6366f1" : "#334155"}`,
          borderRadius: "0.5rem",
          color: o === 0 ? "#6366f1" : "#f1f5f9",
          fontWeight: o === 0 ? 700 : 400,
          fontSize: "0.85rem"
        }, children: [
          ke[(s = t[n]) == null ? void 0 : s.type] || "📄",
          " ",
          n
        ] })
      ] }, n);
    }) })
  ] });
}
const qn = ["Properties", "Rules", "Inheritance"];
function Mn() {
  const [e, t] = I(kn), [r, n] = I(!1), [o, s] = I(null), [i, a] = I(""), [p, c] = I("@baseclass"), [u, b] = I("Properties");
  vt(() => {
    n(!0), Nn.listClasses().then((m) => {
      var T;
      const h = ((T = m.data) == null ? void 0 : T.content) || m.data || [];
      h.length > 0 && t(h);
    }).catch(() => {
    }).finally(() => n(!1));
  }, []);
  const E = Ae(() => Fn(e), [e]), C = Ae(() => {
    const m = {};
    return e.forEach((h) => {
      m[h.name] = h;
    }), m;
  }, [e]), f = C[p];
  return /* @__PURE__ */ y("div", { style: R.page, children: [
    /* @__PURE__ */ y("div", { style: R.left, children: [
      /* @__PURE__ */ y("div", { style: R.leftHeader, children: [
        /* @__PURE__ */ d("div", { style: R.leftTitle, children: "🗄️ Class Hierarchy" }),
        /* @__PURE__ */ d(
          "input",
          {
            style: R.search,
            placeholder: "Search classes...",
            value: i,
            onChange: (m) => a(m.target.value),
            "aria-label": "Search classes"
          }
        )
      ] }),
      /* @__PURE__ */ y("div", { style: R.treeWrap, role: "tree", "aria-label": "Class hierarchy", children: [
        r && /* @__PURE__ */ d("div", { style: { ...R.muted, padding: "1rem" }, children: "Loading..." }),
        o && /* @__PURE__ */ d("div", { style: { ...R.err, padding: "1rem" }, children: o }),
        E.map((m) => /* @__PURE__ */ d(
          xt,
          {
            node: m,
            depth: 0,
            selected: p,
            onSelect: c,
            search: i
          },
          m.name
        ))
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: R.right, children: [
      /* @__PURE__ */ y("div", { style: R.rightHeader, children: [
        /* @__PURE__ */ y("h2", { style: R.rightTitle, children: [
          ke[f == null ? void 0 : f.type] || "📄",
          " ",
          p
        ] }),
        /* @__PURE__ */ y("div", { style: R.rightSub, children: [
          (f == null ? void 0 : f.type) || "CLASS",
          " · ",
          (f == null ? void 0 : f.description) || "No description"
        ] })
      ] }),
      /* @__PURE__ */ d("div", { style: R.tabs, role: "tablist", children: qn.map((m) => /* @__PURE__ */ d(
        "button",
        {
          role: "tab",
          "aria-selected": u === m,
          style: { ...R.tab, ...u === m ? R.tabActive : {} },
          onClick: () => b(m),
          children: m
        },
        m
      )) }),
      /* @__PURE__ */ y("div", { style: R.content, role: "tabpanel", children: [
        u === "Properties" && /* @__PURE__ */ d(jn, { className: p }),
        u === "Rules" && /* @__PURE__ */ d(zn, { className: p }),
        u === "Inheritance" && /* @__PURE__ */ d(Hn, { className: p, classMap: C })
      ] })
    ] })
  ] });
}
const Wn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mn
}, Symbol.toStringTag, { value: "Module" }));
export {
  Xn as default,
  Kn as navItems,
  zt as routes
};
