import { jsx as h, jsxs as w } from "react/jsx-runtime";
import { lazy as xe, Suspense as Ot, useState as F } from "react";
import { Routes as At, Route as xt, useNavigate as Ct } from "react-router-dom";
const Pt = xe(() => Promise.resolve().then(() => mr)), Nt = xe(() => Promise.resolve().then(() => gr)), _t = xe(() => Promise.resolve().then(() => Rr)), Bt = [
  { path: "/", element: /* @__PURE__ */ h(Nt, {}) },
  { path: "/blueprint", element: /* @__PURE__ */ h(Pt, {}) },
  { path: "/executions", element: /* @__PURE__ */ h(_t, {}) }
], Or = [
  { label: "Agentic AI", path: "/studio/agentic", icon: "🤖" }
];
function Ar() {
  return /* @__PURE__ */ h(Ot, { fallback: /* @__PURE__ */ h("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Loading Agentic AI..." }), children: /* @__PURE__ */ h(At, { children: Bt.map((e) => /* @__PURE__ */ h(xt, { path: e.path, element: e.element }, e.path)) }) });
}
function tt(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Ut } = Object.prototype, { getPrototypeOf: Ce } = Object, { iterator: ue, toStringTag: nt } = Symbol, de = /* @__PURE__ */ ((e) => (t) => {
  const n = Ut.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), D = (e) => (e = e.toLowerCase(), (t) => de(t) === e), fe = (e) => (t) => typeof t === e, { isArray: K } = Array, V = fe("undefined");
function Z(e) {
  return e !== null && !V(e) && e.constructor !== null && !V(e.constructor) && N(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const rt = D("ArrayBuffer");
function Lt(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && rt(e.buffer), t;
}
const Ft = fe("string"), N = fe("function"), ot = fe("number"), Q = (e) => e !== null && typeof e == "object", vt = (e) => e === !0 || e === !1, ie = (e) => {
  if (de(e) !== "object")
    return !1;
  const t = Ce(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(nt in e) && !(ue in e);
}, Dt = (e) => {
  if (!Q(e) || Z(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, kt = D("Date"), It = D("File"), jt = (e) => !!(e && typeof e.uri < "u"), Mt = (e) => e && typeof e.getParts < "u", zt = D("Blob"), qt = D("FileList"), Ht = (e) => Q(e) && N(e.pipe);
function $t() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Ie = $t(), je = typeof Ie.FormData < "u" ? Ie.FormData : void 0, Jt = (e) => {
  let t;
  return e && (je && e instanceof je || N(e.append) && ((t = de(e)) === "formdata" || // detect form-data instance
  t === "object" && N(e.toString) && e.toString() === "[object FormData]"));
}, Wt = D("URLSearchParams"), [Vt, Kt, Gt, Xt] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(D), Zt = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Y(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), K(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (Z(e))
      return;
    const i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), s = i.length;
    let a;
    for (r = 0; r < s; r++)
      a = i[r], t.call(null, e[a], a, e);
  }
}
function st(e, t) {
  if (Z(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const q = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, it = (e) => !V(e) && e !== q;
function Se() {
  const { caseless: e, skipUndefined: t } = it(this) && this || {}, n = {}, r = (o, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const s = e && st(n, i) || i;
    ie(n[s]) && ie(o) ? n[s] = Se(n[s], o) : ie(o) ? n[s] = Se({}, o) : K(o) ? n[s] = o.slice() : (!t || !V(o)) && (n[s] = o);
  };
  for (let o = 0, i = arguments.length; o < i; o++)
    arguments[o] && Y(arguments[o], r);
  return n;
}
const Qt = (e, t, n, { allOwnKeys: r } = {}) => (Y(
  t,
  (o, i) => {
    n && N(o) ? Object.defineProperty(e, i, {
      value: tt(o, n),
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
), e), Yt = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), en = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, tn = (e, t, n, r) => {
  let o, i, s;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), i = o.length; i-- > 0; )
      s = o[i], (!r || r(s, e, t)) && !a[s] && (t[s] = e[s], a[s] = !0);
    e = n !== !1 && Ce(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, nn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, rn = (e) => {
  if (!e) return null;
  if (K(e)) return e;
  let t = e.length;
  if (!ot(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, on = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Ce(Uint8Array)), sn = (e, t) => {
  const r = (e && e[ue]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const i = o.value;
    t.call(e, i[0], i[1]);
  }
}, an = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, ln = D("HTMLFormElement"), cn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), Me = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), un = D("RegExp"), at = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Y(n, (o, i) => {
    let s;
    (s = t(o, i, e)) !== !1 && (r[i] = s || o);
  }), Object.defineProperties(e, r);
}, dn = (e) => {
  at(e, (t, n) => {
    if (N(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
      return !1;
    const r = e[n];
    if (N(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, fn = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((i) => {
      n[i] = !0;
    });
  };
  return K(e) ? r(e) : r(String(e).split(t)), n;
}, pn = () => {
}, hn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function mn(e) {
  return !!(e && N(e.append) && e[nt] === "FormData" && e[ue]);
}
const yn = (e) => {
  const t = new Array(10), n = (r, o) => {
    if (Q(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (Z(r))
        return r;
      if (!("toJSON" in r)) {
        t[o] = r;
        const i = K(r) ? [] : {};
        return Y(r, (s, a) => {
          const p = n(s, o + 1);
          !V(p) && (i[a] = p);
        }), t[o] = void 0, i;
      }
    }
    return r;
  };
  return n(e, 0);
}, bn = D("AsyncFunction"), gn = (e) => e && (Q(e) || N(e)) && N(e.then) && N(e.catch), lt = ((e, t) => e ? setImmediate : t ? ((n, r) => (q.addEventListener(
  "message",
  ({ source: o, data: i }) => {
    o === q && i === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), q.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", N(q.postMessage)), wn = typeof queueMicrotask < "u" ? queueMicrotask.bind(q) : typeof process < "u" && process.nextTick || lt, Rn = (e) => e != null && N(e[ue]), l = {
  isArray: K,
  isArrayBuffer: rt,
  isBuffer: Z,
  isFormData: Jt,
  isArrayBufferView: Lt,
  isString: Ft,
  isNumber: ot,
  isBoolean: vt,
  isObject: Q,
  isPlainObject: ie,
  isEmptyObject: Dt,
  isReadableStream: Vt,
  isRequest: Kt,
  isResponse: Gt,
  isHeaders: Xt,
  isUndefined: V,
  isDate: kt,
  isFile: It,
  isReactNativeBlob: jt,
  isReactNative: Mt,
  isBlob: zt,
  isRegExp: un,
  isFunction: N,
  isStream: Ht,
  isURLSearchParams: Wt,
  isTypedArray: on,
  isFileList: qt,
  forEach: Y,
  merge: Se,
  extend: Qt,
  trim: Zt,
  stripBOM: Yt,
  inherits: en,
  toFlatObject: tn,
  kindOf: de,
  kindOfTest: D,
  endsWith: nn,
  toArray: rn,
  forEachEntry: sn,
  matchAll: an,
  isHTMLForm: ln,
  hasOwnProperty: Me,
  hasOwnProp: Me,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: at,
  freezeMethods: dn,
  toObjectSet: fn,
  toCamelCase: cn,
  noop: pn,
  toFiniteNumber: hn,
  findKey: st,
  global: q,
  isContextDefined: it,
  isSpecCompliantForm: mn,
  toJSONObject: yn,
  isAsyncFn: bn,
  isThenable: gn,
  setImmediate: lt,
  asap: wn,
  isIterable: Rn
};
let b = class ct extends Error {
  static from(t, n, r, o, i, s) {
    const a = new ct(t.message, n || t.code, r, o, i);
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
const Sn = null;
function Ee(e) {
  return l.isPlainObject(e) || l.isArray(e);
}
function ut(e) {
  return l.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function be(e, t, n) {
  return e ? e.concat(t).map(function(o, i) {
    return o = ut(o), !n && i ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function En(e) {
  return l.isArray(e) && !e.some(Ee);
}
const Tn = l.toFlatObject(l, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function pe(e, t, n) {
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
    function(y, m) {
      return !l.isUndefined(m[y]);
    }
  );
  const r = n.metaTokens, o = n.visitor || u, i = n.dots, s = n.indexes, p = (n.Blob || typeof Blob < "u" && Blob) && l.isSpecCompliantForm(t);
  if (!l.isFunction(o))
    throw new TypeError("visitor must be a function");
  function d(f) {
    if (f === null) return "";
    if (l.isDate(f))
      return f.toISOString();
    if (l.isBoolean(f))
      return f.toString();
    if (!p && l.isBlob(f))
      throw new b("Blob is not supported. Use a Buffer instead.");
    return l.isArrayBuffer(f) || l.isTypedArray(f) ? p && typeof Blob == "function" ? new Blob([f]) : Buffer.from(f) : f;
  }
  function u(f, y, m) {
    let E = f;
    if (l.isReactNative(t) && l.isReactNativeBlob(f))
      return t.append(be(m, y, i), d(f)), !1;
    if (f && !m && typeof f == "object") {
      if (l.endsWith(y, "{}"))
        y = r ? y : y.slice(0, -2), f = JSON.stringify(f);
      else if (l.isArray(f) && En(f) || (l.isFileList(f) || l.endsWith(y, "[]")) && (E = l.toArray(f)))
        return y = ut(y), E.forEach(function(O, C) {
          !(l.isUndefined(O) || O === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            s === !0 ? be([y], C, i) : s === null ? y : y + "[]",
            d(O)
          );
        }), !1;
    }
    return Ee(f) ? !0 : (t.append(be(m, y, i), d(f)), !1);
  }
  const c = [], g = Object.assign(Tn, {
    defaultVisitor: u,
    convertValue: d,
    isVisitable: Ee
  });
  function T(f, y) {
    if (!l.isUndefined(f)) {
      if (c.indexOf(f) !== -1)
        throw Error("Circular reference detected in " + y.join("."));
      c.push(f), l.forEach(f, function(E, B) {
        (!(l.isUndefined(E) || E === null) && o.call(t, E, l.isString(B) ? B.trim() : B, y, g)) === !0 && T(E, y ? y.concat(B) : [B]);
      }), c.pop();
    }
  }
  if (!l.isObject(e))
    throw new TypeError("data must be an object");
  return T(e), t;
}
function ze(e) {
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
function Pe(e, t) {
  this._pairs = [], e && pe(e, this, t);
}
const dt = Pe.prototype;
dt.append = function(t, n) {
  this._pairs.push([t, n]);
};
dt.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, ze);
  } : ze;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function On(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function ft(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || On, o = l.isFunction(n) ? {
    serialize: n
  } : n, i = o && o.serialize;
  let s;
  if (i ? s = i(t, o) : s = l.isURLSearchParams(t) ? t.toString() : new Pe(t, o).toString(r), s) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + s;
  }
  return e;
}
class qe {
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
const Ne = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, An = typeof URLSearchParams < "u" ? URLSearchParams : Pe, xn = typeof FormData < "u" ? FormData : null, Cn = typeof Blob < "u" ? Blob : null, Pn = {
  isBrowser: !0,
  classes: {
    URLSearchParams: An,
    FormData: xn,
    Blob: Cn
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, _e = typeof window < "u" && typeof document < "u", Te = typeof navigator == "object" && navigator || void 0, Nn = _e && (!Te || ["ReactNative", "NativeScript", "NS"].indexOf(Te.product) < 0), _n = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Bn = _e && window.location.href || "http://localhost", Un = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: _e,
  hasStandardBrowserEnv: Nn,
  hasStandardBrowserWebWorkerEnv: _n,
  navigator: Te,
  origin: Bn
}, Symbol.toStringTag, { value: "Module" })), x = {
  ...Un,
  ...Pn
};
function Ln(e, t) {
  return pe(e, new x.classes.URLSearchParams(), {
    visitor: function(n, r, o, i) {
      return x.isNode && l.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Fn(e) {
  return l.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function vn(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let i;
  for (r = 0; r < o; r++)
    i = n[r], t[i] = e[i];
  return t;
}
function pt(e) {
  function t(n, r, o, i) {
    let s = n[i++];
    if (s === "__proto__") return !0;
    const a = Number.isFinite(+s), p = i >= n.length;
    return s = !s && l.isArray(o) ? o.length : s, p ? (l.hasOwnProp(o, s) ? o[s] = [o[s], r] : o[s] = r, !a) : ((!o[s] || !l.isObject(o[s])) && (o[s] = []), t(n, r, o[s], i) && l.isArray(o[s]) && (o[s] = vn(o[s])), !a);
  }
  if (l.isFormData(e) && l.isFunction(e.entries)) {
    const n = {};
    return l.forEachEntry(e, (r, o) => {
      t(Fn(r), o, n, 0);
    }), n;
  }
  return null;
}
function Dn(e, t, n) {
  if (l.isString(e))
    try {
      return (t || JSON.parse)(e), l.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const ee = {
  transitional: Ne,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, i = l.isObject(t);
      if (i && l.isHTMLForm(t) && (t = new FormData(t)), l.isFormData(t))
        return o ? JSON.stringify(pt(t)) : t;
      if (l.isArrayBuffer(t) || l.isBuffer(t) || l.isStream(t) || l.isFile(t) || l.isBlob(t) || l.isReadableStream(t))
        return t;
      if (l.isArrayBufferView(t))
        return t.buffer;
      if (l.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (i) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Ln(t, this.formSerializer).toString();
        if ((a = l.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const p = this.env && this.env.FormData;
          return pe(
            a ? { "files[]": t } : t,
            p && new p(),
            this.formSerializer
          );
        }
      }
      return i || o ? (n.setContentType("application/json", !1), Dn(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || ee.transitional, r = n && n.forcedJSONParsing, o = this.responseType === "json";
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
  ee.headers[e] = {};
});
const kn = l.toObjectSet([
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
]), In = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(s) {
    o = s.indexOf(":"), n = s.substring(0, o).trim().toLowerCase(), r = s.substring(o + 1).trim(), !(!n || t[n] && kn[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, He = Symbol("internals");
function X(e) {
  return e && String(e).trim().toLowerCase();
}
function ae(e) {
  return e === !1 || e == null ? e : l.isArray(e) ? e.map(ae) : String(e).replace(/[\r\n]+$/, "");
}
function jn(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Mn = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function ge(e, t, n, r, o) {
  if (l.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!l.isString(t)) {
    if (l.isString(r))
      return t.indexOf(r) !== -1;
    if (l.isRegExp(r))
      return r.test(t);
  }
}
function zn(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function qn(e, t) {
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
let _ = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function i(a, p, d) {
      const u = X(p);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const c = l.findKey(o, u);
      (!c || o[c] === void 0 || d === !0 || d === void 0 && o[c] !== !1) && (o[c || p] = ae(a));
    }
    const s = (a, p) => l.forEach(a, (d, u) => i(d, u, p));
    if (l.isPlainObject(t) || t instanceof this.constructor)
      s(t, n);
    else if (l.isString(t) && (t = t.trim()) && !Mn(t))
      s(In(t), n);
    else if (l.isObject(t) && l.isIterable(t)) {
      let a = {}, p, d;
      for (const u of t) {
        if (!l.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        a[d = u[0]] = (p = a[d]) ? l.isArray(p) ? [...p, u[1]] : [p, u[1]] : u[1];
      }
      s(a, n);
    } else
      t != null && i(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = X(t), t) {
      const r = l.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return jn(o);
        if (l.isFunction(n))
          return n.call(this, o, r);
        if (l.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = X(t), t) {
      const r = l.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || ge(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function i(s) {
      if (s = X(s), s) {
        const a = l.findKey(r, s);
        a && (!n || ge(r, r[a], a, n)) && (delete r[a], o = !0);
      }
    }
    return l.isArray(t) ? t.forEach(i) : i(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const i = n[r];
      (!t || ge(this, this[i], i, t, !0)) && (delete this[i], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return l.forEach(this, (o, i) => {
      const s = l.findKey(r, i);
      if (s) {
        n[s] = ae(o), delete n[i];
        return;
      }
      const a = t ? zn(i) : String(i).trim();
      a !== i && delete n[i], n[a] = ae(o), r[a] = !0;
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
    const r = (this[He] = this[He] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function i(s) {
      const a = X(s);
      r[a] || (qn(o, s), r[a] = !0);
    }
    return l.isArray(t) ? t.forEach(i) : i(t), this;
  }
};
_.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
l.reduceDescriptors(_.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
l.freezeMethods(_);
function we(e, t) {
  const n = this || ee, r = t || n, o = _.from(r.headers);
  let i = r.data;
  return l.forEach(e, function(a) {
    i = a.call(n, i, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), i;
}
function ht(e) {
  return !!(e && e.__CANCEL__);
}
let te = class extends b {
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
function mt(e, t, n) {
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
function Hn(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function $n(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, i = 0, s;
  return t = t !== void 0 ? t : 1e3, function(p) {
    const d = Date.now(), u = r[i];
    s || (s = d), n[o] = p, r[o] = d;
    let c = i, g = 0;
    for (; c !== o; )
      g += n[c++], c = c % e;
    if (o = (o + 1) % e, o === i && (i = (i + 1) % e), d - s < t)
      return;
    const T = u && d - u;
    return T ? Math.round(g * 1e3 / T) : void 0;
  };
}
function Jn(e, t) {
  let n = 0, r = 1e3 / t, o, i;
  const s = (d, u = Date.now()) => {
    n = u, o = null, i && (clearTimeout(i), i = null), e(...d);
  };
  return [(...d) => {
    const u = Date.now(), c = u - n;
    c >= r ? s(d, u) : (o = d, i || (i = setTimeout(() => {
      i = null, s(o);
    }, r - c)));
  }, () => o && s(o)];
}
const ce = (e, t, n = 3) => {
  let r = 0;
  const o = $n(50, 250);
  return Jn((i) => {
    const s = i.loaded, a = i.lengthComputable ? i.total : void 0, p = s - r, d = o(p), u = s <= a;
    r = s;
    const c = {
      loaded: s,
      total: a,
      progress: a ? s / a : void 0,
      bytes: p,
      rate: d || void 0,
      estimated: d && a && u ? (a - s) / d : void 0,
      event: i,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(c);
  }, n);
}, $e = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, Je = (e) => (...t) => l.asap(() => e(...t)), Wn = x.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, x.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(x.origin),
  x.navigator && /(msie|trident)/i.test(x.navigator.userAgent)
) : () => !0, Vn = x.hasStandardBrowserEnv ? (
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
function Kn(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Gn(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function yt(e, t, n) {
  let r = !Kn(t);
  return e && (r || n == !1) ? Gn(e, t) : t;
}
const We = (e) => e instanceof _ ? { ...e } : e;
function $(e, t) {
  t = t || {};
  const n = {};
  function r(d, u, c, g) {
    return l.isPlainObject(d) && l.isPlainObject(u) ? l.merge.call({ caseless: g }, d, u) : l.isPlainObject(u) ? l.merge({}, u) : l.isArray(u) ? u.slice() : u;
  }
  function o(d, u, c, g) {
    if (l.isUndefined(u)) {
      if (!l.isUndefined(d))
        return r(void 0, d, c, g);
    } else return r(d, u, c, g);
  }
  function i(d, u) {
    if (!l.isUndefined(u))
      return r(void 0, u);
  }
  function s(d, u) {
    if (l.isUndefined(u)) {
      if (!l.isUndefined(d))
        return r(void 0, d);
    } else return r(void 0, u);
  }
  function a(d, u, c) {
    if (c in t)
      return r(d, u);
    if (c in e)
      return r(void 0, d);
  }
  const p = {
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
    headers: (d, u, c) => o(We(d), We(u), c, !0)
  };
  return l.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const c = l.hasOwnProp(p, u) ? p[u] : o, g = c(e[u], t[u], u);
    l.isUndefined(g) && c !== a || (n[u] = g);
  }), n;
}
const bt = (e) => {
  const t = $({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: o, xsrfCookieName: i, headers: s, auth: a } = t;
  if (t.headers = s = _.from(s), t.url = ft(
    yt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && s.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), l.isFormData(n)) {
    if (x.hasStandardBrowserEnv || x.hasStandardBrowserWebWorkerEnv)
      s.setContentType(void 0);
    else if (l.isFunction(n.getHeaders)) {
      const p = n.getHeaders(), d = ["content-type", "content-length"];
      Object.entries(p).forEach(([u, c]) => {
        d.includes(u.toLowerCase()) && s.set(u, c);
      });
    }
  }
  if (x.hasStandardBrowserEnv && (r && l.isFunction(r) && (r = r(t)), r || r !== !1 && Wn(t.url))) {
    const p = o && i && Vn.read(i);
    p && s.set(o, p);
  }
  return t;
}, Xn = typeof XMLHttpRequest < "u", Zn = Xn && function(e) {
  return new Promise(function(n, r) {
    const o = bt(e);
    let i = o.data;
    const s = _.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: p, onDownloadProgress: d } = o, u, c, g, T, f;
    function y() {
      T && T(), f && f(), o.cancelToken && o.cancelToken.unsubscribe(u), o.signal && o.signal.removeEventListener("abort", u);
    }
    let m = new XMLHttpRequest();
    m.open(o.method.toUpperCase(), o.url, !0), m.timeout = o.timeout;
    function E() {
      if (!m)
        return;
      const O = _.from(
        "getAllResponseHeaders" in m && m.getAllResponseHeaders()
      ), v = {
        data: !a || a === "text" || a === "json" ? m.responseText : m.response,
        status: m.status,
        statusText: m.statusText,
        headers: O,
        config: e,
        request: m
      };
      mt(
        function(U) {
          n(U), y();
        },
        function(U) {
          r(U), y();
        },
        v
      ), m = null;
    }
    "onloadend" in m ? m.onloadend = E : m.onreadystatechange = function() {
      !m || m.readyState !== 4 || m.status === 0 && !(m.responseURL && m.responseURL.indexOf("file:") === 0) || setTimeout(E);
    }, m.onabort = function() {
      m && (r(new b("Request aborted", b.ECONNABORTED, e, m)), m = null);
    }, m.onerror = function(C) {
      const v = C && C.message ? C.message : "Network Error", M = new b(v, b.ERR_NETWORK, e, m);
      M.event = C || null, r(M), m = null;
    }, m.ontimeout = function() {
      let C = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const v = o.transitional || Ne;
      o.timeoutErrorMessage && (C = o.timeoutErrorMessage), r(
        new b(
          C,
          v.clarifyTimeoutError ? b.ETIMEDOUT : b.ECONNABORTED,
          e,
          m
        )
      ), m = null;
    }, i === void 0 && s.setContentType(null), "setRequestHeader" in m && l.forEach(s.toJSON(), function(C, v) {
      m.setRequestHeader(v, C);
    }), l.isUndefined(o.withCredentials) || (m.withCredentials = !!o.withCredentials), a && a !== "json" && (m.responseType = o.responseType), d && ([g, f] = ce(d, !0), m.addEventListener("progress", g)), p && m.upload && ([c, T] = ce(p), m.upload.addEventListener("progress", c), m.upload.addEventListener("loadend", T)), (o.cancelToken || o.signal) && (u = (O) => {
      m && (r(!O || O.type ? new te(null, e, m) : O), m.abort(), m = null);
    }, o.cancelToken && o.cancelToken.subscribe(u), o.signal && (o.signal.aborted ? u() : o.signal.addEventListener("abort", u)));
    const B = Hn(o.url);
    if (B && x.protocols.indexOf(B) === -1) {
      r(
        new b(
          "Unsupported protocol " + B + ":",
          b.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    m.send(i || null);
  });
}, Qn = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), o;
    const i = function(d) {
      if (!o) {
        o = !0, a();
        const u = d instanceof Error ? d : this.reason;
        r.abort(
          u instanceof b ? u : new te(u instanceof Error ? u.message : u)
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
    const { signal: p } = r;
    return p.unsubscribe = () => l.asap(a), p;
  }
}, Yn = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, er = async function* (e, t) {
  for await (const n of tr(e))
    yield* Yn(n, t);
}, tr = async function* (e) {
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
}, Ve = (e, t, n, r) => {
  const o = er(e, t);
  let i = 0, s, a = (p) => {
    s || (s = !0, r && r(p));
  };
  return new ReadableStream(
    {
      async pull(p) {
        try {
          const { done: d, value: u } = await o.next();
          if (d) {
            a(), p.close();
            return;
          }
          let c = u.byteLength;
          if (n) {
            let g = i += c;
            n(g);
          }
          p.enqueue(new Uint8Array(u));
        } catch (d) {
          throw a(d), d;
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
}, Ke = 64 * 1024, { isFunction: se } = l, nr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(l.global), { ReadableStream: Ge, TextEncoder: Xe } = l.global, Ze = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, rr = (e) => {
  e = l.merge.call(
    {
      skipUndefined: !0
    },
    nr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, o = t ? se(t) : typeof fetch == "function", i = se(n), s = se(r);
  if (!o)
    return !1;
  const a = o && se(Ge), p = o && (typeof Xe == "function" ? /* @__PURE__ */ ((f) => (y) => f.encode(y))(new Xe()) : async (f) => new Uint8Array(await new n(f).arrayBuffer())), d = i && a && Ze(() => {
    let f = !1;
    const y = new Ge(), m = new n(x.origin, {
      body: y,
      method: "POST",
      get duplex() {
        return f = !0, "half";
      }
    }).headers.has("Content-Type");
    return y.cancel(), f && !m;
  }), u = s && a && Ze(() => l.isReadableStream(new r("").body)), c = {
    stream: u && ((f) => f.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((f) => {
    !c[f] && (c[f] = (y, m) => {
      let E = y && y[f];
      if (E)
        return E.call(y);
      throw new b(
        `Response type '${f}' is not supported`,
        b.ERR_NOT_SUPPORT,
        m
      );
    });
  });
  const g = async (f) => {
    if (f == null)
      return 0;
    if (l.isBlob(f))
      return f.size;
    if (l.isSpecCompliantForm(f))
      return (await new n(x.origin, {
        method: "POST",
        body: f
      }).arrayBuffer()).byteLength;
    if (l.isArrayBufferView(f) || l.isArrayBuffer(f))
      return f.byteLength;
    if (l.isURLSearchParams(f) && (f = f + ""), l.isString(f))
      return (await p(f)).byteLength;
  }, T = async (f, y) => {
    const m = l.toFiniteNumber(f.getContentLength());
    return m ?? g(y);
  };
  return async (f) => {
    let {
      url: y,
      method: m,
      data: E,
      signal: B,
      cancelToken: O,
      timeout: C,
      onDownloadProgress: v,
      onUploadProgress: M,
      responseType: U,
      headers: me,
      withCredentials: ne = "same-origin",
      fetchOptions: Ue
    } = bt(f), Le = t || fetch;
    U = U ? (U + "").toLowerCase() : "text";
    let re = Qn(
      [B, O && O.toAbortSignal()],
      C
    ), G = null;
    const z = re && re.unsubscribe && (() => {
      re.unsubscribe();
    });
    let Fe;
    try {
      if (M && d && m !== "get" && m !== "head" && (Fe = await T(me, E)) !== 0) {
        let j = new n(y, {
          method: "POST",
          body: E,
          duplex: "half"
        }), J;
        if (l.isFormData(E) && (J = j.headers.get("content-type")) && me.setContentType(J), j.body) {
          const [ye, oe] = $e(
            Fe,
            ce(Je(M))
          );
          E = Ve(j.body, Ke, ye, oe);
        }
      }
      l.isString(ne) || (ne = ne ? "include" : "omit");
      const P = i && "credentials" in n.prototype, ve = {
        ...Ue,
        signal: re,
        method: m.toUpperCase(),
        headers: me.normalize().toJSON(),
        body: E,
        duplex: "half",
        credentials: P ? ne : void 0
      };
      G = i && new n(y, ve);
      let I = await (i ? Le(G, Ue) : Le(y, ve));
      const De = u && (U === "stream" || U === "response");
      if (u && (v || De && z)) {
        const j = {};
        ["status", "statusText", "headers"].forEach((ke) => {
          j[ke] = I[ke];
        });
        const J = l.toFiniteNumber(I.headers.get("content-length")), [ye, oe] = v && $e(
          J,
          ce(Je(v), !0)
        ) || [];
        I = new r(
          Ve(I.body, Ke, ye, () => {
            oe && oe(), z && z();
          }),
          j
        );
      }
      U = U || "text";
      let Tt = await c[l.findKey(c, U) || "text"](
        I,
        f
      );
      return !De && z && z(), await new Promise((j, J) => {
        mt(j, J, {
          data: Tt,
          headers: _.from(I.headers),
          status: I.status,
          statusText: I.statusText,
          config: f,
          request: G
        });
      });
    } catch (P) {
      throw z && z(), P && P.name === "TypeError" && /Load failed|fetch/i.test(P.message) ? Object.assign(
        new b(
          "Network Error",
          b.ERR_NETWORK,
          f,
          G,
          P && P.response
        ),
        {
          cause: P.cause || P
        }
      ) : b.from(P, P && P.code, f, G, P && P.response);
    }
  };
}, or = /* @__PURE__ */ new Map(), gt = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, i = [r, o, n];
  let s = i.length, a = s, p, d, u = or;
  for (; a--; )
    p = i[a], d = u.get(p), d === void 0 && u.set(p, d = a ? /* @__PURE__ */ new Map() : rr(t)), u = d;
  return d;
};
gt();
const Be = {
  http: Sn,
  xhr: Zn,
  fetch: {
    get: gt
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
const Qe = (e) => `- ${e}`, sr = (e) => l.isFunction(e) || e === null || e === !1;
function ir(e, t) {
  e = l.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const i = {};
  for (let s = 0; s < n; s++) {
    r = e[s];
    let a;
    if (o = r, !sr(r) && (o = Be[(a = String(r)).toLowerCase()], o === void 0))
      throw new b(`Unknown adapter '${a}'`);
    if (o && (l.isFunction(o) || (o = o.get(t))))
      break;
    i[a || "#" + s] = o;
  }
  if (!o) {
    const s = Object.entries(i).map(
      ([p, d]) => `adapter ${p} ` + (d === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = n ? s.length > 1 ? `since :
` + s.map(Qe).join(`
`) : " " + Qe(s[0]) : "as no adapter specified";
    throw new b(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return o;
}
const wt = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: ir,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Be
};
function Re(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new te(null, e);
}
function Ye(e) {
  return Re(e), e.headers = _.from(e.headers), e.data = we.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), wt.getAdapter(e.adapter || ee.adapter, e)(e).then(
    function(r) {
      return Re(e), r.data = we.call(e, e.transformResponse, r), r.headers = _.from(r.headers), r;
    },
    function(r) {
      return ht(r) || (Re(e), r && r.response && (r.response.data = we.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = _.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const Rt = "1.14.0", he = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  he[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const et = {};
he.transitional = function(t, n, r) {
  function o(i, s) {
    return "[Axios v" + Rt + "] Transitional option '" + i + "'" + s + (r ? ". " + r : "");
  }
  return (i, s, a) => {
    if (t === !1)
      throw new b(
        o(s, " has been removed" + (n ? " in " + n : "")),
        b.ERR_DEPRECATED
      );
    return n && !et[s] && (et[s] = !0, console.warn(
      o(
        s,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(i, s, a) : !0;
  };
};
he.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function ar(e, t, n) {
  if (typeof e != "object")
    throw new b("options must be an object", b.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const i = r[o], s = t[i];
    if (s) {
      const a = e[i], p = a === void 0 || s(a, i, e);
      if (p !== !0)
        throw new b(
          "option " + i + " must be " + p,
          b.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new b("Unknown option " + i, b.ERR_BAD_OPTION);
  }
}
const le = {
  assertOptions: ar,
  validators: he
}, L = le.validators;
let H = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new qe(),
      response: new qe()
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = $(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: i } = n;
    r !== void 0 && le.assertOptions(
      r,
      {
        silentJSONParsing: L.transitional(L.boolean),
        forcedJSONParsing: L.transitional(L.boolean),
        clarifyTimeoutError: L.transitional(L.boolean),
        legacyInterceptorReqResOrdering: L.transitional(L.boolean)
      },
      !1
    ), o != null && (l.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : le.assertOptions(
      o,
      {
        encode: L.function,
        serialize: L.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), le.assertOptions(
      n,
      {
        baseUrl: L.spelling("baseURL"),
        withXsrfToken: L.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let s = i && l.merge(i.common, i[n.method]);
    i && l.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (f) => {
      delete i[f];
    }), n.headers = _.concat(s, i);
    const a = [];
    let p = !0;
    this.interceptors.request.forEach(function(y) {
      if (typeof y.runWhen == "function" && y.runWhen(n) === !1)
        return;
      p = p && y.synchronous;
      const m = n.transitional || Ne;
      m && m.legacyInterceptorReqResOrdering ? a.unshift(y.fulfilled, y.rejected) : a.push(y.fulfilled, y.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(y) {
      d.push(y.fulfilled, y.rejected);
    });
    let u, c = 0, g;
    if (!p) {
      const f = [Ye.bind(this), void 0];
      for (f.unshift(...a), f.push(...d), g = f.length, u = Promise.resolve(n); c < g; )
        u = u.then(f[c++], f[c++]);
      return u;
    }
    g = a.length;
    let T = n;
    for (; c < g; ) {
      const f = a[c++], y = a[c++];
      try {
        T = f(T);
      } catch (m) {
        y.call(this, m);
        break;
      }
    }
    try {
      u = Ye.call(this, T);
    } catch (f) {
      return Promise.reject(f);
    }
    for (c = 0, g = d.length; c < g; )
      u = u.then(d[c++], d[c++]);
    return u;
  }
  getUri(t) {
    t = $(this.defaults, t);
    const n = yt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return ft(n, t.params, t.paramsSerializer);
  }
};
l.forEach(["delete", "get", "head", "options"], function(t) {
  H.prototype[t] = function(n, r) {
    return this.request(
      $(r || {}, {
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
        $(a || {}, {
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
  H.prototype[t] = n(), H.prototype[t + "Form"] = n(!0);
});
let lr = class St {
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
      r.reason || (r.reason = new te(i, s, a), n(r.reason));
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
      token: new St(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function cr(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function ur(e) {
  return l.isObject(e) && e.isAxiosError === !0;
}
const Oe = {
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
Object.entries(Oe).forEach(([e, t]) => {
  Oe[t] = e;
});
function Et(e) {
  const t = new H(e), n = tt(H.prototype.request, t);
  return l.extend(n, H.prototype, t, { allOwnKeys: !0 }), l.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return Et($(e, o));
  }, n;
}
const S = Et(ee);
S.Axios = H;
S.CanceledError = te;
S.CancelToken = lr;
S.isCancel = ht;
S.VERSION = Rt;
S.toFormData = pe;
S.AxiosError = b;
S.Cancel = S.CanceledError;
S.all = function(t) {
  return Promise.all(t);
};
S.spread = cr;
S.isAxiosError = ur;
S.mergeConfig = $;
S.AxiosHeaders = _;
S.formToJSON = (e) => pt(l.isHTMLForm(e) ? new FormData(e) : e);
S.getAdapter = wt.getAdapter;
S.HttpStatusCode = Oe;
S.default = S;
const {
  Axios: Nr,
  AxiosError: _r,
  CanceledError: Br,
  isCancel: Ur,
  CancelToken: Lr,
  VERSION: Fr,
  all: vr,
  Cancel: Dr,
  isAxiosError: kr,
  spread: Ir,
  toFormData: jr,
  AxiosHeaders: Mr,
  HttpStatusCode: zr,
  formToJSON: qr,
  getAdapter: Hr,
  mergeConfig: $r
} = S, W = S.create({ baseURL: "/api/v1" }), Ae = {
  create: (e) => W.post("/agentic/agents", e).then((t) => t.data),
  execute: (e, t) => W.post(`/agentic/agents/${e}/execute`, t).then((n) => n.data),
  getTraces: (e) => W.get(`/agentic/executions/${e}/traces`).then((t) => t.data),
  listTools: () => W.get("/agentic/tools").then((e) => e.data),
  approve: (e, t) => W.post(`/agentic/approve/${e}?operatorId=${t}`)
}, dr = {
  generate: (e) => W.post("/ai/blueprint", e).then((t) => t.data)
}, fr = ["", "Banking", "Insurance", "Healthcare", "Telecom", "Government", "Other"], pr = ["SIMPLE", "MODERATE", "COMPLEX"];
function hr() {
  const [e, t] = F(""), [n, r] = F(""), [o, i] = F("MODERATE"), [s, a] = F(null), [p, d] = F(!1), u = async () => {
    if (e.trim()) {
      d(!0);
      try {
        const c = await dr.generate({ description: e, industry: n || null, complexity: o });
        a(c);
      } catch (c) {
        a({ error: c.message });
      } finally {
        d(!1);
      }
    }
  };
  return /* @__PURE__ */ w("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ h("h2", { style: { color: "#f1f5f9", fontSize: "1.1rem", marginTop: 0 }, children: "🧠 GenAI Blueprint Generator" }),
    /* @__PURE__ */ h("p", { style: { color: "#64748b", fontSize: "0.82rem", marginBottom: "1rem" }, children: "Describe your business process in natural language. AI will generate a Case Type blueprint." }),
    /* @__PURE__ */ w("div", { style: A.field, children: [
      /* @__PURE__ */ h("label", { style: A.label, children: "Business Description" }),
      /* @__PURE__ */ h(
        "textarea",
        {
          style: { ...A.input, minHeight: "6rem" },
          value: e,
          onChange: (c) => t(c.target.value),
          placeholder: "e.g. A loan application process where customers submit documents, undergo credit check, get approval from manager, and receive disbursement..."
        }
      )
    ] }),
    /* @__PURE__ */ w("div", { style: { display: "flex", gap: "1rem", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ w("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ h("label", { style: A.label, children: "Industry" }),
        /* @__PURE__ */ h("select", { style: A.input, value: n, onChange: (c) => r(c.target.value), children: fr.map((c) => /* @__PURE__ */ h("option", { value: c, children: c || "— Auto-detect —" }, c)) })
      ] }),
      /* @__PURE__ */ w("div", { style: { flex: 1 }, children: [
        /* @__PURE__ */ h("label", { style: A.label, children: "Complexity" }),
        /* @__PURE__ */ h("select", { style: A.input, value: o, onChange: (c) => i(c.target.value), children: pr.map((c) => /* @__PURE__ */ h("option", { value: c, children: c }, c)) })
      ] })
    ] }),
    /* @__PURE__ */ h("button", { onClick: u, disabled: p || !e.trim(), style: A.btnPri, children: p ? "⏳ Generating..." : "🚀 Generate Blueprint" }),
    s && !s.error && /* @__PURE__ */ w("div", { style: { marginTop: "1.5rem" }, children: [
      /* @__PURE__ */ w("h3", { style: { color: "#f1f5f9", fontSize: "0.95rem" }, children: [
        "📋 ",
        s.caseTypeName || "Generated Blueprint"
      ] }),
      s.stages && /* @__PURE__ */ w("div", { style: { marginBottom: "1rem" }, children: [
        /* @__PURE__ */ h("div", { style: A.subTitle, children: "Stages" }),
        /* @__PURE__ */ h("div", { style: { display: "flex", gap: "0.5rem", flexWrap: "wrap" }, children: s.stages.map((c, g) => /* @__PURE__ */ h("div", { style: A.stageChip, children: c.name || c }, g)) })
      ] }),
      s.dataFields && /* @__PURE__ */ w("div", { children: [
        /* @__PURE__ */ h("div", { style: A.subTitle, children: "Data Fields" }),
        /* @__PURE__ */ w("table", { style: A.table, children: [
          /* @__PURE__ */ h("thead", { children: /* @__PURE__ */ h("tr", { children: ["Field", "Type", "Required"].map((c) => /* @__PURE__ */ h("th", { style: A.th, children: c }, c)) }) }),
          /* @__PURE__ */ h("tbody", { children: s.dataFields.map((c, g) => /* @__PURE__ */ w("tr", { style: A.tr, children: [
            /* @__PURE__ */ h("td", { style: A.td, children: c.name || c.fieldName }),
            /* @__PURE__ */ h("td", { style: A.td, children: c.type || c.fieldType }),
            /* @__PURE__ */ h("td", { style: A.td, children: c.required ? "✅" : "" })
          ] }, g)) })
        ] })
      ] })
    ] }),
    (s == null ? void 0 : s.error) && /* @__PURE__ */ w("div", { style: { color: "#f87171", marginTop: "1rem" }, children: [
      "Error: ",
      s.error
    ] })
  ] });
}
const A = {
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem", fontFamily: "inherit" },
  btnPri: { padding: "0.5rem 1.2rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.82rem", fontWeight: 600 },
  subTitle: { fontSize: "0.78rem", color: "#94a3b8", fontWeight: 600, marginBottom: "0.5rem", textTransform: "uppercase" },
  stageChip: { padding: "0.3rem 0.7rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "1rem", color: "#e2e8f0", fontSize: "0.75rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.4rem 0.6rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.7rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.4rem 0.6rem", color: "#e2e8f0" }
}, mr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hr
}, Symbol.toStringTag, { value: "Module" })), yr = ["DOCUMENT_ANALYZER", "CASE_SUMMARIZER", "DECISION_ADVISOR", "DATA_EXTRACTOR", "ROUTING_OPTIMIZER", "CUSTOM"];
function br() {
  const e = Ct(), [t, n] = F(!1), [r, o] = F({ name: "", agentType: "CUSTOM", modelProvider: "openai", modelName: "gpt-4o", systemPrompt: "" }), [i, s] = F([]), [a, p] = F(!1), d = async () => {
    p(!0);
    try {
      const c = await Ae.create(r);
      s((g) => [...g, c]), n(!1), o({ name: "", agentType: "CUSTOM", modelProvider: "openai", modelName: "gpt-4o", systemPrompt: "" });
    } finally {
      p(!1);
    }
  }, u = (c, g) => o((T) => ({ ...T, [c]: g }));
  return /* @__PURE__ */ w("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ w("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ h("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "🤖 AI Agents" }),
      /* @__PURE__ */ w("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ h("button", { onClick: () => e("blueprint"), style: R.btnSec, children: "🧠 Blueprint" }),
        /* @__PURE__ */ h("button", { onClick: () => e("executions"), style: R.btnSec, children: "📊 Executions" }),
        /* @__PURE__ */ h("button", { onClick: () => n(!0), style: R.btnPri, children: "+ New Agent" })
      ] })
    ] }),
    t && /* @__PURE__ */ w("div", { style: R.card, children: [
      /* @__PURE__ */ h("h3", { style: { color: "#f1f5f9", fontSize: "0.95rem", marginTop: 0 }, children: "Create Agent" }),
      /* @__PURE__ */ w("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }, children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ h("label", { style: R.label, children: "Name" }),
          /* @__PURE__ */ h("input", { style: R.input, value: r.name, onChange: (c) => u("name", c.target.value) })
        ] }),
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ h("label", { style: R.label, children: "Type" }),
          /* @__PURE__ */ h("select", { style: R.input, value: r.agentType, onChange: (c) => u("agentType", c.target.value), children: yr.map((c) => /* @__PURE__ */ h("option", { value: c, children: c }, c)) })
        ] }),
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ h("label", { style: R.label, children: "Model Provider" }),
          /* @__PURE__ */ h("input", { style: R.input, value: r.modelProvider, onChange: (c) => u("modelProvider", c.target.value) })
        ] }),
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ h("label", { style: R.label, children: "Model Name" }),
          /* @__PURE__ */ h("input", { style: R.input, value: r.modelName, onChange: (c) => u("modelName", c.target.value) })
        ] })
      ] }),
      /* @__PURE__ */ w("div", { style: { marginTop: "0.75rem" }, children: [
        /* @__PURE__ */ h("label", { style: R.label, children: "System Prompt" }),
        /* @__PURE__ */ h("textarea", { style: { ...R.input, minHeight: "4rem" }, value: r.systemPrompt, onChange: (c) => u("systemPrompt", c.target.value) })
      ] }),
      /* @__PURE__ */ w("div", { style: { display: "flex", gap: "0.5rem", marginTop: "0.75rem" }, children: [
        /* @__PURE__ */ h("button", { onClick: d, disabled: a, style: R.btnPri, children: a ? "Creating..." : "Create" }),
        /* @__PURE__ */ h("button", { onClick: () => n(!1), style: R.btnSec, children: "Cancel" })
      ] })
    ] }),
    /* @__PURE__ */ w("table", { style: R.table, children: [
      /* @__PURE__ */ h("thead", { children: /* @__PURE__ */ h("tr", { children: ["Name", "Type", "Model", "Status"].map((c) => /* @__PURE__ */ h("th", { style: R.th, children: c }, c)) }) }),
      /* @__PURE__ */ h("tbody", { children: i.length === 0 ? /* @__PURE__ */ h("tr", { children: /* @__PURE__ */ h("td", { colSpan: 4, style: { ...R.td, textAlign: "center", color: "#64748b" }, children: "No agents configured. Create one to get started." }) }) : i.map((c, g) => /* @__PURE__ */ w("tr", { style: R.tr, children: [
        /* @__PURE__ */ h("td", { style: R.td, children: c.name }),
        /* @__PURE__ */ h("td", { style: R.td, children: c.agentType }),
        /* @__PURE__ */ w("td", { style: R.td, children: [
          c.modelProvider,
          "/",
          c.modelName
        ] }),
        /* @__PURE__ */ h("td", { style: R.td, children: /* @__PURE__ */ h("span", { style: { color: "#4ade80" }, children: "ACTIVE" }) })
      ] }, g)) })
    ] })
  ] });
}
const R = {
  card: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "1rem", marginBottom: "1rem" },
  label: { display: "block", fontSize: "0.72rem", color: "#94a3b8", marginBottom: "0.2rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.4rem 0.5rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.8rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  btnPri: { padding: "0.4rem 0.8rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.78rem", fontWeight: 600 },
  btnSec: { padding: "0.4rem 0.8rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.78rem" }
}, gr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: br
}, Symbol.toStringTag, { value: "Module" }));
function wr() {
  const [e, t] = F(""), [n, r] = F([]), [o, i] = F(!1), s = async () => {
    if (e) {
      i(!0);
      try {
        const a = await Ae.getTraces(e);
        r(a);
      } catch {
        r([]);
      } finally {
        i(!1);
      }
    }
  };
  return /* @__PURE__ */ w("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ h("h2", { style: { color: "#f1f5f9", fontSize: "1.1rem", marginTop: 0 }, children: "📊 Execution Monitor" }),
    /* @__PURE__ */ w("div", { style: { display: "flex", gap: "0.5rem", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ h("input", { style: k.input, value: e, onChange: (a) => t(a.target.value), placeholder: "Execution ID" }),
      /* @__PURE__ */ h("button", { onClick: s, disabled: o, style: k.btnPri, children: o ? "Loading..." : "Load Traces" })
    ] }),
    n.length > 0 && /* @__PURE__ */ h("div", { children: n.map((a, p) => /* @__PURE__ */ w("div", { style: k.step, children: [
      /* @__PURE__ */ w("div", { style: k.stepHeader, children: [
        /* @__PURE__ */ w("span", { style: k.stepNum, children: [
          "Step ",
          a.stepNumber || p + 1
        ] }),
        /* @__PURE__ */ h("span", { style: { color: "#64748b", fontSize: "0.7rem" }, children: a.timestamp ? new Date(a.timestamp).toLocaleTimeString() : "" })
      ] }),
      a.thought && /* @__PURE__ */ w("div", { style: k.thought, children: [
        "💭 ",
        a.thought
      ] }),
      a.toolUsed && /* @__PURE__ */ w("div", { style: k.tool, children: [
        /* @__PURE__ */ w("span", { style: { color: "#fbbf24" }, children: [
          "🔧 ",
          a.toolUsed
        ] }),
        a.toolInput && /* @__PURE__ */ h("pre", { style: k.pre, children: typeof a.toolInput == "string" ? a.toolInput : JSON.stringify(a.toolInput, null, 2) }),
        a.toolOutput && /* @__PURE__ */ h("pre", { style: { ...k.pre, borderColor: "#22543d" }, children: typeof a.toolOutput == "string" ? a.toolOutput : JSON.stringify(a.toolOutput, null, 2) })
      ] }),
      a.requiresApproval && /* @__PURE__ */ h("div", { style: { marginTop: "0.5rem" }, children: /* @__PURE__ */ h("button", { style: k.btnApprove, onClick: () => Ae.approve(a.id, "admin"), children: "✅ Approve" }) })
    ] }, p)) }),
    n.length === 0 && !o && /* @__PURE__ */ h("div", { style: { color: "#64748b", fontSize: "0.82rem" }, children: "Enter an execution ID to view agent traces." })
  ] });
}
const k = {
  input: { flex: 1, padding: "0.45rem 0.6rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  btnApprove: { padding: "0.3rem 0.7rem", background: "#166534", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.75rem" },
  step: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "0.75rem", marginBottom: "0.5rem" },
  stepHeader: { display: "flex", justifyContent: "space-between", marginBottom: "0.4rem" },
  stepNum: { fontSize: "0.78rem", fontWeight: 700, color: "#6366f1" },
  thought: { fontSize: "0.78rem", color: "#94a3b8", marginBottom: "0.4rem", fontStyle: "italic" },
  tool: { fontSize: "0.75rem" },
  pre: { background: "#0f172a", border: "1px solid #334155", borderRadius: "0.25rem", padding: "0.4rem", fontSize: "0.7rem", color: "#e2e8f0", overflow: "auto", maxHeight: "8rem", margin: "0.25rem 0" }
}, Rr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wr
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ar as default,
  Or as navItems,
  Bt as routes
};
