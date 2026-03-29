import { jsx as g, jsxs as S } from "react/jsx-runtime";
import { lazy as Ze, Suspense as Tt, useState as j, useEffect as At } from "react";
import { Routes as xt, Route as Ct, useNavigate as et, useParams as Nt } from "react-router-dom";
const _t = Ze(() => Promise.resolve().then(() => pr)), Pt = Ze(() => Promise.resolve().then(() => gr)), Bt = [
  { path: "/studio/reports", element: /* @__PURE__ */ g(_t, {}) },
  { path: "/studio/reports/:id", element: /* @__PURE__ */ g(Pt, {}) }
], Er = [
  { label: "Reports", path: "/studio/reports", icon: "📊" }
];
function Or() {
  return /* @__PURE__ */ g(Tt, { fallback: /* @__PURE__ */ g("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Reports..." }), children: /* @__PURE__ */ g(xt, { children: Bt.map((e) => /* @__PURE__ */ g(Ct, { path: e.path.replace("/studio/reports", ""), element: e.element }, e.path)) }) });
}
function tt(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Dt } = Object.prototype, { getPrototypeOf: Te } = Object, { iterator: ce, toStringTag: nt } = Symbol, ue = /* @__PURE__ */ ((e) => (t) => {
  const n = Dt.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), U = (e) => (e = e.toLowerCase(), (t) => ue(t) === e), de = (e) => (t) => typeof t === e, { isArray: V } = Array, J = de("undefined");
function G(e) {
  return e !== null && !J(e) && e.constructor !== null && !J(e.constructor) && N(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const rt = U("ArrayBuffer");
function Ft(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && rt(e.buffer), t;
}
const Ut = de("string"), N = de("function"), st = de("number"), Y = (e) => e !== null && typeof e == "object", Lt = (e) => e === !0 || e === !1, oe = (e) => {
  if (ue(e) !== "object")
    return !1;
  const t = Te(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(nt in e) && !(ce in e);
}, kt = (e) => {
  if (!Y(e) || G(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, vt = U("Date"), jt = U("File"), It = (e) => !!(e && typeof e.uri < "u"), qt = (e) => e && typeof e.getParts < "u", Mt = U("Blob"), zt = U("FileList"), Ht = (e) => Y(e) && N(e.pipe);
function $t() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Le = $t(), ke = typeof Le.FormData < "u" ? Le.FormData : void 0, Wt = (e) => {
  let t;
  return e && (ke && e instanceof ke || N(e.append) && ((t = ue(e)) === "formdata" || // detect form-data instance
  t === "object" && N(e.toString) && e.toString() === "[object FormData]"));
}, Jt = U("URLSearchParams"), [Vt, Kt, Xt, Gt] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(U), Yt = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Q(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, s;
  if (typeof e != "object" && (e = [e]), V(e))
    for (r = 0, s = e.length; r < s; r++)
      t.call(null, e[r], r, e);
  else {
    if (G(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let l;
    for (r = 0; r < i; r++)
      l = o[r], t.call(null, e[l], l, e);
  }
}
function ot(e, t) {
  if (G(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, s;
  for (; r-- > 0; )
    if (s = n[r], t === s.toLowerCase())
      return s;
  return null;
}
const M = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, it = (e) => !J(e) && e !== M;
function we() {
  const { caseless: e, skipUndefined: t } = it(this) && this || {}, n = {}, r = (s, o) => {
    if (o === "__proto__" || o === "constructor" || o === "prototype")
      return;
    const i = e && ot(n, o) || o;
    oe(n[i]) && oe(s) ? n[i] = we(n[i], s) : oe(s) ? n[i] = we({}, s) : V(s) ? n[i] = s.slice() : (!t || !J(s)) && (n[i] = s);
  };
  for (let s = 0, o = arguments.length; s < o; s++)
    arguments[s] && Q(arguments[s], r);
  return n;
}
const Qt = (e, t, n, { allOwnKeys: r } = {}) => (Q(
  t,
  (s, o) => {
    n && N(s) ? Object.defineProperty(e, o, {
      value: tt(s, n),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(e, o, {
      value: s,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: r }
), e), Zt = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), en = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, tn = (e, t, n, r) => {
  let s, o, i;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), o = s.length; o-- > 0; )
      i = s[o], (!r || r(i, e, t)) && !l[i] && (t[i] = e[i], l[i] = !0);
    e = n !== !1 && Te(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, nn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, rn = (e) => {
  if (!e) return null;
  if (V(e)) return e;
  let t = e.length;
  if (!st(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, sn = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Te(Uint8Array)), on = (e, t) => {
  const r = (e && e[ce]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const o = s.value;
    t.call(e, o[0], o[1]);
  }
}, an = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, ln = U("HTMLFormElement"), cn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), ve = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), un = U("RegExp"), at = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Q(n, (s, o) => {
    let i;
    (i = t(s, o, e)) !== !1 && (r[o] = i || s);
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
  const n = {}, r = (s) => {
    s.forEach((o) => {
      n[o] = !0;
    });
  };
  return V(e) ? r(e) : r(String(e).split(t)), n;
}, pn = () => {
}, hn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function mn(e) {
  return !!(e && N(e.append) && e[nt] === "FormData" && e[ce]);
}
const bn = (e) => {
  const t = new Array(10), n = (r, s) => {
    if (Y(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (G(r))
        return r;
      if (!("toJSON" in r)) {
        t[s] = r;
        const o = V(r) ? [] : {};
        return Q(r, (i, l) => {
          const f = n(i, s + 1);
          !J(f) && (o[l] = f);
        }), t[s] = void 0, o;
      }
    }
    return r;
  };
  return n(e, 0);
}, yn = U("AsyncFunction"), gn = (e) => e && (Y(e) || N(e)) && N(e.then) && N(e.catch), lt = ((e, t) => e ? setImmediate : t ? ((n, r) => (M.addEventListener(
  "message",
  ({ source: s, data: o }) => {
    s === M && o === n && r.length && r.shift()();
  },
  !1
), (s) => {
  r.push(s), M.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", N(M.postMessage)), Rn = typeof queueMicrotask < "u" ? queueMicrotask.bind(M) : typeof process < "u" && process.nextTick || lt, wn = (e) => e != null && N(e[ce]), a = {
  isArray: V,
  isArrayBuffer: rt,
  isBuffer: G,
  isFormData: Wt,
  isArrayBufferView: Ft,
  isString: Ut,
  isNumber: st,
  isBoolean: Lt,
  isObject: Y,
  isPlainObject: oe,
  isEmptyObject: kt,
  isReadableStream: Vt,
  isRequest: Kt,
  isResponse: Xt,
  isHeaders: Gt,
  isUndefined: J,
  isDate: vt,
  isFile: jt,
  isReactNativeBlob: It,
  isReactNative: qt,
  isBlob: Mt,
  isRegExp: un,
  isFunction: N,
  isStream: Ht,
  isURLSearchParams: Jt,
  isTypedArray: sn,
  isFileList: zt,
  forEach: Q,
  merge: we,
  extend: Qt,
  trim: Yt,
  stripBOM: Zt,
  inherits: en,
  toFlatObject: tn,
  kindOf: ue,
  kindOfTest: U,
  endsWith: nn,
  toArray: rn,
  forEachEntry: on,
  matchAll: an,
  isHTMLForm: ln,
  hasOwnProperty: ve,
  hasOwnProp: ve,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: at,
  freezeMethods: dn,
  toObjectSet: fn,
  toCamelCase: cn,
  noop: pn,
  toFiniteNumber: hn,
  findKey: ot,
  global: M,
  isContextDefined: it,
  isSpecCompliantForm: mn,
  toJSONObject: bn,
  isAsyncFn: yn,
  isThenable: gn,
  setImmediate: lt,
  asap: Rn,
  isIterable: wn
};
let y = class ct extends Error {
  static from(t, n, r, s, o, i) {
    const l = new ct(t.message, n || t.code, r, s, o);
    return l.cause = t, l.name = t.name, t.status != null && l.status == null && (l.status = t.status), i && Object.assign(l, i), l;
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
  constructor(t, n, r, s, o) {
    super(t), Object.defineProperty(this, "message", {
      value: t,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, n && (this.code = n), r && (this.config = r), s && (this.request = s), o && (this.response = o, this.status = o.status);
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
      config: a.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
};
y.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
y.ERR_BAD_OPTION = "ERR_BAD_OPTION";
y.ECONNABORTED = "ECONNABORTED";
y.ETIMEDOUT = "ETIMEDOUT";
y.ERR_NETWORK = "ERR_NETWORK";
y.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
y.ERR_DEPRECATED = "ERR_DEPRECATED";
y.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
y.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
y.ERR_CANCELED = "ERR_CANCELED";
y.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
y.ERR_INVALID_URL = "ERR_INVALID_URL";
const Sn = null;
function Se(e) {
  return a.isPlainObject(e) || a.isArray(e);
}
function ut(e) {
  return a.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function be(e, t, n) {
  return e ? e.concat(t).map(function(s, o) {
    return s = ut(s), !n && o ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function En(e) {
  return a.isArray(e) && !e.some(Se);
}
const On = a.toFlatObject(a, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function fe(e, t, n) {
  if (!a.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), n = a.toFlatObject(
    n,
    {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    },
    !1,
    function(h, p) {
      return !a.isUndefined(p[h]);
    }
  );
  const r = n.metaTokens, s = n.visitor || u, o = n.dots, i = n.indexes, f = (n.Blob || typeof Blob < "u" && Blob) && a.isSpecCompliantForm(t);
  if (!a.isFunction(s))
    throw new TypeError("visitor must be a function");
  function d(c) {
    if (c === null) return "";
    if (a.isDate(c))
      return c.toISOString();
    if (a.isBoolean(c))
      return c.toString();
    if (!f && a.isBlob(c))
      throw new y("Blob is not supported. Use a Buffer instead.");
    return a.isArrayBuffer(c) || a.isTypedArray(c) ? f && typeof Blob == "function" ? new Blob([c]) : Buffer.from(c) : c;
  }
  function u(c, h, p) {
    let O = c;
    if (a.isReactNative(t) && a.isReactNativeBlob(c))
      return t.append(be(p, h, o), d(c)), !1;
    if (c && !p && typeof c == "object") {
      if (a.endsWith(h, "{}"))
        h = r ? h : h.slice(0, -2), c = JSON.stringify(c);
      else if (a.isArray(c) && En(c) || (a.isFileList(c) || a.endsWith(h, "[]")) && (O = a.toArray(c)))
        return h = ut(h), O.forEach(function(T, x) {
          !(a.isUndefined(T) || T === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? be([h], x, o) : i === null ? h : h + "[]",
            d(T)
          );
        }), !1;
    }
    return Se(c) ? !0 : (t.append(be(p, h, o), d(c)), !1);
  }
  const m = [], w = Object.assign(On, {
    defaultVisitor: u,
    convertValue: d,
    isVisitable: Se
  });
  function b(c, h) {
    if (!a.isUndefined(c)) {
      if (m.indexOf(c) !== -1)
        throw Error("Circular reference detected in " + h.join("."));
      m.push(c), a.forEach(c, function(O, P) {
        (!(a.isUndefined(O) || O === null) && s.call(t, O, a.isString(P) ? P.trim() : P, h, w)) === !0 && b(O, h ? h.concat(P) : [P]);
      }), m.pop();
    }
  }
  if (!a.isObject(e))
    throw new TypeError("data must be an object");
  return b(e), t;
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
function Ae(e, t) {
  this._pairs = [], e && fe(e, this, t);
}
const dt = Ae.prototype;
dt.append = function(t, n) {
  this._pairs.push([t, n]);
};
dt.toString = function(t) {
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
function ft(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || Tn, s = a.isFunction(n) ? {
    serialize: n
  } : n, o = s && s.serialize;
  let i;
  if (o ? i = o(t, s) : i = a.isURLSearchParams(t) ? t.toString() : new Ae(t, s).toString(r), i) {
    const l = e.indexOf("#");
    l !== -1 && (e = e.slice(0, l)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class Ie {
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
    a.forEach(this.handlers, function(r) {
      r !== null && t(r);
    });
  }
}
const xe = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, An = typeof URLSearchParams < "u" ? URLSearchParams : Ae, xn = typeof FormData < "u" ? FormData : null, Cn = typeof Blob < "u" ? Blob : null, Nn = {
  isBrowser: !0,
  classes: {
    URLSearchParams: An,
    FormData: xn,
    Blob: Cn
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Ce = typeof window < "u" && typeof document < "u", Ee = typeof navigator == "object" && navigator || void 0, _n = Ce && (!Ee || ["ReactNative", "NativeScript", "NS"].indexOf(Ee.product) < 0), Pn = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Bn = Ce && window.location.href || "http://localhost", Dn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Ce,
  hasStandardBrowserEnv: _n,
  hasStandardBrowserWebWorkerEnv: Pn,
  navigator: Ee,
  origin: Bn
}, Symbol.toStringTag, { value: "Module" })), A = {
  ...Dn,
  ...Nn
};
function Fn(e, t) {
  return fe(e, new A.classes.URLSearchParams(), {
    visitor: function(n, r, s, o) {
      return A.isNode && a.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Un(e) {
  return a.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function Ln(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const s = n.length;
  let o;
  for (r = 0; r < s; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function pt(e) {
  function t(n, r, s, o) {
    let i = n[o++];
    if (i === "__proto__") return !0;
    const l = Number.isFinite(+i), f = o >= n.length;
    return i = !i && a.isArray(s) ? s.length : i, f ? (a.hasOwnProp(s, i) ? s[i] = [s[i], r] : s[i] = r, !l) : ((!s[i] || !a.isObject(s[i])) && (s[i] = []), t(n, r, s[i], o) && a.isArray(s[i]) && (s[i] = Ln(s[i])), !l);
  }
  if (a.isFormData(e) && a.isFunction(e.entries)) {
    const n = {};
    return a.forEachEntry(e, (r, s) => {
      t(Un(r), s, n, 0);
    }), n;
  }
  return null;
}
function kn(e, t, n) {
  if (a.isString(e))
    try {
      return (t || JSON.parse)(e), a.trim(e);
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
      const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, o = a.isObject(t);
      if (o && a.isHTMLForm(t) && (t = new FormData(t)), a.isFormData(t))
        return s ? JSON.stringify(pt(t)) : t;
      if (a.isArrayBuffer(t) || a.isBuffer(t) || a.isStream(t) || a.isFile(t) || a.isBlob(t) || a.isReadableStream(t))
        return t;
      if (a.isArrayBufferView(t))
        return t.buffer;
      if (a.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let l;
      if (o) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Fn(t, this.formSerializer).toString();
        if ((l = a.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return fe(
            l ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return o || s ? (n.setContentType("application/json", !1), kn(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || Z.transitional, r = n && n.forcedJSONParsing, s = this.responseType === "json";
      if (a.isResponse(t) || a.isReadableStream(t))
        return t;
      if (t && a.isString(t) && (r && !this.responseType || s)) {
        const i = !(n && n.silentJSONParsing) && s;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (l) {
          if (i)
            throw l.name === "SyntaxError" ? y.from(l, y.ERR_BAD_RESPONSE, this, null, this.response) : l;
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
a.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  Z.headers[e] = {};
});
const vn = a.toObjectSet([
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
`).forEach(function(i) {
    s = i.indexOf(":"), n = i.substring(0, s).trim().toLowerCase(), r = i.substring(s + 1).trim(), !(!n || t[n] && vn[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, qe = Symbol("internals");
function X(e) {
  return e && String(e).trim().toLowerCase();
}
function ie(e) {
  return e === !1 || e == null ? e : a.isArray(e) ? e.map(ie) : String(e);
}
function In(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const qn = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function ye(e, t, n, r, s) {
  if (a.isFunction(r))
    return r.call(this, t, n);
  if (s && (t = n), !!a.isString(t)) {
    if (a.isString(r))
      return t.indexOf(r) !== -1;
    if (a.isRegExp(r))
      return r.test(t);
  }
}
function Mn(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function zn(e, t) {
  const n = a.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function(s, o, i) {
        return this[r].call(this, t, s, o, i);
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
    function o(l, f, d) {
      const u = X(f);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const m = a.findKey(s, u);
      (!m || s[m] === void 0 || d === !0 || d === void 0 && s[m] !== !1) && (s[m || f] = ie(l));
    }
    const i = (l, f) => a.forEach(l, (d, u) => o(d, u, f));
    if (a.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (a.isString(t) && (t = t.trim()) && !qn(t))
      i(jn(t), n);
    else if (a.isObject(t) && a.isIterable(t)) {
      let l = {}, f, d;
      for (const u of t) {
        if (!a.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        l[d = u[0]] = (f = l[d]) ? a.isArray(f) ? [...f, u[1]] : [f, u[1]] : u[1];
      }
      i(l, n);
    } else
      t != null && o(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = X(t), t) {
      const r = a.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n)
          return s;
        if (n === !0)
          return In(s);
        if (a.isFunction(n))
          return n.call(this, s, r);
        if (a.isRegExp(n))
          return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = X(t), t) {
      const r = a.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || ye(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let s = !1;
    function o(i) {
      if (i = X(i), i) {
        const l = a.findKey(r, i);
        l && (!n || ye(r, r[l], l, n)) && (delete r[l], s = !0);
      }
    }
    return a.isArray(t) ? t.forEach(o) : o(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || ye(this, this[o], o, t, !0)) && (delete this[o], s = !0);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = {};
    return a.forEach(this, (s, o) => {
      const i = a.findKey(r, o);
      if (i) {
        n[i] = ie(s), delete n[o];
        return;
      }
      const l = t ? Mn(o) : String(o).trim();
      l !== o && delete n[o], n[l] = ie(s), r[l] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return a.forEach(this, (r, s) => {
      r != null && r !== !1 && (n[s] = t && a.isArray(r) ? r.join(", ") : r);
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
    const r = (this[qe] = this[qe] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function o(i) {
      const l = X(i);
      r[l] || (zn(s, i), r[l] = !0);
    }
    return a.isArray(t) ? t.forEach(o) : o(t), this;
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
a.reduceDescriptors(_.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
a.freezeMethods(_);
function ge(e, t) {
  const n = this || Z, r = t || n, s = _.from(r.headers);
  let o = r.data;
  return a.forEach(e, function(l) {
    o = l.call(n, o, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), o;
}
function ht(e) {
  return !!(e && e.__CANCEL__);
}
let ee = class extends y {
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
    super(t ?? "canceled", y.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function mt(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(
    new y(
      "Request failed with status code " + n.status,
      [y.ERR_BAD_REQUEST, y.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],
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
  let s = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const d = Date.now(), u = r[o];
    i || (i = d), n[s] = f, r[s] = d;
    let m = o, w = 0;
    for (; m !== s; )
      w += n[m++], m = m % e;
    if (s = (s + 1) % e, s === o && (o = (o + 1) % e), d - i < t)
      return;
    const b = u && d - u;
    return b ? Math.round(w * 1e3 / b) : void 0;
  };
}
function Wn(e, t) {
  let n = 0, r = 1e3 / t, s, o;
  const i = (d, u = Date.now()) => {
    n = u, s = null, o && (clearTimeout(o), o = null), e(...d);
  };
  return [(...d) => {
    const u = Date.now(), m = u - n;
    m >= r ? i(d, u) : (s = d, o || (o = setTimeout(() => {
      o = null, i(s);
    }, r - m)));
  }, () => s && i(s)];
}
const le = (e, t, n = 3) => {
  let r = 0;
  const s = $n(50, 250);
  return Wn((o) => {
    const i = o.loaded, l = o.lengthComputable ? o.total : void 0, f = i - r, d = s(f), u = i <= l;
    r = i;
    const m = {
      loaded: i,
      total: l,
      progress: l ? i / l : void 0,
      bytes: f,
      rate: d || void 0,
      estimated: d && l && u ? (l - i) / d : void 0,
      event: o,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(m);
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
}, ze = (e) => (...t) => a.asap(() => e(...t)), Jn = A.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, A.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(A.origin),
  A.navigator && /(msie|trident)/i.test(A.navigator.userAgent)
) : () => !0, Vn = A.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, s, o, i) {
      if (typeof document > "u") return;
      const l = [`${e}=${encodeURIComponent(t)}`];
      a.isNumber(n) && l.push(`expires=${new Date(n).toUTCString()}`), a.isString(r) && l.push(`path=${r}`), a.isString(s) && l.push(`domain=${s}`), o === !0 && l.push("secure"), a.isString(i) && l.push(`SameSite=${i}`), document.cookie = l.join("; ");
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
function Xn(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function bt(e, t, n) {
  let r = !Kn(t);
  return e && (r || n == !1) ? Xn(e, t) : t;
}
const He = (e) => e instanceof _ ? { ...e } : e;
function H(e, t) {
  t = t || {};
  const n = {};
  function r(d, u, m, w) {
    return a.isPlainObject(d) && a.isPlainObject(u) ? a.merge.call({ caseless: w }, d, u) : a.isPlainObject(u) ? a.merge({}, u) : a.isArray(u) ? u.slice() : u;
  }
  function s(d, u, m, w) {
    if (a.isUndefined(u)) {
      if (!a.isUndefined(d))
        return r(void 0, d, m, w);
    } else return r(d, u, m, w);
  }
  function o(d, u) {
    if (!a.isUndefined(u))
      return r(void 0, u);
  }
  function i(d, u) {
    if (a.isUndefined(u)) {
      if (!a.isUndefined(d))
        return r(void 0, d);
    } else return r(void 0, u);
  }
  function l(d, u, m) {
    if (m in t)
      return r(d, u);
    if (m in e)
      return r(void 0, d);
  }
  const f = {
    url: o,
    method: o,
    data: o,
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
    validateStatus: l,
    headers: (d, u, m) => s(He(d), He(u), m, !0)
  };
  return a.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const m = a.hasOwnProp(f, u) ? f[u] : s, w = m(e[u], t[u], u);
    a.isUndefined(w) && m !== l || (n[u] = w);
  }), n;
}
const yt = (e) => {
  const t = H({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: s, xsrfCookieName: o, headers: i, auth: l } = t;
  if (t.headers = i = _.from(i), t.url = ft(
    bt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), l && i.set(
    "Authorization",
    "Basic " + btoa(
      (l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : "")
    )
  ), a.isFormData(n)) {
    if (A.hasStandardBrowserEnv || A.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (a.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), d = ["content-type", "content-length"];
      Object.entries(f).forEach(([u, m]) => {
        d.includes(u.toLowerCase()) && i.set(u, m);
      });
    }
  }
  if (A.hasStandardBrowserEnv && (r && a.isFunction(r) && (r = r(t)), r || r !== !1 && Jn(t.url))) {
    const f = s && o && Vn.read(o);
    f && i.set(s, f);
  }
  return t;
}, Gn = typeof XMLHttpRequest < "u", Yn = Gn && function(e) {
  return new Promise(function(n, r) {
    const s = yt(e);
    let o = s.data;
    const i = _.from(s.headers).normalize();
    let { responseType: l, onUploadProgress: f, onDownloadProgress: d } = s, u, m, w, b, c;
    function h() {
      b && b(), c && c(), s.cancelToken && s.cancelToken.unsubscribe(u), s.signal && s.signal.removeEventListener("abort", u);
    }
    let p = new XMLHttpRequest();
    p.open(s.method.toUpperCase(), s.url, !0), p.timeout = s.timeout;
    function O() {
      if (!p)
        return;
      const T = _.from(
        "getAllResponseHeaders" in p && p.getAllResponseHeaders()
      ), F = {
        data: !l || l === "text" || l === "json" ? p.responseText : p.response,
        status: p.status,
        statusText: p.statusText,
        headers: T,
        config: e,
        request: p
      };
      mt(
        function(B) {
          n(B), h();
        },
        function(B) {
          r(B), h();
        },
        F
      ), p = null;
    }
    "onloadend" in p ? p.onloadend = O : p.onreadystatechange = function() {
      !p || p.readyState !== 4 || p.status === 0 && !(p.responseURL && p.responseURL.indexOf("file:") === 0) || setTimeout(O);
    }, p.onabort = function() {
      p && (r(new y("Request aborted", y.ECONNABORTED, e, p)), p = null);
    }, p.onerror = function(x) {
      const F = x && x.message ? x.message : "Network Error", I = new y(F, y.ERR_NETWORK, e, p);
      I.event = x || null, r(I), p = null;
    }, p.ontimeout = function() {
      let x = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
      const F = s.transitional || xe;
      s.timeoutErrorMessage && (x = s.timeoutErrorMessage), r(
        new y(
          x,
          F.clarifyTimeoutError ? y.ETIMEDOUT : y.ECONNABORTED,
          e,
          p
        )
      ), p = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in p && a.forEach(i.toJSON(), function(x, F) {
      p.setRequestHeader(F, x);
    }), a.isUndefined(s.withCredentials) || (p.withCredentials = !!s.withCredentials), l && l !== "json" && (p.responseType = s.responseType), d && ([w, c] = le(d, !0), p.addEventListener("progress", w)), f && p.upload && ([m, b] = le(f), p.upload.addEventListener("progress", m), p.upload.addEventListener("loadend", b)), (s.cancelToken || s.signal) && (u = (T) => {
      p && (r(!T || T.type ? new ee(null, e, p) : T), p.abort(), p = null);
    }, s.cancelToken && s.cancelToken.subscribe(u), s.signal && (s.signal.aborted ? u() : s.signal.addEventListener("abort", u)));
    const P = Hn(s.url);
    if (P && A.protocols.indexOf(P) === -1) {
      r(
        new y(
          "Unsupported protocol " + P + ":",
          y.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    p.send(o || null);
  });
}, Qn = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), s;
    const o = function(d) {
      if (!s) {
        s = !0, l();
        const u = d instanceof Error ? d : this.reason;
        r.abort(
          u instanceof y ? u : new ee(u instanceof Error ? u.message : u)
        );
      }
    };
    let i = t && setTimeout(() => {
      i = null, o(new y(`timeout of ${t}ms exceeded`, y.ETIMEDOUT));
    }, t);
    const l = () => {
      e && (i && clearTimeout(i), i = null, e.forEach((d) => {
        d.unsubscribe ? d.unsubscribe(o) : d.removeEventListener("abort", o);
      }), e = null);
    };
    e.forEach((d) => d.addEventListener("abort", o));
    const { signal: f } = r;
    return f.unsubscribe = () => a.asap(l), f;
  }
}, Zn = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, s;
  for (; r < n; )
    s = r + t, yield e.slice(r, s), r = s;
}, er = async function* (e, t) {
  for await (const n of tr(e))
    yield* Zn(n, t);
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
}, $e = (e, t, n, r) => {
  const s = er(e, t);
  let o = 0, i, l = (f) => {
    i || (i = !0, r && r(f));
  };
  return new ReadableStream(
    {
      async pull(f) {
        try {
          const { done: d, value: u } = await s.next();
          if (d) {
            l(), f.close();
            return;
          }
          let m = u.byteLength;
          if (n) {
            let w = o += m;
            n(w);
          }
          f.enqueue(new Uint8Array(u));
        } catch (d) {
          throw l(d), d;
        }
      },
      cancel(f) {
        return l(f), s.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, We = 64 * 1024, { isFunction: se } = a, nr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(a.global), { ReadableStream: Je, TextEncoder: Ve } = a.global, Ke = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, rr = (e) => {
  e = a.merge.call(
    {
      skipUndefined: !0
    },
    nr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, s = t ? se(t) : typeof fetch == "function", o = se(n), i = se(r);
  if (!s)
    return !1;
  const l = s && se(Je), f = s && (typeof Ve == "function" ? /* @__PURE__ */ ((c) => (h) => c.encode(h))(new Ve()) : async (c) => new Uint8Array(await new n(c).arrayBuffer())), d = o && l && Ke(() => {
    let c = !1;
    const h = new n(A.origin, {
      body: new Je(),
      method: "POST",
      get duplex() {
        return c = !0, "half";
      }
    }).headers.has("Content-Type");
    return c && !h;
  }), u = i && l && Ke(() => a.isReadableStream(new r("").body)), m = {
    stream: u && ((c) => c.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((c) => {
    !m[c] && (m[c] = (h, p) => {
      let O = h && h[c];
      if (O)
        return O.call(h);
      throw new y(
        `Response type '${c}' is not supported`,
        y.ERR_NOT_SUPPORT,
        p
      );
    });
  });
  const w = async (c) => {
    if (c == null)
      return 0;
    if (a.isBlob(c))
      return c.size;
    if (a.isSpecCompliantForm(c))
      return (await new n(A.origin, {
        method: "POST",
        body: c
      }).arrayBuffer()).byteLength;
    if (a.isArrayBufferView(c) || a.isArrayBuffer(c))
      return c.byteLength;
    if (a.isURLSearchParams(c) && (c = c + ""), a.isString(c))
      return (await f(c)).byteLength;
  }, b = async (c, h) => {
    const p = a.toFiniteNumber(c.getContentLength());
    return p ?? w(h);
  };
  return async (c) => {
    let {
      url: h,
      method: p,
      data: O,
      signal: P,
      cancelToken: T,
      timeout: x,
      onDownloadProgress: F,
      onUploadProgress: I,
      responseType: B,
      headers: he,
      withCredentials: te = "same-origin",
      fetchOptions: _e
    } = yt(c), Pe = t || fetch;
    B = B ? (B + "").toLowerCase() : "text";
    let ne = Qn(
      [P, T && T.toAbortSignal()],
      x
    ), K = null;
    const q = ne && ne.unsubscribe && (() => {
      ne.unsubscribe();
    });
    let Be;
    try {
      if (I && d && p !== "get" && p !== "head" && (Be = await b(he, O)) !== 0) {
        let k = new n(h, {
          method: "POST",
          body: O,
          duplex: "half"
        }), $;
        if (a.isFormData(O) && ($ = k.headers.get("content-type")) && he.setContentType($), k.body) {
          const [me, re] = Me(
            Be,
            le(ze(I))
          );
          O = $e(k.body, We, me, re);
        }
      }
      a.isString(te) || (te = te ? "include" : "omit");
      const C = o && "credentials" in n.prototype, De = {
        ..._e,
        signal: ne,
        method: p.toUpperCase(),
        headers: he.normalize().toJSON(),
        body: O,
        duplex: "half",
        credentials: C ? te : void 0
      };
      K = o && new n(h, De);
      let L = await (o ? Pe(K, _e) : Pe(h, De));
      const Fe = u && (B === "stream" || B === "response");
      if (u && (F || Fe && q)) {
        const k = {};
        ["status", "statusText", "headers"].forEach((Ue) => {
          k[Ue] = L[Ue];
        });
        const $ = a.toFiniteNumber(L.headers.get("content-length")), [me, re] = F && Me(
          $,
          le(ze(F), !0)
        ) || [];
        L = new r(
          $e(L.body, We, me, () => {
            re && re(), q && q();
          }),
          k
        );
      }
      B = B || "text";
      let Ot = await m[a.findKey(m, B) || "text"](
        L,
        c
      );
      return !Fe && q && q(), await new Promise((k, $) => {
        mt(k, $, {
          data: Ot,
          headers: _.from(L.headers),
          status: L.status,
          statusText: L.statusText,
          config: c,
          request: K
        });
      });
    } catch (C) {
      throw q && q(), C && C.name === "TypeError" && /Load failed|fetch/i.test(C.message) ? Object.assign(
        new y(
          "Network Error",
          y.ERR_NETWORK,
          c,
          K,
          C && C.response
        ),
        {
          cause: C.cause || C
        }
      ) : y.from(C, C && C.code, c, K, C && C.response);
    }
  };
}, sr = /* @__PURE__ */ new Map(), gt = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: s } = t, o = [r, s, n];
  let i = o.length, l = i, f, d, u = sr;
  for (; l--; )
    f = o[l], d = u.get(f), d === void 0 && u.set(f, d = l ? /* @__PURE__ */ new Map() : rr(t)), u = d;
  return d;
};
gt();
const Ne = {
  http: Sn,
  xhr: Yn,
  fetch: {
    get: gt
  }
};
a.forEach(Ne, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Xe = (e) => `- ${e}`, or = (e) => a.isFunction(e) || e === null || e === !1;
function ir(e, t) {
  e = a.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let l;
    if (s = r, !or(r) && (s = Ne[(l = String(r)).toLowerCase()], s === void 0))
      throw new y(`Unknown adapter '${l}'`);
    if (s && (a.isFunction(s) || (s = s.get(t))))
      break;
    o[l || "#" + i] = s;
  }
  if (!s) {
    const i = Object.entries(o).map(
      ([f, d]) => `adapter ${f} ` + (d === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let l = n ? i.length > 1 ? `since :
` + i.map(Xe).join(`
`) : " " + Xe(i[0]) : "as no adapter specified";
    throw new y(
      "There is no suitable adapter to dispatch the request " + l,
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
  getAdapter: ir,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Ne
};
function Re(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ee(null, e);
}
function Ge(e) {
  return Re(e), e.headers = _.from(e.headers), e.data = ge.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Rt.getAdapter(e.adapter || Z.adapter, e)(e).then(
    function(r) {
      return Re(e), r.data = ge.call(e, e.transformResponse, r), r.headers = _.from(r.headers), r;
    },
    function(r) {
      return ht(r) || (Re(e), r && r.response && (r.response.data = ge.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = _.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const wt = "1.13.6", pe = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  pe[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Ye = {};
pe.transitional = function(t, n, r) {
  function s(o, i) {
    return "[Axios v" + wt + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, l) => {
    if (t === !1)
      throw new y(
        s(i, " has been removed" + (n ? " in " + n : "")),
        y.ERR_DEPRECATED
      );
    return n && !Ye[i] && (Ye[i] = !0, console.warn(
      s(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, l) : !0;
  };
};
pe.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function ar(e, t, n) {
  if (typeof e != "object")
    throw new y("options must be an object", y.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let s = r.length;
  for (; s-- > 0; ) {
    const o = r[s], i = t[o];
    if (i) {
      const l = e[o], f = l === void 0 || i(l, o, e);
      if (f !== !0)
        throw new y(
          "option " + o + " must be " + f,
          y.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new y("Unknown option " + o, y.ERR_BAD_OPTION);
  }
}
const ae = {
  assertOptions: ar,
  validators: pe
}, D = ae.validators;
let z = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Ie(),
      response: new Ie()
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
        const o = s.stack ? s.stack.replace(/^.+\n/, "") : "";
        try {
          r.stack ? o && !String(r.stack).endsWith(o.replace(/^.+\n.+\n/, "")) && (r.stack += `
` + o) : r.stack = o;
        } catch {
        }
      }
      throw r;
    }
  }
  _request(t, n) {
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = H(this.defaults, n);
    const { transitional: r, paramsSerializer: s, headers: o } = n;
    r !== void 0 && ae.assertOptions(
      r,
      {
        silentJSONParsing: D.transitional(D.boolean),
        forcedJSONParsing: D.transitional(D.boolean),
        clarifyTimeoutError: D.transitional(D.boolean),
        legacyInterceptorReqResOrdering: D.transitional(D.boolean)
      },
      !1
    ), s != null && (a.isFunction(s) ? n.paramsSerializer = {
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
    let i = o && a.merge(o.common, o[n.method]);
    o && a.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (c) => {
      delete o[c];
    }), n.headers = _.concat(i, o);
    const l = [];
    let f = !0;
    this.interceptors.request.forEach(function(h) {
      if (typeof h.runWhen == "function" && h.runWhen(n) === !1)
        return;
      f = f && h.synchronous;
      const p = n.transitional || xe;
      p && p.legacyInterceptorReqResOrdering ? l.unshift(h.fulfilled, h.rejected) : l.push(h.fulfilled, h.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(h) {
      d.push(h.fulfilled, h.rejected);
    });
    let u, m = 0, w;
    if (!f) {
      const c = [Ge.bind(this), void 0];
      for (c.unshift(...l), c.push(...d), w = c.length, u = Promise.resolve(n); m < w; )
        u = u.then(c[m++], c[m++]);
      return u;
    }
    w = l.length;
    let b = n;
    for (; m < w; ) {
      const c = l[m++], h = l[m++];
      try {
        b = c(b);
      } catch (p) {
        h.call(this, p);
        break;
      }
    }
    try {
      u = Ge.call(this, b);
    } catch (c) {
      return Promise.reject(c);
    }
    for (m = 0, w = d.length; m < w; )
      u = u.then(d[m++], d[m++]);
    return u;
  }
  getUri(t) {
    t = H(this.defaults, t);
    const n = bt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return ft(n, t.params, t.paramsSerializer);
  }
};
a.forEach(["delete", "get", "head", "options"], function(t) {
  z.prototype[t] = function(n, r) {
    return this.request(
      H(r || {}, {
        method: t,
        url: n,
        data: (r || {}).data
      })
    );
  };
});
a.forEach(["post", "put", "patch"], function(t) {
  function n(r) {
    return function(o, i, l) {
      return this.request(
        H(l || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: o,
          data: i
        })
      );
    };
  }
  z.prototype[t] = n(), z.prototype[t + "Form"] = n(!0);
});
let lr = class St {
  constructor(t) {
    if (typeof t != "function")
      throw new TypeError("executor must be a function.");
    let n;
    this.promise = new Promise(function(o) {
      n = o;
    });
    const r = this;
    this.promise.then((s) => {
      if (!r._listeners) return;
      let o = r._listeners.length;
      for (; o-- > 0; )
        r._listeners[o](s);
      r._listeners = null;
    }), this.promise.then = (s) => {
      let o;
      const i = new Promise((l) => {
        r.subscribe(l), o = l;
      }).then(s);
      return i.cancel = function() {
        r.unsubscribe(o);
      }, i;
    }, t(function(o, i, l) {
      r.reason || (r.reason = new ee(o, i, l), n(r.reason));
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
function cr(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function ur(e) {
  return a.isObject(e) && e.isAxiosError === !0;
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
  const t = new z(e), n = tt(z.prototype.request, t);
  return a.extend(n, z.prototype, t, { allOwnKeys: !0 }), a.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(s) {
    return Et(H(e, s));
  }, n;
}
const E = Et(Z);
E.Axios = z;
E.CanceledError = ee;
E.CancelToken = lr;
E.isCancel = ht;
E.VERSION = wt;
E.toFormData = fe;
E.AxiosError = y;
E.Cancel = E.CanceledError;
E.all = function(t) {
  return Promise.all(t);
};
E.spread = cr;
E.isAxiosError = ur;
E.mergeConfig = H;
E.AxiosHeaders = _;
E.formToJSON = (e) => pt(a.isHTMLForm(e) ? new FormData(e) : e);
E.getAdapter = Rt.getAdapter;
E.HttpStatusCode = Oe;
E.default = E;
const {
  Axios: Cr,
  AxiosError: Nr,
  CanceledError: _r,
  isCancel: Pr,
  CancelToken: Br,
  VERSION: Dr,
  all: Fr,
  Cancel: Ur,
  isAxiosError: Lr,
  spread: kr,
  toFormData: vr,
  AxiosHeaders: jr,
  HttpStatusCode: Ir,
  formToJSON: qr,
  getAdapter: Mr,
  mergeConfig: zr
} = E, W = E.create({
  baseURL: "http://localhost:8080/api/v1",
  timeout: 3e4,
  headers: { "Content-Type": "application/json" }
});
W.interceptors.request.use((e) => {
  var t;
  try {
    const n = JSON.parse(localStorage.getItem("bpm-auth-storage") || "{}"), r = (t = n == null ? void 0 : n.state) == null ? void 0 : t.accessToken;
    r && (e.headers.Authorization = `Bearer ${r}`);
  } catch {
  }
  return e;
});
const dr = {
  // Report definitions stored as rules
  listReports: (e) => W.get("/rules", { params: { ...e, ruleType: "Rule-Obj-Report-Definition", size: 100 } }),
  createReport: (e) => W.post("/rules", { ...e, ruleType: "Rule-Obj-Report-Definition" }),
  // Runtime operations
  executeReport: (e, t) => W.post(`/reports/${e}/execute`, t),
  getDashboard: (e) => W.get(`/dashboards/${e}`),
  exportReport: (e, t) => W.post(`/reports/${e}/execute`, t, { responseType: "blob" })
}, Qe = { REPORT: "#6366f1", DASHBOARD: "#22c55e", SUMMARY: "#f59e0b" }, v = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  card: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1rem 1.25rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  name: { color: "#f1f5f9", fontWeight: 600 },
  meta: { color: "#64748b", fontSize: "0.8rem", marginTop: "0.2rem" },
  muted: { color: "#64748b" },
  err: { color: "#f87171" }
};
function fr() {
  const [e, t] = j([]), [n, r] = j(!0), [s, o] = j(null), i = et();
  At(() => {
    dr.listReports().then((f) => {
      var d;
      return t(((d = f.data) == null ? void 0 : d.content) || f.data || []);
    }).catch((f) => o(f.message)).finally(() => r(!1));
  }, []);
  const l = (f) => {
    i(`/studio/reports/${f.id}`);
  };
  return /* @__PURE__ */ S("div", { style: v.page, children: [
    /* @__PURE__ */ g("h1", { style: v.title, children: "📊 Reports & Dashboards" }),
    n && /* @__PURE__ */ g("p", { style: v.muted, children: "Đang tải..." }),
    s && /* @__PURE__ */ S("p", { style: v.err, children: [
      "Lỗi: ",
      s
    ] }),
    /* @__PURE__ */ S("div", { children: [
      e.map((f) => /* @__PURE__ */ S("div", { style: v.card, onClick: () => l(f), children: [
        /* @__PURE__ */ S("div", { children: [
          /* @__PURE__ */ g("div", { style: v.name, children: f.name || f.id }),
          /* @__PURE__ */ S("div", { style: v.meta, children: [
            f.description || "—",
            " · ",
            f.lastRun ? new Date(f.lastRun).toLocaleDateString("vi-VN") : "Chưa chạy"
          ] })
        ] }),
        /* @__PURE__ */ g("span", { style: { padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700, background: `${Qe[f.type] || "#64748b"}20`, color: Qe[f.type] || "#64748b" }, children: f.type || "REPORT" })
      ] }, f.id)),
      !n && e.length === 0 && /* @__PURE__ */ g("p", { style: v.muted, children: "Chưa có report nào." })
    ] })
  ] });
}
const pr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: fr
}, Symbol.toStringTag, { value: "Module" })), hr = ["Columns", "Filters", "Sorting", "Summaries", "Preview"], mr = ["COUNT", "SUM", "AVG", "MIN", "MAX"], R = {
  page: { padding: "2rem", background: "#0f172a", minHeight: "100vh" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { color: "#f1f5f9", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1.25rem", background: "#6366f1", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  btnSecondary: { padding: "0.5rem 1.25rem", background: "#334155", border: "none", borderRadius: "0.5rem", color: "#f1f5f9", fontWeight: 600, cursor: "pointer" },
  tabs: { display: "flex", gap: "0.25rem", marginBottom: "1.5rem", borderBottom: "1px solid #334155", paddingBottom: "0" },
  tab: { padding: "0.5rem 1rem", cursor: "pointer", fontSize: "0.9rem", fontWeight: 600, borderBottom: "2px solid transparent", marginBottom: "-1px" },
  tabActive: { color: "#6366f1", borderBottomColor: "#6366f1" },
  tabInactive: { color: "#64748b" },
  box: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.75rem", padding: "1.25rem", marginBottom: "1rem" },
  input: { width: "100%", padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem", boxSizing: "border-box", marginBottom: "0.75rem" },
  select: { padding: "0.5rem 0.75rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.5rem", color: "#f1f5f9", fontSize: "0.9rem", marginBottom: "0.75rem" },
  row: { display: "flex", gap: "0.75rem", alignItems: "center", padding: "0.5rem 0", borderBottom: "1px solid #334155" },
  colName: { color: "#f1f5f9", fontWeight: 600, flex: 1 },
  muted: { color: "#64748b", fontSize: "0.85rem" },
  previewTable: { width: "100%", borderCollapse: "collapse" },
  th: { padding: "0.5rem 0.75rem", textAlign: "left", color: "#94a3b8", fontSize: "0.8rem", fontWeight: 700, borderBottom: "1px solid #334155" },
  td: { padding: "0.5rem 0.75rem", color: "#f1f5f9", fontSize: "0.85rem", borderBottom: "1px solid #334155" }
}, br = [
  { name: "caseId", type: "String", visible: !0 },
  { name: "status", type: "String", visible: !0 },
  { name: "createdAt", type: "DateTime", visible: !0 },
  { name: "assignedTo", type: "String", visible: !1 },
  { name: "urgency", type: "Integer", visible: !0 }
];
function yr() {
  const { id: e } = Nt(), t = et(), [n, r] = j("Columns"), [s, o] = j(br), [i, l] = j([{ field: "status", operator: "=", value: "Open" }]), [f, d] = j([{ field: "createdAt", direction: "DESC" }]), [u, m] = j([{ field: "urgency", fn: "AVG" }]), w = (b) => {
    o((c) => c.map((h, p) => p === b ? { ...h, visible: !h.visible } : h));
  };
  return /* @__PURE__ */ S("div", { style: R.page, children: [
    /* @__PURE__ */ S("div", { style: R.header, children: [
      /* @__PURE__ */ S("h1", { style: R.title, children: [
        "📊 Report Designer — ",
        e === "new" ? "New Report" : e
      ] }),
      /* @__PURE__ */ S("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ g("button", { style: R.btnSecondary, onClick: () => t("/studio/reports"), children: "Cancel" }),
        /* @__PURE__ */ g("button", { style: R.btn, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ g("div", { style: R.tabs, children: hr.map((b) => /* @__PURE__ */ g("div", { style: { ...R.tab, ...n === b ? R.tabActive : R.tabInactive }, onClick: () => r(b), children: b }, b)) }),
    n === "Columns" && /* @__PURE__ */ S("div", { style: R.box, children: [
      s.map((b, c) => /* @__PURE__ */ S("div", { style: R.row, children: [
        /* @__PURE__ */ g("input", { type: "checkbox", checked: b.visible, onChange: () => w(c) }),
        /* @__PURE__ */ g("span", { style: R.colName, children: b.name }),
        /* @__PURE__ */ g("span", { style: R.muted, children: b.type })
      ] }, b.name)),
      /* @__PURE__ */ g("button", { style: { ...R.btn, marginTop: "0.75rem", fontSize: "0.85rem" }, children: "+ Add Column" })
    ] }),
    n === "Filters" && /* @__PURE__ */ S("div", { style: R.box, children: [
      i.map((b, c) => /* @__PURE__ */ S("div", { style: { ...R.row, gap: "0.5rem" }, children: [
        /* @__PURE__ */ g("input", { style: { ...R.input, flex: 1, marginBottom: 0 }, value: b.field, readOnly: !0 }),
        /* @__PURE__ */ g("select", { style: R.select, value: b.operator, onChange: () => {
        }, children: ["=", "!=", ">", "<", "LIKE", "IN"].map((h) => /* @__PURE__ */ g("option", { value: h, children: h }, h)) }),
        /* @__PURE__ */ g("input", { style: { ...R.input, flex: 1, marginBottom: 0 }, value: b.value, readOnly: !0 })
      ] }, c)),
      /* @__PURE__ */ g("button", { style: { ...R.btn, marginTop: "0.75rem", fontSize: "0.85rem" }, children: "+ Add Filter" })
    ] }),
    n === "Sorting" && /* @__PURE__ */ S("div", { style: R.box, children: [
      f.map((b, c) => /* @__PURE__ */ S("div", { style: { ...R.row, gap: "0.5rem" }, children: [
        /* @__PURE__ */ g("span", { style: R.colName, children: b.field }),
        /* @__PURE__ */ S("select", { style: R.select, value: b.direction, onChange: () => {
        }, children: [
          /* @__PURE__ */ g("option", { value: "ASC", children: "ASC" }),
          /* @__PURE__ */ g("option", { value: "DESC", children: "DESC" })
        ] })
      ] }, c)),
      /* @__PURE__ */ g("button", { style: { ...R.btn, marginTop: "0.75rem", fontSize: "0.85rem" }, children: "+ Add Sort" })
    ] }),
    n === "Summaries" && /* @__PURE__ */ S("div", { style: R.box, children: [
      u.map((b, c) => /* @__PURE__ */ S("div", { style: { ...R.row, gap: "0.5rem" }, children: [
        /* @__PURE__ */ g("span", { style: R.colName, children: b.field }),
        /* @__PURE__ */ g("select", { style: R.select, value: b.fn, onChange: () => {
        }, children: mr.map((h) => /* @__PURE__ */ g("option", { value: h, children: h }, h)) })
      ] }, c)),
      /* @__PURE__ */ g("button", { style: { ...R.btn, marginTop: "0.75rem", fontSize: "0.85rem" }, children: "+ Add Summary" })
    ] }),
    n === "Preview" && /* @__PURE__ */ S("div", { style: R.box, children: [
      /* @__PURE__ */ S("table", { style: R.previewTable, children: [
        /* @__PURE__ */ g("thead", { children: /* @__PURE__ */ g("tr", { children: s.filter((b) => b.visible).map((b) => /* @__PURE__ */ g("th", { style: R.th, children: b.name }, b.name)) }) }),
        /* @__PURE__ */ S("tbody", { children: [
          /* @__PURE__ */ g("tr", { children: s.filter((b) => b.visible).map((b) => /* @__PURE__ */ g("td", { style: R.td, children: "—" }, b.name)) }),
          /* @__PURE__ */ g("tr", { children: /* @__PURE__ */ g("td", { colSpan: s.filter((b) => b.visible).length, style: { ...R.td, textAlign: "center", color: "#64748b" }, children: "Run report to see data" }) })
        ] })
      ] }),
      /* @__PURE__ */ g("button", { style: { ...R.btn, marginTop: "1rem" }, children: "▶ Run Report" })
    ] })
  ] });
}
const gr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yr
}, Symbol.toStringTag, { value: "Module" }));
export {
  Or as default,
  Er as navItems,
  Bt as routes
};
