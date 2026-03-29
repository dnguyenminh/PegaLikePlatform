import { jsx as p, jsxs as S, Fragment as Lt } from "react/jsx-runtime";
import { lazy as ee, Suspense as kt, useState as O, useEffect as Ne } from "react";
import { Routes as vt, Route as Ft, useNavigate as _e, useParams as at } from "react-router-dom";
const Bt = ee(() => Promise.resolve().then(() => Er)), Ut = ee(() => Promise.resolve().then(() => Or)), Dt = ee(() => Promise.resolve().then(() => Ar)), It = ee(() => Promise.resolve().then(() => Nr)), jt = ee(() => Promise.resolve().then(() => kr)), zt = [
  { path: "/studio/integration", element: /* @__PURE__ */ p(Bt, {}) },
  { path: "/studio/integration/new", element: /* @__PURE__ */ p(Ut, {}) },
  { path: "/studio/integration/executions", element: /* @__PURE__ */ p(jt, {}) },
  { path: "/studio/integration/:id", element: /* @__PURE__ */ p(Dt, {}) },
  { path: "/studio/integration/:id/test", element: /* @__PURE__ */ p(It, {}) }
], Ur = [
  { label: "Integration", path: "/studio/integration", icon: "🔗" },
  { label: "Execution Log", path: "/studio/integration/executions", icon: "📋" }
];
function Dr() {
  return /* @__PURE__ */ p(kt, { fallback: /* @__PURE__ */ p("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Integration..." }), children: /* @__PURE__ */ p(vt, { children: zt.map((e) => /* @__PURE__ */ p(Ft, { path: e.path.replace("/studio/integration", ""), element: e.element }, e.path)) }) });
}
function lt(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: qt } = Object.prototype, { getPrototypeOf: Le } = Object, { iterator: he, toStringTag: ct } = Symbol, me = /* @__PURE__ */ ((e) => (t) => {
  const n = qt.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), I = (e) => (e = e.toLowerCase(), (t) => me(t) === e), ge = (e) => (t) => typeof t === e, { isArray: X } = Array, G = ge("undefined");
function te(e) {
  return e !== null && !G(e) && e.constructor !== null && !G(e.constructor) && k(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const ut = I("ArrayBuffer");
function Mt(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && ut(e.buffer), t;
}
const $t = ge("string"), k = ge("function"), dt = ge("number"), ne = (e) => e !== null && typeof e == "object", Ht = (e) => e === !0 || e === !1, ue = (e) => {
  if (me(e) !== "object")
    return !1;
  const t = Le(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(ct in e) && !(he in e);
}, Wt = (e) => {
  if (!ne(e) || te(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, Jt = I("Date"), Vt = I("File"), Kt = (e) => !!(e && typeof e.uri < "u"), Gt = (e) => e && typeof e.getParts < "u", Xt = I("Blob"), Qt = I("FileList"), Yt = (e) => ne(e) && k(e.pipe);
function Zt() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Me = Zt(), $e = typeof Me.FormData < "u" ? Me.FormData : void 0, en = (e) => {
  let t;
  return e && ($e && e instanceof $e || k(e.append) && ((t = me(e)) === "formdata" || // detect form-data instance
  t === "object" && k(e.toString) && e.toString() === "[object FormData]"));
}, tn = I("URLSearchParams"), [nn, rn, on, sn] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(I), an = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function re(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), X(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (te(e))
      return;
    const i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), s = i.length;
    let a;
    for (r = 0; r < s; r++)
      a = i[r], t.call(null, e[a], a, e);
  }
}
function ft(e, t) {
  if (te(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const H = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, pt = (e) => !G(e) && e !== H;
function Oe() {
  const { caseless: e, skipUndefined: t } = pt(this) && this || {}, n = {}, r = (o, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = e && ft(n, i) || i;
    ue(n[s]) && ue(o) ? n[s] = Oe(n[s], o) : ue(o) ? n[s] = Oe({}, o) : X(o) ? n[s] = o.slice() : (!t || !G(o)) && (n[s] = o);
  };
  for (let o = 0, i = arguments.length; o < i; o++)
    arguments[o] && re(arguments[o], r);
  return n;
}
const ln = (e, t, n, { allOwnKeys: r } = {}) => (re(
  t,
  (o, i) => {
    n && k(o) ? Object.defineProperty(e, i, {
      value: lt(o, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, i, {
      value: o,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), cn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), un = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, dn = (e, t, n, r) => {
  let o, i, s;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      s = o[i], (!r || r(s, e, t)) && !a[s] && (t[s] = e[s], a[s] = !0);
    e = n !== !1 && Le(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, fn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, pn = (e) => {
  if (!e) return null;
  if (X(e)) return e;
  let t = e.length;
  if (!dt(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, hn = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Le(Uint8Array)), mn = (e, t) => {
  const r = (e && e[he]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, gn = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, bn = I("HTMLFormElement"), yn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), He = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Sn = I("RegExp"), ht = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  re(n, (o, i) => {
    let s;
    (s = t(o, i, e)) !== !1 && (r[i] = s || o);
  }), Object.defineProperties(e, r);
}, Rn = (e) => {
  ht(e, (t, n) => {
    if (k(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
      return !1;
    const r = e[n];
    if (k(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, En = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((i) => {
      n[i] = !0;
    });
  };
  return X(e) ? r(e) : r(String(e).split(t)), n;
}, wn = () => {
}, Tn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Cn(e) {
  return !!(e && k(e.append) && e[ct] === "FormData" && e[he]);
}
const On = (e) => {
  const t = new Array(10), n = (r, o) => {
    if (ne(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (te(r))
        return r;
      if (!("toJSON" in r)) {
        t[o] = r;
        const i = X(r) ? [] : {};
        return re(r, (s, a) => {
          const f = n(s, o + 1);
          !G(f) && (i[a] = f);
        }), t[o] = void 0, i;
      }
    }
    return r;
  };
  return n(e, 0);
}, xn = I("AsyncFunction"), An = (e) => e && (ne(e) || k(e)) && k(e.then) && k(e.catch), mt = ((e, t) => e ? setImmediate : t ? ((n, r) => (H.addEventListener(
  "message",
  ({ source: o, data: i }) => {
    o === H && i === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), H.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", k(H.postMessage)), Pn = typeof queueMicrotask < "u" ? queueMicrotask.bind(H) : typeof process < "u" && process.nextTick || mt, Nn = (e) => e != null && k(e[he]), l = {
  isArray: X,
  isArrayBuffer: ut,
  isBuffer: te,
  isFormData: en,
  isArrayBufferView: Mt,
  isString: $t,
  isNumber: dt,
  isBoolean: Ht,
  isObject: ne,
  isPlainObject: ue,
  isEmptyObject: Wt,
  isReadableStream: nn,
  isRequest: rn,
  isResponse: on,
  isHeaders: sn,
  isUndefined: G,
  isDate: Jt,
  isFile: Vt,
  isReactNativeBlob: Kt,
  isReactNative: Gt,
  isBlob: Xt,
  isRegExp: Sn,
  isFunction: k,
  isStream: Yt,
  isURLSearchParams: tn,
  isTypedArray: hn,
  isFileList: Qt,
  forEach: re,
  merge: Oe,
  extend: ln,
  trim: an,
  stripBOM: cn,
  inherits: un,
  toFlatObject: dn,
  kindOf: me,
  kindOfTest: I,
  endsWith: fn,
  toArray: pn,
  forEachEntry: mn,
  matchAll: gn,
  isHTMLForm: bn,
  hasOwnProperty: He,
  hasOwnProp: He,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: ht,
  freezeMethods: Rn,
  toObjectSet: En,
  toCamelCase: yn,
  noop: wn,
  toFiniteNumber: Tn,
  findKey: ft,
  global: H,
  isContextDefined: pt,
  isSpecCompliantForm: Cn,
  toJSONObject: On,
  isAsyncFn: xn,
  isThenable: An,
  setImmediate: mt,
  asap: Pn,
  isIterable: Nn
};
let b = class gt extends Error {
  static from(t, n, r, o, i, s) {
    const a = new gt(t.message, n || t.code, r, o, i);
    return a.cause = t, a.name = t.name, t.status != null && a.status == null && (a.status = t.status), s && Object.assign(a, s), a;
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
  constructor(t, n, r, o, i) {
    super(t), Object.defineProperty(this, "message", {
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), o && (this.request = o), i && (this.response = i, this.status = i.status);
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
b.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
b.ERR_BAD_OPTION = "ERR_BAD_OPTION";
b.ECONNABORTED = "ECONNABORTED";
b.ETIMEDOUT = "ETIMEDOUT";
b.ERR_NETWORK = "ERR_NETWORK";
b.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
b.ERR_DEPRECATED = "ERR_DEPRECATED";
b.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
b.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
b.ERR_CANCELED = "ERR_CANCELED";
b.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
b.ERR_INVALID_URL = "ERR_INVALID_URL";
const _n = null;
function xe(e) {
  return l.isPlainObject(e) || l.isArray(e);
}
function bt(e) {
  return l.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ee(e, t, n) {
  return e ? e.concat(t).map(function(o, i) {
    return o = bt(o), !n && i ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function Ln(e) {
  return l.isArray(e) && !e.some(xe);
}
const kn = l.toFlatObject(l, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function be(e, t, n) {
  if (!l.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), n = l.toFlatObject(
    n,
    {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    },
    !1,
    function(g, h) {
      return !l.isUndefined(h[g]);
    }
  );
  const r = n.metaTokens, o = n.visitor || c, i = n.dots, s = n.indexes, f = (n.Blob || typeof Blob < "u" && Blob) && l.isSpecCompliantForm(t);
  if (!l.isFunction(o))
    throw new TypeError("visitor must be a function");
  function d(u) {
    if (u === null) return "";
    if (l.isDate(u))
      return u.toISOString();
    if (l.isBoolean(u))
      return u.toString();
    if (!f && l.isBlob(u))
      throw new b("Blob is not supported. Use a Buffer instead.");
    return l.isArrayBuffer(u) || l.isTypedArray(u) ? f && typeof Blob == "function" ? new Blob([u]) : Buffer.from(u) : u;
  }
  function c(u, g, h) {
    let T = u;
    if (l.isReactNative(t) && l.isReactNativeBlob(u))
      return t.append(Ee(h, g, i), d(u)), !1;
    if (u && !h && typeof u == "object") {
      if (l.endsWith(g, "{}"))
        g = r ? g : g.slice(0, -2), u = JSON.stringify(u);
      else if (l.isArray(u) && Ln(u) || (l.isFileList(u) || l.endsWith(g, "[]")) && (T = l.toArray(u)))
        return g = bt(g), T.forEach(function(x, P) {
          !(l.isUndefined(x) || x === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? Ee([g], P, i) : s === null ? g : g + "[]",
            d(x)
          );
        }), !1;
    }
    return xe(u) ? !0 : (t.append(Ee(h, g, i), d(u)), !1);
  }
  const m = [], y = Object.assign(kn, {
    defaultVisitor: c,
    convertValue: d,
    isVisitable: xe
  });
  function R(u, g) {
    if (!l.isUndefined(u)) {
      if (m.indexOf(u) !== -1)
        throw Error("Circular reference detected in " + g.join("."));
      m.push(u), l.forEach(u, function(T, F) {
        (!(l.isUndefined(T) || T === null) && o.call(t, T, l.isString(F) ? F.trim() : F, g, y)) === !0 && R(T, g ? g.concat(F) : [F]);
      }), m.pop();
    }
  }
  if (!l.isObject(e))
    throw new TypeError("data must be an object");
  return R(e), t;
}
function We(e) {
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
function ke(e, t) {
  this._pairs = [], e && be(e, this, t);
}
const yt = ke.prototype;
yt.append = function(t, n) {
  this._pairs.push([t, n]);
};
yt.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, We);
  } : We;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function vn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function St(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || vn, o = l.isFunction(n) ? {
    serialize: n
  } : n, i = o && o.serialize;
  let s;
  if (i ? s = i(t, o) : s = l.isURLSearchParams(t) ? t.toString() : new ke(t, o).toString(r), s) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + s;
  }
  return e;
}
class Je {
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
    l.forEach(this.handlers, function(r) {
      r !== null && t(r);
    });
  }
}
const ve = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, Fn = typeof URLSearchParams < "u" ? URLSearchParams : ke, Bn = typeof FormData < "u" ? FormData : null, Un = typeof Blob < "u" ? Blob : null, Dn = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Fn,
    FormData: Bn,
    Blob: Un
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Fe = typeof window < "u" && typeof document < "u", Ae = typeof navigator == "object" && navigator || void 0, In = Fe && (!Ae || ["ReactNative", "NativeScript", "NS"].indexOf(Ae.product) < 0), jn = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", zn = Fe && window.location.href || "http://localhost", qn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Fe,
  hasStandardBrowserEnv: In,
  hasStandardBrowserWebWorkerEnv: jn,
  navigator: Ae,
  origin: zn
}, Symbol.toStringTag, { value: "Module" })), A = {
  ...qn,
  ...Dn
};
function Mn(e, t) {
  return be(e, new A.classes.URLSearchParams(), {
    visitor: function(n, r, o, i) {
      return A.isNode && l.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function $n(e) {
  return l.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function Hn(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let i;
  for (r = 0; r < o; r++)
    i = n[r], t[i] = e[i];
  return t;
}
function Rt(e) {
  function t(n, r, o, i) {
    let s = n[i++];
    if (s === "__proto__") return !0;
    const a = Number.isFinite(+s), f = i >= n.length;
    return s = !s && l.isArray(o) ? o.length : s, f ? (l.hasOwnProp(o, s) ? o[s] = [o[s], r] : o[s] = r, !a) : ((!o[s] || !l.isObject(o[s])) && (o[s] = []), t(n, r, o[s], i) && l.isArray(o[s]) && (o[s] = Hn(o[s])), !a);
  }
  if (l.isFormData(e) && l.isFunction(e.entries)) {
    const n = {};
    return l.forEachEntry(e, (r, o) => {
      t($n(r), o, n, 0);
    }), n;
  }
  return null;
}
function Wn(e, t, n) {
  if (l.isString(e))
    try {
      return (t || JSON.parse)(e), l.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const oe = {
  transitional: ve,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, i = l.isObject(t);
      if (i && l.isHTMLForm(t) && (t = new FormData(t)), l.isFormData(t))
        return o ? JSON.stringify(Rt(t)) : t;
      if (l.isArrayBuffer(t) || l.isBuffer(t) || l.isStream(t) || l.isFile(t) || l.isBlob(t) || l.isReadableStream(t))
        return t;
      if (l.isArrayBufferView(t))
        return t.buffer;
      if (l.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (i) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Mn(t, this.formSerializer).toString();
        if ((a = l.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return be(
            a ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return i || o ? (n.setContentType("application/json", !1), Wn(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || oe.transitional, r = n && n.forcedJSONParsing, o = this.responseType === "json";
      if (l.isResponse(t) || l.isReadableStream(t))
        return t;
      if (t && l.isString(t) && (r && !this.responseType || o)) {
        const s = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (a) {
          if (s)
            throw a.name === "SyntaxError" ? b.from(a, b.ERR_BAD_RESPONSE, this, null, this.response) : a;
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
    FormData: A.classes.FormData,
    Blob: A.classes.Blob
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
  oe.headers[e] = {};
});
const Jn = l.toObjectSet([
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
]), Vn = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(s) {
    o = s.indexOf(":"), n = s.substring(0, o).trim().toLowerCase(), r = s.substring(o + 1).trim(), !(!n || t[n] && Jn[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, Ve = Symbol("internals");
function Y(e) {
  return e && String(e).trim().toLowerCase();
}
function de(e) {
  return e === !1 || e == null ? e : l.isArray(e) ? e.map(de) : String(e);
}
function Kn(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Gn = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function we(e, t, n, r, o) {
  if (l.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!l.isString(t)) {
    if (l.isString(r))
      return t.indexOf(r) !== -1;
    if (l.isRegExp(r))
      return r.test(t);
  }
}
function Xn(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Qn(e, t) {
  const n = l.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function(o, i, s) {
        return this[r].call(this, t, o, i, s);
      },
      configurable: !0
    });
  });
}
let v = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function i(a, f, d) {
      const c = Y(f);
      if (!c)
        throw new Error("header name must be a non-empty string");
      const m = l.findKey(o, c);
      (!m || o[m] === void 0 || d === !0 || d === void 0 && o[m] !== !1) && (o[m || f] = de(a));
    }
    const s = (a, f) => l.forEach(a, (d, c) => i(d, c, f));
    if (l.isPlainObject(t) || t instanceof this.constructor)
      s(t, n);
    else if (l.isString(t) && (t = t.trim()) && !Gn(t))
      s(Vn(t), n);
    else if (l.isObject(t) && l.isIterable(t)) {
      let a = {}, f, d;
      for (const c of t) {
        if (!l.isArray(c))
          throw TypeError("Object iterator must return a key-value pair");
        a[d = c[0]] = (f = a[d]) ? l.isArray(f) ? [...f, c[1]] : [f, c[1]] : c[1];
      }
      s(a, n);
    } else
      t != null && i(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Y(t), t) {
      const r = l.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return Kn(o);
        if (l.isFunction(n))
          return n.call(this, o, r);
        if (l.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Y(t), t) {
      const r = l.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || we(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function i(s) {
      if (s = Y(s), s) {
        const a = l.findKey(r, s);
        a && (!n || we(r, r[a], a, n)) && (delete r[a], o = !0);
      }
    }
    return l.isArray(t) ? t.forEach(i) : i(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const i = n[r];
      (!t || we(this, this[i], i, t, !0)) && (delete this[i], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return l.forEach(this, (o, i) => {
      const s = l.findKey(r, i);
      if (s) {
        n[s] = de(o), delete n[i];
        return;
      }
      const a = t ? Xn(i) : String(i).trim();
      a !== i && delete n[i], n[a] = de(o), r[a] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return l.forEach(this, (r, o) => {
      r != null && r !== !1 && (n[o] = t && l.isArray(r) ? r.join(", ") : r);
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
    const r = (this[Ve] = this[Ve] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(s) {
      const a = Y(s);
      r[a] || (Qn(o, s), r[a] = !0);
    }
    return l.isArray(t) ? t.forEach(i) : i(t), this;
  }
};
v.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
l.reduceDescriptors(v.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
l.freezeMethods(v);
function Te(e, t) {
  const n = this || oe, r = t || n, o = v.from(r.headers);
  let i = r.data;
  return l.forEach(e, function(a) {
    i = a.call(n, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function Et(e) {
  return !!(e && e.__CANCEL__);
}
let se = class extends b {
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
    super(t ?? "canceled", b.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function wt(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(
    new b(
      "Request failed with status code " + n.status,
      [b.ERR_BAD_REQUEST, b.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],
      n.config,
      n.request,
      n
    )
  );
}
function Yn(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function Zn(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, i = 0, s;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const d = Date.now(), c = r[i];
    s || (s = d), n[o] = f, r[o] = d;
    let m = i, y = 0;
    for (; m !== o; )
      y += n[m++], m = m % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), d - s < t)
      return;
    const R = c && d - c;
    return R ? Math.round(y * 1e3 / R) : void 0;
  };
}
function er(e, t) {
  let n = 0, r = 1e3 / t, o, i;
  const s = (d, c = Date.now()) => {
    n = c, o = null, i && (clearTimeout(i), i = null), e(...d);
  };
  return [(...d) => {
    const c = Date.now(), m = c - n;
    m >= r ? s(d, c) : (o = d, i || (i = setTimeout(() => {
      i = null, s(o);
    }, r - m)));
  }, () => o && s(o)];
}
const pe = (e, t, n = 3) => {
  let r = 0;
  const o = Zn(50, 250);
  return er((i) => {
    const s = i.loaded, a = i.lengthComputable ? i.total : void 0, f = s - r, d = o(f), c = s <= a;
    r = s;
    const m = {
      loaded: s,
      total: a,
      progress: a ? s / a : void 0,
      bytes: f,
      rate: d || void 0,
      estimated: d && a && c ? (a - s) / d : void 0,
      event: i,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(m);
  }, n);
}, Ke = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, Ge = (e) => (...t) => l.asap(() => e(...t)), tr = A.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, A.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(A.origin),
  A.navigator && /(msie|trident)/i.test(A.navigator.userAgent)
) : () => !0, nr = A.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, o, i, s) {
      if (typeof document > "u") return;
      const a = [`${e}=${encodeURIComponent(t)}`];
      l.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`), l.isString(r) && a.push(`path=${r}`), l.isString(o) && a.push(`domain=${o}`), i === !0 && a.push("secure"), l.isString(s) && a.push(`SameSite=${s}`), document.cookie = a.join("; ");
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
function rr(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function or(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Tt(e, t, n) {
  let r = !rr(t);
  return e && (r || n == !1) ? or(e, t) : t;
}
const Xe = (e) => e instanceof v ? { ...e } : e;
function V(e, t) {
  t = t || {};
  const n = {};
  function r(d, c, m, y) {
    return l.isPlainObject(d) && l.isPlainObject(c) ? l.merge.call({ caseless: y }, d, c) : l.isPlainObject(c) ? l.merge({}, c) : l.isArray(c) ? c.slice() : c;
  }
  function o(d, c, m, y) {
    if (l.isUndefined(c)) {
      if (!l.isUndefined(d))
        return r(void 0, d, m, y);
    } else return r(d, c, m, y);
  }
  function i(d, c) {
    if (!l.isUndefined(c))
      return r(void 0, c);
  }
  function s(d, c) {
    if (l.isUndefined(c)) {
      if (!l.isUndefined(d))
        return r(void 0, d);
    } else return r(void 0, c);
  }
  function a(d, c, m) {
    if (m in t)
      return r(d, c);
    if (m in e)
      return r(void 0, d);
  }
  const f = {
    url: i,
    method: i,
    data: i,
    baseURL: s,
    transformRequest: s,
    transformResponse: s,
    paramsSerializer: s,
    timeout: s,
    timeoutMessage: s,
    withCredentials: s,
    withXSRFToken: s,
    adapter: s,
    responseType: s,
    xsrfCookieName: s,
    xsrfHeaderName: s,
    onUploadProgress: s,
    onDownloadProgress: s,
    decompress: s,
    maxContentLength: s,
    maxBodyLength: s,
    beforeRedirect: s,
    transport: s,
    httpAgent: s,
    httpsAgent: s,
    cancelToken: s,
    socketPath: s,
    responseEncoding: s,
    validateStatus: a,
    headers: (d, c, m) => o(Xe(d), Xe(c), m, !0)
  };
  return l.forEach(Object.keys({ ...e, ...t }), function(c) {
    if (c === "__proto__" || c === "constructor" || c === "prototype") return;
    const m = l.hasOwnProp(f, c) ? f[c] : o, y = m(e[c], t[c], c);
    l.isUndefined(y) && m !== a || (n[c] = y);
  }), n;
}
const Ct = (e) => {
  const t = V({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: o, xsrfCookieName: i, headers: s, auth: a } = t;
  if (t.headers = s = v.from(s), t.url = St(
    Tt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && s.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), l.isFormData(n)) {
    if (A.hasStandardBrowserEnv || A.hasStandardBrowserWebWorkerEnv)
      s.setContentType(void 0);
    else if (l.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), d = ["content-type", "content-length"];
      Object.entries(f).forEach(([c, m]) => {
        d.includes(c.toLowerCase()) && s.set(c, m);
      });
    }
  }
  if (A.hasStandardBrowserEnv && (r && l.isFunction(r) && (r = r(t)), r || r !== !1 && tr(t.url))) {
    const f = o && i && nr.read(i);
    f && s.set(o, f);
  }
  return t;
}, sr = typeof XMLHttpRequest < "u", ir = sr && function(e) {
  return new Promise(function(n, r) {
    const o = Ct(e);
    let i = o.data;
    const s = v.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: f, onDownloadProgress: d } = o, c, m, y, R, u;
    function g() {
      R && R(), u && u(), o.cancelToken && o.cancelToken.unsubscribe(c), o.signal && o.signal.removeEventListener("abort", c);
    }
    let h = new XMLHttpRequest();
    h.open(o.method.toUpperCase(), o.url, !0), h.timeout = o.timeout;
    function T() {
      if (!h)
        return;
      const x = v.from(
        "getAllResponseHeaders" in h && h.getAllResponseHeaders()
      ), D = {
        data: !a || a === "text" || a === "json" ? h.responseText : h.response,
        status: h.status,
        statusText: h.statusText,
        headers: x,
        config: e,
        request: h
      };
      wt(
        function(B) {
          n(B), g();
        },
        function(B) {
          r(B), g();
        },
        D
      ), h = null;
    }
    "onloadend" in h ? h.onloadend = T : h.onreadystatechange = function() {
      !h || h.readyState !== 4 || h.status === 0 && !(h.responseURL && h.responseURL.indexOf("file:") === 0) || setTimeout(T);
    }, h.onabort = function() {
      h && (r(new b("Request aborted", b.ECONNABORTED, e, h)), h = null);
    }, h.onerror = function(P) {
      const D = P && P.message ? P.message : "Network Error", M = new b(D, b.ERR_NETWORK, e, h);
      M.event = P || null, r(M), h = null;
    }, h.ontimeout = function() {
      let P = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const D = o.transitional || ve;
      o.timeoutErrorMessage && (P = o.timeoutErrorMessage), r(
        new b(
          P,
          D.clarifyTimeoutError ? b.ETIMEDOUT : b.ECONNABORTED,
          e,
          h
        )
      ), h = null;
    }, i === void 0 && s.setContentType(null), "setRequestHeader" in h && l.forEach(s.toJSON(), function(P, D) {
      h.setRequestHeader(D, P);
    }), l.isUndefined(o.withCredentials) || (h.withCredentials = !!o.withCredentials), a && a !== "json" && (h.responseType = o.responseType), d && ([y, u] = pe(d, !0), h.addEventListener("progress", y)), f && h.upload && ([m, R] = pe(f), h.upload.addEventListener("progress", m), h.upload.addEventListener("loadend", R)), (o.cancelToken || o.signal) && (c = (x) => {
      h && (r(!x || x.type ? new se(null, e, h) : x), h.abort(), h = null);
    }, o.cancelToken && o.cancelToken.subscribe(c), o.signal && (o.signal.aborted ? c() : o.signal.addEventListener("abort", c)));
    const F = Yn(o.url);
    if (F && A.protocols.indexOf(F) === -1) {
      r(
        new b(
          "Unsupported protocol " + F + ":",
          b.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    h.send(i || null);
  });
}, ar = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), o;
    const i = function(d) {
      if (!o) {
        o = !0, a();
        const c = d instanceof Error ? d : this.reason;
        r.abort(
          c instanceof b ? c : new se(c instanceof Error ? c.message : c)
        );
      }
    };
    let s = t && setTimeout(() => {
      s = null, i(new b(`timeout of ${t}ms exceeded`, b.ETIMEDOUT));
    }, t);
    const a = () => {
      e && (s && clearTimeout(s), s = null, e.forEach((d) => {
        d.unsubscribe ? d.unsubscribe(i) : d.removeEventListener("abort", i);
      }), e = null);
    };
    e.forEach((d) => d.addEventListener("abort", i));
    const { signal: f } = r;
    return f.unsubscribe = () => l.asap(a), f;
  }
}, lr = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, cr = async function* (e, t) {
  for await (const n of ur(e))
    yield* lr(n, t);
}, ur = async function* (e) {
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
}, Qe = (e, t, n, r) => {
  const o = cr(e, t);
  let i = 0, s, a = (f) => {
    s || (s = !0, r && r(f));
  };
  return new ReadableStream(
    {
      async pull(f) {
        try {
          const { done: d, value: c } = await o.next();
          if (d) {
            a(), f.close();
            return;
          }
          let m = c.byteLength;
          if (n) {
            let y = i += m;
            n(y);
          }
          f.enqueue(new Uint8Array(c));
        } catch (d) {
          throw a(d), d;
        }
      },
      cancel(f) {
        return a(f), o.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, Ye = 64 * 1024, { isFunction: ce } = l, dr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(l.global), { ReadableStream: Ze, TextEncoder: et } = l.global, tt = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, fr = (e) => {
  e = l.merge.call(
    {
      skipUndefined: !0
    },
    dr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, o = t ? ce(t) : typeof fetch == "function", i = ce(n), s = ce(r);
  if (!o)
    return !1;
  const a = o && ce(Ze), f = o && (typeof et == "function" ? /* @__PURE__ */ ((u) => (g) => u.encode(g))(new et()) : async (u) => new Uint8Array(await new n(u).arrayBuffer())), d = i && a && tt(() => {
    let u = !1;
    const g = new n(A.origin, {
      body: new Ze(),
      method: "POST",
      get duplex() {
        return u = !0, "half";
      }
    }).headers.has("Content-Type");
    return u && !g;
  }), c = s && a && tt(() => l.isReadableStream(new r("").body)), m = {
    stream: c && ((u) => u.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((u) => {
    !m[u] && (m[u] = (g, h) => {
      let T = g && g[u];
      if (T)
        return T.call(g);
      throw new b(
        `Response type '${u}' is not supported`,
        b.ERR_NOT_SUPPORT,
        h
      );
    });
  });
  const y = async (u) => {
    if (u == null)
      return 0;
    if (l.isBlob(u))
      return u.size;
    if (l.isSpecCompliantForm(u))
      return (await new n(A.origin, {
        method: "POST",
        body: u
      }).arrayBuffer()).byteLength;
    if (l.isArrayBufferView(u) || l.isArrayBuffer(u))
      return u.byteLength;
    if (l.isURLSearchParams(u) && (u = u + ""), l.isString(u))
      return (await f(u)).byteLength;
  }, R = async (u, g) => {
    const h = l.toFiniteNumber(u.getContentLength());
    return h ?? y(g);
  };
  return async (u) => {
    let {
      url: g,
      method: h,
      data: T,
      signal: F,
      cancelToken: x,
      timeout: P,
      onDownloadProgress: D,
      onUploadProgress: M,
      responseType: B,
      headers: Se,
      withCredentials: ie = "same-origin",
      fetchOptions: Ue
    } = Ct(u), De = t || fetch;
    B = B ? (B + "").toLowerCase() : "text";
    let ae = ar(
      [F, x && x.toAbortSignal()],
      P
    ), Q = null;
    const $ = ae && ae.unsubscribe && (() => {
      ae.unsubscribe();
    });
    let Ie;
    try {
      if (M && d && h !== "get" && h !== "head" && (Ie = await R(Se, T)) !== 0) {
        let q = new n(g, {
          method: "POST",
          body: T,
          duplex: "half"
        }), K;
        if (l.isFormData(T) && (K = q.headers.get("content-type")) && Se.setContentType(K), q.body) {
          const [Re, le] = Ke(
            Ie,
            pe(Ge(M))
          );
          T = Qe(q.body, Ye, Re, le);
        }
      }
      l.isString(ie) || (ie = ie ? "include" : "omit");
      const N = i && "credentials" in n.prototype, je = {
        ...Ue,
        signal: ae,
        method: h.toUpperCase(),
        headers: Se.normalize().toJSON(),
        body: T,
        duplex: "half",
        credentials: N ? ie : void 0
      };
      Q = i && new n(g, je);
      let z = await (i ? De(Q, Ue) : De(g, je));
      const ze = c && (B === "stream" || B === "response");
      if (c && (D || ze && $)) {
        const q = {};
        ["status", "statusText", "headers"].forEach((qe) => {
          q[qe] = z[qe];
        });
        const K = l.toFiniteNumber(z.headers.get("content-length")), [Re, le] = D && Ke(
          K,
          pe(Ge(D), !0)
        ) || [];
        z = new r(
          Qe(z.body, Ye, Re, () => {
            le && le(), $ && $();
          }),
          q
        );
      }
      B = B || "text";
      let _t = await m[l.findKey(m, B) || "text"](
        z,
        u
      );
      return !ze && $ && $(), await new Promise((q, K) => {
        wt(q, K, {
          data: _t,
          headers: v.from(z.headers),
          status: z.status,
          statusText: z.statusText,
          config: u,
          request: Q
        });
      });
    } catch (N) {
      throw $ && $(), N && N.name === "TypeError" && /Load failed|fetch/i.test(N.message) ? Object.assign(
        new b(
          "Network Error",
          b.ERR_NETWORK,
          u,
          Q,
          N && N.response
        ),
        {
          cause: N.cause || N
        }
      ) : b.from(N, N && N.code, u, Q, N && N.response);
    }
  };
}, pr = /* @__PURE__ */ new Map(), Ot = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, i = [r, o, n];
  let s = i.length, a = s, f, d, c = pr;
  for (; a--; )
    f = i[a], d = c.get(f), d === void 0 && c.set(f, d = a ? /* @__PURE__ */ new Map() : fr(t)), c = d;
  return d;
};
Ot();
const Be = {
  http: _n,
  xhr: ir,
  fetch: {
    get: Ot
  }
};
l.forEach(Be, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const nt = (e) => `- ${e}`, hr = (e) => l.isFunction(e) || e === null || e === !1;
function mr(e, t) {
  e = l.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const i = {};
  for (let s = 0; s < n; s++) {
    r = e[s];
    let a;
    if (o = r, !hr(r) && (o = Be[(a = String(r)).toLowerCase()], o === void 0))
      throw new b(`Unknown adapter '${a}'`);
    if (o && (l.isFunction(o) || (o = o.get(t))))
      break;
    i[a || "#" + s] = o;
  }
  if (!o) {
    const s = Object.entries(i).map(
      ([f, d]) => `adapter ${f} ` + (d === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = n ? s.length > 1 ? `since :
` + s.map(nt).join(`
`) : " " + nt(s[0]) : "as no adapter specified";
    throw new b(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return o;
}
const xt = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: mr,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Be
};
function Ce(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new se(null, e);
}
function rt(e) {
  return Ce(e), e.headers = v.from(e.headers), e.data = Te.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), xt.getAdapter(e.adapter || oe.adapter, e)(e).then(
    function(r) {
      return Ce(e), r.data = Te.call(e, e.transformResponse, r), r.headers = v.from(r.headers), r;
    },
    function(r) {
      return Et(r) || (Ce(e), r && r.response && (r.response.data = Te.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = v.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const At = "1.13.6", ye = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  ye[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const ot = {};
ye.transitional = function(t, n, r) {
  function o(i, s) {
    return "[Axios v" + At + "] Transitional option '" + i + "'" + s + (r ? ". " + r : "");
  }
  return (i, s, a) => {
    if (t === !1)
      throw new b(
        o(s, " has been removed" + (n ? " in " + n : "")),
        b.ERR_DEPRECATED
      );
    return n && !ot[s] && (ot[s] = !0, console.warn(
      o(
        s,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(i, s, a) : !0;
  };
};
ye.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function gr(e, t, n) {
  if (typeof e != "object")
    throw new b("options must be an object", b.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const i = r[o], s = t[i];
    if (s) {
      const a = e[i], f = a === void 0 || s(a, i, e);
      if (f !== !0)
        throw new b(
          "option " + i + " must be " + f,
          b.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new b("Unknown option " + i, b.ERR_BAD_OPTION);
  }
}
const fe = {
  assertOptions: gr,
  validators: ye
}, U = fe.validators;
let W = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Je(),
      response: new Je()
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
        const i = o.stack ? o.stack.replace(/^.+\n/, "") : "";
        try {
          r.stack ? i && !String(r.stack).endsWith(i.replace(/^.+\n.+\n/, "")) && (r.stack += `
` + i) : r.stack = i;
        } catch {
        }
      }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = V(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: i } = n;
    r !== void 0 && fe.assertOptions(
      r,
      {
        silentJSONParsing: U.transitional(U.boolean),
        forcedJSONParsing: U.transitional(U.boolean),
        clarifyTimeoutError: U.transitional(U.boolean),
        legacyInterceptorReqResOrdering: U.transitional(U.boolean)
      },
      !1
    ), o != null && (l.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : fe.assertOptions(
      o,
      {
        encode: U.function,
        serialize: U.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), fe.assertOptions(
      n,
      {
        baseUrl: U.spelling("baseURL"),
        withXsrfToken: U.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let s = i && l.merge(i.common, i[n.method]);
    i && l.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (u) => {
      delete i[u];
    }), n.headers = v.concat(s, i);
    const a = [];
    let f = !0;
    this.interceptors.request.forEach(function(g) {
      if (typeof g.runWhen == "function" && g.runWhen(n) === !1)
        return;
      f = f && g.synchronous;
      const h = n.transitional || ve;
      h && h.legacyInterceptorReqResOrdering ? a.unshift(g.fulfilled, g.rejected) : a.push(g.fulfilled, g.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(g) {
      d.push(g.fulfilled, g.rejected);
    });
    let c, m = 0, y;
    if (!f) {
      const u = [rt.bind(this), void 0];
      for (u.unshift(...a), u.push(...d), y = u.length, c = Promise.resolve(n); m < y; )
        c = c.then(u[m++], u[m++]);
      return c;
    }
    y = a.length;
    let R = n;
    for (; m < y; ) {
      const u = a[m++], g = a[m++];
      try {
        R = u(R);
      } catch (h) {
        g.call(this, h);
        break;
      }
    }
    try {
      c = rt.call(this, R);
    } catch (u) {
      return Promise.reject(u);
    }
    for (m = 0, y = d.length; m < y; )
      c = c.then(d[m++], d[m++]);
    return c;
  }
  getUri(t) {
    t = V(this.defaults, t);
    const n = Tt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return St(n, t.params, t.paramsSerializer);
  }
};
l.forEach(["delete", "get", "head", "options"], function(t) {
  W.prototype[t] = function(n, r) {
    return this.request(
      V(r || {}, {
        method: t,
        url: n,
        data: (r || {}).data
      })
    );
  };
});
l.forEach(["post", "put", "patch"], function(t) {
  function n(r) {
    return function(i, s, a) {
      return this.request(
        V(a || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: i,
          data: s
        })
      );
    };
  }
  W.prototype[t] = n(), W.prototype[t + "Form"] = n(!0);
});
let br = class Pt {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(i) {
      n = i;
    });
    const r = this;
    this.promise.then((o) => {
      if (!r._listeners) return;
      let i = r._listeners.length;
      for (; i-- > 0; )
        r._listeners[i](o);
      r._listeners = null;
    }), this.promise.then = (o) => {
      let i;
      const s = new Promise((a) => {
        r.subscribe(a), i = a;
      }).then(o);
      return s.cancel = function() {
        r.unsubscribe(i);
      }, s;
    }, t(function(i, s, a) {
      r.reason || (r.reason = new se(i, s, a), n(r.reason));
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
      token: new Pt(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function yr(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Sr(e) {
  return l.isObject(e) && e.isAxiosError === !0;
}
const Pe = {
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
Object.entries(Pe).forEach(([e, t]) => {
  Pe[t] = e;
});
function Nt(e) {
  const t = new W(e), n = lt(W.prototype.request, t);
  return l.extend(n, W.prototype, t, { allOwnKeys: !0 }), l.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return Nt(V(e, o));
  }, n;
}
const w = Nt(oe);
w.Axios = W;
w.CanceledError = se;
w.CancelToken = br;
w.isCancel = Et;
w.VERSION = At;
w.toFormData = be;
w.AxiosError = b;
w.Cancel = w.CanceledError;
w.all = function(t) {
  return Promise.all(t);
};
w.spread = yr;
w.isAxiosError = Sr;
w.mergeConfig = V;
w.AxiosHeaders = v;
w.formToJSON = (e) => Rt(l.isHTMLForm(e) ? new FormData(e) : e);
w.getAdapter = xt.getAdapter;
w.HttpStatusCode = Pe;
w.default = w;
const {
  Axios: qr,
  AxiosError: Mr,
  CanceledError: $r,
  isCancel: Hr,
  CancelToken: Wr,
  VERSION: Jr,
  all: Vr,
  Cancel: Kr,
  isAxiosError: Gr,
  spread: Xr,
  toFormData: Qr,
  AxiosHeaders: Yr,
  HttpStatusCode: Zr,
  formToJSON: eo,
  getAdapter: to,
  mergeConfig: no
} = w, Z = w.create({
  baseURL: "http://localhost:8080/api/v1",
  timeout: 3e4,
  headers: { "Content-Type": "application/json" }
});
Z.interceptors.request.use((e) => {
  var t;
  try {
    const n = JSON.parse(localStorage.getItem("bpm-auth-storage") || "{}"), r = (t = n == null ? void 0 : n.state) == null ? void 0 : t.accessToken;
    r && (e.headers.Authorization = `Bearer ${r}`);
  } catch {
  }
  return e;
});
const J = {
  // Connectors stored as rules
  list: (e) => Z.get("/rules", { params: { ...e, ruleType: "Rule-Connect-REST", size: 100 } }),
  create: (e) => Z.post("/rules", { ...e, ruleType: "Rule-Connect-REST" }),
  // Runtime operations
  test: (e) => Z.post(`/connectors/${e}/test`),
  invoke: (e, t) => Z.post(`/connectors/${e}/execute`, t)
}, st = { REST: "#22c55e", SOAP: "#f59e0b", SQL: "#6366f1", Kafka: "#ec4899", File: "#64748b", Email: "#0ea5e9" }, j = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  card: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1rem 1.25rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  name: { color: "#f1f5f9", fontWeight: 600 },
  meta: { color: "#64748b", fontSize: "0.8rem", marginTop: "0.2rem" },
  muted: { color: "#64748b" },
  err: { color: "#f87171" }
};
function Rr() {
  const [e, t] = O([]), [n, r] = O(!0), [o, i] = O(null), s = _e();
  return Ne(() => {
    J.list().then((a) => {
      var f;
      return t(((f = a.data) == null ? void 0 : f.content) || a.data || []);
    }).catch((a) => i(a.message)).finally(() => r(!1));
  }, []), /* @__PURE__ */ S("div", { style: j.page, children: [
    /* @__PURE__ */ S("div", { style: j.header, children: [
      /* @__PURE__ */ p("h1", { style: j.title, children: "🔌 Connectors" }),
      /* @__PURE__ */ p("button", { style: j.btn, children: "+ Tạo Connector" })
    ] }),
    n && /* @__PURE__ */ p("p", { style: j.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ S("p", { style: j.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ S("div", { children: [
      e.map((a) => /* @__PURE__ */ S("div", { style: j.card, onClick: () => s(`/studio/integration/${a.id}`), children: [
        /* @__PURE__ */ S("div", { children: [
          /* @__PURE__ */ p("div", { style: j.name, children: a.name || a.id }),
          /* @__PURE__ */ p("div", { style: j.meta, children: a.description || a.url || "—" })
        ] }),
        /* @__PURE__ */ S("div", { style: { display: "flex", gap: "0.5rem", alignItems: "center" }, children: [
          /* @__PURE__ */ p("span", { style: { padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700, background: `${st[a.type] || "#64748b"}20`, color: st[a.type] || "#64748b" }, children: a.type || "REST" }),
          /* @__PURE__ */ p(
            "button",
            {
              style: { padding: "0.25rem 0.75rem", background: "#334155", border: "none", borderRadius: "0.4rem", color: "#f1f5f9", cursor: "pointer", fontSize: "0.8rem" },
              onClick: (f) => {
                f.stopPropagation(), s(`/studio/integration/${a.id}/test`);
              },
              children: "Test"
            }
          )
        ] })
      ] }, a.id)),
      !n && e.length === 0 && /* @__PURE__ */ p("p", { style: j.muted, children: "Chưa có connector nào." })
    ] })
  ] });
}
const Er = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Rr
}, Symbol.toStringTag, { value: "Module" })), wr = ["REST", "SOAP", "SQL", "Kafka", "File", "Email"], Tr = ["Choose Type", "Configuration", "Mapping", "Test"], E = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  stepper: { display: "flex", gap: "0.5rem", marginBottom: "2rem" },
  step: { padding: "0.5rem 1rem", borderRadius: "0.5rem", fontSize: "0.85rem", fontWeight: 600, cursor: "pointer" },
  stepActive: { background: "#6366f1", color: "#fff" },
  stepInactive: { background: "#1e293b", color: "#64748b", border: "1px solid #334155" },
  box: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.5rem", marginBottom: "1rem" },
  label: { color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.5rem" },
  input: { width: "100%", padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem", boxSizing: "border-box", marginBottom: "1rem" },
  typeGrid: { display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "0.75rem" },
  typeCard: { background: "#0f172a", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.25rem", textAlign: "center", cursor: "pointer" },
  typeCardActive: { borderColor: "#6366f1", background: "#6366f120" },
  typeName: { color: "#f1f5f9", fontWeight: 700, marginTop: "0.5rem" },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  btnSecondary: { padding: "0.5rem 1.25rem", background: "#334155", border: "none", borderRadius: "0.5rem", color: "#f1f5f9", fontWeight: 600, cursor: "pointer" },
  footer: { display: "flex", justifyContent: "space-between", marginTop: "1.5rem" },
  success: { color: "#22c55e", fontWeight: 600, fontSize: "1.1rem" }
};
function Cr() {
  const e = _e(), [t, n] = O(0), [r, o] = O(""), [i, s] = O(""), [a, f] = O(""), [d, c] = O(null), m = t === 0 ? !!r : t === 1 ? !!i : !0;
  return /* @__PURE__ */ S("div", { style: E.page, children: [
    /* @__PURE__ */ p("h1", { style: E.title, children: "🔗 New Connector" }),
    /* @__PURE__ */ p("div", { style: E.stepper, children: Tr.map((y, R) => /* @__PURE__ */ S("div", { style: { ...E.step, ...R === t ? E.stepActive : E.stepInactive }, onClick: () => R < t && n(R), children: [
      R + 1,
      ". ",
      y
    ] }, y)) }),
    t === 0 && /* @__PURE__ */ S("div", { style: E.box, children: [
      /* @__PURE__ */ p("div", { style: E.label, children: "Select Connector Type" }),
      /* @__PURE__ */ p("div", { style: E.typeGrid, children: wr.map((y) => /* @__PURE__ */ S("div", { style: { ...E.typeCard, ...r === y ? E.typeCardActive : {} }, onClick: () => o(y), children: [
        /* @__PURE__ */ p("div", { style: { fontSize: "1.5rem" }, children: y === "REST" ? "🌐" : y === "SQL" ? "🗄️" : y === "Kafka" ? "📨" : y === "SOAP" ? "📄" : y === "File" ? "📁" : "📧" }),
        /* @__PURE__ */ p("div", { style: E.typeName, children: y })
      ] }, y)) })
    ] }),
    t === 1 && /* @__PURE__ */ S("div", { style: E.box, children: [
      /* @__PURE__ */ p("div", { style: E.label, children: "Connector Name" }),
      /* @__PURE__ */ p("input", { style: E.input, value: i, onChange: (y) => s(y.target.value), placeholder: "e.g. CRM API" }),
      /* @__PURE__ */ p("div", { style: E.label, children: "Service URL / Connection String" }),
      /* @__PURE__ */ p("input", { style: E.input, value: a, onChange: (y) => f(y.target.value), placeholder: "https://api.example.com" })
    ] }),
    t === 2 && /* @__PURE__ */ S("div", { style: E.box, children: [
      /* @__PURE__ */ p("div", { style: E.label, children: "Request / Response Mapping" }),
      /* @__PURE__ */ S("p", { style: { color: "#64748b", fontSize: "0.9rem" }, children: [
        "Configure field mappings between your data model and the ",
        r,
        " connector."
      ] }),
      /* @__PURE__ */ p("div", { style: { background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", padding: "1rem", color: "#94a3b8", fontFamily: "monospace", fontSize: "0.85rem" }, children: '{ "source": ".CaseData.CustomerName", "target": "customer_name" }' })
    ] }),
    t === 3 && /* @__PURE__ */ S("div", { style: E.box, children: [
      /* @__PURE__ */ p("div", { style: E.label, children: "Test Connection" }),
      d ? /* @__PURE__ */ p("div", { style: E.success, children: "✅ Connection successful" }) : /* @__PURE__ */ p("button", { style: E.btn, onClick: () => c("success"), children: "▶ Run Test" })
    ] }),
    /* @__PURE__ */ S("div", { style: E.footer, children: [
      /* @__PURE__ */ p("button", { style: E.btnSecondary, onClick: () => t === 0 ? e("/studio/integration") : n(t - 1), children: t === 0 ? "Cancel" : "← Back" }),
      t < 3 ? /* @__PURE__ */ p("button", { style: { ...E.btn, opacity: m ? 1 : 0.5 }, disabled: !m, onClick: () => n(t + 1), children: "Next →" }) : /* @__PURE__ */ p("button", { style: E.btn, onClick: () => e("/studio/integration"), children: "Save Connector" })
    ] })
  ] });
}
const Or = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Cr
}, Symbol.toStringTag, { value: "Module" })), _ = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  box: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.25rem", marginBottom: "1rem" },
  sectionTitle: { color: "#94a3b8", fontWeight: 700, fontSize: "0.9rem", marginBottom: "1rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" },
  fieldLabel: { color: "#64748b", fontSize: "0.75rem" },
  fieldValue: { color: "#f1f5f9", fontWeight: 600 },
  pre: { color: "#a5f3fc", fontFamily: "monospace", fontSize: "0.85rem", whiteSpace: "pre-wrap", margin: 0 },
  muted: { color: "#64748b" },
  err: { color: "#f87171" }
};
function xr() {
  const { id: e } = at(), t = _e(), [n, r] = O(null), [o, i] = O(!0), [s, a] = O(null);
  return Ne(() => {
    J.get(e).then((f) => r(f.data)).catch((f) => a(f.message)).finally(() => i(!1));
  }, [e]), /* @__PURE__ */ S("div", { style: _.page, children: [
    /* @__PURE__ */ S("div", { style: _.header, children: [
      /* @__PURE__ */ S("h1", { style: _.title, children: [
        "🔌 ",
        (n == null ? void 0 : n.name) || e
      ] }),
      /* @__PURE__ */ p("button", { style: _.btn, onClick: () => t(`/studio/integration/${e}/test`), children: "🧪 Test" })
    ] }),
    o && /* @__PURE__ */ p("p", { style: _.muted, children: "Đang tải..." }),
    s && /* @__PURE__ */ S("p", { style: _.err, children: [
      "Lỗi: ",
      s
    ] }),
    n && /* @__PURE__ */ S(Lt, { children: [
      /* @__PURE__ */ S("div", { style: _.box, children: [
        /* @__PURE__ */ p("div", { style: _.sectionTitle, children: "Thông tin Connector" }),
        /* @__PURE__ */ p("div", { style: _.grid, children: [["ID", n.id], ["Tên", n.name], ["Loại", n.type], ["URL", n.url || "—"], ["Timeout", n.timeout ? `${n.timeout}ms` : "—"], ["Trạng thái", n.status || "ACTIVE"]].map(([f, d]) => /* @__PURE__ */ S("div", { children: [
          /* @__PURE__ */ p("div", { style: _.fieldLabel, children: f }),
          /* @__PURE__ */ p("div", { style: _.fieldValue, children: d })
        ] }, f)) })
      ] }),
      n.config && /* @__PURE__ */ S("div", { style: _.box, children: [
        /* @__PURE__ */ p("div", { style: _.sectionTitle, children: "Config" }),
        /* @__PURE__ */ p("pre", { style: _.pre, children: JSON.stringify(n.config, null, 2) })
      ] })
    ] })
  ] });
}
const Ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: xr
}, Symbol.toStringTag, { value: "Module" })), L = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" },
  box: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.25rem" },
  label: { color: "#64748b", fontSize: "0.8rem", marginBottom: "0.5rem" },
  textarea: { width: "100%", minHeight: "200px", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", padding: "0.75rem", fontFamily: "monospace", fontSize: "0.85rem", boxSizing: "border-box", resize: "vertical" },
  input: { width: "100%", padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem", boxSizing: "border-box", marginBottom: "0.75rem" },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer", marginTop: "0.75rem" },
  pre: { color: "#a5f3fc", fontFamily: "monospace", fontSize: "0.85rem", whiteSpace: "pre-wrap", margin: 0, minHeight: "200px" },
  err: { color: "#f87171" }
};
function Pr() {
  const { id: e } = at(), [t, n] = O("GET"), [r, o] = O("{}"), [i, s] = O(null), [a, f] = O(!1), [d, c] = O(null), m = () => {
    f(!0), c(null), J.test(e).then((R) => s(R.data)).catch((R) => {
      c(R.message), s(null);
    }).finally(() => f(!1));
  }, y = () => {
    f(!0), c(null);
    try {
      const R = JSON.parse(r);
      J.invoke(e, t, R).then((u) => s(u.data)).catch((u) => {
        c(u.message), s(null);
      }).finally(() => f(!1));
    } catch {
      c("JSON không hợp lệ"), f(!1);
    }
  };
  return /* @__PURE__ */ S("div", { style: L.page, children: [
    /* @__PURE__ */ S("h1", { style: L.title, children: [
      "🧪 Test Connector — ",
      e
    ] }),
    /* @__PURE__ */ p("div", { style: { marginBottom: "1rem", display: "flex", gap: "0.75rem" }, children: /* @__PURE__ */ p("button", { style: L.btn, onClick: m, disabled: a, children: "Ping / Test Connection" }) }),
    /* @__PURE__ */ S("div", { style: L.grid, children: [
      /* @__PURE__ */ S("div", { style: L.box, children: [
        /* @__PURE__ */ p("div", { style: L.label, children: "Method" }),
        /* @__PURE__ */ p("input", { style: L.input, value: t, onChange: (R) => n(R.target.value), placeholder: "GET, POST, ..." }),
        /* @__PURE__ */ p("div", { style: L.label, children: "Request Body (JSON)" }),
        /* @__PURE__ */ p("textarea", { style: L.textarea, value: r, onChange: (R) => o(R.target.value) }),
        /* @__PURE__ */ p("button", { style: L.btn, onClick: y, disabled: a, children: a ? "Đang gọi..." : "▶ Invoke" }),
        d && /* @__PURE__ */ p("p", { style: L.err, children: d })
      ] }),
      /* @__PURE__ */ S("div", { style: L.box, children: [
        /* @__PURE__ */ p("div", { style: L.label, children: "Response" }),
        /* @__PURE__ */ p("pre", { style: L.pre, children: i ? JSON.stringify(i, null, 2) : "// Chưa có response" })
      ] })
    ] })
  ] });
}
const Nr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Pr
}, Symbol.toStringTag, { value: "Module" })), C = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  table: { width: "100%", borderCollapse: "collapse", background: "#1e293b", borderRadius: "0.75rem", overflow: "hidden" },
  th: { padding: "0.75rem 1rem", textAlign: "left", color: "#94a3b8", fontSize: "0.75rem", fontWeight: 700, textTransform: "uppercase", borderBottom: "1px solid #334155" },
  td: { padding: "0.6rem 1rem", color: "#e2e8f0", fontSize: "0.85rem", borderBottom: "1px solid #1e293b" },
  badge: { padding: "0.15rem 0.5rem", borderRadius: "9999px", fontSize: "0.7rem", fontWeight: 600 },
  filter: { display: "flex", gap: "0.75rem", marginBottom: "1rem" },
  select: { padding: "0.4rem 0.75rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.85rem" },
  empty: { color: "#64748b", textAlign: "center", padding: "3rem" }
}, it = { SUCCESS: "#22c55e", FAILED: "#ef4444", PENDING: "#f59e0b", RETRYING: "#a855f7" };
function _r() {
  const [e, t] = O([]), [n, r] = O(""), [o, i] = O(!0);
  Ne(() => {
    var a;
    (a = J.listExecutions) == null || a.call(J).then((f) => t(f.data || [])).catch(() => t(Lr)).finally(() => i(!1));
  }, []);
  const s = n ? e.filter((a) => a.status === n) : e;
  return /* @__PURE__ */ S("div", { style: C.page, children: [
    /* @__PURE__ */ p("h1", { style: C.title, children: "📋 Execution Log" }),
    /* @__PURE__ */ p("div", { style: C.filter, children: /* @__PURE__ */ S("select", { style: C.select, value: n, onChange: (a) => r(a.target.value), children: [
      /* @__PURE__ */ p("option", { value: "", children: "All Statuses" }),
      /* @__PURE__ */ p("option", { value: "SUCCESS", children: "Success" }),
      /* @__PURE__ */ p("option", { value: "FAILED", children: "Failed" }),
      /* @__PURE__ */ p("option", { value: "PENDING", children: "Pending" }),
      /* @__PURE__ */ p("option", { value: "RETRYING", children: "Retrying" })
    ] }) }),
    /* @__PURE__ */ S("table", { style: C.table, children: [
      /* @__PURE__ */ p("thead", { children: /* @__PURE__ */ S("tr", { children: [
        /* @__PURE__ */ p("th", { style: C.th, children: "Connector" }),
        /* @__PURE__ */ p("th", { style: C.th, children: "Case" }),
        /* @__PURE__ */ p("th", { style: C.th, children: "Status" }),
        /* @__PURE__ */ p("th", { style: C.th, children: "Attempts" }),
        /* @__PURE__ */ p("th", { style: C.th, children: "Duration" }),
        /* @__PURE__ */ p("th", { style: C.th, children: "Time" })
      ] }) }),
      /* @__PURE__ */ S("tbody", { children: [
        s.length === 0 && /* @__PURE__ */ p("tr", { children: /* @__PURE__ */ p("td", { colSpan: 6, style: C.empty, children: o ? "Loading..." : "No executions found" }) }),
        s.map((a, f) => /* @__PURE__ */ S("tr", { children: [
          /* @__PURE__ */ p("td", { style: C.td, children: a.connectorName }),
          /* @__PURE__ */ p("td", { style: { ...C.td, fontFamily: "monospace", fontSize: "0.8rem" }, children: a.caseId || "—" }),
          /* @__PURE__ */ p("td", { style: C.td, children: /* @__PURE__ */ p("span", { style: { ...C.badge, background: (it[a.status] || "#64748b") + "20", color: it[a.status] || "#64748b" }, children: a.status }) }),
          /* @__PURE__ */ p("td", { style: C.td, children: a.attempts }),
          /* @__PURE__ */ S("td", { style: C.td, children: [
            a.durationMs,
            "ms"
          ] }),
          /* @__PURE__ */ p("td", { style: { ...C.td, color: "#64748b", fontSize: "0.8rem" }, children: a.timestamp })
        ] }, f))
      ] })
    ] })
  ] });
}
const Lr = [
  { connectorName: "CRM API", caseId: "C-10001", status: "SUCCESS", attempts: 1, durationMs: 234, timestamp: "2025-01-15 10:30:00" },
  { connectorName: "Payment Gateway", caseId: "C-10002", status: "FAILED", attempts: 3, durationMs: 5012, timestamp: "2025-01-15 10:28:00" },
  { connectorName: "Email Service", caseId: "C-10003", status: "SUCCESS", attempts: 1, durationMs: 89, timestamp: "2025-01-15 10:25:00" },
  { connectorName: "CRM API", caseId: "C-10004", status: "RETRYING", attempts: 2, durationMs: 3001, timestamp: "2025-01-15 10:20:00" }
], kr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: _r
}, Symbol.toStringTag, { value: "Module" }));
export {
  Dr as default,
  Ur as navItems,
  zt as routes
};
