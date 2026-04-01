import { jsx as c, jsxs as y, Fragment as q } from "react/jsx-runtime";
import { lazy as Ve, Suspense as tn, useState as D, useEffect as we, useRef as nt, useCallback as se } from "react";
import { Routes as nn, Route as rn, useNavigate as Tt, useParams as on } from "react-router-dom";
const sn = Ve(() => Promise.resolve().then(() => zr)), an = Ve(() => Promise.resolve().then(() => oo)), ln = Ve(() => Promise.resolve().then(() => so)), cn = [
  { path: "/studio/flows", element: /* @__PURE__ */ c(sn, {}) },
  { path: "/studio/flows/instances", element: /* @__PURE__ */ c(ln, {}) },
  { path: "/studio/flows/:id", element: /* @__PURE__ */ c(an, {}) }
], uo = [
  { label: "Flows", path: "/studio/flows", icon: "🔀" }
];
function fo() {
  return /* @__PURE__ */ c(tn, { fallback: /* @__PURE__ */ c("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Workflow..." }), children: /* @__PURE__ */ c(nn, { children: cn.map((e) => /* @__PURE__ */ c(rn, { path: e.path.replace("/studio/flows", ""), element: e.element }, e.path)) }) });
}
function Ct(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: un } = Object.prototype, { getPrototypeOf: Je } = Object, { iterator: Ie, toStringTag: At } = Symbol, ke = /* @__PURE__ */ ((e) => (t) => {
  const n = un.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), Q = (e) => (e = e.toLowerCase(), (t) => ke(t) === e), Le = (e) => (t) => typeof t === e, { isArray: be } = Array, me = Le("undefined");
function Re(e) {
  return e !== null && !me(e) && e.constructor !== null && !me(e.constructor) && H(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const xt = Q("ArrayBuffer");
function dn(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && xt(e.buffer), t;
}
const fn = Le("string"), H = Le("function"), Ot = Le("number"), Ee = (e) => e !== null && typeof e == "object", pn = (e) => e === !0 || e === !1, Ne = (e) => {
  if (ke(e) !== "object")
    return !1;
  const t = Je(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(At in e) && !(Ie in e);
}, hn = (e) => {
  if (!Ee(e) || Re(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, mn = Q("Date"), bn = Q("File"), gn = (e) => !!(e && typeof e.uri < "u"), yn = (e) => e && typeof e.getParts < "u", wn = Q("Blob"), Sn = Q("FileList"), Rn = (e) => Ee(e) && H(e.pipe);
function En() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const rt = En(), ot = typeof rt.FormData < "u" ? rt.FormData : void 0, vn = (e) => {
  let t;
  return e && (ot && e instanceof ot || H(e.append) && ((t = ke(e)) === "formdata" || // detect form-data instance
  t === "object" && H(e.toString) && e.toString() === "[object FormData]"));
}, Tn = Q("URLSearchParams"), [Cn, An, xn, On] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(Q), Nn = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function ve(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), be(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (Re(e))
      return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = s.length;
    let a;
    for (r = 0; r < i; r++)
      a = s[r], t.call(null, e[a], a, e);
  }
}
function Nt(e, t) {
  if (Re(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const le = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Pt = (e) => !me(e) && e !== le;
function He() {
  const { caseless: e, skipUndefined: t } = Pt(this) && this || {}, n = {}, r = (o, s) => {
    if (s === "__proto__" || s === "constructor" || s === "prototype")
      return;
    const i = e && Nt(n, s) || s;
    Ne(n[i]) && Ne(o) ? n[i] = He(n[i], o) : Ne(o) ? n[i] = He({}, o) : be(o) ? n[i] = o.slice() : (!t || !me(o)) && (n[i] = o);
  };
  for (let o = 0, s = arguments.length; o < s; o++)
    arguments[o] && ve(arguments[o], r);
  return n;
}
const Pn = (e, t, n, { allOwnKeys: r } = {}) => (ve(
  t,
  (o, s) => {
    n && H(o) ? Object.defineProperty(e, s, {
      value: Ct(o, n),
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
), e), Dn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), _n = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, In = (e, t, n, r) => {
  let o, s, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
      i = o[s], (!r || r(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = n !== !1 && Je(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, kn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, Ln = (e) => {
  if (!e) return null;
  if (be(e)) return e;
  let t = e.length;
  if (!Ot(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, Fn = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Je(Uint8Array)), Bn = (e, t) => {
  const r = (e && e[Ie]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const s = o.value;
    t.call(e, s[0], s[1]);
  }
}, Un = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, Mn = Q("HTMLFormElement"), jn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), it = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), $n = Q("RegExp"), Dt = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  ve(n, (o, s) => {
    let i;
    (i = t(o, s, e)) !== !1 && (r[s] = i || o);
  }), Object.defineProperties(e, r);
}, Hn = (e) => {
  Dt(e, (t, n) => {
    if (H(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
      return !1;
    const r = e[n];
    if (H(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, zn = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((s) => {
      n[s] = !0;
    });
  };
  return be(e) ? r(e) : r(String(e).split(t)), n;
}, Wn = () => {
}, qn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function Vn(e) {
  return !!(e && H(e.append) && e[At] === "FormData" && e[Ie]);
}
const Jn = (e) => {
  const t = new Array(10), n = (r, o) => {
    if (Ee(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (Re(r))
        return r;
      if (!("toJSON" in r)) {
        t[o] = r;
        const s = be(r) ? [] : {};
        return ve(r, (i, a) => {
          const f = n(i, o + 1);
          !me(f) && (s[a] = f);
        }), t[o] = void 0, s;
      }
    }
    return r;
  };
  return n(e, 0);
}, Kn = Q("AsyncFunction"), Yn = (e) => e && (Ee(e) || H(e)) && H(e.then) && H(e.catch), _t = ((e, t) => e ? setImmediate : t ? ((n, r) => (le.addEventListener(
  "message",
  ({ source: o, data: s }) => {
    o === le && s === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), le.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", H(le.postMessage)), Gn = typeof queueMicrotask < "u" ? queueMicrotask.bind(le) : typeof process < "u" && process.nextTick || _t, Xn = (e) => e != null && H(e[Ie]), d = {
  isArray: be,
  isArrayBuffer: xt,
  isBuffer: Re,
  isFormData: vn,
  isArrayBufferView: dn,
  isString: fn,
  isNumber: Ot,
  isBoolean: pn,
  isObject: Ee,
  isPlainObject: Ne,
  isEmptyObject: hn,
  isReadableStream: Cn,
  isRequest: An,
  isResponse: xn,
  isHeaders: On,
  isUndefined: me,
  isDate: mn,
  isFile: bn,
  isReactNativeBlob: gn,
  isReactNative: yn,
  isBlob: wn,
  isRegExp: $n,
  isFunction: H,
  isStream: Rn,
  isURLSearchParams: Tn,
  isTypedArray: Fn,
  isFileList: Sn,
  forEach: ve,
  merge: He,
  extend: Pn,
  trim: Nn,
  stripBOM: Dn,
  inherits: _n,
  toFlatObject: In,
  kindOf: ke,
  kindOfTest: Q,
  endsWith: kn,
  toArray: Ln,
  forEachEntry: Bn,
  matchAll: Un,
  isHTMLForm: Mn,
  hasOwnProperty: it,
  hasOwnProp: it,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: Dt,
  freezeMethods: Hn,
  toObjectSet: zn,
  toCamelCase: jn,
  noop: Wn,
  toFiniteNumber: qn,
  findKey: Nt,
  global: le,
  isContextDefined: Pt,
  isSpecCompliantForm: Vn,
  toJSONObject: Jn,
  isAsyncFn: Kn,
  isThenable: Yn,
  setImmediate: _t,
  asap: Gn,
  isIterable: Xn
};
let S = class It extends Error {
  static from(t, n, r, o, s, i) {
    const a = new It(t.message, n || t.code, r, o, s);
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
      config: d.toJSONObject(this.config),
      code: this.code,
      status: this.status
    };
  }
};
S.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
S.ERR_BAD_OPTION = "ERR_BAD_OPTION";
S.ECONNABORTED = "ECONNABORTED";
S.ETIMEDOUT = "ETIMEDOUT";
S.ERR_NETWORK = "ERR_NETWORK";
S.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
S.ERR_DEPRECATED = "ERR_DEPRECATED";
S.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
S.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
S.ERR_CANCELED = "ERR_CANCELED";
S.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
S.ERR_INVALID_URL = "ERR_INVALID_URL";
const Qn = null;
function ze(e) {
  return d.isPlainObject(e) || d.isArray(e);
}
function kt(e) {
  return d.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ue(e, t, n) {
  return e ? e.concat(t).map(function(o, s) {
    return o = kt(o), !n && s ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function Zn(e) {
  return d.isArray(e) && !e.some(ze);
}
const er = d.toFlatObject(d, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Fe(e, t, n) {
  if (!d.isObject(e))
    throw new TypeError("target must be an object");
  t = t || new FormData(), n = d.toFlatObject(
    n,
    {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    },
    !1,
    function(g, b) {
      return !d.isUndefined(b[g]);
    }
  );
  const r = n.metaTokens, o = n.visitor || u, s = n.dots, i = n.indexes, f = (n.Blob || typeof Blob < "u" && Blob) && d.isSpecCompliantForm(t);
  if (!d.isFunction(o))
    throw new TypeError("visitor must be a function");
  function l(p) {
    if (p === null) return "";
    if (d.isDate(p))
      return p.toISOString();
    if (d.isBoolean(p))
      return p.toString();
    if (!f && d.isBlob(p))
      throw new S("Blob is not supported. Use a Buffer instead.");
    return d.isArrayBuffer(p) || d.isTypedArray(p) ? f && typeof Blob == "function" ? new Blob([p]) : Buffer.from(p) : p;
  }
  function u(p, g, b) {
    let x = p;
    if (d.isReactNative(t) && d.isReactNativeBlob(p))
      return t.append(Ue(b, g, s), l(p)), !1;
    if (p && !b && typeof p == "object") {
      if (d.endsWith(g, "{}"))
        g = r ? g : g.slice(0, -2), p = JSON.stringify(p);
      else if (d.isArray(p) && Zn(p) || (d.isFileList(p) || d.endsWith(g, "[]")) && (x = d.toArray(p)))
        return g = kt(g), x.forEach(function(P, I) {
          !(d.isUndefined(P) || P === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? Ue([g], I, s) : i === null ? g : g + "[]",
            l(P)
          );
        }), !1;
    }
    return ze(p) ? !0 : (t.append(Ue(b, g, s), l(p)), !1);
  }
  const h = [], v = Object.assign(er, {
    defaultVisitor: u,
    convertValue: l,
    isVisitable: ze
  });
  function A(p, g) {
    if (!d.isUndefined(p)) {
      if (h.indexOf(p) !== -1)
        throw Error("Circular reference detected in " + g.join("."));
      h.push(p), d.forEach(p, function(x, B) {
        (!(d.isUndefined(x) || x === null) && o.call(t, x, d.isString(B) ? B.trim() : B, g, v)) === !0 && A(x, g ? g.concat(B) : [B]);
      }), h.pop();
    }
  }
  if (!d.isObject(e))
    throw new TypeError("data must be an object");
  return A(e), t;
}
function st(e) {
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
function Ke(e, t) {
  this._pairs = [], e && Fe(e, this, t);
}
const Lt = Ke.prototype;
Lt.append = function(t, n) {
  this._pairs.push([t, n]);
};
Lt.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, st);
  } : st;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function tr(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function Ft(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || tr, o = d.isFunction(n) ? {
    serialize: n
  } : n, s = o && o.serialize;
  let i;
  if (s ? i = s(t, o) : i = d.isURLSearchParams(t) ? t.toString() : new Ke(t, o).toString(r), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class at {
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
    d.forEach(this.handlers, function(r) {
      r !== null && t(r);
    });
  }
}
const Ye = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, nr = typeof URLSearchParams < "u" ? URLSearchParams : Ke, rr = typeof FormData < "u" ? FormData : null, or = typeof Blob < "u" ? Blob : null, ir = {
  isBrowser: !0,
  classes: {
    URLSearchParams: nr,
    FormData: rr,
    Blob: or
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Ge = typeof window < "u" && typeof document < "u", We = typeof navigator == "object" && navigator || void 0, sr = Ge && (!We || ["ReactNative", "NativeScript", "NS"].indexOf(We.product) < 0), ar = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", lr = Ge && window.location.href || "http://localhost", cr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Ge,
  hasStandardBrowserEnv: sr,
  hasStandardBrowserWebWorkerEnv: ar,
  navigator: We,
  origin: lr
}, Symbol.toStringTag, { value: "Module" })), U = {
  ...cr,
  ...ir
};
function ur(e, t) {
  return Fe(e, new U.classes.URLSearchParams(), {
    visitor: function(n, r, o, s) {
      return U.isNode && d.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function dr(e) {
  return d.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function fr(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let s;
  for (r = 0; r < o; r++)
    s = n[r], t[s] = e[s];
  return t;
}
function Bt(e) {
  function t(n, r, o, s) {
    let i = n[s++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), f = s >= n.length;
    return i = !i && d.isArray(o) ? o.length : i, f ? (d.hasOwnProp(o, i) ? o[i] = [o[i], r] : o[i] = r, !a) : ((!o[i] || !d.isObject(o[i])) && (o[i] = []), t(n, r, o[i], s) && d.isArray(o[i]) && (o[i] = fr(o[i])), !a);
  }
  if (d.isFormData(e) && d.isFunction(e.entries)) {
    const n = {};
    return d.forEachEntry(e, (r, o) => {
      t(dr(r), o, n, 0);
    }), n;
  }
  return null;
}
function pr(e, t, n) {
  if (d.isString(e))
    try {
      return (t || JSON.parse)(e), d.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const Te = {
  transitional: Ye,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, s = d.isObject(t);
      if (s && d.isHTMLForm(t) && (t = new FormData(t)), d.isFormData(t))
        return o ? JSON.stringify(Bt(t)) : t;
      if (d.isArrayBuffer(t) || d.isBuffer(t) || d.isStream(t) || d.isFile(t) || d.isBlob(t) || d.isReadableStream(t))
        return t;
      if (d.isArrayBufferView(t))
        return t.buffer;
      if (d.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (s) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return ur(t, this.formSerializer).toString();
        if ((a = d.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return Fe(
            a ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return s || o ? (n.setContentType("application/json", !1), pr(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || Te.transitional, r = n && n.forcedJSONParsing, o = this.responseType === "json";
      if (d.isResponse(t) || d.isReadableStream(t))
        return t;
      if (t && d.isString(t) && (r && !this.responseType || o)) {
        const i = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (a) {
          if (i)
            throw a.name === "SyntaxError" ? S.from(a, S.ERR_BAD_RESPONSE, this, null, this.response) : a;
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
    FormData: U.classes.FormData,
    Blob: U.classes.Blob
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
d.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  Te.headers[e] = {};
});
const hr = d.toObjectSet([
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
]), mr = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim(), !(!n || t[n] && hr[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, lt = Symbol("internals");
function ye(e) {
  return e && String(e).trim().toLowerCase();
}
function Pe(e) {
  return e === !1 || e == null ? e : d.isArray(e) ? e.map(Pe) : String(e).replace(/[\r\n]+$/, "");
}
function br(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const gr = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Me(e, t, n, r, o) {
  if (d.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!d.isString(t)) {
    if (d.isString(r))
      return t.indexOf(r) !== -1;
    if (d.isRegExp(r))
      return r.test(t);
  }
}
function yr(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function wr(e, t) {
  const n = d.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function(o, s, i) {
        return this[r].call(this, t, o, s, i);
      },
      configurable: !0
    });
  });
}
let z = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function s(a, f, l) {
      const u = ye(f);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const h = d.findKey(o, u);
      (!h || o[h] === void 0 || l === !0 || l === void 0 && o[h] !== !1) && (o[h || f] = Pe(a));
    }
    const i = (a, f) => d.forEach(a, (l, u) => s(l, u, f));
    if (d.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (d.isString(t) && (t = t.trim()) && !gr(t))
      i(mr(t), n);
    else if (d.isObject(t) && d.isIterable(t)) {
      let a = {}, f, l;
      for (const u of t) {
        if (!d.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        a[l = u[0]] = (f = a[l]) ? d.isArray(f) ? [...f, u[1]] : [f, u[1]] : u[1];
      }
      i(a, n);
    } else
      t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = ye(t), t) {
      const r = d.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return br(o);
        if (d.isFunction(n))
          return n.call(this, o, r);
        if (d.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = ye(t), t) {
      const r = d.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Me(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function s(i) {
      if (i = ye(i), i) {
        const a = d.findKey(r, i);
        a && (!n || Me(r, r[a], a, n)) && (delete r[a], o = !0);
      }
    }
    return d.isArray(t) ? t.forEach(s) : s(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || Me(this, this[s], s, t, !0)) && (delete this[s], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return d.forEach(this, (o, s) => {
      const i = d.findKey(r, s);
      if (i) {
        n[i] = Pe(o), delete n[s];
        return;
      }
      const a = t ? yr(s) : String(s).trim();
      a !== s && delete n[s], n[a] = Pe(o), r[a] = !0;
    }), this;
  }
  concat(...t) {
    return this.constructor.concat(this, ...t);
  }
  toJSON(t) {
    const n = /* @__PURE__ */ Object.create(null);
    return d.forEach(this, (r, o) => {
      r != null && r !== !1 && (n[o] = t && d.isArray(r) ? r.join(", ") : r);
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
    const r = (this[lt] = this[lt] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function s(i) {
      const a = ye(i);
      r[a] || (wr(o, i), r[a] = !0);
    }
    return d.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
z.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
d.reduceDescriptors(z.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
d.freezeMethods(z);
function je(e, t) {
  const n = this || Te, r = t || n, o = z.from(r.headers);
  let s = r.data;
  return d.forEach(e, function(a) {
    s = a.call(n, s, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), s;
}
function Ut(e) {
  return !!(e && e.__CANCEL__);
}
let Ce = class extends S {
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
    super(t ?? "canceled", S.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function Mt(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(
    new S(
      "Request failed with status code " + n.status,
      [S.ERR_BAD_REQUEST, S.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],
      n.config,
      n.request,
      n
    )
  );
}
function Sr(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function Rr(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, s = 0, i;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const l = Date.now(), u = r[s];
    i || (i = l), n[o] = f, r[o] = l;
    let h = s, v = 0;
    for (; h !== o; )
      v += n[h++], h = h % e;
    if (o = (o + 1) % e, o === s && (s = (s + 1) % e), l - i < t)
      return;
    const A = u && l - u;
    return A ? Math.round(v * 1e3 / A) : void 0;
  };
}
function Er(e, t) {
  let n = 0, r = 1e3 / t, o, s;
  const i = (l, u = Date.now()) => {
    n = u, o = null, s && (clearTimeout(s), s = null), e(...l);
  };
  return [(...l) => {
    const u = Date.now(), h = u - n;
    h >= r ? i(l, u) : (o = l, s || (s = setTimeout(() => {
      s = null, i(o);
    }, r - h)));
  }, () => o && i(o)];
}
const _e = (e, t, n = 3) => {
  let r = 0;
  const o = Rr(50, 250);
  return Er((s) => {
    const i = s.loaded, a = s.lengthComputable ? s.total : void 0, f = i - r, l = o(f), u = i <= a;
    r = i;
    const h = {
      loaded: i,
      total: a,
      progress: a ? i / a : void 0,
      bytes: f,
      rate: l || void 0,
      estimated: l && a && u ? (a - i) / l : void 0,
      event: s,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(h);
  }, n);
}, ct = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, ut = (e) => (...t) => d.asap(() => e(...t)), vr = U.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, U.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(U.origin),
  U.navigator && /(msie|trident)/i.test(U.navigator.userAgent)
) : () => !0, Tr = U.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, o, s, i) {
      if (typeof document > "u") return;
      const a = [`${e}=${encodeURIComponent(t)}`];
      d.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`), d.isString(r) && a.push(`path=${r}`), d.isString(o) && a.push(`domain=${o}`), s === !0 && a.push("secure"), d.isString(i) && a.push(`SameSite=${i}`), document.cookie = a.join("; ");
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
function Cr(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Ar(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function jt(e, t, n) {
  let r = !Cr(t);
  return e && (r || n == !1) ? Ar(e, t) : t;
}
const dt = (e) => e instanceof z ? { ...e } : e;
function ue(e, t) {
  t = t || {};
  const n = {};
  function r(l, u, h, v) {
    return d.isPlainObject(l) && d.isPlainObject(u) ? d.merge.call({ caseless: v }, l, u) : d.isPlainObject(u) ? d.merge({}, u) : d.isArray(u) ? u.slice() : u;
  }
  function o(l, u, h, v) {
    if (d.isUndefined(u)) {
      if (!d.isUndefined(l))
        return r(void 0, l, h, v);
    } else return r(l, u, h, v);
  }
  function s(l, u) {
    if (!d.isUndefined(u))
      return r(void 0, u);
  }
  function i(l, u) {
    if (d.isUndefined(u)) {
      if (!d.isUndefined(l))
        return r(void 0, l);
    } else return r(void 0, u);
  }
  function a(l, u, h) {
    if (h in t)
      return r(l, u);
    if (h in e)
      return r(void 0, l);
  }
  const f = {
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
    headers: (l, u, h) => o(dt(l), dt(u), h, !0)
  };
  return d.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const h = d.hasOwnProp(f, u) ? f[u] : o, v = h(e[u], t[u], u);
    d.isUndefined(v) && h !== a || (n[u] = v);
  }), n;
}
const $t = (e) => {
  const t = ue({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: o, xsrfCookieName: s, headers: i, auth: a } = t;
  if (t.headers = i = z.from(i), t.url = Ft(
    jt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && i.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), d.isFormData(n)) {
    if (U.hasStandardBrowserEnv || U.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (d.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), l = ["content-type", "content-length"];
      Object.entries(f).forEach(([u, h]) => {
        l.includes(u.toLowerCase()) && i.set(u, h);
      });
    }
  }
  if (U.hasStandardBrowserEnv && (r && d.isFunction(r) && (r = r(t)), r || r !== !1 && vr(t.url))) {
    const f = o && s && Tr.read(s);
    f && i.set(o, f);
  }
  return t;
}, xr = typeof XMLHttpRequest < "u", Or = xr && function(e) {
  return new Promise(function(n, r) {
    const o = $t(e);
    let s = o.data;
    const i = z.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: f, onDownloadProgress: l } = o, u, h, v, A, p;
    function g() {
      A && A(), p && p(), o.cancelToken && o.cancelToken.unsubscribe(u), o.signal && o.signal.removeEventListener("abort", u);
    }
    let b = new XMLHttpRequest();
    b.open(o.method.toUpperCase(), o.url, !0), b.timeout = o.timeout;
    function x() {
      if (!b)
        return;
      const P = z.from(
        "getAllResponseHeaders" in b && b.getAllResponseHeaders()
      ), k = {
        data: !a || a === "text" || a === "json" ? b.responseText : b.response,
        status: b.status,
        statusText: b.statusText,
        headers: P,
        config: e,
        request: b
      };
      Mt(
        function(L) {
          n(L), g();
        },
        function(L) {
          r(L), g();
        },
        k
      ), b = null;
    }
    "onloadend" in b ? b.onloadend = x : b.onreadystatechange = function() {
      !b || b.readyState !== 4 || b.status === 0 && !(b.responseURL && b.responseURL.indexOf("file:") === 0) || setTimeout(x);
    }, b.onabort = function() {
      b && (r(new S("Request aborted", S.ECONNABORTED, e, b)), b = null);
    }, b.onerror = function(I) {
      const k = I && I.message ? I.message : "Network Error", j = new S(k, S.ERR_NETWORK, e, b);
      j.event = I || null, r(j), b = null;
    }, b.ontimeout = function() {
      let I = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const k = o.transitional || Ye;
      o.timeoutErrorMessage && (I = o.timeoutErrorMessage), r(
        new S(
          I,
          k.clarifyTimeoutError ? S.ETIMEDOUT : S.ECONNABORTED,
          e,
          b
        )
      ), b = null;
    }, s === void 0 && i.setContentType(null), "setRequestHeader" in b && d.forEach(i.toJSON(), function(I, k) {
      b.setRequestHeader(k, I);
    }), d.isUndefined(o.withCredentials) || (b.withCredentials = !!o.withCredentials), a && a !== "json" && (b.responseType = o.responseType), l && ([v, p] = _e(l, !0), b.addEventListener("progress", v)), f && b.upload && ([h, A] = _e(f), b.upload.addEventListener("progress", h), b.upload.addEventListener("loadend", A)), (o.cancelToken || o.signal) && (u = (P) => {
      b && (r(!P || P.type ? new Ce(null, e, b) : P), b.abort(), b = null);
    }, o.cancelToken && o.cancelToken.subscribe(u), o.signal && (o.signal.aborted ? u() : o.signal.addEventListener("abort", u)));
    const B = Sr(o.url);
    if (B && U.protocols.indexOf(B) === -1) {
      r(
        new S(
          "Unsupported protocol " + B + ":",
          S.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    b.send(s || null);
  });
}, Nr = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), o;
    const s = function(l) {
      if (!o) {
        o = !0, a();
        const u = l instanceof Error ? l : this.reason;
        r.abort(
          u instanceof S ? u : new Ce(u instanceof Error ? u.message : u)
        );
      }
    };
    let i = t && setTimeout(() => {
      i = null, s(new S(`timeout of ${t}ms exceeded`, S.ETIMEDOUT));
    }, t);
    const a = () => {
      e && (i && clearTimeout(i), i = null, e.forEach((l) => {
        l.unsubscribe ? l.unsubscribe(s) : l.removeEventListener("abort", s);
      }), e = null);
    };
    e.forEach((l) => l.addEventListener("abort", s));
    const { signal: f } = r;
    return f.unsubscribe = () => d.asap(a), f;
  }
}, Pr = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, Dr = async function* (e, t) {
  for await (const n of _r(e))
    yield* Pr(n, t);
}, _r = async function* (e) {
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
}, ft = (e, t, n, r) => {
  const o = Dr(e, t);
  let s = 0, i, a = (f) => {
    i || (i = !0, r && r(f));
  };
  return new ReadableStream(
    {
      async pull(f) {
        try {
          const { done: l, value: u } = await o.next();
          if (l) {
            a(), f.close();
            return;
          }
          let h = u.byteLength;
          if (n) {
            let v = s += h;
            n(v);
          }
          f.enqueue(new Uint8Array(u));
        } catch (l) {
          throw a(l), l;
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
}, pt = 64 * 1024, { isFunction: Ae } = d, Ir = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(d.global), { ReadableStream: ht, TextEncoder: mt } = d.global, bt = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, kr = (e) => {
  e = d.merge.call(
    {
      skipUndefined: !0
    },
    Ir,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, o = t ? Ae(t) : typeof fetch == "function", s = Ae(n), i = Ae(r);
  if (!o)
    return !1;
  const a = o && Ae(ht), f = o && (typeof mt == "function" ? /* @__PURE__ */ ((p) => (g) => p.encode(g))(new mt()) : async (p) => new Uint8Array(await new n(p).arrayBuffer())), l = s && a && bt(() => {
    let p = !1;
    const g = new ht(), b = new n(U.origin, {
      body: g,
      method: "POST",
      get duplex() {
        return p = !0, "half";
      }
    }).headers.has("Content-Type");
    return g.cancel(), p && !b;
  }), u = i && a && bt(() => d.isReadableStream(new r("").body)), h = {
    stream: u && ((p) => p.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((p) => {
    !h[p] && (h[p] = (g, b) => {
      let x = g && g[p];
      if (x)
        return x.call(g);
      throw new S(
        `Response type '${p}' is not supported`,
        S.ERR_NOT_SUPPORT,
        b
      );
    });
  });
  const v = async (p) => {
    if (p == null)
      return 0;
    if (d.isBlob(p))
      return p.size;
    if (d.isSpecCompliantForm(p))
      return (await new n(U.origin, {
        method: "POST",
        body: p
      }).arrayBuffer()).byteLength;
    if (d.isArrayBufferView(p) || d.isArrayBuffer(p))
      return p.byteLength;
    if (d.isURLSearchParams(p) && (p = p + ""), d.isString(p))
      return (await f(p)).byteLength;
  }, A = async (p, g) => {
    const b = d.toFiniteNumber(p.getContentLength());
    return b ?? v(g);
  };
  return async (p) => {
    let {
      url: g,
      method: b,
      data: x,
      signal: B,
      cancelToken: P,
      timeout: I,
      onDownloadProgress: k,
      onUploadProgress: j,
      responseType: L,
      headers: te,
      withCredentials: ne = "same-origin",
      fetchOptions: ae
    } = $t(p), de = t || fetch;
    L = L ? (L + "").toLowerCase() : "text";
    let re = Nr(
      [B, P && P.toAbortSignal()],
      I
    ), Y = null;
    const G = re && re.unsubscribe && (() => {
      re.unsubscribe();
    });
    let fe;
    try {
      if (j && l && b !== "get" && b !== "head" && (fe = await A(te, x)) !== 0) {
        let T = new n(g, {
          method: "POST",
          body: x,
          duplex: "half"
        }), C;
        if (d.isFormData(x) && (C = T.headers.get("content-type")) && te.setContentType(C), T.body) {
          const [Z, W] = ct(
            fe,
            _e(ut(j))
          );
          x = ft(T.body, pt, Z, W);
        }
      }
      d.isString(ne) || (ne = ne ? "include" : "omit");
      const F = s && "credentials" in n.prototype, m = {
        ...ae,
        signal: re,
        method: b.toUpperCase(),
        headers: te.normalize().toJSON(),
        body: x,
        duplex: "half",
        credentials: F ? ne : void 0
      };
      Y = s && new n(g, m);
      let O = await (s ? de(Y, ae) : de(g, m));
      const w = u && (L === "stream" || L === "response");
      if (u && (k || w && G)) {
        const T = {};
        ["status", "statusText", "headers"].forEach((X) => {
          T[X] = O[X];
        });
        const C = d.toFiniteNumber(O.headers.get("content-length")), [Z, W] = k && ct(
          C,
          _e(ut(k), !0)
        ) || [];
        O = new r(
          ft(O.body, pt, Z, () => {
            W && W(), G && G();
          }),
          T
        );
      }
      L = L || "text";
      let R = await h[d.findKey(h, L) || "text"](
        O,
        p
      );
      return !w && G && G(), await new Promise((T, C) => {
        Mt(T, C, {
          data: R,
          headers: z.from(O.headers),
          status: O.status,
          statusText: O.statusText,
          config: p,
          request: Y
        });
      });
    } catch (F) {
      throw G && G(), F && F.name === "TypeError" && /Load failed|fetch/i.test(F.message) ? Object.assign(
        new S(
          "Network Error",
          S.ERR_NETWORK,
          p,
          Y,
          F && F.response
        ),
        {
          cause: F.cause || F
        }
      ) : S.from(F, F && F.code, p, Y, F && F.response);
    }
  };
}, Lr = /* @__PURE__ */ new Map(), Ht = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, s = [r, o, n];
  let i = s.length, a = i, f, l, u = Lr;
  for (; a--; )
    f = s[a], l = u.get(f), l === void 0 && u.set(f, l = a ? /* @__PURE__ */ new Map() : kr(t)), u = l;
  return l;
};
Ht();
const Xe = {
  http: Qn,
  xhr: Or,
  fetch: {
    get: Ht
  }
};
d.forEach(Xe, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const gt = (e) => `- ${e}`, Fr = (e) => d.isFunction(e) || e === null || e === !1;
function Br(e, t) {
  e = d.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const s = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (o = r, !Fr(r) && (o = Xe[(a = String(r)).toLowerCase()], o === void 0))
      throw new S(`Unknown adapter '${a}'`);
    if (o && (d.isFunction(o) || (o = o.get(t))))
      break;
    s[a || "#" + i] = o;
  }
  if (!o) {
    const i = Object.entries(s).map(
      ([f, l]) => `adapter ${f} ` + (l === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = n ? i.length > 1 ? `since :
` + i.map(gt).join(`
`) : " " + gt(i[0]) : "as no adapter specified";
    throw new S(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return o;
}
const zt = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Br,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Xe
};
function $e(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ce(null, e);
}
function yt(e) {
  return $e(e), e.headers = z.from(e.headers), e.data = je.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), zt.getAdapter(e.adapter || Te.adapter, e)(e).then(
    function(r) {
      return $e(e), r.data = je.call(e, e.transformResponse, r), r.headers = z.from(r.headers), r;
    },
    function(r) {
      return Ut(r) || ($e(e), r && r.response && (r.response.data = je.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = z.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const Wt = "1.14.0", Be = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  Be[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const wt = {};
Be.transitional = function(t, n, r) {
  function o(s, i) {
    return "[Axios v" + Wt + "] Transitional option '" + s + "'" + i + (r ? ". " + r : "");
  }
  return (s, i, a) => {
    if (t === !1)
      throw new S(
        o(i, " has been removed" + (n ? " in " + n : "")),
        S.ERR_DEPRECATED
      );
    return n && !wt[i] && (wt[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(s, i, a) : !0;
  };
};
Be.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function Ur(e, t, n) {
  if (typeof e != "object")
    throw new S("options must be an object", S.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const s = r[o], i = t[s];
    if (i) {
      const a = e[s], f = a === void 0 || i(a, s, e);
      if (f !== !0)
        throw new S(
          "option " + s + " must be " + f,
          S.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new S("Unknown option " + s, S.ERR_BAD_OPTION);
  }
}
const De = {
  assertOptions: Ur,
  validators: Be
}, K = De.validators;
let ce = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new at(),
      response: new at()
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = ue(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: s } = n;
    r !== void 0 && De.assertOptions(
      r,
      {
        silentJSONParsing: K.transitional(K.boolean),
        forcedJSONParsing: K.transitional(K.boolean),
        clarifyTimeoutError: K.transitional(K.boolean),
        legacyInterceptorReqResOrdering: K.transitional(K.boolean)
      },
      !1
    ), o != null && (d.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : De.assertOptions(
      o,
      {
        encode: K.function,
        serialize: K.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), De.assertOptions(
      n,
      {
        baseUrl: K.spelling("baseURL"),
        withXsrfToken: K.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let i = s && d.merge(s.common, s[n.method]);
    s && d.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (p) => {
      delete s[p];
    }), n.headers = z.concat(i, s);
    const a = [];
    let f = !0;
    this.interceptors.request.forEach(function(g) {
      if (typeof g.runWhen == "function" && g.runWhen(n) === !1)
        return;
      f = f && g.synchronous;
      const b = n.transitional || Ye;
      b && b.legacyInterceptorReqResOrdering ? a.unshift(g.fulfilled, g.rejected) : a.push(g.fulfilled, g.rejected);
    });
    const l = [];
    this.interceptors.response.forEach(function(g) {
      l.push(g.fulfilled, g.rejected);
    });
    let u, h = 0, v;
    if (!f) {
      const p = [yt.bind(this), void 0];
      for (p.unshift(...a), p.push(...l), v = p.length, u = Promise.resolve(n); h < v; )
        u = u.then(p[h++], p[h++]);
      return u;
    }
    v = a.length;
    let A = n;
    for (; h < v; ) {
      const p = a[h++], g = a[h++];
      try {
        A = p(A);
      } catch (b) {
        g.call(this, b);
        break;
      }
    }
    try {
      u = yt.call(this, A);
    } catch (p) {
      return Promise.reject(p);
    }
    for (h = 0, v = l.length; h < v; )
      u = u.then(l[h++], l[h++]);
    return u;
  }
  getUri(t) {
    t = ue(this.defaults, t);
    const n = jt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return Ft(n, t.params, t.paramsSerializer);
  }
};
d.forEach(["delete", "get", "head", "options"], function(t) {
  ce.prototype[t] = function(n, r) {
    return this.request(
      ue(r || {}, {
        method: t,
        url: n,
        data: (r || {}).data
      })
    );
  };
});
d.forEach(["post", "put", "patch"], function(t) {
  function n(r) {
    return function(s, i, a) {
      return this.request(
        ue(a || {}, {
          method: t,
          headers: r ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: s,
          data: i
        })
      );
    };
  }
  ce.prototype[t] = n(), ce.prototype[t + "Form"] = n(!0);
});
let Mr = class qt {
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
      const i = new Promise((a) => {
        r.subscribe(a), s = a;
      }).then(o);
      return i.cancel = function() {
        r.unsubscribe(s);
      }, i;
    }, t(function(s, i, a) {
      r.reason || (r.reason = new Ce(s, i, a), n(r.reason));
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
      token: new qt(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function jr(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function $r(e) {
  return d.isObject(e) && e.isAxiosError === !0;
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
function Vt(e) {
  const t = new ce(e), n = Ct(ce.prototype.request, t);
  return d.extend(n, ce.prototype, t, { allOwnKeys: !0 }), d.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return Vt(ue(e, o));
  }, n;
}
const _ = Vt(Te);
_.Axios = ce;
_.CanceledError = Ce;
_.CancelToken = Mr;
_.isCancel = Ut;
_.VERSION = Wt;
_.toFormData = Fe;
_.AxiosError = S;
_.Cancel = _.CanceledError;
_.all = function(t) {
  return Promise.all(t);
};
_.spread = jr;
_.isAxiosError = $r;
_.mergeConfig = ue;
_.AxiosHeaders = z;
_.formToJSON = (e) => Bt(d.isHTMLForm(e) ? new FormData(e) : e);
_.getAdapter = zt.getAdapter;
_.HttpStatusCode = qe;
_.default = _;
const {
  Axios: bo,
  AxiosError: go,
  CanceledError: yo,
  isCancel: wo,
  CancelToken: So,
  VERSION: Ro,
  all: Eo,
  Cancel: vo,
  isAxiosError: To,
  spread: Co,
  toFormData: Ao,
  AxiosHeaders: xo,
  HttpStatusCode: Oo,
  formToJSON: No,
  getAdapter: Po,
  mergeConfig: Do
} = _, ie = _.create({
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
const Se = {
  list: (e) => ie.get("/flows", { params: e }),
  get: (e) => ie.get(`/flows/${e}`),
  create: (e) => ie.post("/flows", e),
  update: (e, t) => ie.put(`/flows/${e}`, t),
  execute: (e, t) => ie.post(`/flows/${e}/execute`, t),
  advance: (e, t) => ie.put(`/flow-instances/${e}/advance`, t),
  listInstances: (e) => ie.get("/flow-instances", { params: e })
}, xe = () => typeof window < "u" && window.__BPM_SHELL__, ee = {
  page: { padding: "2rem", minHeight: "100%" },
  header: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1.5rem" },
  title: { color: "var(--text-primary, #f1f5f9)", fontWeight: 800, fontSize: "1.5rem", margin: 0 },
  btn: { padding: "0.5rem 1.25rem", background: "var(--accent, #6366f1)", border: "none", borderRadius: "0.5rem", color: "#fff", fontWeight: 700, cursor: "pointer" },
  card: { background: "var(--bg-surface, #1e293b)", border: "1px solid var(--border-light, #334155)", borderRadius: "0.75rem", padding: "1rem 1.25rem", cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem", transition: "border-color 0.15s" },
  name: { color: "var(--text-primary, #f1f5f9)", fontWeight: 600 },
  meta: { color: "var(--text-muted, #64748b)", fontSize: "0.8rem", marginTop: "0.2rem" },
  muted: { color: "var(--text-muted, #64748b)" },
  err: { color: "var(--error, #f87171)" }
};
function Hr() {
  const [e, t] = D([]), [n, r] = D(!0), [o, s] = D(null), i = Tt();
  we(() => {
    var l;
    return (l = xe()) == null || l.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows" }
    ]), Se.list().then((u) => {
      var h;
      return t(((h = u.data) == null ? void 0 : h.content) || u.data || []);
    }).catch((u) => s(u.message)).finally(() => r(!1)), () => {
      var u;
      return (u = xe()) == null ? void 0 : u.clearBreadcrumb();
    };
  }, []);
  const a = (l) => {
    var u;
    (u = xe()) == null || u.openTab({
      id: `flow-${l.id}`,
      label: l.name || l.id,
      icon: "🔀",
      path: `/studio/flows/${l.id}`
    }), i(`/studio/flows/${l.id}`);
  }, f = () => {
    var l;
    (l = xe()) == null || l.openTab({
      id: "flow-new",
      label: "New Flow",
      icon: "🔀",
      path: "/studio/flows/new"
    }), i("/studio/flows/new");
  };
  return /* @__PURE__ */ y("div", { style: ee.page, children: [
    /* @__PURE__ */ y("div", { style: ee.header, children: [
      /* @__PURE__ */ c("h1", { style: ee.title, children: "🔄 Flows" }),
      /* @__PURE__ */ c("button", { style: ee.btn, onClick: f, children: "+ Tạo Flow" })
    ] }),
    n && /* @__PURE__ */ c("p", { style: ee.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ y("p", { style: ee.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ y("div", { children: [
      e.map((l) => /* @__PURE__ */ y(
        "div",
        {
          style: ee.card,
          onClick: () => a(l),
          onMouseEnter: (u) => u.currentTarget.style.borderColor = "#6366f1",
          onMouseLeave: (u) => u.currentTarget.style.borderColor = "#334155",
          children: [
            /* @__PURE__ */ y("div", { children: [
              /* @__PURE__ */ c("div", { style: ee.name, children: l.name || l.id }),
              /* @__PURE__ */ y("div", { style: ee.meta, children: [
                l.description || "Flow definition",
                " · v",
                l.version || 1
              ] })
            ] }),
            /* @__PURE__ */ c("span", { style: { color: "#6366f1", fontSize: "0.8rem", fontWeight: 600 }, children: l.status || "ACTIVE" })
          ]
        },
        l.id
      )),
      !n && e.length === 0 && /* @__PURE__ */ c("p", { style: ee.muted, children: "Chưa có flow nào." })
    ] })
  ] });
}
const zr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Hr
}, Symbol.toStringTag, { value: "Module" })), Jt = [
  { type: "Start", icon: "▶", color: "#22c55e", label: "Start" },
  { type: "End", icon: "⏹", color: "#ef4444", label: "End" },
  { type: "Assignment", icon: "👤", color: "#6366f1", label: "Assignment" },
  { type: "Decision", icon: "◆", color: "#f59e0b", label: "Decision" },
  { type: "SubProcess", icon: "☐", color: "#0ea5e9", label: "Sub-Process" },
  { type: "Utility", icon: "⚙", color: "#64748b", label: "Utility" },
  { type: "Fork", icon: "⑃", color: "#8b5cf6", label: "Split Join" },
  { type: "SplitForEach", icon: "⇉", color: "#8b5cf6", label: "Split for Each" },
  { type: "Integrator", icon: "🔌", color: "#0d9488", label: "Integrator" },
  { type: "Swimlane", icon: "≡", color: "#475569", label: "Swimlane" },
  { type: "Annotation", icon: "📝", color: "#94a3b8", label: "Annotation" }
], Kt = [
  { type: "Approval", icon: "✅", color: "#16a34a", label: "Approval" },
  { type: "SendEmail", icon: "📧", color: "#f97316", label: "Send Email" },
  { type: "SendNotification", icon: "🔔", color: "#f97316", label: "Send Notification" },
  { type: "CreateCase", icon: "📋", color: "#6366f1", label: "Create Case" },
  { type: "RunDataTransform", icon: "🔄", color: "#0ea5e9", label: "Run Data Transform" },
  { type: "ChangeToStage", icon: "⏭", color: "#8b5cf6", label: "Change to Stage" },
  { type: "ChangeNextStage", icon: "⏩", color: "#8b5cf6", label: "Change Next Stage" },
  { type: "ChangePrevStage", icon: "⏪", color: "#8b5cf6", label: "Change Prev Stage" },
  { type: "Wait", icon: "⏳", color: "#a855f7", label: "Wait" },
  { type: "PostToPulse", icon: "💬", color: "#ec4899", label: "Post to Pulse" },
  { type: "AttachContent", icon: "📎", color: "#64748b", label: "Attach Content" },
  { type: "CreatePDF", icon: "📄", color: "#dc2626", label: "Create PDF" },
  { type: "GenerateDocument", icon: "📃", color: "#dc2626", label: "Generate Document" },
  { type: "SearchDuplicates", icon: "🔍", color: "#f59e0b", label: "Search Duplicates" },
  { type: "UpdateCase", icon: "✏️", color: "#6366f1", label: "Update a Case" },
  { type: "PushNotification", icon: "📱", color: "#f97316", label: "Push Notification" },
  { type: "LoadDataPage", icon: "📥", color: "#0ea5e9", label: "Load Data Page" },
  { type: "SaveDataPage", icon: "📤", color: "#0ea5e9", label: "Save Data Page" },
  { type: "RunInBackground", icon: "⚡", color: "#64748b", label: "Run in Background" },
  { type: "Agent", icon: "🤖", color: "#7c3aed", label: "Agent (GenAI)" },
  { type: "GenAIConnect", icon: "🧠", color: "#7c3aed", label: "GenAI Connect" },
  { type: "Questionnaire", icon: "❓", color: "#0d9488", label: "Questionnaire" }
], Yt = [
  { type: "AskQuestion", icon: "❔", color: "#0ea5e9", label: "Ask a Question" },
  { type: "SendMessage", icon: "💭", color: "#0ea5e9", label: "Send a Message" },
  { type: "ConversationFlow", icon: "🗨️", color: "#0ea5e9", label: "Conversation Flow" },
  { type: "CustomEvent", icon: "⚡", color: "#0ea5e9", label: "Custom Event" }
], Gt = [
  { type: "Ticket", icon: "🎫", color: "#d97706", label: "Ticket" },
  { type: "PersistCase", icon: "💾", color: "#64748b", label: "Persist Case" }
], Wr = [
  { id: "general", label: "General", shapes: Jt },
  { id: "automations", label: "Automations", shapes: Kt },
  { id: "conversation", label: "Conversation", shapes: Yt },
  { id: "system", label: "System", shapes: Gt }
], Qe = [...Jt, ...Kt, ...Yt, ...Gt], pe = {
  panel: { width: 220, background: "#1e293b", borderRight: "1px solid #334155", padding: "0.75rem", overflowY: "auto", flexShrink: 0 },
  catHeader: { color: "#94a3b8", fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: "0.75rem", marginBottom: "0.35rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.35rem", userSelect: "none" },
  chevron: { fontSize: "0.55rem", transition: "transform 0.15s" },
  item: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.35rem 0.5rem", marginBottom: "0.15rem", borderRadius: "0.375rem", cursor: "grab", userSelect: "none", border: "1px solid transparent", transition: "all 0.15s" },
  icon: { fontSize: "0.9rem", width: 22, textAlign: "center", flexShrink: 0 },
  label: { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }
};
function qr({ onDragStart: e }) {
  const [t, n] = D(null), [r, o] = D({}), s = (i) => o((a) => ({ ...a, [i]: !a[i] }));
  return /* @__PURE__ */ c("div", { style: pe.panel, children: Wr.map((i) => /* @__PURE__ */ y("div", { children: [
    /* @__PURE__ */ y("div", { style: pe.catHeader, onClick: () => s(i.id), children: [
      /* @__PURE__ */ c("span", { style: { ...pe.chevron, transform: r[i.id] ? "rotate(-90deg)" : "rotate(0deg)" }, children: "▾" }),
      i.label,
      " (",
      i.shapes.length,
      ")"
    ] }),
    !r[i.id] && i.shapes.map((a) => /* @__PURE__ */ y(
      "div",
      {
        style: { ...pe.item, background: t === a.type ? "#334155" : "transparent", borderColor: t === a.type ? a.color + "60" : "transparent" },
        draggable: !0,
        onDragStart: (f) => {
          f.dataTransfer.setData("application/bpm-shape", JSON.stringify(a)), e == null || e(a);
        },
        onMouseEnter: () => n(a.type),
        onMouseLeave: () => n(null),
        children: [
          /* @__PURE__ */ c("span", { style: { ...pe.icon, color: a.color }, children: a.icon }),
          /* @__PURE__ */ c("span", { style: pe.label, children: a.label })
        ]
      },
      a.type
    ))
  ] }, i.id)) });
}
const St = 20;
function he(e) {
  return Math.round(e / St) * St;
}
function Vr(e) {
  var t;
  return ((t = Qe.find((n) => n.type === e)) == null ? void 0 : t.color) || "#64748b";
}
function Jr(e) {
  var t;
  return ((t = Qe.find((n) => n.type === e)) == null ? void 0 : t.icon) || "?";
}
const $ = {
  canvas: {
    flex: 1,
    position: "relative",
    overflow: "hidden",
    background: "#0f172a",
    backgroundImage: "radial-gradient(circle, #1e293b 1px, transparent 1px)",
    backgroundSize: "20px 20px"
  },
  inner: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%" },
  shape: {
    position: "absolute",
    width: 120,
    height: 56,
    borderRadius: "0.5rem",
    display: "flex",
    alignItems: "center",
    gap: "0.5rem",
    padding: "0 0.75rem",
    cursor: "move",
    userSelect: "none",
    transition: "box-shadow 0.15s"
  },
  shapeIcon: { fontSize: "1.1rem" },
  shapeLabel: { color: "#fff", fontSize: "0.75rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" },
  port: {
    position: "absolute",
    width: 10,
    height: 10,
    borderRadius: "50%",
    background: "#475569",
    border: "2px solid #94a3b8",
    cursor: "crosshair",
    zIndex: 2
  },
  toolbar: {
    position: "absolute",
    top: 8,
    right: 8,
    display: "flex",
    gap: "0.25rem",
    zIndex: 10
  },
  toolBtn: {
    padding: "0.3rem 0.5rem",
    background: "#1e293b",
    border: "1px solid #334155",
    borderRadius: "0.25rem",
    color: "#94a3b8",
    fontSize: "0.75rem",
    cursor: "pointer"
  },
  validationBadge: {
    position: "absolute",
    top: -6,
    right: -6,
    width: 16,
    height: 16,
    borderRadius: "50%",
    background: "#ef4444",
    color: "#fff",
    fontSize: "0.6rem",
    fontWeight: 700,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 3
  },
  dropHint: {
    position: "absolute",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    color: "#475569",
    fontSize: "0.9rem",
    textAlign: "center",
    pointerEvents: "none"
  }
};
function Kr(e, t) {
  if (!e.length) return e;
  const n = {}, r = /* @__PURE__ */ new Set();
  t.forEach((l) => {
    n[l.fromShapeId] || (n[l.fromShapeId] = []), n[l.fromShapeId].push(l.toShapeId), r.add(l.toShapeId);
  });
  const o = e.filter((l) => !r.has(l.id)).map((l) => l.id);
  o.length === 0 && o.push(e[0].id);
  const s = {}, i = [...o];
  for (o.forEach((l) => {
    s[l] = 0;
  }); i.length; ) {
    const l = i.shift();
    for (const u of n[l] || [])
      s[u] === void 0 && (s[u] = s[l] + 1, i.push(u));
  }
  const a = {};
  e.forEach((l) => {
    const u = s[l.id] ?? 0;
    a[u] || (a[u] = []), a[u].push(l.id);
  });
  const f = {};
  return Object.entries(a).forEach(([l, u]) => {
    const h = Number(l);
    u.forEach((v, A) => {
      f[v] = { x: he(60 + A * 180), y: he(60 + h * 120) };
    });
  }), e.map((l) => f[l.id] ? { ...l, ...f[l.id] } : l);
}
function Yr({ shapes: e, connectors: t, validationErrors: n, selectedId: r, onSelectShape: o, onUpdateShape: s, onUpdateShapes: i, onAddShape: a, onAddConnector: f, onDeleteShape: l, zoom: u, onZoomChange: h }) {
  const v = nt(null), [A, p] = D(null), [g, b] = D(null), [x, B] = D({ x: 0, y: 0 }), [P, I] = D(!1), k = nt(null), j = se((m) => {
    m.preventDefault();
    const O = m.dataTransfer.getData("application/bpm-shape");
    if (!O) return;
    const w = JSON.parse(O), R = v.current.getBoundingClientRect(), T = he((m.clientX - R.left - x.x) / u), C = he((m.clientY - R.top - x.y) / u);
    a == null || a({ ...w, id: `shape_${Date.now()}`, x: T, y: C, name: w.label });
  }, [a, x, u]), L = (m) => m.preventDefault(), te = (m, O) => {
    if (m.button !== 0) return;
    m.stopPropagation(), o == null || o(O.id);
    const w = v.current.getBoundingClientRect();
    p({ id: O.id, offsetX: m.clientX - w.left - x.x - O.x * u, offsetY: m.clientY - w.top - x.y - O.y * u });
  }, ne = (m) => {
    if (A) {
      const O = v.current.getBoundingClientRect(), w = he((m.clientX - O.left - x.x - A.offsetX) / u), R = he((m.clientY - O.top - x.y - A.offsetY) / u);
      s == null || s(A.id, { x: w, y: R });
    }
    P && k.current && B({ x: m.clientX - k.current.x, y: m.clientY - k.current.y });
  }, ae = () => {
    A && p(null), P && (I(!1), k.current = null);
  }, de = (m) => {
    m.button === 1 || m.button === 0 && m.altKey ? (I(!0), k.current = { x: m.clientX - x.x, y: m.clientY - x.y }) : (o == null || o(null), g && b(null));
  }, re = se((m) => {
    if (!m.ctrlKey && !m.metaKey) return;
    m.preventDefault();
    const O = m.deltaY > 0 ? -0.08 : 0.08;
    h == null || h(Math.min(2, Math.max(0.3, u + O)));
  }, [u, h]), Y = (m) => {
    g ? g !== m && (f == null || f({ id: `conn_${Date.now()}`, fromShapeId: g, toShapeId: m, label: "", condition: "" }), b(null)) : b(m);
  }, G = (m) => {
    m.key === "Escape" && g ? b(null) : (m.key === "Delete" || m.key === "Backspace") && r && (l == null || l(r));
  }, fe = () => {
    const m = Kr(e, t);
    i == null || i(m);
  }, F = (m) => (n || []).filter((O) => O.shapeId === m);
  return /* @__PURE__ */ y(
    "div",
    {
      ref: v,
      style: $.canvas,
      onDrop: j,
      onDragOver: L,
      onMouseDown: de,
      onMouseMove: ne,
      onMouseUp: ae,
      onWheel: re,
      onKeyDown: G,
      tabIndex: 0,
      role: "application",
      "aria-label": "Flow Designer Canvas",
      children: [
        /* @__PURE__ */ y("div", { style: $.toolbar, children: [
          /* @__PURE__ */ c("button", { style: $.toolBtn, onClick: () => h == null ? void 0 : h(Math.min(u + 0.1, 2)), title: "Zoom In", children: "🔍+" }),
          /* @__PURE__ */ c("button", { style: $.toolBtn, onClick: () => h == null ? void 0 : h(Math.max(u - 0.1, 0.3)), title: "Zoom Out", children: "🔍−" }),
          /* @__PURE__ */ c("button", { style: $.toolBtn, onClick: () => {
            h == null || h(1), B({ x: 0, y: 0 });
          }, title: "Reset View", children: "⟲" }),
          /* @__PURE__ */ c("button", { style: $.toolBtn, onClick: fe, title: "Auto Layout", children: "⊞" })
        ] }),
        g && /* @__PURE__ */ c("div", { style: { position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", zIndex: 10, padding: "0.25rem 0.75rem", background: "#6366f1", borderRadius: "0.25rem", color: "#fff", fontSize: "0.7rem", fontWeight: 600 }, children: "Click target shape to connect" }),
        /* @__PURE__ */ y("div", { style: { ...$.inner, transform: `translate(${x.x}px, ${x.y}px) scale(${u})`, transformOrigin: "0 0" }, children: [
          (t || []).map((m) => {
            const O = e.find((ge) => ge.id === m.fromShapeId), w = e.find((ge) => ge.id === m.toShapeId);
            if (!O || !w) return null;
            const R = O.x + 120, T = O.y + 28, C = w.x, Z = w.y + 28, W = Math.min(R, C) - 20, X = Math.min(T, Z) - 20, Xt = Math.max(R, C) + 20, Qt = Math.max(T, Z) + 20, Zt = Xt - W, en = Math.max(Qt - X, 1), Ze = Math.abs(C - R) * 0.5, et = `M ${R - W} ${T - X} C ${R + Ze - W} ${T - X}, ${C - Ze - W} ${Z - X}, ${C - W} ${Z - X}`, tt = r === m.id;
            return /* @__PURE__ */ y("svg", { style: { position: "absolute", left: W, top: X, pointerEvents: "none", overflow: "visible" }, width: Zt, height: en, children: [
              /* @__PURE__ */ c("defs", { children: /* @__PURE__ */ c("marker", { id: `arrow-${m.id}`, markerWidth: "8", markerHeight: "6", refX: "8", refY: "3", orient: "auto", children: /* @__PURE__ */ c("polygon", { points: "0 0, 8 3, 0 6", fill: tt ? "#60a5fa" : "#94a3b8" }) }) }),
              /* @__PURE__ */ c(
                "path",
                {
                  d: et,
                  stroke: "transparent",
                  strokeWidth: 12,
                  fill: "none",
                  style: { pointerEvents: "stroke", cursor: "pointer" },
                  onClick: (ge) => {
                    ge.stopPropagation(), o == null || o(m.id);
                  }
                }
              ),
              /* @__PURE__ */ c("path", { d: et, stroke: tt ? "#60a5fa" : "#94a3b8", strokeWidth: 2, fill: "none", markerEnd: `url(#arrow-${m.id})` }),
              m.label && /* @__PURE__ */ c("text", { x: (R + C) / 2 - W, y: (T + Z) / 2 - X - 8, fill: "#94a3b8", fontSize: "10", textAnchor: "middle", children: m.label }),
              !m.label && m.flowActionName && /* @__PURE__ */ y("text", { x: (R + C) / 2 - W, y: (T + Z) / 2 - X - 8, fill: "#60a5fa", fontSize: "9", textAnchor: "middle", fontStyle: "italic", children: [
                "⚡",
                m.flowActionName
              ] })
            ] }, m.id);
          }),
          (e || []).map((m) => {
            const O = Vr(m.type), w = F(m.id), R = r === m.id, T = g === m.id;
            return /* @__PURE__ */ y(
              "div",
              {
                style: {
                  ...$.shape,
                  left: m.x,
                  top: m.y,
                  background: O + "20",
                  border: `2px solid ${T ? "#22c55e" : R ? "#fff" : O}`,
                  boxShadow: R ? `0 0 0 2px ${O}80` : "none"
                },
                onMouseDown: (C) => te(C, m),
                role: "button",
                "aria-label": `${m.type}: ${m.name || m.type}`,
                children: [
                  /* @__PURE__ */ c("span", { style: $.shapeIcon, children: Jr(m.type) }),
                  /* @__PURE__ */ c("span", { style: $.shapeLabel, children: m.name || m.type }),
                  m.type !== "End" && /* @__PURE__ */ c(
                    "div",
                    {
                      style: { ...$.port, right: -6, top: "50%", transform: "translateY(-50%)" },
                      onClick: (C) => {
                        C.stopPropagation(), Y(m.id);
                      },
                      title: "Connect from here"
                    }
                  ),
                  m.type !== "Start" && /* @__PURE__ */ c(
                    "div",
                    {
                      style: { ...$.port, left: -6, top: "50%", transform: "translateY(-50%)" },
                      onClick: (C) => {
                        C.stopPropagation(), Y(m.id);
                      },
                      title: "Connect to here"
                    }
                  ),
                  w.length > 0 && /* @__PURE__ */ c("div", { style: $.validationBadge, title: w.map((C) => C.message).join(", "), children: w.length })
                ]
              },
              m.id
            );
          }),
          (!e || e.length === 0) && /* @__PURE__ */ y("div", { style: $.dropHint, children: [
            "Kéo Shape từ palette bên trái vào đây",
            /* @__PURE__ */ c("br", {}),
            "để bắt đầu thiết kế Flow"
          ] })
        ] })
      ]
    }
  );
}
const E = {
  panel: {
    width: 300,
    background: "#1e293b",
    borderLeft: "1px solid #334155",
    padding: "1rem",
    overflowY: "auto",
    flexShrink: 0
  },
  title: { color: "#f1f5f9", fontWeight: 700, fontSize: "0.9rem", marginBottom: "1rem" },
  empty: { color: "#64748b", fontSize: "0.8rem", fontStyle: "italic" },
  group: { marginBottom: "0.75rem" },
  label: { color: "#94a3b8", fontSize: "0.7rem", fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.05em", marginBottom: "0.25rem" },
  input: {
    width: "100%",
    padding: "0.4rem 0.5rem",
    background: "#0f172a",
    border: "1px solid #334155",
    borderRadius: "0.375rem",
    color: "#e2e8f0",
    fontSize: "0.8rem",
    outline: "none",
    boxSizing: "border-box"
  },
  textarea: {
    width: "100%",
    padding: "0.4rem 0.5rem",
    background: "#0f172a",
    border: "1px solid #334155",
    borderRadius: "0.375rem",
    color: "#e2e8f0",
    fontSize: "0.8rem",
    outline: "none",
    boxSizing: "border-box",
    minHeight: 48,
    resize: "vertical",
    fontFamily: "inherit"
  },
  select: {
    width: "100%",
    padding: "0.4rem 0.5rem",
    background: "#0f172a",
    border: "1px solid #334155",
    borderRadius: "0.375rem",
    color: "#e2e8f0",
    fontSize: "0.8rem",
    outline: "none",
    boxSizing: "border-box"
  },
  badge: {
    display: "inline-block",
    padding: "0.15rem 0.5rem",
    borderRadius: "9999px",
    fontSize: "0.7rem",
    fontWeight: 600
  },
  errList: { listStyle: "none", padding: 0, margin: "0.5rem 0 0" },
  errItem: { color: "#f87171", fontSize: "0.75rem", marginBottom: "0.25rem" },
  deleteBtn: {
    width: "100%",
    padding: "0.5rem",
    marginTop: "1rem",
    background: "#7f1d1d",
    border: "1px solid #991b1b",
    borderRadius: "0.375rem",
    color: "#fca5a5",
    fontSize: "0.8rem",
    fontWeight: 600,
    cursor: "pointer"
  },
  hint: { color: "#64748b", fontSize: "0.7rem", fontStyle: "italic", marginTop: "0.25rem" },
  checkbox: { marginRight: "0.5rem" },
  section: {
    marginTop: "0.75rem",
    paddingTop: "0.75rem",
    borderTop: "1px solid #334155"
  },
  sectionTitle: { color: "#60a5fa", fontSize: "0.75rem", fontWeight: 700, marginBottom: "0.5rem" }
};
function N({ label: e, hint: t, children: n }) {
  return /* @__PURE__ */ y("div", { style: E.group, children: [
    /* @__PURE__ */ c("div", { style: E.label, children: e }),
    n,
    t && /* @__PURE__ */ c("div", { style: E.hint, children: t })
  ] });
}
function J({ value: e, placeholder: t, onChange: n, type: r = "text" }) {
  return /* @__PURE__ */ c("input", { style: E.input, type: r, value: e || "", placeholder: t, onChange: (o) => n(r === "number" ? Number(o.target.value) : o.target.value) });
}
function Oe({ value: e, placeholder: t, onChange: n }) {
  return /* @__PURE__ */ c("textarea", { style: E.textarea, value: e || "", placeholder: t, onChange: (r) => n(r.target.value) });
}
function V({ value: e, options: t, onChange: n }) {
  var r;
  return /* @__PURE__ */ c("select", { style: E.select, value: e || ((r = t[0]) == null ? void 0 : r.value) || "", onChange: (o) => n(o.target.value), children: t.map((o) => /* @__PURE__ */ c("option", { value: o.value, children: o.label }, o.value)) });
}
function Gr({ label: e, checked: t, onChange: n }) {
  return /* @__PURE__ */ y("label", { style: { display: "flex", alignItems: "center", color: "#e2e8f0", fontSize: "0.8rem", cursor: "pointer" }, children: [
    /* @__PURE__ */ c("input", { type: "checkbox", style: E.checkbox, checked: t || !1, onChange: (r) => n(r.target.checked) }),
    e
  ] });
}
function Xr({ shape: e, onChange: t }) {
  const n = e.type, r = (a) => (f) => t(a, f), o = (a, f, l) => /* @__PURE__ */ c(N, { label: a, children: /* @__PURE__ */ c(J, { value: e[f], placeholder: l, onChange: r(f) }) }), s = (a, f, l) => /* @__PURE__ */ c(N, { label: a, children: /* @__PURE__ */ c(J, { value: e[f], placeholder: l, type: "number", onChange: r(f) }) });
  if (n === "Assignment") return /* @__PURE__ */ y(q, { children: [
    /* @__PURE__ */ c(N, { label: "Routing Strategy", children: /* @__PURE__ */ c(V, { value: e.routingStrategy, onChange: r("routingStrategy"), options: [
      { value: "WORKLIST", label: "Worklist (specific operator)" },
      { value: "WORKBASKET", label: "Workbasket (work queue)" },
      { value: "SKILL_BASED", label: "Skill-based routing" },
      { value: "BUSINESS_LOGIC", label: "Business logic (rule)" },
      { value: "ROUND_ROBIN", label: "Round robin" }
    ] }) }),
    o("Assign To", "assignTo", "Operator ID or expression"),
    (e.routingStrategy === "WORKBASKET" || e.routingStrategy === "SKILL_BASED") && o("Work Queue", "workQueue", "Work queue name"),
    e.routingStrategy === "BUSINESS_LOGIC" && o("Routing Rule", "routingRuleId", "Routing rule reference"),
    /* @__PURE__ */ c(N, { label: "Instruction Text", hint: "Guidance displayed to the operator", children: /* @__PURE__ */ c(Oe, { value: e.instructionText, placeholder: "Instructions for the operator...", onChange: r("instructionText") }) }),
    o("SLA Reference", "slaRef", "SLA rule name"),
    /* @__PURE__ */ c("div", { style: E.hint, children: "💡 Flow Actions (forms, pre/post processing) are configured on connectors leaving this shape." })
  ] });
  if (n === "End") return /* @__PURE__ */ y(N, { label: "Resolved Status", children: [
    /* @__PURE__ */ c(V, { value: e.status, onChange: r("status"), options: [
      { value: "Resolved-Completed", label: "Resolved-Completed" },
      { value: "Resolved-Rejected", label: "Resolved-Rejected" },
      { value: "Resolved-Withdrawn", label: "Resolved-Withdrawn" },
      { value: "custom", label: "(Custom status)" }
    ] }),
    e.status === "custom" && /* @__PURE__ */ c(J, { value: e.customStatus, placeholder: "Custom status...", onChange: r("customStatus") })
  ] });
  if (n === "Decision") return /* @__PURE__ */ y(q, { children: [
    /* @__PURE__ */ c(N, { label: "Decision Logic Type", children: /* @__PURE__ */ c(V, { value: e.decisionLogicType, onChange: r("decisionLogicType"), options: [
      { value: "WHEN_RULE", label: "When Rule" },
      { value: "EXPRESSION", label: "Expression" },
      { value: "DECISION_TABLE", label: "Decision Table" },
      { value: "DECISION_TREE", label: "Decision Tree" }
    ] }) }),
    (!e.decisionLogicType || e.decisionLogicType === "WHEN_RULE") && o("When Rule", "whenRule", "When rule name"),
    e.decisionLogicType === "EXPRESSION" && /* @__PURE__ */ c(N, { label: "Expression", children: /* @__PURE__ */ c(Oe, { value: e.expression, placeholder: "Boolean expression...", onChange: r("expression") }) }),
    e.decisionLogicType === "DECISION_TABLE" && o("Decision Table", "decisionTableRef", "Decision Table name"),
    e.decisionLogicType === "DECISION_TREE" && o("Decision Tree", "decisionTreeRef", "Decision Tree name")
  ] });
  if (n === "Approval") return /* @__PURE__ */ y(q, { children: [
    o("Approver", "approver", "Operator or reporting structure"),
    /* @__PURE__ */ c(N, { label: "Approval Mode", children: /* @__PURE__ */ c(V, { value: e.approvalType, onChange: r("approvalType"), options: [
      { value: "SINGLE", label: "Single Approver" },
      { value: "ALL_MUST_APPROVE", label: "All Must Approve" },
      { value: "MAJORITY", label: "Majority" },
      { value: "CASCADING", label: "Cascading (reporting levels)" },
      { value: "AUTHORITY_MATRIX", label: "Authority Matrix" }
    ] }) }),
    e.approvalType === "CASCADING" && s("Cascading Levels", "cascadingLevels", "3"),
    e.approvalType === "AUTHORITY_MATRIX" && o("Authority Matrix", "authorityMatrixRef", "Matrix rule reference"),
    o("On Reject → Stage", "onRejectStage", "Stage name on rejection")
  ] });
  if (n === "Wait") return /* @__PURE__ */ y(q, { children: [
    /* @__PURE__ */ c(N, { label: "Wait Condition Type", children: /* @__PURE__ */ c(V, { value: e.waitConditionType, onChange: r("waitConditionType"), options: [
      { value: "DURATION", label: "Duration" },
      { value: "DATETIME_PROPERTY", label: "DateTime property" },
      { value: "CASE_STATUS", label: "Case status change" },
      { value: "EVENT", label: "External event" }
    ] }) }),
    (!e.waitConditionType || e.waitConditionType === "DURATION") && /* @__PURE__ */ y("div", { style: { display: "flex", gap: "0.5rem" }, children: [
      /* @__PURE__ */ c("div", { style: { flex: 1 }, children: s("Duration", "durationValue", "30") }),
      /* @__PURE__ */ c("div", { style: { flex: 1 }, children: /* @__PURE__ */ c(N, { label: "Unit", children: /* @__PURE__ */ c(V, { value: e.durationUnit, onChange: r("durationUnit"), options: [
        { value: "MINUTES", label: "Minutes" },
        { value: "HOURS", label: "Hours" },
        { value: "DAYS", label: "Days" },
        { value: "BUSINESS_DAYS", label: "Business Days" }
      ] }) }) })
    ] }),
    e.waitConditionType === "DATETIME_PROPERTY" && o("DateTime Property", "dateTimeProperty", ".PropertyPath"),
    e.waitConditionType === "CASE_STATUS" && /* @__PURE__ */ y(q, { children: [
      o("Target Case", "targetCaseId", "Case ID expression"),
      o("Target Status", "targetStatus", "e.g. Resolved-Completed")
    ] }),
    e.waitConditionType === "EVENT" && o("Event Name", "eventName", "Event name to wait for")
  ] });
  if (n === "CreateCase") return /* @__PURE__ */ y(q, { children: [
    o("Case Type", "caseType", "e.g. LoanRequest"),
    /* @__PURE__ */ c(N, { label: "Relationship", children: /* @__PURE__ */ c(V, { value: e.caseRelation, onChange: r("caseRelation"), options: [
      { value: "CHILD", label: "Child Case" },
      { value: "TOP_LEVEL", label: "Top-level Case" },
      { value: "SPIN_OFF", label: "Spin-off" }
    ] }) }),
    o("Init Data Transform", "dataTransformId", "Data Transform to initialize child"),
    e.caseRelation === "CHILD" && /* @__PURE__ */ c(N, { label: "Data Propagation", children: /* @__PURE__ */ c(V, { value: e.propagationMode, onChange: r("propagationMode"), options: [
      { value: "NONE", label: "None" },
      { value: "PARENT_TO_CHILD", label: "Parent → Child" },
      { value: "BIDIRECTIONAL", label: "Bidirectional" }
    ] }) })
  ] });
  if (n === "SubProcess") return o("Sub-Flow Name", "subFlowName", "Flow name");
  if (n === "Fork") return /* @__PURE__ */ c(N, { label: "Join Type", hint: "AND = wait all branches, OR = wait first", children: /* @__PURE__ */ c(V, { value: e.joinType, onChange: r("joinType"), options: [
    { value: "AND", label: "AND (wait all)" },
    { value: "OR", label: "OR (wait any)" }
  ] }) });
  if (n === "SplitForEach") return /* @__PURE__ */ y(q, { children: [
    o("Iterator Property", "iteratorPropertyPath", ".PageListProperty"),
    o("Sub-Flow", "subFlowId", "Flow to run for each item")
  ] });
  if (n === "Swimlane") return /* @__PURE__ */ y(q, { children: [
    o("Swimlane Name", "swimlaneName", "Lane name"),
    o("Role / Team", "roleName", "Role or team responsible")
  ] });
  if (n === "Ticket") return /* @__PURE__ */ c(N, { label: "Ticket Name", hint: "Named checkpoint — flow can jump here", children: /* @__PURE__ */ c(J, { value: e.ticketName, placeholder: "e.g. ErrorHandler", onChange: r("ticketName") }) });
  if (n === "PersistCase") return /* @__PURE__ */ c("div", { style: E.hint, children: "💾 Forces a save of case data at this point in the flow. No configuration needed." });
  if (n === "SendEmail") return /* @__PURE__ */ y(q, { children: [
    o("To", "emailTo", "Recipient expression"),
    o("CC", "ccExpression", "CC recipients"),
    o("Correspondence", "correspondence", "Correspondence rule name")
  ] });
  if (n === "Annotation") return /* @__PURE__ */ c(N, { label: "Annotation Text", children: /* @__PURE__ */ c(Oe, { value: e.annotationText, placeholder: "Notes or comments...", onChange: r("annotationText") }) });
  if (n === "AskQuestion") return /* @__PURE__ */ y(q, { children: [
    /* @__PURE__ */ c(N, { label: "Question Text", children: /* @__PURE__ */ c(Oe, { value: e.questionText, placeholder: "What to ask the user...", onChange: r("questionText") }) }),
    /* @__PURE__ */ c(N, { label: "Response Type", children: /* @__PURE__ */ c(V, { value: e.questionType, onChange: r("questionType"), options: [
      { value: "TEXT", label: "Free text" },
      { value: "SINGLE_CHOICE", label: "Single choice" },
      { value: "MULTI_CHOICE", label: "Multiple choice" },
      { value: "DATE", label: "Date" },
      { value: "NUMBER", label: "Number" },
      { value: "BOOLEAN", label: "Yes/No" }
    ] }) }),
    o("Response Property", "responsePropertyPath", ".PropertyPath")
  ] });
  if (n === "CustomEvent") return /* @__PURE__ */ c(q, { children: o("Event Name", "eventName", "Custom event name") });
  const i = {
    SendNotification: ["Notification Rule", "notificationRule", "Notification rule name"],
    RunDataTransform: ["Data Transform", "dataTransform", "Data Transform name"],
    ChangeToStage: ["Target Stage", "targetStage", "Stage name"],
    PostToPulse: ["Message", "pulseMessage", "Pulse message text"],
    AttachContent: ["Attachment Category", "attachCategory", "e.g. File, URL"],
    CreatePDF: ["Section Name", "pdfSection", "Section to render as PDF"],
    GenerateDocument: ["Document Template", "docTemplate", "Word template name"],
    SearchDuplicates: ["Match Criteria", "matchCriteria", "Properties to match"],
    PushNotification: ["Notification Template", "pushTemplate", "Template name"],
    LoadDataPage: ["Data Page", "dataPage", "Data Page name"],
    SaveDataPage: ["Data Page", "dataPage", "Data Page name"],
    RunInBackground: ["Activity", "bgActivity", "Activity name"],
    Agent: ["Agent Rule", "agentRule", "Agent rule name"],
    GenAIConnect: ["GenAI Connect Rule", "genaiRule", "Connect GenAI rule name"],
    Questionnaire: ["Questionnaire", "questionnaire", "Questionnaire rule"],
    Integrator: ["Connector Activity", "connectorActivity", "Activity name"],
    SendMessage: ["Message Text", "messageText", "Message to display"],
    ConversationFlow: ["Conversation Process", "convProcess", "Process name"],
    Utility: ["Activity Reference", "activityRef", "Activity or Automation name"]
  };
  return i[n] ? o(...i[n]) : n === "UpdateCase" ? /* @__PURE__ */ y(q, { children: [
    o("Target Case", "targetCase", 'Case ID or "all children"'),
    o("Property to Update", "updateProperty", "e.g. .pyUrgencyWork")
  ] }) : null;
}
function Qr({ connector: e, shapes: t, onChange: n }) {
  const r = t == null ? void 0 : t.find((i) => i.id === e.fromShapeId), o = (r == null ? void 0 : r.type) === "Assignment" || (r == null ? void 0 : r.type) === "Approval", s = (i) => (a) => n(i, a);
  return /* @__PURE__ */ y(q, { children: [
    /* @__PURE__ */ c(N, { label: "Label", children: /* @__PURE__ */ c(J, { value: e.label, placeholder: 'e.g. "Approved", "Rejected"', onChange: s("label") }) }),
    o && /* @__PURE__ */ y("div", { style: E.section, children: [
      /* @__PURE__ */ c("div", { style: E.sectionTitle, children: "⚡ Flow Action" }),
      /* @__PURE__ */ c(N, { label: "Flow Action Name", hint: "Name of the action button (e.g. Submit, Approve)", children: /* @__PURE__ */ c(J, { value: e.flowActionName, placeholder: "e.g. Submit", onChange: s("flowActionName") }) }),
      /* @__PURE__ */ c(N, { label: "Likelihood (%)", hint: "Expected % of users choosing this path", children: /* @__PURE__ */ c(J, { value: e.likelihood, placeholder: "50", type: "number", onChange: s("likelihood") }) })
    ] }),
    !o && /* @__PURE__ */ y("div", { style: E.section, children: [
      /* @__PURE__ */ c("div", { style: E.sectionTitle, children: "🔀 Condition" }),
      /* @__PURE__ */ c(N, { label: "Condition Type", children: /* @__PURE__ */ c(V, { value: e.conditionType, onChange: s("conditionType"), options: [
        { value: "ALWAYS", label: "Always (unconditional)" },
        { value: "WHEN", label: "When Rule" },
        { value: "RESULT", label: "Result value match" },
        { value: "ELSE", label: "Otherwise (else)" }
      ] }) }),
      (e.conditionType === "WHEN" || !e.conditionType && e.condition) && /* @__PURE__ */ c(N, { label: "When Rule", children: /* @__PURE__ */ c(J, { value: e.whenRule || e.condition, placeholder: "When rule name", onChange: s("whenRule") }) }),
      /* @__PURE__ */ c(N, { label: "", children: /* @__PURE__ */ c(Gr, { label: "Default branch", checked: e.isDefault, onChange: s("isDefault") }) })
    ] })
  ] });
}
function Rt({ label: e, steps: t, onChange: n }) {
  const r = t || [], o = () => n([...r, { type: "DATA_TRANSFORM", ruleName: "" }]), s = (a, f, l) => n(r.map((u, h) => h === a ? { ...u, [f]: l } : u)), i = (a) => n(r.filter((f, l) => l !== a));
  return /* @__PURE__ */ y("div", { style: { marginTop: "0.25rem" }, children: [
    /* @__PURE__ */ c("div", { style: { ...E.label, color: "#94a3b8" }, children: e }),
    r.map((a, f) => /* @__PURE__ */ y("div", { style: { display: "flex", gap: "0.25rem", marginBottom: "0.25rem", alignItems: "center" }, children: [
      /* @__PURE__ */ y("select", { style: { ...E.select, width: "40%", padding: "0.25rem" }, value: a.type, onChange: (l) => s(f, "type", l.target.value), children: [
        /* @__PURE__ */ c("option", { value: "DATA_TRANSFORM", children: "Data Transform" }),
        /* @__PURE__ */ c("option", { value: "ACTIVITY", children: "Activity" }),
        /* @__PURE__ */ c("option", { value: "AUTOMATION", children: "Automation" })
      ] }),
      /* @__PURE__ */ c("input", { style: { ...E.input, flex: 1, padding: "0.25rem" }, value: a.ruleName || "", placeholder: "Rule name", onChange: (l) => s(f, "ruleName", l.target.value) }),
      /* @__PURE__ */ c("button", { style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.7rem", padding: "0.25rem" }, onClick: () => i(f), children: "✕" })
    ] }, f)),
    /* @__PURE__ */ c("button", { style: { background: "none", border: "none", color: "#60a5fa", cursor: "pointer", fontSize: "0.7rem", padding: "0.15rem 0" }, onClick: o, children: "+ Add step" })
  ] });
}
function Zr({ flowActions: e, onUpdateFlowActions: t }) {
  if (!t) return null;
  const n = e || [], r = () => {
    t([...n, {
      actionName: "New Action",
      actionType: "CONNECTOR",
      viewId: "",
      style: "PRIMARY"
    }]);
  }, o = (i, a, f) => {
    const l = n.map((u, h) => h === i ? { ...u, [a]: f } : u);
    t(l);
  }, s = (i) => {
    t(n.filter((a, f) => f !== i));
  };
  return /* @__PURE__ */ y("div", { style: E.section, children: [
    /* @__PURE__ */ c("div", { style: E.sectionTitle, children: "⚡ Flow Actions" }),
    /* @__PURE__ */ c("div", { style: E.hint, children: "Define actions available on Assignment connectors" }),
    n.map((i, a) => /* @__PURE__ */ y("div", { style: { marginTop: "0.5rem", padding: "0.5rem", background: "#0f172a", borderRadius: "0.375rem", border: "1px solid #334155" }, children: [
      /* @__PURE__ */ y("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }, children: [
        /* @__PURE__ */ y("span", { style: { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 600 }, children: [
          "Action #",
          a + 1
        ] }),
        /* @__PURE__ */ c("button", { style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.7rem" }, onClick: () => s(a), children: "✕ Remove" })
      ] }),
      /* @__PURE__ */ c(N, { label: "Name", children: /* @__PURE__ */ c(J, { value: i.actionName, placeholder: "Submit", onChange: (f) => o(a, "actionName", f) }) }),
      /* @__PURE__ */ c(N, { label: "Type", children: /* @__PURE__ */ c(V, { value: i.actionType, onChange: (f) => o(a, "actionType", f), options: [
        { value: "CONNECTOR", label: "Connector (advances flow)" },
        { value: "LOCAL", label: "Local (no advance)" }
      ] }) }),
      /* @__PURE__ */ c(N, { label: "View / Section", hint: "Form displayed for this action", children: /* @__PURE__ */ c(J, { value: i.viewId, placeholder: "Section rule name", onChange: (f) => o(a, "viewId", f) }) }),
      /* @__PURE__ */ c(N, { label: "Style", children: /* @__PURE__ */ c(V, { value: i.style, onChange: (f) => o(a, "style", f), options: [
        { value: "PRIMARY", label: "Primary" },
        { value: "SECONDARY", label: "Secondary" },
        { value: "DANGER", label: "Danger" },
        { value: "LINK", label: "Link" }
      ] }) }),
      /* @__PURE__ */ c(N, { label: "Validate Rule", children: /* @__PURE__ */ c(J, { value: i.validateRule, placeholder: "Validate rule name", onChange: (f) => o(a, "validateRule", f) }) }),
      /* @__PURE__ */ c(N, { label: "Confirm Message", children: /* @__PURE__ */ c(J, { value: i.confirmMessage, placeholder: "Are you sure?", onChange: (f) => o(a, "confirmMessage", f) }) }),
      /* @__PURE__ */ c(Rt, { label: "Pre-Processing", steps: i.preProcessing, onChange: (f) => o(a, "preProcessing", f) }),
      /* @__PURE__ */ c(Rt, { label: "Post-Processing", steps: i.postProcessing, onChange: (f) => o(a, "postProcessing", f) })
    ] }, a)),
    /* @__PURE__ */ c("button", { style: { ...E.deleteBtn, background: "#1e3a5f", borderColor: "#2563eb", color: "#60a5fa", marginTop: "0.5rem" }, onClick: r, children: "+ Add Flow Action" })
  ] });
}
function eo({ shape: e, connector: t, shapes: n, validationErrors: r, flowActions: o, onUpdateShape: s, onUpdateConnector: i, onDeleteShape: a, onUpdateFlowActions: f }) {
  var v, A;
  if (t) {
    const p = (g, b) => i == null ? void 0 : i(t.id, { [g]: b });
    return /* @__PURE__ */ y("div", { style: E.panel, children: [
      /* @__PURE__ */ c("div", { style: E.title, children: "🔗 Connector Properties" }),
      /* @__PURE__ */ y("div", { style: E.group, children: [
        /* @__PURE__ */ c("div", { style: E.label, children: "From → To" }),
        /* @__PURE__ */ y("div", { style: { color: "#e2e8f0", fontSize: "0.8rem" }, children: [
          ((v = n == null ? void 0 : n.find((g) => g.id === t.fromShapeId)) == null ? void 0 : v.name) || t.fromShapeId,
          " → ",
          ((A = n == null ? void 0 : n.find((g) => g.id === t.toShapeId)) == null ? void 0 : A.name) || t.toShapeId
        ] })
      ] }),
      /* @__PURE__ */ c(Qr, { connector: t, shapes: n, onChange: p }),
      /* @__PURE__ */ c("button", { style: E.deleteBtn, onClick: () => a == null ? void 0 : a(t.id), children: "🗑 Delete Connector" })
    ] });
  }
  if (!e)
    return /* @__PURE__ */ y("div", { style: E.panel, children: [
      /* @__PURE__ */ c("div", { style: E.title, children: "Properties" }),
      /* @__PURE__ */ c("p", { style: E.empty, children: "Chọn một Shape hoặc Connector trên canvas để xem thuộc tính." }),
      /* @__PURE__ */ c(Zr, { flowActions: o, onUpdateFlowActions: f })
    ] });
  const l = Qe.find((p) => p.type === e.type), u = (r || []).filter((p) => p.shapeId === e.id), h = (p, g) => s == null ? void 0 : s(e.id, { [p]: g });
  return /* @__PURE__ */ y("div", { style: E.panel, children: [
    /* @__PURE__ */ y("div", { style: E.title, children: [
      /* @__PURE__ */ c("span", { style: { color: (l == null ? void 0 : l.color) || "#fff" }, children: l == null ? void 0 : l.icon }),
      " ",
      (l == null ? void 0 : l.label) || e.type,
      " Properties"
    ] }),
    /* @__PURE__ */ c(N, { label: "Name", children: /* @__PURE__ */ c(J, { value: e.name, onChange: (p) => h("name", p) }) }),
    /* @__PURE__ */ y("div", { style: E.group, children: [
      /* @__PURE__ */ c("div", { style: E.label, children: "Type" }),
      /* @__PURE__ */ c("div", { style: { ...E.badge, background: ((l == null ? void 0 : l.color) || "#64748b") + "20", color: (l == null ? void 0 : l.color) || "#64748b" }, children: (l == null ? void 0 : l.label) || e.type })
    ] }),
    /* @__PURE__ */ y("div", { style: E.group, children: [
      /* @__PURE__ */ c("div", { style: E.label, children: "Position" }),
      /* @__PURE__ */ y("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ c("input", { style: { ...E.input, width: "50%" }, type: "number", value: e.x || 0, onChange: (p) => h("x", Number(p.target.value)) }),
        /* @__PURE__ */ c("input", { style: { ...E.input, width: "50%" }, type: "number", value: e.y || 0, onChange: (p) => h("y", Number(p.target.value)) })
      ] })
    ] }),
    /* @__PURE__ */ c(Xr, { shape: e, onChange: h }),
    u.length > 0 && /* @__PURE__ */ y("div", { style: E.group, children: [
      /* @__PURE__ */ c("div", { style: { ...E.label, color: "#f87171" }, children: "Validation Errors" }),
      /* @__PURE__ */ c("ul", { style: E.errList, children: u.map((p, g) => /* @__PURE__ */ y("li", { style: E.errItem, children: [
        "⚠ ",
        p.message
      ] }, g)) })
    ] }),
    /* @__PURE__ */ c("button", { style: E.deleteBtn, onClick: () => a == null ? void 0 : a(e.id), children: "🗑 Delete Shape" })
  ] });
}
const M = {
  page: { display: "flex", flexDirection: "column", height: "100%", background: "#0f172a" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0.5rem 1rem",
    background: "#1e293b",
    borderBottom: "1px solid #334155"
  },
  titleArea: { display: "flex", alignItems: "center", gap: "0.75rem" },
  title: { color: "#f1f5f9", fontWeight: 700, fontSize: "1.1rem", margin: 0 },
  meta: { color: "#64748b", fontSize: "0.75rem" },
  actions: { display: "flex", gap: "0.5rem" },
  btn: {
    padding: "0.4rem 1rem",
    border: "none",
    borderRadius: "0.375rem",
    fontWeight: 600,
    fontSize: "0.8rem",
    cursor: "pointer"
  },
  saveBtn: { background: "#6366f1", color: "#fff" },
  backBtn: { background: "#334155", color: "#94a3b8" },
  body: { display: "flex", flex: 1, overflow: "hidden" },
  err: { color: "#f87171", padding: "2rem" },
  loading: { color: "#94a3b8", padding: "2rem" },
  saved: { color: "#22c55e", fontSize: "0.75rem", fontWeight: 600 },
  errCount: { color: "#f87171", fontSize: "0.75rem", fontWeight: 600 }
};
function to(e, t) {
  const n = [], r = e.filter((s) => s.type === "Start"), o = e.filter((s) => s.type === "End");
  return r.length === 0 && n.push({ shapeId: null, message: "Flow must have exactly 1 Start shape" }), r.length > 1 && r.forEach((s) => n.push({ shapeId: s.id, message: "Only 1 Start shape allowed" })), o.length === 0 && n.push({ shapeId: null, message: "Flow must have at least 1 End shape" }), e.forEach((s) => {
    s.type !== "Start" && s.type !== "Annotation" && s.type !== "Swimlane" && !t.some((i) => i.toShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no incoming connector` }), s.type !== "End" && s.type !== "Annotation" && s.type !== "Swimlane" && !t.some((i) => i.fromShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no outgoing connector` });
  }), n;
}
function no(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(["id", "type", "name", "x", "y", "icon", "color", "label"]), s = (i) => {
    const a = {};
    return Object.entries(i).forEach(([f, l]) => {
      l !== void 0 && l !== "" && l !== null && (a[f] = l);
    }), a;
  };
  return {
    ruleType: "Rule-Obj-Flow",
    name: e,
    shapes: t.map((i) => {
      const a = { id: i.id, type: i.type, name: i.name, x: i.x, y: i.y };
      return Object.keys(i).forEach((f) => {
        !o.has(f) && i[f] !== void 0 && i[f] !== "" && (a[f] = i[f]);
      }), a;
    }),
    connectors: n.map((i) => s({
      id: i.id,
      fromShapeId: i.fromShapeId,
      toShapeId: i.toShapeId,
      label: i.label,
      whenRule: i.whenRule,
      condition: i.condition,
      flowActionName: i.flowActionName,
      likelihood: i.likelihood,
      conditionType: i.conditionType,
      isDefault: i.isDefault || void 0
    })),
    ...r != null && r.length ? { flowActions: r } : {}
  };
}
function ro() {
  const { id: e } = on(), t = Tt(), n = e === "new", r = typeof URLSearchParams < "u" ? new URLSearchParams(typeof window < "u" ? window.location.search : "") : null, o = (r == null ? void 0 : r.get("processName")) || "", [s, i] = D(n ? o || "New Flow" : ""), [a, f] = D([]), [l, u] = D([]), [h, v] = D([]), [A, p] = D(null), [g, b] = D(1), [x, B] = D(!n), [P, I] = D(null), [k, j] = D(!1), [L, te] = D([]);
  we(() => {
    const w = typeof window < "u" && window.__BPM_SHELL__;
    return w == null || w.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows", path: "/studio/flows" },
      { label: s || (n ? "New Flow" : e) }
    ]), () => w == null ? void 0 : w.clearBreadcrumb();
  }, [s, e, n]), we(() => {
    n || Se.get(e).then((w) => {
      var T;
      const R = ((T = w.data) == null ? void 0 : T.content) || w.data;
      i((R == null ? void 0 : R.name) || e), f((R == null ? void 0 : R.shapes) || []), u((R == null ? void 0 : R.connectors) || []), v((R == null ? void 0 : R.flowActions) || []);
    }).catch((w) => I(w.message)).finally(() => B(!1));
  }, [e, n]), we(() => {
    a.length > 0 ? te(to(a, l)) : te([]);
  }, [a, l]);
  const ne = se((w) => f((R) => [...R, w]), []), ae = se((w, R) => {
    f((T) => T.map((C) => C.id === w ? { ...C, ...R } : C));
  }, []), de = se((w) => f(w), []), re = se((w, R) => {
    u((T) => T.map((C) => C.id === w ? { ...C, ...R } : C));
  }, []), Y = se((w) => {
    if (w != null && w.startsWith("conn_")) {
      u((R) => R.filter((T) => T.id !== w)), A === w && p(null);
      return;
    }
    f((R) => R.filter((T) => T.id !== w)), u((R) => R.filter((T) => T.fromShapeId !== w && T.toShapeId !== w)), A === w && p(null);
  }, [A]), G = se((w) => u((R) => [...R, w]), []), fe = async () => {
    var R;
    const w = no(s, a, l, h);
    try {
      if (n) {
        const T = await Se.create(w);
        j(!0), setTimeout(() => j(!1), 2e3);
        const C = (R = T.data) == null ? void 0 : R.id;
        C && t(`/studio/flows/${C}`, { replace: !0 });
      } else
        await Se.update(e, w), j(!0), setTimeout(() => j(!1), 2e3);
    } catch (T) {
      I(T.message);
    }
  }, F = a.find((w) => w.id === A), m = l.find((w) => w.id === A), O = L.length;
  return x ? /* @__PURE__ */ c("div", { style: M.loading, children: "Đang tải Flow..." }) : P && !a.length ? /* @__PURE__ */ y("div", { style: M.err, children: [
    "Lỗi: ",
    P
  ] }) : /* @__PURE__ */ y("div", { style: M.page, children: [
    /* @__PURE__ */ y("div", { style: M.header, children: [
      /* @__PURE__ */ y("div", { style: M.titleArea, children: [
        /* @__PURE__ */ c("span", { style: { fontSize: "1.2rem" }, children: "🔀" }),
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ c(
            "input",
            {
              style: { ...M.title, background: "transparent", border: "none", outline: "none", width: 200 },
              value: s,
              onChange: (w) => i(w.target.value)
            }
          ),
          /* @__PURE__ */ y("div", { style: M.meta, children: [
            a.length,
            " shapes · ",
            l.length,
            " connectors",
            O > 0 && /* @__PURE__ */ y("span", { style: M.errCount, children: [
              " · ",
              O,
              " errors"
            ] })
          ] })
        ] }),
        k && /* @__PURE__ */ c("span", { style: M.saved, children: "✓ Saved" })
      ] }),
      /* @__PURE__ */ y("div", { style: M.actions, children: [
        /* @__PURE__ */ c("button", { style: { ...M.btn, ...M.backBtn }, onClick: () => t("/studio/flows"), children: "← Back" }),
        /* @__PURE__ */ c("button", { style: { ...M.btn, ...M.saveBtn }, onClick: fe, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: M.body, children: [
      /* @__PURE__ */ c(qr, {}),
      /* @__PURE__ */ c(
        Yr,
        {
          shapes: a,
          connectors: l,
          validationErrors: L,
          selectedId: A,
          onSelectShape: p,
          onUpdateShape: ae,
          onUpdateShapes: de,
          onAddShape: ne,
          onAddConnector: G,
          onDeleteShape: Y,
          zoom: g,
          onZoomChange: b
        }
      ),
      /* @__PURE__ */ c(
        eo,
        {
          shape: F,
          connector: m,
          shapes: a,
          validationErrors: L,
          flowActions: h,
          onUpdateShape: ae,
          onUpdateConnector: re,
          onDeleteShape: Y,
          onUpdateFlowActions: v
        }
      )
    ] })
  ] });
}
const oo = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ro
}, Symbol.toStringTag, { value: "Module" })), Et = () => typeof window < "u" && window.__BPM_SHELL__, vt = { RUNNING: "#22c55e", COMPLETED: "#6366f1", FAILED: "#ef4444", SUSPENDED: "#f59e0b" }, oe = {
  page: { padding: "2rem", minHeight: "100%" },
  title: { color: "var(--text-primary, #f1f5f9)", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  card: { background: "var(--bg-surface, #1e293b)", border: "1px solid var(--border-light, #334155)", borderRadius: "0.75rem", padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  name: { color: "var(--text-primary, #f1f5f9)", fontWeight: 600 },
  meta: { color: "var(--text-muted, #64748b)", fontSize: "0.8rem", marginTop: "0.2rem" },
  muted: { color: "var(--text-muted, #64748b)" },
  err: { color: "var(--error, #f87171)" }
};
function io() {
  const [e, t] = D([]), [n, r] = D(!0), [o, s] = D(null);
  return we(() => {
    var i;
    return (i = Et()) == null || i.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows", path: "/studio/flows" },
      { label: "Instances" }
    ]), Se.listInstances().then((a) => {
      var f;
      return t(((f = a.data) == null ? void 0 : f.content) || a.data || []);
    }).catch((a) => s(a.message)).finally(() => r(!1)), () => {
      var a;
      return (a = Et()) == null ? void 0 : a.clearBreadcrumb();
    };
  }, []), /* @__PURE__ */ y("div", { style: oe.page, children: [
    /* @__PURE__ */ c("h1", { style: oe.title, children: "🔄 Flow Instances" }),
    n && /* @__PURE__ */ c("p", { style: oe.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ y("p", { style: oe.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ y("div", { children: [
      e.map((i) => /* @__PURE__ */ y("div", { style: oe.card, children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ c("div", { style: oe.name, children: i.id }),
          /* @__PURE__ */ y("div", { style: oe.meta, children: [
            i.flowId || i.flowName,
            " · ",
            i.currentStep || "N/A"
          ] })
        ] }),
        /* @__PURE__ */ c("span", { style: { padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700, background: `${vt[i.status] || "#64748b"}20`, color: vt[i.status] || "#64748b" }, children: i.status })
      ] }, i.id)),
      !n && e.length === 0 && /* @__PURE__ */ c("p", { style: oe.muted, children: "Chưa có instance nào." })
    ] })
  ] });
}
const so = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: io
}, Symbol.toStringTag, { value: "Module" }));
export {
  fo as default,
  uo as navItems,
  cn as routes
};
