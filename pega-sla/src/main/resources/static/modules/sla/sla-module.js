import { jsx as y, jsxs as R } from "react/jsx-runtime";
import { lazy as et, Suspense as Tt, useState as G, useEffect as Ct } from "react";
import { Routes as xt, Route as Nt, useNavigate as tt, useParams as _t } from "react-router-dom";
const Pt = et(() => Promise.resolve().then(() => hr)), Lt = et(() => Promise.resolve().then(() => br)), Dt = [
  { path: "/studio/sla", element: /* @__PURE__ */ y(Pt, {}) },
  { path: "/studio/sla/:id", element: /* @__PURE__ */ y(Lt, {}) }
], Rr = [
  { label: "SLA", path: "/studio/sla", icon: "⏱" }
];
function Er() {
  return /* @__PURE__ */ y(Tt, { fallback: /* @__PURE__ */ y("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải SLA..." }), children: /* @__PURE__ */ y(xt, { children: Dt.map((e) => /* @__PURE__ */ y(Nt, { path: e.path.replace("/studio/sla", ""), element: e.element }, e.path)) }) });
}
function nt(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Ft } = Object.prototype, { getPrototypeOf: Te } = Object, { iterator: ce, toStringTag: rt } = Symbol, ue = /* @__PURE__ */ ((e) => (t) => {
  const n = Ft.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), U = (e) => (e = e.toLowerCase(), (t) => ue(t) === e), de = (e) => (t) => typeof t === e, { isArray: J } = Array, W = de("undefined");
function X(e) {
  return e !== null && !W(e) && e.constructor !== null && !W(e.constructor) && N(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const st = U("ArrayBuffer");
function Ut(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && st(e.buffer), t;
}
const Bt = de("string"), N = de("function"), ot = de("number"), Q = (e) => e !== null && typeof e == "object", kt = (e) => e === !0 || e === !1, oe = (e) => {
  if (ue(e) !== "object")
    return !1;
  const t = Te(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(rt in e) && !(ce in e);
}, vt = (e) => {
  if (!Q(e) || X(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, It = U("Date"), jt = U("File"), qt = (e) => !!(e && typeof e.uri < "u"), Ht = (e) => e && typeof e.getParts < "u", Mt = U("Blob"), zt = U("FileList"), $t = (e) => Q(e) && N(e.pipe);
function Wt() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const ke = Wt(), ve = typeof ke.FormData < "u" ? ke.FormData : void 0, Jt = (e) => {
  let t;
  return e && (ve && e instanceof ve || N(e.append) && ((t = ue(e)) === "formdata" || // detect form-data instance
  t === "object" && N(e.toString) && e.toString() === "[object FormData]"));
}, Vt = U("URLSearchParams"), [Kt, Gt, Xt, Qt] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(U), Yt = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Y(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, s;
  if (typeof e != "object" && (e = [e]), J(e))
    for (r = 0, s = e.length; r < s; r++)
      t.call(null, e[r], r, e);
  else {
    if (X(e))
      return;
    const i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), o = i.length;
    let a;
    for (r = 0; r < o; r++)
      a = i[r], t.call(null, e[a], a, e);
  }
}
function it(e, t) {
  if (X(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, s;
  for (; r-- > 0; )
    if (s = n[r], t === s.toLowerCase())
      return s;
  return null;
}
const q = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, at = (e) => !W(e) && e !== q;
function Ee() {
  const { caseless: e, skipUndefined: t } = at(this) && this || {}, n = {}, r = (s, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const o = e && it(n, i) || i;
    oe(n[o]) && oe(s) ? n[o] = Ee(n[o], s) : oe(s) ? n[o] = Ee({}, s) : J(s) ? n[o] = s.slice() : (!t || !W(s)) && (n[o] = s);
  };
  for (let s = 0, i = arguments.length; s < i; s++)
    arguments[s] && Y(arguments[s], r);
  return n;
}
const Zt = (e, t, n, { allOwnKeys: r } = {}) => (Y(
  t,
  (s, i) => {
    n && N(s) ? Object.defineProperty(e, i, {
      value: nt(s, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, i, {
      value: s,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), en = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), tn = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, nn = (e, t, n, r) => {
  let s, i, o;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), i = s.length; i-- > 0; )
      o = s[i], (!r || r(o, e, t)) && !a[o] && (t[o] = e[o], a[o] = !0);
    e = n !== !1 && Te(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, rn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, sn = (e) => {
  if (!e) return null;
  if (J(e)) return e;
  let t = e.length;
  if (!ot(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, on = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Te(Uint8Array)), an = (e, t) => {
  const r = (e && e[ce]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const i = s.value;
    t.call(e, i[0], i[1]);
  }
}, ln = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, cn = U("HTMLFormElement"), un = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), Ie = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), dn = U("RegExp"), lt = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Y(n, (s, i) => {
    let o;
    (o = t(s, i, e)) !== !1 && (r[i] = o || s);
  }), Object.defineProperties(e, r);
}, fn = (e) => {
  lt(e, (t, n) => {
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
}, pn = (e, t) => {
  const n = {}, r = (s) => {
    s.forEach((i) => {
      n[i] = !0;
    });
  };
  return J(e) ? r(e) : r(String(e).split(t)), n;
}, hn = () => {
}, mn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function bn(e) {
  return !!(e && N(e.append) && e[rt] === "FormData" && e[ce]);
}
const yn = (e) => {
  const t = new Array(10), n = (r, s) => {
    if (Q(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (X(r))
        return r;
      if (!("toJSON" in r)) {
        t[s] = r;
        const i = J(r) ? [] : {};
        return Y(r, (o, a) => {
          const f = n(o, s + 1);
          !W(f) && (i[a] = f);
        }), t[s] = void 0, i;
      }
    }
    return r;
  };
  return n(e, 0);
}, gn = U("AsyncFunction"), wn = (e) => e && (Q(e) || N(e)) && N(e.then) && N(e.catch), ct = ((e, t) => e ? setImmediate : t ? ((n, r) => (q.addEventListener(
  "message",
  ({ source: s, data: i }) => {
    s === q && i === n && r.length && r.shift()();
  },
  !1
), (s) => {
  r.push(s), q.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", N(q.postMessage)), Rn = typeof queueMicrotask < "u" ? queueMicrotask.bind(q) : typeof process < "u" && process.nextTick || ct, En = (e) => e != null && N(e[ce]), l = {
  isArray: J,
  isArrayBuffer: st,
  isBuffer: X,
  isFormData: Jt,
  isArrayBufferView: Ut,
  isString: Bt,
  isNumber: ot,
  isBoolean: kt,
  isObject: Q,
  isPlainObject: oe,
  isEmptyObject: vt,
  isReadableStream: Kt,
  isRequest: Gt,
  isResponse: Xt,
  isHeaders: Qt,
  isUndefined: W,
  isDate: It,
  isFile: jt,
  isReactNativeBlob: qt,
  isReactNative: Ht,
  isBlob: Mt,
  isRegExp: dn,
  isFunction: N,
  isStream: $t,
  isURLSearchParams: Vt,
  isTypedArray: on,
  isFileList: zt,
  forEach: Y,
  merge: Ee,
  extend: Zt,
  trim: Yt,
  stripBOM: en,
  inherits: tn,
  toFlatObject: nn,
  kindOf: ue,
  kindOfTest: U,
  endsWith: rn,
  toArray: sn,
  forEachEntry: an,
  matchAll: ln,
  isHTMLForm: cn,
  hasOwnProperty: Ie,
  hasOwnProp: Ie,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: lt,
  freezeMethods: fn,
  toObjectSet: pn,
  toCamelCase: un,
  noop: hn,
  toFiniteNumber: mn,
  findKey: it,
  global: q,
  isContextDefined: at,
  isSpecCompliantForm: bn,
  toJSONObject: yn,
  isAsyncFn: gn,
  isThenable: wn,
  setImmediate: ct,
  asap: Rn,
  isIterable: En
};
let b = class ut extends Error {
  static from(t, n, r, s, i, o) {
    const a = new ut(t.message, n || t.code, r, s, i);
    return a.cause = t, a.name = t.name, t.status != null && a.status == null && (a.status = t.status), o && Object.assign(a, o), a;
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
  constructor(t, n, r, s, i) {
    super(t), Object.defineProperty(this, "message", {
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), s && (this.request = s), i && (this.response = i, this.status = i.status);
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
function Se(e) {
  return l.isPlainObject(e) || l.isArray(e);
}
function dt(e) {
  return l.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function be(e, t, n) {
  return e ? e.concat(t).map(function(s, i) {
    return s = dt(s), !n && i ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function On(e) {
  return l.isArray(e) && !e.some(Se);
}
const An = l.toFlatObject(l, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function fe(e, t, n) {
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
    function(m, p) {
      return !l.isUndefined(p[m]);
    }
  );
  const r = n.metaTokens, s = n.visitor || u, i = n.dots, o = n.indexes, f = (n.Blob || typeof Blob < "u" && Blob) && l.isSpecCompliantForm(t);
  if (!l.isFunction(s))
    throw new TypeError("visitor must be a function");
  function c(d) {
    if (d === null) return "";
    if (l.isDate(d))
      return d.toISOString();
    if (l.isBoolean(d))
      return d.toString();
    if (!f && l.isBlob(d))
      throw new b("Blob is not supported. Use a Buffer instead.");
    return l.isArrayBuffer(d) || l.isTypedArray(d) ? f && typeof Blob == "function" ? new Blob([d]) : Buffer.from(d) : d;
  }
  function u(d, m, p) {
    let S = d;
    if (l.isReactNative(t) && l.isReactNativeBlob(d))
      return t.append(be(p, m, i), c(d)), !1;
    if (d && !p && typeof d == "object") {
      if (l.endsWith(m, "{}"))
        m = r ? m : m.slice(0, -2), d = JSON.stringify(d);
      else if (l.isArray(d) && On(d) || (l.isFileList(d) || l.endsWith(m, "[]")) && (S = l.toArray(d)))
        return m = dt(m), S.forEach(function(O, C) {
          !(l.isUndefined(O) || O === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            o === !0 ? be([m], C, i) : o === null ? m : m + "[]",
            c(O)
          );
        }), !1;
    }
    return Se(d) ? !0 : (t.append(be(p, m, i), c(d)), !1);
  }
  const h = [], g = Object.assign(An, {
    defaultVisitor: u,
    convertValue: c,
    isVisitable: Se
  });
  function A(d, m) {
    if (!l.isUndefined(d)) {
      if (h.indexOf(d) !== -1)
        throw Error("Circular reference detected in " + m.join("."));
      h.push(d), l.forEach(d, function(S, P) {
        (!(l.isUndefined(S) || S === null) && s.call(t, S, l.isString(P) ? P.trim() : P, m, g)) === !0 && A(S, m ? m.concat(P) : [P]);
      }), h.pop();
    }
  }
  if (!l.isObject(e))
    throw new TypeError("data must be an object");
  return A(e), t;
}
function je(e) {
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
function Ce(e, t) {
  this._pairs = [], e && fe(e, this, t);
}
const ft = Ce.prototype;
ft.append = function(t, n) {
  this._pairs.push([t, n]);
};
ft.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, je);
  } : je;
  return this._pairs.map(function(s) {
    return n(s[0]) + "=" + n(s[1]);
  }, "").join("&");
};
function Tn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function pt(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || Tn, s = l.isFunction(n) ? {
    serialize: n
  } : n, i = s && s.serialize;
  let o;
  if (i ? o = i(t, s) : o = l.isURLSearchParams(t) ? t.toString() : new Ce(t, s).toString(r), o) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + o;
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
const xe = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, Cn = typeof URLSearchParams < "u" ? URLSearchParams : Ce, xn = typeof FormData < "u" ? FormData : null, Nn = typeof Blob < "u" ? Blob : null, _n = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Cn,
    FormData: xn,
    Blob: Nn
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Ne = typeof window < "u" && typeof document < "u", Oe = typeof navigator == "object" && navigator || void 0, Pn = Ne && (!Oe || ["ReactNative", "NativeScript", "NS"].indexOf(Oe.product) < 0), Ln = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Dn = Ne && window.location.href || "http://localhost", Fn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Ne,
  hasStandardBrowserEnv: Pn,
  hasStandardBrowserWebWorkerEnv: Ln,
  navigator: Oe,
  origin: Dn
}, Symbol.toStringTag, { value: "Module" })), T = {
  ...Fn,
  ..._n
};
function Un(e, t) {
  return fe(e, new T.classes.URLSearchParams(), {
    visitor: function(n, r, s, i) {
      return T.isNode && l.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Bn(e) {
  return l.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function kn(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const s = n.length;
  let i;
  for (r = 0; r < s; r++)
    i = n[r], t[i] = e[i];
  return t;
}
function ht(e) {
  function t(n, r, s, i) {
    let o = n[i++];
    if (o === "__proto__") return !0;
    const a = Number.isFinite(+o), f = i >= n.length;
    return o = !o && l.isArray(s) ? s.length : o, f ? (l.hasOwnProp(s, o) ? s[o] = [s[o], r] : s[o] = r, !a) : ((!s[o] || !l.isObject(s[o])) && (s[o] = []), t(n, r, s[o], i) && l.isArray(s[o]) && (s[o] = kn(s[o])), !a);
  }
  if (l.isFormData(e) && l.isFunction(e.entries)) {
    const n = {};
    return l.forEachEntry(e, (r, s) => {
      t(Bn(r), s, n, 0);
    }), n;
  }
  return null;
}
function vn(e, t, n) {
  if (l.isString(e))
    try {
      return (t || JSON.parse)(e), l.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const Z = {
  transitional: xe,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, i = l.isObject(t);
      if (i && l.isHTMLForm(t) && (t = new FormData(t)), l.isFormData(t))
        return s ? JSON.stringify(ht(t)) : t;
      if (l.isArrayBuffer(t) || l.isBuffer(t) || l.isStream(t) || l.isFile(t) || l.isBlob(t) || l.isReadableStream(t))
        return t;
      if (l.isArrayBufferView(t))
        return t.buffer;
      if (l.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (i) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Un(t, this.formSerializer).toString();
        if ((a = l.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return fe(
            a ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return i || s ? (n.setContentType("application/json", !1), vn(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || Z.transitional, r = n && n.forcedJSONParsing, s = this.responseType === "json";
      if (l.isResponse(t) || l.isReadableStream(t))
        return t;
      if (t && l.isString(t) && (r && !this.responseType || s)) {
        const o = !(n && n.silentJSONParsing) && s;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (a) {
          if (o)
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
    FormData: T.classes.FormData,
    Blob: T.classes.Blob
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
  Z.headers[e] = {};
});
const In = l.toObjectSet([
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
]), jn = (e) => {
  const t = {};
  let n, r, s;
  return e && e.split(`
`).forEach(function(o) {
    s = o.indexOf(":"), n = o.substring(0, s).trim().toLowerCase(), r = o.substring(s + 1).trim(), !(!n || t[n] && In[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, He = Symbol("internals");
function K(e) {
  return e && String(e).trim().toLowerCase();
}
function ie(e) {
  return e === !1 || e == null ? e : l.isArray(e) ? e.map(ie) : String(e);
}
function qn(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Hn = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function ye(e, t, n, r, s) {
  if (l.isFunction(r))
    return r.call(this, t, n);
  if (s && (t = n), !!l.isString(t)) {
    if (l.isString(r))
      return t.indexOf(r) !== -1;
    if (l.isRegExp(r))
      return r.test(t);
  }
}
function Mn(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function zn(e, t) {
  const n = l.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function(s, i, o) {
        return this[r].call(this, t, s, i, o);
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
    const s = this;
    function i(a, f, c) {
      const u = K(f);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const h = l.findKey(s, u);
      (!h || s[h] === void 0 || c === !0 || c === void 0 && s[h] !== !1) && (s[h || f] = ie(a));
    }
    const o = (a, f) => l.forEach(a, (c, u) => i(c, u, f));
    if (l.isPlainObject(t) || t instanceof this.constructor)
      o(t, n);
    else if (l.isString(t) && (t = t.trim()) && !Hn(t))
      o(jn(t), n);
    else if (l.isObject(t) && l.isIterable(t)) {
      let a = {}, f, c;
      for (const u of t) {
        if (!l.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        a[c = u[0]] = (f = a[c]) ? l.isArray(f) ? [...f, u[1]] : [f, u[1]] : u[1];
      }
      o(a, n);
    } else
      t != null && i(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = K(t), t) {
      const r = l.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n)
          return s;
        if (n === !0)
          return qn(s);
        if (l.isFunction(n))
          return n.call(this, s, r);
        if (l.isRegExp(n))
          return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = K(t), t) {
      const r = l.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || ye(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let s = !1;
    function i(o) {
      if (o = K(o), o) {
        const a = l.findKey(r, o);
        a && (!n || ye(r, r[a], a, n)) && (delete r[a], s = !0);
      }
    }
    return l.isArray(t) ? t.forEach(i) : i(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = !1;
    for (; r--; ) {
      const i = n[r];
      (!t || ye(this, this[i], i, t, !0)) && (delete this[i], s = !0);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = {};
    return l.forEach(this, (s, i) => {
      const o = l.findKey(r, i);
      if (o) {
        n[o] = ie(s), delete n[i];
        return;
      }
      const a = t ? Mn(i) : String(i).trim();
      a !== i && delete n[i], n[a] = ie(s), r[a] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return l.forEach(this, (r, s) => {
      r != null && r !== !1 && (n[s] = t && l.isArray(r) ? r.join(", ") : r);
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
    return n.forEach((s) => r.set(s)), r;
  }
  static accessor(t) {
    const r = (this[He] = this[He] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function i(o) {
      const a = K(o);
      r[a] || (zn(s, o), r[a] = !0);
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
function ge(e, t) {
  const n = this || Z, r = t || n, s = _.from(r.headers);
  let i = r.data;
  return l.forEach(e, function(a) {
    i = a.call(n, i, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), i;
}
function mt(e) {
  return !!(e && e.__CANCEL__);
}
let ee = class extends b {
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
function bt(e, t, n) {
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
function $n(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function Wn(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let s = 0, i = 0, o;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const c = Date.now(), u = r[i];
    o || (o = c), n[s] = f, r[s] = c;
    let h = i, g = 0;
    for (; h !== s; )
      g += n[h++], h = h % e;
    if (s = (s + 1) % e, s === i && (i = (i + 1) % e), c - o < t)
      return;
    const A = u && c - u;
    return A ? Math.round(g * 1e3 / A) : void 0;
  };
}
function Jn(e, t) {
  let n = 0, r = 1e3 / t, s, i;
  const o = (c, u = Date.now()) => {
    n = u, s = null, i && (clearTimeout(i), i = null), e(...c);
  };
  return [(...c) => {
    const u = Date.now(), h = u - n;
    h >= r ? o(c, u) : (s = c, i || (i = setTimeout(() => {
      i = null, o(s);
    }, r - h)));
  }, () => s && o(s)];
}
const le = (e, t, n = 3) => {
  let r = 0;
  const s = Wn(50, 250);
  return Jn((i) => {
    const o = i.loaded, a = i.lengthComputable ? i.total : void 0, f = o - r, c = s(f), u = o <= a;
    r = o;
    const h = {
      loaded: o,
      total: a,
      progress: a ? o / a : void 0,
      bytes: f,
      rate: c || void 0,
      estimated: c && a && u ? (a - o) / c : void 0,
      event: i,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(h);
  }, n);
}, Me = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, ze = (e) => (...t) => l.asap(() => e(...t)), Vn = T.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, T.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(T.origin),
  T.navigator && /(msie|trident)/i.test(T.navigator.userAgent)
) : () => !0, Kn = T.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, s, i, o) {
      if (typeof document > "u") return;
      const a = [`${e}=${encodeURIComponent(t)}`];
      l.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`), l.isString(r) && a.push(`path=${r}`), l.isString(s) && a.push(`domain=${s}`), i === !0 && a.push("secure"), l.isString(o) && a.push(`SameSite=${o}`), document.cookie = a.join("; ");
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
function Gn(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Xn(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function yt(e, t, n) {
  let r = !Gn(t);
  return e && (r || n == !1) ? Xn(e, t) : t;
}
const $e = (e) => e instanceof _ ? { ...e } : e;
function M(e, t) {
  t = t || {};
  const n = {};
  function r(c, u, h, g) {
    return l.isPlainObject(c) && l.isPlainObject(u) ? l.merge.call({ caseless: g }, c, u) : l.isPlainObject(u) ? l.merge({}, u) : l.isArray(u) ? u.slice() : u;
  }
  function s(c, u, h, g) {
    if (l.isUndefined(u)) {
      if (!l.isUndefined(c))
        return r(void 0, c, h, g);
    } else return r(c, u, h, g);
  }
  function i(c, u) {
    if (!l.isUndefined(u))
      return r(void 0, u);
  }
  function o(c, u) {
    if (l.isUndefined(u)) {
      if (!l.isUndefined(c))
        return r(void 0, c);
    } else return r(void 0, u);
  }
  function a(c, u, h) {
    if (h in t)
      return r(c, u);
    if (h in e)
      return r(void 0, c);
  }
  const f = {
    url: i,
    method: i,
    data: i,
    baseURL: o,
    transformRequest: o,
    transformResponse: o,
    paramsSerializer: o,
    timeout: o,
    timeoutMessage: o,
    withCredentials: o,
    withXSRFToken: o,
    adapter: o,
    responseType: o,
    xsrfCookieName: o,
    xsrfHeaderName: o,
    onUploadProgress: o,
    onDownloadProgress: o,
    decompress: o,
    maxContentLength: o,
    maxBodyLength: o,
    beforeRedirect: o,
    transport: o,
    httpAgent: o,
    httpsAgent: o,
    cancelToken: o,
    socketPath: o,
    responseEncoding: o,
    validateStatus: a,
    headers: (c, u, h) => s($e(c), $e(u), h, !0)
  };
  return l.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const h = l.hasOwnProp(f, u) ? f[u] : s, g = h(e[u], t[u], u);
    l.isUndefined(g) && h !== a || (n[u] = g);
  }), n;
}
const gt = (e) => {
  const t = M({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: s, xsrfCookieName: i, headers: o, auth: a } = t;
  if (t.headers = o = _.from(o), t.url = pt(
    yt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && o.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), l.isFormData(n)) {
    if (T.hasStandardBrowserEnv || T.hasStandardBrowserWebWorkerEnv)
      o.setContentType(void 0);
    else if (l.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), c = ["content-type", "content-length"];
      Object.entries(f).forEach(([u, h]) => {
        c.includes(u.toLowerCase()) && o.set(u, h);
      });
    }
  }
  if (T.hasStandardBrowserEnv && (r && l.isFunction(r) && (r = r(t)), r || r !== !1 && Vn(t.url))) {
    const f = s && i && Kn.read(i);
    f && o.set(s, f);
  }
  return t;
}, Qn = typeof XMLHttpRequest < "u", Yn = Qn && function(e) {
  return new Promise(function(n, r) {
    const s = gt(e);
    let i = s.data;
    const o = _.from(s.headers).normalize();
    let { responseType: a, onUploadProgress: f, onDownloadProgress: c } = s, u, h, g, A, d;
    function m() {
      A && A(), d && d(), s.cancelToken && s.cancelToken.unsubscribe(u), s.signal && s.signal.removeEventListener("abort", u);
    }
    let p = new XMLHttpRequest();
    p.open(s.method.toUpperCase(), s.url, !0), p.timeout = s.timeout;
    function S() {
      if (!p)
        return;
      const O = _.from(
        "getAllResponseHeaders" in p && p.getAllResponseHeaders()
      ), F = {
        data: !a || a === "text" || a === "json" ? p.responseText : p.response,
        status: p.status,
        statusText: p.statusText,
        headers: O,
        config: e,
        request: p
      };
      bt(
        function(L) {
          n(L), m();
        },
        function(L) {
          r(L), m();
        },
        F
      ), p = null;
    }
    "onloadend" in p ? p.onloadend = S : p.onreadystatechange = function() {
      !p || p.readyState !== 4 || p.status === 0 && !(p.responseURL && p.responseURL.indexOf("file:") === 0) || setTimeout(S);
    }, p.onabort = function() {
      p && (r(new b("Request aborted", b.ECONNABORTED, e, p)), p = null);
    }, p.onerror = function(C) {
      const F = C && C.message ? C.message : "Network Error", I = new b(F, b.ERR_NETWORK, e, p);
      I.event = C || null, r(I), p = null;
    }, p.ontimeout = function() {
      let C = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
      const F = s.transitional || xe;
      s.timeoutErrorMessage && (C = s.timeoutErrorMessage), r(
        new b(
          C,
          F.clarifyTimeoutError ? b.ETIMEDOUT : b.ECONNABORTED,
          e,
          p
        )
      ), p = null;
    }, i === void 0 && o.setContentType(null), "setRequestHeader" in p && l.forEach(o.toJSON(), function(C, F) {
      p.setRequestHeader(F, C);
    }), l.isUndefined(s.withCredentials) || (p.withCredentials = !!s.withCredentials), a && a !== "json" && (p.responseType = s.responseType), c && ([g, d] = le(c, !0), p.addEventListener("progress", g)), f && p.upload && ([h, A] = le(f), p.upload.addEventListener("progress", h), p.upload.addEventListener("loadend", A)), (s.cancelToken || s.signal) && (u = (O) => {
      p && (r(!O || O.type ? new ee(null, e, p) : O), p.abort(), p = null);
    }, s.cancelToken && s.cancelToken.subscribe(u), s.signal && (s.signal.aborted ? u() : s.signal.addEventListener("abort", u)));
    const P = $n(s.url);
    if (P && T.protocols.indexOf(P) === -1) {
      r(
        new b(
          "Unsupported protocol " + P + ":",
          b.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    p.send(i || null);
  });
}, Zn = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), s;
    const i = function(c) {
      if (!s) {
        s = !0, a();
        const u = c instanceof Error ? c : this.reason;
        r.abort(
          u instanceof b ? u : new ee(u instanceof Error ? u.message : u)
        );
      }
    };
    let o = t && setTimeout(() => {
      o = null, i(new b(`timeout of ${t}ms exceeded`, b.ETIMEDOUT));
    }, t);
    const a = () => {
      e && (o && clearTimeout(o), o = null, e.forEach((c) => {
        c.unsubscribe ? c.unsubscribe(i) : c.removeEventListener("abort", i);
      }), e = null);
    };
    e.forEach((c) => c.addEventListener("abort", i));
    const { signal: f } = r;
    return f.unsubscribe = () => l.asap(a), f;
  }
}, er = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, s;
  for (; r < n; )
    s = r + t, yield e.slice(r, s), r = s;
}, tr = async function* (e, t) {
  for await (const n of nr(e))
    yield* er(n, t);
}, nr = async function* (e) {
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
}, We = (e, t, n, r) => {
  const s = tr(e, t);
  let i = 0, o, a = (f) => {
    o || (o = !0, r && r(f));
  };
  return new ReadableStream(
    {
      async pull(f) {
        try {
          const { done: c, value: u } = await s.next();
          if (c) {
            a(), f.close();
            return;
          }
          let h = u.byteLength;
          if (n) {
            let g = i += h;
            n(g);
          }
          f.enqueue(new Uint8Array(u));
        } catch (c) {
          throw a(c), c;
        }
      },
      cancel(f) {
        return a(f), s.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, Je = 64 * 1024, { isFunction: se } = l, rr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(l.global), { ReadableStream: Ve, TextEncoder: Ke } = l.global, Ge = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, sr = (e) => {
  e = l.merge.call(
    {
      skipUndefined: !0
    },
    rr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, s = t ? se(t) : typeof fetch == "function", i = se(n), o = se(r);
  if (!s)
    return !1;
  const a = s && se(Ve), f = s && (typeof Ke == "function" ? /* @__PURE__ */ ((d) => (m) => d.encode(m))(new Ke()) : async (d) => new Uint8Array(await new n(d).arrayBuffer())), c = i && a && Ge(() => {
    let d = !1;
    const m = new n(T.origin, {
      body: new Ve(),
      method: "POST",
      get duplex() {
        return d = !0, "half";
      }
    }).headers.has("Content-Type");
    return d && !m;
  }), u = o && a && Ge(() => l.isReadableStream(new r("").body)), h = {
    stream: u && ((d) => d.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((d) => {
    !h[d] && (h[d] = (m, p) => {
      let S = m && m[d];
      if (S)
        return S.call(m);
      throw new b(
        `Response type '${d}' is not supported`,
        b.ERR_NOT_SUPPORT,
        p
      );
    });
  });
  const g = async (d) => {
    if (d == null)
      return 0;
    if (l.isBlob(d))
      return d.size;
    if (l.isSpecCompliantForm(d))
      return (await new n(T.origin, {
        method: "POST",
        body: d
      }).arrayBuffer()).byteLength;
    if (l.isArrayBufferView(d) || l.isArrayBuffer(d))
      return d.byteLength;
    if (l.isURLSearchParams(d) && (d = d + ""), l.isString(d))
      return (await f(d)).byteLength;
  }, A = async (d, m) => {
    const p = l.toFiniteNumber(d.getContentLength());
    return p ?? g(m);
  };
  return async (d) => {
    let {
      url: m,
      method: p,
      data: S,
      signal: P,
      cancelToken: O,
      timeout: C,
      onDownloadProgress: F,
      onUploadProgress: I,
      responseType: L,
      headers: he,
      withCredentials: te = "same-origin",
      fetchOptions: Pe
    } = gt(d), Le = t || fetch;
    L = L ? (L + "").toLowerCase() : "text";
    let ne = Zn(
      [P, O && O.toAbortSignal()],
      C
    ), V = null;
    const j = ne && ne.unsubscribe && (() => {
      ne.unsubscribe();
    });
    let De;
    try {
      if (I && c && p !== "get" && p !== "head" && (De = await A(he, S)) !== 0) {
        let v = new n(m, {
          method: "POST",
          body: S,
          duplex: "half"
        }), z;
        if (l.isFormData(S) && (z = v.headers.get("content-type")) && he.setContentType(z), v.body) {
          const [me, re] = Me(
            De,
            le(ze(I))
          );
          S = We(v.body, Je, me, re);
        }
      }
      l.isString(te) || (te = te ? "include" : "omit");
      const x = i && "credentials" in n.prototype, Fe = {
        ...Pe,
        signal: ne,
        method: p.toUpperCase(),
        headers: he.normalize().toJSON(),
        body: S,
        duplex: "half",
        credentials: x ? te : void 0
      };
      V = i && new n(m, Fe);
      let k = await (i ? Le(V, Pe) : Le(m, Fe));
      const Ue = u && (L === "stream" || L === "response");
      if (u && (F || Ue && j)) {
        const v = {};
        ["status", "statusText", "headers"].forEach((Be) => {
          v[Be] = k[Be];
        });
        const z = l.toFiniteNumber(k.headers.get("content-length")), [me, re] = F && Me(
          z,
          le(ze(F), !0)
        ) || [];
        k = new r(
          We(k.body, Je, me, () => {
            re && re(), j && j();
          }),
          v
        );
      }
      L = L || "text";
      let At = await h[l.findKey(h, L) || "text"](
        k,
        d
      );
      return !Ue && j && j(), await new Promise((v, z) => {
        bt(v, z, {
          data: At,
          headers: _.from(k.headers),
          status: k.status,
          statusText: k.statusText,
          config: d,
          request: V
        });
      });
    } catch (x) {
      throw j && j(), x && x.name === "TypeError" && /Load failed|fetch/i.test(x.message) ? Object.assign(
        new b(
          "Network Error",
          b.ERR_NETWORK,
          d,
          V,
          x && x.response
        ),
        {
          cause: x.cause || x
        }
      ) : b.from(x, x && x.code, d, V, x && x.response);
    }
  };
}, or = /* @__PURE__ */ new Map(), wt = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: s } = t, i = [r, s, n];
  let o = i.length, a = o, f, c, u = or;
  for (; a--; )
    f = i[a], c = u.get(f), c === void 0 && u.set(f, c = a ? /* @__PURE__ */ new Map() : sr(t)), u = c;
  return c;
};
wt();
const _e = {
  http: Sn,
  xhr: Yn,
  fetch: {
    get: wt
  }
};
l.forEach(_e, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Xe = (e) => `- ${e}`, ir = (e) => l.isFunction(e) || e === null || e === !1;
function ar(e, t) {
  e = l.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const i = {};
  for (let o = 0; o < n; o++) {
    r = e[o];
    let a;
    if (s = r, !ir(r) && (s = _e[(a = String(r)).toLowerCase()], s === void 0))
      throw new b(`Unknown adapter '${a}'`);
    if (s && (l.isFunction(s) || (s = s.get(t))))
      break;
    i[a || "#" + o] = s;
  }
  if (!s) {
    const o = Object.entries(i).map(
      ([f, c]) => `adapter ${f} ` + (c === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = n ? o.length > 1 ? `since :
` + o.map(Xe).join(`
`) : " " + Xe(o[0]) : "as no adapter specified";
    throw new b(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return s;
}
const Rt = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: ar,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: _e
};
function we(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ee(null, e);
}
function Qe(e) {
  return we(e), e.headers = _.from(e.headers), e.data = ge.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Rt.getAdapter(e.adapter || Z.adapter, e)(e).then(
    function(r) {
      return we(e), r.data = ge.call(e, e.transformResponse, r), r.headers = _.from(r.headers), r;
    },
    function(r) {
      return mt(r) || (we(e), r && r.response && (r.response.data = ge.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = _.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const Et = "1.13.6", pe = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  pe[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Ye = {};
pe.transitional = function(t, n, r) {
  function s(i, o) {
    return "[Axios v" + Et + "] Transitional option '" + i + "'" + o + (r ? ". " + r : "");
  }
  return (i, o, a) => {
    if (t === !1)
      throw new b(
        s(o, " has been removed" + (n ? " in " + n : "")),
        b.ERR_DEPRECATED
      );
    return n && !Ye[o] && (Ye[o] = !0, console.warn(
      s(
        o,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(i, o, a) : !0;
  };
};
pe.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function lr(e, t, n) {
  if (typeof e != "object")
    throw new b("options must be an object", b.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let s = r.length;
  for (; s-- > 0; ) {
    const i = r[s], o = t[i];
    if (o) {
      const a = e[i], f = a === void 0 || o(a, i, e);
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
const ae = {
  assertOptions: lr,
  validators: pe
}, D = ae.validators;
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
        let s = {};
        Error.captureStackTrace ? Error.captureStackTrace(s) : s = new Error();
        const i = s.stack ? s.stack.replace(/^.+\n/, "") : "";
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = M(this.defaults, n);
    const { transitional: r, paramsSerializer: s, headers: i } = n;
    r !== void 0 && ae.assertOptions(
      r,
      {
        silentJSONParsing: D.transitional(D.boolean),
        forcedJSONParsing: D.transitional(D.boolean),
        clarifyTimeoutError: D.transitional(D.boolean),
        legacyInterceptorReqResOrdering: D.transitional(D.boolean)
      },
      !1
    ), s != null && (l.isFunction(s) ? n.paramsSerializer = {
      serialize: s
    } : ae.assertOptions(
      s,
      {
        encode: D.function,
        serialize: D.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), ae.assertOptions(
      n,
      {
        baseUrl: D.spelling("baseURL"),
        withXsrfToken: D.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let o = i && l.merge(i.common, i[n.method]);
    i && l.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (d) => {
      delete i[d];
    }), n.headers = _.concat(o, i);
    const a = [];
    let f = !0;
    this.interceptors.request.forEach(function(m) {
      if (typeof m.runWhen == "function" && m.runWhen(n) === !1)
        return;
      f = f && m.synchronous;
      const p = n.transitional || xe;
      p && p.legacyInterceptorReqResOrdering ? a.unshift(m.fulfilled, m.rejected) : a.push(m.fulfilled, m.rejected);
    });
    const c = [];
    this.interceptors.response.forEach(function(m) {
      c.push(m.fulfilled, m.rejected);
    });
    let u, h = 0, g;
    if (!f) {
      const d = [Qe.bind(this), void 0];
      for (d.unshift(...a), d.push(...c), g = d.length, u = Promise.resolve(n); h < g; )
        u = u.then(d[h++], d[h++]);
      return u;
    }
    g = a.length;
    let A = n;
    for (; h < g; ) {
      const d = a[h++], m = a[h++];
      try {
        A = d(A);
      } catch (p) {
        m.call(this, p);
        break;
      }
    }
    try {
      u = Qe.call(this, A);
    } catch (d) {
      return Promise.reject(d);
    }
    for (h = 0, g = c.length; h < g; )
      u = u.then(c[h++], c[h++]);
    return u;
  }
  getUri(t) {
    t = M(this.defaults, t);
    const n = yt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return pt(n, t.params, t.paramsSerializer);
  }
};
l.forEach(["delete", "get", "head", "options"], function(t) {
  H.prototype[t] = function(n, r) {
    return this.request(
      M(r || {}, {
        method: t,
        url: n,
        data: (r || {}).data
      })
    );
  };
});
l.forEach(["post", "put", "patch"], function(t) {
  function n(r) {
    return function(i, o, a) {
      return this.request(
        M(a || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: i,
          data: o
        })
      );
    };
  }
  H.prototype[t] = n(), H.prototype[t + "Form"] = n(!0);
});
let cr = class St {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(i) {
      n = i;
    });
    const r = this;
    this.promise.then((s) => {
      if (!r._listeners) return;
      let i = r._listeners.length;
      for (; i-- > 0; )
        r._listeners[i](s);
      r._listeners = null;
    }), this.promise.then = (s) => {
      let i;
      const o = new Promise((a) => {
        r.subscribe(a), i = a;
      }).then(s);
      return o.cancel = function() {
        r.unsubscribe(i);
      }, o;
    }, t(function(i, o, a) {
      r.reason || (r.reason = new ee(i, o, a), n(r.reason));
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
      token: new St(function(s) {
        t = s;
      }),
      cancel: t
    };
  }
};
function ur(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function dr(e) {
  return l.isObject(e) && e.isAxiosError === !0;
}
const Ae = {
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
Object.entries(Ae).forEach(([e, t]) => {
  Ae[t] = e;
});
function Ot(e) {
  const t = new H(e), n = nt(H.prototype.request, t);
  return l.extend(n, H.prototype, t, { allOwnKeys: !0 }), l.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(s) {
    return Ot(M(e, s));
  }, n;
}
const E = Ot(Z);
E.Axios = H;
E.CanceledError = ee;
E.CancelToken = cr;
E.isCancel = mt;
E.VERSION = Et;
E.toFormData = fe;
E.AxiosError = b;
E.Cancel = E.CanceledError;
E.all = function(t) {
  return Promise.all(t);
};
E.spread = ur;
E.isAxiosError = dr;
E.mergeConfig = M;
E.AxiosHeaders = _;
E.formToJSON = (e) => ht(l.isHTMLForm(e) ? new FormData(e) : e);
E.getAdapter = Rt.getAdapter;
E.HttpStatusCode = Ae;
E.default = E;
const {
  Axios: Tr,
  AxiosError: Cr,
  CanceledError: xr,
  isCancel: Nr,
  CancelToken: _r,
  VERSION: Pr,
  all: Lr,
  Cancel: Dr,
  isAxiosError: Fr,
  spread: Ur,
  toFormData: Br,
  AxiosHeaders: kr,
  HttpStatusCode: vr,
  formToJSON: Ir,
  getAdapter: jr,
  mergeConfig: qr
} = E, $ = E.create({
  baseURL: "http://localhost:8080/api/v1",
  timeout: 3e4,
  headers: { "Content-Type": "application/json" }
});
$.interceptors.request.use((e) => {
  var t;
  try {
    const n = JSON.parse(localStorage.getItem("bpm-auth-storage") || "{}"), r = (t = n == null ? void 0 : n.state) == null ? void 0 : t.accessToken;
    r && (e.headers.Authorization = `Bearer ${r}`);
  } catch {
  }
  return e;
});
const fr = {
  // SLA definitions stored as rules
  listDefinitions: (e) => $.get("/rules", { params: { ...e, ruleType: "Rule-Obj-SLADefinition" } }),
  createDefinition: (e) => $.post("/rules", { ...e, ruleType: "Rule-Obj-SLADefinition" }),
  // SLA runtime instances
  listInstances: (e) => $.get("/sla", { params: e }),
  getStatus: (e) => $.get(`/sla/${e}/status`),
  getDashboard: () => $.get("/sla/dashboard")
}, Ze = { ACTIVE: "#22c55e", PAUSED: "#f59e0b", COMPLETED: "#6366f1", BREACHED: "#ef4444" }, B = {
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
function pr() {
  const [e, t] = G([]), [n, r] = G(!0), [s, i] = G(null), o = tt();
  return Ct(() => {
    fr.listDefinitions().then((a) => {
      var f;
      return t(((f = a.data) == null ? void 0 : f.content) || a.data || []);
    }).catch((a) => i(a.message)).finally(() => r(!1));
  }, []), /* @__PURE__ */ R("div", { style: B.page, children: [
    /* @__PURE__ */ R("div", { style: B.header, children: [
      /* @__PURE__ */ y("h1", { style: B.title, children: "⏱ SLA Definitions" }),
      /* @__PURE__ */ y("button", { style: B.btn, children: "+ New SLA" })
    ] }),
    n && /* @__PURE__ */ y("p", { style: B.muted, children: "Đang tải..." }),
    s && /* @__PURE__ */ R("p", { style: B.err, children: [
      "Lỗi: ",
      s
    ] }),
    /* @__PURE__ */ R("div", { children: [
      e.map((a) => /* @__PURE__ */ R("div", { style: B.card, onClick: () => o(`/studio/sla/${a.id}`), children: [
        /* @__PURE__ */ R("div", { children: [
          /* @__PURE__ */ y("div", { style: B.name, children: a.name || a.id }),
          /* @__PURE__ */ R("div", { style: B.meta, children: [
            "Goal: ",
            a.goalInterval || "—",
            " · Deadline: ",
            a.deadlineInterval || "—"
          ] })
        ] }),
        /* @__PURE__ */ y("span", { style: { padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700, background: `${Ze[a.status] || "#64748b"}20`, color: Ze[a.status] || "#64748b" }, children: a.status || "ACTIVE" })
      ] }, a.id)),
      !n && e.length === 0 && /* @__PURE__ */ y("p", { style: B.muted, children: "Chưa có SLA definition nào." })
    ] })
  ] });
}
const hr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pr
}, Symbol.toStringTag, { value: "Module" })), Re = [
  { key: "goal", label: "Goal", icon: "🎯", desc: "First escalation — notify assignee or increase urgency" },
  { key: "deadline", label: "Deadline", icon: "⏰", desc: "Critical threshold — reassign or escalate to manager" },
  { key: "passedDeadline", label: "Passed Deadline", icon: "🚨", desc: "Repeating escalation after deadline breach" }
], w = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  btnSecondary: { padding: "0.5rem 1.25rem", background: "#334155", border: "none", borderRadius: "0.5rem", color: "#f1f5f9", fontWeight: 600, cursor: "pointer" },
  timeline: { display: "flex", gap: "1.5rem", marginBottom: "2rem", position: "relative" },
  milestone: { flex: 1, background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.25rem", position: "relative" },
  milestoneActive: { borderColor: "#6366f1" },
  milestoneIcon: { fontSize: "1.5rem", marginBottom: "0.5rem" },
  milestoneLabel: { color: "#f1f5f9", fontWeight: 700, marginBottom: "0.25rem" },
  milestoneDesc: { color: "#64748b", fontSize: "0.8rem", marginBottom: "1rem" },
  connector: { position: "absolute", top: "50%", right: "-1rem", width: "1.5rem", height: "2px", background: "#334155" },
  box: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.25rem", marginBottom: "1rem" },
  label: { color: "#94a3b8", fontSize: "0.8rem", marginBottom: "0.5rem" },
  input: { width: "100%", padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem", boxSizing: "border-box", marginBottom: "0.75rem" },
  select: { width: "100%", padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem", boxSizing: "border-box", marginBottom: "0.75rem" },
  sectionTitle: { color: "#94a3b8", fontWeight: 700, fontSize: "0.9rem", marginBottom: "1rem" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "0.75rem" }
};
function mr() {
  var f;
  const { id: e } = _t(), t = tt(), [n, r] = G("goal"), [s, i] = G({
    goal: { interval: "4", unit: "hours", action: "NOTIFY", urgencyIncrease: 0 },
    deadline: { interval: "8", unit: "hours", action: "REASSIGN", urgencyIncrease: 10 },
    passedDeadline: { interval: "2", unit: "hours", action: "ESCALATE", repeatEnabled: !0 }
  }), o = (c, u, h) => {
    i((g) => ({ ...g, [c]: { ...g[c], [u]: h } }));
  }, a = s[n];
  return /* @__PURE__ */ R("div", { style: w.page, children: [
    /* @__PURE__ */ R("div", { style: w.header, children: [
      /* @__PURE__ */ R("h1", { style: w.title, children: [
        "⏱ SLA Designer — ",
        e === "new" ? "New SLA" : e
      ] }),
      /* @__PURE__ */ R("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ y("button", { style: w.btnSecondary, onClick: () => t("/studio/sla"), children: "Cancel" }),
        /* @__PURE__ */ y("button", { style: w.btn, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: w.timeline, children: Re.map((c, u) => /* @__PURE__ */ R("div", { style: { ...w.milestone, ...n === c.key ? w.milestoneActive : {}, cursor: "pointer" }, onClick: () => r(c.key), children: [
      /* @__PURE__ */ y("div", { style: w.milestoneIcon, children: c.icon }),
      /* @__PURE__ */ y("div", { style: w.milestoneLabel, children: c.label }),
      /* @__PURE__ */ y("div", { style: w.milestoneDesc, children: c.desc }),
      u < Re.length - 1 && /* @__PURE__ */ y("div", { style: w.connector })
    ] }, c.key)) }),
    /* @__PURE__ */ R("div", { style: w.box, children: [
      /* @__PURE__ */ R("div", { style: w.sectionTitle, children: [
        (f = Re.find((c) => c.key === n)) == null ? void 0 : f.label,
        " Configuration"
      ] }),
      /* @__PURE__ */ R("div", { style: w.grid, children: [
        /* @__PURE__ */ R("div", { children: [
          /* @__PURE__ */ y("div", { style: w.label, children: "Interval" }),
          /* @__PURE__ */ y("input", { style: w.input, type: "number", value: a.interval, onChange: (c) => o(n, "interval", c.target.value) })
        ] }),
        /* @__PURE__ */ R("div", { children: [
          /* @__PURE__ */ y("div", { style: w.label, children: "Unit" }),
          /* @__PURE__ */ R("select", { style: w.select, value: a.unit, onChange: (c) => o(n, "unit", c.target.value), children: [
            /* @__PURE__ */ y("option", { value: "minutes", children: "Minutes" }),
            /* @__PURE__ */ y("option", { value: "hours", children: "Hours" }),
            /* @__PURE__ */ y("option", { value: "days", children: "Days" })
          ] })
        ] }),
        /* @__PURE__ */ R("div", { children: [
          /* @__PURE__ */ y("div", { style: w.label, children: "Action" }),
          /* @__PURE__ */ R("select", { style: w.select, value: a.action, onChange: (c) => o(n, "action", c.target.value), children: [
            /* @__PURE__ */ y("option", { value: "NOTIFY", children: "Notify" }),
            /* @__PURE__ */ y("option", { value: "REASSIGN", children: "Reassign" }),
            /* @__PURE__ */ y("option", { value: "ESCALATE", children: "Escalate" })
          ] })
        ] }),
        /* @__PURE__ */ R("div", { children: [
          /* @__PURE__ */ y("div", { style: w.label, children: "Urgency Increase" }),
          /* @__PURE__ */ y("input", { style: w.input, type: "number", value: a.urgencyIncrease, onChange: (c) => o(n, "urgencyIncrease", Number(c.target.value)) })
        ] })
      ] }),
      n === "passedDeadline" && /* @__PURE__ */ y("div", { style: { marginTop: "0.5rem" }, children: /* @__PURE__ */ R("label", { style: { color: "#94a3b8", fontSize: "0.85rem", display: "flex", alignItems: "center", gap: "0.5rem" }, children: [
        /* @__PURE__ */ y("input", { type: "checkbox", checked: a.repeatEnabled, onChange: (c) => o("passedDeadline", "repeatEnabled", c.target.checked) }),
        "Repeat escalation at this interval"
      ] }) })
    ] })
  ] });
}
const br = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mr
}, Symbol.toStringTag, { value: "Module" }));
export {
  Er as default,
  Rr as navItems,
  Dt as routes
};
