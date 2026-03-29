import { jsx as b, jsxs as R, Fragment as Tt } from "react/jsx-runtime";
import { lazy as xe, Suspense as xt, useState as v, useEffect as Ct } from "react";
import { Routes as Nt, Route as Pt, useNavigate as Ce } from "react-router-dom";
const _t = xe(() => Promise.resolve().then(() => hr)), kt = xe(() => Promise.resolve().then(() => br)), Lt = xe(() => Promise.resolve().then(() => gr)), Ut = [
  { path: "/", element: /* @__PURE__ */ b(_t, {}) },
  { path: "/export", element: /* @__PURE__ */ b(kt, {}) },
  { path: "/guardrails", element: /* @__PURE__ */ b(Lt, {}) }
], Sr = [
  { label: "DevOps", path: "/studio/devops", icon: "🚀" }
];
function Or() {
  return /* @__PURE__ */ b(xt, { fallback: /* @__PURE__ */ b("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Loading DevOps..." }), children: /* @__PURE__ */ b(Nt, { children: Ut.map((e) => /* @__PURE__ */ b(Pt, { path: e.path, element: e.element }, e.path)) }) });
}
function nt(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Bt } = Object.prototype, { getPrototypeOf: Ne } = Object, { iterator: de, toStringTag: rt } = Symbol, fe = /* @__PURE__ */ ((e) => (t) => {
  const n = Bt.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), F = (e) => (e = e.toLowerCase(), (t) => fe(t) === e), pe = (e) => (t) => typeof t === e, { isArray: G } = Array, K = pe("undefined");
function Z(e) {
  return e !== null && !K(e) && e.constructor !== null && !K(e.constructor) && C(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const st = F("ArrayBuffer");
function Ft(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && st(e.buffer), t;
}
const Dt = pe("string"), C = pe("function"), ot = pe("number"), Y = (e) => e !== null && typeof e == "object", vt = (e) => e === !0 || e === !1, ae = (e) => {
  if (fe(e) !== "object")
    return !1;
  const t = Ne(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(rt in e) && !(de in e);
}, jt = (e) => {
  if (!Y(e) || Z(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, It = F("Date"), qt = F("File"), $t = (e) => !!(e && typeof e.uri < "u"), zt = (e) => e && typeof e.getParts < "u", Mt = F("Blob"), Ht = F("FileList"), Vt = (e) => Y(e) && C(e.pipe);
function Jt() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Ie = Jt(), qe = typeof Ie.FormData < "u" ? Ie.FormData : void 0, Wt = (e) => {
  let t;
  return e && (qe && e instanceof qe || C(e.append) && ((t = fe(e)) === "formdata" || // detect form-data instance
  t === "object" && C(e.toString) && e.toString() === "[object FormData]"));
}, Kt = F("URLSearchParams"), [Gt, Xt, Qt, Zt] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(F), Yt = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ee(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, s;
  if (typeof e != "object" && (e = [e]), G(e))
    for (r = 0, s = e.length; r < s; r++)
      t.call(null, e[r], r, e);
  else {
    if (Z(e))
      return;
    const i = n ? Object.getOwnPropertyNames(e) : Object.keys(e), o = i.length;
    let l;
    for (r = 0; r < o; r++)
      l = i[r], t.call(null, e[l], l, e);
  }
}
function it(e, t) {
  if (Z(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, s;
  for (; r-- > 0; )
    if (s = n[r], t === s.toLowerCase())
      return s;
  return null;
}
const M = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, at = (e) => !K(e) && e !== M;
function Se() {
  const { caseless: e, skipUndefined: t } = at(this) && this || {}, n = {}, r = (s, i) => {
    if (i === "__proto__" || i === "constructor" || i === "prototype")
      return;
    const o = e && it(n, i) || i;
    ae(n[o]) && ae(s) ? n[o] = Se(n[o], s) : ae(s) ? n[o] = Se({}, s) : G(s) ? n[o] = s.slice() : (!t || !K(s)) && (n[o] = s);
  };
  for (let s = 0, i = arguments.length; s < i; s++)
    arguments[s] && ee(arguments[s], r);
  return n;
}
const en = (e, t, n, { allOwnKeys: r } = {}) => (ee(
  t,
  (s, i) => {
    n && C(s) ? Object.defineProperty(e, i, {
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
), e), tn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), nn = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, rn = (e, t, n, r) => {
  let s, i, o;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), i = s.length; i-- > 0; )
      o = s[i], (!r || r(o, e, t)) && !l[o] && (t[o] = e[o], l[o] = !0);
    e = n !== !1 && Ne(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, sn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, on = (e) => {
  if (!e) return null;
  if (G(e)) return e;
  let t = e.length;
  if (!ot(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, an = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Ne(Uint8Array)), ln = (e, t) => {
  const r = (e && e[de]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const i = s.value;
    t.call(e, i[0], i[1]);
  }
}, cn = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, un = F("HTMLFormElement"), dn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), $e = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), fn = F("RegExp"), lt = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  ee(n, (s, i) => {
    let o;
    (o = t(s, i, e)) !== !1 && (r[i] = o || s);
  }), Object.defineProperties(e, r);
}, pn = (e) => {
  lt(e, (t, n) => {
    if (C(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
      return !1;
    const r = e[n];
    if (C(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, hn = (e, t) => {
  const n = {}, r = (s) => {
    s.forEach((i) => {
      n[i] = !0;
    });
  };
  return G(e) ? r(e) : r(String(e).split(t)), n;
}, mn = () => {
}, bn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function yn(e) {
  return !!(e && C(e.append) && e[rt] === "FormData" && e[de]);
}
const gn = (e) => {
  const t = new Array(10), n = (r, s) => {
    if (Y(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (Z(r))
        return r;
      if (!("toJSON" in r)) {
        t[s] = r;
        const i = G(r) ? [] : {};
        return ee(r, (o, l) => {
          const f = n(o, s + 1);
          !K(f) && (i[l] = f);
        }), t[s] = void 0, i;
      }
    }
    return r;
  };
  return n(e, 0);
}, Rn = F("AsyncFunction"), wn = (e) => e && (Y(e) || C(e)) && C(e.then) && C(e.catch), ct = ((e, t) => e ? setImmediate : t ? ((n, r) => (M.addEventListener(
  "message",
  ({ source: s, data: i }) => {
    s === M && i === n && r.length && r.shift()();
  },
  !1
), (s) => {
  r.push(s), M.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", C(M.postMessage)), En = typeof queueMicrotask < "u" ? queueMicrotask.bind(M) : typeof process < "u" && process.nextTick || ct, Sn = (e) => e != null && C(e[de]), a = {
  isArray: G,
  isArrayBuffer: st,
  isBuffer: Z,
  isFormData: Wt,
  isArrayBufferView: Ft,
  isString: Dt,
  isNumber: ot,
  isBoolean: vt,
  isObject: Y,
  isPlainObject: ae,
  isEmptyObject: jt,
  isReadableStream: Gt,
  isRequest: Xt,
  isResponse: Qt,
  isHeaders: Zt,
  isUndefined: K,
  isDate: It,
  isFile: qt,
  isReactNativeBlob: $t,
  isReactNative: zt,
  isBlob: Mt,
  isRegExp: fn,
  isFunction: C,
  isStream: Vt,
  isURLSearchParams: Kt,
  isTypedArray: an,
  isFileList: Ht,
  forEach: ee,
  merge: Se,
  extend: en,
  trim: Yt,
  stripBOM: tn,
  inherits: nn,
  toFlatObject: rn,
  kindOf: fe,
  kindOfTest: F,
  endsWith: sn,
  toArray: on,
  forEachEntry: ln,
  matchAll: cn,
  isHTMLForm: un,
  hasOwnProperty: $e,
  hasOwnProp: $e,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: lt,
  freezeMethods: pn,
  toObjectSet: hn,
  toCamelCase: dn,
  noop: mn,
  toFiniteNumber: bn,
  findKey: it,
  global: M,
  isContextDefined: at,
  isSpecCompliantForm: yn,
  toJSONObject: gn,
  isAsyncFn: Rn,
  isThenable: wn,
  setImmediate: ct,
  asap: En,
  isIterable: Sn
};
let y = class ut extends Error {
  static from(t, n, r, s, i, o) {
    const l = new ut(t.message, n || t.code, r, s, i);
    return l.cause = t, l.name = t.name, t.status != null && l.status == null && (l.status = t.status), o && Object.assign(l, o), l;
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
const On = null;
function Oe(e) {
  return a.isPlainObject(e) || a.isArray(e);
}
function dt(e) {
  return a.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ge(e, t, n) {
  return e ? e.concat(t).map(function(s, i) {
    return s = dt(s), !n && i ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function An(e) {
  return a.isArray(e) && !e.some(Oe);
}
const Tn = a.toFlatObject(a, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function he(e, t, n) {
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
    function(m, h) {
      return !a.isUndefined(h[m]);
    }
  );
  const r = n.metaTokens, s = n.visitor || c, i = n.dots, o = n.indexes, f = (n.Blob || typeof Blob < "u" && Blob) && a.isSpecCompliantForm(t);
  if (!a.isFunction(s))
    throw new TypeError("visitor must be a function");
  function d(u) {
    if (u === null) return "";
    if (a.isDate(u))
      return u.toISOString();
    if (a.isBoolean(u))
      return u.toString();
    if (!f && a.isBlob(u))
      throw new y("Blob is not supported. Use a Buffer instead.");
    return a.isArrayBuffer(u) || a.isTypedArray(u) ? f && typeof Blob == "function" ? new Blob([u]) : Buffer.from(u) : u;
  }
  function c(u, m, h) {
    let S = u;
    if (a.isReactNative(t) && a.isReactNativeBlob(u))
      return t.append(ge(h, m, i), d(u)), !1;
    if (u && !h && typeof u == "object") {
      if (a.endsWith(m, "{}"))
        m = r ? m : m.slice(0, -2), u = JSON.stringify(u);
      else if (a.isArray(u) && An(u) || (a.isFileList(u) || a.endsWith(m, "[]")) && (S = a.toArray(u)))
        return m = dt(m), S.forEach(function(O, T) {
          !(a.isUndefined(O) || O === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            o === !0 ? ge([m], T, i) : o === null ? m : m + "[]",
            d(O)
          );
        }), !1;
    }
    return Oe(u) ? !0 : (t.append(ge(h, m, i), d(u)), !1);
  }
  const p = [], g = Object.assign(Tn, {
    defaultVisitor: c,
    convertValue: d,
    isVisitable: Oe
  });
  function w(u, m) {
    if (!a.isUndefined(u)) {
      if (p.indexOf(u) !== -1)
        throw Error("Circular reference detected in " + m.join("."));
      p.push(u), a.forEach(u, function(S, P) {
        (!(a.isUndefined(S) || S === null) && s.call(t, S, a.isString(P) ? P.trim() : P, m, g)) === !0 && w(S, m ? m.concat(P) : [P]);
      }), p.pop();
    }
  }
  if (!a.isObject(e))
    throw new TypeError("data must be an object");
  return w(e), t;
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
  this._pairs = [], e && he(e, this, t);
}
const ft = Pe.prototype;
ft.append = function(t, n) {
  this._pairs.push([t, n]);
};
ft.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, ze);
  } : ze;
  return this._pairs.map(function(s) {
    return n(s[0]) + "=" + n(s[1]);
  }, "").join("&");
};
function xn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function pt(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || xn, s = a.isFunction(n) ? {
    serialize: n
  } : n, i = s && s.serialize;
  let o;
  if (i ? o = i(t, s) : o = a.isURLSearchParams(t) ? t.toString() : new Pe(t, s).toString(r), o) {
    const l = e.indexOf("#");
    l !== -1 && (e = e.slice(0, l)), e += (e.indexOf("?") === -1 ? "?" : "&") + o;
  }
  return e;
}
class Me {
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
const _e = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, Cn = typeof URLSearchParams < "u" ? URLSearchParams : Pe, Nn = typeof FormData < "u" ? FormData : null, Pn = typeof Blob < "u" ? Blob : null, _n = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Cn,
    FormData: Nn,
    Blob: Pn
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ke = typeof window < "u" && typeof document < "u", Ae = typeof navigator == "object" && navigator || void 0, kn = ke && (!Ae || ["ReactNative", "NativeScript", "NS"].indexOf(Ae.product) < 0), Ln = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Un = ke && window.location.href || "http://localhost", Bn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ke,
  hasStandardBrowserEnv: kn,
  hasStandardBrowserWebWorkerEnv: Ln,
  navigator: Ae,
  origin: Un
}, Symbol.toStringTag, { value: "Module" })), A = {
  ...Bn,
  ..._n
};
function Fn(e, t) {
  return he(e, new A.classes.URLSearchParams(), {
    visitor: function(n, r, s, i) {
      return A.isNode && a.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : i.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Dn(e) {
  return a.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function vn(e) {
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
    const l = Number.isFinite(+o), f = i >= n.length;
    return o = !o && a.isArray(s) ? s.length : o, f ? (a.hasOwnProp(s, o) ? s[o] = [s[o], r] : s[o] = r, !l) : ((!s[o] || !a.isObject(s[o])) && (s[o] = []), t(n, r, s[o], i) && a.isArray(s[o]) && (s[o] = vn(s[o])), !l);
  }
  if (a.isFormData(e) && a.isFunction(e.entries)) {
    const n = {};
    return a.forEachEntry(e, (r, s) => {
      t(Dn(r), s, n, 0);
    }), n;
  }
  return null;
}
function jn(e, t, n) {
  if (a.isString(e))
    try {
      return (t || JSON.parse)(e), a.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const te = {
  transitional: _e,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, i = a.isObject(t);
      if (i && a.isHTMLForm(t) && (t = new FormData(t)), a.isFormData(t))
        return s ? JSON.stringify(ht(t)) : t;
      if (a.isArrayBuffer(t) || a.isBuffer(t) || a.isStream(t) || a.isFile(t) || a.isBlob(t) || a.isReadableStream(t))
        return t;
      if (a.isArrayBufferView(t))
        return t.buffer;
      if (a.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let l;
      if (i) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Fn(t, this.formSerializer).toString();
        if ((l = a.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return he(
            l ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return i || s ? (n.setContentType("application/json", !1), jn(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || te.transitional, r = n && n.forcedJSONParsing, s = this.responseType === "json";
      if (a.isResponse(t) || a.isReadableStream(t))
        return t;
      if (t && a.isString(t) && (r && !this.responseType || s)) {
        const o = !(n && n.silentJSONParsing) && s;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (l) {
          if (o)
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
  te.headers[e] = {};
});
const In = a.toObjectSet([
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
]), qn = (e) => {
  const t = {};
  let n, r, s;
  return e && e.split(`
`).forEach(function(o) {
    s = o.indexOf(":"), n = o.substring(0, s).trim().toLowerCase(), r = o.substring(s + 1).trim(), !(!n || t[n] && In[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, He = Symbol("internals");
function Q(e) {
  return e && String(e).trim().toLowerCase();
}
function le(e) {
  return e === !1 || e == null ? e : a.isArray(e) ? e.map(le) : String(e).replace(/[\r\n]+$/, "");
}
function $n(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const zn = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Re(e, t, n, r, s) {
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
function Hn(e, t) {
  const n = a.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function(s, i, o) {
        return this[r].call(this, t, s, i, o);
      },
      configurable: !0
    });
  });
}
let N = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const s = this;
    function i(l, f, d) {
      const c = Q(f);
      if (!c)
        throw new Error("header name must be a non-empty string");
      const p = a.findKey(s, c);
      (!p || s[p] === void 0 || d === !0 || d === void 0 && s[p] !== !1) && (s[p || f] = le(l));
    }
    const o = (l, f) => a.forEach(l, (d, c) => i(d, c, f));
    if (a.isPlainObject(t) || t instanceof this.constructor)
      o(t, n);
    else if (a.isString(t) && (t = t.trim()) && !zn(t))
      o(qn(t), n);
    else if (a.isObject(t) && a.isIterable(t)) {
      let l = {}, f, d;
      for (const c of t) {
        if (!a.isArray(c))
          throw TypeError("Object iterator must return a key-value pair");
        l[d = c[0]] = (f = l[d]) ? a.isArray(f) ? [...f, c[1]] : [f, c[1]] : c[1];
      }
      o(l, n);
    } else
      t != null && i(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = Q(t), t) {
      const r = a.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n)
          return s;
        if (n === !0)
          return $n(s);
        if (a.isFunction(n))
          return n.call(this, s, r);
        if (a.isRegExp(n))
          return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = Q(t), t) {
      const r = a.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Re(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let s = !1;
    function i(o) {
      if (o = Q(o), o) {
        const l = a.findKey(r, o);
        l && (!n || Re(r, r[l], l, n)) && (delete r[l], s = !0);
      }
    }
    return a.isArray(t) ? t.forEach(i) : i(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = !1;
    for (; r--; ) {
      const i = n[r];
      (!t || Re(this, this[i], i, t, !0)) && (delete this[i], s = !0);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = {};
    return a.forEach(this, (s, i) => {
      const o = a.findKey(r, i);
      if (o) {
        n[o] = le(s), delete n[i];
        return;
      }
      const l = t ? Mn(i) : String(i).trim();
      l !== i && delete n[i], n[l] = le(s), r[l] = !0;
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
    const r = (this[He] = this[He] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function i(o) {
      const l = Q(o);
      r[l] || (Hn(s, o), r[l] = !0);
    }
    return a.isArray(t) ? t.forEach(i) : i(t), this;
  }
};
N.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
a.reduceDescriptors(N.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
a.freezeMethods(N);
function we(e, t) {
  const n = this || te, r = t || n, s = N.from(r.headers);
  let i = r.data;
  return a.forEach(e, function(l) {
    i = l.call(n, i, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), i;
}
function mt(e) {
  return !!(e && e.__CANCEL__);
}
let ne = class extends y {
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
function bt(e, t, n) {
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
function Vn(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function Jn(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let s = 0, i = 0, o;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const d = Date.now(), c = r[i];
    o || (o = d), n[s] = f, r[s] = d;
    let p = i, g = 0;
    for (; p !== s; )
      g += n[p++], p = p % e;
    if (s = (s + 1) % e, s === i && (i = (i + 1) % e), d - o < t)
      return;
    const w = c && d - c;
    return w ? Math.round(g * 1e3 / w) : void 0;
  };
}
function Wn(e, t) {
  let n = 0, r = 1e3 / t, s, i;
  const o = (d, c = Date.now()) => {
    n = c, s = null, i && (clearTimeout(i), i = null), e(...d);
  };
  return [(...d) => {
    const c = Date.now(), p = c - n;
    p >= r ? o(d, c) : (s = d, i || (i = setTimeout(() => {
      i = null, o(s);
    }, r - p)));
  }, () => s && o(s)];
}
const ue = (e, t, n = 3) => {
  let r = 0;
  const s = Jn(50, 250);
  return Wn((i) => {
    const o = i.loaded, l = i.lengthComputable ? i.total : void 0, f = o - r, d = s(f), c = o <= l;
    r = o;
    const p = {
      loaded: o,
      total: l,
      progress: l ? o / l : void 0,
      bytes: f,
      rate: d || void 0,
      estimated: d && l && c ? (l - o) / d : void 0,
      event: i,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(p);
  }, n);
}, Ve = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, Je = (e) => (...t) => a.asap(() => e(...t)), Kn = A.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, A.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(A.origin),
  A.navigator && /(msie|trident)/i.test(A.navigator.userAgent)
) : () => !0, Gn = A.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, s, i, o) {
      if (typeof document > "u") return;
      const l = [`${e}=${encodeURIComponent(t)}`];
      a.isNumber(n) && l.push(`expires=${new Date(n).toUTCString()}`), a.isString(r) && l.push(`path=${r}`), a.isString(s) && l.push(`domain=${s}`), i === !0 && l.push("secure"), a.isString(o) && l.push(`SameSite=${o}`), document.cookie = l.join("; ");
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
function Xn(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Qn(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function yt(e, t, n) {
  let r = !Xn(t);
  return e && (r || n == !1) ? Qn(e, t) : t;
}
const We = (e) => e instanceof N ? { ...e } : e;
function V(e, t) {
  t = t || {};
  const n = {};
  function r(d, c, p, g) {
    return a.isPlainObject(d) && a.isPlainObject(c) ? a.merge.call({ caseless: g }, d, c) : a.isPlainObject(c) ? a.merge({}, c) : a.isArray(c) ? c.slice() : c;
  }
  function s(d, c, p, g) {
    if (a.isUndefined(c)) {
      if (!a.isUndefined(d))
        return r(void 0, d, p, g);
    } else return r(d, c, p, g);
  }
  function i(d, c) {
    if (!a.isUndefined(c))
      return r(void 0, c);
  }
  function o(d, c) {
    if (a.isUndefined(c)) {
      if (!a.isUndefined(d))
        return r(void 0, d);
    } else return r(void 0, c);
  }
  function l(d, c, p) {
    if (p in t)
      return r(d, c);
    if (p in e)
      return r(void 0, d);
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
    validateStatus: l,
    headers: (d, c, p) => s(We(d), We(c), p, !0)
  };
  return a.forEach(Object.keys({ ...e, ...t }), function(c) {
    if (c === "__proto__" || c === "constructor" || c === "prototype") return;
    const p = a.hasOwnProp(f, c) ? f[c] : s, g = p(e[c], t[c], c);
    a.isUndefined(g) && p !== l || (n[c] = g);
  }), n;
}
const gt = (e) => {
  const t = V({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: s, xsrfCookieName: i, headers: o, auth: l } = t;
  if (t.headers = o = N.from(o), t.url = pt(
    yt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), l && o.set(
    "Authorization",
    "Basic " + btoa(
      (l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : "")
    )
  ), a.isFormData(n)) {
    if (A.hasStandardBrowserEnv || A.hasStandardBrowserWebWorkerEnv)
      o.setContentType(void 0);
    else if (a.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), d = ["content-type", "content-length"];
      Object.entries(f).forEach(([c, p]) => {
        d.includes(c.toLowerCase()) && o.set(c, p);
      });
    }
  }
  if (A.hasStandardBrowserEnv && (r && a.isFunction(r) && (r = r(t)), r || r !== !1 && Kn(t.url))) {
    const f = s && i && Gn.read(i);
    f && o.set(s, f);
  }
  return t;
}, Zn = typeof XMLHttpRequest < "u", Yn = Zn && function(e) {
  return new Promise(function(n, r) {
    const s = gt(e);
    let i = s.data;
    const o = N.from(s.headers).normalize();
    let { responseType: l, onUploadProgress: f, onDownloadProgress: d } = s, c, p, g, w, u;
    function m() {
      w && w(), u && u(), s.cancelToken && s.cancelToken.unsubscribe(c), s.signal && s.signal.removeEventListener("abort", c);
    }
    let h = new XMLHttpRequest();
    h.open(s.method.toUpperCase(), s.url, !0), h.timeout = s.timeout;
    function S() {
      if (!h)
        return;
      const O = N.from(
        "getAllResponseHeaders" in h && h.getAllResponseHeaders()
      ), B = {
        data: !l || l === "text" || l === "json" ? h.responseText : h.response,
        status: h.status,
        statusText: h.statusText,
        headers: O,
        config: e,
        request: h
      };
      bt(
        function(_) {
          n(_), m();
        },
        function(_) {
          r(_), m();
        },
        B
      ), h = null;
    }
    "onloadend" in h ? h.onloadend = S : h.onreadystatechange = function() {
      !h || h.readyState !== 4 || h.status === 0 && !(h.responseURL && h.responseURL.indexOf("file:") === 0) || setTimeout(S);
    }, h.onabort = function() {
      h && (r(new y("Request aborted", y.ECONNABORTED, e, h)), h = null);
    }, h.onerror = function(T) {
      const B = T && T.message ? T.message : "Network Error", q = new y(B, y.ERR_NETWORK, e, h);
      q.event = T || null, r(q), h = null;
    }, h.ontimeout = function() {
      let T = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
      const B = s.transitional || _e;
      s.timeoutErrorMessage && (T = s.timeoutErrorMessage), r(
        new y(
          T,
          B.clarifyTimeoutError ? y.ETIMEDOUT : y.ECONNABORTED,
          e,
          h
        )
      ), h = null;
    }, i === void 0 && o.setContentType(null), "setRequestHeader" in h && a.forEach(o.toJSON(), function(T, B) {
      h.setRequestHeader(B, T);
    }), a.isUndefined(s.withCredentials) || (h.withCredentials = !!s.withCredentials), l && l !== "json" && (h.responseType = s.responseType), d && ([g, u] = ue(d, !0), h.addEventListener("progress", g)), f && h.upload && ([p, w] = ue(f), h.upload.addEventListener("progress", p), h.upload.addEventListener("loadend", w)), (s.cancelToken || s.signal) && (c = (O) => {
      h && (r(!O || O.type ? new ne(null, e, h) : O), h.abort(), h = null);
    }, s.cancelToken && s.cancelToken.subscribe(c), s.signal && (s.signal.aborted ? c() : s.signal.addEventListener("abort", c)));
    const P = Vn(s.url);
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
    h.send(i || null);
  });
}, er = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), s;
    const i = function(d) {
      if (!s) {
        s = !0, l();
        const c = d instanceof Error ? d : this.reason;
        r.abort(
          c instanceof y ? c : new ne(c instanceof Error ? c.message : c)
        );
      }
    };
    let o = t && setTimeout(() => {
      o = null, i(new y(`timeout of ${t}ms exceeded`, y.ETIMEDOUT));
    }, t);
    const l = () => {
      e && (o && clearTimeout(o), o = null, e.forEach((d) => {
        d.unsubscribe ? d.unsubscribe(i) : d.removeEventListener("abort", i);
      }), e = null);
    };
    e.forEach((d) => d.addEventListener("abort", i));
    const { signal: f } = r;
    return f.unsubscribe = () => a.asap(l), f;
  }
}, tr = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, s;
  for (; r < n; )
    s = r + t, yield e.slice(r, s), r = s;
}, nr = async function* (e, t) {
  for await (const n of rr(e))
    yield* tr(n, t);
}, rr = async function* (e) {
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
}, Ke = (e, t, n, r) => {
  const s = nr(e, t);
  let i = 0, o, l = (f) => {
    o || (o = !0, r && r(f));
  };
  return new ReadableStream(
    {
      async pull(f) {
        try {
          const { done: d, value: c } = await s.next();
          if (d) {
            l(), f.close();
            return;
          }
          let p = c.byteLength;
          if (n) {
            let g = i += p;
            n(g);
          }
          f.enqueue(new Uint8Array(c));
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
}, Ge = 64 * 1024, { isFunction: ie } = a, sr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(a.global), { ReadableStream: Xe, TextEncoder: Qe } = a.global, Ze = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, or = (e) => {
  e = a.merge.call(
    {
      skipUndefined: !0
    },
    sr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, s = t ? ie(t) : typeof fetch == "function", i = ie(n), o = ie(r);
  if (!s)
    return !1;
  const l = s && ie(Xe), f = s && (typeof Qe == "function" ? /* @__PURE__ */ ((u) => (m) => u.encode(m))(new Qe()) : async (u) => new Uint8Array(await new n(u).arrayBuffer())), d = i && l && Ze(() => {
    let u = !1;
    const m = new Xe(), h = new n(A.origin, {
      body: m,
      method: "POST",
      get duplex() {
        return u = !0, "half";
      }
    }).headers.has("Content-Type");
    return m.cancel(), u && !h;
  }), c = o && l && Ze(() => a.isReadableStream(new r("").body)), p = {
    stream: c && ((u) => u.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((u) => {
    !p[u] && (p[u] = (m, h) => {
      let S = m && m[u];
      if (S)
        return S.call(m);
      throw new y(
        `Response type '${u}' is not supported`,
        y.ERR_NOT_SUPPORT,
        h
      );
    });
  });
  const g = async (u) => {
    if (u == null)
      return 0;
    if (a.isBlob(u))
      return u.size;
    if (a.isSpecCompliantForm(u))
      return (await new n(A.origin, {
        method: "POST",
        body: u
      }).arrayBuffer()).byteLength;
    if (a.isArrayBufferView(u) || a.isArrayBuffer(u))
      return u.byteLength;
    if (a.isURLSearchParams(u) && (u = u + ""), a.isString(u))
      return (await f(u)).byteLength;
  }, w = async (u, m) => {
    const h = a.toFiniteNumber(u.getContentLength());
    return h ?? g(m);
  };
  return async (u) => {
    let {
      url: m,
      method: h,
      data: S,
      signal: P,
      cancelToken: O,
      timeout: T,
      onDownloadProgress: B,
      onUploadProgress: q,
      responseType: _,
      headers: be,
      withCredentials: re = "same-origin",
      fetchOptions: Ue
    } = gt(u), Be = t || fetch;
    _ = _ ? (_ + "").toLowerCase() : "text";
    let se = er(
      [P, O && O.toAbortSignal()],
      T
    ), X = null;
    const $ = se && se.unsubscribe && (() => {
      se.unsubscribe();
    });
    let Fe;
    try {
      if (q && d && h !== "get" && h !== "head" && (Fe = await w(be, S)) !== 0) {
        let I = new n(m, {
          method: "POST",
          body: S,
          duplex: "half"
        }), J;
        if (a.isFormData(S) && (J = I.headers.get("content-type")) && be.setContentType(J), I.body) {
          const [ye, oe] = Ve(
            Fe,
            ue(Je(q))
          );
          S = Ke(I.body, Ge, ye, oe);
        }
      }
      a.isString(re) || (re = re ? "include" : "omit");
      const x = i && "credentials" in n.prototype, De = {
        ...Ue,
        signal: se,
        method: h.toUpperCase(),
        headers: be.normalize().toJSON(),
        body: S,
        duplex: "half",
        credentials: x ? re : void 0
      };
      X = i && new n(m, De);
      let j = await (i ? Be(X, Ue) : Be(m, De));
      const ve = c && (_ === "stream" || _ === "response");
      if (c && (B || ve && $)) {
        const I = {};
        ["status", "statusText", "headers"].forEach((je) => {
          I[je] = j[je];
        });
        const J = a.toFiniteNumber(j.headers.get("content-length")), [ye, oe] = B && Ve(
          J,
          ue(Je(B), !0)
        ) || [];
        j = new r(
          Ke(j.body, Ge, ye, () => {
            oe && oe(), $ && $();
          }),
          I
        );
      }
      _ = _ || "text";
      let At = await p[a.findKey(p, _) || "text"](
        j,
        u
      );
      return !ve && $ && $(), await new Promise((I, J) => {
        bt(I, J, {
          data: At,
          headers: N.from(j.headers),
          status: j.status,
          statusText: j.statusText,
          config: u,
          request: X
        });
      });
    } catch (x) {
      throw $ && $(), x && x.name === "TypeError" && /Load failed|fetch/i.test(x.message) ? Object.assign(
        new y(
          "Network Error",
          y.ERR_NETWORK,
          u,
          X,
          x && x.response
        ),
        {
          cause: x.cause || x
        }
      ) : y.from(x, x && x.code, u, X, x && x.response);
    }
  };
}, ir = /* @__PURE__ */ new Map(), Rt = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: s } = t, i = [r, s, n];
  let o = i.length, l = o, f, d, c = ir;
  for (; l--; )
    f = i[l], d = c.get(f), d === void 0 && c.set(f, d = l ? /* @__PURE__ */ new Map() : or(t)), c = d;
  return d;
};
Rt();
const Le = {
  http: On,
  xhr: Yn,
  fetch: {
    get: Rt
  }
};
a.forEach(Le, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const Ye = (e) => `- ${e}`, ar = (e) => a.isFunction(e) || e === null || e === !1;
function lr(e, t) {
  e = a.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const i = {};
  for (let o = 0; o < n; o++) {
    r = e[o];
    let l;
    if (s = r, !ar(r) && (s = Le[(l = String(r)).toLowerCase()], s === void 0))
      throw new y(`Unknown adapter '${l}'`);
    if (s && (a.isFunction(s) || (s = s.get(t))))
      break;
    i[l || "#" + o] = s;
  }
  if (!s) {
    const o = Object.entries(i).map(
      ([f, d]) => `adapter ${f} ` + (d === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let l = n ? o.length > 1 ? `since :
` + o.map(Ye).join(`
`) : " " + Ye(o[0]) : "as no adapter specified";
    throw new y(
      "There is no suitable adapter to dispatch the request " + l,
      "ERR_NOT_SUPPORT"
    );
  }
  return s;
}
const wt = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: lr,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Le
};
function Ee(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ne(null, e);
}
function et(e) {
  return Ee(e), e.headers = N.from(e.headers), e.data = we.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), wt.getAdapter(e.adapter || te.adapter, e)(e).then(
    function(r) {
      return Ee(e), r.data = we.call(e, e.transformResponse, r), r.headers = N.from(r.headers), r;
    },
    function(r) {
      return mt(r) || (Ee(e), r && r.response && (r.response.data = we.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = N.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const Et = "1.14.0", me = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  me[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const tt = {};
me.transitional = function(t, n, r) {
  function s(i, o) {
    return "[Axios v" + Et + "] Transitional option '" + i + "'" + o + (r ? ". " + r : "");
  }
  return (i, o, l) => {
    if (t === !1)
      throw new y(
        s(o, " has been removed" + (n ? " in " + n : "")),
        y.ERR_DEPRECATED
      );
    return n && !tt[o] && (tt[o] = !0, console.warn(
      s(
        o,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(i, o, l) : !0;
  };
};
me.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function cr(e, t, n) {
  if (typeof e != "object")
    throw new y("options must be an object", y.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let s = r.length;
  for (; s-- > 0; ) {
    const i = r[s], o = t[i];
    if (o) {
      const l = e[i], f = l === void 0 || o(l, i, e);
      if (f !== !0)
        throw new y(
          "option " + i + " must be " + f,
          y.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new y("Unknown option " + i, y.ERR_BAD_OPTION);
  }
}
const ce = {
  assertOptions: cr,
  validators: me
}, k = ce.validators;
let H = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new Me(),
      response: new Me()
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = V(this.defaults, n);
    const { transitional: r, paramsSerializer: s, headers: i } = n;
    r !== void 0 && ce.assertOptions(
      r,
      {
        silentJSONParsing: k.transitional(k.boolean),
        forcedJSONParsing: k.transitional(k.boolean),
        clarifyTimeoutError: k.transitional(k.boolean),
        legacyInterceptorReqResOrdering: k.transitional(k.boolean)
      },
      !1
    ), s != null && (a.isFunction(s) ? n.paramsSerializer = {
      serialize: s
    } : ce.assertOptions(
      s,
      {
        encode: k.function,
        serialize: k.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), ce.assertOptions(
      n,
      {
        baseUrl: k.spelling("baseURL"),
        withXsrfToken: k.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let o = i && a.merge(i.common, i[n.method]);
    i && a.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (u) => {
      delete i[u];
    }), n.headers = N.concat(o, i);
    const l = [];
    let f = !0;
    this.interceptors.request.forEach(function(m) {
      if (typeof m.runWhen == "function" && m.runWhen(n) === !1)
        return;
      f = f && m.synchronous;
      const h = n.transitional || _e;
      h && h.legacyInterceptorReqResOrdering ? l.unshift(m.fulfilled, m.rejected) : l.push(m.fulfilled, m.rejected);
    });
    const d = [];
    this.interceptors.response.forEach(function(m) {
      d.push(m.fulfilled, m.rejected);
    });
    let c, p = 0, g;
    if (!f) {
      const u = [et.bind(this), void 0];
      for (u.unshift(...l), u.push(...d), g = u.length, c = Promise.resolve(n); p < g; )
        c = c.then(u[p++], u[p++]);
      return c;
    }
    g = l.length;
    let w = n;
    for (; p < g; ) {
      const u = l[p++], m = l[p++];
      try {
        w = u(w);
      } catch (h) {
        m.call(this, h);
        break;
      }
    }
    try {
      c = et.call(this, w);
    } catch (u) {
      return Promise.reject(u);
    }
    for (p = 0, g = d.length; p < g; )
      c = c.then(d[p++], d[p++]);
    return c;
  }
  getUri(t) {
    t = V(this.defaults, t);
    const n = yt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return pt(n, t.params, t.paramsSerializer);
  }
};
a.forEach(["delete", "get", "head", "options"], function(t) {
  H.prototype[t] = function(n, r) {
    return this.request(
      V(r || {}, {
        method: t,
        url: n,
        data: (r || {}).data
      })
    );
  };
});
a.forEach(["post", "put", "patch"], function(t) {
  function n(r) {
    return function(i, o, l) {
      return this.request(
        V(l || {}, {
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
let ur = class St {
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
      const o = new Promise((l) => {
        r.subscribe(l), i = l;
      }).then(s);
      return o.cancel = function() {
        r.unsubscribe(i);
      }, o;
    }, t(function(i, o, l) {
      r.reason || (r.reason = new ne(i, o, l), n(r.reason));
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
function dr(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function fr(e) {
  return a.isObject(e) && e.isAxiosError === !0;
}
const Te = {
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
Object.entries(Te).forEach(([e, t]) => {
  Te[t] = e;
});
function Ot(e) {
  const t = new H(e), n = nt(H.prototype.request, t);
  return a.extend(n, H.prototype, t, { allOwnKeys: !0 }), a.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(s) {
    return Ot(V(e, s));
  }, n;
}
const E = Ot(te);
E.Axios = H;
E.CanceledError = ne;
E.CancelToken = ur;
E.isCancel = mt;
E.VERSION = Et;
E.toFormData = he;
E.AxiosError = y;
E.Cancel = E.CanceledError;
E.all = function(t) {
  return Promise.all(t);
};
E.spread = dr;
E.isAxiosError = fr;
E.mergeConfig = V;
E.AxiosHeaders = N;
E.formToJSON = (e) => ht(a.isHTMLForm(e) ? new FormData(e) : e);
E.getAdapter = wt.getAdapter;
E.HttpStatusCode = Te;
E.default = E;
const {
  Axios: Cr,
  AxiosError: Nr,
  CanceledError: Pr,
  isCancel: _r,
  CancelToken: kr,
  VERSION: Lr,
  all: Ur,
  Cancel: Br,
  isAxiosError: Fr,
  spread: Dr,
  toFormData: vr,
  AxiosHeaders: jr,
  HttpStatusCode: Ir,
  formToJSON: qr,
  getAdapter: $r,
  mergeConfig: zr
} = E, z = E.create({ baseURL: "/api/v1/devops" }), W = {
  listRulesets: () => z.get("/rulesets").then((e) => e.data),
  lockRuleset: (e, t, n) => z.post(`/rulesets/${e}/lock?version=${t}&password=${n}`),
  makeAvailable: (e, t) => z.post(`/rulesets/${e}/available?version=${t}`),
  checkGuardrails: (e, t) => z.post(`/guardrails/check?ruleset=${e}&version=${t}`).then((n) => n.data),
  exportRAP: (e, t) => z.post(`/rap/export?operatorId=${t}`, e, { responseType: "blob" }),
  validateRAP: (e) => z.post("/rap/validate", e).then((t) => t.data),
  searchRules: (e) => z.get(`/rules/search?query=${e}`).then((t) => t.data)
};
function pr() {
  const [e, t] = v([]), [n, r] = v(!0), s = Ce();
  Ct(() => {
    W.listRulesets().then((o) => t(Array.isArray(o) ? o : [])).catch(() => t([])).finally(() => r(!1));
  }, []);
  const i = async (o, l) => {
    const f = prompt("Lock password:");
    f && (await W.lockRuleset(o, l, f), alert("Locked!"));
  };
  return /* @__PURE__ */ R("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ R("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ b("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📦 Rulesets" }),
      /* @__PURE__ */ R("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ b("button", { onClick: () => s("export"), style: L.btnSec, children: "📤 RAP Export" }),
        /* @__PURE__ */ b("button", { onClick: () => s("guardrails"), style: L.btnSec, children: "🛡️ Guardrails" })
      ] })
    ] }),
    n ? /* @__PURE__ */ b("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ R("table", { style: L.table, children: [
      /* @__PURE__ */ b("thead", { children: /* @__PURE__ */ b("tr", { children: ["Name", "Version", "Status", "Actions"].map((o) => /* @__PURE__ */ b("th", { style: L.th, children: o }, o)) }) }),
      /* @__PURE__ */ b("tbody", { children: e.length === 0 ? /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", { colSpan: 4, style: { ...L.td, textAlign: "center", color: "#64748b" }, children: "No rulesets found" }) }) : e.map((o, l) => /* @__PURE__ */ R("tr", { style: L.tr, children: [
        /* @__PURE__ */ b("td", { style: L.td, children: o.name || o.rulesetName }),
        /* @__PURE__ */ b("td", { style: L.td, children: o.version || o.rulesetVersion }),
        /* @__PURE__ */ b("td", { style: L.td, children: /* @__PURE__ */ b("span", { style: { color: o.status === "AVAILABLE" ? "#4ade80" : o.status === "LOCKED" ? "#fbbf24" : "#60a5fa" }, children: o.status }) }),
        /* @__PURE__ */ R("td", { style: L.td, children: [
          o.status === "OPEN" && /* @__PURE__ */ b("button", { style: L.link, onClick: () => i(o.name || o.rulesetName, o.version || o.rulesetVersion), children: "Lock" }),
          o.status === "LOCKED" && /* @__PURE__ */ b("button", { style: L.link, onClick: () => W.makeAvailable(o.name || o.rulesetName, o.version || o.rulesetVersion), children: "Make Available" })
        ] })
      ] }, l)) })
    ] })
  ] });
}
const L = {
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  btnSec: { padding: "0.4rem 0.8rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.78rem" },
  link: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: "0.75rem" }
}, hr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: pr
}, Symbol.toStringTag, { value: "Module" }));
function mr() {
  const e = Ce(), [t, n] = v({ productName: "", productVersion: "01.01.01", rulesetNames: "" }), [r, s] = v(null), [i, o] = v(!1), l = (p, g) => n((w) => ({ ...w, [p]: g })), f = () => ({
    productName: t.productName,
    productVersion: t.productVersion,
    rulesetNames: t.rulesetNames.split(",").map((p) => p.trim()).filter(Boolean)
  }), d = async () => {
    try {
      s(await W.validateRAP(f()));
    } catch (p) {
      s({ error: p.message });
    }
  }, c = async () => {
    o(!0);
    try {
      const p = await W.exportRAP(f(), "admin"), g = URL.createObjectURL(p.data), w = document.createElement("a");
      w.href = g, w.download = `${t.productName}-${t.productVersion}.zip`, w.click(), URL.revokeObjectURL(g);
    } finally {
      o(!1);
    }
  };
  return /* @__PURE__ */ R("div", { style: { padding: "1.5rem", maxWidth: "40rem" }, children: [
    /* @__PURE__ */ R("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ b("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📤 RAP Export" }),
      /* @__PURE__ */ b("button", { onClick: () => e("/"), style: U.btnSec, children: "← Rulesets" })
    ] }),
    /* @__PURE__ */ R("div", { style: U.field, children: [
      /* @__PURE__ */ b("label", { style: U.label, children: "Product Name" }),
      /* @__PURE__ */ b("input", { style: U.input, value: t.productName, onChange: (p) => l("productName", p.target.value), placeholder: "e.g. MyApp" })
    ] }),
    /* @__PURE__ */ R("div", { style: U.field, children: [
      /* @__PURE__ */ b("label", { style: U.label, children: "Version" }),
      /* @__PURE__ */ b("input", { style: U.input, value: t.productVersion, onChange: (p) => l("productVersion", p.target.value) })
    ] }),
    /* @__PURE__ */ R("div", { style: U.field, children: [
      /* @__PURE__ */ b("label", { style: U.label, children: "Rulesets (comma-separated)" }),
      /* @__PURE__ */ b("input", { style: U.input, value: t.rulesetNames, onChange: (p) => l("rulesetNames", p.target.value), placeholder: "e.g. MyApp, MyApp-Int" })
    ] }),
    /* @__PURE__ */ R("div", { style: { display: "flex", gap: "0.5rem", marginTop: "1rem" }, children: [
      /* @__PURE__ */ b("button", { onClick: d, style: U.btnSec, children: "🔍 Validate" }),
      /* @__PURE__ */ b("button", { onClick: c, disabled: i, style: U.btnPri, children: i ? "Exporting..." : "📦 Export ZIP" })
    ] }),
    r && /* @__PURE__ */ b("div", { style: { marginTop: "1rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "0.75rem", fontSize: "0.78rem" }, children: r.error ? /* @__PURE__ */ b("span", { style: { color: "#f87171" }, children: r.error }) : /* @__PURE__ */ R(Tt, { children: [
      /* @__PURE__ */ R("div", { style: { color: "#4ade80" }, children: [
        "✅ Total Rules: ",
        r.totalRules
      ] }),
      /* @__PURE__ */ R("div", { style: { color: "#94a3b8", marginTop: "0.25rem" }, children: [
        "Dependencies: ",
        JSON.stringify(r.dependencies)
      ] }),
      /* @__PURE__ */ R("div", { style: { color: "#94a3b8", marginTop: "0.25rem" }, children: [
        "Guardrails: ",
        JSON.stringify(r.guardrails)
      ] })
    ] }) })
  ] });
}
const U = {
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  btnSec: { padding: "0.45rem 1rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.8rem" }
}, br = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: mr
}, Symbol.toStringTag, { value: "Module" }));
function yr() {
  const e = Ce(), [t, n] = v(""), [r, s] = v("01.01.01"), [i, o] = v(null), [l, f] = v(!1), d = async () => {
    if (t) {
      f(!0);
      try {
        o(await W.checkGuardrails(t, r));
      } catch (c) {
        o({ error: c.message });
      } finally {
        f(!1);
      }
    }
  };
  return /* @__PURE__ */ R("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ R("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ b("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "🛡️ Guardrail Check" }),
      /* @__PURE__ */ b("button", { onClick: () => e("/"), style: D.btnSec, children: "← Rulesets" })
    ] }),
    /* @__PURE__ */ R("div", { style: { display: "flex", gap: "0.75rem", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ b("input", { style: D.input, value: t, onChange: (c) => n(c.target.value), placeholder: "Ruleset name" }),
      /* @__PURE__ */ b("input", { style: { ...D.input, maxWidth: "8rem" }, value: r, onChange: (c) => s(c.target.value) }),
      /* @__PURE__ */ b("button", { onClick: d, disabled: l, style: D.btnPri, children: l ? "Checking..." : "🔍 Check" })
    ] }),
    i && !i.error && /* @__PURE__ */ R("div", { children: [
      /* @__PURE__ */ R("div", { style: { marginBottom: "0.5rem", color: "#94a3b8", fontSize: "0.8rem" }, children: [
        "Score: ",
        /* @__PURE__ */ b("span", { style: { color: (i.score || 0) >= 80 ? "#4ade80" : "#f87171", fontWeight: 700 }, children: i.score || "N/A" })
      ] }),
      i.violations && i.violations.length > 0 ? /* @__PURE__ */ R("table", { style: D.table, children: [
        /* @__PURE__ */ b("thead", { children: /* @__PURE__ */ b("tr", { children: ["Severity", "Rule", "Message"].map((c) => /* @__PURE__ */ b("th", { style: D.th, children: c }, c)) }) }),
        /* @__PURE__ */ b("tbody", { children: i.violations.map((c, p) => /* @__PURE__ */ R("tr", { style: D.tr, children: [
          /* @__PURE__ */ b("td", { style: D.td, children: /* @__PURE__ */ b("span", { style: { color: c.severity === "ERROR" ? "#f87171" : c.severity === "WARNING" ? "#fbbf24" : "#60a5fa" }, children: c.severity }) }),
          /* @__PURE__ */ b("td", { style: D.td, children: c.ruleName || c.rule }),
          /* @__PURE__ */ b("td", { style: D.td, children: c.message })
        ] }, p)) })
      ] }) : /* @__PURE__ */ b("div", { style: { color: "#4ade80", fontSize: "0.85rem" }, children: "✅ No violations found!" })
    ] }),
    (i == null ? void 0 : i.error) && /* @__PURE__ */ R("div", { style: { color: "#f87171" }, children: [
      "Error: ",
      i.error
    ] })
  ] });
}
const D = {
  input: { flex: 1, padding: "0.45rem 0.6rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600, whiteSpace: "nowrap" },
  btnSec: { padding: "0.4rem 0.8rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.78rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" }
}, gr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yr
}, Symbol.toStringTag, { value: "Module" }));
export {
  Or as default,
  Sr as navItems,
  Ut as routes
};
