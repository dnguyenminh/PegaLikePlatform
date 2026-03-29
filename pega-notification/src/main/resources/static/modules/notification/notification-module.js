import { jsx as b, jsxs as T } from "react/jsx-runtime";
import { lazy as Ce, Suspense as xt, useState as W, useEffect as xe } from "react";
import { Routes as Nt, Route as Pt, useNavigate as Ne, useParams as _t } from "react-router-dom";
const Lt = Ce(() => Promise.resolve().then(() => mr)), qe = Ce(() => Promise.resolve().then(() => gr)), Ft = Ce(() => Promise.resolve().then(() => Sr)), Ut = [
  { path: "/", element: /* @__PURE__ */ b(Lt, {}) },
  { path: "/new", element: /* @__PURE__ */ b(qe, {}) },
  { path: "/:id", element: /* @__PURE__ */ b(qe, {}) },
  { path: "/logs", element: /* @__PURE__ */ b(Ft, {}) }
], Or = [
  { label: "Notifications", path: "/studio/notifications", icon: "🔔" }
];
function Ar() {
  return /* @__PURE__ */ b(xt, { fallback: /* @__PURE__ */ b("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Loading Notifications..." }), children: /* @__PURE__ */ b(Nt, { children: Ut.map((e) => /* @__PURE__ */ b(Pt, { path: e.path, element: e.element }, e.path)) }) });
}
function st(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: Dt } = Object.prototype, { getPrototypeOf: Pe } = Object, { iterator: de, toStringTag: ot } = Symbol, fe = /* @__PURE__ */ ((e) => (t) => {
  const n = Dt.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), B = (e) => (e = e.toLowerCase(), (t) => fe(t) === e), pe = (e) => (t) => typeof t === e, { isArray: K } = Array, V = pe("undefined");
function Z(e) {
  return e !== null && !V(e) && e.constructor !== null && !V(e.constructor) && N(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const it = B("ArrayBuffer");
function Bt(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && it(e.buffer), t;
}
const kt = pe("string"), N = pe("function"), at = pe("number"), Y = (e) => e !== null && typeof e == "object", jt = (e) => e === !0 || e === !1, ae = (e) => {
  if (fe(e) !== "object")
    return !1;
  const t = Pe(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(ot in e) && !(de in e);
}, It = (e) => {
  if (!Y(e) || Z(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, vt = B("Date"), qt = B("File"), Mt = (e) => !!(e && typeof e.uri < "u"), $t = (e) => e && typeof e.getParts < "u", zt = B("Blob"), Ht = B("FileList"), Jt = (e) => Y(e) && N(e.pipe);
function Wt() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Me = Wt(), $e = typeof Me.FormData < "u" ? Me.FormData : void 0, Vt = (e) => {
  let t;
  return e && ($e && e instanceof $e || N(e.append) && ((t = fe(e)) === "formdata" || // detect form-data instance
  t === "object" && N(e.toString) && e.toString() === "[object FormData]"));
}, Kt = B("URLSearchParams"), [Xt, Gt, Qt, Zt] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(B), Yt = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ee(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, s;
  if (typeof e != "object" && (e = [e]), K(e))
    for (r = 0, s = e.length; r < s; r++)
      t.call(null, e[r], r, e);
  else {
    if (Z(e))
      return;
    const o = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = o.length;
    let l;
    for (r = 0; r < i; r++)
      l = o[r], t.call(null, e[l], l, e);
  }
}
function lt(e, t) {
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
const M = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, ct = (e) => !V(e) && e !== M;
function Ee() {
  const { caseless: e, skipUndefined: t } = ct(this) && this || {}, n = {}, r = (s, o) => {
    if (o === "__proto__" || o === "constructor" || o === "prototype")
      return;
    const i = e && lt(n, o) || o;
    ae(n[i]) && ae(s) ? n[i] = Ee(n[i], s) : ae(s) ? n[i] = Ee({}, s) : K(s) ? n[i] = s.slice() : (!t || !V(s)) && (n[i] = s);
  };
  for (let s = 0, o = arguments.length; s < o; s++)
    arguments[s] && ee(arguments[s], r);
  return n;
}
const en = (e, t, n, { allOwnKeys: r } = {}) => (ee(
  t,
  (s, o) => {
    n && N(s) ? Object.defineProperty(e, o, {
      value: st(s, n),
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
  let s, o, i;
  const l = {};
  if (t = t || {}, e == null) return t;
  do {
    for (s = Object.getOwnPropertyNames(e), o = s.length; o-- > 0; )
      i = s[o], (!r || r(i, e, t)) && !l[i] && (t[i] = e[i], l[i] = !0);
    e = n !== !1 && Pe(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, sn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, on = (e) => {
  if (!e) return null;
  if (K(e)) return e;
  let t = e.length;
  if (!at(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, an = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Pe(Uint8Array)), ln = (e, t) => {
  const r = (e && e[de]).call(e);
  let s;
  for (; (s = r.next()) && !s.done; ) {
    const o = s.value;
    t.call(e, o[0], o[1]);
  }
}, cn = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, un = B("HTMLFormElement"), dn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, s) {
  return r.toUpperCase() + s;
}), ze = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), fn = B("RegExp"), ut = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  ee(n, (s, o) => {
    let i;
    (i = t(s, o, e)) !== !1 && (r[o] = i || s);
  }), Object.defineProperties(e, r);
}, pn = (e) => {
  ut(e, (t, n) => {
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
}, hn = (e, t) => {
  const n = {}, r = (s) => {
    s.forEach((o) => {
      n[o] = !0;
    });
  };
  return K(e) ? r(e) : r(String(e).split(t)), n;
}, mn = () => {
}, bn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function yn(e) {
  return !!(e && N(e.append) && e[ot] === "FormData" && e[de]);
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
        const o = K(r) ? [] : {};
        return ee(r, (i, l) => {
          const f = n(i, s + 1);
          !V(f) && (o[l] = f);
        }), t[s] = void 0, o;
      }
    }
    return r;
  };
  return n(e, 0);
}, wn = B("AsyncFunction"), Sn = (e) => e && (Y(e) || N(e)) && N(e.then) && N(e.catch), dt = ((e, t) => e ? setImmediate : t ? ((n, r) => (M.addEventListener(
  "message",
  ({ source: s, data: o }) => {
    s === M && o === n && r.length && r.shift()();
  },
  !1
), (s) => {
  r.push(s), M.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", N(M.postMessage)), Rn = typeof queueMicrotask < "u" ? queueMicrotask.bind(M) : typeof process < "u" && process.nextTick || dt, En = (e) => e != null && N(e[de]), a = {
  isArray: K,
  isArrayBuffer: it,
  isBuffer: Z,
  isFormData: Vt,
  isArrayBufferView: Bt,
  isString: kt,
  isNumber: at,
  isBoolean: jt,
  isObject: Y,
  isPlainObject: ae,
  isEmptyObject: It,
  isReadableStream: Xt,
  isRequest: Gt,
  isResponse: Qt,
  isHeaders: Zt,
  isUndefined: V,
  isDate: vt,
  isFile: qt,
  isReactNativeBlob: Mt,
  isReactNative: $t,
  isBlob: zt,
  isRegExp: fn,
  isFunction: N,
  isStream: Jt,
  isURLSearchParams: Kt,
  isTypedArray: an,
  isFileList: Ht,
  forEach: ee,
  merge: Ee,
  extend: en,
  trim: Yt,
  stripBOM: tn,
  inherits: nn,
  toFlatObject: rn,
  kindOf: fe,
  kindOfTest: B,
  endsWith: sn,
  toArray: on,
  forEachEntry: ln,
  matchAll: cn,
  isHTMLForm: un,
  hasOwnProperty: ze,
  hasOwnProp: ze,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: ut,
  freezeMethods: pn,
  toObjectSet: hn,
  toCamelCase: dn,
  noop: mn,
  toFiniteNumber: bn,
  findKey: lt,
  global: M,
  isContextDefined: ct,
  isSpecCompliantForm: yn,
  toJSONObject: gn,
  isAsyncFn: wn,
  isThenable: Sn,
  setImmediate: dt,
  asap: Rn,
  isIterable: En
};
let y = class ft extends Error {
  static from(t, n, r, s, o, i) {
    const l = new ft(t.message, n || t.code, r, s, o);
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
const Tn = null;
function Te(e) {
  return a.isPlainObject(e) || a.isArray(e);
}
function pt(e) {
  return a.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function ge(e, t, n) {
  return e ? e.concat(t).map(function(s, o) {
    return s = pt(s), !n && o ? "[" + s + "]" : s;
  }).join(n ? "." : "") : t;
}
function On(e) {
  return a.isArray(e) && !e.some(Te);
}
const An = a.toFlatObject(a, {}, null, function(t) {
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
    function(m, p) {
      return !a.isUndefined(p[m]);
    }
  );
  const r = n.metaTokens, s = n.visitor || u, o = n.dots, i = n.indexes, f = (n.Blob || typeof Blob < "u" && Blob) && a.isSpecCompliantForm(t);
  if (!a.isFunction(s))
    throw new TypeError("visitor must be a function");
  function c(d) {
    if (d === null) return "";
    if (a.isDate(d))
      return d.toISOString();
    if (a.isBoolean(d))
      return d.toString();
    if (!f && a.isBlob(d))
      throw new y("Blob is not supported. Use a Buffer instead.");
    return a.isArrayBuffer(d) || a.isTypedArray(d) ? f && typeof Blob == "function" ? new Blob([d]) : Buffer.from(d) : d;
  }
  function u(d, m, p) {
    let S = d;
    if (a.isReactNative(t) && a.isReactNativeBlob(d))
      return t.append(ge(p, m, o), c(d)), !1;
    if (d && !p && typeof d == "object") {
      if (a.endsWith(m, "{}"))
        m = r ? m : m.slice(0, -2), d = JSON.stringify(d);
      else if (a.isArray(d) && On(d) || (a.isFileList(d) || a.endsWith(m, "[]")) && (S = a.toArray(d)))
        return m = pt(m), S.forEach(function(R, A) {
          !(a.isUndefined(R) || R === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? ge([m], A, o) : i === null ? m : m + "[]",
            c(R)
          );
        }), !1;
    }
    return Te(d) ? !0 : (t.append(ge(p, m, o), c(d)), !1);
  }
  const h = [], g = Object.assign(An, {
    defaultVisitor: u,
    convertValue: c,
    isVisitable: Te
  });
  function E(d, m) {
    if (!a.isUndefined(d)) {
      if (h.indexOf(d) !== -1)
        throw Error("Circular reference detected in " + m.join("."));
      h.push(d), a.forEach(d, function(S, L) {
        (!(a.isUndefined(S) || S === null) && s.call(t, S, a.isString(L) ? L.trim() : L, m, g)) === !0 && E(S, m ? m.concat(L) : [L]);
      }), h.pop();
    }
  }
  if (!a.isObject(e))
    throw new TypeError("data must be an object");
  return E(e), t;
}
function He(e) {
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
function _e(e, t) {
  this._pairs = [], e && he(e, this, t);
}
const ht = _e.prototype;
ht.append = function(t, n) {
  this._pairs.push([t, n]);
};
ht.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, He);
  } : He;
  return this._pairs.map(function(s) {
    return n(s[0]) + "=" + n(s[1]);
  }, "").join("&");
};
function Cn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function mt(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || Cn, s = a.isFunction(n) ? {
    serialize: n
  } : n, o = s && s.serialize;
  let i;
  if (o ? i = o(t, s) : i = a.isURLSearchParams(t) ? t.toString() : new _e(t, s).toString(r), i) {
    const l = e.indexOf("#");
    l !== -1 && (e = e.slice(0, l)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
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
    a.forEach(this.handlers, function(r) {
      r !== null && t(r);
    });
  }
}
const Le = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, xn = typeof URLSearchParams < "u" ? URLSearchParams : _e, Nn = typeof FormData < "u" ? FormData : null, Pn = typeof Blob < "u" ? Blob : null, _n = {
  isBrowser: !0,
  classes: {
    URLSearchParams: xn,
    FormData: Nn,
    Blob: Pn
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Fe = typeof window < "u" && typeof document < "u", Oe = typeof navigator == "object" && navigator || void 0, Ln = Fe && (!Oe || ["ReactNative", "NativeScript", "NS"].indexOf(Oe.product) < 0), Fn = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Un = Fe && window.location.href || "http://localhost", Dn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Fe,
  hasStandardBrowserEnv: Ln,
  hasStandardBrowserWebWorkerEnv: Fn,
  navigator: Oe,
  origin: Un
}, Symbol.toStringTag, { value: "Module" })), O = {
  ...Dn,
  ..._n
};
function Bn(e, t) {
  return he(e, new O.classes.URLSearchParams(), {
    visitor: function(n, r, s, o) {
      return O.isNode && a.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function kn(e) {
  return a.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function jn(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const s = n.length;
  let o;
  for (r = 0; r < s; r++)
    o = n[r], t[o] = e[o];
  return t;
}
function bt(e) {
  function t(n, r, s, o) {
    let i = n[o++];
    if (i === "__proto__") return !0;
    const l = Number.isFinite(+i), f = o >= n.length;
    return i = !i && a.isArray(s) ? s.length : i, f ? (a.hasOwnProp(s, i) ? s[i] = [s[i], r] : s[i] = r, !l) : ((!s[i] || !a.isObject(s[i])) && (s[i] = []), t(n, r, s[i], o) && a.isArray(s[i]) && (s[i] = jn(s[i])), !l);
  }
  if (a.isFormData(e) && a.isFunction(e.entries)) {
    const n = {};
    return a.forEachEntry(e, (r, s) => {
      t(kn(r), s, n, 0);
    }), n;
  }
  return null;
}
function In(e, t, n) {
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
  transitional: Le,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", s = r.indexOf("application/json") > -1, o = a.isObject(t);
      if (o && a.isHTMLForm(t) && (t = new FormData(t)), a.isFormData(t))
        return s ? JSON.stringify(bt(t)) : t;
      if (a.isArrayBuffer(t) || a.isBuffer(t) || a.isStream(t) || a.isFile(t) || a.isBlob(t) || a.isReadableStream(t))
        return t;
      if (a.isArrayBufferView(t))
        return t.buffer;
      if (a.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let l;
      if (o) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Bn(t, this.formSerializer).toString();
        if ((l = a.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return he(
            l ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return o || s ? (n.setContentType("application/json", !1), In(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || te.transitional, r = n && n.forcedJSONParsing, s = this.responseType === "json";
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
    FormData: O.classes.FormData,
    Blob: O.classes.Blob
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
]), qn = (e) => {
  const t = {};
  let n, r, s;
  return e && e.split(`
`).forEach(function(i) {
    s = i.indexOf(":"), n = i.substring(0, s).trim().toLowerCase(), r = i.substring(s + 1).trim(), !(!n || t[n] && vn[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, We = Symbol("internals");
function G(e) {
  return e && String(e).trim().toLowerCase();
}
function le(e) {
  return e === !1 || e == null ? e : a.isArray(e) ? e.map(le) : String(e).replace(/[\r\n]+$/, "");
}
function Mn(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const $n = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function we(e, t, n, r, s) {
  if (a.isFunction(r))
    return r.call(this, t, n);
  if (s && (t = n), !!a.isString(t)) {
    if (a.isString(r))
      return t.indexOf(r) !== -1;
    if (a.isRegExp(r))
      return r.test(t);
  }
}
function zn(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Hn(e, t) {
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
let P = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const s = this;
    function o(l, f, c) {
      const u = G(f);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const h = a.findKey(s, u);
      (!h || s[h] === void 0 || c === !0 || c === void 0 && s[h] !== !1) && (s[h || f] = le(l));
    }
    const i = (l, f) => a.forEach(l, (c, u) => o(c, u, f));
    if (a.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (a.isString(t) && (t = t.trim()) && !$n(t))
      i(qn(t), n);
    else if (a.isObject(t) && a.isIterable(t)) {
      let l = {}, f, c;
      for (const u of t) {
        if (!a.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        l[c = u[0]] = (f = l[c]) ? a.isArray(f) ? [...f, u[1]] : [f, u[1]] : u[1];
      }
      i(l, n);
    } else
      t != null && o(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = G(t), t) {
      const r = a.findKey(this, t);
      if (r) {
        const s = this[r];
        if (!n)
          return s;
        if (n === !0)
          return Mn(s);
        if (a.isFunction(n))
          return n.call(this, s, r);
        if (a.isRegExp(n))
          return n.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = G(t), t) {
      const r = a.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || we(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let s = !1;
    function o(i) {
      if (i = G(i), i) {
        const l = a.findKey(r, i);
        l && (!n || we(r, r[l], l, n)) && (delete r[l], s = !0);
      }
    }
    return a.isArray(t) ? t.forEach(o) : o(t), s;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, s = !1;
    for (; r--; ) {
      const o = n[r];
      (!t || we(this, this[o], o, t, !0)) && (delete this[o], s = !0);
    }
    return s;
  }
  normalize(t) {
    const n = this, r = {};
    return a.forEach(this, (s, o) => {
      const i = a.findKey(r, o);
      if (i) {
        n[i] = le(s), delete n[o];
        return;
      }
      const l = t ? zn(o) : String(o).trim();
      l !== o && delete n[o], n[l] = le(s), r[l] = !0;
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
    const r = (this[We] = this[We] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function o(i) {
      const l = G(i);
      r[l] || (Hn(s, i), r[l] = !0);
    }
    return a.isArray(t) ? t.forEach(o) : o(t), this;
  }
};
P.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
a.reduceDescriptors(P.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
a.freezeMethods(P);
function Se(e, t) {
  const n = this || te, r = t || n, s = P.from(r.headers);
  let o = r.data;
  return a.forEach(e, function(l) {
    o = l.call(n, o, s.normalize(), t ? t.status : void 0);
  }), s.normalize(), o;
}
function yt(e) {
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
function gt(e, t, n) {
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
function Jn(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function Wn(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let s = 0, o = 0, i;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const c = Date.now(), u = r[o];
    i || (i = c), n[s] = f, r[s] = c;
    let h = o, g = 0;
    for (; h !== s; )
      g += n[h++], h = h % e;
    if (s = (s + 1) % e, s === o && (o = (o + 1) % e), c - i < t)
      return;
    const E = u && c - u;
    return E ? Math.round(g * 1e3 / E) : void 0;
  };
}
function Vn(e, t) {
  let n = 0, r = 1e3 / t, s, o;
  const i = (c, u = Date.now()) => {
    n = u, s = null, o && (clearTimeout(o), o = null), e(...c);
  };
  return [(...c) => {
    const u = Date.now(), h = u - n;
    h >= r ? i(c, u) : (s = c, o || (o = setTimeout(() => {
      o = null, i(s);
    }, r - h)));
  }, () => s && i(s)];
}
const ue = (e, t, n = 3) => {
  let r = 0;
  const s = Wn(50, 250);
  return Vn((o) => {
    const i = o.loaded, l = o.lengthComputable ? o.total : void 0, f = i - r, c = s(f), u = i <= l;
    r = i;
    const h = {
      loaded: i,
      total: l,
      progress: l ? i / l : void 0,
      bytes: f,
      rate: c || void 0,
      estimated: c && l && u ? (l - i) / c : void 0,
      event: o,
      lengthComputable: l != null,
      [t ? "download" : "upload"]: !0
    };
    e(h);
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
}, Ke = (e) => (...t) => a.asap(() => e(...t)), Kn = O.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, O.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(O.origin),
  O.navigator && /(msie|trident)/i.test(O.navigator.userAgent)
) : () => !0, Xn = O.hasStandardBrowserEnv ? (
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
function Gn(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Qn(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function wt(e, t, n) {
  let r = !Gn(t);
  return e && (r || n == !1) ? Qn(e, t) : t;
}
const Xe = (e) => e instanceof P ? { ...e } : e;
function z(e, t) {
  t = t || {};
  const n = {};
  function r(c, u, h, g) {
    return a.isPlainObject(c) && a.isPlainObject(u) ? a.merge.call({ caseless: g }, c, u) : a.isPlainObject(u) ? a.merge({}, u) : a.isArray(u) ? u.slice() : u;
  }
  function s(c, u, h, g) {
    if (a.isUndefined(u)) {
      if (!a.isUndefined(c))
        return r(void 0, c, h, g);
    } else return r(c, u, h, g);
  }
  function o(c, u) {
    if (!a.isUndefined(u))
      return r(void 0, u);
  }
  function i(c, u) {
    if (a.isUndefined(u)) {
      if (!a.isUndefined(c))
        return r(void 0, c);
    } else return r(void 0, u);
  }
  function l(c, u, h) {
    if (h in t)
      return r(c, u);
    if (h in e)
      return r(void 0, c);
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
    headers: (c, u, h) => s(Xe(c), Xe(u), h, !0)
  };
  return a.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const h = a.hasOwnProp(f, u) ? f[u] : s, g = h(e[u], t[u], u);
    a.isUndefined(g) && h !== l || (n[u] = g);
  }), n;
}
const St = (e) => {
  const t = z({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: s, xsrfCookieName: o, headers: i, auth: l } = t;
  if (t.headers = i = P.from(i), t.url = mt(
    wt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), l && i.set(
    "Authorization",
    "Basic " + btoa(
      (l.username || "") + ":" + (l.password ? unescape(encodeURIComponent(l.password)) : "")
    )
  ), a.isFormData(n)) {
    if (O.hasStandardBrowserEnv || O.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (a.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), c = ["content-type", "content-length"];
      Object.entries(f).forEach(([u, h]) => {
        c.includes(u.toLowerCase()) && i.set(u, h);
      });
    }
  }
  if (O.hasStandardBrowserEnv && (r && a.isFunction(r) && (r = r(t)), r || r !== !1 && Kn(t.url))) {
    const f = s && o && Xn.read(o);
    f && i.set(s, f);
  }
  return t;
}, Zn = typeof XMLHttpRequest < "u", Yn = Zn && function(e) {
  return new Promise(function(n, r) {
    const s = St(e);
    let o = s.data;
    const i = P.from(s.headers).normalize();
    let { responseType: l, onUploadProgress: f, onDownloadProgress: c } = s, u, h, g, E, d;
    function m() {
      E && E(), d && d(), s.cancelToken && s.cancelToken.unsubscribe(u), s.signal && s.signal.removeEventListener("abort", u);
    }
    let p = new XMLHttpRequest();
    p.open(s.method.toUpperCase(), s.url, !0), p.timeout = s.timeout;
    function S() {
      if (!p)
        return;
      const R = P.from(
        "getAllResponseHeaders" in p && p.getAllResponseHeaders()
      ), D = {
        data: !l || l === "text" || l === "json" ? p.responseText : p.response,
        status: p.status,
        statusText: p.statusText,
        headers: R,
        config: e,
        request: p
      };
      gt(
        function(F) {
          n(F), m();
        },
        function(F) {
          r(F), m();
        },
        D
      ), p = null;
    }
    "onloadend" in p ? p.onloadend = S : p.onreadystatechange = function() {
      !p || p.readyState !== 4 || p.status === 0 && !(p.responseURL && p.responseURL.indexOf("file:") === 0) || setTimeout(S);
    }, p.onabort = function() {
      p && (r(new y("Request aborted", y.ECONNABORTED, e, p)), p = null);
    }, p.onerror = function(A) {
      const D = A && A.message ? A.message : "Network Error", v = new y(D, y.ERR_NETWORK, e, p);
      v.event = A || null, r(v), p = null;
    }, p.ontimeout = function() {
      let A = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
      const D = s.transitional || Le;
      s.timeoutErrorMessage && (A = s.timeoutErrorMessage), r(
        new y(
          A,
          D.clarifyTimeoutError ? y.ETIMEDOUT : y.ECONNABORTED,
          e,
          p
        )
      ), p = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in p && a.forEach(i.toJSON(), function(A, D) {
      p.setRequestHeader(D, A);
    }), a.isUndefined(s.withCredentials) || (p.withCredentials = !!s.withCredentials), l && l !== "json" && (p.responseType = s.responseType), c && ([g, d] = ue(c, !0), p.addEventListener("progress", g)), f && p.upload && ([h, E] = ue(f), p.upload.addEventListener("progress", h), p.upload.addEventListener("loadend", E)), (s.cancelToken || s.signal) && (u = (R) => {
      p && (r(!R || R.type ? new ne(null, e, p) : R), p.abort(), p = null);
    }, s.cancelToken && s.cancelToken.subscribe(u), s.signal && (s.signal.aborted ? u() : s.signal.addEventListener("abort", u)));
    const L = Jn(s.url);
    if (L && O.protocols.indexOf(L) === -1) {
      r(
        new y(
          "Unsupported protocol " + L + ":",
          y.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    p.send(o || null);
  });
}, er = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), s;
    const o = function(c) {
      if (!s) {
        s = !0, l();
        const u = c instanceof Error ? c : this.reason;
        r.abort(
          u instanceof y ? u : new ne(u instanceof Error ? u.message : u)
        );
      }
    };
    let i = t && setTimeout(() => {
      i = null, o(new y(`timeout of ${t}ms exceeded`, y.ETIMEDOUT));
    }, t);
    const l = () => {
      e && (i && clearTimeout(i), i = null, e.forEach((c) => {
        c.unsubscribe ? c.unsubscribe(o) : c.removeEventListener("abort", o);
      }), e = null);
    };
    e.forEach((c) => c.addEventListener("abort", o));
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
}, Ge = (e, t, n, r) => {
  const s = nr(e, t);
  let o = 0, i, l = (f) => {
    i || (i = !0, r && r(f));
  };
  return new ReadableStream(
    {
      async pull(f) {
        try {
          const { done: c, value: u } = await s.next();
          if (c) {
            l(), f.close();
            return;
          }
          let h = u.byteLength;
          if (n) {
            let g = o += h;
            n(g);
          }
          f.enqueue(new Uint8Array(u));
        } catch (c) {
          throw l(c), c;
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
}, Qe = 64 * 1024, { isFunction: ie } = a, sr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(a.global), { ReadableStream: Ze, TextEncoder: Ye } = a.global, et = (e, ...t) => {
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
  const { fetch: t, Request: n, Response: r } = e, s = t ? ie(t) : typeof fetch == "function", o = ie(n), i = ie(r);
  if (!s)
    return !1;
  const l = s && ie(Ze), f = s && (typeof Ye == "function" ? /* @__PURE__ */ ((d) => (m) => d.encode(m))(new Ye()) : async (d) => new Uint8Array(await new n(d).arrayBuffer())), c = o && l && et(() => {
    let d = !1;
    const m = new Ze(), p = new n(O.origin, {
      body: m,
      method: "POST",
      get duplex() {
        return d = !0, "half";
      }
    }).headers.has("Content-Type");
    return m.cancel(), d && !p;
  }), u = i && l && et(() => a.isReadableStream(new r("").body)), h = {
    stream: u && ((d) => d.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((d) => {
    !h[d] && (h[d] = (m, p) => {
      let S = m && m[d];
      if (S)
        return S.call(m);
      throw new y(
        `Response type '${d}' is not supported`,
        y.ERR_NOT_SUPPORT,
        p
      );
    });
  });
  const g = async (d) => {
    if (d == null)
      return 0;
    if (a.isBlob(d))
      return d.size;
    if (a.isSpecCompliantForm(d))
      return (await new n(O.origin, {
        method: "POST",
        body: d
      }).arrayBuffer()).byteLength;
    if (a.isArrayBufferView(d) || a.isArrayBuffer(d))
      return d.byteLength;
    if (a.isURLSearchParams(d) && (d = d + ""), a.isString(d))
      return (await f(d)).byteLength;
  }, E = async (d, m) => {
    const p = a.toFiniteNumber(d.getContentLength());
    return p ?? g(m);
  };
  return async (d) => {
    let {
      url: m,
      method: p,
      data: S,
      signal: L,
      cancelToken: R,
      timeout: A,
      onDownloadProgress: D,
      onUploadProgress: v,
      responseType: F,
      headers: be,
      withCredentials: re = "same-origin",
      fetchOptions: De
    } = St(d), Be = t || fetch;
    F = F ? (F + "").toLowerCase() : "text";
    let se = er(
      [L, R && R.toAbortSignal()],
      A
    ), X = null;
    const q = se && se.unsubscribe && (() => {
      se.unsubscribe();
    });
    let ke;
    try {
      if (v && c && p !== "get" && p !== "head" && (ke = await E(be, S)) !== 0) {
        let I = new n(m, {
          method: "POST",
          body: S,
          duplex: "half"
        }), H;
        if (a.isFormData(S) && (H = I.headers.get("content-type")) && be.setContentType(H), I.body) {
          const [ye, oe] = Ve(
            ke,
            ue(Ke(v))
          );
          S = Ge(I.body, Qe, ye, oe);
        }
      }
      a.isString(re) || (re = re ? "include" : "omit");
      const C = o && "credentials" in n.prototype, je = {
        ...De,
        signal: se,
        method: p.toUpperCase(),
        headers: be.normalize().toJSON(),
        body: S,
        duplex: "half",
        credentials: C ? re : void 0
      };
      X = o && new n(m, je);
      let j = await (o ? Be(X, De) : Be(m, je));
      const Ie = u && (F === "stream" || F === "response");
      if (u && (D || Ie && q)) {
        const I = {};
        ["status", "statusText", "headers"].forEach((ve) => {
          I[ve] = j[ve];
        });
        const H = a.toFiniteNumber(j.headers.get("content-length")), [ye, oe] = D && Ve(
          H,
          ue(Ke(D), !0)
        ) || [];
        j = new r(
          Ge(j.body, Qe, ye, () => {
            oe && oe(), q && q();
          }),
          I
        );
      }
      F = F || "text";
      let Ct = await h[a.findKey(h, F) || "text"](
        j,
        d
      );
      return !Ie && q && q(), await new Promise((I, H) => {
        gt(I, H, {
          data: Ct,
          headers: P.from(j.headers),
          status: j.status,
          statusText: j.statusText,
          config: d,
          request: X
        });
      });
    } catch (C) {
      throw q && q(), C && C.name === "TypeError" && /Load failed|fetch/i.test(C.message) ? Object.assign(
        new y(
          "Network Error",
          y.ERR_NETWORK,
          d,
          X,
          C && C.response
        ),
        {
          cause: C.cause || C
        }
      ) : y.from(C, C && C.code, d, X, C && C.response);
    }
  };
}, ir = /* @__PURE__ */ new Map(), Rt = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: s } = t, o = [r, s, n];
  let i = o.length, l = i, f, c, u = ir;
  for (; l--; )
    f = o[l], c = u.get(f), c === void 0 && u.set(f, c = l ? /* @__PURE__ */ new Map() : or(t)), u = c;
  return c;
};
Rt();
const Ue = {
  http: Tn,
  xhr: Yn,
  fetch: {
    get: Rt
  }
};
a.forEach(Ue, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const tt = (e) => `- ${e}`, ar = (e) => a.isFunction(e) || e === null || e === !1;
function lr(e, t) {
  e = a.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, s;
  const o = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let l;
    if (s = r, !ar(r) && (s = Ue[(l = String(r)).toLowerCase()], s === void 0))
      throw new y(`Unknown adapter '${l}'`);
    if (s && (a.isFunction(s) || (s = s.get(t))))
      break;
    o[l || "#" + i] = s;
  }
  if (!s) {
    const i = Object.entries(o).map(
      ([f, c]) => `adapter ${f} ` + (c === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let l = n ? i.length > 1 ? `since :
` + i.map(tt).join(`
`) : " " + tt(i[0]) : "as no adapter specified";
    throw new y(
      "There is no suitable adapter to dispatch the request " + l,
      "ERR_NOT_SUPPORT"
    );
  }
  return s;
}
const Et = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: lr,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Ue
};
function Re(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new ne(null, e);
}
function nt(e) {
  return Re(e), e.headers = P.from(e.headers), e.data = Se.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Et.getAdapter(e.adapter || te.adapter, e)(e).then(
    function(r) {
      return Re(e), r.data = Se.call(e, e.transformResponse, r), r.headers = P.from(r.headers), r;
    },
    function(r) {
      return yt(r) || (Re(e), r && r.response && (r.response.data = Se.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = P.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const Tt = "1.14.0", me = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  me[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const rt = {};
me.transitional = function(t, n, r) {
  function s(o, i) {
    return "[Axios v" + Tt + "] Transitional option '" + o + "'" + i + (r ? ". " + r : "");
  }
  return (o, i, l) => {
    if (t === !1)
      throw new y(
        s(i, " has been removed" + (n ? " in " + n : "")),
        y.ERR_DEPRECATED
      );
    return n && !rt[i] && (rt[i] = !0, console.warn(
      s(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(o, i, l) : !0;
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
const ce = {
  assertOptions: cr,
  validators: me
}, U = ce.validators;
let $ = class {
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = z(this.defaults, n);
    const { transitional: r, paramsSerializer: s, headers: o } = n;
    r !== void 0 && ce.assertOptions(
      r,
      {
        silentJSONParsing: U.transitional(U.boolean),
        forcedJSONParsing: U.transitional(U.boolean),
        clarifyTimeoutError: U.transitional(U.boolean),
        legacyInterceptorReqResOrdering: U.transitional(U.boolean)
      },
      !1
    ), s != null && (a.isFunction(s) ? n.paramsSerializer = {
      serialize: s
    } : ce.assertOptions(
      s,
      {
        encode: U.function,
        serialize: U.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), ce.assertOptions(
      n,
      {
        baseUrl: U.spelling("baseURL"),
        withXsrfToken: U.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let i = o && a.merge(o.common, o[n.method]);
    o && a.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (d) => {
      delete o[d];
    }), n.headers = P.concat(i, o);
    const l = [];
    let f = !0;
    this.interceptors.request.forEach(function(m) {
      if (typeof m.runWhen == "function" && m.runWhen(n) === !1)
        return;
      f = f && m.synchronous;
      const p = n.transitional || Le;
      p && p.legacyInterceptorReqResOrdering ? l.unshift(m.fulfilled, m.rejected) : l.push(m.fulfilled, m.rejected);
    });
    const c = [];
    this.interceptors.response.forEach(function(m) {
      c.push(m.fulfilled, m.rejected);
    });
    let u, h = 0, g;
    if (!f) {
      const d = [nt.bind(this), void 0];
      for (d.unshift(...l), d.push(...c), g = d.length, u = Promise.resolve(n); h < g; )
        u = u.then(d[h++], d[h++]);
      return u;
    }
    g = l.length;
    let E = n;
    for (; h < g; ) {
      const d = l[h++], m = l[h++];
      try {
        E = d(E);
      } catch (p) {
        m.call(this, p);
        break;
      }
    }
    try {
      u = nt.call(this, E);
    } catch (d) {
      return Promise.reject(d);
    }
    for (h = 0, g = c.length; h < g; )
      u = u.then(c[h++], c[h++]);
    return u;
  }
  getUri(t) {
    t = z(this.defaults, t);
    const n = wt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return mt(n, t.params, t.paramsSerializer);
  }
};
a.forEach(["delete", "get", "head", "options"], function(t) {
  $.prototype[t] = function(n, r) {
    return this.request(
      z(r || {}, {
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
        z(l || {}, {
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
  $.prototype[t] = n(), $.prototype[t + "Form"] = n(!0);
});
let ur = class Ot {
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
      r.reason || (r.reason = new ne(o, i, l), n(r.reason));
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
      token: new Ot(function(s) {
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
function At(e) {
  const t = new $(e), n = st($.prototype.request, t);
  return a.extend(n, $.prototype, t, { allOwnKeys: !0 }), a.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(s) {
    return At(z(e, s));
  }, n;
}
const w = At(te);
w.Axios = $;
w.CanceledError = ne;
w.CancelToken = ur;
w.isCancel = yt;
w.VERSION = Tt;
w.toFormData = he;
w.AxiosError = y;
w.Cancel = w.CanceledError;
w.all = function(t) {
  return Promise.all(t);
};
w.spread = dr;
w.isAxiosError = fr;
w.mergeConfig = z;
w.AxiosHeaders = P;
w.formToJSON = (e) => bt(a.isHTMLForm(e) ? new FormData(e) : e);
w.getAdapter = Et.getAdapter;
w.HttpStatusCode = Ae;
w.default = w;
const {
  Axios: Pr,
  AxiosError: _r,
  CanceledError: Lr,
  isCancel: Fr,
  CancelToken: Ur,
  VERSION: Dr,
  all: Br,
  Cancel: kr,
  isAxiosError: jr,
  spread: Ir,
  toFormData: vr,
  AxiosHeaders: qr,
  HttpStatusCode: Mr,
  formToJSON: $r,
  getAdapter: zr,
  mergeConfig: Hr
} = w, J = w.create({ baseURL: "/api/v1/notifications" }), Q = {
  list: () => J.get("/templates").then((e) => e.data),
  get: (e) => J.get(`/templates/${e}`).then((t) => t.data),
  create: (e) => J.post("/templates", e).then((t) => t.data),
  update: (e, t) => J.put(`/templates/${e}`, t).then((n) => n.data),
  delete: (e) => J.delete(`/templates/${e}`)
}, pr = {
  list: () => J.get("/logs").then((e) => e.data)
};
function hr() {
  const [e, t] = W([]), [n, r] = W(!0), s = Ne();
  xe(() => {
    Q.list().then(t).catch(() => t([])).finally(() => r(!1));
  }, []);
  const o = async (i) => {
    await Q.delete(i), t((l) => l.filter((f) => f.id !== i));
  };
  return /* @__PURE__ */ T("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ T("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ b("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📧 Notification Templates" }),
      /* @__PURE__ */ T("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ b("button", { onClick: () => s("logs"), style: _.btnSec, children: "📋 Delivery Log" }),
        /* @__PURE__ */ b("button", { onClick: () => s("new"), style: _.btnPri, children: "+ New Template" })
      ] })
    ] }),
    n ? /* @__PURE__ */ b("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ T("table", { style: _.table, children: [
      /* @__PURE__ */ b("thead", { children: /* @__PURE__ */ b("tr", { children: ["Name", "Channel", "Subject", "Actions"].map((i) => /* @__PURE__ */ b("th", { style: _.th, children: i }, i)) }) }),
      /* @__PURE__ */ b("tbody", { children: e.length === 0 ? /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", { colSpan: 4, style: { ..._.td, textAlign: "center", color: "#64748b" }, children: "No templates yet" }) }) : e.map((i) => /* @__PURE__ */ T("tr", { style: _.tr, children: [
        /* @__PURE__ */ b("td", { style: { ..._.td, color: "#6366f1", cursor: "pointer" }, onClick: () => s(`${i.id}`), children: i.name }),
        /* @__PURE__ */ b("td", { style: _.td, children: /* @__PURE__ */ b("span", { style: _.badge(i.channel), children: i.channel }) }),
        /* @__PURE__ */ b("td", { style: _.td, children: i.subjectTemplate || "—" }),
        /* @__PURE__ */ T("td", { style: _.td, children: [
          /* @__PURE__ */ b("button", { onClick: () => s(`${i.id}`), style: _.link, children: "Edit" }),
          /* @__PURE__ */ b("button", { onClick: () => o(i.id), style: { ..._.link, color: "#f87171" }, children: "Delete" })
        ] })
      ] }, i.id)) })
    ] })
  ] });
}
const _ = {
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  btnPri: { padding: "0.4rem 0.8rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.78rem", fontWeight: 600 },
  btnSec: { padding: "0.4rem 0.8rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.78rem" },
  link: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: "0.75rem", marginRight: "0.5rem" },
  badge: (e) => ({
    padding: "0.1rem 0.4rem",
    borderRadius: "0.75rem",
    fontSize: "0.65rem",
    fontWeight: 600,
    background: e === "EMAIL" ? "#1e3a5f" : e === "SMS" ? "#3f3f1e" : "#1e3f2e",
    color: e === "EMAIL" ? "#60a5fa" : e === "SMS" ? "#fbbf24" : "#4ade80"
  })
}, mr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: hr
}, Symbol.toStringTag, { value: "Module" })), br = ["EMAIL", "SMS", "IN_APP"];
function yr() {
  const { id: e } = _t(), t = Ne(), n = !e || e === "new", [r, s] = W({ name: "", channel: "EMAIL", subjectTemplate: "", bodyTemplate: "" }), [o, i] = W(!1);
  xe(() => {
    n || Q.get(e).then(s).catch(() => t("/"));
  }, [e]);
  const l = async () => {
    i(!0);
    try {
      n ? await Q.create(r) : await Q.update(e, r), t("/");
    } finally {
      i(!1);
    }
  }, f = (c, u) => s((h) => ({ ...h, [c]: u }));
  return /* @__PURE__ */ T("div", { style: { padding: "1.5rem", maxWidth: "48rem" }, children: [
    /* @__PURE__ */ b("h2", { style: { color: "#f1f5f9", fontSize: "1.1rem", marginTop: 0 }, children: n ? "➕ New Template" : "✏️ Edit Template" }),
    /* @__PURE__ */ T("div", { style: x.field, children: [
      /* @__PURE__ */ b("label", { style: x.label, children: "Name" }),
      /* @__PURE__ */ b("input", { style: x.input, value: r.name, onChange: (c) => f("name", c.target.value), placeholder: "e.g. sla-warning" })
    ] }),
    /* @__PURE__ */ T("div", { style: x.field, children: [
      /* @__PURE__ */ b("label", { style: x.label, children: "Channel" }),
      /* @__PURE__ */ b("select", { style: x.input, value: r.channel, onChange: (c) => f("channel", c.target.value), children: br.map((c) => /* @__PURE__ */ b("option", { value: c, children: c }, c)) })
    ] }),
    r.channel !== "SMS" && /* @__PURE__ */ T("div", { style: x.field, children: [
      /* @__PURE__ */ b("label", { style: x.label, children: "Subject" }),
      /* @__PURE__ */ b("input", { style: x.input, value: r.subjectTemplate || "", onChange: (c) => f("subjectTemplate", c.target.value), placeholder: "e.g. SLA Warning for ${caseId}" })
    ] }),
    /* @__PURE__ */ T("div", { style: x.field, children: [
      /* @__PURE__ */ b("label", { style: x.label, children: "Body Template" }),
      /* @__PURE__ */ b(
        "textarea",
        {
          style: { ...x.input, minHeight: "10rem", fontFamily: "monospace", fontSize: "0.78rem" },
          value: r.bodyTemplate,
          onChange: (c) => f("bodyTemplate", c.target.value),
          placeholder: "Use ${variable} for placeholders"
        }
      )
    ] }),
    /* @__PURE__ */ T("div", { style: { display: "flex", gap: "0.5rem", marginTop: "1rem" }, children: [
      /* @__PURE__ */ b("button", { onClick: l, disabled: o, style: x.btnPri, children: o ? "Saving..." : "Save" }),
      /* @__PURE__ */ b("button", { onClick: () => t("/"), style: x.btnSec, children: "Cancel" })
    ] })
  ] });
}
const x = {
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  btnSec: { padding: "0.45rem 1rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.8rem" }
}, gr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: yr
}, Symbol.toStringTag, { value: "Module" }));
function wr() {
  const [e, t] = W([]), [n, r] = W(!0), s = Ne();
  return xe(() => {
    pr.list().then(t).catch(() => t([])).finally(() => r(!1));
  }, []), /* @__PURE__ */ T("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ T("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ b("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📋 Delivery Log" }),
      /* @__PURE__ */ b("button", { onClick: () => s("/"), style: k.btnSec, children: "← Templates" })
    ] }),
    n ? /* @__PURE__ */ b("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ T("table", { style: k.table, children: [
      /* @__PURE__ */ b("thead", { children: /* @__PURE__ */ b("tr", { children: ["Recipient", "Channel", "Subject", "Status", "Sent At"].map((o) => /* @__PURE__ */ b("th", { style: k.th, children: o }, o)) }) }),
      /* @__PURE__ */ b("tbody", { children: e.length === 0 ? /* @__PURE__ */ b("tr", { children: /* @__PURE__ */ b("td", { colSpan: 5, style: { ...k.td, textAlign: "center", color: "#64748b" }, children: "No delivery logs" }) }) : e.map((o) => /* @__PURE__ */ T("tr", { style: k.tr, children: [
        /* @__PURE__ */ b("td", { style: k.td, children: o.recipient }),
        /* @__PURE__ */ b("td", { style: k.td, children: o.channel }),
        /* @__PURE__ */ b("td", { style: k.td, children: o.subject || "—" }),
        /* @__PURE__ */ b("td", { style: k.td, children: /* @__PURE__ */ b("span", { style: { color: o.status === "SENT" ? "#4ade80" : o.status === "FAILED" ? "#f87171" : "#fbbf24" }, children: o.status }) }),
        /* @__PURE__ */ b("td", { style: k.td, children: o.sentAt ? new Date(o.sentAt).toLocaleString() : "—" })
      ] }, o.id)) })
    ] })
  ] });
}
const k = {
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  btnSec: { padding: "0.4rem 0.8rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.78rem" }
}, Sr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: wr
}, Symbol.toStringTag, { value: "Module" }));
export {
  Ar as default,
  Or as navItems,
  Ut as routes
};
