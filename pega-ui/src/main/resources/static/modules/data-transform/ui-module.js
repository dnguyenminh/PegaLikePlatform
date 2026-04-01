var qe = (s) => {
  throw TypeError(s);
};
var Ae = (s, t, r) => t.has(s) || qe("Cannot " + r);
var m = (s, t, r) => (Ae(s, t, "read from private field"), r ? r.call(s) : t.get(s)), A = (s, t, r) => t.has(s) ? qe("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(s) : t.set(s, r), C = (s, t, r, n) => (Ae(s, t, "write to private field"), n ? n.call(s, r) : t.set(s, r), r), D = (s, t, r) => (Ae(s, t, "access private method"), r);
import { jsx as e, jsxs as a, Fragment as Re } from "react/jsx-runtime";
import * as _ from "react";
import wt, { lazy as P, Suspense as Ct, useState as k, useEffect as Be, forwardRef as ut, createElement as De } from "react";
import { Routes as St, Route as Ye, useParams as mt, useSearchParams as Tt } from "react-router-dom";
const At = P(() => Promise.resolve().then(() => ks)), Et = P(() => Promise.resolve().then(() => Ms)), Rt = P(() => Promise.resolve().then(() => zs)), Dt = P(() => Promise.resolve().then(() => Qs)), Ot = P(() => Promise.resolve().then(() => Xs)), Pt = P(() => Promise.resolve().then(() => ta)), kt = P(() => Promise.resolve().then(() => na)), It = P(() => Promise.resolve().then(() => ia)), _t = P(() => Promise.resolve().then(() => ya)), Lt = P(() => Promise.resolve().then(() => Ca)), Mt = P(() => Promise.resolve().then(() => Xa)), jt = P(() => Promise.resolve().then(() => tr)), $t = P(() => Promise.resolve().then(() => ar)), Ut = P(() => Promise.resolve().then(() => nr)), Ft = P(() => Promise.resolve().then(() => hr)), Ht = P(() => Promise.resolve().then(() => vr)), Bt = P(() => Promise.resolve().then(() => Ar)), zt = P(() => Promise.resolve().then(() => kr)), Gt = P(() => Promise.resolve().then(() => jr)), Vt = P(() => Promise.resolve().then(() => zr)), Wt = P(() => Promise.resolve().then(() => Na)), qt = [
  { path: "/flow-designer/:className/:ruleName", element: /* @__PURE__ */ e(At, {}) },
  { path: "/decision-table/:className/:ruleName", element: /* @__PURE__ */ e(Et, {}) },
  { path: "/activity-designer/:className/:ruleName", element: /* @__PURE__ */ e(Rt, {}) },
  { path: "/data-transform/:className/:ruleName", element: /* @__PURE__ */ e(Dt, {}) },
  { path: "/ui-section-designer/:className/:ruleName", element: /* @__PURE__ */ e(Ot, {}) },
  { path: "/decision-tree/:className/:ruleName", element: /* @__PURE__ */ e(Pt, {}) },
  { path: "/sla-designer/:className/:ruleName", element: /* @__PURE__ */ e(kt, {}) },
  { path: "/report-designer/:className/:ruleName", element: /* @__PURE__ */ e(It, {}) },
  { path: "/class-inventory/:className/:ruleName", element: /* @__PURE__ */ e(_t, {}) },
  { path: "/integration-hub/:className/:ruleName", element: /* @__PURE__ */ e(Lt, {}) },
  { path: "/security-designer/:className/:ruleName", element: /* @__PURE__ */ e(Mt, {}) },
  { path: "/admin-console/:className/:ruleName", element: /* @__PURE__ */ e(jt, {}) },
  { path: "/gen-ai-blueprint/:className/:ruleName", element: /* @__PURE__ */ e($t, {}) },
  { path: "/predictive-analytics/:className/:ruleName", element: /* @__PURE__ */ e(Ut, {}) },
  { path: "/expression-designer/:className/:ruleName", element: /* @__PURE__ */ e(Ft, {}) },
  { path: "/when-rule-designer/:className/:ruleName", element: /* @__PURE__ */ e(Ht, {}) },
  { path: "/harness-designer/:className/:ruleName", element: /* @__PURE__ */ e(Bt, {}) },
  { path: "/flow-action-designer/:className/:ruleName", element: /* @__PURE__ */ e(zt, {}) },
  { path: "/correspondence-designer/:className/:ruleName", element: /* @__PURE__ */ e(Gt, {}) },
  { path: "/rest-connector-designer/:className/:ruleName", element: /* @__PURE__ */ e(Vt, {}) },
  { path: "/generic/:ruleType/:className/:ruleName", element: /* @__PURE__ */ e(Wt, {}) }
], Yr = [
  { label: "Flow Designer", path: "/studio/flow-designer", icon: "🔀" },
  { label: "Decision Table", path: "/studio/decision-table", icon: "📊" },
  { label: "Activity Designer", path: "/studio/activity-designer", icon: "⚙️" },
  { label: "Data Transform", path: "/studio/data-transform", icon: "🔄" },
  { label: "UI Section Designer", path: "/studio/ui-section-designer", icon: "🎨" },
  { label: "Decision Tree", path: "/studio/decision-tree", icon: "🌳" },
  { label: "SLA Designer", path: "/studio/sla-designer", icon: "⏱️" },
  { label: "Report Designer", path: "/studio/report-designer", icon: "📈" },
  { label: "Class Inventory", path: "/studio/class-inventory", icon: "🗂️" },
  { label: "Integration Hub", path: "/studio/integration-hub", icon: "🔌" },
  { label: "Security Designer", path: "/studio/security-designer", icon: "🔐" },
  { label: "Admin Console", path: "/studio/admin-console", icon: "🛠️" },
  { label: "GenAI Blueprint", path: "/studio/gen-ai-blueprint", icon: "🤖" },
  { label: "Predictive Analytics", path: "/studio/predictive-analytics", icon: "🔮" },
  { label: "Expression Designer", path: "/studio/expression-designer", icon: "📐" },
  { label: "When Rule Designer", path: "/studio/when-rule-designer", icon: "❓" },
  { label: "Harness Designer", path: "/studio/harness-designer", icon: "🖼️" },
  { label: "Flow Action Designer", path: "/studio/flow-action-designer", icon: "▶️" },
  { label: "Correspondence", path: "/studio/correspondence-designer", icon: "✉️" },
  { label: "REST Connector", path: "/studio/rest-connector-designer", icon: "🌐" },
  { label: "All Rules (Generic)", path: "/studio/generic/Rule-Obj-Class/Default/ExampleClass", icon: "🔍" }
];
function Qr() {
  return /* @__PURE__ */ e(Ct, { fallback: /* @__PURE__ */ e("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Studio..." }), children: /* @__PURE__ */ a(St, { children: [
    qt.map((s) => /* @__PURE__ */ e(Ye, { path: s.path, element: s.element }, s.path)),
    /* @__PURE__ */ e(Ye, { path: "*", element: /* @__PURE__ */ e("div", { style: { padding: "2rem", color: "#94a3b8" }, children: /* @__PURE__ */ e("p", { children: "Chọn một rule từ danh sách để mở designer." }) }) })
  ] }) });
}
var Se = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set(), this.subscribe = this.subscribe.bind(this);
  }
  subscribe(s) {
    return this.listeners.add(s), this.onSubscribe(), () => {
      this.listeners.delete(s), this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {
  }
  onUnsubscribe() {
  }
}, ee, Y, re, it, Yt = (it = class extends Se {
  constructor() {
    super();
    A(this, ee);
    A(this, Y);
    A(this, re);
    C(this, re, (t) => {
      if (typeof window < "u" && window.addEventListener) {
        const r = () => t();
        return window.addEventListener("visibilitychange", r, !1), () => {
          window.removeEventListener("visibilitychange", r);
        };
      }
    });
  }
  onSubscribe() {
    m(this, Y) || this.setEventListener(m(this, re));
  }
  onUnsubscribe() {
    var t;
    this.hasListeners() || ((t = m(this, Y)) == null || t.call(this), C(this, Y, void 0));
  }
  setEventListener(t) {
    var r;
    C(this, re, t), (r = m(this, Y)) == null || r.call(this), C(this, Y, t((n) => {
      typeof n == "boolean" ? this.setFocused(n) : this.onFocus();
    }));
  }
  setFocused(t) {
    m(this, ee) !== t && (C(this, ee, t), this.onFocus());
  }
  onFocus() {
    const t = this.isFocused();
    this.listeners.forEach((r) => {
      r(t);
    });
  }
  isFocused() {
    var t;
    return typeof m(this, ee) == "boolean" ? m(this, ee) : ((t = globalThis.document) == null ? void 0 : t.visibilityState) !== "hidden";
  }
}, ee = new WeakMap(), Y = new WeakMap(), re = new WeakMap(), it), Qt = new Yt(), Jt = {
  // We need the wrapper function syntax below instead of direct references to
  // global setTimeout etc.
  //
  // BAD: `setTimeout: setTimeout`
  // GOOD: `setTimeout: (cb, delay) => setTimeout(cb, delay)`
  //
  // If we use direct references here, then anything that wants to spy on or
  // replace the global setTimeout (like tests) won't work since we'll already
  // have a hard reference to the original implementation at the time when this
  // file was imported.
  setTimeout: (s, t) => setTimeout(s, t),
  clearTimeout: (s) => clearTimeout(s),
  setInterval: (s, t) => setInterval(s, t),
  clearInterval: (s) => clearInterval(s)
}, Q, He, ot, Kt = (ot = class {
  constructor() {
    // We cannot have TimeoutManager<T> as we must instantiate it with a concrete
    // type at app boot; and if we leave that type, then any new timer provider
    // would need to support ReturnType<typeof setTimeout>, which is infeasible.
    //
    // We settle for type safety for the TimeoutProvider type, and accept that
    // this class is unsafe internally to allow for extension.
    A(this, Q, Jt);
    A(this, He, !1);
  }
  setTimeoutProvider(s) {
    C(this, Q, s);
  }
  setTimeout(s, t) {
    return m(this, Q).setTimeout(s, t);
  }
  clearTimeout(s) {
    m(this, Q).clearTimeout(s);
  }
  setInterval(s, t) {
    return m(this, Q).setInterval(s, t);
  }
  clearInterval(s) {
    m(this, Q).clearInterval(s);
  }
}, Q = new WeakMap(), He = new WeakMap(), ot), xe = new Kt();
function Zt(s) {
  setTimeout(s, 0);
}
var Xt = typeof window > "u" || "Deno" in globalThis;
function we() {
}
function Qe(s) {
  return typeof s == "number" && s >= 0 && s !== 1 / 0;
}
function es(s, t) {
  return Math.max(s + (t || 0) - Date.now(), 0);
}
function pe(s, t) {
  return typeof s == "function" ? s(t) : s;
}
function B(s, t) {
  return typeof s == "function" ? s(t) : s;
}
function Je(s) {
  return JSON.stringify(
    s,
    (t, r) => Oe(r) ? Object.keys(r).sort().reduce((n, l) => (n[l] = r[l], n), {}) : r
  );
}
var ts = Object.prototype.hasOwnProperty;
function pt(s, t, r = 0) {
  if (s === t)
    return s;
  if (r > 500) return t;
  const n = Ke(s) && Ke(t);
  if (!n && !(Oe(s) && Oe(t))) return t;
  const h = (n ? s : Object.keys(s)).length, o = n ? t : Object.keys(t), i = o.length, u = n ? new Array(i) : {};
  let c = 0;
  for (let d = 0; d < i; d++) {
    const b = n ? d : o[d], g = s[b], f = t[b];
    if (g === f) {
      u[b] = g, (n ? d < h : ts.call(s, b)) && c++;
      continue;
    }
    if (g === null || f === null || typeof g != "object" || typeof f != "object") {
      u[b] = f;
      continue;
    }
    const y = pt(g, f, r + 1);
    u[b] = y, y === g && c++;
  }
  return h === i && c === h ? s : u;
}
function Ce(s, t) {
  if (!t || Object.keys(s).length !== Object.keys(t).length)
    return !1;
  for (const r in s)
    if (s[r] !== t[r])
      return !1;
  return !0;
}
function Ke(s) {
  return Array.isArray(s) && s.length === Object.keys(s).length;
}
function Oe(s) {
  if (!Ze(s))
    return !1;
  const t = s.constructor;
  if (t === void 0)
    return !0;
  const r = t.prototype;
  return !(!Ze(r) || !r.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(s) !== Object.prototype);
}
function Ze(s) {
  return Object.prototype.toString.call(s) === "[object Object]";
}
function Xe(s, t, r) {
  return typeof r.structuralSharing == "function" ? r.structuralSharing(s, t) : r.structuralSharing !== !1 ? pt(s, t) : t;
}
function ze(s, t) {
  return typeof s == "function" ? s(...t) : !!s;
}
var Pe = /* @__PURE__ */ (() => {
  let s = () => Xt;
  return {
    /**
     * Returns whether the current runtime should be treated as a server environment.
     */
    isServer() {
      return s();
    },
    /**
     * Overrides the server check globally.
     */
    setIsServer(t) {
      s = t;
    }
  };
})();
function et() {
  let s, t;
  const r = new Promise((l, h) => {
    s = l, t = h;
  });
  r.status = "pending", r.catch(() => {
  });
  function n(l) {
    Object.assign(r, l), delete r.resolve, delete r.reject;
  }
  return r.resolve = (l) => {
    n({
      status: "fulfilled",
      value: l
    }), s(l);
  }, r.reject = (l) => {
    n({
      status: "rejected",
      reason: l
    }), t(l);
  }, r;
}
var ss = Zt;
function as() {
  let s = [], t = 0, r = (i) => {
    i();
  }, n = (i) => {
    i();
  }, l = ss;
  const h = (i) => {
    t ? s.push(i) : l(() => {
      r(i);
    });
  }, o = () => {
    const i = s;
    s = [], i.length && l(() => {
      n(() => {
        i.forEach((u) => {
          r(u);
        });
      });
    });
  };
  return {
    batch: (i) => {
      let u;
      t++;
      try {
        u = i();
      } finally {
        t--, t || o();
      }
      return u;
    },
    /**
     * All calls to the wrapped function will be batched.
     */
    batchCalls: (i) => (...u) => {
      h(() => {
        i(...u);
      });
    },
    schedule: h,
    /**
     * Use this method to set a custom notify function.
     * This can be used to for example wrap notifications with `React.act` while running tests.
     */
    setNotifyFunction: (i) => {
      r = i;
    },
    /**
     * Use this method to set a custom function to batch notifications together into a single tick.
     * By default React Query will use the batch function provided by ReactDOM or React Native.
     */
    setBatchNotifyFunction: (i) => {
      n = i;
    },
    setScheduler: (i) => {
      l = i;
    }
  };
}
var Te = as(), ne, J, le, ct, rs = (ct = class extends Se {
  constructor() {
    super();
    A(this, ne, !0);
    A(this, J);
    A(this, le);
    C(this, le, (t) => {
      if (typeof window < "u" && window.addEventListener) {
        const r = () => t(!0), n = () => t(!1);
        return window.addEventListener("online", r, !1), window.addEventListener("offline", n, !1), () => {
          window.removeEventListener("online", r), window.removeEventListener("offline", n);
        };
      }
    });
  }
  onSubscribe() {
    m(this, J) || this.setEventListener(m(this, le));
  }
  onUnsubscribe() {
    var t;
    this.hasListeners() || ((t = m(this, J)) == null || t.call(this), C(this, J, void 0));
  }
  setEventListener(t) {
    var r;
    C(this, le, t), (r = m(this, J)) == null || r.call(this), C(this, J, t(this.setOnline.bind(this)));
  }
  setOnline(t) {
    m(this, ne) !== t && (C(this, ne, t), this.listeners.forEach((n) => {
      n(t);
    }));
  }
  isOnline() {
    return m(this, ne);
  }
}, ne = new WeakMap(), J = new WeakMap(), le = new WeakMap(), ct), ns = new rs();
function ls(s) {
  return (s ?? "online") === "online" ? ns.isOnline() : !0;
}
function is(s, t) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: ls(t.networkMode) ? "fetching" : "paused",
    ...s === void 0 && {
      error: null,
      status: "pending"
    }
  };
}
var $, T, be, M, te, ie, z, K, ge, oe, ce, se, ae, Z, de, E, ue, ke, Ie, _e, Le, Me, je, $e, bt, dt, os = (dt = class extends Se {
  constructor(t, r) {
    super();
    A(this, E);
    A(this, $);
    A(this, T);
    A(this, be);
    A(this, M);
    A(this, te);
    A(this, ie);
    A(this, z);
    A(this, K);
    A(this, ge);
    A(this, oe);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    A(this, ce);
    A(this, se);
    A(this, ae);
    A(this, Z);
    A(this, de, /* @__PURE__ */ new Set());
    this.options = r, C(this, $, t), C(this, K, null), C(this, z, et()), this.bindMethods(), this.setOptions(r);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 && (m(this, T).addObserver(this), tt(m(this, T), this.options) ? D(this, E, ue).call(this) : this.updateResult(), D(this, E, Le).call(this));
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return Ue(
      m(this, T),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return Ue(
      m(this, T),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set(), D(this, E, Me).call(this), D(this, E, je).call(this), m(this, T).removeObserver(this);
  }
  setOptions(t) {
    const r = this.options, n = m(this, T);
    if (this.options = m(this, $).defaultQueryOptions(t), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof B(this.options.enabled, m(this, T)) != "boolean")
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    D(this, E, $e).call(this), m(this, T).setOptions(this.options), r._defaulted && !Ce(this.options, r) && m(this, $).getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: m(this, T),
      observer: this
    });
    const l = this.hasListeners();
    l && st(
      m(this, T),
      n,
      this.options,
      r
    ) && D(this, E, ue).call(this), this.updateResult(), l && (m(this, T) !== n || B(this.options.enabled, m(this, T)) !== B(r.enabled, m(this, T)) || pe(this.options.staleTime, m(this, T)) !== pe(r.staleTime, m(this, T))) && D(this, E, ke).call(this);
    const h = D(this, E, Ie).call(this);
    l && (m(this, T) !== n || B(this.options.enabled, m(this, T)) !== B(r.enabled, m(this, T)) || h !== m(this, Z)) && D(this, E, _e).call(this, h);
  }
  getOptimisticResult(t) {
    const r = m(this, $).getQueryCache().build(m(this, $), t), n = this.createResult(r, t);
    return ds(this, n) && (C(this, M, n), C(this, ie, this.options), C(this, te, m(this, T).state)), n;
  }
  getCurrentResult() {
    return m(this, M);
  }
  trackResult(t, r) {
    return new Proxy(t, {
      get: (n, l) => (this.trackProp(l), r == null || r(l), l === "promise" && (this.trackProp("data"), !this.options.experimental_prefetchInRender && m(this, z).status === "pending" && m(this, z).reject(
        new Error(
          "experimental_prefetchInRender feature flag is not enabled"
        )
      )), Reflect.get(n, l))
    });
  }
  trackProp(t) {
    m(this, de).add(t);
  }
  getCurrentQuery() {
    return m(this, T);
  }
  refetch({ ...t } = {}) {
    return this.fetch({
      ...t
    });
  }
  fetchOptimistic(t) {
    const r = m(this, $).defaultQueryOptions(t), n = m(this, $).getQueryCache().build(m(this, $), r);
    return n.fetch().then(() => this.createResult(n, r));
  }
  fetch(t) {
    return D(this, E, ue).call(this, {
      ...t,
      cancelRefetch: t.cancelRefetch ?? !0
    }).then(() => (this.updateResult(), m(this, M)));
  }
  createResult(t, r) {
    var q;
    const n = m(this, T), l = this.options, h = m(this, M), o = m(this, te), i = m(this, ie), c = t !== n ? t.state : m(this, be), { state: d } = t;
    let b = { ...d }, g = !1, f;
    if (r._optimisticResults) {
      const j = this.hasListeners(), he = !j && tt(t, r), fe = j && st(t, n, r, l);
      (he || fe) && (b = {
        ...b,
        ...is(d.data, t.options)
      }), r._optimisticResults === "isRestoring" && (b.fetchStatus = "idle");
    }
    let { error: y, errorUpdatedAt: w, status: v } = b;
    f = b.data;
    let p = !1;
    if (r.placeholderData !== void 0 && f === void 0 && v === "pending") {
      let j;
      h != null && h.isPlaceholderData && r.placeholderData === (i == null ? void 0 : i.placeholderData) ? (j = h.data, p = !0) : j = typeof r.placeholderData == "function" ? r.placeholderData(
        (q = m(this, ce)) == null ? void 0 : q.state.data,
        m(this, ce)
      ) : r.placeholderData, j !== void 0 && (v = "success", f = Xe(
        h == null ? void 0 : h.data,
        j,
        r
      ), g = !0);
    }
    if (r.select && f !== void 0 && !p)
      if (h && f === (o == null ? void 0 : o.data) && r.select === m(this, ge))
        f = m(this, oe);
      else
        try {
          C(this, ge, r.select), f = r.select(f), f = Xe(h == null ? void 0 : h.data, f, r), C(this, oe, f), C(this, K, null);
        } catch (j) {
          C(this, K, j);
        }
    m(this, K) && (y = m(this, K), f = m(this, oe), w = Date.now(), v = "error");
    const S = b.fetchStatus === "fetching", O = v === "pending", N = v === "error", x = O && S, R = f !== void 0, L = {
      status: v,
      fetchStatus: b.fetchStatus,
      isPending: O,
      isSuccess: v === "success",
      isError: N,
      isInitialLoading: x,
      isLoading: x,
      data: f,
      dataUpdatedAt: b.dataUpdatedAt,
      error: y,
      errorUpdatedAt: w,
      failureCount: b.fetchFailureCount,
      failureReason: b.fetchFailureReason,
      errorUpdateCount: b.errorUpdateCount,
      isFetched: t.isFetched(),
      isFetchedAfterMount: b.dataUpdateCount > c.dataUpdateCount || b.errorUpdateCount > c.errorUpdateCount,
      isFetching: S,
      isRefetching: S && !O,
      isLoadingError: N && !R,
      isPaused: b.fetchStatus === "paused",
      isPlaceholderData: g,
      isRefetchError: N && R,
      isStale: Ge(t, r),
      refetch: this.refetch,
      promise: m(this, z),
      isEnabled: B(r.enabled, t) !== !1
    };
    if (this.options.experimental_prefetchInRender) {
      const j = L.data !== void 0, he = L.status === "error" && !j, fe = (Ne) => {
        he ? Ne.reject(L.error) : j && Ne.resolve(L.data);
      }, We = () => {
        const Ne = C(this, z, L.promise = et());
        fe(Ne);
      }, ve = m(this, z);
      switch (ve.status) {
        case "pending":
          t.queryHash === n.queryHash && fe(ve);
          break;
        case "fulfilled":
          (he || L.data !== ve.value) && We();
          break;
        case "rejected":
          (!he || L.error !== ve.reason) && We();
          break;
      }
    }
    return L;
  }
  updateResult() {
    const t = m(this, M), r = this.createResult(m(this, T), this.options);
    if (C(this, te, m(this, T).state), C(this, ie, this.options), m(this, te).data !== void 0 && C(this, ce, m(this, T)), Ce(r, t))
      return;
    C(this, M, r);
    const n = () => {
      if (!t)
        return !0;
      const { notifyOnChangeProps: l } = this.options, h = typeof l == "function" ? l() : l;
      if (h === "all" || !h && !m(this, de).size)
        return !0;
      const o = new Set(
        h ?? m(this, de)
      );
      return this.options.throwOnError && o.add("error"), Object.keys(m(this, M)).some((i) => {
        const u = i;
        return m(this, M)[u] !== t[u] && o.has(u);
      });
    };
    D(this, E, bt).call(this, { listeners: n() });
  }
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && D(this, E, Le).call(this);
  }
}, $ = new WeakMap(), T = new WeakMap(), be = new WeakMap(), M = new WeakMap(), te = new WeakMap(), ie = new WeakMap(), z = new WeakMap(), K = new WeakMap(), ge = new WeakMap(), oe = new WeakMap(), ce = new WeakMap(), se = new WeakMap(), ae = new WeakMap(), Z = new WeakMap(), de = new WeakMap(), E = new WeakSet(), ue = function(t) {
  D(this, E, $e).call(this);
  let r = m(this, T).fetch(
    this.options,
    t
  );
  return t != null && t.throwOnError || (r = r.catch(we)), r;
}, ke = function() {
  D(this, E, Me).call(this);
  const t = pe(
    this.options.staleTime,
    m(this, T)
  );
  if (Pe.isServer() || m(this, M).isStale || !Qe(t))
    return;
  const n = es(m(this, M).dataUpdatedAt, t) + 1;
  C(this, se, xe.setTimeout(() => {
    m(this, M).isStale || this.updateResult();
  }, n));
}, Ie = function() {
  return (typeof this.options.refetchInterval == "function" ? this.options.refetchInterval(m(this, T)) : this.options.refetchInterval) ?? !1;
}, _e = function(t) {
  D(this, E, je).call(this), C(this, Z, t), !(Pe.isServer() || B(this.options.enabled, m(this, T)) === !1 || !Qe(m(this, Z)) || m(this, Z) === 0) && C(this, ae, xe.setInterval(() => {
    (this.options.refetchIntervalInBackground || Qt.isFocused()) && D(this, E, ue).call(this);
  }, m(this, Z)));
}, Le = function() {
  D(this, E, ke).call(this), D(this, E, _e).call(this, D(this, E, Ie).call(this));
}, Me = function() {
  m(this, se) && (xe.clearTimeout(m(this, se)), C(this, se, void 0));
}, je = function() {
  m(this, ae) && (xe.clearInterval(m(this, ae)), C(this, ae, void 0));
}, $e = function() {
  const t = m(this, $).getQueryCache().build(m(this, $), this.options);
  if (t === m(this, T))
    return;
  const r = m(this, T);
  C(this, T, t), C(this, be, t.state), this.hasListeners() && (r == null || r.removeObserver(this), t.addObserver(this));
}, bt = function(t) {
  Te.batch(() => {
    t.listeners && this.listeners.forEach((r) => {
      r(m(this, M));
    }), m(this, $).getQueryCache().notify({
      query: m(this, T),
      type: "observerResultsUpdated"
    });
  });
}, dt);
function cs(s, t) {
  return B(t.enabled, s) !== !1 && s.state.data === void 0 && !(s.state.status === "error" && t.retryOnMount === !1);
}
function tt(s, t) {
  return cs(s, t) || s.state.data !== void 0 && Ue(s, t, t.refetchOnMount);
}
function Ue(s, t, r) {
  if (B(t.enabled, s) !== !1 && pe(t.staleTime, s) !== "static") {
    const n = typeof r == "function" ? r(s) : r;
    return n === "always" || n !== !1 && Ge(s, t);
  }
  return !1;
}
function st(s, t, r, n) {
  return (s !== t || B(n.enabled, s) === !1) && (!r.suspense || s.state.status !== "error") && Ge(s, r);
}
function Ge(s, t) {
  return B(t.enabled, s) !== !1 && s.isStaleByTime(pe(t.staleTime, s));
}
function ds(s, t) {
  return !Ce(s.getCurrentResult(), t);
}
function hs() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0
  };
}
var G, X, U, V, W, ye, Fe, ht, us = (ht = class extends Se {
  constructor(t, r) {
    super();
    A(this, W);
    A(this, G);
    A(this, X);
    A(this, U);
    A(this, V);
    C(this, G, t), this.setOptions(r), this.bindMethods(), D(this, W, ye).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
  }
  setOptions(t) {
    var n;
    const r = this.options;
    this.options = m(this, G).defaultMutationOptions(t), Ce(this.options, r) || m(this, G).getMutationCache().notify({
      type: "observerOptionsUpdated",
      mutation: m(this, U),
      observer: this
    }), r != null && r.mutationKey && this.options.mutationKey && Je(r.mutationKey) !== Je(this.options.mutationKey) ? this.reset() : ((n = m(this, U)) == null ? void 0 : n.state.status) === "pending" && m(this, U).setOptions(this.options);
  }
  onUnsubscribe() {
    var t;
    this.hasListeners() || (t = m(this, U)) == null || t.removeObserver(this);
  }
  onMutationUpdate(t) {
    D(this, W, ye).call(this), D(this, W, Fe).call(this, t);
  }
  getCurrentResult() {
    return m(this, X);
  }
  reset() {
    var t;
    (t = m(this, U)) == null || t.removeObserver(this), C(this, U, void 0), D(this, W, ye).call(this), D(this, W, Fe).call(this);
  }
  mutate(t, r) {
    var n;
    return C(this, V, r), (n = m(this, U)) == null || n.removeObserver(this), C(this, U, m(this, G).getMutationCache().build(m(this, G), this.options)), m(this, U).addObserver(this), m(this, U).execute(t);
  }
}, G = new WeakMap(), X = new WeakMap(), U = new WeakMap(), V = new WeakMap(), W = new WeakSet(), ye = function() {
  var r;
  const t = ((r = m(this, U)) == null ? void 0 : r.state) ?? hs();
  C(this, X, {
    ...t,
    isPending: t.status === "pending",
    isSuccess: t.status === "success",
    isError: t.status === "error",
    isIdle: t.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, Fe = function(t) {
  Te.batch(() => {
    var r, n, l, h, o, i, u, c;
    if (m(this, V) && this.hasListeners()) {
      const d = m(this, X).variables, b = m(this, X).context, g = {
        client: m(this, G),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((t == null ? void 0 : t.type) === "success") {
        try {
          (n = (r = m(this, V)).onSuccess) == null || n.call(
            r,
            t.data,
            d,
            b,
            g
          );
        } catch (f) {
          Promise.reject(f);
        }
        try {
          (h = (l = m(this, V)).onSettled) == null || h.call(
            l,
            t.data,
            null,
            d,
            b,
            g
          );
        } catch (f) {
          Promise.reject(f);
        }
      } else if ((t == null ? void 0 : t.type) === "error") {
        try {
          (i = (o = m(this, V)).onError) == null || i.call(
            o,
            t.error,
            d,
            b,
            g
          );
        } catch (f) {
          Promise.reject(f);
        }
        try {
          (c = (u = m(this, V)).onSettled) == null || c.call(
            u,
            void 0,
            t.error,
            d,
            b,
            g
          );
        } catch (f) {
          Promise.reject(f);
        }
      }
    }
    this.listeners.forEach((d) => {
      d(m(this, X));
    });
  });
}, ht), ms = _.createContext(
  void 0
), Ve = (s) => {
  const t = _.useContext(ms);
  if (!t)
    throw new Error("No QueryClient set, use QueryClientProvider to set one");
  return t;
}, gt = _.createContext(!1), ps = () => _.useContext(gt);
gt.Provider;
function bs() {
  let s = !1;
  return {
    clearReset: () => {
      s = !1;
    },
    reset: () => {
      s = !0;
    },
    isReset: () => s
  };
}
var gs = _.createContext(bs()), fs = () => _.useContext(gs), vs = (s, t, r) => {
  const n = r != null && r.state.error && typeof s.throwOnError == "function" ? ze(s.throwOnError, [r.state.error, r]) : s.throwOnError;
  (s.suspense || s.experimental_prefetchInRender || n) && (t.isReset() || (s.retryOnMount = !1));
}, Ns = (s) => {
  _.useEffect(() => {
    s.clearReset();
  }, [s]);
}, xs = ({
  result: s,
  errorResetBoundary: t,
  throwOnError: r,
  query: n,
  suspense: l
}) => s.isError && !t.isReset() && !s.isFetching && n && (l && s.data === void 0 || ze(r, [s.error, n])), ys = (s) => {
  if (s.suspense) {
    const r = (l) => l === "static" ? l : Math.max(l ?? 1e3, 1e3), n = s.staleTime;
    s.staleTime = typeof n == "function" ? (...l) => r(n(...l)) : r(n), typeof s.gcTime == "number" && (s.gcTime = Math.max(
      s.gcTime,
      1e3
    ));
  }
}, ws = (s, t) => s.isLoading && s.isFetching && !t, Cs = (s, t) => (s == null ? void 0 : s.suspense) && t.isPending, at = (s, t, r) => t.fetchOptimistic(s).catch(() => {
  r.clearReset();
});
function Ss(s, t, r) {
  var g, f, y, w;
  const n = ps(), l = fs(), h = Ve(), o = h.defaultQueryOptions(s);
  (f = (g = h.getDefaultOptions().queries) == null ? void 0 : g._experimental_beforeQuery) == null || f.call(
    g,
    o
  );
  const i = h.getQueryCache().get(o.queryHash);
  o._optimisticResults = n ? "isRestoring" : "optimistic", ys(o), vs(o, l, i), Ns(l);
  const u = !h.getQueryCache().get(o.queryHash), [c] = _.useState(
    () => new t(
      h,
      o
    )
  ), d = c.getOptimisticResult(o), b = !n && s.subscribed !== !1;
  if (_.useSyncExternalStore(
    _.useCallback(
      (v) => {
        const p = b ? c.subscribe(Te.batchCalls(v)) : we;
        return c.updateResult(), p;
      },
      [c, b]
    ),
    () => c.getCurrentResult(),
    () => c.getCurrentResult()
  ), _.useEffect(() => {
    c.setOptions(o);
  }, [o, c]), Cs(o, d))
    throw at(o, c, l);
  if (xs({
    result: d,
    errorResetBoundary: l,
    throwOnError: o.throwOnError,
    query: i,
    suspense: o.suspense
  }))
    throw d.error;
  if ((w = (y = h.getDefaultOptions().queries) == null ? void 0 : y._experimental_afterQuery) == null || w.call(
    y,
    o,
    d
  ), o.experimental_prefetchInRender && !Pe.isServer() && ws(d, n)) {
    const v = u ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      at(o, c, l)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      i == null ? void 0 : i.promise
    );
    v == null || v.catch(we).finally(() => {
      c.updateResult();
    });
  }
  return o.notifyOnChangeProps ? d : c.trackResult(d);
}
function Ts(s, t) {
  return Ss(s, os);
}
function As(s, t) {
  const r = Ve(), [n] = _.useState(
    () => new us(
      r,
      s
    )
  );
  _.useEffect(() => {
    n.setOptions(s);
  }, [n, s]);
  const l = _.useSyncExternalStore(
    _.useCallback(
      (o) => n.subscribe(Te.batchCalls(o)),
      [n]
    ),
    () => n.getCurrentResult(),
    () => n.getCurrentResult()
  ), h = _.useCallback(
    (o, i) => {
      n.mutate(o, i).catch(we);
    },
    [n]
  );
  if (l.error && ze(n.options.throwOnError, [l.error]))
    throw l.error;
  return { ...l, mutate: h, mutateAsync: l.mutate };
}
const ft = "/api/rules", vt = () => {
  var s;
  try {
    const t = localStorage.getItem("auth-storage");
    if (t) {
      const r = JSON.parse(t);
      return ((s = r == null ? void 0 : r.state) == null ? void 0 : s.token) || "";
    }
  } catch (t) {
    console.error("Failed to parse auth token", t);
  }
  return "";
}, Es = (s, t, r, n) => Ts({
  queryKey: ["rule", s, t, r, n],
  queryFn: async () => {
    if (!s || !t || !r || !n) return null;
    const l = await fetch(`${ft}/${s}/${t}/${r}?rulesetId=${n}`, {
      headers: {
        Authorization: `Bearer ${vt()}`
      }
    });
    if (!l.ok) {
      if (l.status === 404) return null;
      throw new Error(`Failed to fetch rule: ${l.statusText}`);
    }
    return l.json();
  },
  enabled: !!(s && t && r && n)
}), Rs = () => {
  const s = Ve();
  return As({
    mutationFn: async (t) => {
      const r = await fetch(ft, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${vt()}`
        },
        body: JSON.stringify(t)
      });
      if (!r.ok)
        throw new Error(`Failed to save rule: ${r.statusText}`);
      return r.json();
    },
    onSuccess: (t, r) => {
      s.invalidateQueries({
        queryKey: ["rule", r.ruleType, r.className, r.ruleName, r.rulesetId]
      });
    }
  });
}, F = ({ ruleType: s, defaultPayload: t, renderUI: r }) => {
  const { className: n, ruleName: l } = mt(), [h] = Tt(), o = h.get("rulesetId") || "Default:01-01-01", { data: i, isLoading: u, error: c } = Es(s, n, l, o), d = Rs(), [b, g] = k(t);
  Be(() => {
    i && i.content && g(i.content);
  }, [i]);
  const f = () => {
    d.mutate({
      rulesetId: o,
      className: n,
      ruleName: l,
      ruleType: s,
      content: b,
      tenantId: "default-tenant"
      // Can optionally be pulled from useAuthStore
    });
  };
  return u ? /* @__PURE__ */ e("div", { className: "flex items-center justify-center w-full h-full bg-slate-50", children: /* @__PURE__ */ a("div", { className: "text-lg font-medium text-slate-400 animate-pulse", children: [
    "Loading ",
    s,
    " Designer..."
  ] }) }) : c ? /* @__PURE__ */ e("div", { className: "flex items-center justify-center w-full h-full bg-slate-50", children: /* @__PURE__ */ a("div", { className: "text-red-500 bg-red-50 px-6 py-4 rounded-lg border border-red-200", children: [
    /* @__PURE__ */ e("h3", { className: "font-bold", children: "Failed to load rule" }),
    /* @__PURE__ */ e("p", { children: c.message })
  ] }) }) : /* @__PURE__ */ a("div", { className: "flex flex-col h-full bg-slate-50 overflow-hidden", children: [
    /* @__PURE__ */ a("header", { className: "flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shadow-sm z-10 shrink-0", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ e("span", { style: { backgroundColor: "#ebf4ff", color: "#1e40af" }, className: "px-3 py-1 text-xs font-bold rounded-full", children: s }),
        /* @__PURE__ */ a("h2", { className: "text-xl font-bold text-slate-800 tracking-tight", children: [
          n,
          " • ",
          l
        ] }),
        !i && /* @__PURE__ */ e("span", { className: "text-sm font-semibold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded border border-emerald-100", children: "Draft" }),
        d.isSuccess && !d.isPending && /* @__PURE__ */ e("span", { className: "text-sm font-semibold text-green-600 transition-opacity", children: "✓ Saved" })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e("span", { className: "text-xs font-semibold text-slate-400 uppercase tracking-wider", children: "Ruleset" }),
          /* @__PURE__ */ e("span", { className: "text-sm font-mono text-slate-700 font-medium bg-slate-100 px-2 py-1 rounded", children: o })
        ] }),
        /* @__PURE__ */ e(
          "button",
          {
            "data-testid": "save-button",
            onClick: f,
            disabled: d.isPending,
            style: { backgroundColor: "#2563eb" },
            className: "px-5 py-2 text-sm font-semibold text-white transition-opacity rounded-md hover:opacity-90 disabled:opacity-50 shadow-sm",
            children: d.isPending ? "Saving..." : "Save"
          }
        ),
        /* @__PURE__ */ e("button", { className: "p-2 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100", children: /* @__PURE__ */ a("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
          /* @__PURE__ */ e("circle", { cx: "12", cy: "12", r: "1" }),
          /* @__PURE__ */ e("circle", { cx: "12", cy: "5", r: "1" }),
          /* @__PURE__ */ e("circle", { cx: "12", cy: "19", r: "1" })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ e("main", { className: "flex-1 overflow-auto relative", children: r(b, g) })
  ] });
}, Ds = {
  startNode: "Start",
  nodes: [
    { id: "Start", type: "START", next: "Assignment_1", label: "Begin Process" },
    { id: "Assignment_1", type: "ASSIGNMENT", next: "End", label: "Review Application", routeTo: "Workbasket:Underwriting", flowAction: "ApproveReject" },
    { id: "End", type: "END", label: "Resolve" }
  ]
}, Os = ({ payload: s, setPayload: t }) => {
  const { nodes: r = [] } = s, n = (i) => {
    const u = `${i}_${Date.now()}`, c = {
      id: u,
      type: i,
      label: `New ${i}`,
      next: "End"
    }, d = [...r], b = d.findIndex((g) => g.type === "END");
    b > 0 ? (d[b - 1].next = u, d.splice(b, 0, c)) : d.push(c), t({ ...s, nodes: d });
  }, l = (i, u, c) => {
    const d = r.map((b) => b.id === i ? { ...b, [u]: c } : b);
    t({ ...s, nodes: d });
  }, h = (i) => {
    t({ ...s, nodes: r.filter((u) => u.id !== i) });
  }, o = (i) => {
    switch (i) {
      case "START":
        return "🟢";
      case "END":
        return "🔴";
      case "ASSIGNMENT":
        return "👤";
      case "SUBPROCESS":
        return "🔄";
      case "UTILITY":
        return "⚙️";
      case "DECISION":
        return "🔶";
      default:
        return "🟦";
    }
  };
  return /* @__PURE__ */ a("div", { className: "flex h-full bg-slate-50", children: [
    /* @__PURE__ */ a("aside", { "data-testid": "shape-palette", className: "w-64 bg-white border-r border-slate-200 p-4 shrink-0 shadow-sm flex flex-col gap-3 overflow-y-auto", children: [
      /* @__PURE__ */ e("h3", { className: "text-xs font-bold text-slate-400 uppercase tracking-wider mb-2", children: "Flow Shapes" }),
      /* @__PURE__ */ a("button", { onClick: () => n("ASSIGNMENT"), className: "flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition", children: [
        /* @__PURE__ */ e("span", { className: "text-xl", children: "👤" }),
        " Assignment (User Task)"
      ] }),
      /* @__PURE__ */ a("button", { onClick: () => n("UTILITY"), className: "flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition", children: [
        /* @__PURE__ */ e("span", { className: "text-xl", children: "⚙️" }),
        " Utility (System Task)"
      ] }),
      /* @__PURE__ */ a("button", { onClick: () => n("DECISION"), className: "flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition", children: [
        /* @__PURE__ */ e("span", { className: "text-xl", children: "🔶" }),
        " Decision Gateway"
      ] }),
      /* @__PURE__ */ a("button", { onClick: () => n("SUBPROCESS"), className: "flex items-center gap-3 p-3 border border-slate-200 hover:border-blue-400 hover:bg-blue-50 rounded bg-white shadow-sm text-sm font-medium text-slate-700 transition", children: [
        /* @__PURE__ */ e("span", { className: "text-xl", children: "🔄" }),
        " Subprocessor"
      ] })
    ] }),
    /* @__PURE__ */ e("main", { "data-testid": "flow-canvas", className: "flex-1 p-8 overflow-auto bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAiIGhlaWdodD0iMjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9IiNlMmU4ZjAiLz48L3N2Zz4=')]", children: /* @__PURE__ */ e("div", { className: "max-w-2xl mx-auto flex flex-col items-center", children: r.map((i, u) => /* @__PURE__ */ a(wt.Fragment, { children: [
      /* @__PURE__ */ a("div", { className: "w-full bg-white border border-slate-200 shadow-md rounded-xl p-5 relative group hover:border-blue-400 transition-colors", children: [
        i.type !== "START" && i.type !== "END" && /* @__PURE__ */ e(
          "button",
          {
            onClick: () => h(i.id),
            className: "absolute -top-3 -right-3 bg-red-100 text-red-600 rounded-full w-8 h-8 flex items-center justify-center opacity-0 group-hover:opacity-100 transition shadow hover:bg-red-500 hover:text-white",
            children: "×"
          }
        ),
        /* @__PURE__ */ a("div", { className: "flex gap-4", children: [
          /* @__PURE__ */ a("div", { className: "flex flex-col items-center justify-center bg-slate-50 w-16 h-16 rounded-lg border border-slate-200 shrink-0", children: [
            /* @__PURE__ */ e("span", { className: "text-2xl", children: o(i.type) }),
            /* @__PURE__ */ e("span", { className: "text-[9px] font-bold text-slate-400 mt-1 uppercase", children: i.type })
          ] }),
          /* @__PURE__ */ a("div", { className: "flex-1 flex flex-col gap-3", children: [
            /* @__PURE__ */ a("div", { className: "flex gap-4", children: [
              /* @__PURE__ */ a("div", { className: "flex-1 flex flex-col gap-1", children: [
                /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-500", children: "Shape Name (Label)" }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    value: i.label,
                    onChange: (c) => l(i.id, "label", c.target.value),
                    readOnly: i.type === "START" || i.type === "END",
                    className: "border border-slate-300 rounded px-3 py-1.5 text-sm font-bold text-slate-800 read-only:bg-slate-50 read-only:text-slate-500"
                  }
                )
              ] }),
              /* @__PURE__ */ a("div", { className: "flex-1 flex flex-col gap-1", children: [
                /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-500", children: "Shape ID (Internal)" }),
                /* @__PURE__ */ e("input", { value: i.id, readOnly: !0, className: "border border-slate-200 rounded px-3 py-1.5 text-sm font-mono text-slate-400 bg-slate-50" })
              ] })
            ] }),
            i.type === "ASSIGNMENT" && /* @__PURE__ */ a("div", { className: "flex gap-4 p-3 bg-blue-50/50 rounded-lg border border-blue-100 mt-2", children: [
              /* @__PURE__ */ a("div", { className: "flex-1 flex flex-col gap-1", children: [
                /* @__PURE__ */ e("label", { className: "text-[10px] font-bold text-blue-600 uppercase tracking-wide", children: "Route To (Operator/Workbasket)" }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    value: i.routeTo || "",
                    onChange: (c) => l(i.id, "routeTo", c.target.value),
                    className: "border border-blue-200 rounded px-2 py-1 text-sm bg-white",
                    placeholder: "e.g. Workqueue:Underwriting"
                  }
                )
              ] }),
              /* @__PURE__ */ a("div", { className: "flex-1 flex flex-col gap-1", children: [
                /* @__PURE__ */ e("label", { className: "text-[10px] font-bold text-blue-600 uppercase tracking-wide", children: "Flow Action (Connector UI)" }),
                /* @__PURE__ */ e(
                  "input",
                  {
                    value: i.flowAction || "",
                    onChange: (c) => l(i.id, "flowAction", c.target.value),
                    className: "border border-blue-200 rounded px-2 py-1 text-sm bg-white",
                    placeholder: "e.g. ApproveReject"
                  }
                )
              ] })
            ] }),
            i.type === "UTILITY" && /* @__PURE__ */ a("div", { className: "flex flex-col gap-1 p-3 bg-purple-50/50 rounded-lg border border-purple-100 mt-2", children: [
              /* @__PURE__ */ e("label", { className: "text-[10px] font-bold text-purple-600 uppercase tracking-wide", children: "Rule-Obj-Activity (Automation)" }),
              /* @__PURE__ */ e(
                "input",
                {
                  value: i.activity || "",
                  onChange: (c) => l(i.id, "activity", c.target.value),
                  className: "border border-purple-200 rounded px-2 py-1 text-sm bg-white",
                  placeholder: "e.g. CallCreditScoringAPI"
                }
              )
            ] })
          ] })
        ] })
      ] }),
      i.next && u < r.length - 1 && /* @__PURE__ */ a("div", { className: "flex flex-col items-center my-2 group w-full", children: [
        /* @__PURE__ */ e("div", { className: "w-0.5 h-6 bg-slate-300 group-hover:bg-blue-400 transition-colors" }),
        /* @__PURE__ */ e("svg", { className: "w-4 h-4 text-slate-300 group-hover:text-blue-400 transition-colors -mt-1", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "3", d: "M19 14l-7 7m0 0l-7-7m7 7V3" }) }),
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2 mt-1", children: [
          /* @__PURE__ */ e("span", { className: "text-[10px] font-bold text-slate-400 uppercase tracking-wider", children: "Next Shape:" }),
          /* @__PURE__ */ a(
            "select",
            {
              value: i.next,
              onChange: (c) => l(i.id, "next", c.target.value),
              className: "text-xs border-b border-slate-300 bg-transparent text-blue-600 font-mono outline-none focus:border-blue-500",
              children: [
                r.filter((c) => c.id !== i.id && c.type !== "START").map((c) => /* @__PURE__ */ e("option", { value: c.id, children: c.id }, c.id)),
                /* @__PURE__ */ e("option", { value: "", children: "None (Stop)" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "w-0.5 h-6 bg-slate-300 group-hover:bg-blue-400 transition-colors mt-1" })
      ] })
    ] }, i.id)) }) })
  ] });
}, Ps = () => /* @__PURE__ */ e("div", { "data-testid": "flow-designer-container", style: { height: "100%" }, children: /* @__PURE__ */ e(
  F,
  {
    ruleType: "Rule-Obj-Flow",
    defaultPayload: Ds,
    renderUI: (s, t) => /* @__PURE__ */ e(Os, { payload: s, setPayload: t })
  }
) }), ks = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ps
}, Symbol.toStringTag, { value: "Module" })), Is = {
  conditions: [
    { id: "c1", label: "Credit Score", property: "Customer.CreditScore", operator: ">=" },
    { id: "c2", label: "Monthly Income", property: "Customer.Income", operator: ">" }
  ],
  results: [
    { id: "r1", label: "Approval Status", property: "Loan.Status" },
    { id: "r2", label: "Interest Rate", property: "Loan.Rate" }
  ],
  rows: [
    { id: "row1", conditionValues: ["700", "5000"], resultValues: ["Approved", "4.5%"] },
    { id: "row2", conditionValues: ["600", "3000"], resultValues: ["Review", "5.5%"] },
    { id: "row3", conditionValues: ["< 600", "-"], resultValues: ["Rejected", "-"] }
  ]
}, _s = ({ payload: s, setPayload: t }) => {
  const { conditions: r = [], results: n = [], rows: l = [] } = s, h = (o, i, u, c) => {
    const d = [...l];
    d[o][i][u] = c, t({ ...s, rows: d });
  };
  return /* @__PURE__ */ a("div", { className: "decision-table-container glass h-full flex flex-col", "data-testid": "decision-table-designer-form", children: [
    /* @__PURE__ */ a("header", { className: "designer-toolbar flex items-center justify-between p-4 bg-slate-100 border-b", children: [
      /* @__PURE__ */ a("div", { className: "tools flex gap-2", children: [
        /* @__PURE__ */ e("button", { className: "tool-btn bg-white border border-slate-300 px-3 py-1 rounded shadow-sm text-sm hover:bg-slate-50", "data-testid": "add-condition-button", children: "+ Add Condition" }),
        /* @__PURE__ */ e("button", { className: "tool-btn bg-white border border-slate-300 px-3 py-1 rounded shadow-sm text-sm hover:bg-slate-50", children: "+ Add Result" }),
        /* @__PURE__ */ e("button", { className: "tool-btn bg-white border border-slate-300 px-3 py-1 rounded shadow-sm text-sm hover:bg-slate-50", "data-testid": "add-row-button", onClick: () => {
          const o = {
            id: `row${Date.now()}`,
            conditionValues: Array(r.length).fill(""),
            resultValues: Array(n.length).fill("")
          };
          t({ ...s, rows: [...l, o] });
        }, children: "+ Add Row" })
      ] }),
      /* @__PURE__ */ e("button", { className: "tool-btn highlight bg-purple-600 text-white px-4 py-1.5 rounded shadow text-sm font-medium hover:bg-purple-700", children: "Test Logic Evaluator" })
    ] }),
    /* @__PURE__ */ e("div", { className: "table-workspace flex-1 overflow-auto p-6 bg-slate-50", children: /* @__PURE__ */ e("div", { className: "decision-grid-wrapper bg-white shadow-sm border border-slate-200 rounded-lg overflow-hidden inline-block min-w-full", children: /* @__PURE__ */ a("table", { className: "decision-grid w-full text-left border-collapse", "data-testid": "decision-table-grid", children: [
      /* @__PURE__ */ a("thead", { className: "bg-slate-100 border-b border-slate-200", children: [
        /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { rowSpan: "2", className: "p-3 border-r border-slate-200 text-center text-slate-500 font-semibold w-12", children: "#" }),
          /* @__PURE__ */ e("th", { colSpan: r.length, className: "p-2 border-r border-slate-200 text-center font-bold text-blue-800 bg-blue-50", children: "Conditions (IF)" }),
          /* @__PURE__ */ e("th", { colSpan: n.length, className: "p-2 border-r border-slate-200 text-center font-bold text-emerald-800 bg-emerald-50", children: "Actions (THEN)" }),
          /* @__PURE__ */ e("th", { rowSpan: "2", className: "p-3 text-center w-16" })
        ] }),
        /* @__PURE__ */ a("tr", { children: [
          r.map((o) => /* @__PURE__ */ e("th", { className: "p-2 border-r border-t border-slate-200 bg-white min-w-[150px]", children: /* @__PURE__ */ a("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-700", children: o.label }),
            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-500", children: o.property }),
            /* @__PURE__ */ e("span", { className: "text-xs font-mono text-blue-600 bg-blue-50 px-1 py-0.5 rounded w-max", children: o.operator })
          ] }) }, o.id)),
          n.map((o) => /* @__PURE__ */ e("th", { className: "p-2 border-r border-t border-slate-200 bg-white min-w-[150px]", children: /* @__PURE__ */ a("div", { className: "flex flex-col gap-1", children: [
            /* @__PURE__ */ e("span", { className: "text-xs font-bold text-slate-700", children: o.label }),
            /* @__PURE__ */ e("span", { className: "text-[10px] font-mono text-slate-500", children: o.property }),
            /* @__PURE__ */ e("span", { className: "text-xs text-emerald-600 bg-emerald-50 px-1 py-0.5 rounded w-max", children: "= Set" })
          ] }) }, o.id))
        ] })
      ] }),
      /* @__PURE__ */ e("tbody", { children: l.map((o, i) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50 border-b border-slate-100 last:border-0", children: [
        /* @__PURE__ */ e("td", { className: "p-2 border-r border-slate-200 text-center text-slate-400 font-mono text-sm", children: i + 1 }),
        o.conditionValues.map((u, c) => /* @__PURE__ */ e("td", { className: "p-0 border-r border-slate-200", children: /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            className: "w-full h-full p-3 bg-transparent border-0 focus:ring-2 focus:ring-blue-500 outline-none text-sm text-slate-700 font-mono",
            value: u,
            onChange: (d) => h(i, "conditionValues", c, d.target.value)
          }
        ) }, `c_${c}`)),
        o.resultValues.map((u, c) => /* @__PURE__ */ e("td", { className: "p-0 border-r border-slate-200 bg-emerald-50/30", children: /* @__PURE__ */ e(
          "input",
          {
            type: "text",
            className: "w-full h-full p-3 bg-transparent border-0 focus:ring-2 focus:ring-emerald-500 outline-none text-sm text-slate-700 font-bold",
            value: u,
            onChange: (d) => h(i, "resultValues", c, d.target.value)
          }
        ) }, `r_${c}`)),
        /* @__PURE__ */ e("td", { className: "p-2 text-center", children: /* @__PURE__ */ e(
          "button",
          {
            className: "text-slate-400 hover:text-red-500 transition-colors p-1",
            onClick: () => {
              const u = l.filter((c, d) => d !== i);
              t({ ...s, rows: u });
            },
            children: "🗑️"
          }
        ) })
      ] }, o.id)) })
    ] }) }) })
  ] });
}, Ls = () => /* @__PURE__ */ e(
  F,
  {
    ruleType: "Rule-Declare-DecisionTable",
    defaultPayload: Is,
    renderUI: (s, t) => /* @__PURE__ */ e(_s, { payload: s, setPayload: t })
  }
), Ms = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ls
}, Symbol.toStringTag, { value: "Module" })), js = {
  steps: [
    { stepNumber: 1, method: "Property-Set", parameters: {}, continueOnError: !1, label: "Set status" }
  ],
  parameters: [
    { name: "LoanId", direction: "IN", dataType: "TEXT", required: !0 }
  ]
}, $s = [
  "Property-Set",
  "Property-Remove",
  "Page-New",
  "Page-Remove",
  "Call-Activity",
  "Connect-REST",
  "Connect-SQL",
  "Log-Message"
], Us = ["IN", "OUT", "IN_OUT"], Fs = ["TEXT", "INTEGER", "DECIMAL", "BOOLEAN", "DATE", "DATETIME", "PAGE", "PAGE_LIST"], Hs = ({ payload: s, setPayload: t }) => {
  const { steps: r = [], parameters: n = [] } = s, l = (w, v, p) => {
    const S = r.map((O, N) => N === w ? { ...O, [v]: p } : O);
    t({ ...s, steps: S });
  }, h = () => {
    t({
      ...s,
      steps: [...r, {
        stepNumber: r.length + 1,
        method: "Property-Set",
        parameters: {},
        continueOnError: !1,
        label: ""
      }]
    });
  }, o = (w) => {
    t({
      ...s,
      steps: r.filter((v, p) => p !== w).map((v, p) => ({ ...v, stepNumber: p + 1 }))
    });
  }, i = (w, v, p) => {
    const S = n.map((O, N) => N === w ? { ...O, [v]: p } : O);
    t({ ...s, parameters: S });
  }, u = () => {
    t({
      ...s,
      parameters: [...n, { name: "", direction: "IN", dataType: "TEXT", required: !1 }]
    });
  }, c = (w) => {
    t({ ...s, parameters: n.filter((v, p) => p !== w) });
  }, d = "px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider", b = "px-3 py-1.5 border-t border-slate-100", g = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white", f = g, y = "px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50";
  return /* @__PURE__ */ a("div", { className: "p-6 space-y-6", "data-testid": "activity-designer-form", children: [
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Steps" }),
        /* @__PURE__ */ e("button", { "data-testid": "add-step-button", className: y, onClick: h, children: "+ Add Step" })
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": "steps-table", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: d, style: { width: 48 }, children: "#" }),
          /* @__PURE__ */ e("th", { className: d, children: "Method" }),
          /* @__PURE__ */ e("th", { className: d, children: "Parameters (JSON)" }),
          /* @__PURE__ */ e("th", { className: d, style: { width: 110 }, children: "Continue on Error" }),
          /* @__PURE__ */ e("th", { className: d, children: "Label" }),
          /* @__PURE__ */ e("th", { className: d, style: { width: 48 } })
        ] }) }),
        /* @__PURE__ */ a("tbody", { children: [
          r.map((w, v) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
            /* @__PURE__ */ e("td", { className: `${b} text-center text-slate-400 font-mono`, children: w.stepNumber }),
            /* @__PURE__ */ e("td", { className: b, children: /* @__PURE__ */ e("select", { className: f, value: w.method, onChange: (p) => l(v, "method", p.target.value), children: $s.map((p) => /* @__PURE__ */ e("option", { value: p, children: p }, p)) }) }),
            /* @__PURE__ */ e("td", { className: b, children: /* @__PURE__ */ e("input", { className: g, value: JSON.stringify(w.parameters), onChange: (p) => {
              try {
                l(v, "parameters", JSON.parse(p.target.value));
              } catch {
              }
            } }) }),
            /* @__PURE__ */ e("td", { className: `${b} text-center`, children: /* @__PURE__ */ e("input", { type: "checkbox", checked: w.continueOnError, onChange: (p) => l(v, "continueOnError", p.target.checked) }) }),
            /* @__PURE__ */ e("td", { className: b, children: /* @__PURE__ */ e("input", { className: g, value: w.label, onChange: (p) => l(v, "label", p.target.value) }) }),
            /* @__PURE__ */ e("td", { className: `${b} text-center`, children: /* @__PURE__ */ e("button", { className: "text-slate-400 hover:text-red-500", onClick: () => o(v), children: "✕" }) })
          ] }, v)),
          r.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 6, className: "p-4 text-center text-slate-400 text-sm", children: "No steps defined" }) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Parameters" }),
        /* @__PURE__ */ e("button", { "data-testid": "add-parameter-button", className: y, onClick: u, children: "+ Add Parameter" })
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": "parameters-table", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: d, children: "Name" }),
          /* @__PURE__ */ e("th", { className: d, style: { width: 130 }, children: "Direction" }),
          /* @__PURE__ */ e("th", { className: d, style: { width: 140 }, children: "DataType" }),
          /* @__PURE__ */ e("th", { className: d, style: { width: 80 }, children: "Required" }),
          /* @__PURE__ */ e("th", { className: d, style: { width: 48 } })
        ] }) }),
        /* @__PURE__ */ a("tbody", { children: [
          n.map((w, v) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
            /* @__PURE__ */ e("td", { className: b, children: /* @__PURE__ */ e("input", { className: g, value: w.name, onChange: (p) => i(v, "name", p.target.value) }) }),
            /* @__PURE__ */ e("td", { className: b, children: /* @__PURE__ */ e("select", { className: f, value: w.direction, onChange: (p) => i(v, "direction", p.target.value), children: Us.map((p) => /* @__PURE__ */ e("option", { value: p, children: p }, p)) }) }),
            /* @__PURE__ */ e("td", { className: b, children: /* @__PURE__ */ e("select", { className: f, value: w.dataType, onChange: (p) => i(v, "dataType", p.target.value), children: Fs.map((p) => /* @__PURE__ */ e("option", { value: p, children: p }, p)) }) }),
            /* @__PURE__ */ e("td", { className: `${b} text-center`, children: /* @__PURE__ */ e("input", { type: "checkbox", checked: w.required, onChange: (p) => i(v, "required", p.target.checked) }) }),
            /* @__PURE__ */ e("td", { className: `${b} text-center`, children: /* @__PURE__ */ e("button", { className: "text-slate-400 hover:text-red-500", onClick: () => c(v), children: "✕" }) })
          ] }, v)),
          n.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 5, className: "p-4 text-center text-slate-400 text-sm", children: "No parameters defined" }) })
        ] })
      ] }) })
    ] })
  ] });
};
function Bs() {
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: "Rule-Obj-Activity",
      defaultPayload: js,
      renderUI: (s, t) => /* @__PURE__ */ e(Hs, { payload: s, setPayload: t })
    }
  );
}
const zs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Bs
}, Symbol.toStringTag, { value: "Module" })), Gs = {
  targetPage: "pyWorkPage",
  actions: [
    { order: 1, type: "SET", target: ".Status", sourceType: "LITERAL", sourceValue: "Open" }
  ]
}, Vs = ["SET", "APPEND", "REMOVE", "APPLY_DATA_TRANSFORM"], Ws = ["LITERAL", "PROPERTY", "EXPRESSION"], qs = ({ payload: s, setPayload: t }) => {
  const { targetPage: r = "", actions: n = [] } = s, l = (g, f, y) => {
    const w = n.map((v, p) => p === g ? { ...v, [f]: y } : v);
    t({ ...s, actions: w });
  }, h = () => {
    t({
      ...s,
      actions: [...n, {
        order: n.length + 1,
        type: "SET",
        target: "",
        sourceType: "LITERAL",
        sourceValue: ""
      }]
    });
  }, o = (g) => {
    t({
      ...s,
      actions: n.filter((f, y) => y !== g).map((f, y) => ({ ...f, order: y + 1 }))
    });
  }, i = "px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider", u = "px-3 py-1.5 border-t border-slate-100", c = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white", d = c;
  return /* @__PURE__ */ a("div", { className: "p-6 space-y-6", "data-testid": "data-transform-designer-form", children: [
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ e("label", { className: "block text-sm font-bold text-slate-700 mb-1", children: "Target Page" }),
      /* @__PURE__ */ e(
        "input",
        {
          "data-testid": "target-page-input",
          className: `${c} max-w-sm`,
          value: r,
          onChange: (g) => t({ ...s, targetPage: g.target.value }),
          placeholder: "e.g. pyWorkPage"
        }
      )
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Actions" }),
        /* @__PURE__ */ e("button", { "data-testid": "add-action-button", className: "px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50", onClick: h, children: "+ Add Action" })
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": "actions-table", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: i, style: { width: 48 }, children: "#" }),
          /* @__PURE__ */ e("th", { className: i, style: { width: 180 }, children: "Type" }),
          /* @__PURE__ */ e("th", { className: i, children: "Target" }),
          /* @__PURE__ */ e("th", { className: i, style: { width: 150 }, children: "Source Type" }),
          /* @__PURE__ */ e("th", { className: i, children: "Source Value" }),
          /* @__PURE__ */ e("th", { className: i, style: { width: 48 } })
        ] }) }),
        /* @__PURE__ */ a("tbody", { children: [
          n.map((g, f) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
            /* @__PURE__ */ e("td", { className: `${u} text-center text-slate-400 font-mono`, children: g.order }),
            /* @__PURE__ */ e("td", { className: u, children: /* @__PURE__ */ e("select", { className: d, value: g.type, onChange: (y) => l(f, "type", y.target.value), children: Vs.map((y) => /* @__PURE__ */ e("option", { value: y, children: y }, y)) }) }),
            /* @__PURE__ */ e("td", { className: u, children: /* @__PURE__ */ e("input", { className: c, value: g.target, onChange: (y) => l(f, "target", y.target.value), placeholder: ".PropertyPath" }) }),
            /* @__PURE__ */ e("td", { className: u, children: /* @__PURE__ */ e("select", { className: d, value: g.sourceType, onChange: (y) => l(f, "sourceType", y.target.value), children: Ws.map((y) => /* @__PURE__ */ e("option", { value: y, children: y }, y)) }) }),
            /* @__PURE__ */ e("td", { className: u, children: /* @__PURE__ */ e("input", { className: c, value: g.sourceValue, onChange: (y) => l(f, "sourceValue", y.target.value) }) }),
            /* @__PURE__ */ e("td", { className: `${u} text-center`, children: /* @__PURE__ */ e("button", { className: "text-slate-400 hover:text-red-500", onClick: () => o(f), children: "✕" }) })
          ] }, f)),
          n.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 6, className: "p-4 text-center text-slate-400 text-sm", children: "No actions defined" }) })
        ] })
      ] }) })
    ] })
  ] });
};
function Ys() {
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: "Rule-Declare-DataTransform",
      defaultPayload: Gs,
      renderUI: (s, t) => /* @__PURE__ */ e(qs, { payload: s, setPayload: t })
    }
  );
}
const Qs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Ys
}, Symbol.toStringTag, { value: "Module" })), Js = {
  layoutType: "STACKED",
  components: [
    { id: "c1", type: "TextInput", label: "First Name", property: ".FirstName", required: !0 },
    { id: "c2", type: "TextInput", label: "Last Name", property: ".LastName", required: !0 }
  ]
}, Ks = ({ payload: s, setPayload: t }) => {
  const { layoutType: r = "STACKED", components: n = [] } = s, l = (i) => {
    const u = {
      id: `comp_${Date.now()}`,
      type: i,
      label: `New ${i}`,
      property: ".NewProperty",
      required: !1
    };
    t({ ...s, components: [...n, u] });
  }, h = (i, u, c) => {
    const d = n.map((b) => b.id === i ? { ...b, [u]: c } : b);
    t({ ...s, components: d });
  }, o = (i) => {
    t({ ...s, components: n.filter((u) => u.id !== i) });
  };
  return /* @__PURE__ */ a("div", { "data-testid": "section-designer-form", className: "flex h-full bg-slate-100", children: [
    /* @__PURE__ */ a("aside", { className: "w-64 bg-white border-r border-slate-200 flex flex-col items-center py-4 gap-3 shrink-0 overflow-y-auto shadow-sm", children: [
      /* @__PURE__ */ e("h3", { className: "w-full px-4 text-xs font-bold text-slate-400 uppercase tracking-wider mb-2", children: "Standard UI Components" }),
      /* @__PURE__ */ a("button", { onClick: () => l("TextInput"), className: "w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium", children: [
        /* @__PURE__ */ e("span", { className: "text-blue-500 bg-blue-100 p-1.5 rounded", children: "📄" }),
        " Text Input"
      ] }),
      /* @__PURE__ */ a("button", { onClick: () => l("Dropdown"), className: "w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium", children: [
        /* @__PURE__ */ e("span", { className: "text-blue-500 bg-blue-100 p-1.5 rounded", children: "🔽" }),
        " Dropdown"
      ] }),
      /* @__PURE__ */ a("button", { onClick: () => l("Checkbox"), className: "w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium", children: [
        /* @__PURE__ */ e("span", { className: "text-blue-500 bg-blue-100 p-1.5 rounded", children: "☑️" }),
        " Checkbox"
      ] }),
      /* @__PURE__ */ a("button", { onClick: () => l("Button"), className: "w-56 px-4 py-3 bg-white border border-slate-200 rounded shadow-sm hover:bg-blue-50 hover:border-blue-300 flex items-center gap-3 transition-colors text-slate-700 font-medium", children: [
        /* @__PURE__ */ e("span", { className: "text-blue-500 bg-blue-100 p-1.5 rounded", children: "🔘" }),
        " Action Button"
      ] })
    ] }),
    /* @__PURE__ */ e("main", { className: "flex-1 overflow-auto p-8 relative", children: /* @__PURE__ */ a("div", { className: "max-w-3xl mx-auto", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-4", children: [
        /* @__PURE__ */ e("h4", { className: "font-semibold text-slate-700", children: "Canvas Layout" }),
        /* @__PURE__ */ a(
          "select",
          {
            className: "text-sm border border-slate-300 rounded px-2 py-1 text-slate-700 bg-white",
            value: r,
            onChange: (i) => t({ ...s, layoutType: i.target.value }),
            children: [
              /* @__PURE__ */ e("option", { value: "STACKED", children: "Stacked (1 Column)" }),
              /* @__PURE__ */ e("option", { value: "INLINE_GRID_DOUBLE", children: "2 Columns Grid" }),
              /* @__PURE__ */ e("option", { value: "INLINE_GRID_TRIPLE", children: "3 Columns Grid" })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { className: `bg-white border-2 border-dashed border-slate-300 rounded-xl p-8 min-h-[400px] shadow-sm
                        ${r === "INLINE_GRID_DOUBLE" ? "grid grid-cols-2 gap-6" : ""}
                        ${r === "INLINE_GRID_TRIPLE" ? "grid grid-cols-3 gap-6" : ""}
                        ${r === "STACKED" ? "flex flex-col gap-6" : ""}
                    `, children: [
        n.length === 0 && /* @__PURE__ */ a("div", { className: "col-span-full h-full flex flex-col items-center justify-center text-slate-400", children: [
          /* @__PURE__ */ e("span", { className: "text-4xl mb-2", children: "🎨" }),
          /* @__PURE__ */ e("p", { children: "Drag or click standard components from the toolbox" })
        ] }),
        n.map((i, u) => /* @__PURE__ */ a("div", { className: "group relative bg-slate-50 border border-slate-200 rounded-lg p-4 hover:border-blue-400 hover:shadow-md transition-all", children: [
          /* @__PURE__ */ e(
            "button",
            {
              onClick: () => o(i.id),
              className: "absolute -top-2 -right-2 bg-red-100 text-red-600 rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white pb-0.5",
              children: "×"
            }
          ),
          /* @__PURE__ */ a("div", { className: "flex flex-col gap-3", children: [
            /* @__PURE__ */ e("div", { className: "flex items-center gap-2", children: /* @__PURE__ */ e("span", { className: "text-[10px] font-mono bg-slate-200 text-slate-600 px-1 py-0.5 rounded", children: i.type }) }),
            /* @__PURE__ */ a("div", { className: "flex flex-col gap-1", children: [
              /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-500", children: "Label Text" }),
              /* @__PURE__ */ e(
                "input",
                {
                  value: i.label,
                  onChange: (c) => h(i.id, "label", c.target.value),
                  className: "text-sm border border-slate-300 rounded px-2 py-1 font-medium text-slate-800"
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: "flex flex-col gap-1", children: [
              /* @__PURE__ */ e("label", { className: "text-xs font-semibold text-slate-500", children: "Property Reference" }),
              /* @__PURE__ */ e(
                "input",
                {
                  value: i.property,
                  onChange: (c) => h(i.id, "property", c.target.value),
                  className: "text-sm border border-slate-300 rounded px-2 py-1 font-mono text-blue-700 bg-blue-50"
                }
              )
            ] }),
            /* @__PURE__ */ a("div", { className: "flex items-center gap-2 mt-1", children: [
              /* @__PURE__ */ e(
                "input",
                {
                  type: "checkbox",
                  checked: i.required,
                  onChange: (c) => h(i.id, "required", c.target.checked)
                }
              ),
              /* @__PURE__ */ e("span", { className: "text-xs font-medium text-slate-600", children: "Required field" })
            ] })
          ] })
        ] }, i.id))
      ] })
    ] }) }),
    /* @__PURE__ */ a("aside", { className: "w-72 bg-white border-l border-slate-200 shadow-sm shrink-0 flex flex-col", children: [
      /* @__PURE__ */ e("div", { className: "p-4 border-b border-slate-200 bg-slate-50", children: /* @__PURE__ */ e("h3", { className: "font-bold text-slate-700", children: "Section Properties" }) }),
      /* @__PURE__ */ a("div", { className: "p-5 flex flex-col gap-4 flex-1 overflow-auto", children: [
        /* @__PURE__ */ a("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ e("label", { className: "text-xs font-bold text-slate-500 uppercase", children: "Accessibility Title" }),
          /* @__PURE__ */ e("input", { type: "text", className: "w-full border border-slate-300 rounded px-3 py-1.5 text-sm", placeholder: "e.g. Personal Details" })
        ] }),
        /* @__PURE__ */ a("div", { className: "flex flex-col gap-1.5", children: [
          /* @__PURE__ */ e("label", { className: "text-xs font-bold text-slate-500 uppercase", children: "Format" }),
          /* @__PURE__ */ a("select", { className: "w-full border border-slate-300 rounded px-3 py-1.5 text-sm", children: [
            /* @__PURE__ */ e("option", { children: "Standard Form" }),
            /* @__PURE__ */ e("option", { children: "Boxed Highlights" }),
            /* @__PURE__ */ e("option", { children: "Transparent" })
          ] })
        ] })
      ] })
    ] })
  ] });
}, Zs = () => /* @__PURE__ */ e(
  F,
  {
    ruleType: "Rule-HTML-Section",
    defaultPayload: Js,
    renderUI: (s, t) => /* @__PURE__ */ e(Ks, { payload: s, setPayload: t })
  }
), Xs = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zs
}, Symbol.toStringTag, { value: "Module" })), ea = ({ ruleName: s = "CreditApprovalTree" }) => /* @__PURE__ */ a("div", { className: "tree-designer-container", children: [
  /* @__PURE__ */ a("header", { className: "designer-header", children: [
    /* @__PURE__ */ a("div", { className: "rule-info", children: [
      /* @__PURE__ */ e("span", { className: "rule-type-badge tree", children: "DECISION TREE" }),
      /* @__PURE__ */ e("h2", { children: s })
    ] }),
    /* @__PURE__ */ a("div", { className: "designer-actions", children: [
      /* @__PURE__ */ e("button", { className: "btn-secondary", children: "Test Rule" }),
      /* @__PURE__ */ e("button", { className: "btn-primary", children: "Save" })
    ] })
  ] }),
  /* @__PURE__ */ a("div", { className: "activity-tabs", children: [
    /* @__PURE__ */ e("button", { className: "tab active", children: "Decision Tab" }),
    /* @__PURE__ */ e("button", { className: "tab", children: "Results" }),
    /* @__PURE__ */ e("button", { className: "tab", children: "Parameters" })
  ] }),
  /* @__PURE__ */ e("main", { className: "tree-content", children: /* @__PURE__ */ a("div", { className: "tree-visualizer glass", children: [
    /* @__PURE__ */ a("div", { className: "tree-node root", children: [
      /* @__PURE__ */ e("div", { className: "condition", children: "IF (.CreditScore > 700)" }),
      /* @__PURE__ */ a("div", { className: "branch", children: [
        /* @__PURE__ */ a("div", { className: "tree-node", children: [
          /* @__PURE__ */ e("div", { className: "condition", children: "AND (.DebtToIncome < 0.4)" }),
          /* @__PURE__ */ e("div", { className: "result approved", children: 'RETURN "Approved"' })
        ] }),
        /* @__PURE__ */ a("div", { className: "tree-node", children: [
          /* @__PURE__ */ e("div", { className: "condition", children: "OTHERWISE" }),
          /* @__PURE__ */ e("div", { className: "result review", children: 'RETURN "Manual Review"' })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "tree-node root", children: [
      /* @__PURE__ */ e("div", { className: "condition", children: "OTHERWISE" }),
      /* @__PURE__ */ e("div", { className: "result rejected", children: 'RETURN "Rejected"' })
    ] }),
    /* @__PURE__ */ e("button", { className: "btn-add-node", children: "+ Add Branch" })
  ] }) }),
  /* @__PURE__ */ a("aside", { className: "tree-properties glass", children: [
    /* @__PURE__ */ e("h3", { children: "Node Properties" }),
    /* @__PURE__ */ e("div", { className: "placeholder-text", children: "Select a node to edit its properties." })
  ] })
] }), ta = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ea
}, Symbol.toStringTag, { value: "Module" })), me = {
  goal: { value: 0, unit: "HOURS" },
  deadline: { value: 0, unit: "HOURS" },
  passedDeadline: { value: 0, unit: "HOURS", repeats: 0 },
  urgency: { initial: 10, goalIncrement: 10, deadlineIncrement: 20 }
}, sa = ["MINUTES", "HOURS", "DAYS", "BUSINESS_DAYS"], Ee = ({ label: s, interval: t, testPrefix: r, onChange: n, showRepeats: l }) => {
  const h = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white";
  return /* @__PURE__ */ a("div", { className: "grid grid-cols-3 gap-4 items-end", children: [
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ a("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: [
        s,
        " Value"
      ] }),
      /* @__PURE__ */ e(
        "input",
        {
          "data-testid": `${r}-value-input`,
          type: "number",
          min: 0,
          className: h,
          value: t.value,
          onChange: (o) => n({ ...t, value: Number(o.target.value) })
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Unit" }),
      /* @__PURE__ */ e(
        "select",
        {
          "data-testid": `${r}-unit-select`,
          className: h,
          value: t.unit,
          onChange: (o) => n({ ...t, unit: o.target.value }),
          children: sa.map((o) => /* @__PURE__ */ e("option", { children: o }, o))
        }
      )
    ] }),
    l && /* @__PURE__ */ a("div", { children: [
      /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Repeats" }),
      /* @__PURE__ */ e(
        "input",
        {
          type: "number",
          min: 0,
          className: h,
          value: t.repeats ?? 0,
          onChange: (o) => n({ ...t, repeats: Number(o.target.value) })
        }
      )
    ] })
  ] });
}, aa = ({ payload: s, setPayload: t }) => {
  const r = (h, o) => t({ ...s, [h]: o }), n = s.urgency || me.urgency, l = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white";
  return /* @__PURE__ */ a("div", { className: "p-6 space-y-6", "data-testid": "sla-designer-form", children: [
    /* @__PURE__ */ a("section", { className: "bg-white border border-slate-200 rounded-lg p-4 space-y-4", children: [
      /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Time Intervals" }),
      /* @__PURE__ */ e(
        Ee,
        {
          label: "Goal",
          testPrefix: "goal",
          interval: s.goal || me.goal,
          onChange: (h) => r("goal", h)
        }
      ),
      /* @__PURE__ */ e(
        Ee,
        {
          label: "Deadline",
          testPrefix: "deadline",
          interval: s.deadline || me.deadline,
          onChange: (h) => r("deadline", h)
        }
      ),
      /* @__PURE__ */ e(
        Ee,
        {
          label: "Passed Deadline",
          testPrefix: "passed-deadline",
          showRepeats: !0,
          interval: s.passedDeadline || me.passedDeadline,
          onChange: (h) => r("passedDeadline", h)
        }
      )
    ] }),
    /* @__PURE__ */ a("section", { className: "bg-white border border-slate-200 rounded-lg p-4", children: [
      /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700 mb-3", children: "Urgency" }),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-3 gap-4", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Initial" }),
          /* @__PURE__ */ e(
            "input",
            {
              "data-testid": "urgency-initial-input",
              type: "number",
              min: 0,
              className: l,
              value: n.initial,
              onChange: (h) => r("urgency", { ...n, initial: Number(h.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Goal Increment" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 0,
              className: l,
              value: n.goalIncrement,
              onChange: (h) => r("urgency", { ...n, goalIncrement: Number(h.target.value) })
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Deadline Increment" }),
          /* @__PURE__ */ e(
            "input",
            {
              type: "number",
              min: 0,
              className: l,
              value: n.deadlineIncrement,
              onChange: (h) => r("urgency", { ...n, deadlineIncrement: Number(h.target.value) })
            }
          )
        ] })
      ] })
    ] })
  ] });
};
function ra() {
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: "Rule-Obj-SLADefinition",
      defaultPayload: me,
      renderUI: (s, t) => /* @__PURE__ */ e(aa, { payload: s, setPayload: t })
    }
  );
}
const na = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ra
}, Symbol.toStringTag, { value: "Module" })), la = ({ onClose: s }) => {
  const [t, r] = k({
    name: "Monthly High-Value Loans",
    label: "Monthly High-Value Loans",
    applyTo: "Loan-Work-Application",
    description: "Returns all approved loan applications where the requested amount exceeds 50,000 USD for current month tracking.",
    ruleset: "LoanApp:01-01-01",
    columns: [
      { id: 1, name: "ID", label: "ID", propertyPath: ".pyID", displayOrder: 1 },
      { id: 2, name: "Applicant Name", label: "Applicant Name", propertyPath: ".ApplicantName", displayOrder: 2 }
    ],
    filters: [
      { id: 1, propertyPath: "Loan Amount", operator: "Greater Than", value: "50000" }
    ]
  }), [n, l] = k("query"), [h, o] = k([]), [i, u] = k(!1), c = [
    { name: "Applicant Name", path: ".ApplicantName" },
    { name: "Loan Amount", path: ".LoanAmount" },
    { name: "Credit Score", path: ".CreditScore" },
    { name: "Status", path: ".pyStatusWork" },
    { name: "Creation Date", path: ".pxCreateDateTime" },
    { name: "Priority", path: ".pyPriority" }
  ], d = (p) => {
    if (t.columns.find((O) => O.propertyPath === p.path)) return;
    const S = {
      id: Date.now(),
      name: p.name,
      label: p.name,
      propertyPath: p.path,
      displayOrder: t.columns.length + 1
    };
    r({ ...t, columns: [...t.columns, S] });
  }, b = (p) => {
    r({ ...t, columns: t.columns.filter((S) => S.id !== p) });
  }, g = () => {
    const p = {
      id: Date.now(),
      propertyPath: c[0].name,
      operator: "Equals",
      value: ""
    };
    r({ ...t, filters: [...t.filters, p] });
  }, f = (p, S, O) => {
    r({
      ...t,
      filters: t.filters.map((N) => N.id === p ? { ...N, [S]: O } : N)
    });
  }, y = (p) => {
    r({ ...t, filters: t.filters.filter((S) => S.id !== p) });
  };
  return /* @__PURE__ */ a("div", { className: "report-designer-container gradient-bg", children: [
    /* @__PURE__ */ a("header", { className: "h-16 glass-panel border-b flex items-center justify-between px-6 z-50", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center space-x-4", children: [
        /* @__PURE__ */ e("div", { className: "w-8 h-8 bg-gradient-to-br from-brand-purple to-brand-blue rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20", children: /* @__PURE__ */ e("svg", { className: "w-5 h-5 text-white", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { d: "M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2" }) }) }),
        /* @__PURE__ */ e("h1", { className: "text-lg font-semibold tracking-tight", children: "Report Designer" })
      ] }),
      /* @__PURE__ */ a("div", { className: "flex items-center space-x-3", children: [
        /* @__PURE__ */ e("button", { onClick: s, className: "btn-ghost text-sm", children: "Close" }),
        /* @__PURE__ */ e("button", { onClick: async () => {
          u(!0), l("preview");
          try {
            const S = await (await fetch("http://localhost:8080/api/reports/1/run")).json();
            o(S);
          } catch (p) {
            console.error("Failed to run report:", p), o([
              { ID: "CASE-5001", "Applicant Name": "John Doe", "Loan Amount": "75000", Status: "Approved" },
              { ID: "CASE-5002", "Applicant Name": "Jane Smith", "Loan Amount": "120000", Status: "Pending" },
              { ID: "CASE-5003", "Applicant Name": "Bob Brown", "Loan Amount": "60000", Status: "Approved" }
            ]);
          } finally {
            u(!1);
          }
        }, className: "btn-secondary text-sm", children: "Run" }),
        /* @__PURE__ */ e("button", { onClick: async () => {
          try {
            (await fetch("http://localhost:8080/api/reports", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify(t)
            })).ok && alert("Report saved successfully!");
          } catch (p) {
            console.error("Save failed:", p), alert("Failed to save report. (Check console for details)");
          }
        }, className: "btn-primary text-sm", children: "Save" })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex flex-1 overflow-hidden", children: [
      /* @__PURE__ */ a("aside", { className: "w-72 glass-panel border-r flex flex-col p-5 space-y-6", children: [
        /* @__PURE__ */ a("div", { className: "space-y-2", children: [
          /* @__PURE__ */ e("label", { className: "text-[11px] font-bold uppercase tracking-widest text-slate-500", children: "Apply to Class" }),
          /* @__PURE__ */ a(
            "select",
            {
              value: t.applyTo,
              onChange: (p) => r({ ...t, applyTo: p.target.value }),
              className: "w-full glass-input rounded-md text-sm px-3 py-2",
              children: [
                /* @__PURE__ */ e("option", { value: "Loan-Work-Application", children: "Loan-Work-Application" }),
                /* @__PURE__ */ e("option", { value: "User-Profile-Data", children: "User-Profile-Data" }),
                /* @__PURE__ */ e("option", { value: "Finance-Transactions", children: "Finance-Transactions" })
              ]
            }
          )
        ] }),
        /* @__PURE__ */ a("div", { className: "flex flex-col flex-1 space-y-3 overflow-hidden", children: [
          /* @__PURE__ */ e("label", { className: "text-[11px] font-bold uppercase tracking-widest text-slate-500", children: "Available Properties" }),
          /* @__PURE__ */ a("div", { className: "relative", children: [
            /* @__PURE__ */ e("span", { className: "absolute inset-y-0 left-0 flex items-center pl-3", children: /* @__PURE__ */ e("svg", { className: "w-4 h-4 text-slate-500", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { d: "M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" }) }) }),
            /* @__PURE__ */ e("input", { className: "w-full glass-input pl-9 pr-3 py-2 rounded-md text-sm", placeholder: "Search properties...", type: "text" })
          ] }),
          /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto pr-2 space-y-2 scrollbar-hide", children: c.map((p) => /* @__PURE__ */ a(
            "div",
            {
              onClick: () => d(p),
              className: "group flex items-center p-2 rounded-lg bg-white/5 border border-white/5 hover:border-white/20 hover:bg-white/10 transition-all cursor-pointer",
              children: [
                /* @__PURE__ */ a("div", { className: "flex flex-col space-y-0.5 mr-3", children: [
                  /* @__PURE__ */ a("div", { className: "flex space-x-0.5", children: [
                    /* @__PURE__ */ e("div", { className: "drag-handle-dot" }),
                    /* @__PURE__ */ e("div", { className: "drag-handle-dot" })
                  ] }),
                  /* @__PURE__ */ a("div", { className: "flex space-x-0.5", children: [
                    /* @__PURE__ */ e("div", { className: "drag-handle-dot" }),
                    /* @__PURE__ */ e("div", { className: "drag-handle-dot" })
                  ] })
                ] }),
                /* @__PURE__ */ e("span", { className: "text-sm text-slate-300", children: p.name })
              ]
            },
            p.path
          )) })
        ] })
      ] }),
      /* @__PURE__ */ a("main", { className: "flex-1 flex flex-col overflow-hidden bg-slate-950/20", children: [
        /* @__PURE__ */ a("div", { className: "flex px-8 pt-4 space-x-8 border-b border-white/5", children: [
          /* @__PURE__ */ e(
            "button",
            {
              onClick: () => l("query"),
              className: `pb-3 text-sm font-medium border-b-2 transition-colors ${n === "query" ? "border-brand-purple text-white" : "border-transparent text-slate-500 hover:text-slate-300"}`,
              children: "Query"
            }
          ),
          /* @__PURE__ */ e(
            "button",
            {
              onClick: () => l("preview"),
              className: `pb-3 text-sm font-medium border-b-2 transition-colors ${n === "preview" ? "border-brand-purple text-white" : "border-transparent text-slate-500 hover:text-slate-300"}`,
              children: "Preview"
            }
          )
        ] }),
        /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-8 space-y-8 scrollbar-hide", children: n === "query" ? /* @__PURE__ */ a(Re, { children: [
          /* @__PURE__ */ a("section", { children: [
            /* @__PURE__ */ e("h3", { className: "text-sm font-semibold mb-4 text-slate-400", children: "Columns" }),
            /* @__PURE__ */ e("div", { className: "flex flex-wrap gap-3", children: t.columns.length > 0 ? t.columns.map((p) => /* @__PURE__ */ a("div", { className: "flex items-center space-x-2 bg-slate-800/80 border border-slate-700 px-3 py-2 rounded-lg group", children: [
              /* @__PURE__ */ e("span", { className: "text-sm text-slate-200", children: p.name }),
              /* @__PURE__ */ e("button", { onClick: () => b(p.id), className: "text-slate-500 hover:text-red-400", children: /* @__PURE__ */ e("svg", { className: "w-4 h-4", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { d: "M6 18L18 6M6 6l12 12", strokeWidth: "2" }) }) })
            ] }, p.id)) : /* @__PURE__ */ e("div", { className: "w-full h-32 border-2 border-dashed border-slate-700 rounded-xl flex items-center justify-center bg-slate-900/40", children: /* @__PURE__ */ e("p", { className: "text-xs text-slate-500", children: "Click properties on the left to add columns" }) }) })
          ] }),
          /* @__PURE__ */ a("section", { children: [
            /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-4", children: [
              /* @__PURE__ */ e("h3", { className: "text-sm font-semibold text-slate-400", children: "Query Criteria" }),
              /* @__PURE__ */ a("button", { onClick: g, className: "text-[11px] font-bold text-brand-purple hover:text-purple-400 flex items-center uppercase tracking-wider", children: [
                /* @__PURE__ */ e("svg", { className: "w-3.5 h-3.5 mr-1", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { d: "M12 6v6m0 0v6m0-6h6m-6 0H6", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2" }) }),
                "Add Row"
              ] })
            ] }),
            /* @__PURE__ */ e("div", { className: "space-y-3", children: t.filters.map((p) => /* @__PURE__ */ a("div", { className: "grid grid-cols-12 gap-3 items-center", children: [
              /* @__PURE__ */ e("div", { className: "col-span-4", children: /* @__PURE__ */ e(
                "select",
                {
                  value: p.propertyPath,
                  onChange: (S) => f(p.id, "propertyPath", S.target.value),
                  className: "w-full glass-input rounded-md text-sm px-3 py-2",
                  children: c.map((S) => /* @__PURE__ */ e("option", { value: S.name, children: S.name }, S.path))
                }
              ) }),
              /* @__PURE__ */ e("div", { className: "col-span-3", children: /* @__PURE__ */ a(
                "select",
                {
                  value: p.operator,
                  onChange: (S) => f(p.id, "operator", S.target.value),
                  className: "w-full glass-input rounded-md text-sm px-3 py-2",
                  children: [
                    /* @__PURE__ */ e("option", { children: "Equals" }),
                    /* @__PURE__ */ e("option", { children: "Greater Than" }),
                    /* @__PURE__ */ e("option", { children: "Less Than" }),
                    /* @__PURE__ */ e("option", { children: "Contains" })
                  ]
                }
              ) }),
              /* @__PURE__ */ e("div", { className: "col-span-4", children: /* @__PURE__ */ e(
                "input",
                {
                  value: p.value,
                  onChange: (S) => f(p.id, "value", S.target.value),
                  className: "w-full glass-input rounded-md text-sm px-3 py-2",
                  placeholder: "Value...",
                  type: "text"
                }
              ) }),
              /* @__PURE__ */ e("div", { className: "col-span-1 flex justify-end", children: /* @__PURE__ */ e("button", { onClick: () => y(p.id), className: "text-slate-600 hover:text-red-400 transition-colors", children: /* @__PURE__ */ e("svg", { className: "w-5 h-5", fill: "none", stroke: "currentColor", viewBox: "0 0 24 24", children: /* @__PURE__ */ e("path", { d: "M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16", strokeLinecap: "round", strokeLinejoin: "round", strokeWidth: "2" }) }) }) })
            ] }, p.id)) })
          ] })
        ] }) : /* @__PURE__ */ e("section", { className: "bg-slate-900/60 rounded-xl border border-white/5 overflow-hidden", children: i ? /* @__PURE__ */ e("div", { className: "flex items-center justify-center h-64", children: /* @__PURE__ */ e("div", { className: "animate-spin rounded-full h-8 w-8 border-b-2 border-brand-purple" }) }) : /* @__PURE__ */ a("table", { className: "w-full text-left text-sm", children: [
          /* @__PURE__ */ e("thead", { className: "bg-white/5 border-b border-white/10", children: /* @__PURE__ */ e("tr", { children: t.columns.map((p) => /* @__PURE__ */ e("th", { className: "px-6 py-4 font-semibold text-slate-400", children: p.name }, p.id)) }) }),
          /* @__PURE__ */ e("tbody", { className: "divide-y divide-white/5", children: h.length > 0 ? h.map((p, S) => /* @__PURE__ */ e("tr", { className: "hover:bg-white/5 transition-colors", children: t.columns.map((O) => /* @__PURE__ */ e("td", { className: "px-6 py-4 text-slate-300", children: p[O.name] }, O.id)) }, S)) : /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: t.columns.length, className: "px-6 py-12 text-center text-slate-500 italic", children: "No data returned or report not executed." }) }) })
        ] }) }) })
      ] }),
      /* @__PURE__ */ a("aside", { className: "w-80 glass-panel border-l flex flex-col p-6 space-y-6", children: [
        /* @__PURE__ */ e("h2", { className: "text-sm font-semibold uppercase tracking-widest text-slate-500 mb-2", children: "Report Settings" }),
        /* @__PURE__ */ a("div", { className: "space-y-4", children: [
          /* @__PURE__ */ a("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ e("label", { className: "text-xs font-medium text-slate-400", children: "Report Title" }),
            /* @__PURE__ */ e(
              "input",
              {
                value: t.name,
                onChange: (p) => r({ ...t, name: p.target.value, label: p.target.value }),
                className: "w-full glass-input rounded-md text-sm px-3 py-2",
                type: "text"
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ e("label", { className: "text-xs font-medium text-slate-400", children: "Description" }),
            /* @__PURE__ */ e(
              "textarea",
              {
                value: t.description,
                onChange: (p) => r({ ...t, description: p.target.value }),
                className: "w-full glass-input rounded-md text-sm px-3 py-2 resize-none",
                rows: "4"
              }
            )
          ] }),
          /* @__PURE__ */ a("div", { className: "space-y-1.5", children: [
            /* @__PURE__ */ e("label", { className: "text-xs font-medium text-slate-400", children: "Ruleset / Version" }),
            /* @__PURE__ */ a(
              "select",
              {
                value: t.ruleset,
                onChange: (p) => r({ ...t, ruleset: p.target.value }),
                className: "w-full glass-input rounded-md text-sm px-3 py-2",
                children: [
                  /* @__PURE__ */ e("option", { children: "LoanApp:01-01-01" }),
                  /* @__PURE__ */ e("option", { children: "LoanApp:01-01-02" }),
                  /* @__PURE__ */ e("option", { children: "CoreBPM:04-12-01" })
                ]
              }
            )
          ] })
        ] })
      ] })
    ] })
  ] });
}, ia = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: la
}, Symbol.toStringTag, { value: "Module" })), oa = (s, t) => {
  if (!(!t || !s))
    return t.split(".").reduce((r, n) => r && r[n], s);
}, ca = (s, t, r) => {
  if (!s || !t) return s;
  const n = t.split("."), l = JSON.parse(JSON.stringify(s));
  let h = l;
  for (let o = 0; o < n.length - 1; o++)
    (!h[n[o]] || typeof h[n[o]] != "object") && (h[n[o]] = {}), h = h[n[o]];
  return h[n[n.length - 1]] = r, l;
}, da = ({ schema: s, payload: t, setPayload: r }) => {
  var i;
  const [n, l] = k(((i = s.tabs[0]) == null ? void 0 : i.id) || "");
  if (!s || !s.tabs || s.tabs.length === 0)
    return /* @__PURE__ */ e("div", { className: "p-4 text-red-500", children: "Invalid Semantic UI Schema provided." });
  const h = (u, c) => {
    const d = ca(t, u, c);
    r(d);
  }, o = s.tabs.find((u) => u.id === n);
  return /* @__PURE__ */ a("div", { className: "flex flex-col h-full bg-slate-50 overflow-hidden w-full max-w-6xl mx-auto shadow-sm border-l border-r border-slate-200", children: [
    /* @__PURE__ */ e("div", { className: "flex items-center gap-1 border-b border-slate-300 bg-white px-4 pt-3", children: s.tabs.map((u) => /* @__PURE__ */ e(
      "button",
      {
        onClick: () => l(u.id),
        className: `px-5 py-2.5 text-sm font-semibold border-b-2 transition-all ${n === u.id ? "border-blue-700 text-blue-800 bg-blue-50/50" : "border-transparent text-slate-500 hover:text-slate-800 hover:bg-slate-50"}`,
        children: u.label
      },
      u.id
    )) }),
    /* @__PURE__ */ e("div", { className: "flex-1 overflow-y-auto p-6 space-y-6 bg-slate-50/80", children: o && o.sections.map((u, c) => /* @__PURE__ */ e(
      ha,
      {
        section: u,
        payload: t,
        onChange: h
      },
      u.id || c
    )) })
  ] });
}, ha = ({ section: s, payload: t, onChange: r }) => {
  var h;
  const [n, l] = k(!1);
  return /* @__PURE__ */ a("div", { className: "bg-white border text-slate-800 border-slate-200 rounded-lg shadow-sm", children: [
    /* @__PURE__ */ a(
      "div",
      {
        className: "flex items-center justify-between px-5 py-3 border-b border-slate-100 cursor-pointer bg-slate-50/50 hover:bg-slate-100 transition-colors rounded-t-lg",
        onClick: () => l(!n),
        children: [
          /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700 tracking-wide uppercase", children: s.title }),
          /* @__PURE__ */ e("span", { className: "text-slate-400 text-xs", children: n ? "▼ Show" : "▲ Hide" })
        ]
      }
    ),
    !n && /* @__PURE__ */ e("div", { className: "p-5 grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5", children: (h = s.fields) == null ? void 0 : h.map((o, i) => /* @__PURE__ */ e("div", { className: `${o.fullWidth ? "col-span-1 md:col-span-2" : "col-span-1"}`, children: /* @__PURE__ */ e(ua, { field: o, value: oa(t, o.name), onChange: r }) }, o.name || i)) })
  ] });
}, ua = ({ field: s, value: t, onChange: r }) => {
  var h;
  const n = (o) => {
    r(s.name, o);
  }, l = "w-full p-2.5 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-shadow bg-white text-slate-900 placeholder-slate-400";
  return /* @__PURE__ */ a("div", { className: "flex flex-col gap-1.5 flex-1 w-full", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between", children: [
      /* @__PURE__ */ a("label", { className: "text-[13px] font-semibold text-slate-700 flex items-center gap-1", children: [
        s.label,
        s.required && /* @__PURE__ */ e("span", { className: "text-red-500 mt-1", children: "*" })
      ] }),
      s.helpText && /* @__PURE__ */ e("span", { className: "text-[11px] text-slate-400 max-w-[50%] truncate", title: s.helpText, children: s.helpText })
    ] }),
    s.type === "string" && /* @__PURE__ */ e(
      "input",
      {
        type: "text",
        value: t === void 0 ? "" : t,
        onChange: (o) => n(o.target.value),
        className: l,
        placeholder: s.placeholder || ""
      }
    ),
    s.type === "number" && /* @__PURE__ */ e(
      "input",
      {
        type: "number",
        value: t === void 0 ? "" : t,
        onChange: (o) => n(o.target.value === "" ? void 0 : Number(o.target.value)),
        className: l,
        placeholder: s.placeholder || ""
      }
    ),
    s.type === "boolean" && /* @__PURE__ */ a("label", { className: "relative inline-flex items-center cursor-pointer max-w-max mt-1", children: [
      /* @__PURE__ */ e(
        "input",
        {
          type: "checkbox",
          checked: !!t,
          onChange: (o) => n(o.target.checked),
          className: "sr-only peer"
        }
      ),
      /* @__PURE__ */ e("div", { className: "w-10 h-5 bg-slate-300 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blue-600" }),
      /* @__PURE__ */ e("span", { className: "ml-3 text-sm font-medium text-slate-600", children: t ? "Enabled" : "Disabled" })
    ] }),
    s.type === "select" && /* @__PURE__ */ a(
      "select",
      {
        value: t === void 0 ? "" : t,
        onChange: (o) => n(o.target.value),
        className: l,
        children: [
          /* @__PURE__ */ e("option", { value: "", disabled: !0, children: "-- Select Option --" }),
          (h = s.options) == null ? void 0 : h.map((o) => /* @__PURE__ */ e("option", { value: o.value || o, children: o.label || o }, o.value || o))
        ]
      }
    ),
    s.type === "textarea" && /* @__PURE__ */ e(
      "textarea",
      {
        value: t === void 0 ? "" : t,
        onChange: (o) => n(o.target.value),
        className: `${l} min-h-[100px] resize-y`,
        placeholder: s.placeholder || ""
      }
    ),
    s.type === "code" && /* @__PURE__ */ e(
      "textarea",
      {
        value: t === void 0 ? "" : t,
        onChange: (o) => n(o.target.value),
        className: `${l} min-h-[150px] font-mono text-sm bg-slate-900 text-slate-100 border-slate-700 focus:ring-blue-500`,
        placeholder: s.placeholder || "",
        spellCheck: !1
      }
    )
  ] });
}, ma = {
  tabs: [
    {
      id: "general",
      label: "General",
      sections: [
        {
          id: "goal",
          title: "Goal (Mục Tiêu)",
          fields: [
            { name: "goal.days", label: "Days", type: "number", required: !0, helpText: "Days to reach the Goal" },
            { name: "goal.hours", label: "Hours", type: "number", required: !0 },
            { name: "goal.action", label: "Action on Goal", type: "select", options: ["None", "NotifyManager", "EscalateToDirector"] }
          ]
        },
        {
          id: "deadline",
          title: "Deadline (Hạn Chót)",
          fields: [
            { name: "deadline.days", label: "Days", type: "number", required: !0 },
            { name: "deadline.hours", label: "Hours", type: "number", required: !0 },
            { name: "deadline.urgencyIncrease", label: "Urgency Increase", type: "number", helpText: "Increase case urgency by (1-100)" },
            { name: "deadline.action", label: "Action on Deadline", type: "select", options: ["None", "NotifyManager", "EscalateToDirector"] }
          ]
        },
        {
          id: "passedDeadline",
          title: "Passed Deadline (Quá Hạn)",
          fields: [
            { name: "passedDeadline.repeats", label: "Enable Repeating Action", type: "boolean" },
            { name: "passedDeadline.hoursInterval", label: "Repeat Interval (Hours)", type: "number" },
            { name: "passedDeadline.urgencyIncrease", label: "Urgency Increase per Event", type: "number" },
            { name: "passedDeadline.action", label: "Action", type: "string" }
          ]
        }
      ]
    },
    {
      id: "history",
      label: "History & Custom Fields",
      sections: [
        {
          id: "audit",
          title: "History",
          fields: [
            { name: "pyDescription", label: "Description", type: "textarea", fullWidth: !0 }
          ]
        }
      ]
    }
  ]
}, pa = {
  tabs: [
    {
      id: "steps",
      label: "Steps",
      sections: [
        {
          id: "activity_logic",
          title: "Activity Execution Logic",
          fields: [
            { name: "logicType", label: "Logic Type", type: "select", options: ["Standard", "Utility", "Connect", "Route"], required: !0 },
            { name: "sourceCode", label: "Raw Code / Method Execution Payload", type: "code", fullWidth: !0, helpText: "Define custom JSON step objects for 'Obj-Save', 'Property-Set' or map Java execution blocks." }
          ]
        }
      ]
    },
    {
      id: "params",
      label: "Parameters",
      sections: [
        {
          id: "parameters",
          title: "Incoming Parameters Definition",
          fields: [
            { name: "parametersMap", label: "Parameters JSON Array", type: "code", fullWidth: !0, helpText: "E.g. [{ name: 'CustomerID', type: 'String', required: true }]" }
          ]
        }
      ]
    },
    {
      id: "security",
      label: "Security",
      sections: [
        {
          id: "privileges",
          title: "Execution Privileges",
          fields: [
            { name: "requireAuthentication", label: "Require Authentication", type: "boolean" },
            { name: "privilegeClass", label: "Privilege Class", type: "string" },
            { name: "privilegeName", label: "Privilege Name", type: "string" }
          ]
        }
      ]
    }
  ]
}, ba = {
  tabs: [
    {
      id: "definition",
      label: "Definition",
      sections: [
        {
          id: "actions",
          title: "Set Actions",
          fields: [
            { name: "superClassTransform", label: "Call Superclass Data Transform?", type: "boolean", helpText: "Combine with inherited transform if checked." },
            { name: "actionsRaw", label: "Actions Matrix (JSON)", type: "code", fullWidth: !0, helpText: "Action pairs mapping [ { action: 'Set', target: '.CreditScore', source: 'Param.Score' } ]" }
          ]
        }
      ]
    },
    {
      id: "pages_classes",
      label: "Pages & Classes",
      sections: [
        {
          id: "pageDefs",
          title: "Referenced Clipboard Pages",
          fields: [
            { name: "pagesRaw", label: "Pages Configuration (JSON)", type: "code", fullWidth: !0 }
          ]
        }
      ]
    }
  ]
}, ga = {
  tabs: [
    {
      id: "general",
      label: "General",
      sections: [
        {
          id: "inheritance",
          title: "Class Inheritance",
          fields: [
            { name: "classType", label: "Class Type", type: "select", options: ["Abstract", "Concrete", "ClassGroup"], required: !0 },
            { name: "inheritsFrom", label: "Pattern Inheritance", type: "string", required: !0, helpText: "Prefix matching class pattern." },
            { name: "directedInheritance", label: "Directed Inheritance", type: "string", helpText: "Explicit parent class like Work- or Data-" }
          ]
        },
        {
          id: "keys",
          title: "Keys",
          fields: [
            { name: "keys[0]", label: "Primary Key", type: "string", required: !0, helpText: "Usually .pyID or .pzInsKey" }
          ]
        }
      ]
    },
    {
      id: "advanced",
      label: "Advanced",
      sections: [
        {
          id: "database",
          title: "Database Mapping",
          fields: [
            { name: "tableName", label: "Explicit Table Name", type: "string" },
            { name: "database", label: "Database Connection", type: "string" }
          ]
        }
      ]
    }
  ]
}, fa = {
  "Rule-Obj-SLADefinition": ma,
  "Rule-Obj-Activity": pa,
  "Rule-Declare-DataTransform": ba,
  "Rule-Obj-Class": ga
}, va = ({ payload: s, setPayload: t }) => {
  const [r, n] = k(JSON.stringify(s, null, 2)), [l, h] = k(null);
  return Be(() => {
    n(JSON.stringify(s, null, 2));
  }, [s]), /* @__PURE__ */ a("div", { className: "flex flex-col h-full bg-slate-50 p-6 max-w-5xl mx-auto w-full", children: [
    /* @__PURE__ */ a("div", { className: "mb-6 flex flex-col gap-1", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center gap-3", children: [
        /* @__PURE__ */ e("span", { className: "text-2xl", children: "🛠️" }),
        /* @__PURE__ */ e("h3", { className: "text-xl font-bold text-slate-800 tracking-tight", children: "Universal JSON Configurator" })
      ] }),
      /* @__PURE__ */ e("p", { className: "text-sm text-slate-500 ml-10", children: "A raw schema fallback editor for rule types without a specialized visual designer." })
    ] }),
    l && /* @__PURE__ */ a("div", { className: "mb-4 px-4 py-3 bg-red-50 border-l-4 border-red-500 text-red-700 rounded shadow-sm text-sm font-mono flex items-start gap-3", children: [
      /* @__PURE__ */ e("span", { className: "text-red-500 text-lg", children: "⚠️" }),
      /* @__PURE__ */ a("div", { className: "flex flex-col gap-1 mt-0.5", children: [
        /* @__PURE__ */ e("strong", { className: "font-bold uppercase text-[10px] tracking-wider text-red-800", children: "JSON Syntax Error" }),
        /* @__PURE__ */ e("span", { children: l })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "flex-1 relative rounded-xl overflow-hidden shadow-lg border border-slate-700 bg-[#1e1e1e] flex flex-col", children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between px-4 py-2 bg-[#2d2d2d] border-b border-[#404040]", children: [
        /* @__PURE__ */ a("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ e("div", { className: "w-3 h-3 rounded-full bg-red-500" }),
          /* @__PURE__ */ e("div", { className: "w-3 h-3 rounded-full bg-yellow-500" }),
          /* @__PURE__ */ e("div", { className: "w-3 h-3 rounded-full bg-green-500" })
        ] }),
        /* @__PURE__ */ e("span", { className: "text-[10px] uppercase font-bold tracking-widest text-[#888888]", children: "Raw Format" })
      ] }),
      /* @__PURE__ */ e(
        "textarea",
        {
          className: `flex-1 w-full p-4 font-mono text-[13px] leading-relaxed bg-transparent text-[#d4d4d4] resize-none focus:outline-none transition-all ${l ? "bg-red-900/10" : ""}`,
          value: r,
          onChange: (i) => {
            const u = i.target.value;
            n(u);
            try {
              const c = JSON.parse(u);
              h(null), t(c);
            } catch (c) {
              h(c.message);
            }
          },
          spellCheck: !1,
          placeholder: "{ ... }"
        }
      )
    ] })
  ] });
}, Nt = ({ ruleTypeProp: s }) => {
  const t = mt(), r = s || t.ruleType, n = {
    _schemaType: r,
    _version: "1.0",
    attributes: {}
  }, l = fa[r];
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: r || "Unknown",
      defaultPayload: n,
      renderUI: (h, o) => l ? /* @__PURE__ */ e(da, { schema: l, payload: h, setPayload: o }) : /* @__PURE__ */ e(va, { payload: h, setPayload: o })
    }
  );
}, Na = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Nt
}, Symbol.toStringTag, { value: "Module" }));
function xa() {
  return /* @__PURE__ */ e(Nt, { ruleTypeProp: "Rule-Obj-Class" });
}
const ya = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xa
}, Symbol.toStringTag, { value: "Module" })), wa = () => {
  const [s, t] = k([
    { id: 1, name: "CreditBureauREST", type: "REST", status: "Healthy", latency: "120ms", endpoints: 3 },
    { id: 2, name: "LegacyAccountSOAP", type: "SOAP", status: "Warning", latency: "450ms", endpoints: 12 },
    { id: 3, name: "RiskMgmtDB", type: "Database", status: "Healthy", latency: "15ms", endpoints: 45 }
  ]), [r, n] = k("connectors");
  return /* @__PURE__ */ a("div", { className: "integration-hub-container", children: [
    /* @__PURE__ */ a("div", { className: "hub-sidebar glass-inset", children: [
      /* @__PURE__ */ a("div", { className: "sidebar-section", children: [
        /* @__PURE__ */ e("h4", { children: "Inventory" }),
        /* @__PURE__ */ a("div", { className: `side-item ${r === "connectors" ? "active" : ""}`, onClick: () => n("connectors"), children: [
          /* @__PURE__ */ e("span", { className: "icon", children: "🔌" }),
          " Connectors"
        ] }),
        /* @__PURE__ */ a("div", { className: `side-item ${r === "mapping" ? "active" : ""}`, onClick: () => n("mapping"), children: [
          /* @__PURE__ */ e("span", { className: "icon", children: "🗺️" }),
          " Mappings"
        ] }),
        /* @__PURE__ */ a("div", { className: `side-item ${r === "datapages" ? "active" : ""}`, onClick: () => n("datapages"), children: [
          /* @__PURE__ */ e("span", { className: "icon", children: "📄" }),
          " Data Pages"
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "sidebar-section", children: [
        /* @__PURE__ */ e("h4", { children: "Monitoring" }),
        /* @__PURE__ */ a("div", { className: "side-item", children: [
          /* @__PURE__ */ e("span", { className: "icon", children: "📈" }),
          " Health Check"
        ] }),
        /* @__PURE__ */ a("div", { className: "side-item", children: [
          /* @__PURE__ */ e("span", { className: "icon", children: "📜" }),
          " Integration Logs"
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a("main", { className: "hub-content", children: [
      /* @__PURE__ */ a("header", { className: "hub-header", children: [
        /* @__PURE__ */ a("div", { className: "header-info", children: [
          /* @__PURE__ */ e("h2", { children: r === "connectors" ? "Connector Inventory" : r === "mapping" ? "Data Mappings" : "Data Pages" }),
          /* @__PURE__ */ e("p", { children: "Manage external systems and data synchronization logic." })
        ] }),
        /* @__PURE__ */ a("button", { className: "btn-primary", children: [
          "+ New ",
          r.slice(0, -1)
        ] })
      ] }),
      /* @__PURE__ */ a("div", { className: "hub-main-view", children: [
        r === "connectors" && /* @__PURE__ */ e("div", { className: "connectors-grid", children: s.map((l) => /* @__PURE__ */ a("div", { className: "connector-card glass", children: [
          /* @__PURE__ */ a("div", { className: "card-top", children: [
            /* @__PURE__ */ e("div", { className: `status-dot ${l.status.toLowerCase()}` }),
            /* @__PURE__ */ e("span", { className: "type-tag", children: l.type })
          ] }),
          /* @__PURE__ */ e("h3", { children: l.name }),
          /* @__PURE__ */ a("div", { className: "card-stats", children: [
            /* @__PURE__ */ a("div", { className: "stat", children: [
              /* @__PURE__ */ e("span", { className: "label", children: "Latency" }),
              /* @__PURE__ */ e("span", { className: "value", children: l.latency })
            ] }),
            /* @__PURE__ */ a("div", { className: "stat", children: [
              /* @__PURE__ */ e("span", { className: "label", children: "Endpoints" }),
              /* @__PURE__ */ e("span", { className: "value", children: l.endpoints })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: "card-footer", children: [
            /* @__PURE__ */ e("button", { className: "btn-ghost", children: "Monitor" }),
            /* @__PURE__ */ e("button", { className: "btn-ghost", children: "Edit" })
          ] })
        ] }, l.id)) }),
        r === "mapping" && /* @__PURE__ */ e("div", { className: "mapping-designer glass-inset", children: /* @__PURE__ */ a("div", { className: "designer-placeholder", children: [
          /* @__PURE__ */ e("span", { className: "big-icon", children: "🗺️" }),
          /* @__PURE__ */ e("h3", { children: "Mapping Designer" }),
          /* @__PURE__ */ e("p", { children: "Drag and drop properties to map Source (External) to Target (ClipBoard)." }),
          /* @__PURE__ */ a("div", { className: "mapping-demo", children: [
            /* @__PURE__ */ e("div", { className: "source-side glass", children: "External: credit_score" }),
            /* @__PURE__ */ e("div", { className: "arrow", children: "→" }),
            /* @__PURE__ */ e("div", { className: "target-side glass", children: "Target: .CreditScore" })
          ] })
        ] }) }),
        r === "datapages" && /* @__PURE__ */ e("div", { className: "datapages-list glass", children: /* @__PURE__ */ a("table", { className: "premium-table", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: "Name" }),
            /* @__PURE__ */ e("th", { children: "Class" }),
            /* @__PURE__ */ e("th", { children: "Source" }),
            /* @__PURE__ */ e("th", { children: "Refresh" }),
            /* @__PURE__ */ e("th", { children: "Scope" })
          ] }) }),
          /* @__PURE__ */ a("tbody", { children: [
            /* @__PURE__ */ a("tr", { children: [
              /* @__PURE__ */ e("td", { children: "D_CustomerDetails" }),
              /* @__PURE__ */ e("td", { children: "Data-Customer" }),
              /* @__PURE__ */ e("td", { children: "Connect-REST" }),
              /* @__PURE__ */ e("td", { children: "1 Hour" }),
              /* @__PURE__ */ e("td", { children: "Thread" })
            ] }),
            /* @__PURE__ */ a("tr", { children: [
              /* @__PURE__ */ e("td", { children: "D_RiskProfile" }),
              /* @__PURE__ */ e("td", { children: "Data-Risk" }),
              /* @__PURE__ */ e("td", { children: "Data Transform" }),
              /* @__PURE__ */ e("td", { children: "Always" }),
              /* @__PURE__ */ e("td", { children: "Requestor" })
            ] })
          ] })
        ] }) })
      ] })
    ] })
  ] });
}, Ca = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wa
}, Symbol.toStringTag, { value: "Module" }));
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Sa = (s) => s.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ta = (s) => s.replace(
  /^([A-Z])|[\s-_]+(\w)/g,
  (t, r, n) => n ? n.toUpperCase() : r.toLowerCase()
), rt = (s) => {
  const t = Ta(s);
  return t.charAt(0).toUpperCase() + t.slice(1);
}, xt = (...s) => s.filter((t, r, n) => !!t && t.trim() !== "" && n.indexOf(t) === r).join(" ").trim(), Aa = (s) => {
  for (const t in s)
    if (t.startsWith("aria-") || t === "role" || t === "title")
      return !0;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Ea = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ra = ut(
  ({
    color: s = "currentColor",
    size: t = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: n,
    className: l = "",
    children: h,
    iconNode: o,
    ...i
  }, u) => De(
    "svg",
    {
      ref: u,
      ...Ea,
      width: t,
      height: t,
      stroke: s,
      strokeWidth: n ? Number(r) * 24 / Number(t) : r,
      className: xt("lucide", l),
      ...!h && !Aa(i) && { "aria-hidden": "true" },
      ...i
    },
    [
      ...o.map(([c, d]) => De(c, d)),
      ...Array.isArray(h) ? h : [h]
    ]
  )
);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H = (s, t) => {
  const r = ut(
    ({ className: n, ...l }, h) => De(Ra, {
      ref: h,
      iconNode: t,
      className: xt(
        `lucide-${Sa(rt(s))}`,
        `lucide-${s}`,
        n
      ),
      ...l
    })
  );
  return r.displayName = rt(s), r;
};
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Da = [
  ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
  ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }]
], Oa = H("circle-check-big", Da);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Pa = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m15 9-6 6", key: "1uzhvr" }],
  ["path", { d: "m9 9 6 6", key: "z0biqf" }]
], ka = H("circle-x", Pa);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ia = [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "12", cy: "5", r: "1", key: "gxeob9" }],
  ["circle", { cx: "12", cy: "19", r: "1", key: "lyex9k" }]
], _a = H("ellipsis-vertical", Ia);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const La = [
  [
    "path",
    {
      d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
      key: "1nclc0"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
], Ma = H("eye", La);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const ja = [
  [
    "path",
    {
      d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
      key: "sc7q7i"
    }
  ]
], $a = H("funnel", ja);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ua = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
], Fa = H("lock", Ua);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ha = [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
], Ba = H("plus", Ha);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const za = [
  ["path", { d: "m21 21-4.34-4.34", key: "14j7rj" }],
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }]
], Ga = H("search", za);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Va = [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ]
], nt = H("shield", Va);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Wa = [
  ["path", { d: "M12 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7", key: "1m0v6g" }],
  [
    "path",
    {
      d: "M18.375 2.625a1 1 0 0 1 3 3l-9.013 9.014a2 2 0 0 1-.853.505l-2.873.84a.5.5 0 0 1-.62-.62l.84-2.873a2 2 0 0 1 .506-.852z",
      key: "ohrbg2"
    }
  ]
], qa = H("square-pen", Wa);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ya = [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
], Qa = H("trash-2", Ya);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ja = [
  ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
  ["path", { d: "M16 3.128a4 4 0 0 1 0 7.744", key: "16gr8j" }],
  ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
  ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }]
], Ka = H("users", Ja), Za = () => {
  const [s, t] = k("operators"), [r, n] = k([]), [l, h] = k(!0), [o, i] = k("");
  Be(() => {
    u();
  }, []);
  const u = async () => {
    try {
      h(!0);
      const d = await fetch("http://localhost:8080/api/security/operators");
      if (d.ok) {
        const b = await d.json();
        n(b);
      }
    } catch (d) {
      console.error("Error fetching operators:", d);
    } finally {
      h(!1);
    }
  };
  return /* @__PURE__ */ a("div", { className: "security-designer-container", children: [
    /* @__PURE__ */ a("div", { className: "security-sidebar", children: [
      /* @__PURE__ */ a("div", { className: "sidebar-brand", children: [
        /* @__PURE__ */ e(nt, { size: 24, color: "#00d1ff" }),
        /* @__PURE__ */ e("span", { children: "Security" })
      ] }),
      /* @__PURE__ */ a("nav", { className: "security-nav", children: [
        /* @__PURE__ */ a(
          "button",
          {
            className: `nav-item ${s === "operators" ? "active" : ""}`,
            onClick: () => t("operators"),
            children: [
              /* @__PURE__ */ e(Ka, { size: 20 }),
              /* @__PURE__ */ e("span", { children: "Operators" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            className: `nav-item ${s === "groups" ? "active" : ""}`,
            onClick: () => t("groups"),
            children: [
              /* @__PURE__ */ e(nt, { size: 20 }),
              /* @__PURE__ */ e("span", { children: "Access Groups" })
            ]
          }
        ),
        /* @__PURE__ */ a(
          "button",
          {
            className: `nav-item ${s === "roles" ? "active" : ""}`,
            onClick: () => t("roles"),
            children: [
              /* @__PURE__ */ e(Fa, { size: 20 }),
              /* @__PURE__ */ e("span", { children: "Access Roles" })
            ]
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("main", { className: "security-main", children: [
      s === "operators" && /* @__PURE__ */ a("div", { className: "security-content-area", children: [
        /* @__PURE__ */ a("div", { className: "security-header", children: [
          /* @__PURE__ */ a("div", { className: "header-left", children: [
            /* @__PURE__ */ e("h2", { children: "Operators" }),
            /* @__PURE__ */ a("span", { className: "count-badge", children: [
              r.length,
              " users"
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: "header-right", children: [
            /* @__PURE__ */ a("div", { className: "search-box", children: [
              /* @__PURE__ */ e(Ga, { size: 18 }),
              /* @__PURE__ */ e(
                "input",
                {
                  type: "text",
                  placeholder: "Search operators...",
                  value: o,
                  onChange: (d) => i(d.target.value)
                }
              )
            ] }),
            /* @__PURE__ */ e("button", { className: "icon-btn", children: /* @__PURE__ */ e($a, { size: 18 }) }),
            /* @__PURE__ */ a("button", { className: "primary-btn", children: [
              /* @__PURE__ */ e(Ba, { size: 18 }),
              /* @__PURE__ */ e("span", { children: "Create Operator" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ e("div", { className: "security-table-container", children: /* @__PURE__ */ a("table", { className: "security-table", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: "Operator ID" }),
            /* @__PURE__ */ e("th", { children: "Full Name" }),
            /* @__PURE__ */ e("th", { children: "Access Group" }),
            /* @__PURE__ */ e("th", { children: "Status" }),
            /* @__PURE__ */ e("th", { className: "text-right", children: "Actions" })
          ] }) }),
          /* @__PURE__ */ e("tbody", { children: l ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: "5", className: "text-center", children: "Loading operators..." }) }) : r.length === 0 ? /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: "5", className: "text-center", children: "No operators found." }) }) : r.filter(
            (d) => d.operatorId.toLowerCase().includes(o.toLowerCase()) || `${d.firstName} ${d.lastName}`.toLowerCase().includes(o.toLowerCase())
          ).map((d) => /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ a("div", { className: "operator-id-cell", children: [
              /* @__PURE__ */ a("div", { className: "avatar-small", children: [
                d.firstName.charAt(0),
                d.lastName.charAt(0)
              ] }),
              /* @__PURE__ */ e("span", { children: d.operatorId })
            ] }) }),
            /* @__PURE__ */ a("td", { children: [
              d.firstName,
              " ",
              d.lastName
            ] }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ e("span", { className: "access-group-tag", children: d.accessGroup ? d.accessGroup.groupName : "N/A" }) }),
            /* @__PURE__ */ e("td", { children: /* @__PURE__ */ a("div", { className: `status-pill ${d.active ? "active" : "inactive"}`, children: [
              d.active ? /* @__PURE__ */ e(Oa, { size: 14 }) : /* @__PURE__ */ e(ka, { size: 14 }),
              /* @__PURE__ */ e("span", { children: d.active ? "Active" : "Inactive" })
            ] }) }),
            /* @__PURE__ */ e("td", { className: "text-right", children: /* @__PURE__ */ a("div", { className: "action-row", children: [
              /* @__PURE__ */ e("button", { className: "icon-btn-sm", title: "View", children: /* @__PURE__ */ e(Ma, { size: 16 }) }),
              /* @__PURE__ */ e("button", { className: "icon-btn-sm", title: "Edit", children: /* @__PURE__ */ e(qa, { size: 16 }) }),
              /* @__PURE__ */ e("button", { className: "icon-btn-sm delete", title: "Delete", children: /* @__PURE__ */ e(Qa, { size: 16 }) }),
              /* @__PURE__ */ e("button", { className: "icon-btn-sm", children: /* @__PURE__ */ e(_a, { size: 16 }) })
            ] }) })
          ] }, d.operatorId)) })
        ] }) })
      ] }),
      s === "groups" && /* @__PURE__ */ e("div", { className: "placeholder-view", children: "Access Groups Management (Coming Soon)" }),
      s === "roles" && /* @__PURE__ */ e("div", { className: "placeholder-view", children: "Access Roles Management (Coming Soon)" })
    ] })
  ] });
}, Xa = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Za
}, Symbol.toStringTag, { value: "Module" })), er = ({ activeView: s }) => {
  const [t, r] = k(s === "Security" ? "Access Control" : "Pipelines"), n = [
    { id: 1, name: "AntiGravity Corp", type: "Org", children: [
      { id: 2, name: "Global Operations", type: "Division", children: [
        { id: 3, name: "Risk Management", type: "Unit" },
        { id: 4, name: "Customer Success", type: "Unit" }
      ] },
      { id: 5, name: "Technology", type: "Division", children: [
        { id: 6, name: "App Dev", type: "Unit" },
        { id: 7, name: "DevOps", type: "Unit" }
      ] }
    ] }
  ], l = [
    { id: 1, name: "LoanApp-Production", status: "Running", progress: 65, version: "v2.4.1" },
    { id: 2, name: "DecisionEngine-Beta", status: "Success", progress: 100, version: "v1.1.0" },
    { id: 3, name: "LegacyService-Patch", status: "Failed", progress: 30, version: "v0.9.8" }
  ];
  return /* @__PURE__ */ a("div", { className: "admin-console-container", children: [
    /* @__PURE__ */ e("div", { className: "admin-sub-navbar glass", children: /* @__PURE__ */ e("div", { className: "nav-tabs", children: s === "Security" ? /* @__PURE__ */ a(Re, { children: [
      /* @__PURE__ */ e("div", { className: `sub-tab ${t === "Access Control" ? "active" : ""}`, onClick: () => r("Access Control"), children: "Access Control" }),
      /* @__PURE__ */ e("div", { className: `sub-tab ${t === "Org Structure" ? "active" : ""}`, onClick: () => r("Org Structure"), children: "Org Structure" }),
      /* @__PURE__ */ e("div", { className: `sub-tab ${t === "Authentication" ? "active" : ""}`, onClick: () => r("Authentication"), children: "Authentication" })
    ] }) : /* @__PURE__ */ a(Re, { children: [
      /* @__PURE__ */ e("div", { className: `sub-tab ${t === "Pipelines" ? "active" : ""}`, onClick: () => r("Pipelines"), children: "Pipelines" }),
      /* @__PURE__ */ e("div", { className: `sub-tab ${t === "Job Scheduler" ? "active" : ""}`, onClick: () => r("Job Scheduler"), children: "Job Scheduler" }),
      /* @__PURE__ */ e("div", { className: `sub-tab ${t === "Settings" ? "active" : ""}`, onClick: () => r("Settings"), children: "Global Settings" })
    ] }) }) }),
    /* @__PURE__ */ a("main", { className: "admin-workspace", children: [
      t === "Org Structure" && /* @__PURE__ */ a("div", { className: "org-structure-view glass-inset animate-fade-in", children: [
        /* @__PURE__ */ e("h3", { children: "Organizational Hierarchy" }),
        /* @__PURE__ */ e("div", { className: "org-tree", children: /* @__PURE__ */ e(yt, { node: n[0] }) })
      ] }),
      t === "Pipelines" && /* @__PURE__ */ a("div", { className: "pipelines-view animate-fade-in", children: [
        /* @__PURE__ */ a("div", { className: "view-header", children: [
          /* @__PURE__ */ e("h3", { children: "Deployment Pipelines" }),
          /* @__PURE__ */ e("button", { className: "btn-primary", children: "+ New Pipeline" })
        ] }),
        /* @__PURE__ */ e("div", { className: "pipelines-list", children: l.map((h) => /* @__PURE__ */ a("div", { className: "pipeline-row glass", children: [
          /* @__PURE__ */ a("div", { className: "pipe-info", children: [
            /* @__PURE__ */ e("span", { className: "pipe-name", children: h.name }),
            /* @__PURE__ */ e("span", { className: "pipe-ver", children: h.version })
          ] }),
          /* @__PURE__ */ a("div", { className: "pipe-status-area", children: [
            /* @__PURE__ */ e("div", { className: `status-pill ${h.status.toLowerCase()}`, children: h.status }),
            /* @__PURE__ */ e("div", { className: "progress-bg", children: /* @__PURE__ */ e("div", { className: "progress-fill", style: { width: `${h.progress}%` } }) })
          ] }),
          /* @__PURE__ */ a("div", { className: "pipe-actions", children: [
            /* @__PURE__ */ e("button", { className: "icon-btn", children: "👁️" }),
            /* @__PURE__ */ e("button", { className: "icon-btn", children: "⚙️" })
          ] })
        ] }, h.id)) })
      ] }),
      t === "Access Control" && /* @__PURE__ */ e("div", { className: "access-control-view animate-fade-in", children: /* @__PURE__ */ a("div", { className: "role-matrix glass", children: [
        /* @__PURE__ */ a("header", { className: "matrix-header", children: [
          /* @__PURE__ */ e("h3", { children: "Functional Access Matrix" }),
          /* @__PURE__ */ a("div", { className: "role-selector", children: [
            /* @__PURE__ */ e("span", { children: "Role:" }),
            /* @__PURE__ */ a("select", { className: "premium-select", children: [
              /* @__PURE__ */ e("option", { children: "Administrator" }),
              /* @__PURE__ */ e("option", { children: "Case Worker" }),
              /* @__PURE__ */ e("option", { children: "Manager" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a("table", { className: "matrix-table", children: [
          /* @__PURE__ */ e("thead", { children: /* @__PURE__ */ a("tr", { children: [
            /* @__PURE__ */ e("th", { children: "Application Module / Action" }),
            /* @__PURE__ */ e("th", { children: "Create" }),
            /* @__PURE__ */ e("th", { children: "Read" }),
            /* @__PURE__ */ e("th", { children: "Update" }),
            /* @__PURE__ */ e("th", { children: "Delete" }),
            /* @__PURE__ */ e("th", { children: "Execute" })
          ] }) }),
          /* @__PURE__ */ a("tbody", { children: [
            /* @__PURE__ */ a("tr", { children: [
              /* @__PURE__ */ e("td", { children: "Loan Application Processing" }),
              /* @__PURE__ */ e("td", { children: "✅" }),
              /* @__PURE__ */ e("td", { children: "✅" }),
              /* @__PURE__ */ e("td", { children: "✅" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "✅" })
            ] }),
            /* @__PURE__ */ a("tr", { children: [
              /* @__PURE__ */ e("td", { children: "Credit Scoring Logic" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "✅" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "✅" })
            ] }),
            /* @__PURE__ */ a("tr", { children: [
              /* @__PURE__ */ e("td", { children: "Admin Settings" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "❌" })
            ] }),
            /* @__PURE__ */ a("tr", { children: [
              /* @__PURE__ */ e("td", { children: "Advanced Analytics" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "✅" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "❌" }),
              /* @__PURE__ */ e("td", { children: "✅" })
            ] })
          ] })
        ] })
      ] }) }),
      ["Authentication", "Job Scheduler", "Settings"].includes(t) && /* @__PURE__ */ e("div", { className: "placeholder-view glass-inset", children: /* @__PURE__ */ a("div", { className: "placeholder-content", children: [
        /* @__PURE__ */ e("span", { className: "icon", children: "🛠️" }),
        /* @__PURE__ */ a("h3", { children: [
          t,
          " configuration"
        ] }),
        /* @__PURE__ */ e("p", { children: "This panel is currently being established based on the environment specifications." })
      ] }) })
    ] })
  ] });
}, yt = ({ node: s }) => {
  const [t, r] = k(!0);
  return /* @__PURE__ */ a("div", { className: "tree-node", children: [
    /* @__PURE__ */ a("div", { className: `node-label-container ${s.type}`, onClick: () => r(!t), children: [
      /* @__PURE__ */ e("span", { className: "expand-handle", children: s.children ? t ? "▼" : "▶" : "•" }),
      /* @__PURE__ */ e("span", { className: "type-icon", children: s.type === "Org" ? "🏢" : s.type === "Division" ? "📁" : "👤" }),
      /* @__PURE__ */ e("span", { className: "name", children: s.name }),
      /* @__PURE__ */ e("span", { className: "type-badge", children: s.type })
    ] }),
    t && s.children && /* @__PURE__ */ e("div", { className: "node-children", children: s.children.map((n) => /* @__PURE__ */ e(yt, { node: n }, n.id)) })
  ] });
}, tr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: er
}, Symbol.toStringTag, { value: "Module" })), sr = () => {
  const [s, t] = k(1);
  return /* @__PURE__ */ a("div", { className: "blueprint-container", children: [
    /* @__PURE__ */ a("header", { className: "blueprint-header", children: [
      /* @__PURE__ */ a("div", { className: "header-content", children: [
        /* @__PURE__ */ e("h1", { children: "GenAI Blueprint Designer" }),
        /* @__PURE__ */ e("p", { children: "Describe your business process and let AI model the backbone." })
      ] }),
      /* @__PURE__ */ e("div", { className: "step-indicator", children: [1, 2, 3].map((r) => /* @__PURE__ */ e("div", { className: `indicator-dot ${s === r ? "active" : ""} ${s > r ? "done" : ""}` }, r)) })
    ] }),
    /* @__PURE__ */ a("main", { className: "blueprint-main", children: [
      s === 1 && /* @__PURE__ */ a("div", { className: "step-content animate-in slide-in-from-right", children: [
        /* @__PURE__ */ e("h2", { children: "What are we building today?" }),
        /* @__PURE__ */ e(
          "textarea",
          {
            placeholder: "e.g. A personal loan application process that includes credit check, income verification, and automatic approval for small amounts...",
            className: "blueprint-input glass"
          }
        ),
        /* @__PURE__ */ e("button", { className: "btn-primary", onClick: () => t(2), children: "Analyze Requirements →" })
      ] }),
      s === 2 && /* @__PURE__ */ a("div", { className: "step-content animate-in slide-in-from-right", children: [
        /* @__PURE__ */ e("h2", { children: "Proposed Case Structure" }),
        /* @__PURE__ */ a("div", { className: "proposal-grid", children: [
          /* @__PURE__ */ a("div", { className: "proposal-card glass", children: [
            /* @__PURE__ */ e("h3", { children: "Stages" }),
            /* @__PURE__ */ a("ul", { children: [
              /* @__PURE__ */ e("li", { children: "Submission" }),
              /* @__PURE__ */ e("li", { children: "Verification" }),
              /* @__PURE__ */ e("li", { children: "Decison" }),
              /* @__PURE__ */ e("li", { children: "Disbursement" })
            ] })
          ] }),
          /* @__PURE__ */ a("div", { className: "proposal-card glass", children: [
            /* @__PURE__ */ e("h3", { children: "Data Objects" }),
            /* @__PURE__ */ a("ul", { children: [
              /* @__PURE__ */ e("li", { children: "Applicant" }),
              /* @__PURE__ */ e("li", { children: "Financials" }),
              /* @__PURE__ */ e("li", { children: "CreditProfile" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ a("div", { className: "actions", children: [
          /* @__PURE__ */ e("button", { className: "btn-secondary", onClick: () => t(1), children: "Back" }),
          /* @__PURE__ */ e("button", { className: "btn-primary", onClick: () => t(3), children: "Generate Rulesets →" })
        ] })
      ] }),
      s === 3 && /* @__PURE__ */ a("div", { className: "step-content success", children: [
        /* @__PURE__ */ e("div", { className: "success-icon", children: "✨" }),
        /* @__PURE__ */ e("h2", { children: "Application Foundation Created" }),
        /* @__PURE__ */ e("p", { children: "We've generated 12 rules, 3 case types, and 5 integrations in your dev sandbox." }),
        /* @__PURE__ */ e("button", { className: "btn-primary", children: "Go to App Explorer" })
      ] })
    ] })
  ] });
}, ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sr
}, Symbol.toStringTag, { value: "Module" })), rr = () => /* @__PURE__ */ a("div", { className: "predictive-ops-container", children: [
  /* @__PURE__ */ a("header", { className: "designer-header", children: [
    /* @__PURE__ */ a("div", { className: "rule-info", children: [
      /* @__PURE__ */ e("span", { className: "rule-type-badge predictive", children: "PREDICTIVE OPS" }),
      /* @__PURE__ */ e("h2", { children: "Model Monitoring Console" })
    ] }),
    /* @__PURE__ */ a("div", { className: "designer-actions", children: [
      /* @__PURE__ */ e("button", { className: "btn-secondary", children: "Retrain Model" }),
      /* @__PURE__ */ e("button", { className: "btn-primary", children: "Deploy Champion" })
    ] })
  ] }),
  /* @__PURE__ */ a("main", { className: "predictive-content", children: [
    /* @__PURE__ */ a("div", { className: "model-summary glass", children: [
      /* @__PURE__ */ a("div", { className: "summary-item", children: [
        /* @__PURE__ */ e("label", { children: "Active Model" }),
        /* @__PURE__ */ e("span", { children: "LoanApproval_v4_H2O" })
      ] }),
      /* @__PURE__ */ a("div", { className: "summary-item", children: [
        /* @__PURE__ */ e("label", { children: "Lift" }),
        /* @__PURE__ */ e("span", { className: "green", children: "2.4x" })
      ] }),
      /* @__PURE__ */ a("div", { className: "summary-item", children: [
        /* @__PURE__ */ e("label", { children: "AUC" }),
        /* @__PURE__ */ e("span", { children: "0.89" })
      ] })
    ] }),
    /* @__PURE__ */ a("div", { className: "monitoring-grid", children: [
      /* @__PURE__ */ a("div", { className: "grid-item glass", children: [
        /* @__PURE__ */ e("h3", { children: "Model Performance (AUC Over Time)" }),
        /* @__PURE__ */ e("div", { className: "mock-chart line-chart", children: /* @__PURE__ */ e("svg", { viewBox: "0 0 400 100", className: "chart-svg", children: /* @__PURE__ */ e("polyline", { fill: "none", stroke: "#6366f1", strokeWidth: "2", points: "0,80 50,70 100,75 150,60 200,65 250,50 300,55 350,40 400,45" }) }) })
      ] }),
      /* @__PURE__ */ a("div", { className: "grid-item glass", children: [
        /* @__PURE__ */ e("h3", { children: "Adaptive Learning Propensities" }),
        /* @__PURE__ */ a("div", { className: "propensity-list", children: [
          /* @__PURE__ */ a("div", { className: "prop-item", children: [
            /* @__PURE__ */ e("span", { children: "High Earners" }),
            /* @__PURE__ */ e("div", { className: "bar-bg", children: /* @__PURE__ */ e("div", { className: "bar-fill", style: { width: "85%" } }) }),
            /* @__PURE__ */ e("span", { className: "pct", children: "85%" })
          ] }),
          /* @__PURE__ */ a("div", { className: "prop-item", children: [
            /* @__PURE__ */ e("span", { children: "First Time Borrowers" }),
            /* @__PURE__ */ e("div", { className: "bar-bg", children: /* @__PURE__ */ e("div", { className: "bar-fill", style: { width: "62%" } }) }),
            /* @__PURE__ */ e("span", { className: "pct", children: "62%" })
          ] })
        ] })
      ] })
    ] })
  ] })
] }), nr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: rr
}, Symbol.toStringTag, { value: "Module" })), lr = ["SUM", "AVERAGE", "COUNT", "MAX", "MIN", "CONCAT"], ir = ["WHENEVER_USED", "WHENEVER_CHANGED"], or = {
  targetProperty: "",
  expressionType: "SIMPLE",
  simpleExpression: { function: "SUM", sourceProperties: [""] },
  customExpression: "",
  changeTracking: "WHENEVER_USED"
}, cr = ({ payload: s, setPayload: t }) => {
  const { targetProperty: r, expressionType: n, simpleExpression: l, customExpression: h, changeTracking: o } = s, i = (l == null ? void 0 : l.sourceProperties) || [], u = (c) => t({ ...s, ...c });
  return /* @__PURE__ */ a("div", { className: "p-6 max-w-3xl mx-auto space-y-6", "data-testid": "expression-designer-form", children: [
    /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "Target Property" }),
      /* @__PURE__ */ e(
        "input",
        {
          "data-testid": "target-property-input",
          className: "w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none",
          placeholder: ".TotalAmount",
          value: r,
          onChange: (c) => u({ targetProperty: c.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "Expression Type" }),
      /* @__PURE__ */ a(
        "select",
        {
          "data-testid": "expression-type-select",
          className: "w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none",
          value: n,
          onChange: (c) => u({ expressionType: c.target.value }),
          children: [
            /* @__PURE__ */ e("option", { value: "SIMPLE", children: "SIMPLE" }),
            /* @__PURE__ */ e("option", { value: "CUSTOM", children: "CUSTOM" })
          ]
        }
      )
    ] }),
    n === "SIMPLE" && /* @__PURE__ */ a("div", { className: "space-y-4 p-4 bg-blue-50 border border-blue-200 rounded-lg", children: [
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "Function" }),
        /* @__PURE__ */ e(
          "select",
          {
            "data-testid": "function-select",
            className: "w-full px-3 py-2 border border-slate-300 rounded-md text-sm bg-white focus:ring-2 focus:ring-blue-500 outline-none",
            value: (l == null ? void 0 : l.function) || "SUM",
            onChange: (c) => u({ simpleExpression: { ...l, function: c.target.value } }),
            children: lr.map((c) => /* @__PURE__ */ e("option", { value: c, children: c }, c))
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { className: "space-y-2", children: [
        /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "Source Properties" }),
        /* @__PURE__ */ e("div", { "data-testid": "source-properties-list", className: "space-y-2", children: i.map((c, d) => /* @__PURE__ */ a("div", { className: "flex gap-2", children: [
          /* @__PURE__ */ e(
            "input",
            {
              className: "flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none",
              placeholder: ".PropertyName",
              value: c,
              onChange: (b) => {
                const g = [...i];
                g[d] = b.target.value, u({ simpleExpression: { ...l, sourceProperties: g } });
              }
            }
          ),
          i.length > 1 && /* @__PURE__ */ e(
            "button",
            {
              className: "px-2 text-red-500 hover:text-red-700 text-lg",
              onClick: () => {
                const b = i.filter((g, f) => f !== d);
                u({ simpleExpression: { ...l, sourceProperties: b } });
              },
              children: "×"
            }
          )
        ] }, d)) }),
        /* @__PURE__ */ e(
          "button",
          {
            "data-testid": "add-source-button",
            className: "px-3 py-1.5 text-sm font-medium text-blue-700 bg-white border border-blue-300 rounded-md hover:bg-blue-50",
            onClick: () => u({ simpleExpression: { ...l, sourceProperties: [...i, ""] } }),
            children: "+ Add Source Property"
          }
        )
      ] })
    ] }),
    n === "CUSTOM" && /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "Custom Expression" }),
      /* @__PURE__ */ e(
        "textarea",
        {
          className: "w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono h-32 focus:ring-2 focus:ring-blue-500 outline-none",
          placeholder: ".Amount * .TaxRate",
          value: h,
          onChange: (c) => u({ customExpression: c.target.value })
        }
      )
    ] }),
    /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "Change Tracking" }),
      /* @__PURE__ */ e(
        "select",
        {
          "data-testid": "change-tracking-select",
          className: "w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-2 focus:ring-blue-500 outline-none",
          value: o,
          onChange: (c) => u({ changeTracking: c.target.value }),
          children: ir.map((c) => /* @__PURE__ */ e("option", { value: c, children: c }, c))
        }
      )
    ] })
  ] });
}, dr = () => /* @__PURE__ */ e(
  F,
  {
    ruleType: "Rule-Declare-Expression",
    defaultPayload: or,
    renderUI: (s, t) => /* @__PURE__ */ e(cr, { payload: s, setPayload: t })
  }
), hr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: dr
}, Symbol.toStringTag, { value: "Module" })), ur = ["=", "!=", ">", "<", ">=", "<=", "IN"], mr = ["LITERAL", "PROPERTY", "PARAMETER"], pr = {
  expressionType: "SIMPLE",
  simpleConditions: [{ label: "A", property: "", operator: "=", value: "", valueType: "LITERAL" }],
  logicString: "A",
  advancedExpression: ""
}, br = (s) => {
  const t = s.length > 0 ? s[s.length - 1].label : "@";
  return String.fromCharCode(t.charCodeAt(0) + 1);
}, gr = ({ payload: s, setPayload: t }) => {
  const { expressionType: r, simpleConditions: n = [], logicString: l, advancedExpression: h } = s, o = (u) => t({ ...s, ...u }), i = (u, c, d) => {
    const b = [...n];
    b[u] = { ...b[u], [c]: d }, o({ simpleConditions: b });
  };
  return /* @__PURE__ */ a("div", { className: "p-6 max-w-5xl mx-auto space-y-6", "data-testid": "when-rule-designer-form", children: [
    /* @__PURE__ */ a("div", { className: "flex items-center gap-2", "data-testid": "expression-type-toggle", children: [
      /* @__PURE__ */ e("label", { className: "text-sm font-semibold text-slate-700 mr-2", children: "Expression Type" }),
      ["SIMPLE", "ADVANCED"].map((u) => /* @__PURE__ */ e(
        "button",
        {
          className: `px-4 py-1.5 text-sm font-medium rounded-md border transition-colors ${r === u ? "bg-blue-600 text-white border-blue-600" : "bg-white text-slate-600 border-slate-300 hover:bg-slate-50"}`,
          onClick: () => o({ expressionType: u }),
          children: u
        },
        u
      ))
    ] }),
    r === "SIMPLE" && /* @__PURE__ */ a("div", { className: "space-y-4", children: [
      /* @__PURE__ */ e("div", { className: "overflow-auto border border-slate-200 rounded-lg bg-white shadow-sm", children: /* @__PURE__ */ a("table", { className: "w-full text-sm text-left", "data-testid": "conditions-table", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-100 border-b border-slate-200", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: "px-3 py-2 font-semibold text-slate-600 w-16", children: "Label" }),
          /* @__PURE__ */ e("th", { className: "px-3 py-2 font-semibold text-slate-600", children: "Property" }),
          /* @__PURE__ */ e("th", { className: "px-3 py-2 font-semibold text-slate-600 w-28", children: "Operator" }),
          /* @__PURE__ */ e("th", { className: "px-3 py-2 font-semibold text-slate-600", children: "Value" }),
          /* @__PURE__ */ e("th", { className: "px-3 py-2 font-semibold text-slate-600 w-32", children: "Value Type" }),
          /* @__PURE__ */ e("th", { className: "px-3 py-2 w-12" })
        ] }) }),
        /* @__PURE__ */ e("tbody", { children: n.map((u, c) => /* @__PURE__ */ a("tr", { className: "border-b border-slate-100 last:border-0 hover:bg-slate-50", children: [
          /* @__PURE__ */ e("td", { className: "px-3 py-2", children: /* @__PURE__ */ e("span", { className: "inline-flex items-center justify-center w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold text-xs", children: u.label }) }),
          /* @__PURE__ */ e("td", { className: "px-3 py-1", children: /* @__PURE__ */ e(
            "input",
            {
              className: "w-full px-2 py-1.5 border border-slate-300 rounded text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none",
              placeholder: ".Amount",
              value: u.property,
              onChange: (d) => i(c, "property", d.target.value)
            }
          ) }),
          /* @__PURE__ */ e("td", { className: "px-3 py-1", children: /* @__PURE__ */ e(
            "select",
            {
              className: "w-full px-2 py-1.5 border border-slate-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none",
              value: u.operator,
              onChange: (d) => i(c, "operator", d.target.value),
              children: ur.map((d) => /* @__PURE__ */ e("option", { value: d, children: d }, d))
            }
          ) }),
          /* @__PURE__ */ e("td", { className: "px-3 py-1", children: /* @__PURE__ */ e(
            "input",
            {
              className: "w-full px-2 py-1.5 border border-slate-300 rounded text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none",
              placeholder: "100000",
              value: u.value,
              onChange: (d) => i(c, "value", d.target.value)
            }
          ) }),
          /* @__PURE__ */ e("td", { className: "px-3 py-1", children: /* @__PURE__ */ e(
            "select",
            {
              className: "w-full px-2 py-1.5 border border-slate-300 rounded text-sm focus:ring-2 focus:ring-blue-500 outline-none",
              value: u.valueType,
              onChange: (d) => i(c, "valueType", d.target.value),
              children: mr.map((d) => /* @__PURE__ */ e("option", { value: d, children: d }, d))
            }
          ) }),
          /* @__PURE__ */ e("td", { className: "px-3 py-1 text-center", children: n.length > 1 && /* @__PURE__ */ e(
            "button",
            {
              className: "text-red-400 hover:text-red-600 text-lg",
              onClick: () => {
                const d = n.filter((b, g) => g !== c);
                o({ simpleConditions: d });
              },
              children: "×"
            }
          ) })
        ] }, c)) })
      ] }) }),
      /* @__PURE__ */ e(
        "button",
        {
          "data-testid": "add-condition-button",
          className: "px-3 py-1.5 text-sm font-medium text-blue-700 bg-white border border-blue-300 rounded-md hover:bg-blue-50",
          onClick: () => {
            const u = br(n);
            o({
              simpleConditions: [...n, { label: u, property: "", operator: "=", value: "", valueType: "LITERAL" }]
            });
          },
          children: "+ Add Condition"
        }
      ),
      /* @__PURE__ */ a("div", { className: "space-y-1", children: [
        /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "Logic String" }),
        /* @__PURE__ */ e(
          "input",
          {
            "data-testid": "logic-string-input",
            className: "w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono focus:ring-2 focus:ring-blue-500 outline-none",
            placeholder: "A AND B OR C",
            value: l,
            onChange: (u) => o({ logicString: u.target.value })
          }
        ),
        /* @__PURE__ */ e("p", { className: "text-xs text-slate-500", children: 'Combine condition labels with AND, OR, NOT. E.g. "A AND (B OR C)"' })
      ] })
    ] }),
    r === "ADVANCED" && /* @__PURE__ */ a("div", { className: "space-y-1", children: [
      /* @__PURE__ */ e("label", { className: "block text-sm font-semibold text-slate-700", children: "SpEL Expression" }),
      /* @__PURE__ */ e(
        "textarea",
        {
          className: "w-full px-3 py-2 border border-slate-300 rounded-md text-sm font-mono h-40 focus:ring-2 focus:ring-blue-500 outline-none",
          placeholder: ".Customer.CreditScore > 700 && .Loan.Amount < 500000",
          value: h,
          onChange: (u) => o({ advancedExpression: u.target.value })
        }
      )
    ] })
  ] });
}, fr = () => /* @__PURE__ */ e(
  F,
  {
    ruleType: "Rule-Obj-When",
    defaultPayload: pr,
    renderUI: (s, t) => /* @__PURE__ */ e(gr, { payload: s, setPayload: t })
  }
), vr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fr
}, Symbol.toStringTag, { value: "Module" })), Nr = {
  harnessType: "PERFORM",
  harnessLayout: "SINGLE_COLUMN",
  sections: [],
  headerConfig: {},
  actionButtons: []
}, xr = ["PERFORM", "REVIEW", "CONFIRM", "NEW", "CUSTOM"], yr = ["SINGLE_COLUMN", "TWO_COLUMN", "THREE_COLUMN_CONSTELLATION", "TABBED", "WIZARD"], wr = ["MAIN", "LEFT_SUMMARY", "RIGHT_UTILITIES", "HEADER", "FOOTER", "TAB"], Cr = ["PRIMARY", "SECONDARY", "DANGER", "LINK"], Sr = ({ payload: s, setPayload: t }) => {
  const { sections: r = [], actionButtons: n = [] } = s, l = (d, b) => t({ ...s, [d]: b }), h = (d, b, g, f, y) => l(b, d.map((w, v) => v === g ? { ...w, [f]: y } : w)), o = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white", i = "px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50", u = "px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider", c = "px-3 py-1.5 border-t border-slate-100";
  return /* @__PURE__ */ a("div", { className: "p-6 space-y-6", "data-testid": "harness-designer-form", children: [
    /* @__PURE__ */ a("section", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Harness Type" }),
        /* @__PURE__ */ e(
          "select",
          {
            "data-testid": "harness-type-select",
            className: o,
            value: s.harnessType,
            onChange: (d) => l("harnessType", d.target.value),
            children: xr.map((d) => /* @__PURE__ */ e("option", { children: d }, d))
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Layout" }),
        /* @__PURE__ */ e(
          "select",
          {
            "data-testid": "harness-layout-select",
            className: o,
            value: s.harnessLayout,
            onChange: (d) => l("harnessLayout", d.target.value),
            children: yr.map((d) => /* @__PURE__ */ e("option", { children: d }, d))
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Sections" }),
        /* @__PURE__ */ e(
          "button",
          {
            "data-testid": "add-section-button",
            className: i,
            onClick: () => l("sections", [...r, { id: `s${r.length + 1}`, sectionRef: "", region: "MAIN" }]),
            children: "+ Add Section"
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": "sections-list", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: u, children: "Section Ref" }),
          /* @__PURE__ */ e("th", { className: u, style: { width: 180 }, children: "Region" }),
          /* @__PURE__ */ e("th", { className: u, style: { width: 48 } })
        ] }) }),
        /* @__PURE__ */ a("tbody", { children: [
          r.map((d, b) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
            /* @__PURE__ */ e("td", { className: c, children: /* @__PURE__ */ e(
              "input",
              {
                className: o,
                value: d.sectionRef,
                onChange: (g) => h(r, "sections", b, "sectionRef", g.target.value)
              }
            ) }),
            /* @__PURE__ */ e("td", { className: c, children: /* @__PURE__ */ e(
              "select",
              {
                className: o,
                value: d.region,
                onChange: (g) => h(r, "sections", b, "region", g.target.value),
                children: wr.map((g) => /* @__PURE__ */ e("option", { children: g }, g))
              }
            ) }),
            /* @__PURE__ */ e("td", { className: `${c} text-center`, children: /* @__PURE__ */ e(
              "button",
              {
                className: "text-slate-400 hover:text-red-500",
                onClick: () => l("sections", r.filter((g, f) => f !== b)),
                children: "✕"
              }
            ) })
          ] }, b)),
          r.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 3, className: "p-4 text-center text-slate-400 text-sm", children: "No sections defined" }) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Action Buttons" }),
        /* @__PURE__ */ e(
          "button",
          {
            "data-testid": "add-action-button",
            className: i,
            onClick: () => l("actionButtons", [...n, { id: `btn${n.length + 1}`, label: "", type: "PRIMARY" }]),
            children: "+ Add Button"
          }
        )
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": "action-buttons-list", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: u, children: "Label" }),
          /* @__PURE__ */ e("th", { className: u, style: { width: 160 }, children: "Type" }),
          /* @__PURE__ */ e("th", { className: u, style: { width: 48 } })
        ] }) }),
        /* @__PURE__ */ a("tbody", { children: [
          n.map((d, b) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
            /* @__PURE__ */ e("td", { className: c, children: /* @__PURE__ */ e(
              "input",
              {
                className: o,
                value: d.label,
                onChange: (g) => h(n, "actionButtons", b, "label", g.target.value)
              }
            ) }),
            /* @__PURE__ */ e("td", { className: c, children: /* @__PURE__ */ e(
              "select",
              {
                className: o,
                value: d.type,
                onChange: (g) => h(n, "actionButtons", b, "type", g.target.value),
                children: Cr.map((g) => /* @__PURE__ */ e("option", { children: g }, g))
              }
            ) }),
            /* @__PURE__ */ e("td", { className: `${c} text-center`, children: /* @__PURE__ */ e(
              "button",
              {
                className: "text-slate-400 hover:text-red-500",
                onClick: () => l("actionButtons", n.filter((g, f) => f !== b)),
                children: "✕"
              }
            ) })
          ] }, b)),
          n.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 3, className: "p-4 text-center text-slate-400 text-sm", children: "No action buttons defined" }) })
        ] })
      ] }) })
    ] })
  ] });
};
function Tr() {
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: "Rule-HTML-Harness",
      defaultPayload: Nr,
      renderUI: (s, t) => /* @__PURE__ */ e(Sr, { payload: s, setPayload: t })
    }
  );
}
const Ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Tr
}, Symbol.toStringTag, { value: "Module" })), Er = {
  actionType: "CONNECTOR",
  harness: "",
  preProcessing: [],
  postProcessing: [],
  validateForm: !0,
  enableSaveForLater: !1
}, Rr = ["CONNECTOR", "LOCAL"], Dr = ["DATA_TRANSFORM", "ACTIVITY", "SET_PROPERTY"], lt = ({ testId: s, addTestId: t, label: r, items: n, onChange: l }) => {
  const h = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white", o = "px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider", i = "px-3 py-1.5 border-t border-slate-100";
  return /* @__PURE__ */ a("section", { children: [
    /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
      /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: r }),
      /* @__PURE__ */ e(
        "button",
        {
          "data-testid": t,
          className: "px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50",
          onClick: () => l([...n, { type: "DATA_TRANSFORM", ruleName: "" }]),
          children: "+ Add"
        }
      )
    ] }),
    /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": s, children: [
      /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
        /* @__PURE__ */ e("th", { className: o, style: { width: 180 }, children: "Type" }),
        /* @__PURE__ */ e("th", { className: o, children: "Rule Name" }),
        /* @__PURE__ */ e("th", { className: o, style: { width: 48 } })
      ] }) }),
      /* @__PURE__ */ a("tbody", { children: [
        n.map((u, c) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
          /* @__PURE__ */ e("td", { className: i, children: /* @__PURE__ */ e(
            "select",
            {
              className: h,
              value: u.type,
              onChange: (d) => l(n.map((b, g) => g === c ? { ...b, type: d.target.value } : b)),
              children: Dr.map((d) => /* @__PURE__ */ e("option", { children: d }, d))
            }
          ) }),
          /* @__PURE__ */ e("td", { className: i, children: /* @__PURE__ */ e(
            "input",
            {
              className: h,
              value: u.ruleName,
              onChange: (d) => l(n.map((b, g) => g === c ? { ...b, ruleName: d.target.value } : b))
            }
          ) }),
          /* @__PURE__ */ e("td", { className: `${i} text-center`, children: /* @__PURE__ */ e(
            "button",
            {
              className: "text-slate-400 hover:text-red-500",
              onClick: () => l(n.filter((d, b) => b !== c)),
              children: "✕"
            }
          ) })
        ] }, c)),
        n.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 3, className: "p-4 text-center text-slate-400 text-sm", children: "None" }) })
      ] })
    ] }) })
  ] });
}, Or = ({ payload: s, setPayload: t }) => {
  const r = (l, h) => t({ ...s, [l]: h }), n = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 outline-none bg-white";
  return /* @__PURE__ */ a("div", { className: "p-6 space-y-6", "data-testid": "flowaction-designer-form", children: [
    /* @__PURE__ */ a("section", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Action Type" }),
        /* @__PURE__ */ e(
          "select",
          {
            "data-testid": "action-type-select",
            className: n,
            value: s.actionType,
            onChange: (l) => r("actionType", l.target.value),
            children: Rr.map((l) => /* @__PURE__ */ e("option", { children: l }, l))
          }
        )
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: "block text-xs font-semibold text-slate-600 mb-1", children: "Harness Reference" }),
        /* @__PURE__ */ e(
          "input",
          {
            "data-testid": "harness-input",
            className: n,
            value: s.harness,
            onChange: (l) => r("harness", l.target.value),
            placeholder: "e.g. Perform"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ e(
      lt,
      {
        label: "Pre-Processing",
        testId: "pre-processing-table",
        addTestId: "add-pre-button",
        items: s.preProcessing,
        onChange: (l) => r("preProcessing", l)
      }
    ),
    /* @__PURE__ */ e(
      lt,
      {
        label: "Post-Processing",
        testId: "post-processing-table",
        addTestId: "add-post-button",
        items: s.postProcessing,
        onChange: (l) => r("postProcessing", l)
      }
    ),
    /* @__PURE__ */ a("section", { className: "flex items-center gap-6", children: [
      /* @__PURE__ */ a("label", { className: "flex items-center gap-2 text-sm text-slate-700", children: [
        /* @__PURE__ */ e(
          "input",
          {
            "data-testid": "validate-form-checkbox",
            type: "checkbox",
            checked: s.validateForm,
            onChange: (l) => r("validateForm", l.target.checked)
          }
        ),
        "Validate Form"
      ] }),
      /* @__PURE__ */ a("label", { className: "flex items-center gap-2 text-sm text-slate-700", children: [
        /* @__PURE__ */ e(
          "input",
          {
            type: "checkbox",
            checked: s.enableSaveForLater,
            onChange: (l) => r("enableSaveForLater", l.target.checked)
          }
        ),
        "Enable Save For Later"
      ] })
    ] })
  ] });
};
function Pr() {
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: "Rule-Obj-FlowAction",
      defaultPayload: Er,
      renderUI: (s, t) => /* @__PURE__ */ e(Or, { payload: s, setPayload: t })
    }
  );
}
const kr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pr
}, Symbol.toStringTag, { value: "Module" })), Ir = {
  correspondenceType: "EMAIL",
  subject: "",
  bodyTemplate: "",
  fromAddress: "",
  toAddresses: [],
  variables: {}
}, _r = ["EMAIL", "SMS", "PUSH", "IN_APP"], Lr = ({ payload: s, setPayload: t }) => {
  const { correspondenceType: r, subject: n, bodyTemplate: l, fromAddress: h, toAddresses: o = [], variables: i = {} } = s, u = Object.entries(i), c = (x, R) => t({ ...s, [x]: R }), d = () => c("toAddresses", [...o, ""]), b = (x, R) => {
    const I = [...o];
    I[x] = R, c("toAddresses", I);
  }, g = (x) => c("toAddresses", o.filter((R, I) => I !== x)), f = () => c("variables", { ...i, ["NewVar" + (u.length + 1)]: "" }), y = (x, R, I) => {
    const L = {};
    for (const [q, j] of Object.entries(i))
      L[q === x ? R : q] = q === x ? I : j;
    c("variables", L);
  }, w = (x) => {
    const R = { ...i };
    delete R[x], c("variables", R);
  }, v = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white", p = "block text-xs font-semibold text-slate-600 mb-1", S = "px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50", O = "px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider", N = "px-3 py-1.5 border-t border-slate-100";
  return /* @__PURE__ */ a("div", { className: "p-6 space-y-6", "data-testid": "correspondence-designer-form", children: [
    /* @__PURE__ */ a("section", { className: "grid grid-cols-2 gap-4", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: p, children: "Correspondence Type" }),
        /* @__PURE__ */ e("select", { "data-testid": "corr-type-select", className: v, value: r, onChange: (x) => c("correspondenceType", x.target.value), children: _r.map((x) => /* @__PURE__ */ e("option", { value: x, children: x }, x)) })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: p, children: "Subject" }),
        /* @__PURE__ */ e("input", { "data-testid": "subject-input", className: v, value: n, onChange: (x) => c("subject", x.target.value), placeholder: "Email subject line" })
      ] })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ e("label", { className: p, children: "Body Template" }),
      /* @__PURE__ */ e("textarea", { "data-testid": "body-template-textarea", className: `${v} min-h-[160px] font-mono`, value: l, onChange: (x) => c("bodyTemplate", x.target.value), placeholder: "Use <<.PropertyName>> for placeholders" })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ e("label", { className: p, children: "From Address" }),
      /* @__PURE__ */ e("input", { "data-testid": "from-address-input", className: v, value: h, onChange: (x) => c("fromAddress", x.target.value), placeholder: "noreply@company.com" })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "To Addresses" }),
        /* @__PURE__ */ e("button", { "data-testid": "add-to-button", className: S, onClick: d, children: "+ Add" })
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", "data-testid": "to-addresses-list", children: o.length === 0 ? /* @__PURE__ */ e("p", { className: "p-4 text-center text-slate-400 text-sm", children: "No recipients" }) : /* @__PURE__ */ e("ul", { className: "divide-y divide-slate-100", children: o.map((x, R) => /* @__PURE__ */ a("li", { className: "flex items-center gap-2 px-3 py-1.5", children: [
        /* @__PURE__ */ e("input", { className: `${v} flex-1`, value: x, onChange: (I) => b(R, I.target.value), placeholder: "<<.CustomerEmail>>" }),
        /* @__PURE__ */ e("button", { className: "text-slate-400 hover:text-red-500", onClick: () => g(R), children: "✕" })
      ] }, R)) }) })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Variables" }),
        /* @__PURE__ */ e("button", { "data-testid": "add-variable-button", className: S, onClick: f, children: "+ Add" })
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": "variables-table", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: O, children: "Template Variable" }),
          /* @__PURE__ */ e("th", { className: O, children: "Property Path" }),
          /* @__PURE__ */ e("th", { className: O, style: { width: 48 } })
        ] }) }),
        /* @__PURE__ */ a("tbody", { children: [
          u.map(([x, R]) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
            /* @__PURE__ */ e("td", { className: N, children: /* @__PURE__ */ e("input", { className: v, value: x, onChange: (I) => y(x, I.target.value, R) }) }),
            /* @__PURE__ */ e("td", { className: N, children: /* @__PURE__ */ e("input", { className: v, value: R, onChange: (I) => y(x, x, I.target.value), placeholder: ".PropertyPath" }) }),
            /* @__PURE__ */ e("td", { className: `${N} text-center`, children: /* @__PURE__ */ e("button", { className: "text-slate-400 hover:text-red-500", onClick: () => w(x), children: "✕" }) })
          ] }, x)),
          u.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 3, className: "p-4 text-center text-slate-400 text-sm", children: "No variables mapped" }) })
        ] })
      ] }) })
    ] })
  ] });
};
function Mr() {
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: "Rule-Obj-Corr",
      defaultPayload: Ir,
      renderUI: (s, t) => /* @__PURE__ */ e(Lr, { payload: s, setPayload: t })
    }
  );
}
const jr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mr
}, Symbol.toStringTag, { value: "Module" })), $r = {
  endpointUrl: "",
  httpMethod: "GET",
  authentication: { authType: "NONE", profileRef: "" },
  requestHeaders: {},
  timeoutMs: 1e4,
  resilience: { retryCount: 3, circuitBreakerThreshold: 5 }
}, Ur = ["GET", "POST", "PUT", "PATCH", "DELETE"], Fr = ["NONE", "BASIC", "OAUTH2", "API_KEY"], Hr = ({ payload: s, setPayload: t }) => {
  const { endpointUrl: r, httpMethod: n, authentication: l = {}, requestHeaders: h = {}, timeoutMs: o, resilience: i = {} } = s, u = Object.entries(h), c = (N, x) => t({ ...s, [N]: x }), d = (N, x) => c("authentication", { ...l, [N]: x }), b = (N, x) => c("resilience", { ...i, [N]: x }), g = () => c("requestHeaders", { ...h, ["X-Header-" + (u.length + 1)]: "" }), f = (N, x, R) => {
    const I = {};
    for (const [L, q] of Object.entries(h))
      I[L === N ? x : L] = L === N ? R : q;
    c("requestHeaders", I);
  }, y = (N) => {
    const x = { ...h };
    delete x[N], c("requestHeaders", x);
  }, w = "w-full px-2 py-1.5 text-sm border border-slate-200 rounded focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none bg-white", v = "block text-xs font-semibold text-slate-600 mb-1", p = "px-3 py-1.5 text-sm font-medium bg-white border border-slate-300 rounded shadow-sm hover:bg-slate-50", S = "px-3 py-2 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider", O = "px-3 py-1.5 border-t border-slate-100";
  return /* @__PURE__ */ a("div", { className: "p-6 space-y-6", "data-testid": "rest-connector-designer-form", children: [
    /* @__PURE__ */ a("section", { className: "grid grid-cols-[1fr_160px] gap-4", children: [
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: v, children: "Endpoint URL" }),
        /* @__PURE__ */ e("input", { "data-testid": "endpoint-url-input", className: w, value: r, onChange: (N) => c("endpointUrl", N.target.value), placeholder: "https://api.example.com/resource" })
      ] }),
      /* @__PURE__ */ a("div", { children: [
        /* @__PURE__ */ e("label", { className: v, children: "HTTP Method" }),
        /* @__PURE__ */ e("select", { "data-testid": "http-method-select", className: w, value: n, onChange: (N) => c("httpMethod", N.target.value), children: Ur.map((N) => /* @__PURE__ */ e("option", { value: N, children: N }, N)) })
      ] })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700 mb-2", children: "Authentication" }),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-2 gap-4", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: v, children: "Auth Type" }),
          /* @__PURE__ */ e("select", { "data-testid": "auth-type-select", className: w, value: l.authType, onChange: (N) => d("authType", N.target.value), children: Fr.map((N) => /* @__PURE__ */ e("option", { value: N, children: N }, N)) })
        ] }),
        l.authType !== "NONE" && /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: v, children: "Profile Reference" }),
          /* @__PURE__ */ e("input", { className: w, value: l.profileRef || "", onChange: (N) => d("profileRef", N.target.value), placeholder: "Auth profile ID" })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ a("div", { className: "flex items-center justify-between mb-2", children: [
        /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700", children: "Request Headers" }),
        /* @__PURE__ */ e("button", { "data-testid": "add-header-button", className: p, onClick: g, children: "+ Add" })
      ] }),
      /* @__PURE__ */ e("div", { className: "bg-white border border-slate-200 rounded-lg overflow-hidden", children: /* @__PURE__ */ a("table", { className: "w-full text-sm", "data-testid": "headers-table", children: [
        /* @__PURE__ */ e("thead", { className: "bg-slate-50", children: /* @__PURE__ */ a("tr", { children: [
          /* @__PURE__ */ e("th", { className: S, children: "Header Name" }),
          /* @__PURE__ */ e("th", { className: S, children: "Value" }),
          /* @__PURE__ */ e("th", { className: S, style: { width: 48 } })
        ] }) }),
        /* @__PURE__ */ a("tbody", { children: [
          u.map(([N, x]) => /* @__PURE__ */ a("tr", { className: "hover:bg-slate-50", children: [
            /* @__PURE__ */ e("td", { className: O, children: /* @__PURE__ */ e("input", { className: w, value: N, onChange: (R) => f(N, R.target.value, x) }) }),
            /* @__PURE__ */ e("td", { className: O, children: /* @__PURE__ */ e("input", { className: w, value: x, onChange: (R) => f(N, N, R.target.value) }) }),
            /* @__PURE__ */ e("td", { className: `${O} text-center`, children: /* @__PURE__ */ e("button", { className: "text-slate-400 hover:text-red-500", onClick: () => y(N), children: "✕" }) })
          ] }, N)),
          u.length === 0 && /* @__PURE__ */ e("tr", { children: /* @__PURE__ */ e("td", { colSpan: 3, className: "p-4 text-center text-slate-400 text-sm", children: "No headers" }) })
        ] })
      ] }) })
    ] }),
    /* @__PURE__ */ a("section", { children: [
      /* @__PURE__ */ e("h3", { className: "text-sm font-bold text-slate-700 mb-2", children: "Timeout & Resilience" }),
      /* @__PURE__ */ a("div", { className: "grid grid-cols-3 gap-4", children: [
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: v, children: "Timeout (ms)" }),
          /* @__PURE__ */ e("input", { "data-testid": "timeout-input", type: "number", className: w, value: o, onChange: (N) => c("timeoutMs", Number(N.target.value)) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: v, children: "Retry Count" }),
          /* @__PURE__ */ e("input", { "data-testid": "retry-count-input", type: "number", className: w, value: i.retryCount, onChange: (N) => b("retryCount", Number(N.target.value)) })
        ] }),
        /* @__PURE__ */ a("div", { children: [
          /* @__PURE__ */ e("label", { className: v, children: "Circuit Breaker Threshold" }),
          /* @__PURE__ */ e("input", { type: "number", className: w, value: i.circuitBreakerThreshold, onChange: (N) => b("circuitBreakerThreshold", Number(N.target.value)) })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ e("section", { children: /* @__PURE__ */ e("button", { "data-testid": "test-connection-button", className: "px-4 py-2 text-sm font-semibold bg-emerald-600 text-white rounded shadow-sm hover:bg-emerald-700", children: "▶ Test Connection" }) })
  ] });
};
function Br() {
  return /* @__PURE__ */ e(
    F,
    {
      ruleType: "Rule-Connect-REST",
      defaultPayload: $r,
      renderUI: (s, t) => /* @__PURE__ */ e(Hr, { payload: s, setPayload: t })
    }
  );
}
const zr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Br
}, Symbol.toStringTag, { value: "Module" }));
export {
  Qr as default,
  Yr as navItems,
  qt as routes
};
