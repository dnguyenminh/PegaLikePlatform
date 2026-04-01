import { jsx as e, jsxs as r } from "react/jsx-runtime";
import { lazy as F, Suspense as B, useState as T, useCallback as w } from "react";
import { Routes as j, Route as _, useNavigate as L, useParams as $ } from "react-router-dom";
const V = F(() => Promise.resolve().then(() => J)), q = F(() => Promise.resolve().then(() => ce)), H = [
  { path: "/", element: /* @__PURE__ */ e(V, {}) },
  { path: "/:id", element: /* @__PURE__ */ e(q, {}) }
], ue = [
  { label: "Case Types", path: "/studio/cases", icon: "💼" }
];
function ge() {
  return /* @__PURE__ */ e(B, { fallback: /* @__PURE__ */ e("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Loading Cases..." }), children: /* @__PURE__ */ e(j, { children: H.map((n) => /* @__PURE__ */ e(_, { path: n.path, element: n.element }, n.path)) }) });
}
const G = [
  { id: "1", name: "Work-Onboarding", label: "Employee Onboarding", status: "Available", icon: "👤", stages: 3, description: "End-to-end employee onboarding process" },
  { id: "2", name: "Work-LoanApplication", label: "Loan Application", status: "Draft", icon: "💰", stages: 4, description: "Personal loan application workflow" },
  { id: "3", name: "Work-ClaimProcessing", label: "Claim Processing", status: "Available", icon: "📄", stages: 5, description: "Insurance claim processing and approval" }
], Y = {
  Available: "#22c55e",
  Draft: "#f59e0b",
  Disabled: "#64748b"
};
function U() {
  const n = L(), [t] = T(G);
  return /* @__PURE__ */ r("div", { style: { padding: "2rem" }, children: [
    /* @__PURE__ */ r("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" }, children: [
      /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ e("h1", { style: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 }, children: "💼 Case Types" }),
        /* @__PURE__ */ e("p", { style: { color: "#64748b", fontSize: "0.8rem", margin: "0.25rem 0 0" }, children: "Design and manage case type blueprints" })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          onClick: () => n("new"),
          style: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: "0.85rem" },
          children: "+ New Case Type"
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { style: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: "1rem" }, children: t.map((o) => {
      const a = Y[o.status] || "#64748b";
      return /* @__PURE__ */ r(
        "div",
        {
          onClick: () => n(o.id),
          style: {
            background: "#1e293b",
            border: "1px solid #334155",
            borderRadius: "0.75rem",
            padding: "1.25rem",
            cursor: "pointer",
            transition: "border-color 0.15s"
          },
          onMouseEnter: (l) => l.currentTarget.style.borderColor = "#6366f1",
          onMouseLeave: (l) => l.currentTarget.style.borderColor = "#334155",
          children: [
            /* @__PURE__ */ r("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "0.75rem" }, children: [
              /* @__PURE__ */ e("span", { style: { fontSize: "1.5rem" }, children: o.icon }),
              /* @__PURE__ */ e("span", { style: { padding: "0.2rem 0.6rem", borderRadius: "9999px", fontSize: "0.7rem", fontWeight: 700, background: `${a}20`, color: a }, children: o.status })
            ] }),
            /* @__PURE__ */ e("div", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "1rem" }, children: o.label }),
            /* @__PURE__ */ e("div", { style: { color: "#6366f1", fontSize: "0.75rem", fontFamily: "monospace", marginTop: "0.15rem" }, children: o.name }),
            o.description && /* @__PURE__ */ e("div", { style: { color: "#94a3b8", fontSize: "0.8rem", marginTop: "0.5rem", lineHeight: 1.4 }, children: o.description }),
            /* @__PURE__ */ r("div", { style: { marginTop: "0.75rem", color: "#64748b", fontSize: "0.7rem" }, children: [
              o.stages,
              " stages"
            ] })
          ]
        },
        o.id
      );
    }) })
  ] });
}
const J = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: U
}, Symbol.toStringTag, { value: "Module" })), N = {
  COLLECT_INFORMATION: { icon: "📋", label: "Collect Info", color: "#6366f1" },
  APPROVAL: { icon: "✅", label: "Approval", color: "#22c55e" },
  SEND_NOTIFICATION: { icon: "📧", label: "Notification", color: "#f59e0b" },
  AUTOMATION: { icon: "⚙️", label: "Automation", color: "#06b6d4" },
  SUBPROCESS: { icon: "🔄", label: "Sub-process", color: "#a855f7" },
  CUSTOM: { icon: "🔧", label: "Custom", color: "#64748b" }
};
let K = 100;
function I(n) {
  return `${n}${++K}`;
}
function Q({ stages: n, onChange: t, onSelect: o, onOpenProcess: a }) {
  const l = () => {
    const c = {
      id: I("s"),
      name: `Stage ${n.length + 1}`,
      transitionType: "auto",
      processes: [{ id: I("p"), name: "Default Process", executionMode: "sequential", steps: [] }]
    };
    t([...n, c]);
  }, s = (c) => {
    const m = n.map((f, u) => u !== c ? f : { ...f, processes: [...f.processes, { id: I("p"), name: `Process ${f.processes.length + 1}`, executionMode: "sequential", steps: [] }] });
    t(m);
  };
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ r("div", { style: { marginBottom: "1rem" }, children: [
      /* @__PURE__ */ e("h2", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "1.1rem", margin: "0 0 0.25rem" }, children: "Case Life Cycle" }),
      /* @__PURE__ */ e("p", { style: { color: "#64748b", fontSize: "0.8rem", margin: 0 }, children: "Click any Stage, Process, or Step to configure it in the side panel." })
    ] }),
    /* @__PURE__ */ r("div", { style: { display: "flex", gap: "1rem", overflowX: "auto", padding: "0.5rem 0", alignItems: "flex-start" }, children: [
      n.map((c, m) => /* @__PURE__ */ r("div", { style: { minWidth: "260px", maxWidth: "320px", flex: "0 0 auto" }, children: [
        /* @__PURE__ */ r(
          "div",
          {
            onClick: () => o("stage", c, { stageIdx: m }),
            style: {
              background: "#1e293b",
              border: "1px solid #334155",
              borderRadius: "0.75rem 0.75rem 0 0",
              padding: "0.75rem 1rem",
              cursor: "pointer",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderTop: `3px solid ${m === n.length - 1 ? "#ef4444" : "#6366f1"}`
            },
            children: [
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ e("div", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "0.9rem" }, children: c.name }),
                /* @__PURE__ */ e("div", { style: { color: "#64748b", fontSize: "0.65rem", marginTop: "0.15rem" }, children: c.transitionType === "auto" ? "Auto-advance" : c.transitionType === "manual" ? "Manual" : "Conditional" })
              ] }),
              /* @__PURE__ */ e("span", { style: { color: "#64748b", cursor: "pointer", fontSize: "1rem" }, children: "⋯" })
            ]
          }
        ),
        /* @__PURE__ */ r("div", { style: { background: "#0f172a", border: "1px solid #334155", borderTop: "none", borderRadius: "0 0 0.75rem 0.75rem", padding: "0.75rem" }, children: [
          c.processes.map((f, u) => /* @__PURE__ */ r("div", { style: { marginBottom: u < c.processes.length - 1 ? "0.75rem" : 0 }, children: [
            /* @__PURE__ */ r(
              "div",
              {
                onClick: () => o("process", f, { stageIdx: m, processIdx: u }),
                style: {
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  padding: "0.4rem 0.5rem",
                  background: "#1e293b",
                  borderRadius: "0.375rem",
                  cursor: "pointer",
                  marginBottom: "0.5rem"
                },
                children: [
                  /* @__PURE__ */ e(
                    "span",
                    {
                      onClick: (i) => {
                        i.stopPropagation(), a && a(f);
                      },
                      style: { color: "#818cf8", fontSize: "0.75rem", fontWeight: 600, cursor: "pointer", textDecoration: "underline", textDecorationStyle: "dotted", textUnderlineOffset: "2px" },
                      title: "Open in Flow Designer to add/edit Steps",
                      children: f.name
                    }
                  ),
                  /* @__PURE__ */ e("span", { style: { color: "#475569", fontSize: "0.6rem" }, children: f.executionMode })
                ]
              }
            ),
            /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: "0.35rem" }, children: f.steps.map((i, p) => {
              const g = N[i.type] || N.CUSTOM;
              return /* @__PURE__ */ r(
                "div",
                {
                  onClick: (h) => {
                    h.stopPropagation(), o("step", i, { stageIdx: m, processIdx: u, stepIdx: p });
                  },
                  style: {
                    display: "flex",
                    alignItems: "center",
                    gap: "0.5rem",
                    padding: "0.5rem 0.6rem",
                    background: "#1e293b",
                    border: "1px solid #334155",
                    borderRadius: "0.375rem",
                    cursor: "pointer",
                    borderLeft: `3px solid ${g.color}`
                  },
                  children: [
                    /* @__PURE__ */ e("span", { style: { fontSize: "0.9rem" }, children: g.icon }),
                    /* @__PURE__ */ r("div", { style: { flex: 1, minWidth: 0 }, children: [
                      /* @__PURE__ */ e("div", { style: { color: "#e2e8f0", fontSize: "0.8rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }, children: i.name }),
                      /* @__PURE__ */ e("div", { style: { color: "#64748b", fontSize: "0.6rem" }, children: g.label })
                    ] })
                  ]
                },
                i.id
              );
            }) }),
            f.steps.length === 0 && /* @__PURE__ */ r("div", { style: { padding: "0.5rem", color: "#475569", fontSize: "0.7rem", fontStyle: "italic", textAlign: "center" }, children: [
              "No steps — ",
              /* @__PURE__ */ e("span", { onClick: (i) => {
                i.stopPropagation(), a && a(f);
              }, style: { color: "#818cf8", cursor: "pointer", textDecoration: "underline" }, children: "open Flow Designer" }),
              " to add"
            ] })
          ] }, f.id)),
          /* @__PURE__ */ e(
            "button",
            {
              onClick: () => s(m),
              style: {
                width: "100%",
                marginTop: "0.5rem",
                padding: "0.3rem",
                background: "transparent",
                border: "1px dashed #475569",
                borderRadius: "0.375rem",
                color: "#94a3b8",
                fontSize: "0.7rem",
                cursor: "pointer"
              },
              children: "+ Add process"
            }
          )
        ] })
      ] }, c.id)),
      /* @__PURE__ */ r(
        "div",
        {
          "data-testid": "add-stage-button",
          onClick: l,
          style: {
            minWidth: "120px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            padding: "2rem 1rem",
            border: "2px dashed #334155",
            borderRadius: "0.75rem",
            cursor: "pointer",
            color: "#6366f1",
            fontSize: "0.85rem",
            fontWeight: 600,
            alignSelf: "stretch"
          },
          children: [
            /* @__PURE__ */ e("span", { style: { fontSize: "1.5rem", marginBottom: "0.25rem" }, children: "+" }),
            "Add stage"
          ]
        }
      )
    ] })
  ] });
}
const X = ["Text", "Integer", "Decimal", "Boolean", "Date", "DateTime", "Picklist", "Page", "Page List", "Text List"];
let Z = 200;
function ee({ properties: n, onChange: t }) {
  const o = () => {
    const s = {
      id: `f${++Z}`,
      fieldName: "",
      type: "Text",
      options: "Optional"
    };
    t([...n, s]);
  }, a = (s, c, m) => {
    const f = n.map((u, i) => i === s ? { ...u, [c]: m } : u);
    t(f);
  }, l = (s) => {
    t(n.filter((c, m) => m !== s));
  };
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ r("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ e("h2", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "1.1rem", margin: "0 0 0.25rem" }, children: "Data Model" }),
        /* @__PURE__ */ e("p", { style: { color: "#64748b", fontSize: "0.8rem", margin: 0 }, children: "Define the properties (fields) for this case type." })
      ] }),
      /* @__PURE__ */ e(
        "button",
        {
          onClick: o,
          style: { padding: "0.4rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: "0.8rem" },
          children: "+ Add Field"
        }
      )
    ] }),
    /* @__PURE__ */ r("div", { style: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", overflow: "hidden" }, children: [
      /* @__PURE__ */ r("div", { style: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 2.5rem", gap: "0.5rem", padding: "0.6rem 1rem", background: "#0f172a", borderBottom: "1px solid #334155" }, children: [
        /* @__PURE__ */ e("span", { style: z, children: "Field Name" }),
        /* @__PURE__ */ e("span", { style: z, children: "Type" }),
        /* @__PURE__ */ e("span", { style: z, children: "ID" }),
        /* @__PURE__ */ e("span", { style: z, children: "Options" }),
        /* @__PURE__ */ e("span", {})
      ] }),
      n.length === 0 && /* @__PURE__ */ e("div", { style: { padding: "2rem", textAlign: "center", color: "#64748b", fontSize: "0.85rem" }, children: 'No fields defined. Click "+ Add Field" to start building the data model.' }),
      n.map((s, c) => /* @__PURE__ */ r("div", { style: { display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 2.5rem", gap: "0.5rem", padding: "0.5rem 1rem", borderBottom: "1px solid #1e293b", alignItems: "center" }, children: [
        /* @__PURE__ */ e(
          "input",
          {
            value: s.fieldName,
            onChange: (m) => a(c, "fieldName", m.target.value),
            placeholder: "PropertyName",
            style: P
          }
        ),
        /* @__PURE__ */ e(
          "select",
          {
            value: s.type,
            onChange: (m) => a(c, "type", m.target.value),
            style: { ...P, cursor: "pointer" },
            children: X.map((m) => /* @__PURE__ */ e("option", { value: m, children: m }, m))
          }
        ),
        /* @__PURE__ */ e("span", { style: { color: "#64748b", fontSize: "0.75rem", fontFamily: "monospace" }, children: s.id }),
        /* @__PURE__ */ r(
          "select",
          {
            value: s.options,
            onChange: (m) => a(c, "options", m.target.value),
            style: { ...P, cursor: "pointer" },
            children: [
              /* @__PURE__ */ e("option", { value: "Optional", children: "Optional" }),
              /* @__PURE__ */ e("option", { value: "Required", children: "Required" }),
              /* @__PURE__ */ e("option", { value: "Read-only", children: "Read-only" })
            ]
          }
        ),
        /* @__PURE__ */ e(
          "button",
          {
            onClick: () => l(c),
            style: { background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: "0.85rem", padding: 0 },
            title: "Remove field",
            children: "✕"
          }
        )
      ] }, s.id))
    ] })
  ] });
}
const z = { color: "#94a3b8", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em" }, P = {
  width: "100%",
  padding: "0.35rem 0.5rem",
  boxSizing: "border-box",
  background: "#0f172a",
  border: "1px solid #334155",
  borderRadius: "0.25rem",
  color: "#f1f5f9",
  fontSize: "0.8rem",
  outline: "none"
};
function ne({ views: n, properties: t, onChange: o }) {
  const [a, l] = T(null), s = () => {
    const i = {
      id: `v${Date.now()}`,
      name: `View ${n.length + 1}`,
      type: "PERFORM",
      fields: []
    };
    o([...n, i]), l(i.id);
  }, c = (i) => {
    o(n.filter((p) => p.id !== i)), a === i && l(null);
  }, m = (i, p) => {
    o(n.map((g) => g.id !== i ? g : g.fields.find((d) => d.fieldId === p) ? { ...g, fields: g.fields.filter((d) => d.fieldId !== p) } : { ...g, fields: [...g.fields, { fieldId: p, mode: "Required" }] }));
  }, f = (i, p, g) => {
    o(n.map((h) => h.id !== i ? h : { ...h, fields: h.fields.map((d) => d.fieldId === p ? { ...d, mode: g } : d) }));
  }, u = n.find((i) => i.id === a);
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ r("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ e("h2", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "1.1rem", margin: "0 0 0.25rem" }, children: "Views" }),
        /* @__PURE__ */ e("p", { style: { color: "#64748b", fontSize: "0.8rem", margin: 0 }, children: "Configure UI forms displayed at each step. Drag fields to build views." })
      ] }),
      /* @__PURE__ */ e("button", { onClick: s, style: { padding: "0.4rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: "0.8rem" }, children: "+ Add View" })
    ] }),
    /* @__PURE__ */ r("div", { style: { display: "flex", gap: "1rem", minHeight: "300px" }, children: [
      /* @__PURE__ */ r("div", { style: { width: "200px", flex: "0 0 auto" }, children: [
        n.length === 0 && /* @__PURE__ */ e("div", { style: { padding: "1.5rem", textAlign: "center", color: "#64748b", fontSize: "0.8rem", border: "1px dashed #334155", borderRadius: "0.5rem" }, children: 'No views yet. Click "+ Add View" to create a form.' }),
        n.map((i) => /* @__PURE__ */ r(
          "div",
          {
            onClick: () => l(i.id),
            style: {
              padding: "0.6rem 0.75rem",
              marginBottom: "0.35rem",
              borderRadius: "0.375rem",
              cursor: "pointer",
              background: a === i.id ? "#6366f120" : "#1e293b",
              border: `1px solid ${a === i.id ? "#6366f1" : "#334155"}`,
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            },
            children: [
              /* @__PURE__ */ r("div", { children: [
                /* @__PURE__ */ e("div", { style: { color: "#f1f5f9", fontSize: "0.8rem", fontWeight: 600 }, children: i.name }),
                /* @__PURE__ */ r("div", { style: { color: "#64748b", fontSize: "0.65rem" }, children: [
                  i.type,
                  " · ",
                  i.fields.length,
                  " fields"
                ] })
              ] }),
              /* @__PURE__ */ e("button", { onClick: (p) => {
                p.stopPropagation(), c(i.id);
              }, style: { background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: "0.8rem" }, children: "✕" })
            ]
          },
          i.id
        ))
      ] }),
      /* @__PURE__ */ e("div", { style: { flex: 1, background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1rem" }, children: u ? /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ r("div", { style: { marginBottom: "1rem", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
          /* @__PURE__ */ r("h3", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "0.95rem", margin: 0 }, children: [
            "🖼 ",
            u.name
          ] }),
          /* @__PURE__ */ r(
            "select",
            {
              value: u.type,
              onChange: (i) => o(n.map((p) => p.id === u.id ? { ...p, type: i.target.value } : p)),
              style: { background: "#0f172a", border: "1px solid #334155", borderRadius: "0.25rem", color: "#f1f5f9", fontSize: "0.75rem", padding: "0.3rem 0.5rem" },
              children: [
                /* @__PURE__ */ e("option", { value: "PERFORM", children: "Perform" }),
                /* @__PURE__ */ e("option", { value: "REVIEW", children: "Review" }),
                /* @__PURE__ */ e("option", { value: "CONFIRM", children: "Confirm" }),
                /* @__PURE__ */ e("option", { value: "NEW", children: "New" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e("p", { style: { color: "#64748b", fontSize: "0.75rem", margin: "0 0 0.75rem" }, children: "Toggle fields to include in this view:" }),
        t.map((i) => {
          const p = u.fields.find((h) => h.fieldId === i.id), g = !!p;
          return /* @__PURE__ */ r("div", { style: {
            display: "flex",
            alignItems: "center",
            gap: "0.75rem",
            padding: "0.4rem 0.5rem",
            borderBottom: "1px solid #0f172a"
          }, children: [
            /* @__PURE__ */ e("input", { type: "checkbox", checked: g, onChange: () => m(u.id, i.id), style: { accentColor: "#6366f1" } }),
            /* @__PURE__ */ e("span", { style: { color: "#e2e8f0", fontSize: "0.8rem", flex: 1 }, children: i.fieldName || i.id }),
            /* @__PURE__ */ e("span", { style: { color: "#64748b", fontSize: "0.7rem", width: "60px" }, children: i.type }),
            g && /* @__PURE__ */ r(
              "select",
              {
                value: p.mode,
                onChange: (h) => f(u.id, i.id, h.target.value),
                style: { background: "#0f172a", border: "1px solid #334155", borderRadius: "0.25rem", color: "#f1f5f9", fontSize: "0.7rem", padding: "0.2rem 0.4rem" },
                children: [
                  /* @__PURE__ */ e("option", { value: "Required", children: "Required" }),
                  /* @__PURE__ */ e("option", { value: "Optional", children: "Optional" }),
                  /* @__PURE__ */ e("option", { value: "Read-only", children: "Read-only" })
                ]
              }
            )
          ] }, i.id);
        })
      ] }) : /* @__PURE__ */ e("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", height: "100%", color: "#64748b", fontSize: "0.85rem" }, children: "Select a view to configure its fields" }) })
    ] })
  ] });
}
function re({ settings: n, caseType: t, onChange: o, onCaseTypeChange: a }) {
  const { general: l, sla: s, security: c } = n, m = (i, p) => {
    o({ ...n, general: { ...l, [i]: p } });
  }, f = (i, p) => {
    o({ ...n, sla: { ...s, [i]: p } });
  }, u = (i, p) => {
    o({ ...n, security: { ...c, [i]: p } });
  };
  return /* @__PURE__ */ r("div", { style: { maxWidth: "56rem", display: "flex", flexDirection: "column", gap: "1.25rem" }, children: [
    /* @__PURE__ */ r(O, { title: "General", icon: "🏷", children: [
      /* @__PURE__ */ r("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }, children: [
        /* @__PURE__ */ e(C, { label: "Case Type Name", testId: "case-type-name-input", value: t.name, onChange: (i) => a({ name: i }) }),
        /* @__PURE__ */ e(C, { label: "Display Label", value: t.label, onChange: (i) => a({ label: i }) })
      ] }),
      /* @__PURE__ */ r("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem", marginTop: "1rem" }, children: [
        /* @__PURE__ */ e(C, { label: "Case Prefix", testId: "case-id-prefix-input", value: l.casePrefix, onChange: (i) => m("casePrefix", i) }),
        /* @__PURE__ */ e(C, { label: "Category", value: l.category, onChange: (i) => m("category", i) }),
        /* @__PURE__ */ e(C, { label: "Starting Process", value: l.startingProcess, onChange: (i) => m("startingProcess", i) })
      ] })
    ] }),
    /* @__PURE__ */ r(O, { title: "Service Level Agreement (SLA)", icon: "⏱", children: [
      /* @__PURE__ */ e("p", { style: { color: "#64748b", fontSize: "0.8rem", margin: "0 0 0.75rem" }, children: "Configure time-based escalation rules for this case type." }),
      /* @__PURE__ */ r("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "1rem" }, children: [
        /* @__PURE__ */ e(D, { label: "🟢 Goal", sublabel: "Desired completion", value: s.goalHours, onChange: (i) => f("goalHours", i), color: "#22c55e" }),
        /* @__PURE__ */ e(D, { label: "🟡 Deadline", sublabel: "Maximum allowed", value: s.deadlineHours, onChange: (i) => f("deadlineHours", i), color: "#f59e0b" }),
        /* @__PURE__ */ e(D, { label: "🔴 Passed Deadline", sublabel: "Escalation threshold", value: s.passedDeadlineHours, onChange: (i) => f("passedDeadlineHours", i), color: "#ef4444" })
      ] })
    ] }),
    /* @__PURE__ */ e(O, { title: "Security & Audit", icon: "🔒", children: /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: [
      /* @__PURE__ */ e(W, { label: "Enable Audit Trail", description: "Log all state changes, data updates, and routing events", checked: c.auditEnabled, onChange: (i) => u("auditEnabled", i) }),
      /* @__PURE__ */ e(W, { label: "Enable Case Locking", description: "Prevent concurrent edits on the same case instance", checked: c.lockingEnabled, onChange: (i) => u("lockingEnabled", i) })
    ] }) })
  ] });
}
function O({ title: n, icon: t, children: o }) {
  return /* @__PURE__ */ r("div", { style: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.25rem" }, children: [
    /* @__PURE__ */ r("h3", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "0.95rem", margin: "0 0 1rem", display: "flex", gap: "0.5rem", alignItems: "center" }, children: [
      /* @__PURE__ */ e("span", { children: t }),
      " ",
      n
    ] }),
    o
  ] });
}
function C({ label: n, value: t, onChange: o, placeholder: a, testId: l }) {
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ e("label", { style: { color: "#94a3b8", fontSize: "0.75rem", display: "block", marginBottom: "0.3rem", fontWeight: 600 }, children: n }),
    /* @__PURE__ */ e(
      "input",
      {
        "data-testid": l,
        value: t || "",
        onChange: (s) => o(s.target.value),
        placeholder: a,
        style: { width: "100%", padding: "0.5rem 0.65rem", boxSizing: "border-box", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#f1f5f9", fontSize: "0.85rem", outline: "none" }
      }
    )
  ] });
}
function D({ label: n, sublabel: t, value: o, onChange: a, color: l }) {
  return /* @__PURE__ */ r("div", { style: { padding: "1rem", background: "#0f172a", borderRadius: "0.5rem", border: `1px solid ${l}33`, textAlign: "center" }, children: [
    /* @__PURE__ */ e("div", { style: { fontSize: "1rem", fontWeight: 700, color: l, marginBottom: "0.25rem" }, children: n }),
    /* @__PURE__ */ e("div", { style: { color: "#64748b", fontSize: "0.7rem", marginBottom: "0.75rem" }, children: t }),
    /* @__PURE__ */ r("div", { style: { display: "flex", alignItems: "center", justifyContent: "center", gap: "0.5rem" }, children: [
      /* @__PURE__ */ e(
        "input",
        {
          type: "number",
          value: o || "",
          onChange: (s) => a(Number(s.target.value) || ""),
          placeholder: "—",
          style: { width: "5rem", textAlign: "center", padding: "0.4rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.25rem", color: "#f1f5f9", fontSize: "0.85rem", outline: "none" }
        }
      ),
      /* @__PURE__ */ e("span", { style: { color: "#94a3b8", fontSize: "0.8rem" }, children: "hours" })
    ] })
  ] });
}
function W({ label: n, description: t, checked: o, onChange: a }) {
  return /* @__PURE__ */ r("div", { style: { display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.6rem 0.75rem", background: "#0f172a", borderRadius: "0.5rem", border: "1px solid #334155" }, children: [
    /* @__PURE__ */ r("div", { children: [
      /* @__PURE__ */ e("div", { style: { color: "#e2e8f0", fontSize: "0.85rem", fontWeight: 600 }, children: n }),
      /* @__PURE__ */ e("div", { style: { color: "#64748b", fontSize: "0.7rem", marginTop: "0.15rem" }, children: t })
    ] }),
    /* @__PURE__ */ e(
      "button",
      {
        onClick: () => a(!o),
        style: {
          width: "2.5rem",
          height: "1.4rem",
          borderRadius: "0.7rem",
          border: "none",
          cursor: "pointer",
          background: o ? "#6366f1" : "#334155",
          position: "relative",
          transition: "background 0.2s"
        },
        children: /* @__PURE__ */ e("span", { style: {
          position: "absolute",
          top: "0.2rem",
          left: o ? "1.3rem" : "0.2rem",
          width: "1rem",
          height: "1rem",
          borderRadius: "50%",
          background: "#fff",
          transition: "left 0.2s"
        } })
      }
    )
  ] });
}
const E = [
  { value: "COLLECT_INFORMATION", label: "📋 Collect Information" },
  { value: "APPROVAL", label: "✅ Approve/Reject" },
  { value: "SEND_NOTIFICATION", label: "📧 Send Notification" },
  { value: "AUTOMATION", label: "⚙️ Automation" },
  { value: "SUBPROCESS", label: "🔄 Sub-process" },
  { value: "CUSTOM", label: "🔧 Custom" }
];
function ie({ type: n, data: t, onUpdate: o, onClose: a, onOpenProcess: l }) {
  return /* @__PURE__ */ r("div", { style: {
    width: "320px",
    flex: "0 0 320px",
    background: "#1e293b",
    borderLeft: "1px solid #334155",
    display: "flex",
    flexDirection: "column",
    overflow: "hidden"
  }, children: [
    /* @__PURE__ */ r("div", { style: { padding: "0.75rem 1rem", borderBottom: "1px solid #334155", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
      /* @__PURE__ */ r("div", { children: [
        /* @__PURE__ */ r("div", { style: { color: "#94a3b8", fontSize: "0.65rem", textTransform: "uppercase", fontWeight: 700, letterSpacing: "0.05em" }, children: [
          n === "stage" ? "Stage" : n === "process" ? "Process" : "Step",
          " Configuration"
        ] }),
        /* @__PURE__ */ e("div", { style: { color: "#f1f5f9", fontWeight: 700, fontSize: "0.9rem", marginTop: "0.15rem" }, children: t.name })
      ] }),
      /* @__PURE__ */ e("button", { onClick: a, style: { background: "none", border: "none", color: "#64748b", cursor: "pointer", fontSize: "1rem" }, children: "✕" })
    ] }),
    /* @__PURE__ */ r("div", { style: { flex: 1, overflowY: "auto", padding: "1rem" }, children: [
      n === "stage" && /* @__PURE__ */ e(oe, { data: t, onUpdate: o }),
      n === "process" && /* @__PURE__ */ e(te, { data: t, onUpdate: o, onOpenProcess: l }),
      n === "step" && /* @__PURE__ */ e(le, { data: t })
    ] })
  ] });
}
function oe({ data: n, onUpdate: t }) {
  return /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: [
    /* @__PURE__ */ e(S, { label: "Stage Name", value: n.name, onChange: (o) => t({ name: o }) }),
    /* @__PURE__ */ e(M, { label: "Transition Type", value: n.transitionType || "auto", onChange: (o) => t({ transitionType: o }), options: [
      { value: "auto", label: "Auto-advance" },
      { value: "manual", label: "Wait for user action" },
      { value: "conditional", label: "Condition-based" }
    ] }),
    n.transitionType === "conditional" && /* @__PURE__ */ e(S, { label: "Entry Condition", value: n.entryCondition || "", onChange: (o) => t({ entryCondition: o }), placeholder: ".Status = 'Approved'" }),
    /* @__PURE__ */ r(R, { title: "Routing", children: [
      /* @__PURE__ */ e("p", { style: A, children: "Configure default routing for all steps in this stage." }),
      /* @__PURE__ */ e(S, { label: "Default Assign To", value: n.defaultAssignTo || "", onChange: (o) => t({ defaultAssignTo: o }), placeholder: "Operator or Work Queue" })
    ] }),
    /* @__PURE__ */ r(R, { title: "SLA Override", children: [
      /* @__PURE__ */ e(S, { label: "Goal (hours)", value: n.slaGoal || "", onChange: (o) => t({ slaGoal: o }), type: "number" }),
      /* @__PURE__ */ e(S, { label: "Deadline (hours)", value: n.slaDeadline || "", onChange: (o) => t({ slaDeadline: o }), type: "number" })
    ] })
  ] });
}
function te({ data: n, onUpdate: t, onOpenProcess: o }) {
  return /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: [
    /* @__PURE__ */ e(S, { label: "Process Name", value: n.name, onChange: (a) => t({ name: a }) }),
    /* @__PURE__ */ e(M, { label: "Execution Mode", value: n.executionMode || "sequential", onChange: (a) => t({ executionMode: a }), options: [
      { value: "sequential", label: "Sequential" },
      { value: "parallel", label: "Parallel" }
    ] }),
    /* @__PURE__ */ e(R, { title: "Flow Reference", children: /* @__PURE__ */ e(S, { label: "Flow Name", value: n.flowName || "", onChange: (a) => t({ flowName: a }), placeholder: "pyStartCase" }) }),
    /* @__PURE__ */ e(
      "button",
      {
        onClick: () => o && o(n),
        style: {
          width: "100%",
          padding: "0.6rem",
          background: "#6366f1",
          border: "none",
          borderRadius: "0.375rem",
          color: "#fff",
          fontSize: "0.8rem",
          fontWeight: 700,
          cursor: "pointer",
          marginTop: "0.25rem"
        },
        children: "🔀 Open in Flow Designer"
      }
    ),
    /* @__PURE__ */ e("p", { style: A, children: "Add, remove, and configure Steps in the Flow Designer." })
  ] });
}
function le({ data: n }) {
  const t = E.find((o) => o.value === n.type) || E[5];
  return /* @__PURE__ */ r("div", { style: { display: "flex", flexDirection: "column", gap: "0.75rem" }, children: [
    /* @__PURE__ */ e("p", { style: { ...A, margin: "0 0 0.5rem", color: "#f59e0b", fontSize: "0.7rem" }, children: "⚠ Steps are read-only here. Open the Process in Flow Designer to edit." }),
    /* @__PURE__ */ e(x, { label: "Step Name", value: n.name }),
    /* @__PURE__ */ e(x, { label: "Step Type", value: t.label }),
    n.assignTo && /* @__PURE__ */ e(x, { label: "Assign To", value: n.assignTo }),
    n.view && /* @__PURE__ */ e(x, { label: "View / Section", value: n.view }),
    n.validation && /* @__PURE__ */ e(x, { label: "When Condition", value: n.validation }),
    (n.slaGoal || n.slaDeadline) && /* @__PURE__ */ r(R, { title: "SLA", children: [
      n.slaGoal && /* @__PURE__ */ e(x, { label: "Goal (hours)", value: n.slaGoal }),
      n.slaDeadline && /* @__PURE__ */ e(x, { label: "Deadline (hours)", value: n.slaDeadline })
    ] })
  ] });
}
function R({ title: n, children: t }) {
  return /* @__PURE__ */ r("div", { style: { background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", padding: "0.75rem" }, children: [
    /* @__PURE__ */ e("div", { style: { color: "#94a3b8", fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", marginBottom: "0.5rem", letterSpacing: "0.03em" }, children: n }),
    /* @__PURE__ */ e("div", { style: { display: "flex", flexDirection: "column", gap: "0.5rem" }, children: t })
  ] });
}
function S({ label: n, value: t, onChange: o, placeholder: a, type: l = "text" }) {
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ e("label", { style: { color: "#94a3b8", fontSize: "0.7rem", display: "block", marginBottom: "0.2rem", fontWeight: 600 }, children: n }),
    /* @__PURE__ */ e(
      "input",
      {
        type: l,
        value: t || "",
        onChange: (s) => o(s.target.value),
        placeholder: a,
        style: { width: "100%", padding: "0.4rem 0.5rem", boxSizing: "border-box", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.25rem", color: "#f1f5f9", fontSize: "0.8rem", outline: "none" }
      }
    )
  ] });
}
function M({ label: n, value: t, onChange: o, options: a }) {
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ e("label", { style: { color: "#94a3b8", fontSize: "0.7rem", display: "block", marginBottom: "0.2rem", fontWeight: 600 }, children: n }),
    /* @__PURE__ */ e(
      "select",
      {
        value: t,
        onChange: (l) => o(l.target.value),
        style: { width: "100%", padding: "0.4rem 0.5rem", boxSizing: "border-box", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.25rem", color: "#f1f5f9", fontSize: "0.8rem", outline: "none", cursor: "pointer" },
        children: a.map((l) => /* @__PURE__ */ e("option", { value: l.value, children: l.label }, l.value))
      }
    )
  ] });
}
const A = { color: "#475569", fontSize: "0.7rem", margin: "0 0 0.35rem" };
function x({ label: n, value: t }) {
  return /* @__PURE__ */ r("div", { children: [
    /* @__PURE__ */ e("label", { style: { color: "#94a3b8", fontSize: "0.7rem", display: "block", marginBottom: "0.2rem", fontWeight: 600 }, children: n }),
    /* @__PURE__ */ e("div", { style: { padding: "0.4rem 0.5rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.25rem", color: "#cbd5e1", fontSize: "0.8rem" }, children: t || "—" })
  ] });
}
const ae = [
  { key: "workflow", label: "🔄 Workflow" },
  { key: "datamodel", label: "📊 Data Model" },
  { key: "views", label: "🖼 Views" },
  { key: "settings", label: "⚙️ Settings" }
], de = {
  name: "Work-Onboarding",
  label: "Employee Onboarding",
  icon: "👤",
  version: "01-01-01",
  status: "Draft",
  stages: [
    {
      id: "s1",
      name: "Create",
      transitionType: "auto",
      processes: [{
        id: "p1",
        name: "Collect Info",
        executionMode: "sequential",
        steps: [
          { id: "st1", name: "Enter Details", type: "COLLECT_INFORMATION", assignTo: "", view: "" }
        ]
      }]
    },
    {
      id: "s2",
      name: "Review",
      transitionType: "manual",
      processes: [{
        id: "p2",
        name: "Approval Process",
        executionMode: "sequential",
        steps: [
          { id: "st2", name: "Manager Approval", type: "APPROVAL", assignTo: "Manager", view: "" }
        ]
      }]
    },
    {
      id: "s3",
      name: "Resolve",
      transitionType: "auto",
      processes: [{
        id: "p3",
        name: "Resolution",
        executionMode: "sequential",
        steps: [
          { id: "st3", name: "Confirm Resolution", type: "COLLECT_INFORMATION", assignTo: "", view: "" }
        ]
      }]
    }
  ],
  properties: [
    { id: "f1", fieldName: "EmployeeName", type: "Text", options: "Required" },
    { id: "f2", fieldName: "Department", type: "Text", options: "Optional" },
    { id: "f3", fieldName: "StartDate", type: "Date", options: "Required" }
  ],
  views: [],
  settings: {
    general: { casePrefix: "C-", category: "HR", startingProcess: "pyStartCase" },
    sla: { goalHours: 24, deadlineHours: 48, passedDeadlineHours: 72 },
    security: { auditEnabled: !0, lockingEnabled: !1 }
  }
};
function se() {
  const { id: n } = $(), t = L(), [o, a] = T("workflow"), [l, s] = T(de), [c, m] = T(null), f = w((d, b, y) => {
    m({ type: d, data: b, path: y });
  }, []), u = w(() => {
    m(null);
  }, []), i = w((d) => {
    const b = d.flowName || "new", y = new URLSearchParams();
    d.flowName || y.set("processName", d.name);
    const v = y.toString();
    t(`/studio/flows/${b}${v ? "?" + v : ""}`);
  }, [t]), p = w((d) => {
    if (!c) return;
    const { type: b, path: y } = c;
    s((v) => {
      const k = JSON.parse(JSON.stringify(v));
      return b === "stage" ? Object.assign(k.stages[y.stageIdx], d) : b === "process" ? Object.assign(k.stages[y.stageIdx].processes[y.processIdx], d) : b === "step" && Object.assign(k.stages[y.stageIdx].processes[y.processIdx].steps[y.stepIdx], d), k;
    }), m((v) => v ? { ...v, data: { ...v.data, ...d } } : null);
  }, [c]), g = () => ({
    ruleType: "Rule-Obj-CaseType",
    name: l.name,
    label: l.label,
    icon: l.icon,
    version: l.version,
    stages: l.stages,
    properties: l.properties,
    views: l.views,
    settings: l.settings
  }), h = () => {
    const d = g();
    console.log("Saving Case Type:", JSON.stringify(d, null, 2));
  };
  return /* @__PURE__ */ r("div", { "data-testid": "case-type-designer-form", style: { height: "100%", display: "flex", flexDirection: "column", background: "#0f172a" }, children: [
    /* @__PURE__ */ r("div", { style: { padding: "0.75rem 1.5rem", borderBottom: "1px solid #1e293b", display: "flex", justifyContent: "space-between", alignItems: "center" }, children: [
      /* @__PURE__ */ r("div", { style: { display: "flex", alignItems: "center", gap: "0.75rem" }, children: [
        /* @__PURE__ */ e("button", { onClick: () => t(".."), style: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: "0.85rem" }, children: "← Case Types" }),
        /* @__PURE__ */ e("div", { style: { width: "1px", height: "1.5rem", background: "#334155" } }),
        /* @__PURE__ */ e("span", { style: { fontSize: "1.25rem" }, children: l.icon }),
        /* @__PURE__ */ r("div", { children: [
          /* @__PURE__ */ e("h1", { style: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.15rem", margin: 0 }, children: l.label }),
          /* @__PURE__ */ r("span", { style: { color: "#64748b", fontSize: "0.7rem", fontFamily: "monospace" }, children: [
            l.name,
            " v",
            l.version
          ] })
        ] })
      ] }),
      /* @__PURE__ */ r("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ e("button", { style: { padding: "0.4rem 1rem", background: "transparent", border: "1px solid #334155", borderRadius: "0.5rem", color: "#94a3b8", cursor: "pointer", fontSize: "0.8rem" }, children: "▶ Run" }),
        /* @__PURE__ */ e("button", { "data-testid": "save-button", onClick: h, style: { padding: "0.4rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer", fontSize: "0.8rem" }, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ e("div", { style: { display: "flex", borderBottom: "1px solid #1e293b", padding: "0 1.5rem" }, children: ae.map((d) => /* @__PURE__ */ e(
      "button",
      {
        "data-testid": `${d.key === "datamodel" ? "data-model" : d.key}-tab`,
        onClick: () => {
          a(d.key), u();
        },
        style: {
          padding: "0.65rem 1.25rem",
          border: "none",
          background: "transparent",
          color: o === d.key ? "#6366f1" : "#64748b",
          fontWeight: o === d.key ? 700 : 500,
          fontSize: "0.85rem",
          cursor: "pointer",
          borderBottom: o === d.key ? "2px solid #6366f1" : "2px solid transparent"
        },
        children: d.label
      },
      d.key
    )) }),
    /* @__PURE__ */ r("div", { style: { flex: 1, display: "flex", overflow: "hidden" }, children: [
      /* @__PURE__ */ r("div", { style: { flex: 1, overflowY: "auto", padding: "1.5rem" }, children: [
        o === "workflow" && /* @__PURE__ */ e(
          Q,
          {
            stages: l.stages,
            onChange: (d) => s((b) => ({ ...b, stages: d })),
            onSelect: f,
            onOpenProcess: i
          }
        ),
        o === "datamodel" && /* @__PURE__ */ e(
          ee,
          {
            properties: l.properties,
            onChange: (d) => s((b) => ({ ...b, properties: d }))
          }
        ),
        o === "views" && /* @__PURE__ */ e(
          ne,
          {
            views: l.views,
            properties: l.properties,
            onChange: (d) => s((b) => ({ ...b, views: d }))
          }
        ),
        o === "settings" && /* @__PURE__ */ e(
          re,
          {
            settings: l.settings,
            caseType: l,
            onChange: (d) => s((b) => ({ ...b, settings: d })),
            onCaseTypeChange: (d) => s((b) => ({ ...b, ...d }))
          }
        )
      ] }),
      c && /* @__PURE__ */ e(
        ie,
        {
          type: c.type,
          data: c.data,
          onUpdate: p,
          onClose: u,
          onOpenProcess: i
        }
      )
    ] })
  ] });
}
const ce = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: se
}, Symbol.toStringTag, { value: "Module" }));
export {
  ge as default,
  ue as navItems,
  H as routes
};
