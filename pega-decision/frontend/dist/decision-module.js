import { jsx as l, jsxs as g } from "react/jsx-runtime";
import { lazy as de, Suspense as Vt, useState as C, useEffect as Je, useCallback as Ve } from "react";
import { Routes as Kt, Route as Gt, useNavigate as Be, useParams as Ke } from "react-router-dom";
const Xt = de(() => Promise.resolve().then(() => an)), Qt = de(() => Promise.resolve().then(() => Ur)), Zt = de(() => Promise.resolve().then(() => Jr)), Yt = de(() => Promise.resolve().then(() => Kr)), en = de(() => Promise.resolve().then(() => Qr)), tn = de(() => Promise.resolve().then(() => Yr)), nn = de(() => Promise.resolve().then(() => oo)), rn = [
  { path: "/studio/decisions", element: /* @__PURE__ */ l(Xt, {}) },
  { path: "/studio/decisions/tables", element: /* @__PURE__ */ l(Qt, {}) },
  { path: "/studio/decisions/tables/:id", element: /* @__PURE__ */ l(Zt, {}) },
  { path: "/studio/decisions/trees", element: /* @__PURE__ */ l(Yt, {}) },
  { path: "/studio/decisions/trees/:id", element: /* @__PURE__ */ l(en, {}) },
  { path: "/studio/decisions/when", element: /* @__PURE__ */ l(tn, {}) },
  { path: "/studio/decisions/when/:id", element: /* @__PURE__ */ l(nn, {}) }
], lo = [
  { label: "Decision Tables", path: "/studio/decisions/tables", icon: "📊" },
  { label: "Decision Trees", path: "/studio/decisions/trees", icon: "🌳" },
  { label: "When Rules", path: "/studio/decisions/when", icon: "❓" }
];
function co() {
  return /* @__PURE__ */ l(Vt, { fallback: /* @__PURE__ */ l("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Rules..." }), children: /* @__PURE__ */ l(Kt, { children: rn.map((e) => /* @__PURE__ */ l(Gt, { path: e.path.replace("/studio/decisions", "") || "/", element: e.element }, e.path)) }) });
}
const on = [
  { title: "Decision Tables", icon: "📊", desc: "Bảng quyết định dạng điều kiện/hành động", path: "/studio/decisions/tables/new" },
  { title: "Decision Trees", icon: "🌳", desc: "Cây quyết định phân nhánh", path: "/studio/decisions/trees/new" },
  { title: "When Rules", icon: "❓", desc: "Điều kiện boolean đơn giản", path: "/studio/decisions/when/new" }
], se = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  grid: { display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: "1rem" },
  card: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.5rem", cursor: "pointer", transition: "border-color 0.2s" },
  icon: { fontSize: "2rem", marginBottom: "0.75rem" },
  name: { color: "#f1f5f9", fontWeight: 700, marginBottom: "0.4rem" },
  desc: { color: "#64748b", fontSize: "0.85rem" }
};
function sn() {
  const e = Be();
  return /* @__PURE__ */ g("div", { style: se.page, children: [
    /* @__PURE__ */ l("h1", { style: se.title, children: "⚖️ Business Rules" }),
    /* @__PURE__ */ l("div", { style: se.grid, children: on.map((t) => /* @__PURE__ */ g(
      "div",
      {
        style: se.card,
        onClick: () => e(t.path),
        onMouseEnter: (n) => n.currentTarget.style.borderColor = "#6366f1",
        onMouseLeave: (n) => n.currentTarget.style.borderColor = "#334155",
        children: [
          /* @__PURE__ */ l("div", { style: se.icon, children: t.icon }),
          /* @__PURE__ */ l("div", { style: se.name, children: t.title }),
          /* @__PURE__ */ l("div", { style: se.desc, children: t.desc })
        ]
      },
      t.title
    )) })
  ] });
}
const an = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: sn
}, Symbol.toStringTag, { value: "Module" }));
function Et(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: ln } = Object.prototype, { getPrototypeOf: Ge } = Object, { iterator: Ne, toStringTag: Tt } = Symbol, ke = /* @__PURE__ */ ((e) => (t) => {
  const n = ln.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), ne = (e) => (e = e.toLowerCase(), (t) => ke(t) === e), _e = (e) => (t) => typeof t === e, { isArray: me } = Array, fe = _e("undefined");
function ye(e) {
  return e !== null && !fe(e) && e.constructor !== null && !fe(e.constructor) && X(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const xt = ne("ArrayBuffer");
function cn(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && xt(e.buffer), t;
}
const dn = _e("string"), X = _e("function"), vt = _e("number"), Se = (e) => e !== null && typeof e == "object", un = (e) => e === !0 || e === !1, ve = (e) => {
  if (ke(e) !== "object")
    return !1;
  const t = Ge(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Tt in e) && !(Ne in e);
}, fn = (e) => {
  if (!Se(e) || ye(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, pn = ne("Date"), mn = ne("File"), hn = (e) => !!(e && typeof e.uri < "u"), gn = (e) => e && typeof e.getParts < "u", bn = ne("Blob"), yn = ne("FileList"), Sn = (e) => Se(e) && X(e.pipe);
function Rn() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const tt = Rn(), nt = typeof tt.FormData < "u" ? tt.FormData : void 0, wn = (e) => {
  let t;
  return e && (nt && e instanceof nt || X(e.append) && ((t = ke(e)) === "formdata" || // detect form-data instance
  t === "object" && X(e.toString) && e.toString() === "[object FormData]"));
}, En = ne("URLSearchParams"), [Tn, xn, vn, Cn] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(ne), On = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Re(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), me(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (ye(e))
      return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e), a = s.length;
    let i;
    for (r = 0; r < a; r++)
      i = s[r], t.call(null, e[i], i, e);
  }
}
function Ct(e, t) {
  if (ye(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const ae = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Ot = (e) => !fe(e) && e !== ae;
function je() {
  const { caseless: e, skipUndefined: t } = Ot(this) && this || {}, n = {}, r = (o, s) => {
    if (s === "__proto__" || s === "constructor" || s === "prototype")
      return;
    const a = e && Ct(n, s) || s;
    ve(n[a]) && ve(o) ? n[a] = je(n[a], o) : ve(o) ? n[a] = je({}, o) : me(o) ? n[a] = o.slice() : (!t || !fe(o)) && (n[a] = o);
  };
  for (let o = 0, s = arguments.length; o < s; o++)
    arguments[o] && Re(arguments[o], r);
  return n;
}
const An = (e, t, n, { allOwnKeys: r } = {}) => (Re(
  t,
  (o, s) => {
    n && X(o) ? Object.defineProperty(e, s, {
      value: Et(o, n),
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
  { allOwnKeys: r }
), e), Pn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Bn = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, Nn = (e, t, n, r) => {
  let o, s, a;
  const i = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
      a = o[s], (!r || r(a, e, t)) && !i[a] && (t[a] = e[a], i[a] = !0);
    e = n !== !1 && Ge(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, kn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, _n = (e) => {
  if (!e) return null;
  if (me(e)) return e;
  let t = e.length;
  if (!vt(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, Ln = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Ge(Uint8Array)), Dn = (e, t) => {
  const r = (e && e[Ne]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const s = o.value;
    t.call(e, s[0], s[1]);
  }
}, In = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, zn = ne("HTMLFormElement"), Fn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), rt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), $n = ne("RegExp"), At = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Re(n, (o, s) => {
    let a;
    (a = t(o, s, e)) !== !1 && (r[s] = a || o);
  }), Object.defineProperties(e, r);
}, Wn = (e) => {
  At(e, (t, n) => {
    if (X(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
      return !1;
    const r = e[n];
    if (X(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, jn = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((s) => {
      n[s] = !0;
    });
  };
  return me(e) ? r(e) : r(String(e).split(t)), n;
}, Un = () => {
}, Hn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function qn(e) {
  return !!(e && X(e.append) && e[Tt] === "FormData" && e[Ne]);
}
const Mn = (e) => {
  const t = new Array(10), n = (r, o) => {
    if (Se(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (ye(r))
        return r;
      if (!("toJSON" in r)) {
        t[o] = r;
        const s = me(r) ? [] : {};
        return Re(r, (a, i) => {
          const m = n(a, o + 1);
          !fe(m) && (s[i] = m);
        }), t[o] = void 0, s;
      }
    }
    return r;
  };
  return n(e, 0);
}, Jn = ne("AsyncFunction"), Vn = (e) => e && (Se(e) || X(e)) && X(e.then) && X(e.catch), Pt = ((e, t) => e ? setImmediate : t ? ((n, r) => (ae.addEventListener(
  "message",
  ({ source: o, data: s }) => {
    o === ae && s === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), ae.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", X(ae.postMessage)), Kn = typeof queueMicrotask < "u" ? queueMicrotask.bind(ae) : typeof process < "u" && process.nextTick || Pt, Gn = (e) => e != null && X(e[Ne]), c = {
  isArray: me,
  isArrayBuffer: xt,
  isBuffer: ye,
  isFormData: wn,
  isArrayBufferView: cn,
  isString: dn,
  isNumber: vt,
  isBoolean: un,
  isObject: Se,
  isPlainObject: ve,
  isEmptyObject: fn,
  isReadableStream: Tn,
  isRequest: xn,
  isResponse: vn,
  isHeaders: Cn,
  isUndefined: fe,
  isDate: pn,
  isFile: mn,
  isReactNativeBlob: hn,
  isReactNative: gn,
  isBlob: bn,
  isRegExp: $n,
  isFunction: X,
  isStream: Sn,
  isURLSearchParams: En,
  isTypedArray: Ln,
  isFileList: yn,
  forEach: Re,
  merge: je,
  extend: An,
  trim: On,
  stripBOM: Pn,
  inherits: Bn,
  toFlatObject: Nn,
  kindOf: ke,
  kindOfTest: ne,
  endsWith: kn,
  toArray: _n,
  forEachEntry: Dn,
  matchAll: In,
  isHTMLForm: zn,
  hasOwnProperty: rt,
  hasOwnProp: rt,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: At,
  freezeMethods: Wn,
  toObjectSet: jn,
  toCamelCase: Fn,
  noop: Un,
  toFiniteNumber: Hn,
  findKey: Ct,
  global: ae,
  isContextDefined: Ot,
  isSpecCompliantForm: qn,
  toJSONObject: Mn,
  isAsyncFn: Jn,
  isThenable: Vn,
  setImmediate: Pt,
  asap: Kn,
  isIterable: Gn
};
let w = class Bt extends Error {
  static from(t, n, r, o, s, a) {
    const i = new Bt(t.message, n || t.code, r, o, s);
    return i.cause = t, i.name = t.name, t.status != null && i.status == null && (i.status = t.status), a && Object.assign(i, a), i;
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
  constructor(t, n, r, o, s) {
    super(t), Object.defineProperty(this, "message", {
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), o && (this.request = o), s && (this.response = s, this.status = s.status);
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
      config: c.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
};
w.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
w.ERR_BAD_OPTION = "ERR_BAD_OPTION";
w.ECONNABORTED = "ECONNABORTED";
w.ETIMEDOUT = "ETIMEDOUT";
w.ERR_NETWORK = "ERR_NETWORK";
w.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
w.ERR_DEPRECATED = "ERR_DEPRECATED";
w.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
w.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
w.ERR_CANCELED = "ERR_CANCELED";
w.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
w.ERR_INVALID_URL = "ERR_INVALID_URL";
const Xn = null;
function Ue(e) {
  return c.isPlainObject(e) || c.isArray(e);
}
function Nt(e) {
  return c.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ze(e, t, n) {
  return e ? e.concat(t).map(function(o, s) {
    return o = Nt(o), !n && s ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function Qn(e) {
  return c.isArray(e) && !e.some(Ue);
}
const Zn = c.toFlatObject(c, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Le(e, t, n) {
  if (!c.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), n = c.toFlatObject(
    n,
    {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    },
    !1,
    function(b, h) {
      return !c.isUndefined(h[b]);
    }
  );
  const r = n.metaTokens, o = n.visitor || u, s = n.dots, a = n.indexes, m = (n.Blob || typeof Blob < "u" && Blob) && c.isSpecCompliantForm(t);
  if (!c.isFunction(o))
    throw new TypeError("visitor must be a function");
  function d(f) {
    if (f === null) return "";
    if (c.isDate(f))
      return f.toISOString();
    if (c.isBoolean(f))
      return f.toString();
    if (!m && c.isBlob(f))
      throw new w("Blob is not supported. Use a Buffer instead.");
    return c.isArrayBuffer(f) || c.isTypedArray(f) ? m && typeof Blob == "function" ? new Blob([f]) : Buffer.from(f) : f;
  }
  function u(f, b, h) {
    let L = f;
    if (c.isReactNative(t) && c.isReactNativeBlob(f))
      return t.append(ze(h, b, s), d(f)), !1;
    if (f && !h && typeof f == "object") {
      if (c.endsWith(b, "{}"))
        b = r ? b : b.slice(0, -2), f = JSON.stringify(f);
      else if (c.isArray(f) && Qn(f) || (c.isFileList(f) || c.endsWith(b, "[]")) && (L = c.toArray(f)))
        return b = Nt(b), L.forEach(function(z, B) {
          !(c.isUndefined(z) || z === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            a === !0 ? ze([b], B, s) : a === null ? b : b + "[]",
            d(z)
          );
        }), !1;
    }
    return Ue(f) ? !0 : (t.append(ze(h, b, s), d(f)), !1);
  }
  const p = [], E = Object.assign(Zn, {
    defaultVisitor: u,
    convertValue: d,
    isVisitable: Ue
  });
  function I(f, b) {
    if (!c.isUndefined(f)) {
      if (p.indexOf(f) !== -1)
        throw Error("Circular reference detected in " + b.join("."));
      p.push(f), c.forEach(f, function(L, j) {
        (!(c.isUndefined(L) || L === null) && o.call(t, L, c.isString(j) ? j.trim() : j, b, E)) === !0 && I(L, b ? b.concat(j) : [j]);
      }), p.pop();
    }
  }
  if (!c.isObject(e))
    throw new TypeError("data must be an object");
  return I(e), t;
}
function ot(e) {
  const t = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(e).replace(/[!'()~]|%20|%00/g, function(r) {
    return t[r];
  });
}
function Xe(e, t) {
  this._pairs = [], e && Le(e, this, t);
}
const kt = Xe.prototype;
kt.append = function(t, n) {
  this._pairs.push([t, n]);
};
kt.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, ot);
  } : ot;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function Yn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function _t(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || Yn, o = c.isFunction(n) ? {
    serialize: n
  } : n, s = o && o.serialize;
  let a;
  if (s ? a = s(t, o) : a = c.isURLSearchParams(t) ? t.toString() : new Xe(t, o).toString(r), a) {
    const i = e.indexOf("#");
    i !== -1 && (e = e.slice(0, i)), e += (e.indexOf("?") === -1 ? "?" : "&") + a;
  }
  return e;
}
class st {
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
  use(t, n, r) {
    return this.handlers.push({
      fulfilled: t,
      rejected: n,
      synchronous: r ? r.synchronous : !1,
      runWhen: r ? r.runWhen : null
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
    c.forEach(this.handlers, function(r) {
      r !== null && t(r);
    });
  }
}
const Qe = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, er = typeof URLSearchParams < "u" ? URLSearchParams : Xe, tr = typeof FormData < "u" ? FormData : null, nr = typeof Blob < "u" ? Blob : null, rr = {
  isBrowser: !0,
  classes: {
    URLSearchParams: er,
    FormData: tr,
    Blob: nr
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Ze = typeof window < "u" && typeof document < "u", He = typeof navigator == "object" && navigator || void 0, or = Ze && (!He || ["ReactNative", "NativeScript", "NS"].indexOf(He.product) < 0), sr = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", ir = Ze && window.location.href || "http://localhost", ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Ze,
  hasStandardBrowserEnv: or,
  hasStandardBrowserWebWorkerEnv: sr,
  navigator: He,
  origin: ir
}, Symbol.toStringTag, { value: "Module" })), M = {
  ...ar,
  ...rr
};
function lr(e, t) {
  return Le(e, new M.classes.URLSearchParams(), {
    visitor: function(n, r, o, s) {
      return M.isNode && c.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function cr(e) {
  return c.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function dr(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let s;
  for (r = 0; r < o; r++)
    s = n[r], t[s] = e[s];
  return t;
}
function Lt(e) {
  function t(n, r, o, s) {
    let a = n[s++];
    if (a === "__proto__") return !0;
    const i = Number.isFinite(+a), m = s >= n.length;
    return a = !a && c.isArray(o) ? o.length : a, m ? (c.hasOwnProp(o, a) ? o[a] = [o[a], r] : o[a] = r, !i) : ((!o[a] || !c.isObject(o[a])) && (o[a] = []), t(n, r, o[a], s) && c.isArray(o[a]) && (o[a] = dr(o[a])), !i);
  }
  if (c.isFormData(e) && c.isFunction(e.entries)) {
    const n = {};
    return c.forEachEntry(e, (r, o) => {
      t(cr(r), o, n, 0);
    }), n;
  }
  return null;
}
function ur(e, t, n) {
  if (c.isString(e))
    try {
      return (t || JSON.parse)(e), c.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const we = {
  transitional: Qe,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, s = c.isObject(t);
      if (s && c.isHTMLForm(t) && (t = new FormData(t)), c.isFormData(t))
        return o ? JSON.stringify(Lt(t)) : t;
      if (c.isArrayBuffer(t) || c.isBuffer(t) || c.isStream(t) || c.isFile(t) || c.isBlob(t) || c.isReadableStream(t))
        return t;
      if (c.isArrayBufferView(t))
        return t.buffer;
      if (c.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let i;
      if (s) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return lr(t, this.formSerializer).toString();
        if ((i = c.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const m = this.env && this.env.FormData;
          return Le(
            i ? { "files[]": t } : t,
            m && new m(),
            this.formSerializer
          );
        }
      }
      return s || o ? (n.setContentType("application/json", !1), ur(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || we.transitional, r = n && n.forcedJSONParsing, o = this.responseType === "json";
      if (c.isResponse(t) || c.isReadableStream(t))
        return t;
      if (t && c.isString(t) && (r && !this.responseType || o)) {
        const a = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (i) {
          if (a)
            throw i.name === "SyntaxError" ? w.from(i, w.ERR_BAD_RESPONSE, this, null, this.response) : i;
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
    FormData: M.classes.FormData,
    Blob: M.classes.Blob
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
c.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  we.headers[e] = {};
});
const fr = c.toObjectSet([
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
]), pr = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(a) {
    o = a.indexOf(":"), n = a.substring(0, o).trim().toLowerCase(), r = a.substring(o + 1).trim(), !(!n || t[n] && fr[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, it = Symbol("internals");
function be(e) {
  return e && String(e).trim().toLowerCase();
}
function Ce(e) {
  return e === !1 || e == null ? e : c.isArray(e) ? e.map(Ce) : String(e);
}
function mr(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const hr = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Fe(e, t, n, r, o) {
  if (c.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!c.isString(t)) {
    if (c.isString(r))
      return t.indexOf(r) !== -1;
    if (c.isRegExp(r))
      return r.test(t);
  }
}
function gr(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function br(e, t) {
  const n = c.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function(o, s, a) {
        return this[r].call(this, t, o, s, a);
      },
      configurable: !0
    });
  });
}
let Q = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function s(i, m, d) {
      const u = be(m);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const p = c.findKey(o, u);
      (!p || o[p] === void 0 || d === !0 || d === void 0 && o[p] !== !1) && (o[p || m] = Ce(i));
    }
    const a = (i, m) => c.forEach(i, (d, u) => s(d, u, m));
    if (c.isPlainObject(t) || t instanceof this.constructor)
      a(t, n);
    else if (c.isString(t) && (t = t.trim()) && !hr(t))
      a(pr(t), n);
    else if (c.isObject(t) && c.isIterable(t)) {
      let i = {}, m, d;
      for (const u of t) {
        if (!c.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        i[d = u[0]] = (m = i[d]) ? c.isArray(m) ? [...m, u[1]] : [m, u[1]] : u[1];
      }
      a(i, n);
    } else
      t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = be(t), t) {
      const r = c.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return mr(o);
        if (c.isFunction(n))
          return n.call(this, o, r);
        if (c.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = be(t), t) {
      const r = c.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Fe(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function s(a) {
      if (a = be(a), a) {
        const i = c.findKey(r, a);
        i && (!n || Fe(r, r[i], i, n)) && (delete r[i], o = !0);
      }
    }
    return c.isArray(t) ? t.forEach(s) : s(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || Fe(this, this[s], s, t, !0)) && (delete this[s], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return c.forEach(this, (o, s) => {
      const a = c.findKey(r, s);
      if (a) {
        n[a] = Ce(o), delete n[s];
        return;
      }
      const i = t ? gr(s) : String(s).trim();
      i !== s && delete n[s], n[i] = Ce(o), r[i] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return c.forEach(this, (r, o) => {
      r != null && r !== !1 && (n[o] = t && c.isArray(r) ? r.join(", ") : r);
    }), n;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([t, n]) => t + ": " + n).join(`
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
  static concat(t, ...n) {
    const r = new this(t);
    return n.forEach((o) => r.set(o)), r;
  }
  static accessor(t) {
    const r = (this[it] = this[it] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function s(a) {
      const i = be(a);
      r[i] || (br(o, a), r[i] = !0);
    }
    return c.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
Q.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
c.reduceDescriptors(Q.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
c.freezeMethods(Q);
function $e(e, t) {
  const n = this || we, r = t || n, o = Q.from(r.headers);
  let s = r.data;
  return c.forEach(e, function(i) {
    s = i.call(n, s, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), s;
}
function Dt(e) {
  return !!(e && e.__CANCEL__);
}
let Ee = class extends w {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(t, n, r) {
    super(t ?? "canceled", w.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function It(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(
    new w(
      "Request failed with status code " + n.status,
      [w.ERR_BAD_REQUEST, w.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],
      n.config,
      n.request,
      n
    )
  );
}
function yr(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function Sr(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, s = 0, a;
  return t = t !== void 0 ? t : 1e3, function(m) {
    const d = Date.now(), u = r[s];
    a || (a = d), n[o] = m, r[o] = d;
    let p = s, E = 0;
    for (; p !== o; )
      E += n[p++], p = p % e;
    if (o = (o + 1) % e, o === s && (s = (s + 1) % e), d - a < t)
      return;
    const I = u && d - u;
    return I ? Math.round(E * 1e3 / I) : void 0;
  };
}
function Rr(e, t) {
  let n = 0, r = 1e3 / t, o, s;
  const a = (d, u = Date.now()) => {
    n = u, o = null, s && (clearTimeout(s), s = null), e(...d);
  };
  return [(...d) => {
    const u = Date.now(), p = u - n;
    p >= r ? a(d, u) : (o = d, s || (s = setTimeout(() => {
      s = null, a(o);
    }, r - p)));
  }, () => o && a(o)];
}
const Ae = (e, t, n = 3) => {
  let r = 0;
  const o = Sr(50, 250);
  return Rr((s) => {
    const a = s.loaded, i = s.lengthComputable ? s.total : void 0, m = a - r, d = o(m), u = a <= i;
    r = a;
    const p = {
      loaded: a,
      total: i,
      progress: i ? a / i : void 0,
      bytes: m,
      rate: d || void 0,
      estimated: d && i && u ? (i - a) / d : void 0,
      event: s,
      lengthComputable: i != null,
      [t ? "download" : "upload"]: !0
    };
    e(p);
  }, n);
}, at = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, lt = (e) => (...t) => c.asap(() => e(...t)), wr = M.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, M.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(M.origin),
  M.navigator && /(msie|trident)/i.test(M.navigator.userAgent)
) : () => !0, Er = M.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, o, s, a) {
      if (typeof document > "u") return;
      const i = [`${e}=${encodeURIComponent(t)}`];
      c.isNumber(n) && i.push(`expires=${new Date(n).toUTCString()}`), c.isString(r) && i.push(`path=${r}`), c.isString(o) && i.push(`domain=${o}`), s === !0 && i.push("secure"), c.isString(a) && i.push(`SameSite=${a}`), document.cookie = i.join("; ");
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
function Tr(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function xr(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function zt(e, t, n) {
  let r = !Tr(t);
  return e && (r || n == !1) ? xr(e, t) : t;
}
const ct = (e) => e instanceof Q ? { ...e } : e;
function ce(e, t) {
  t = t || {};
  const n = {};
  function r(d, u, p, E) {
    return c.isPlainObject(d) && c.isPlainObject(u) ? c.merge.call({ caseless: E }, d, u) : c.isPlainObject(u) ? c.merge({}, u) : c.isArray(u) ? u.slice() : u;
  }
  function o(d, u, p, E) {
    if (c.isUndefined(u)) {
      if (!c.isUndefined(d))
        return r(void 0, d, p, E);
    } else return r(d, u, p, E);
  }
  function s(d, u) {
    if (!c.isUndefined(u))
      return r(void 0, u);
  }
  function a(d, u) {
    if (c.isUndefined(u)) {
      if (!c.isUndefined(d))
        return r(void 0, d);
    } else return r(void 0, u);
  }
  function i(d, u, p) {
    if (p in t)
      return r(d, u);
    if (p in e)
      return r(void 0, d);
  }
  const m = {
    url: s,
    method: s,
    data: s,
    baseURL: a,
    transformRequest: a,
    transformResponse: a,
    paramsSerializer: a,
    timeout: a,
    timeoutMessage: a,
    withCredentials: a,
    withXSRFToken: a,
    adapter: a,
    responseType: a,
    xsrfCookieName: a,
    xsrfHeaderName: a,
    onUploadProgress: a,
    onDownloadProgress: a,
    decompress: a,
    maxContentLength: a,
    maxBodyLength: a,
    beforeRedirect: a,
    transport: a,
    httpAgent: a,
    httpsAgent: a,
    cancelToken: a,
    socketPath: a,
    responseEncoding: a,
    validateStatus: i,
    headers: (d, u, p) => o(ct(d), ct(u), p, !0)
  };
  return c.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const p = c.hasOwnProp(m, u) ? m[u] : o, E = p(e[u], t[u], u);
    c.isUndefined(E) && p !== i || (n[u] = E);
  }), n;
}
const Ft = (e) => {
  const t = ce({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: o, xsrfCookieName: s, headers: a, auth: i } = t;
  if (t.headers = a = Q.from(a), t.url = _t(
    zt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), i && a.set(
    "Authorization",
    "Basic " + btoa(
      (i.username || "") + ":" + (i.password ? unescape(encodeURIComponent(i.password)) : "")
    )
  ), c.isFormData(n)) {
    if (M.hasStandardBrowserEnv || M.hasStandardBrowserWebWorkerEnv)
      a.setContentType(void 0);
    else if (c.isFunction(n.getHeaders)) {
      const m = n.getHeaders(), d = ["content-type", "content-length"];
      Object.entries(m).forEach(([u, p]) => {
        d.includes(u.toLowerCase()) && a.set(u, p);
      });
    }
  }
  if (M.hasStandardBrowserEnv && (r && c.isFunction(r) && (r = r(t)), r || r !== !1 && wr(t.url))) {
    const m = o && s && Er.read(s);
    m && a.set(o, m);
  }
  return t;
}, vr = typeof XMLHttpRequest < "u", Cr = vr && function(e) {
  return new Promise(function(n, r) {
    const o = Ft(e);
    let s = o.data;
    const a = Q.from(o.headers).normalize();
    let { responseType: i, onUploadProgress: m, onDownloadProgress: d } = o, u, p, E, I, f;
    function b() {
      I && I(), f && f(), o.cancelToken && o.cancelToken.unsubscribe(u), o.signal && o.signal.removeEventListener("abort", u);
    }
    let h = new XMLHttpRequest();
    h.open(o.method.toUpperCase(), o.url, !0), h.timeout = o.timeout;
    function L() {
      if (!h)
        return;
      const z = Q.from(
        "getAllResponseHeaders" in h && h.getAllResponseHeaders()
      ), D = {
        data: !i || i === "text" || i === "json" ? h.responseText : h.response,
        status: h.status,
        statusText: h.statusText,
        headers: z,
        config: e,
        request: h
      };
      It(
        function(H) {
          n(H), b();
        },
        function(H) {
          r(H), b();
        },
        D
      ), h = null;
    }
    "onloadend" in h ? h.onloadend = L : h.onreadystatechange = function() {
      !h || h.readyState !== 4 || h.status === 0 && !(h.responseURL && h.responseURL.indexOf("file:") === 0) || setTimeout(L);
    }, h.onabort = function() {
      h && (r(new w("Request aborted", w.ECONNABORTED, e, h)), h = null);
    }, h.onerror = function(B) {
      const D = B && B.message ? B.message : "Network Error", ee = new w(D, w.ERR_NETWORK, e, h);
      ee.event = B || null, r(ee), h = null;
    }, h.ontimeout = function() {
      let B = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const D = o.transitional || Qe;
      o.timeoutErrorMessage && (B = o.timeoutErrorMessage), r(
        new w(
          B,
          D.clarifyTimeoutError ? w.ETIMEDOUT : w.ECONNABORTED,
          e,
          h
        )
      ), h = null;
    }, s === void 0 && a.setContentType(null), "setRequestHeader" in h && c.forEach(a.toJSON(), function(B, D) {
      h.setRequestHeader(D, B);
    }), c.isUndefined(o.withCredentials) || (h.withCredentials = !!o.withCredentials), i && i !== "json" && (h.responseType = o.responseType), d && ([E, f] = Ae(d, !0), h.addEventListener("progress", E)), m && h.upload && ([p, I] = Ae(m), h.upload.addEventListener("progress", p), h.upload.addEventListener("loadend", I)), (o.cancelToken || o.signal) && (u = (z) => {
      h && (r(!z || z.type ? new Ee(null, e, h) : z), h.abort(), h = null);
    }, o.cancelToken && o.cancelToken.subscribe(u), o.signal && (o.signal.aborted ? u() : o.signal.addEventListener("abort", u)));
    const j = yr(o.url);
    if (j && M.protocols.indexOf(j) === -1) {
      r(
        new w(
          "Unsupported protocol " + j + ":",
          w.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    h.send(s || null);
  });
}, Or = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), o;
    const s = function(d) {
      if (!o) {
        o = !0, i();
        const u = d instanceof Error ? d : this.reason;
        r.abort(
          u instanceof w ? u : new Ee(u instanceof Error ? u.message : u)
        );
      }
    };
    let a = t && setTimeout(() => {
      a = null, s(new w(`timeout of ${t}ms exceeded`, w.ETIMEDOUT));
    }, t);
    const i = () => {
      e && (a && clearTimeout(a), a = null, e.forEach((d) => {
        d.unsubscribe ? d.unsubscribe(s) : d.removeEventListener("abort", s);
      }), e = null);
    };
    e.forEach((d) => d.addEventListener("abort", s));
    const { signal: m } = r;
    return m.unsubscribe = () => c.asap(i), m;
  }
}, Ar = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, Pr = async function* (e, t) {
  for await (const n of Br(e))
    yield* Ar(n, t);
}, Br = async function* (e) {
  if (e[Symbol.asyncIterator]) {
    yield* e;
    return;
  }
  const t = e.getReader();
  try {
    for (; ; ) {
      const { done: n, value: r } = await t.read();
      if (n)
        break;
      yield r;
    }
  } finally {
    await t.cancel();
  }
}, dt = (e, t, n, r) => {
  const o = Pr(e, t);
  let s = 0, a, i = (m) => {
    a || (a = !0, r && r(m));
  };
  return new ReadableStream(
    {
      async pull(m) {
        try {
          const { done: d, value: u } = await o.next();
          if (d) {
            i(), m.close();
            return;
          }
          let p = u.byteLength;
          if (n) {
            let E = s += p;
            n(E);
          }
          m.enqueue(new Uint8Array(u));
        } catch (d) {
          throw i(d), d;
        }
      },
      cancel(m) {
        return i(m), o.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, ut = 64 * 1024, { isFunction: xe } = c, Nr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(c.global), { ReadableStream: ft, TextEncoder: pt } = c.global, mt = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, kr = (e) => {
  e = c.merge.call(
    {
      skipUndefined: !0
    },
    Nr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, o = t ? xe(t) : typeof fetch == "function", s = xe(n), a = xe(r);
  if (!o)
    return !1;
  const i = o && xe(ft), m = o && (typeof pt == "function" ? /* @__PURE__ */ ((f) => (b) => f.encode(b))(new pt()) : async (f) => new Uint8Array(await new n(f).arrayBuffer())), d = s && i && mt(() => {
    let f = !1;
    const b = new n(M.origin, {
      body: new ft(),
      method: "POST",
      get duplex() {
        return f = !0, "half";
      }
    }).headers.has("Content-Type");
    return f && !b;
  }), u = a && i && mt(() => c.isReadableStream(new r("").body)), p = {
    stream: u && ((f) => f.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((f) => {
    !p[f] && (p[f] = (b, h) => {
      let L = b && b[f];
      if (L)
        return L.call(b);
      throw new w(
        `Response type '${f}' is not supported`,
        w.ERR_NOT_SUPPORT,
        h
      );
    });
  });
  const E = async (f) => {
    if (f == null)
      return 0;
    if (c.isBlob(f))
      return f.size;
    if (c.isSpecCompliantForm(f))
      return (await new n(M.origin, {
        method: "POST",
        body: f
      }).arrayBuffer()).byteLength;
    if (c.isArrayBufferView(f) || c.isArrayBuffer(f))
      return f.byteLength;
    if (c.isURLSearchParams(f) && (f = f + ""), c.isString(f))
      return (await m(f)).byteLength;
  }, I = async (f, b) => {
    const h = c.toFiniteNumber(f.getContentLength());
    return h ?? E(b);
  };
  return async (f) => {
    let {
      url: b,
      method: h,
      data: L,
      signal: j,
      cancelToken: z,
      timeout: B,
      onDownloadProgress: D,
      onUploadProgress: ee,
      responseType: H,
      headers: oe,
      withCredentials: A = "same-origin",
      fetchOptions: _
    } = Ft(f), k = t || fetch;
    H = H ? (H + "").toLowerCase() : "text";
    let G = Or(
      [j, z && z.toAbortSignal()],
      B
    ), U = null;
    const te = G && G.unsubscribe && (() => {
      G.unsubscribe();
    });
    let he;
    try {
      if (ee && d && h !== "get" && h !== "head" && (he = await I(oe, L)) !== 0) {
        let R = new n(b, {
          method: "POST",
          body: L,
          duplex: "half"
        }), O;
        if (c.isFormData(L) && (O = R.headers.get("content-type")) && oe.setContentType(O), R.body) {
          const [F, $] = at(
            he,
            Ae(lt(ee))
          );
          L = dt(R.body, ut, F, $);
        }
      }
      c.isString(A) || (A = A ? "include" : "omit");
      const q = s && "credentials" in n.prototype, Te = {
        ..._,
        signal: G,
        method: h.toUpperCase(),
        headers: oe.normalize().toJSON(),
        body: L,
        duplex: "half",
        credentials: q ? A : void 0
      };
      U = s && new n(b, Te);
      let re = await (s ? k(U, _) : k(b, Te));
      const ge = u && (H === "stream" || H === "response");
      if (u && (D || ge && te)) {
        const R = {};
        ["status", "statusText", "headers"].forEach((Z) => {
          R[Z] = re[Z];
        });
        const O = c.toFiniteNumber(re.headers.get("content-length")), [F, $] = D && at(
          O,
          Ae(lt(D), !0)
        ) || [];
        re = new r(
          dt(re.body, ut, F, () => {
            $ && $(), te && te();
          }),
          R
        );
      }
      H = H || "text";
      let S = await p[c.findKey(p, H) || "text"](
        re,
        f
      );
      return !ge && te && te(), await new Promise((R, O) => {
        It(R, O, {
          data: S,
          headers: Q.from(re.headers),
          status: re.status,
          statusText: re.statusText,
          config: f,
          request: U
        });
      });
    } catch (q) {
      throw te && te(), q && q.name === "TypeError" && /Load failed|fetch/i.test(q.message) ? Object.assign(
        new w(
          "Network Error",
          w.ERR_NETWORK,
          f,
          U,
          q && q.response
        ),
        {
          cause: q.cause || q
        }
      ) : w.from(q, q && q.code, f, U, q && q.response);
    }
  };
}, _r = /* @__PURE__ */ new Map(), $t = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, s = [r, o, n];
  let a = s.length, i = a, m, d, u = _r;
  for (; i--; )
    m = s[i], d = u.get(m), d === void 0 && u.set(m, d = i ? /* @__PURE__ */ new Map() : kr(t)), u = d;
  return d;
};
$t();
const Ye = {
  http: Xn,
  xhr: Cr,
  fetch: {
    get: $t
  }
};
c.forEach(Ye, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const ht = (e) => `- ${e}`, Lr = (e) => c.isFunction(e) || e === null || e === !1;
function Dr(e, t) {
  e = c.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const s = {};
  for (let a = 0; a < n; a++) {
    r = e[a];
    let i;
    if (o = r, !Lr(r) && (o = Ye[(i = String(r)).toLowerCase()], o === void 0))
      throw new w(`Unknown adapter '${i}'`);
    if (o && (c.isFunction(o) || (o = o.get(t))))
      break;
    s[i || "#" + a] = o;
  }
  if (!o) {
    const a = Object.entries(s).map(
      ([m, d]) => `adapter ${m} ` + (d === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let i = n ? a.length > 1 ? `since :
` + a.map(ht).join(`
`) : " " + ht(a[0]) : "as no adapter specified";
    throw new w(
      "There is no suitable adapter to dispatch the request " + i,
      "ERR_NOT_SUPPORT"
    );
  }
  return o;
}
const Wt = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Dr,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Ye
};
function We(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ee(null, e);
}
function gt(e) {
  return We(e), e.headers = Q.from(e.headers), e.data = $e.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Wt.getAdapter(e.adapter || we.adapter, e)(e).then(
    function(r) {
      return We(e), r.data = $e.call(e, e.transformResponse, r), r.headers = Q.from(r.headers), r;
    },
    function(r) {
      return Dt(r) || (We(e), r && r.response && (r.response.data = $e.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = Q.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const jt = "1.13.6", De = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  De[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const bt = {};
De.transitional = function(t, n, r) {
  function o(s, a) {
    return "[Axios v" + jt + "] Transitional option '" + s + "'" + a + (r ? ". " + r : "");
  }
  return (s, a, i) => {
    if (t === !1)
      throw new w(
        o(a, " has been removed" + (n ? " in " + n : "")),
        w.ERR_DEPRECATED
      );
    return n && !bt[a] && (bt[a] = !0, console.warn(
      o(
        a,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(s, a, i) : !0;
  };
};
De.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Ir(e, t, n) {
  if (typeof e != "object")
    throw new w("options must be an object", w.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const s = r[o], a = t[s];
    if (a) {
      const i = e[s], m = i === void 0 || a(i, s, e);
      if (m !== !0)
        throw new w(
          "option " + s + " must be " + m,
          w.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new w("Unknown option " + s, w.ERR_BAD_OPTION);
  }
}
const Oe = {
  assertOptions: Ir,
  validators: De
}, Y = Oe.validators;
let le = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new st(),
      response: new st()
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
  async request(t, n) {
    try {
      return await this._request(t, n);
    } catch (r) {
      if (r instanceof Error) {
        let o = {};
        Error.captureStackTrace ? Error.captureStackTrace(o) : o = new Error();
        const s = o.stack ? o.stack.replace(/^.+\n/, "") : "";
        try {
          r.stack ? s && !String(r.stack).endsWith(s.replace(/^.+\n.+\n/, "")) && (r.stack += `
` + s) : r.stack = s;
        } catch {
        }
      }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = ce(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: s } = n;
    r !== void 0 && Oe.assertOptions(
      r,
      {
        silentJSONParsing: Y.transitional(Y.boolean),
        forcedJSONParsing: Y.transitional(Y.boolean),
        clarifyTimeoutError: Y.transitional(Y.boolean),
        legacyInterceptorReqResOrdering: Y.transitional(Y.boolean)
      },
      !1
    ), o != null && (c.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : Oe.assertOptions(
      o,
      {
        encode: Y.function,
        serialize: Y.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), Oe.assertOptions(
      n,
      {
        baseUrl: Y.spelling("baseURL"),
        withXsrfToken: Y.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let a = s && c.merge(s.common, s[n.method]);
    s && c.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (f) => {
      delete s[f];
    }), n.headers = Q.concat(a, s);
    const i = [];
    let m = !0;
    this.interceptors.request.forEach(function(b) {
      if (typeof b.runWhen == "function" && b.runWhen(n) === !1)
        return;
      m = m && b.synchronous;
      const h = n.transitional || Qe;
      h && h.legacyInterceptorReqResOrdering ? i.unshift(b.fulfilled, b.rejected) : i.push(b.fulfilled, b.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(b) {
      d.push(b.fulfilled, b.rejected);
    });
    let u, p = 0, E;
    if (!m) {
      const f = [gt.bind(this), void 0];
      for (f.unshift(...i), f.push(...d), E = f.length, u = Promise.resolve(n); p < E; )
        u = u.then(f[p++], f[p++]);
      return u;
    }
    E = i.length;
    let I = n;
    for (; p < E; ) {
      const f = i[p++], b = i[p++];
      try {
        I = f(I);
      } catch (h) {
        b.call(this, h);
        break;
      }
    }
    try {
      u = gt.call(this, I);
    } catch (f) {
      return Promise.reject(f);
    }
    for (p = 0, E = d.length; p < E; )
      u = u.then(d[p++], d[p++]);
    return u;
  }
  getUri(t) {
    t = ce(this.defaults, t);
    const n = zt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return _t(n, t.params, t.paramsSerializer);
  }
};
c.forEach(["delete", "get", "head", "options"], function(t) {
  le.prototype[t] = function(n, r) {
    return this.request(
      ce(r || {}, {
        method: t,
        url: n,
        data: (r || {}).data
      })
    );
  };
});
c.forEach(["post", "put", "patch"], function(t) {
  function n(r) {
    return function(s, a, i) {
      return this.request(
        ce(i || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: s,
          data: a
        })
      );
    };
  }
  le.prototype[t] = n(), le.prototype[t + "Form"] = n(!0);
});
let zr = class Ut {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(s) {
      n = s;
    });
    const r = this;
    this.promise.then((o) => {
      if (!r._listeners) return;
      let s = r._listeners.length;
      for (; s-- > 0; )
        r._listeners[s](o);
      r._listeners = null;
    }), this.promise.then = (o) => {
      let s;
      const a = new Promise((i) => {
        r.subscribe(i), s = i;
      }).then(o);
      return a.cancel = function() {
        r.unsubscribe(s);
      }, a;
    }, t(function(s, a, i) {
      r.reason || (r.reason = new Ee(s, a, i), n(r.reason));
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
    const n = this._listeners.indexOf(t);
    n !== -1 && this._listeners.splice(n, 1);
  }
  toAbortSignal() {
    const t = new AbortController(), n = (r) => {
      t.abort(r);
    };
    return this.subscribe(n), t.signal.unsubscribe = () => this.unsubscribe(n), t.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let t;
    return {
      token: new Ut(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Fr(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function $r(e) {
  return c.isObject(e) && e.isAxiosError === !0;
}
const qe = {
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
Object.entries(qe).forEach(([e, t]) => {
  qe[t] = e;
});
function Ht(e) {
  const t = new le(e), n = Et(le.prototype.request, t);
  return c.extend(n, le.prototype, t, { allOwnKeys: !0 }), c.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return Ht(ce(e, o));
  }, n;
}
const W = Ht(we);
W.Axios = le;
W.CanceledError = Ee;
W.CancelToken = zr;
W.isCancel = Dt;
W.VERSION = jt;
W.toFormData = Le;
W.AxiosError = w;
W.Cancel = W.CanceledError;
W.all = function(t) {
  return Promise.all(t);
};
W.spread = Fr;
W.isAxiosError = $r;
W.mergeConfig = ce;
W.AxiosHeaders = Q;
W.formToJSON = (e) => Lt(c.isHTMLForm(e) ? new FormData(e) : e);
W.getAdapter = Wt.getAdapter;
W.HttpStatusCode = qe;
W.default = W;
const {
  Axios: mo,
  AxiosError: ho,
  CanceledError: go,
  isCancel: bo,
  CancelToken: yo,
  VERSION: So,
  all: Ro,
  Cancel: wo,
  isAxiosError: Eo,
  spread: To,
  toFormData: xo,
  AxiosHeaders: vo,
  HttpStatusCode: Co,
  formToJSON: Oo,
  getAdapter: Ao,
  mergeConfig: Po
} = W, ie = W.create({
  baseURL: "http://localhost:8080/api/v1",
  timeout: 3e4,
  headers: { "Content-Type": "application/json" }
});
ie.interceptors.request.use((e) => {
  var t;
  try {
    const n = JSON.parse(localStorage.getItem("bpm-auth-storage") || "{}"), r = (t = n == null ? void 0 : n.state) == null ? void 0 : t.accessToken;
    r && (e.headers.Authorization = `Bearer ${r}`);
  } catch {
  }
  return e;
});
const pe = {
  /* Evaluate */
  evaluateTable: (e, t) => ie.post(`/decisions/table/${e}/evaluate`, t),
  evaluateTree: (e, t) => ie.post(`/decisions/tree/${e}/evaluate`, t),
  evaluateWhen: (e, t) => ie.post(`/decisions/when/${e}/evaluate`, t),
  /* Save / CRUD */
  saveDecisionTable: (e) => ie.post("/rules", { ...e, ruleType: "Rule-Declare-DecisionTable" }),
  saveDecisionTree: (e) => ie.post("/rules", { ...e, ruleType: "Rule-Declare-DecisionTree" }),
  saveWhenRule: (e) => ie.post("/rules", { ...e, ruleType: "Rule-Obj-When" })
};
function Wr() {
  return /* @__PURE__ */ l(
    jr,
    {
      title: "📊 Decision Tables",
      ruleType: "Rule-Declare-DecisionTable",
      createPath: "/studio/decisions/tables/new",
      editPath: (e) => `/studio/decisions/tables/${encodeURIComponent(e)}`
    }
  );
}
function jr({ title: e, ruleType: t, createPath: n, editPath: r }) {
  const o = Be(), [s, a] = C([]), [i, m] = C(!0), [d, u] = C(null);
  return Je(() => {
    fetch(`/api/v1/rules?ruleType=${encodeURIComponent(t)}&size=100`).then((p) => p.json()).then((p) => a((p == null ? void 0 : p.content) || (Array.isArray(p) ? p : []))).catch((p) => u(p.message)).finally(() => m(!1));
  }, [t]), /* @__PURE__ */ g("div", { style: J.page, children: [
    /* @__PURE__ */ g("div", { style: J.header, children: [
      /* @__PURE__ */ l("h1", { style: J.title, children: e }),
      /* @__PURE__ */ l("button", { style: J.btnP, onClick: () => o(n), children: "+ New" })
    ] }),
    i && /* @__PURE__ */ l("p", { style: J.muted, children: "Loading..." }),
    d && /* @__PURE__ */ g("p", { style: J.err, children: [
      "Error: ",
      d
    ] }),
    !i && !d && s.length === 0 && /* @__PURE__ */ l("p", { style: J.muted, children: 'No rules found. Click "+ New" to create one.' }),
    s.length > 0 && /* @__PURE__ */ g("table", { style: J.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Name", "Applies To", "Version", "Status"].map((p) => /* @__PURE__ */ l("th", { style: J.th, children: p }, p)) }) }),
      /* @__PURE__ */ l("tbody", { children: s.map((p, E) => /* @__PURE__ */ g("tr", { style: J.tr, onClick: () => o(r(p.name)), children: [
        /* @__PURE__ */ l("td", { style: { ...J.td, color: "#6366f1", cursor: "pointer", fontWeight: 600 }, children: p.name }),
        /* @__PURE__ */ l("td", { style: J.td, children: p.appliesTo || "—" }),
        /* @__PURE__ */ l("td", { style: J.td, children: p.version || "—" }),
        /* @__PURE__ */ l("td", { style: J.td, children: /* @__PURE__ */ l("span", { style: { ...J.badge, background: p.status === "AVAILABLE" ? "#14532d" : "#1e293b", color: p.status === "AVAILABLE" ? "#4ade80" : "#94a3b8" }, children: p.status || "DRAFT" }) })
      ] }, p.id || E)) })
    ] })
  ] });
}
const J = {
  page: { padding: "1.5rem 2rem", background: "#0f172a", minHeight: "100vh", color: "#f1f5f9" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" },
  title: { fontWeight: 800, fontSize: "1.4rem", margin: 0 },
  btnP: { padding: "0.45rem 1rem", background: "#6366f1", color: "#fff", border: "none", borderRadius: "0.5rem", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" },
  th: { textAlign: "left", padding: "0.6rem 0.75rem", color: "#64748b", borderBottom: "2px solid #334155", fontSize: "0.72rem", textTransform: "uppercase", fontWeight: 700 },
  tr: { borderBottom: "1px solid #1e293b", cursor: "pointer" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  badge: { padding: "0.15rem 0.5rem", borderRadius: "0.3rem", fontSize: "0.7rem", fontWeight: 700 },
  muted: { color: "#64748b", fontSize: "0.85rem" },
  err: { color: "#f87171", fontSize: "0.85rem" }
}, Ur = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Wr
}, Symbol.toStringTag, { value: "Module" })), N = {
  bg: "#0f172a",
  surface: "#1e293b",
  border: "#334155",
  text: "#f1f5f9",
  muted: "#94a3b8",
  dim: "#64748b",
  accent: "#6366f1",
  danger: "#ef4444",
  warn: "#f59e0b"
}, y = {
  page: { padding: "1.5rem 2rem", background: N.bg, minHeight: "100vh", color: N.text },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" },
  title: { fontWeight: 800, fontSize: "1.4rem", margin: 0, display: "flex", alignItems: "center", gap: "0.5rem" },
  toolbar: { display: "flex", gap: "0.5rem" },
  btn: { padding: "0.45rem 1rem", border: "none", borderRadius: "0.5rem", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  btnP: { background: N.accent, color: "#fff" },
  btnS: { background: N.surface, color: N.muted, border: `1px solid ${N.border}` },
  btnD: { background: "transparent", color: N.danger, border: `1px solid ${N.danger}`, padding: "0.2rem 0.4rem", fontSize: "0.78rem" },
  metaBar: { display: "flex", gap: "1.5rem", marginBottom: "1.25rem", flexWrap: "wrap", alignItems: "center" },
  metaGroup: { display: "flex", flexDirection: "column", gap: "0.25rem" },
  metaLabel: { color: N.dim, fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" },
  select: { background: N.surface, border: `1px solid ${N.border}`, borderRadius: "0.4rem", color: N.text, padding: "0.4rem 0.6rem", fontSize: "0.85rem", outline: "none" },
  input: { background: N.surface, border: `1px solid ${N.border}`, borderRadius: "0.4rem", color: N.text, padding: "0.4rem 0.6rem", fontSize: "0.85rem", outline: "none", minWidth: "120px" },
  tableWrap: { background: N.surface, border: `1px solid ${N.border}`, borderRadius: "0.75rem", overflow: "auto" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" },
  th: { padding: "0.6rem 0.75rem", textAlign: "left", borderBottom: `2px solid ${N.border}`, color: N.dim, fontWeight: 700, fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.04em", whiteSpace: "nowrap" },
  thCond: { background: "#1a2744" },
  thRes: { background: "#1a3a2a" },
  td: { padding: "0.5rem 0.75rem", borderBottom: `1px solid ${N.border}` },
  tdInput: { background: "transparent", border: "1px solid transparent", color: N.text, padding: "0.35rem 0.5rem", width: "100%", fontSize: "0.85rem", borderRadius: "0.3rem", outline: "none", boxSizing: "border-box" },
  rowNum: { color: N.dim, fontSize: "0.75rem", width: "2rem", textAlign: "center" },
  addBar: { padding: "0.75rem", textAlign: "center" },
  defaultBox: { background: N.surface, border: `1px solid ${N.border}`, borderRadius: "0.75rem", padding: "1rem", marginTop: "1rem", display: "flex", alignItems: "center", gap: "1rem" },
  evalPanel: { background: N.surface, border: `1px solid ${N.border}`, borderRadius: "0.75rem", padding: "1rem", marginTop: "1rem" },
  textarea: { width: "100%", minHeight: "80px", background: N.bg, border: `1px solid ${N.border}`, borderRadius: "0.4rem", color: N.text, padding: "0.6rem", fontFamily: "monospace", fontSize: "0.82rem", boxSizing: "border-box", outline: "none" },
  pre: { color: "#a5f3fc", fontFamily: "monospace", fontSize: "0.82rem", whiteSpace: "pre-wrap", margin: "0.5rem 0 0" },
  err: { color: N.danger, fontSize: "0.85rem", marginTop: "0.5rem" },
  badge: { display: "inline-block", padding: "0.15rem 0.5rem", borderRadius: "0.3rem", fontSize: "0.7rem", fontWeight: 700 }
}, Hr = ["FIRST_HIT", "ALL_HITS", "WEIGHTED"], qr = ["==", "!=", ">", "<", ">=", "<=", "contains", "startsWith", "in"];
function et() {
  return Math.random().toString(36).slice(2, 8);
}
function yt() {
  return { id: et(), property: "", operator: "==" };
}
function St() {
  return { id: et(), property: "" };
}
function Rt(e, t) {
  return { id: et(), conditions: Array.from({ length: e }, () => ({ value: "" })), results: Array.from({ length: t }, () => ({ value: "" })) };
}
function Mr() {
  const { id: e } = Ke(), [t, n] = C(e === "new" ? "" : e), [r, o] = C("FIRST_HIT"), [s, a] = C(""), [i, m] = C([yt()]), [d, u] = C([St()]), [p, E] = C([Rt(1, 1)]), [I, f] = C("{}"), [b, h] = C(null), [L, j] = C(null), [z, B] = C(!1), [D, ee] = C(!1), [H, oe] = C(!1), A = () => {
    m((S) => [...S, yt()]), E((S) => S.map((R) => ({ ...R, conditions: [...R.conditions, { value: "" }] })));
  }, _ = () => {
    u((S) => [...S, St()]), E((S) => S.map((R) => ({ ...R, results: [...R.results, { value: "" }] })));
  }, k = (S) => {
    i.length <= 1 || (m((R) => R.filter((O, F) => F !== S)), E((R) => R.map((O) => ({ ...O, conditions: O.conditions.filter((F, $) => $ !== S) }))));
  }, G = (S) => {
    d.length <= 1 || (u((R) => R.filter((O, F) => F !== S)), E((R) => R.map((O) => ({ ...O, results: O.results.filter((F, $) => $ !== S) }))));
  }, U = () => E((S) => [...S, Rt(i.length, d.length)]), te = (S) => {
    p.length > 1 && E((R) => R.filter((O, F) => F !== S));
  }, he = (S, R, O, F) => E(($) => $.map((Z, Jt) => {
    if (Jt !== S) return Z;
    const Ie = [...Z[R]];
    return Ie[O] = { ...Ie[O], value: F }, { ...Z, [R]: Ie };
  })), q = Ve(() => ({
    name: t,
    ruleType: "Rule-Declare-DecisionTable",
    evaluationStrategy: r,
    defaultReturn: s || null,
    conditions: i.map((S) => ({ property: S.property, operator: S.operator })),
    results: d.map((S) => ({ property: S.property })),
    rows: p.map((S) => ({ conditions: S.conditions.map((R, O) => ({ ...i[O], value: R.value })), results: S.results.map((R, O) => ({ property: d[O].property, value: R.value })) }))
  }), [t, r, s, i, d, p]), Te = async () => {
    oe(!0);
    try {
      await pe.saveDecisionTable(q());
    } catch {
    }
    oe(!1);
  }, re = () => {
    B(!0), j(null);
    try {
      const S = JSON.parse(I);
      pe.evaluateTable(t || e, S).then((R) => h(R.data)).catch((R) => j(R.message)).finally(() => B(!1));
    } catch {
      j("JSON không hợp lệ"), B(!1);
    }
  }, ge = r === "FIRST_HIT" ? { bg: "#312e81", fg: "#a5b4fc" } : r === "ALL_HITS" ? { bg: "#14532d", fg: "#86efac" } : { bg: "#78350f", fg: "#fcd34d" };
  return /* @__PURE__ */ g("div", { style: y.page, children: [
    /* @__PURE__ */ g("div", { style: y.header, children: [
      /* @__PURE__ */ g("h1", { style: y.title, children: [
        "📊 Decision Table Designer ",
        t && /* @__PURE__ */ g("span", { style: { color: N.muted, fontWeight: 400, fontSize: "1rem" }, children: [
          "— ",
          t
        ] })
      ] }),
      /* @__PURE__ */ g("div", { style: y.toolbar, children: [
        /* @__PURE__ */ l("button", { style: { ...y.btn, ...y.btnS }, onClick: () => ee(!D), children: D ? "✕ Close Test" : "▶ Test" }),
        /* @__PURE__ */ l("button", { style: { ...y.btn, ...y.btnP }, onClick: Te, disabled: H, children: H ? "Saving..." : "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ g("div", { style: y.metaBar, children: [
      /* @__PURE__ */ g("div", { style: y.metaGroup, children: [
        /* @__PURE__ */ l("span", { style: y.metaLabel, children: "Table Name" }),
        /* @__PURE__ */ l("input", { style: y.input, value: t, onChange: (S) => n(S.target.value), placeholder: "MyDecisionTable" })
      ] }),
      /* @__PURE__ */ g("div", { style: y.metaGroup, children: [
        /* @__PURE__ */ l("span", { style: y.metaLabel, children: "Evaluation Strategy" }),
        /* @__PURE__ */ l("select", { style: y.select, value: r, onChange: (S) => o(S.target.value), children: Hr.map((S) => /* @__PURE__ */ l("option", { value: S, children: S.replace(/_/g, " ") }, S)) })
      ] }),
      /* @__PURE__ */ g("div", { style: y.metaGroup, children: [
        /* @__PURE__ */ l("span", { style: y.metaLabel, children: "Default Return" }),
        /* @__PURE__ */ l("input", { style: y.input, value: s, onChange: (S) => a(S.target.value), placeholder: "(none)" })
      ] }),
      /* @__PURE__ */ l("div", { style: { marginLeft: "auto" }, children: /* @__PURE__ */ l("span", { style: { ...y.badge, background: ge.bg, color: ge.fg }, children: r.replace(/_/g, " ") }) })
    ] }),
    /* @__PURE__ */ g("div", { style: y.tableWrap, children: [
      /* @__PURE__ */ g("table", { style: y.table, children: [
        /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ g("tr", { children: [
          /* @__PURE__ */ l("th", { style: { ...y.th, width: "2rem" }, children: "#" }),
          i.map((S, R) => /* @__PURE__ */ l("th", { style: { ...y.th, ...y.thCond, minWidth: "180px" }, children: /* @__PURE__ */ g("div", { style: { display: "flex", alignItems: "center", gap: "0.4rem" }, children: [
            /* @__PURE__ */ l("span", { style: { color: "#60a5fa" }, children: "IF" }),
            /* @__PURE__ */ l("input", { style: { ...y.input, flex: 1, fontSize: "0.75rem", padding: "0.2rem 0.4rem" }, value: S.property, placeholder: "property", onChange: (O) => m((F) => F.map(($, Z) => Z === R ? { ...$, property: O.target.value } : $)) }),
            /* @__PURE__ */ l("select", { style: { ...y.select, fontSize: "0.72rem", padding: "0.2rem" }, value: S.operator, onChange: (O) => m((F) => F.map(($, Z) => Z === R ? { ...$, operator: O.target.value } : $)), children: qr.map((O) => /* @__PURE__ */ l("option", { value: O, children: O }, O)) }),
            i.length > 1 && /* @__PURE__ */ l("button", { style: y.btnD, onClick: () => k(R), children: "✕" })
          ] }) }, S.id)),
          /* @__PURE__ */ l("th", { style: { ...y.th, ...y.thCond, width: "2.5rem", textAlign: "center", cursor: "pointer" }, onClick: A, children: /* @__PURE__ */ l("span", { style: { color: "#60a5fa", fontSize: "1rem" }, children: "+" }) }),
          d.map((S, R) => /* @__PURE__ */ l("th", { style: { ...y.th, ...y.thRes, minWidth: "150px" }, children: /* @__PURE__ */ g("div", { style: { display: "flex", alignItems: "center", gap: "0.4rem" }, children: [
            /* @__PURE__ */ l("span", { style: { color: "#4ade80" }, children: "THEN" }),
            /* @__PURE__ */ l("input", { style: { ...y.input, flex: 1, fontSize: "0.75rem", padding: "0.2rem 0.4rem" }, value: S.property, placeholder: "result", onChange: (O) => u((F) => F.map(($, Z) => Z === R ? { ...$, property: O.target.value } : $)) }),
            d.length > 1 && /* @__PURE__ */ l("button", { style: y.btnD, onClick: () => G(R), children: "✕" })
          ] }) }, S.id)),
          /* @__PURE__ */ l("th", { style: { ...y.th, ...y.thRes, width: "2.5rem", textAlign: "center", cursor: "pointer" }, onClick: _, children: /* @__PURE__ */ l("span", { style: { color: "#4ade80", fontSize: "1rem" }, children: "+" }) }),
          /* @__PURE__ */ l("th", { style: { ...y.th, width: "2.5rem" } })
        ] }) }),
        /* @__PURE__ */ l("tbody", { children: p.map((S, R) => /* @__PURE__ */ g("tr", { style: { background: R % 2 ? "rgba(255,255,255,0.02)" : "transparent" }, children: [
          /* @__PURE__ */ l("td", { style: { ...y.td, ...y.rowNum }, children: R + 1 }),
          S.conditions.map((O, F) => /* @__PURE__ */ l("td", { style: y.td, children: /* @__PURE__ */ l("input", { style: y.tdInput, value: O.value, placeholder: "value", onChange: ($) => he(R, "conditions", F, $.target.value) }) }, F)),
          /* @__PURE__ */ l("td", { style: y.td }),
          S.results.map((O, F) => /* @__PURE__ */ l("td", { style: y.td, children: /* @__PURE__ */ l("input", { style: y.tdInput, value: O.value, placeholder: "value", onChange: ($) => he(R, "results", F, $.target.value) }) }, F)),
          /* @__PURE__ */ l("td", { style: y.td }),
          /* @__PURE__ */ l("td", { style: y.td, children: p.length > 1 && /* @__PURE__ */ l("button", { style: y.btnD, onClick: () => te(R), children: "✕" }) })
        ] }, S.id)) })
      ] }),
      /* @__PURE__ */ l("div", { style: y.addBar, children: /* @__PURE__ */ l("button", { style: { ...y.btn, ...y.btnS }, onClick: U, children: "+ Add Row" }) })
    ] }),
    s && /* @__PURE__ */ g("div", { style: y.defaultBox, children: [
      /* @__PURE__ */ l("span", { style: { color: N.dim, fontWeight: 600, fontSize: "0.8rem" }, children: "OTHERWISE →" }),
      /* @__PURE__ */ l("span", { style: { color: N.warn, fontWeight: 700 }, children: s })
    ] }),
    D && /* @__PURE__ */ g("div", { style: y.evalPanel, children: [
      /* @__PURE__ */ l("div", { style: { ...y.metaLabel, marginBottom: "0.5rem" }, children: "Test Input (JSON)" }),
      /* @__PURE__ */ l("textarea", { style: y.textarea, value: I, onChange: (S) => f(S.target.value) }),
      /* @__PURE__ */ l("button", { style: { ...y.btn, ...y.btnP, marginTop: "0.5rem" }, onClick: re, disabled: z, children: z ? "Evaluating..." : "▶ Evaluate" }),
      L && /* @__PURE__ */ l("p", { style: y.err, children: L }),
      b && /* @__PURE__ */ l("pre", { style: y.pre, children: JSON.stringify(b, null, 2) })
    ] })
  ] });
}
const Jr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Mr
}, Symbol.toStringTag, { value: "Module" }));
function Vr() {
  const e = Be(), [t, n] = C([]), [r, o] = C(!0), [s, a] = C(null);
  return Je(() => {
    fetch("/api/v1/rules?ruleType=Rule-Declare-DecisionTree&size=100").then((i) => i.json()).then((i) => n((i == null ? void 0 : i.content) || (Array.isArray(i) ? i : []))).catch((i) => a(i.message)).finally(() => o(!1));
  }, []), /* @__PURE__ */ g("div", { style: V.page, children: [
    /* @__PURE__ */ g("div", { style: V.header, children: [
      /* @__PURE__ */ l("h1", { style: V.title, children: "🌳 Decision Trees" }),
      /* @__PURE__ */ l("button", { style: V.btnP, onClick: () => e("/studio/decisions/trees/new"), children: "+ New" })
    ] }),
    r && /* @__PURE__ */ l("p", { style: V.muted, children: "Loading..." }),
    s && /* @__PURE__ */ g("p", { style: V.err, children: [
      "Error: ",
      s
    ] }),
    !r && !s && t.length === 0 && /* @__PURE__ */ l("p", { style: V.muted, children: "No decision trees found." }),
    t.length > 0 && /* @__PURE__ */ g("table", { style: V.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Name", "Applies To", "Version", "Status"].map((i) => /* @__PURE__ */ l("th", { style: V.th, children: i }, i)) }) }),
      /* @__PURE__ */ l("tbody", { children: t.map((i, m) => /* @__PURE__ */ g("tr", { style: V.tr, onClick: () => e(`/studio/decisions/trees/${encodeURIComponent(i.name)}`), children: [
        /* @__PURE__ */ l("td", { style: { ...V.td, color: "#6366f1", fontWeight: 600 }, children: i.name }),
        /* @__PURE__ */ l("td", { style: V.td, children: i.appliesTo || "—" }),
        /* @__PURE__ */ l("td", { style: V.td, children: i.version || "—" }),
        /* @__PURE__ */ l("td", { style: V.td, children: /* @__PURE__ */ l("span", { style: { ...V.badge, background: i.status === "AVAILABLE" ? "#14532d" : "#1e293b", color: i.status === "AVAILABLE" ? "#4ade80" : "#94a3b8" }, children: i.status || "DRAFT" }) })
      ] }, i.id || m)) })
    ] })
  ] });
}
const V = {
  page: { padding: "1.5rem 2rem", background: "#0f172a", minHeight: "100vh", color: "#f1f5f9" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" },
  title: { fontWeight: 800, fontSize: "1.4rem", margin: 0 },
  btnP: { padding: "0.45rem 1rem", background: "#6366f1", color: "#fff", border: "none", borderRadius: "0.5rem", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" },
  th: { textAlign: "left", padding: "0.6rem 0.75rem", color: "#64748b", borderBottom: "2px solid #334155", fontSize: "0.72rem", textTransform: "uppercase", fontWeight: 700 },
  tr: { borderBottom: "1px solid #1e293b", cursor: "pointer" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  badge: { padding: "0.15rem 0.5rem", borderRadius: "0.3rem", fontSize: "0.7rem", fontWeight: 700 },
  muted: { color: "#64748b", fontSize: "0.85rem" },
  err: { color: "#f87171", fontSize: "0.85rem" }
}, Kr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Vr
}, Symbol.toStringTag, { value: "Module" })), P = {
  bg: "#0f172a",
  surface: "#1e293b",
  border: "#334155",
  text: "#f1f5f9",
  muted: "#94a3b8",
  dim: "#64748b",
  accent: "#6366f1",
  danger: "#ef4444",
  success: "#22c55e",
  condBg: "#1e3a5f",
  leafBg: "#1a3a2a",
  condBorder: "#3b82f6",
  leafBorder: "#22c55e"
}, x = {
  page: { padding: "1.5rem 2rem", background: P.bg, minHeight: "100vh", color: P.text },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" },
  title: { fontWeight: 800, fontSize: "1.4rem", margin: 0, display: "flex", alignItems: "center", gap: "0.5rem" },
  toolbar: { display: "flex", gap: "0.5rem" },
  btn: { padding: "0.45rem 1rem", border: "none", borderRadius: "0.5rem", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  btnP: { background: P.accent, color: "#fff" },
  btnS: { background: P.surface, color: P.muted, border: `1px solid ${P.border}` },
  btnD: { background: "transparent", color: P.danger, border: `1px solid ${P.danger}`, padding: "0.2rem 0.5rem", fontSize: "0.78rem" },
  btnSm: { padding: "0.25rem 0.6rem", fontSize: "0.78rem" },
  metaBar: { display: "flex", gap: "1.5rem", marginBottom: "1.25rem", flexWrap: "wrap", alignItems: "center" },
  metaGroup: { display: "flex", flexDirection: "column", gap: "0.25rem" },
  metaLabel: { color: P.dim, fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" },
  input: { background: P.surface, border: `1px solid ${P.border}`, borderRadius: "0.4rem", color: P.text, padding: "0.4rem 0.6rem", fontSize: "0.85rem", outline: "none", minWidth: "120px" },
  select: { background: P.surface, border: `1px solid ${P.border}`, borderRadius: "0.4rem", color: P.text, padding: "0.4rem 0.6rem", fontSize: "0.85rem", outline: "none" },
  treeWrap: { background: P.surface, border: `1px solid ${P.border}`, borderRadius: "0.75rem", padding: "1.5rem", overflow: "auto" },
  condNode: { background: P.condBg, border: `2px solid ${P.condBorder}`, borderRadius: "0.75rem", padding: "0.75rem 1rem", marginBottom: "0.5rem", position: "relative" },
  leafNode: { background: P.leafBg, border: `2px solid ${P.leafBorder}`, borderRadius: "0.75rem", padding: "0.75rem 1rem", marginBottom: "0.5rem" },
  branchWrap: { marginLeft: "2rem", paddingLeft: "1rem", borderLeft: `2px solid ${P.border}` },
  branchLabel: { color: P.muted, fontSize: "0.75rem", fontWeight: 600, marginBottom: "0.25rem", display: "flex", alignItems: "center", gap: "0.3rem" },
  nodeHeader: { display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" },
  nodeIcon: { fontSize: "1rem" },
  nodeType: { fontSize: "0.7rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.04em" },
  evalPanel: { background: P.surface, border: `1px solid ${P.border}`, borderRadius: "0.75rem", padding: "1rem", marginTop: "1rem" },
  textarea: { width: "100%", minHeight: "80px", background: P.bg, border: `1px solid ${P.border}`, borderRadius: "0.4rem", color: P.text, padding: "0.6rem", fontFamily: "monospace", fontSize: "0.82rem", boxSizing: "border-box", outline: "none" },
  pre: { color: "#a5f3fc", fontFamily: "monospace", fontSize: "0.82rem", whiteSpace: "pre-wrap", margin: "0.5rem 0 0" },
  err: { color: P.danger, fontSize: "0.85rem", marginTop: "0.5rem" }
}, Gr = ["==", "!=", ">", "<", ">=", "<=", "contains", "in"];
function qt() {
  return Math.random().toString(36).slice(2, 8);
}
function Pe(e = "") {
  return { id: qt(), type: "leaf", result: e };
}
function Mt(e = "", t = "==", n = "") {
  return { id: qt(), type: "condition", property: e, operator: t, value: n, trueBranch: Pe("true"), falseBranch: Pe("false") };
}
function Me({ node: e, onUpdate: t, onDelete: n, depth: r = 0 }) {
  return e.type === "leaf" ? /* @__PURE__ */ g("div", { style: x.leafNode, children: [
    /* @__PURE__ */ g("div", { style: x.nodeHeader, children: [
      /* @__PURE__ */ l("span", { style: x.nodeIcon, children: "🍃" }),
      /* @__PURE__ */ l("span", { style: { ...x.nodeType, color: P.success }, children: "Result" }),
      n && /* @__PURE__ */ l("button", { style: { ...x.btn, ...x.btnD, ...x.btnSm, marginLeft: "auto" }, onClick: n, children: "✕" })
    ] }),
    /* @__PURE__ */ g("div", { style: { display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
      /* @__PURE__ */ l("span", { style: { color: P.dim, fontSize: "0.8rem" }, children: "Return:" }),
      /* @__PURE__ */ l("input", { style: { ...x.input, flex: 1 }, value: e.result, placeholder: "result value", onChange: (o) => t({ ...e, result: o.target.value }) }),
      /* @__PURE__ */ l("button", { style: { ...x.btn, ...x.btnS, ...x.btnSm }, onClick: () => t(Mt()), children: "↳ Add Branch" })
    ] })
  ] }) : /* @__PURE__ */ g("div", { children: [
    /* @__PURE__ */ g("div", { style: x.condNode, children: [
      /* @__PURE__ */ g("div", { style: x.nodeHeader, children: [
        /* @__PURE__ */ l("span", { style: x.nodeIcon, children: "🔀" }),
        /* @__PURE__ */ l("span", { style: { ...x.nodeType, color: P.condBorder }, children: "Condition" }),
        n && /* @__PURE__ */ l("button", { style: { ...x.btn, ...x.btnD, ...x.btnSm, marginLeft: "auto" }, onClick: n, children: "✕" })
      ] }),
      /* @__PURE__ */ g("div", { style: { display: "flex", gap: "0.5rem", alignItems: "center", flexWrap: "wrap" }, children: [
        /* @__PURE__ */ l("input", { style: { ...x.input, flex: 1 }, value: e.property, placeholder: "property", onChange: (o) => t({ ...e, property: o.target.value }) }),
        /* @__PURE__ */ l("select", { style: x.select, value: e.operator, onChange: (o) => t({ ...e, operator: o.target.value }), children: Gr.map((o) => /* @__PURE__ */ l("option", { value: o, children: o }, o)) }),
        /* @__PURE__ */ l("input", { style: { ...x.input, flex: 1 }, value: e.value, placeholder: "value", onChange: (o) => t({ ...e, value: o.target.value }) })
      ] })
    ] }),
    /* @__PURE__ */ g("div", { style: x.branchWrap, children: [
      /* @__PURE__ */ g("div", { style: x.branchLabel, children: [
        /* @__PURE__ */ l("span", { style: { color: P.success }, children: "✓" }),
        " TRUE"
      ] }),
      /* @__PURE__ */ l(Me, { node: e.trueBranch, onUpdate: (o) => t({ ...e, trueBranch: o }), onDelete: e.trueBranch.type === "condition" ? () => t({ ...e, trueBranch: Pe() }) : null, depth: r + 1 }),
      /* @__PURE__ */ g("div", { style: { ...x.branchLabel, marginTop: "0.5rem" }, children: [
        /* @__PURE__ */ l("span", { style: { color: P.danger }, children: "✗" }),
        " FALSE"
      ] }),
      /* @__PURE__ */ l(Me, { node: e.falseBranch, onUpdate: (o) => t({ ...e, falseBranch: o }), onDelete: e.falseBranch.type === "condition" ? () => t({ ...e, falseBranch: Pe() }) : null, depth: r + 1 })
    ] })
  ] });
}
function Xr() {
  const { id: e } = Ke(), [t, n] = C(e === "new" ? "" : e), [r, o] = C(Mt()), [s, a] = C(!1), [i, m] = C("{}"), [d, u] = C(null), [p, E] = C(null), [I, f] = C(!1), [b, h] = C(!1), L = Ve(() => {
    function B(D) {
      return D.type === "leaf" ? { type: "leaf", result: D.result } : { type: "condition", property: D.property, operator: D.operator, value: D.value, trueBranch: B(D.trueBranch), falseBranch: B(D.falseBranch) };
    }
    return { name: t, ruleType: "Rule-Declare-DecisionTree", rootNode: B(r) };
  }, [t, r]), j = async () => {
    h(!0);
    try {
      await pe.saveDecisionTree(L());
    } catch {
    }
    h(!1);
  }, z = () => {
    f(!0), E(null);
    try {
      const B = JSON.parse(i);
      pe.evaluateTree(t || e, B).then((D) => u(D.data)).catch((D) => E(D.message)).finally(() => f(!1));
    } catch {
      E("JSON không hợp lệ"), f(!1);
    }
  };
  return /* @__PURE__ */ g("div", { style: x.page, children: [
    /* @__PURE__ */ g("div", { style: x.header, children: [
      /* @__PURE__ */ g("h1", { style: x.title, children: [
        "🌳 Decision Tree Designer ",
        t && /* @__PURE__ */ g("span", { style: { color: P.muted, fontWeight: 400, fontSize: "1rem" }, children: [
          "— ",
          t
        ] })
      ] }),
      /* @__PURE__ */ g("div", { style: x.toolbar, children: [
        /* @__PURE__ */ l("button", { style: { ...x.btn, ...x.btnS }, onClick: () => a(!s), children: s ? "✕ Close Test" : "▶ Test" }),
        /* @__PURE__ */ l("button", { style: { ...x.btn, ...x.btnP }, onClick: j, disabled: b, children: b ? "Saving..." : "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { style: x.metaBar, children: /* @__PURE__ */ g("div", { style: x.metaGroup, children: [
      /* @__PURE__ */ l("span", { style: x.metaLabel, children: "Tree Name" }),
      /* @__PURE__ */ l("input", { style: x.input, value: t, onChange: (B) => n(B.target.value), placeholder: "MyDecisionTree" })
    ] }) }),
    /* @__PURE__ */ l("div", { style: x.treeWrap, children: /* @__PURE__ */ l(Me, { node: r, onUpdate: o }) }),
    s && /* @__PURE__ */ g("div", { style: x.evalPanel, children: [
      /* @__PURE__ */ l("div", { style: { ...x.metaLabel, marginBottom: "0.5rem" }, children: "Test Input (JSON)" }),
      /* @__PURE__ */ l("textarea", { style: x.textarea, value: i, onChange: (B) => m(B.target.value) }),
      /* @__PURE__ */ l("button", { style: { ...x.btn, ...x.btnP, marginTop: "0.5rem" }, onClick: z, disabled: I, children: I ? "Evaluating..." : "▶ Evaluate" }),
      p && /* @__PURE__ */ l("p", { style: x.err, children: p }),
      d && /* @__PURE__ */ l("pre", { style: x.pre, children: JSON.stringify(d, null, 2) })
    ] })
  ] });
}
const Qr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Xr
}, Symbol.toStringTag, { value: "Module" }));
function Zr() {
  const e = Be(), [t, n] = C([]), [r, o] = C(!0), [s, a] = C(null);
  return Je(() => {
    fetch("/api/v1/rules?ruleType=Rule-Obj-When&size=100").then((i) => i.json()).then((i) => n((i == null ? void 0 : i.content) || (Array.isArray(i) ? i : []))).catch((i) => a(i.message)).finally(() => o(!1));
  }, []), /* @__PURE__ */ g("div", { style: K.page, children: [
    /* @__PURE__ */ g("div", { style: K.header, children: [
      /* @__PURE__ */ l("h1", { style: K.title, children: "❓ When Rules" }),
      /* @__PURE__ */ l("button", { style: K.btnP, onClick: () => e("/studio/decisions/when/new"), children: "+ New" })
    ] }),
    r && /* @__PURE__ */ l("p", { style: K.muted, children: "Loading..." }),
    s && /* @__PURE__ */ g("p", { style: K.err, children: [
      "Error: ",
      s
    ] }),
    !r && !s && t.length === 0 && /* @__PURE__ */ l("p", { style: K.muted, children: "No when rules found." }),
    t.length > 0 && /* @__PURE__ */ g("table", { style: K.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Name", "Applies To", "Version", "Status"].map((i) => /* @__PURE__ */ l("th", { style: K.th, children: i }, i)) }) }),
      /* @__PURE__ */ l("tbody", { children: t.map((i, m) => /* @__PURE__ */ g("tr", { style: K.tr, onClick: () => e(`/studio/decisions/when/${encodeURIComponent(i.name)}`), children: [
        /* @__PURE__ */ l("td", { style: { ...K.td, color: "#6366f1", fontWeight: 600 }, children: i.name }),
        /* @__PURE__ */ l("td", { style: K.td, children: i.appliesTo || "—" }),
        /* @__PURE__ */ l("td", { style: K.td, children: i.version || "—" }),
        /* @__PURE__ */ l("td", { style: K.td, children: /* @__PURE__ */ l("span", { style: { ...K.badge, background: i.status === "AVAILABLE" ? "#14532d" : "#1e293b", color: i.status === "AVAILABLE" ? "#4ade80" : "#94a3b8" }, children: i.status || "DRAFT" }) })
      ] }, i.id || m)) })
    ] })
  ] });
}
const K = {
  page: { padding: "1.5rem 2rem", background: "#0f172a", minHeight: "100vh", color: "#f1f5f9" },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" },
  title: { fontWeight: 800, fontSize: "1.4rem", margin: 0 },
  btnP: { padding: "0.45rem 1rem", background: "#6366f1", color: "#fff", border: "none", borderRadius: "0.5rem", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.85rem" },
  th: { textAlign: "left", padding: "0.6rem 0.75rem", color: "#64748b", borderBottom: "2px solid #334155", fontSize: "0.72rem", textTransform: "uppercase", fontWeight: 700 },
  tr: { borderBottom: "1px solid #1e293b", cursor: "pointer" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  badge: { padding: "0.15rem 0.5rem", borderRadius: "0.3rem", fontSize: "0.7rem", fontWeight: 700 },
  muted: { color: "#64748b", fontSize: "0.85rem" },
  err: { color: "#f87171", fontSize: "0.85rem" }
}, Yr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zr
}, Symbol.toStringTag, { value: "Module" })), T = {
  bg: "#0f172a",
  surface: "#1e293b",
  border: "#334155",
  text: "#f1f5f9",
  muted: "#94a3b8",
  dim: "#64748b",
  accent: "#6366f1",
  danger: "#ef4444",
  success: "#22c55e",
  andBg: "#312e81",
  andFg: "#a5b4fc",
  orBg: "#78350f",
  orFg: "#fcd34d",
  condBg: "#1a2744",
  condBorder: "#3b82f6"
}, v = {
  page: { padding: "1.5rem 2rem", background: T.bg, minHeight: "100vh", color: T.text },
  header: { display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1.5rem" },
  title: { fontWeight: 800, fontSize: "1.4rem", margin: 0, display: "flex", alignItems: "center", gap: "0.5rem" },
  toolbar: { display: "flex", gap: "0.5rem" },
  btn: { padding: "0.45rem 1rem", border: "none", borderRadius: "0.5rem", fontWeight: 600, cursor: "pointer", fontSize: "0.85rem" },
  btnP: { background: T.accent, color: "#fff" },
  btnS: { background: T.surface, color: T.muted, border: `1px solid ${T.border}` },
  btnD: { background: "transparent", color: T.danger, border: `1px solid ${T.danger}`, padding: "0.2rem 0.5rem", fontSize: "0.78rem" },
  btnSm: { padding: "0.25rem 0.6rem", fontSize: "0.78rem" },
  metaBar: { display: "flex", gap: "1.5rem", marginBottom: "1.25rem", flexWrap: "wrap", alignItems: "center" },
  metaGroup: { display: "flex", flexDirection: "column", gap: "0.25rem" },
  metaLabel: { color: T.dim, fontSize: "0.75rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.04em" },
  input: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: "0.4rem", color: T.text, padding: "0.4rem 0.6rem", fontSize: "0.85rem", outline: "none", minWidth: "120px" },
  select: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: "0.4rem", color: T.text, padding: "0.4rem 0.6rem", fontSize: "0.85rem", outline: "none" },
  section: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: "0.75rem", padding: "1.25rem", marginBottom: "1rem" },
  logicBox: { background: T.bg, border: `1px solid ${T.border}`, borderRadius: "0.5rem", padding: "1rem", fontFamily: "monospace", fontSize: "1.1rem", color: "#e2e8f0", minHeight: "3rem", display: "flex", alignItems: "center", flexWrap: "wrap", gap: "0.4rem", marginBottom: "1rem" },
  logicToken: { display: "inline-flex", alignItems: "center", padding: "0.25rem 0.6rem", borderRadius: "0.35rem", fontWeight: 700, fontSize: "0.85rem" },
  condCard: { background: T.condBg, border: `1px solid ${T.condBorder}`, borderRadius: "0.5rem", padding: "0.75rem", marginBottom: "0.5rem", display: "flex", alignItems: "center", gap: "0.5rem", flexWrap: "wrap" },
  condLabel: { background: T.condBorder, color: "#fff", padding: "0.15rem 0.5rem", borderRadius: "0.3rem", fontWeight: 700, fontSize: "0.78rem", minWidth: "1.5rem", textAlign: "center" },
  evalPanel: { background: T.surface, border: `1px solid ${T.border}`, borderRadius: "0.75rem", padding: "1rem", marginTop: "1rem" },
  textarea: { width: "100%", minHeight: "80px", background: T.bg, border: `1px solid ${T.border}`, borderRadius: "0.4rem", color: T.text, padding: "0.6rem", fontFamily: "monospace", fontSize: "0.82rem", boxSizing: "border-box", outline: "none" },
  err: { color: T.danger, fontSize: "0.85rem", marginTop: "0.5rem" },
  resultTrue: { color: T.success, fontWeight: 700, fontSize: "1.1rem", marginTop: "0.75rem" },
  resultFalse: { color: T.danger, fontWeight: 700, fontSize: "1.1rem", marginTop: "0.75rem" }
}, eo = ["==", "!=", ">", "<", ">=", "<=", "contains", "startsWith", "isEmpty", "isNotEmpty"], to = ["AND", "OR"], ue = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
function wt() {
  return Math.random().toString(36).slice(2, 8);
}
function no(e) {
  return e.length === 0 ? "" : e.map((t, n) => {
    const r = ue[n] || `C${n}`;
    return n === 0 ? r : `${t.logicOp} ${r}`;
  }).join(" ");
}
function ro() {
  const { id: e } = Ke(), [t, n] = C(e === "new" ? "" : e), [r, o] = C([
    { id: wt(), label: "A", property: "", operator: "==", value: "", logicOp: "" }
  ]), [s, a] = C(!1), [i, m] = C("{}"), [d, u] = C(null), [p, E] = C(null), [I, f] = C(!1), [b, h] = C(!1), L = no(r), j = () => {
    const A = r.length, _ = ue[A] || `C${A}`;
    o((k) => [...k, { id: wt(), label: _, property: "", operator: "==", value: "", logicOp: "AND" }]);
  }, z = (A) => {
    r.length <= 1 || o((_) => _.filter((G, U) => U !== A).map((G, U) => ({ ...G, label: ue[U] || `C${U}`, logicOp: U === 0 ? "" : G.logicOp || "AND" })));
  }, B = (A, _, k) => {
    o((G) => G.map((U, te) => te === A ? { ...U, [_]: k } : U));
  }, D = Ve(() => ({
    name: t,
    ruleType: "Rule-Obj-When",
    logicString: L,
    conditions: Object.fromEntries(r.map((A, _) => [
      ue[_] || `C${_}`,
      { property: A.property, operator: A.operator, value: A.value }
    ]))
  }), [t, L, r]), ee = async () => {
    h(!0);
    try {
      await pe.saveWhenRule(D());
    } catch {
    }
    h(!1);
  }, H = () => {
    f(!0), E(null);
    try {
      const A = JSON.parse(i);
      pe.evaluateWhen(t || e, A).then((_) => u(_.data)).catch((_) => E(_.message)).finally(() => f(!1));
    } catch {
      E("JSON không hợp lệ"), f(!1);
    }
  }, oe = () => {
    if (r.length === 0) return /* @__PURE__ */ l("span", { style: { color: T.dim }, children: "No conditions" });
    const A = [];
    return r.forEach((_, k) => {
      if (k > 0 && _.logicOp) {
        const U = _.logicOp === "AND";
        A.push(
          /* @__PURE__ */ l("span", { style: { ...v.logicToken, background: U ? T.andBg : T.orBg, color: U ? T.andFg : T.orFg }, children: _.logicOp }, `op-${k}`)
        );
      }
      const G = ue[k] || `C${k}`;
      A.push(
        /* @__PURE__ */ l("span", { style: { ...v.logicToken, background: T.condBg, color: T.condBorder, border: `1px solid ${T.condBorder}` }, children: G }, `cond-${k}`)
      );
    }), A;
  };
  return /* @__PURE__ */ g("div", { style: v.page, children: [
    /* @__PURE__ */ g("div", { style: v.header, children: [
      /* @__PURE__ */ g("h1", { style: v.title, children: [
        "❓ When Rule Editor ",
        t && /* @__PURE__ */ g("span", { style: { color: T.muted, fontWeight: 400, fontSize: "1rem" }, children: [
          "— ",
          t
        ] })
      ] }),
      /* @__PURE__ */ g("div", { style: v.toolbar, children: [
        /* @__PURE__ */ l("button", { style: { ...v.btn, ...v.btnS }, onClick: () => a(!s), children: s ? "✕ Close Test" : "▶ Test" }),
        /* @__PURE__ */ l("button", { style: { ...v.btn, ...v.btnP }, onClick: ee, disabled: b, children: b ? "Saving..." : "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ l("div", { style: v.metaBar, children: /* @__PURE__ */ g("div", { style: v.metaGroup, children: [
      /* @__PURE__ */ l("span", { style: v.metaLabel, children: "Rule Name" }),
      /* @__PURE__ */ l("input", { style: v.input, value: t, onChange: (A) => n(A.target.value), placeholder: "MyWhenRule" })
    ] }) }),
    /* @__PURE__ */ g("div", { style: v.section, children: [
      /* @__PURE__ */ l("div", { style: { ...v.metaLabel, marginBottom: "0.75rem" }, children: "Logic Expression" }),
      /* @__PURE__ */ l("div", { style: v.logicBox, children: oe() }),
      /* @__PURE__ */ l("div", { style: { color: T.dim, fontSize: "0.8rem", fontFamily: "monospace" }, children: L || "(empty)" })
    ] }),
    /* @__PURE__ */ g("div", { style: v.section, children: [
      /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" }, children: [
        /* @__PURE__ */ l("span", { style: v.metaLabel, children: "Conditions" }),
        /* @__PURE__ */ l("button", { style: { ...v.btn, ...v.btnS, ...v.btnSm }, onClick: j, children: "+ Add Condition" })
      ] }),
      r.map((A, _) => /* @__PURE__ */ g("div", { style: v.condCard, children: [
        /* @__PURE__ */ l("span", { style: v.condLabel, children: ue[_] || `C${_}` }),
        _ > 0 && /* @__PURE__ */ l("select", { style: { ...v.select, fontSize: "0.78rem", padding: "0.25rem 0.4rem", fontWeight: 700, color: A.logicOp === "AND" ? T.andFg : T.orFg, background: A.logicOp === "AND" ? T.andBg : T.orBg, border: "none" }, value: A.logicOp, onChange: (k) => B(_, "logicOp", k.target.value), children: to.map((k) => /* @__PURE__ */ l("option", { value: k, children: k }, k)) }),
        /* @__PURE__ */ l("input", { style: { ...v.input, flex: 2 }, value: A.property, placeholder: "property path", onChange: (k) => B(_, "property", k.target.value) }),
        /* @__PURE__ */ l("select", { style: v.select, value: A.operator, onChange: (k) => B(_, "operator", k.target.value), children: eo.map((k) => /* @__PURE__ */ l("option", { value: k, children: k }, k)) }),
        /* @__PURE__ */ l("input", { style: { ...v.input, flex: 2 }, value: A.value, placeholder: "compare value", onChange: (k) => B(_, "value", k.target.value) }),
        r.length > 1 && /* @__PURE__ */ l("button", { style: v.btnD, onClick: () => z(_), children: "✕" })
      ] }, A.id))
    ] }),
    s && /* @__PURE__ */ g("div", { style: v.evalPanel, children: [
      /* @__PURE__ */ l("div", { style: { ...v.metaLabel, marginBottom: "0.5rem" }, children: "Test Input (JSON)" }),
      /* @__PURE__ */ l("textarea", { style: v.textarea, value: i, onChange: (A) => m(A.target.value) }),
      /* @__PURE__ */ l("button", { style: { ...v.btn, ...v.btnP, marginTop: "0.5rem" }, onClick: H, disabled: I, children: I ? "Evaluating..." : "▶ Evaluate" }),
      p && /* @__PURE__ */ l("p", { style: v.err, children: p }),
      d !== null && /* @__PURE__ */ g("div", { style: (d == null ? void 0 : d.result) === !0 ? v.resultTrue : v.resultFalse, children: [
        "Result: ",
        String((d == null ? void 0 : d.result) ?? d)
      ] })
    ] })
  ] });
}
const oo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ro
}, Symbol.toStringTag, { value: "Module" }));
export {
  co as default,
  lo as navItems,
  rn as routes
};
