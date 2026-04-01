import { jsx as d, jsxs as y, Fragment as G } from "react/jsx-runtime";
import { lazy as Ve, Suspense as Zt, useState as _, useEffect as we, useRef as nt, useCallback as se } from "react";
import { Routes as en, Route as tn, useNavigate as vt, useParams as nn } from "react-router-dom";
const rn = Ve(() => Promise.resolve().then(() => $r)), on = Ve(() => Promise.resolve().then(() => no)), sn = Ve(() => Promise.resolve().then(() => oo)), an = [
  { path: "/studio/flows", element: /* @__PURE__ */ d(rn, {}) },
  { path: "/studio/flows/instances", element: /* @__PURE__ */ d(sn, {}) },
  { path: "/studio/flows/:id", element: /* @__PURE__ */ d(on, {}) }
], lo = [
  { label: "Flows", path: "/studio/flows", icon: "🔀" }
];
function co() {
  return /* @__PURE__ */ d(Zt, { fallback: /* @__PURE__ */ d("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Workflow..." }), children: /* @__PURE__ */ d(en, { children: an.map((e) => /* @__PURE__ */ d(tn, { path: e.path.replace("/studio/flows", ""), element: e.element }, e.path)) }) });
}
function Tt(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: ln } = Object.prototype, { getPrototypeOf: Ke } = Object, { iterator: Ie, toStringTag: Ct } = Symbol, Le = /* @__PURE__ */ ((e) => (t) => {
  const n = ln.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), X = (e) => (e = e.toLowerCase(), (t) => Le(t) === e), ke = (e) => (t) => typeof t === e, { isArray: be } = Array, me = ke("undefined");
function Re(e) {
  return e !== null && !me(e) && e.constructor !== null && !me(e.constructor) && H(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const At = X("ArrayBuffer");
function cn(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && At(e.buffer), t;
}
const un = ke("string"), H = ke("function"), xt = ke("number"), Ee = (e) => e !== null && typeof e == "object", dn = (e) => e === !0 || e === !1, Pe = (e) => {
  if (Le(e) !== "object")
    return !1;
  const t = Ke(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Ct in e) && !(Ie in e);
}, fn = (e) => {
  if (!Ee(e) || Re(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, pn = X("Date"), hn = X("File"), mn = (e) => !!(e && typeof e.uri < "u"), bn = (e) => e && typeof e.getParts < "u", gn = X("Blob"), yn = X("FileList"), wn = (e) => Ee(e) && H(e.pipe);
function Sn() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const rt = Sn(), ot = typeof rt.FormData < "u" ? rt.FormData : void 0, Rn = (e) => {
  let t;
  return e && (ot && e instanceof ot || H(e.append) && ((t = Le(e)) === "formdata" || // detect form-data instance
  t === "object" && H(e.toString) && e.toString() === "[object FormData]"));
}, En = X("URLSearchParams"), [vn, Tn, Cn, An] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(X), xn = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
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
function Ot(e, t) {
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
    const i = e && Ot(n, s) || s;
    Pe(n[i]) && Pe(o) ? n[i] = He(n[i], o) : Pe(o) ? n[i] = He({}, o) : be(o) ? n[i] = o.slice() : (!t || !me(o)) && (n[i] = o);
  };
  for (let o = 0, s = arguments.length; o < s; o++)
    arguments[o] && ve(arguments[o], r);
  return n;
}
const On = (e, t, n, { allOwnKeys: r } = {}) => (ve(
  t,
  (o, s) => {
    n && H(o) ? Object.defineProperty(e, s, {
      value: Tt(o, n),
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
), e), Pn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Nn = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, _n = (e, t, n, r) => {
  let o, s, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
      i = o[s], (!r || r(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = n !== !1 && Ke(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, Dn = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, In = (e) => {
  if (!e) return null;
  if (be(e)) return e;
  let t = e.length;
  if (!xt(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, Ln = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && Ke(Uint8Array)), kn = (e, t) => {
  const r = (e && e[Ie]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const s = o.value;
    t.call(e, s[0], s[1]);
  }
}, Fn = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, Bn = X("HTMLFormElement"), Un = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), it = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Mn = X("RegExp"), Nt = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  ve(n, (o, s) => {
    let i;
    (i = t(o, s, e)) !== !1 && (r[s] = i || o);
  }), Object.defineProperties(e, r);
}, jn = (e) => {
  Nt(e, (t, n) => {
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
}, $n = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((s) => {
      n[s] = !0;
    });
  };
  return be(e) ? r(e) : r(String(e).split(t)), n;
}, Hn = () => {
}, Wn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function zn(e) {
  return !!(e && H(e.append) && e[Ct] === "FormData" && e[Ie]);
}
const qn = (e) => {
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
}, Vn = X("AsyncFunction"), Kn = (e) => e && (Ee(e) || H(e)) && H(e.then) && H(e.catch), _t = ((e, t) => e ? setImmediate : t ? ((n, r) => (le.addEventListener(
  "message",
  ({ source: o, data: s }) => {
    o === le && s === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), le.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", H(le.postMessage)), Jn = typeof queueMicrotask < "u" ? queueMicrotask.bind(le) : typeof process < "u" && process.nextTick || _t, Yn = (e) => e != null && H(e[Ie]), c = {
  isArray: be,
  isArrayBuffer: At,
  isBuffer: Re,
  isFormData: Rn,
  isArrayBufferView: cn,
  isString: un,
  isNumber: xt,
  isBoolean: dn,
  isObject: Ee,
  isPlainObject: Pe,
  isEmptyObject: fn,
  isReadableStream: vn,
  isRequest: Tn,
  isResponse: Cn,
  isHeaders: An,
  isUndefined: me,
  isDate: pn,
  isFile: hn,
  isReactNativeBlob: mn,
  isReactNative: bn,
  isBlob: gn,
  isRegExp: Mn,
  isFunction: H,
  isStream: wn,
  isURLSearchParams: En,
  isTypedArray: Ln,
  isFileList: yn,
  forEach: ve,
  merge: He,
  extend: On,
  trim: xn,
  stripBOM: Pn,
  inherits: Nn,
  toFlatObject: _n,
  kindOf: Le,
  kindOfTest: X,
  endsWith: Dn,
  toArray: In,
  forEachEntry: kn,
  matchAll: Fn,
  isHTMLForm: Bn,
  hasOwnProperty: it,
  hasOwnProp: it,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: Nt,
  freezeMethods: jn,
  toObjectSet: $n,
  toCamelCase: Un,
  noop: Hn,
  toFiniteNumber: Wn,
  findKey: Ot,
  global: le,
  isContextDefined: Pt,
  isSpecCompliantForm: zn,
  toJSONObject: qn,
  isAsyncFn: Vn,
  isThenable: Kn,
  setImmediate: _t,
  asap: Jn,
  isIterable: Yn
};
let S = class Dt extends Error {
  static from(t, n, r, o, s, i) {
    const a = new Dt(t.message, n || t.code, r, o, s);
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
      config: c.toJSONObject(this.config),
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
const Gn = null;
function We(e) {
  return c.isPlainObject(e) || c.isArray(e);
}
function It(e) {
  return c.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function Ue(e, t, n) {
  return e ? e.concat(t).map(function(o, s) {
    return o = It(o), !n && s ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function Xn(e) {
  return c.isArray(e) && !e.some(We);
}
const Qn = c.toFlatObject(c, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function Fe(e, t, n) {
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
    function(g, m) {
      return !c.isUndefined(m[g]);
    }
  );
  const r = n.metaTokens, o = n.visitor || u, s = n.dots, i = n.indexes, f = (n.Blob || typeof Blob < "u" && Blob) && c.isSpecCompliantForm(t);
  if (!c.isFunction(o))
    throw new TypeError("visitor must be a function");
  function l(p) {
    if (p === null) return "";
    if (c.isDate(p))
      return p.toISOString();
    if (c.isBoolean(p))
      return p.toString();
    if (!f && c.isBlob(p))
      throw new S("Blob is not supported. Use a Buffer instead.");
    return c.isArrayBuffer(p) || c.isTypedArray(p) ? f && typeof Blob == "function" ? new Blob([p]) : Buffer.from(p) : p;
  }
  function u(p, g, m) {
    let A = p;
    if (c.isReactNative(t) && c.isReactNativeBlob(p))
      return t.append(Ue(m, g, s), l(p)), !1;
    if (p && !m && typeof p == "object") {
      if (c.endsWith(g, "{}"))
        g = r ? g : g.slice(0, -2), p = JSON.stringify(p);
      else if (c.isArray(p) && Xn(p) || (c.isFileList(p) || c.endsWith(g, "[]")) && (A = c.toArray(p)))
        return g = It(g), A.forEach(function(N, I) {
          !(c.isUndefined(N) || N === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? Ue([g], I, s) : i === null ? g : g + "[]",
            l(N)
          );
        }), !1;
    }
    return We(p) ? !0 : (t.append(Ue(m, g, s), l(p)), !1);
  }
  const h = [], E = Object.assign(Qn, {
    defaultVisitor: u,
    convertValue: l,
    isVisitable: We
  });
  function C(p, g) {
    if (!c.isUndefined(p)) {
      if (h.indexOf(p) !== -1)
        throw Error("Circular reference detected in " + g.join("."));
      h.push(p), c.forEach(p, function(A, B) {
        (!(c.isUndefined(A) || A === null) && o.call(t, A, c.isString(B) ? B.trim() : B, g, E)) === !0 && C(A, g ? g.concat(B) : [B]);
      }), h.pop();
    }
  }
  if (!c.isObject(e))
    throw new TypeError("data must be an object");
  return C(e), t;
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
function Je(e, t) {
  this._pairs = [], e && Fe(e, this, t);
}
const Lt = Je.prototype;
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
function Zn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function kt(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || Zn, o = c.isFunction(n) ? {
    serialize: n
  } : n, s = o && o.serialize;
  let i;
  if (s ? i = s(t, o) : i = c.isURLSearchParams(t) ? t.toString() : new Je(t, o).toString(r), i) {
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
    c.forEach(this.handlers, function(r) {
      r !== null && t(r);
    });
  }
}
const Ye = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, er = typeof URLSearchParams < "u" ? URLSearchParams : Je, tr = typeof FormData < "u" ? FormData : null, nr = typeof Blob < "u" ? Blob : null, rr = {
  isBrowser: !0,
  classes: {
    URLSearchParams: er,
    FormData: tr,
    Blob: nr
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Ge = typeof window < "u" && typeof document < "u", ze = typeof navigator == "object" && navigator || void 0, or = Ge && (!ze || ["ReactNative", "NativeScript", "NS"].indexOf(ze.product) < 0), ir = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", sr = Ge && window.location.href || "http://localhost", ar = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Ge,
  hasStandardBrowserEnv: or,
  hasStandardBrowserWebWorkerEnv: ir,
  navigator: ze,
  origin: sr
}, Symbol.toStringTag, { value: "Module" })), U = {
  ...ar,
  ...rr
};
function lr(e, t) {
  return Fe(e, new U.classes.URLSearchParams(), {
    visitor: function(n, r, o, s) {
      return U.isNode && c.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function cr(e) {
  return c.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function ur(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let s;
  for (r = 0; r < o; r++)
    s = n[r], t[s] = e[s];
  return t;
}
function Ft(e) {
  function t(n, r, o, s) {
    let i = n[s++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), f = s >= n.length;
    return i = !i && c.isArray(o) ? o.length : i, f ? (c.hasOwnProp(o, i) ? o[i] = [o[i], r] : o[i] = r, !a) : ((!o[i] || !c.isObject(o[i])) && (o[i] = []), t(n, r, o[i], s) && c.isArray(o[i]) && (o[i] = ur(o[i])), !a);
  }
  if (c.isFormData(e) && c.isFunction(e.entries)) {
    const n = {};
    return c.forEachEntry(e, (r, o) => {
      t(cr(r), o, n, 0);
    }), n;
  }
  return null;
}
function dr(e, t, n) {
  if (c.isString(e))
    try {
      return (t || JSON.parse)(e), c.trim(e);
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
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, s = c.isObject(t);
      if (s && c.isHTMLForm(t) && (t = new FormData(t)), c.isFormData(t))
        return o ? JSON.stringify(Ft(t)) : t;
      if (c.isArrayBuffer(t) || c.isBuffer(t) || c.isStream(t) || c.isFile(t) || c.isBlob(t) || c.isReadableStream(t))
        return t;
      if (c.isArrayBufferView(t))
        return t.buffer;
      if (c.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (s) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return lr(t, this.formSerializer).toString();
        if ((a = c.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return Fe(
            a ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return s || o ? (n.setContentType("application/json", !1), dr(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || Te.transitional, r = n && n.forcedJSONParsing, o = this.responseType === "json";
      if (c.isResponse(t) || c.isReadableStream(t))
        return t;
      if (t && c.isString(t) && (r && !this.responseType || o)) {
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
c.forEach(["delete", "get", "head", "post", "put", "patch"], (e) => {
  Te.headers[e] = {};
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
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim(), !(!n || t[n] && fr[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, lt = Symbol("internals");
function ye(e) {
  return e && String(e).trim().toLowerCase();
}
function Ne(e) {
  return e === !1 || e == null ? e : c.isArray(e) ? e.map(Ne) : String(e).replace(/[\r\n]+$/, "");
}
function hr(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const mr = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Me(e, t, n, r, o) {
  if (c.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!c.isString(t)) {
    if (c.isString(r))
      return t.indexOf(r) !== -1;
    if (c.isRegExp(r))
      return r.test(t);
  }
}
function br(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function gr(e, t) {
  const n = c.toCamelCase(" " + t);
  ["get", "set", "has"].forEach((r) => {
    Object.defineProperty(e, r + n, {
      value: function(o, s, i) {
        return this[r].call(this, t, o, s, i);
      },
      configurable: !0
    });
  });
}
let W = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function s(a, f, l) {
      const u = ye(f);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const h = c.findKey(o, u);
      (!h || o[h] === void 0 || l === !0 || l === void 0 && o[h] !== !1) && (o[h || f] = Ne(a));
    }
    const i = (a, f) => c.forEach(a, (l, u) => s(l, u, f));
    if (c.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (c.isString(t) && (t = t.trim()) && !mr(t))
      i(pr(t), n);
    else if (c.isObject(t) && c.isIterable(t)) {
      let a = {}, f, l;
      for (const u of t) {
        if (!c.isArray(u))
          throw TypeError("Object iterator must return a key-value pair");
        a[l = u[0]] = (f = a[l]) ? c.isArray(f) ? [...f, u[1]] : [f, u[1]] : u[1];
      }
      i(a, n);
    } else
      t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = ye(t), t) {
      const r = c.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return hr(o);
        if (c.isFunction(n))
          return n.call(this, o, r);
        if (c.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = ye(t), t) {
      const r = c.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Me(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function s(i) {
      if (i = ye(i), i) {
        const a = c.findKey(r, i);
        a && (!n || Me(r, r[a], a, n)) && (delete r[a], o = !0);
      }
    }
    return c.isArray(t) ? t.forEach(s) : s(t), o;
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
    return c.forEach(this, (o, s) => {
      const i = c.findKey(r, s);
      if (i) {
        n[i] = Ne(o), delete n[s];
        return;
      }
      const a = t ? br(s) : String(s).trim();
      a !== s && delete n[s], n[a] = Ne(o), r[a] = !0;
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
    const r = (this[lt] = this[lt] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function s(i) {
      const a = ye(i);
      r[a] || (gr(o, i), r[a] = !0);
    }
    return c.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
W.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
c.reduceDescriptors(W.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
c.freezeMethods(W);
function je(e, t) {
  const n = this || Te, r = t || n, o = W.from(r.headers);
  let s = r.data;
  return c.forEach(e, function(a) {
    s = a.call(n, s, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), s;
}
function Bt(e) {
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
function Ut(e, t, n) {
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
function yr(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function wr(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, s = 0, i;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const l = Date.now(), u = r[s];
    i || (i = l), n[o] = f, r[o] = l;
    let h = s, E = 0;
    for (; h !== o; )
      E += n[h++], h = h % e;
    if (o = (o + 1) % e, o === s && (s = (s + 1) % e), l - i < t)
      return;
    const C = u && l - u;
    return C ? Math.round(E * 1e3 / C) : void 0;
  };
}
function Sr(e, t) {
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
const De = (e, t, n = 3) => {
  let r = 0;
  const o = wr(50, 250);
  return Sr((s) => {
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
}, ut = (e) => (...t) => c.asap(() => e(...t)), Rr = U.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, U.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(U.origin),
  U.navigator && /(msie|trident)/i.test(U.navigator.userAgent)
) : () => !0, Er = U.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(e, t, n, r, o, s, i) {
      if (typeof document > "u") return;
      const a = [`${e}=${encodeURIComponent(t)}`];
      c.isNumber(n) && a.push(`expires=${new Date(n).toUTCString()}`), c.isString(r) && a.push(`path=${r}`), c.isString(o) && a.push(`domain=${o}`), s === !0 && a.push("secure"), c.isString(i) && a.push(`SameSite=${i}`), document.cookie = a.join("; ");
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
function vr(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Tr(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Mt(e, t, n) {
  let r = !vr(t);
  return e && (r || n == !1) ? Tr(e, t) : t;
}
const dt = (e) => e instanceof W ? { ...e } : e;
function ue(e, t) {
  t = t || {};
  const n = {};
  function r(l, u, h, E) {
    return c.isPlainObject(l) && c.isPlainObject(u) ? c.merge.call({ caseless: E }, l, u) : c.isPlainObject(u) ? c.merge({}, u) : c.isArray(u) ? u.slice() : u;
  }
  function o(l, u, h, E) {
    if (c.isUndefined(u)) {
      if (!c.isUndefined(l))
        return r(void 0, l, h, E);
    } else return r(l, u, h, E);
  }
  function s(l, u) {
    if (!c.isUndefined(u))
      return r(void 0, u);
  }
  function i(l, u) {
    if (c.isUndefined(u)) {
      if (!c.isUndefined(l))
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
  return c.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const h = c.hasOwnProp(f, u) ? f[u] : o, E = h(e[u], t[u], u);
    c.isUndefined(E) && h !== a || (n[u] = E);
  }), n;
}
const jt = (e) => {
  const t = ue({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: o, xsrfCookieName: s, headers: i, auth: a } = t;
  if (t.headers = i = W.from(i), t.url = kt(
    Mt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && i.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), c.isFormData(n)) {
    if (U.hasStandardBrowserEnv || U.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (c.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), l = ["content-type", "content-length"];
      Object.entries(f).forEach(([u, h]) => {
        l.includes(u.toLowerCase()) && i.set(u, h);
      });
    }
  }
  if (U.hasStandardBrowserEnv && (r && c.isFunction(r) && (r = r(t)), r || r !== !1 && Rr(t.url))) {
    const f = o && s && Er.read(s);
    f && i.set(o, f);
  }
  return t;
}, Cr = typeof XMLHttpRequest < "u", Ar = Cr && function(e) {
  return new Promise(function(n, r) {
    const o = jt(e);
    let s = o.data;
    const i = W.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: f, onDownloadProgress: l } = o, u, h, E, C, p;
    function g() {
      C && C(), p && p(), o.cancelToken && o.cancelToken.unsubscribe(u), o.signal && o.signal.removeEventListener("abort", u);
    }
    let m = new XMLHttpRequest();
    m.open(o.method.toUpperCase(), o.url, !0), m.timeout = o.timeout;
    function A() {
      if (!m)
        return;
      const N = W.from(
        "getAllResponseHeaders" in m && m.getAllResponseHeaders()
      ), L = {
        data: !a || a === "text" || a === "json" ? m.responseText : m.response,
        status: m.status,
        statusText: m.statusText,
        headers: N,
        config: e,
        request: m
      };
      Ut(
        function(k) {
          n(k), g();
        },
        function(k) {
          r(k), g();
        },
        L
      ), m = null;
    }
    "onloadend" in m ? m.onloadend = A : m.onreadystatechange = function() {
      !m || m.readyState !== 4 || m.status === 0 && !(m.responseURL && m.responseURL.indexOf("file:") === 0) || setTimeout(A);
    }, m.onabort = function() {
      m && (r(new S("Request aborted", S.ECONNABORTED, e, m)), m = null);
    }, m.onerror = function(I) {
      const L = I && I.message ? I.message : "Network Error", j = new S(L, S.ERR_NETWORK, e, m);
      j.event = I || null, r(j), m = null;
    }, m.ontimeout = function() {
      let I = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const L = o.transitional || Ye;
      o.timeoutErrorMessage && (I = o.timeoutErrorMessage), r(
        new S(
          I,
          L.clarifyTimeoutError ? S.ETIMEDOUT : S.ECONNABORTED,
          e,
          m
        )
      ), m = null;
    }, s === void 0 && i.setContentType(null), "setRequestHeader" in m && c.forEach(i.toJSON(), function(I, L) {
      m.setRequestHeader(L, I);
    }), c.isUndefined(o.withCredentials) || (m.withCredentials = !!o.withCredentials), a && a !== "json" && (m.responseType = o.responseType), l && ([E, p] = De(l, !0), m.addEventListener("progress", E)), f && m.upload && ([h, C] = De(f), m.upload.addEventListener("progress", h), m.upload.addEventListener("loadend", C)), (o.cancelToken || o.signal) && (u = (N) => {
      m && (r(!N || N.type ? new Ce(null, e, m) : N), m.abort(), m = null);
    }, o.cancelToken && o.cancelToken.subscribe(u), o.signal && (o.signal.aborted ? u() : o.signal.addEventListener("abort", u)));
    const B = yr(o.url);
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
    m.send(s || null);
  });
}, xr = (e, t) => {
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
    return f.unsubscribe = () => c.asap(a), f;
  }
}, Or = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, Pr = async function* (e, t) {
  for await (const n of Nr(e))
    yield* Or(n, t);
}, Nr = async function* (e) {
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
  const o = Pr(e, t);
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
            let E = s += h;
            n(E);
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
}, pt = 64 * 1024, { isFunction: Ae } = c, _r = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(c.global), { ReadableStream: ht, TextEncoder: mt } = c.global, bt = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Dr = (e) => {
  e = c.merge.call(
    {
      skipUndefined: !0
    },
    _r,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, o = t ? Ae(t) : typeof fetch == "function", s = Ae(n), i = Ae(r);
  if (!o)
    return !1;
  const a = o && Ae(ht), f = o && (typeof mt == "function" ? /* @__PURE__ */ ((p) => (g) => p.encode(g))(new mt()) : async (p) => new Uint8Array(await new n(p).arrayBuffer())), l = s && a && bt(() => {
    let p = !1;
    const g = new ht(), m = new n(U.origin, {
      body: g,
      method: "POST",
      get duplex() {
        return p = !0, "half";
      }
    }).headers.has("Content-Type");
    return g.cancel(), p && !m;
  }), u = i && a && bt(() => c.isReadableStream(new r("").body)), h = {
    stream: u && ((p) => p.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((p) => {
    !h[p] && (h[p] = (g, m) => {
      let A = g && g[p];
      if (A)
        return A.call(g);
      throw new S(
        `Response type '${p}' is not supported`,
        S.ERR_NOT_SUPPORT,
        m
      );
    });
  });
  const E = async (p) => {
    if (p == null)
      return 0;
    if (c.isBlob(p))
      return p.size;
    if (c.isSpecCompliantForm(p))
      return (await new n(U.origin, {
        method: "POST",
        body: p
      }).arrayBuffer()).byteLength;
    if (c.isArrayBufferView(p) || c.isArrayBuffer(p))
      return p.byteLength;
    if (c.isURLSearchParams(p) && (p = p + ""), c.isString(p))
      return (await f(p)).byteLength;
  }, C = async (p, g) => {
    const m = c.toFiniteNumber(p.getContentLength());
    return m ?? E(g);
  };
  return async (p) => {
    let {
      url: g,
      method: m,
      data: A,
      signal: B,
      cancelToken: N,
      timeout: I,
      onDownloadProgress: L,
      onUploadProgress: j,
      responseType: k,
      headers: te,
      withCredentials: ne = "same-origin",
      fetchOptions: ae
    } = jt(p), de = t || fetch;
    k = k ? (k + "").toLowerCase() : "text";
    let re = xr(
      [B, N && N.toAbortSignal()],
      I
    ), J = null;
    const Y = re && re.unsubscribe && (() => {
      re.unsubscribe();
    });
    let fe;
    try {
      if (j && l && m !== "get" && m !== "head" && (fe = await C(te, A)) !== 0) {
        let T = new n(g, {
          method: "POST",
          body: A,
          duplex: "half"
        }), O;
        if (c.isFormData(A) && (O = T.headers.get("content-type")) && te.setContentType(O), T.body) {
          const [ee, z] = ct(
            fe,
            De(ut(j))
          );
          A = ft(T.body, pt, ee, z);
        }
      }
      c.isString(ne) || (ne = ne ? "include" : "omit");
      const F = s && "credentials" in n.prototype, b = {
        ...ae,
        signal: re,
        method: m.toUpperCase(),
        headers: te.normalize().toJSON(),
        body: A,
        duplex: "half",
        credentials: F ? ne : void 0
      };
      J = s && new n(g, b);
      let x = await (s ? de(J, ae) : de(g, b));
      const w = u && (k === "stream" || k === "response");
      if (u && (L || w && Y)) {
        const T = {};
        ["status", "statusText", "headers"].forEach((Q) => {
          T[Q] = x[Q];
        });
        const O = c.toFiniteNumber(x.headers.get("content-length")), [ee, z] = L && ct(
          O,
          De(ut(L), !0)
        ) || [];
        x = new r(
          ft(x.body, pt, ee, () => {
            z && z(), Y && Y();
          }),
          T
        );
      }
      k = k || "text";
      let R = await h[c.findKey(h, k) || "text"](
        x,
        p
      );
      return !w && Y && Y(), await new Promise((T, O) => {
        Ut(T, O, {
          data: R,
          headers: W.from(x.headers),
          status: x.status,
          statusText: x.statusText,
          config: p,
          request: J
        });
      });
    } catch (F) {
      throw Y && Y(), F && F.name === "TypeError" && /Load failed|fetch/i.test(F.message) ? Object.assign(
        new S(
          "Network Error",
          S.ERR_NETWORK,
          p,
          J,
          F && F.response
        ),
        {
          cause: F.cause || F
        }
      ) : S.from(F, F && F.code, p, J, F && F.response);
    }
  };
}, Ir = /* @__PURE__ */ new Map(), $t = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, s = [r, o, n];
  let i = s.length, a = i, f, l, u = Ir;
  for (; a--; )
    f = s[a], l = u.get(f), l === void 0 && u.set(f, l = a ? /* @__PURE__ */ new Map() : Dr(t)), u = l;
  return l;
};
$t();
const Xe = {
  http: Gn,
  xhr: Ar,
  fetch: {
    get: $t
  }
};
c.forEach(Xe, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const gt = (e) => `- ${e}`, Lr = (e) => c.isFunction(e) || e === null || e === !1;
function kr(e, t) {
  e = c.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const s = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (o = r, !Lr(r) && (o = Xe[(a = String(r)).toLowerCase()], o === void 0))
      throw new S(`Unknown adapter '${a}'`);
    if (o && (c.isFunction(o) || (o = o.get(t))))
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
const Ht = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: kr,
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
  return $e(e), e.headers = W.from(e.headers), e.data = je.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Ht.getAdapter(e.adapter || Te.adapter, e)(e).then(
    function(r) {
      return $e(e), r.data = je.call(e, e.transformResponse, r), r.headers = W.from(r.headers), r;
    },
    function(r) {
      return Bt(r) || ($e(e), r && r.response && (r.response.data = je.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = W.from(r.response.headers))), Promise.reject(r);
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
function Fr(e, t, n) {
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
const _e = {
  assertOptions: Fr,
  validators: Be
}, q = _e.validators;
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
    r !== void 0 && _e.assertOptions(
      r,
      {
        silentJSONParsing: q.transitional(q.boolean),
        forcedJSONParsing: q.transitional(q.boolean),
        clarifyTimeoutError: q.transitional(q.boolean),
        legacyInterceptorReqResOrdering: q.transitional(q.boolean)
      },
      !1
    ), o != null && (c.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : _e.assertOptions(
      o,
      {
        encode: q.function,
        serialize: q.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), _e.assertOptions(
      n,
      {
        baseUrl: q.spelling("baseURL"),
        withXsrfToken: q.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let i = s && c.merge(s.common, s[n.method]);
    s && c.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (p) => {
      delete s[p];
    }), n.headers = W.concat(i, s);
    const a = [];
    let f = !0;
    this.interceptors.request.forEach(function(g) {
      if (typeof g.runWhen == "function" && g.runWhen(n) === !1)
        return;
      f = f && g.synchronous;
      const m = n.transitional || Ye;
      m && m.legacyInterceptorReqResOrdering ? a.unshift(g.fulfilled, g.rejected) : a.push(g.fulfilled, g.rejected);
    });
    const l = [];
    this.interceptors.response.forEach(function(g) {
      l.push(g.fulfilled, g.rejected);
    });
    let u, h = 0, E;
    if (!f) {
      const p = [yt.bind(this), void 0];
      for (p.unshift(...a), p.push(...l), E = p.length, u = Promise.resolve(n); h < E; )
        u = u.then(p[h++], p[h++]);
      return u;
    }
    E = a.length;
    let C = n;
    for (; h < E; ) {
      const p = a[h++], g = a[h++];
      try {
        C = p(C);
      } catch (m) {
        g.call(this, m);
        break;
      }
    }
    try {
      u = yt.call(this, C);
    } catch (p) {
      return Promise.reject(p);
    }
    for (h = 0, E = l.length; h < E; )
      u = u.then(l[h++], l[h++]);
    return u;
  }
  getUri(t) {
    t = ue(this.defaults, t);
    const n = Mt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return kt(n, t.params, t.paramsSerializer);
  }
};
c.forEach(["delete", "get", "head", "options"], function(t) {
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
c.forEach(["post", "put", "patch"], function(t) {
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
let Br = class zt {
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
      token: new zt(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Ur(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Mr(e) {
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
function qt(e) {
  const t = new ce(e), n = Tt(ce.prototype.request, t);
  return c.extend(n, ce.prototype, t, { allOwnKeys: !0 }), c.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return qt(ue(e, o));
  }, n;
}
const D = qt(Te);
D.Axios = ce;
D.CanceledError = Ce;
D.CancelToken = Br;
D.isCancel = Bt;
D.VERSION = Wt;
D.toFormData = Fe;
D.AxiosError = S;
D.Cancel = D.CanceledError;
D.all = function(t) {
  return Promise.all(t);
};
D.spread = Ur;
D.isAxiosError = Mr;
D.mergeConfig = ue;
D.AxiosHeaders = W;
D.formToJSON = (e) => Ft(c.isHTMLForm(e) ? new FormData(e) : e);
D.getAdapter = Ht.getAdapter;
D.HttpStatusCode = qe;
D.default = D;
const {
  Axios: ho,
  AxiosError: mo,
  CanceledError: bo,
  isCancel: go,
  CancelToken: yo,
  VERSION: wo,
  all: So,
  Cancel: Ro,
  isAxiosError: Eo,
  spread: vo,
  toFormData: To,
  AxiosHeaders: Co,
  HttpStatusCode: Ao,
  formToJSON: xo,
  getAdapter: Oo,
  mergeConfig: Po
} = D, ie = D.create({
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
}, xe = () => typeof window < "u" && window.__BPM_SHELL__, Z = {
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
function jr() {
  const [e, t] = _([]), [n, r] = _(!0), [o, s] = _(null), i = vt();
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
  return /* @__PURE__ */ y("div", { style: Z.page, children: [
    /* @__PURE__ */ y("div", { style: Z.header, children: [
      /* @__PURE__ */ d("h1", { style: Z.title, children: "🔄 Flows" }),
      /* @__PURE__ */ d("button", { style: Z.btn, onClick: f, children: "+ Tạo Flow" })
    ] }),
    n && /* @__PURE__ */ d("p", { style: Z.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ y("p", { style: Z.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ y("div", { children: [
      e.map((l) => /* @__PURE__ */ y(
        "div",
        {
          style: Z.card,
          onClick: () => a(l),
          onMouseEnter: (u) => u.currentTarget.style.borderColor = "#6366f1",
          onMouseLeave: (u) => u.currentTarget.style.borderColor = "#334155",
          children: [
            /* @__PURE__ */ y("div", { children: [
              /* @__PURE__ */ d("div", { style: Z.name, children: l.name || l.id }),
              /* @__PURE__ */ y("div", { style: Z.meta, children: [
                l.description || "Flow definition",
                " · v",
                l.version || 1
              ] })
            ] }),
            /* @__PURE__ */ d("span", { style: { color: "#6366f1", fontSize: "0.8rem", fontWeight: 600 }, children: l.status || "ACTIVE" })
          ]
        },
        l.id
      )),
      !n && e.length === 0 && /* @__PURE__ */ d("p", { style: Z.muted, children: "Chưa có flow nào." })
    ] })
  ] });
}
const $r = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: jr
}, Symbol.toStringTag, { value: "Module" })), Vt = [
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
], Jt = [
  { type: "AskQuestion", icon: "❔", color: "#0ea5e9", label: "Ask a Question" },
  { type: "SendMessage", icon: "💭", color: "#0ea5e9", label: "Send a Message" },
  { type: "ConversationFlow", icon: "🗨️", color: "#0ea5e9", label: "Conversation Flow" },
  { type: "CustomEvent", icon: "⚡", color: "#0ea5e9", label: "Custom Event" }
], Hr = [
  { id: "general", label: "General", shapes: Vt },
  { id: "automations", label: "Automations", shapes: Kt },
  { id: "conversation", label: "Conversation", shapes: Jt }
], Qe = [...Vt, ...Kt, ...Jt], pe = {
  panel: { width: 220, background: "#1e293b", borderRight: "1px solid #334155", padding: "0.75rem", overflowY: "auto", flexShrink: 0 },
  catHeader: { color: "#94a3b8", fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: "0.75rem", marginBottom: "0.35rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.35rem", userSelect: "none" },
  chevron: { fontSize: "0.55rem", transition: "transform 0.15s" },
  item: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.35rem 0.5rem", marginBottom: "0.15rem", borderRadius: "0.375rem", cursor: "grab", userSelect: "none", border: "1px solid transparent", transition: "all 0.15s" },
  icon: { fontSize: "0.9rem", width: 22, textAlign: "center", flexShrink: 0 },
  label: { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }
};
function Wr({ onDragStart: e }) {
  const [t, n] = _(null), [r, o] = _({}), s = (i) => o((a) => ({ ...a, [i]: !a[i] }));
  return /* @__PURE__ */ d("div", { style: pe.panel, children: Hr.map((i) => /* @__PURE__ */ y("div", { children: [
    /* @__PURE__ */ y("div", { style: pe.catHeader, onClick: () => s(i.id), children: [
      /* @__PURE__ */ d("span", { style: { ...pe.chevron, transform: r[i.id] ? "rotate(-90deg)" : "rotate(0deg)" }, children: "▾" }),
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
          /* @__PURE__ */ d("span", { style: { ...pe.icon, color: a.color }, children: a.icon }),
          /* @__PURE__ */ d("span", { style: pe.label, children: a.label })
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
function zr(e) {
  var t;
  return ((t = Qe.find((n) => n.type === e)) == null ? void 0 : t.color) || "#64748b";
}
function qr(e) {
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
function Vr(e, t) {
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
    u.forEach((E, C) => {
      f[E] = { x: he(60 + C * 180), y: he(60 + h * 120) };
    });
  }), e.map((l) => f[l.id] ? { ...l, ...f[l.id] } : l);
}
function Kr({ shapes: e, connectors: t, validationErrors: n, selectedId: r, onSelectShape: o, onUpdateShape: s, onUpdateShapes: i, onAddShape: a, onAddConnector: f, onDeleteShape: l, zoom: u, onZoomChange: h }) {
  const E = nt(null), [C, p] = _(null), [g, m] = _(null), [A, B] = _({ x: 0, y: 0 }), [N, I] = _(!1), L = nt(null), j = se((b) => {
    b.preventDefault();
    const x = b.dataTransfer.getData("application/bpm-shape");
    if (!x) return;
    const w = JSON.parse(x), R = E.current.getBoundingClientRect(), T = he((b.clientX - R.left - A.x) / u), O = he((b.clientY - R.top - A.y) / u);
    a == null || a({ ...w, id: `shape_${Date.now()}`, x: T, y: O, name: w.label });
  }, [a, A, u]), k = (b) => b.preventDefault(), te = (b, x) => {
    if (b.button !== 0) return;
    b.stopPropagation(), o == null || o(x.id);
    const w = E.current.getBoundingClientRect();
    p({ id: x.id, offsetX: b.clientX - w.left - A.x - x.x * u, offsetY: b.clientY - w.top - A.y - x.y * u });
  }, ne = (b) => {
    if (C) {
      const x = E.current.getBoundingClientRect(), w = he((b.clientX - x.left - A.x - C.offsetX) / u), R = he((b.clientY - x.top - A.y - C.offsetY) / u);
      s == null || s(C.id, { x: w, y: R });
    }
    N && L.current && B({ x: b.clientX - L.current.x, y: b.clientY - L.current.y });
  }, ae = () => {
    C && p(null), N && (I(!1), L.current = null);
  }, de = (b) => {
    b.button === 1 || b.button === 0 && b.altKey ? (I(!0), L.current = { x: b.clientX - A.x, y: b.clientY - A.y }) : (o == null || o(null), g && m(null));
  }, re = se((b) => {
    if (!b.ctrlKey && !b.metaKey) return;
    b.preventDefault();
    const x = b.deltaY > 0 ? -0.08 : 0.08;
    h == null || h(Math.min(2, Math.max(0.3, u + x)));
  }, [u, h]), J = (b) => {
    g ? g !== b && (f == null || f({ id: `conn_${Date.now()}`, fromShapeId: g, toShapeId: b, label: "", condition: "" }), m(null)) : m(b);
  }, Y = (b) => {
    b.key === "Escape" && g ? m(null) : (b.key === "Delete" || b.key === "Backspace") && r && (l == null || l(r));
  }, fe = () => {
    const b = Vr(e, t);
    i == null || i(b);
  }, F = (b) => (n || []).filter((x) => x.shapeId === b);
  return /* @__PURE__ */ y(
    "div",
    {
      ref: E,
      style: $.canvas,
      onDrop: j,
      onDragOver: k,
      onMouseDown: de,
      onMouseMove: ne,
      onMouseUp: ae,
      onWheel: re,
      onKeyDown: Y,
      tabIndex: 0,
      role: "application",
      "aria-label": "Flow Designer Canvas",
      children: [
        /* @__PURE__ */ y("div", { style: $.toolbar, children: [
          /* @__PURE__ */ d("button", { style: $.toolBtn, onClick: () => h == null ? void 0 : h(Math.min(u + 0.1, 2)), title: "Zoom In", children: "🔍+" }),
          /* @__PURE__ */ d("button", { style: $.toolBtn, onClick: () => h == null ? void 0 : h(Math.max(u - 0.1, 0.3)), title: "Zoom Out", children: "🔍−" }),
          /* @__PURE__ */ d("button", { style: $.toolBtn, onClick: () => {
            h == null || h(1), B({ x: 0, y: 0 });
          }, title: "Reset View", children: "⟲" }),
          /* @__PURE__ */ d("button", { style: $.toolBtn, onClick: fe, title: "Auto Layout", children: "⊞" })
        ] }),
        g && /* @__PURE__ */ d("div", { style: { position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", zIndex: 10, padding: "0.25rem 0.75rem", background: "#6366f1", borderRadius: "0.25rem", color: "#fff", fontSize: "0.7rem", fontWeight: 600 }, children: "Click target shape to connect" }),
        /* @__PURE__ */ y("div", { style: { ...$.inner, transform: `translate(${A.x}px, ${A.y}px) scale(${u})`, transformOrigin: "0 0" }, children: [
          (t || []).map((b) => {
            const x = e.find((ge) => ge.id === b.fromShapeId), w = e.find((ge) => ge.id === b.toShapeId);
            if (!x || !w) return null;
            const R = x.x + 120, T = x.y + 28, O = w.x, ee = w.y + 28, z = Math.min(R, O) - 20, Q = Math.min(T, ee) - 20, Yt = Math.max(R, O) + 20, Gt = Math.max(T, ee) + 20, Xt = Yt - z, Qt = Math.max(Gt - Q, 1), Ze = Math.abs(O - R) * 0.5, et = `M ${R - z} ${T - Q} C ${R + Ze - z} ${T - Q}, ${O - Ze - z} ${ee - Q}, ${O - z} ${ee - Q}`, tt = r === b.id;
            return /* @__PURE__ */ y("svg", { style: { position: "absolute", left: z, top: Q, pointerEvents: "none", overflow: "visible" }, width: Xt, height: Qt, children: [
              /* @__PURE__ */ d("defs", { children: /* @__PURE__ */ d("marker", { id: `arrow-${b.id}`, markerWidth: "8", markerHeight: "6", refX: "8", refY: "3", orient: "auto", children: /* @__PURE__ */ d("polygon", { points: "0 0, 8 3, 0 6", fill: tt ? "#60a5fa" : "#94a3b8" }) }) }),
              /* @__PURE__ */ d(
                "path",
                {
                  d: et,
                  stroke: "transparent",
                  strokeWidth: 12,
                  fill: "none",
                  style: { pointerEvents: "stroke", cursor: "pointer" },
                  onClick: (ge) => {
                    ge.stopPropagation(), o == null || o(b.id);
                  }
                }
              ),
              /* @__PURE__ */ d("path", { d: et, stroke: tt ? "#60a5fa" : "#94a3b8", strokeWidth: 2, fill: "none", markerEnd: `url(#arrow-${b.id})` }),
              b.label && /* @__PURE__ */ d("text", { x: (R + O) / 2 - z, y: (T + ee) / 2 - Q - 8, fill: "#94a3b8", fontSize: "10", textAnchor: "middle", children: b.label })
            ] }, b.id);
          }),
          (e || []).map((b) => {
            const x = zr(b.type), w = F(b.id), R = r === b.id, T = g === b.id;
            return /* @__PURE__ */ y(
              "div",
              {
                style: {
                  ...$.shape,
                  left: b.x,
                  top: b.y,
                  background: x + "20",
                  border: `2px solid ${T ? "#22c55e" : R ? "#fff" : x}`,
                  boxShadow: R ? `0 0 0 2px ${x}80` : "none"
                },
                onMouseDown: (O) => te(O, b),
                role: "button",
                "aria-label": `${b.type}: ${b.name || b.type}`,
                children: [
                  /* @__PURE__ */ d("span", { style: $.shapeIcon, children: qr(b.type) }),
                  /* @__PURE__ */ d("span", { style: $.shapeLabel, children: b.name || b.type }),
                  b.type !== "End" && /* @__PURE__ */ d(
                    "div",
                    {
                      style: { ...$.port, right: -6, top: "50%", transform: "translateY(-50%)" },
                      onClick: (O) => {
                        O.stopPropagation(), J(b.id);
                      },
                      title: "Connect from here"
                    }
                  ),
                  b.type !== "Start" && /* @__PURE__ */ d(
                    "div",
                    {
                      style: { ...$.port, left: -6, top: "50%", transform: "translateY(-50%)" },
                      onClick: (O) => {
                        O.stopPropagation(), J(b.id);
                      },
                      title: "Connect to here"
                    }
                  ),
                  w.length > 0 && /* @__PURE__ */ d("div", { style: $.validationBadge, title: w.map((O) => O.message).join(", "), children: w.length })
                ]
              },
              b.id
            );
          }),
          (!e || e.length === 0) && /* @__PURE__ */ y("div", { style: $.dropHint, children: [
            "Kéo Shape từ palette bên trái vào đây",
            /* @__PURE__ */ d("br", {}),
            "để bắt đầu thiết kế Flow"
          ] })
        ] })
      ]
    }
  );
}
const v = {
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
function P({ label: e, hint: t, children: n }) {
  return /* @__PURE__ */ y("div", { style: v.group, children: [
    /* @__PURE__ */ d("div", { style: v.label, children: e }),
    n,
    t && /* @__PURE__ */ d("div", { style: v.hint, children: t })
  ] });
}
function K({ value: e, placeholder: t, onChange: n, type: r = "text" }) {
  return /* @__PURE__ */ d("input", { style: v.input, type: r, value: e || "", placeholder: t, onChange: (o) => n(r === "number" ? Number(o.target.value) : o.target.value) });
}
function Oe({ value: e, placeholder: t, onChange: n }) {
  return /* @__PURE__ */ d("textarea", { style: v.textarea, value: e || "", placeholder: t, onChange: (r) => n(r.target.value) });
}
function V({ value: e, options: t, onChange: n }) {
  var r;
  return /* @__PURE__ */ d("select", { style: v.select, value: e || ((r = t[0]) == null ? void 0 : r.value) || "", onChange: (o) => n(o.target.value), children: t.map((o) => /* @__PURE__ */ d("option", { value: o.value, children: o.label }, o.value)) });
}
function Jr({ label: e, checked: t, onChange: n }) {
  return /* @__PURE__ */ y("label", { style: { display: "flex", alignItems: "center", color: "#e2e8f0", fontSize: "0.8rem", cursor: "pointer" }, children: [
    /* @__PURE__ */ d("input", { type: "checkbox", style: v.checkbox, checked: t || !1, onChange: (r) => n(r.target.checked) }),
    e
  ] });
}
function Yr({ shape: e, onChange: t }) {
  const n = e.type, r = (a) => (f) => t(a, f), o = (a, f, l) => /* @__PURE__ */ d(P, { label: a, children: /* @__PURE__ */ d(K, { value: e[f], placeholder: l, onChange: r(f) }) }), s = (a, f, l) => /* @__PURE__ */ d(P, { label: a, children: /* @__PURE__ */ d(K, { value: e[f], placeholder: l, type: "number", onChange: r(f) }) });
  if (n === "Assignment") return /* @__PURE__ */ y(G, { children: [
    /* @__PURE__ */ d(P, { label: "Routing Strategy", children: /* @__PURE__ */ d(V, { value: e.routingStrategy, onChange: r("routingStrategy"), options: [
      { value: "WORKLIST", label: "Worklist (specific operator)" },
      { value: "WORKBASKET", label: "Workbasket (work queue)" },
      { value: "SKILL_BASED", label: "Skill-based routing" },
      { value: "BUSINESS_LOGIC", label: "Business logic (rule)" },
      { value: "ROUND_ROBIN", label: "Round robin" }
    ] }) }),
    o("Assign To", "assignTo", "Operator ID or expression"),
    (e.routingStrategy === "WORKBASKET" || e.routingStrategy === "SKILL_BASED") && o("Work Queue", "workQueue", "Work queue name"),
    e.routingStrategy === "BUSINESS_LOGIC" && o("Routing Rule", "routingRuleId", "Routing rule reference"),
    /* @__PURE__ */ d(P, { label: "Instruction Text", hint: "Guidance displayed to the operator", children: /* @__PURE__ */ d(Oe, { value: e.instructionText, placeholder: "Instructions for the operator...", onChange: r("instructionText") }) }),
    o("SLA Reference", "slaRef", "SLA rule name"),
    /* @__PURE__ */ d("div", { style: v.hint, children: "💡 Flow Actions (forms, pre/post processing) are configured on connectors leaving this shape." })
  ] });
  if (n === "End") return /* @__PURE__ */ y(P, { label: "Resolved Status", children: [
    /* @__PURE__ */ d(V, { value: e.status, onChange: r("status"), options: [
      { value: "Resolved-Completed", label: "Resolved-Completed" },
      { value: "Resolved-Rejected", label: "Resolved-Rejected" },
      { value: "Resolved-Withdrawn", label: "Resolved-Withdrawn" },
      { value: "custom", label: "(Custom status)" }
    ] }),
    e.status === "custom" && /* @__PURE__ */ d(K, { value: e.customStatus, placeholder: "Custom status...", onChange: r("customStatus") })
  ] });
  if (n === "Decision") return /* @__PURE__ */ y(G, { children: [
    /* @__PURE__ */ d(P, { label: "Decision Logic Type", children: /* @__PURE__ */ d(V, { value: e.decisionLogicType, onChange: r("decisionLogicType"), options: [
      { value: "WHEN_RULE", label: "When Rule" },
      { value: "EXPRESSION", label: "Expression" },
      { value: "DECISION_TABLE", label: "Decision Table" },
      { value: "DECISION_TREE", label: "Decision Tree" }
    ] }) }),
    (!e.decisionLogicType || e.decisionLogicType === "WHEN_RULE") && o("When Rule", "whenRule", "When rule name"),
    e.decisionLogicType === "EXPRESSION" && /* @__PURE__ */ d(P, { label: "Expression", children: /* @__PURE__ */ d(Oe, { value: e.expression, placeholder: "Boolean expression...", onChange: r("expression") }) }),
    e.decisionLogicType === "DECISION_TABLE" && o("Decision Table", "decisionTableRef", "Decision Table name"),
    e.decisionLogicType === "DECISION_TREE" && o("Decision Tree", "decisionTreeRef", "Decision Tree name")
  ] });
  if (n === "Approval") return /* @__PURE__ */ y(G, { children: [
    o("Approver", "approver", "Operator or reporting structure"),
    /* @__PURE__ */ d(P, { label: "Approval Mode", children: /* @__PURE__ */ d(V, { value: e.approvalType, onChange: r("approvalType"), options: [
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
  if (n === "Wait") return /* @__PURE__ */ y(G, { children: [
    /* @__PURE__ */ d(P, { label: "Wait Condition Type", children: /* @__PURE__ */ d(V, { value: e.waitConditionType, onChange: r("waitConditionType"), options: [
      { value: "DURATION", label: "Duration" },
      { value: "DATETIME_PROPERTY", label: "DateTime property" },
      { value: "CASE_STATUS", label: "Case status change" },
      { value: "EVENT", label: "External event" }
    ] }) }),
    (!e.waitConditionType || e.waitConditionType === "DURATION") && /* @__PURE__ */ y("div", { style: { display: "flex", gap: "0.5rem" }, children: [
      /* @__PURE__ */ d("div", { style: { flex: 1 }, children: s("Duration", "durationValue", "30") }),
      /* @__PURE__ */ d("div", { style: { flex: 1 }, children: /* @__PURE__ */ d(P, { label: "Unit", children: /* @__PURE__ */ d(V, { value: e.durationUnit, onChange: r("durationUnit"), options: [
        { value: "MINUTES", label: "Minutes" },
        { value: "HOURS", label: "Hours" },
        { value: "DAYS", label: "Days" },
        { value: "BUSINESS_DAYS", label: "Business Days" }
      ] }) }) })
    ] }),
    e.waitConditionType === "DATETIME_PROPERTY" && o("DateTime Property", "dateTimeProperty", ".PropertyPath"),
    e.waitConditionType === "CASE_STATUS" && /* @__PURE__ */ y(G, { children: [
      o("Target Case", "targetCaseId", "Case ID expression"),
      o("Target Status", "targetStatus", "e.g. Resolved-Completed")
    ] }),
    e.waitConditionType === "EVENT" && o("Event Name", "eventName", "Event name to wait for")
  ] });
  if (n === "CreateCase") return /* @__PURE__ */ y(G, { children: [
    o("Case Type", "caseType", "e.g. LoanRequest"),
    /* @__PURE__ */ d(P, { label: "Relationship", children: /* @__PURE__ */ d(V, { value: e.caseRelation, onChange: r("caseRelation"), options: [
      { value: "CHILD", label: "Child Case" },
      { value: "TOP_LEVEL", label: "Top-level Case" },
      { value: "SPIN_OFF", label: "Spin-off" }
    ] }) }),
    o("Init Data Transform", "dataTransformId", "Data Transform to initialize child"),
    e.caseRelation === "CHILD" && /* @__PURE__ */ d(P, { label: "Data Propagation", children: /* @__PURE__ */ d(V, { value: e.propagationMode, onChange: r("propagationMode"), options: [
      { value: "NONE", label: "None" },
      { value: "PARENT_TO_CHILD", label: "Parent → Child" },
      { value: "BIDIRECTIONAL", label: "Bidirectional" }
    ] }) })
  ] });
  if (n === "SubProcess") return o("Sub-Flow Name", "subFlowName", "Flow name");
  if (n === "SendEmail") return /* @__PURE__ */ y(G, { children: [
    o("To", "emailTo", "Recipient expression"),
    o("CC", "ccExpression", "CC recipients"),
    o("Correspondence", "correspondence", "Correspondence rule name")
  ] });
  if (n === "Annotation") return /* @__PURE__ */ d(P, { label: "Annotation Text", children: /* @__PURE__ */ d(Oe, { value: e.annotationText, placeholder: "Notes or comments...", onChange: r("annotationText") }) });
  if (n === "AskQuestion") return /* @__PURE__ */ y(G, { children: [
    /* @__PURE__ */ d(P, { label: "Question Text", children: /* @__PURE__ */ d(Oe, { value: e.questionText, placeholder: "What to ask the user...", onChange: r("questionText") }) }),
    /* @__PURE__ */ d(P, { label: "Response Type", children: /* @__PURE__ */ d(V, { value: e.questionType, onChange: r("questionType"), options: [
      { value: "TEXT", label: "Free text" },
      { value: "SINGLE_CHOICE", label: "Single choice" },
      { value: "MULTI_CHOICE", label: "Multiple choice" },
      { value: "DATE", label: "Date" },
      { value: "NUMBER", label: "Number" },
      { value: "BOOLEAN", label: "Yes/No" }
    ] }) }),
    o("Response Property", "responsePropertyPath", ".PropertyPath")
  ] });
  if (n === "CustomEvent") return /* @__PURE__ */ d(G, { children: o("Event Name", "eventName", "Custom event name") });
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
  return i[n] ? o(...i[n]) : n === "UpdateCase" ? /* @__PURE__ */ y(G, { children: [
    o("Target Case", "targetCase", 'Case ID or "all children"'),
    o("Property to Update", "updateProperty", "e.g. .pyUrgencyWork")
  ] }) : null;
}
function Gr({ connector: e, shapes: t, onChange: n }) {
  const r = t == null ? void 0 : t.find((i) => i.id === e.fromShapeId), o = (r == null ? void 0 : r.type) === "Assignment" || (r == null ? void 0 : r.type) === "Approval", s = (i) => (a) => n(i, a);
  return /* @__PURE__ */ y(G, { children: [
    /* @__PURE__ */ d(P, { label: "Label", children: /* @__PURE__ */ d(K, { value: e.label, placeholder: 'e.g. "Approved", "Rejected"', onChange: s("label") }) }),
    o && /* @__PURE__ */ y("div", { style: v.section, children: [
      /* @__PURE__ */ d("div", { style: v.sectionTitle, children: "⚡ Flow Action" }),
      /* @__PURE__ */ d(P, { label: "Flow Action Name", hint: "Name of the action button (e.g. Submit, Approve)", children: /* @__PURE__ */ d(K, { value: e.flowActionName, placeholder: "e.g. Submit", onChange: s("flowActionName") }) }),
      /* @__PURE__ */ d(P, { label: "Likelihood (%)", hint: "Expected % of users choosing this path", children: /* @__PURE__ */ d(K, { value: e.likelihood, placeholder: "50", type: "number", onChange: s("likelihood") }) })
    ] }),
    !o && /* @__PURE__ */ y("div", { style: v.section, children: [
      /* @__PURE__ */ d("div", { style: v.sectionTitle, children: "🔀 Condition" }),
      /* @__PURE__ */ d(P, { label: "Condition Type", children: /* @__PURE__ */ d(V, { value: e.conditionType, onChange: s("conditionType"), options: [
        { value: "ALWAYS", label: "Always (unconditional)" },
        { value: "WHEN", label: "When Rule" },
        { value: "RESULT", label: "Result value match" },
        { value: "ELSE", label: "Otherwise (else)" }
      ] }) }),
      (e.conditionType === "WHEN" || !e.conditionType && e.condition) && /* @__PURE__ */ d(P, { label: "When Rule", children: /* @__PURE__ */ d(K, { value: e.whenRule || e.condition, placeholder: "When rule name", onChange: s("whenRule") }) }),
      /* @__PURE__ */ d(P, { label: "", children: /* @__PURE__ */ d(Jr, { label: "Default branch", checked: e.isDefault, onChange: s("isDefault") }) })
    ] })
  ] });
}
function Xr({ flowActions: e, onUpdateFlowActions: t }) {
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
  return /* @__PURE__ */ y("div", { style: v.section, children: [
    /* @__PURE__ */ d("div", { style: v.sectionTitle, children: "⚡ Flow Actions" }),
    /* @__PURE__ */ d("div", { style: v.hint, children: "Define actions available on Assignment connectors" }),
    n.map((i, a) => /* @__PURE__ */ y("div", { style: { marginTop: "0.5rem", padding: "0.5rem", background: "#0f172a", borderRadius: "0.375rem", border: "1px solid #334155" }, children: [
      /* @__PURE__ */ y("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }, children: [
        /* @__PURE__ */ y("span", { style: { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 600 }, children: [
          "Action #",
          a + 1
        ] }),
        /* @__PURE__ */ d("button", { style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.7rem" }, onClick: () => s(a), children: "✕ Remove" })
      ] }),
      /* @__PURE__ */ d(P, { label: "Name", children: /* @__PURE__ */ d(K, { value: i.actionName, placeholder: "Submit", onChange: (f) => o(a, "actionName", f) }) }),
      /* @__PURE__ */ d(P, { label: "Type", children: /* @__PURE__ */ d(V, { value: i.actionType, onChange: (f) => o(a, "actionType", f), options: [
        { value: "CONNECTOR", label: "Connector (advances flow)" },
        { value: "LOCAL", label: "Local (no advance)" }
      ] }) }),
      /* @__PURE__ */ d(P, { label: "View / Section", hint: "Form displayed for this action", children: /* @__PURE__ */ d(K, { value: i.viewId, placeholder: "Section rule name", onChange: (f) => o(a, "viewId", f) }) }),
      /* @__PURE__ */ d(P, { label: "Style", children: /* @__PURE__ */ d(V, { value: i.style, onChange: (f) => o(a, "style", f), options: [
        { value: "PRIMARY", label: "Primary" },
        { value: "SECONDARY", label: "Secondary" },
        { value: "DANGER", label: "Danger" },
        { value: "LINK", label: "Link" }
      ] }) }),
      /* @__PURE__ */ d(P, { label: "Validate Rule", children: /* @__PURE__ */ d(K, { value: i.validateRule, placeholder: "Validate rule name", onChange: (f) => o(a, "validateRule", f) }) }),
      /* @__PURE__ */ d(P, { label: "Confirm Message", children: /* @__PURE__ */ d(K, { value: i.confirmMessage, placeholder: "Are you sure?", onChange: (f) => o(a, "confirmMessage", f) }) })
    ] }, a)),
    /* @__PURE__ */ d("button", { style: { ...v.deleteBtn, background: "#1e3a5f", borderColor: "#2563eb", color: "#60a5fa", marginTop: "0.5rem" }, onClick: r, children: "+ Add Flow Action" })
  ] });
}
function Qr({ shape: e, connector: t, shapes: n, validationErrors: r, flowActions: o, onUpdateShape: s, onUpdateConnector: i, onDeleteShape: a, onUpdateFlowActions: f }) {
  var E, C;
  if (t) {
    const p = (g, m) => i == null ? void 0 : i(t.id, { [g]: m });
    return /* @__PURE__ */ y("div", { style: v.panel, children: [
      /* @__PURE__ */ d("div", { style: v.title, children: "🔗 Connector Properties" }),
      /* @__PURE__ */ y("div", { style: v.group, children: [
        /* @__PURE__ */ d("div", { style: v.label, children: "From → To" }),
        /* @__PURE__ */ y("div", { style: { color: "#e2e8f0", fontSize: "0.8rem" }, children: [
          ((E = n == null ? void 0 : n.find((g) => g.id === t.fromShapeId)) == null ? void 0 : E.name) || t.fromShapeId,
          " → ",
          ((C = n == null ? void 0 : n.find((g) => g.id === t.toShapeId)) == null ? void 0 : C.name) || t.toShapeId
        ] })
      ] }),
      /* @__PURE__ */ d(Gr, { connector: t, shapes: n, onChange: p }),
      /* @__PURE__ */ d("button", { style: v.deleteBtn, onClick: () => a == null ? void 0 : a(t.id), children: "🗑 Delete Connector" })
    ] });
  }
  if (!e)
    return /* @__PURE__ */ y("div", { style: v.panel, children: [
      /* @__PURE__ */ d("div", { style: v.title, children: "Properties" }),
      /* @__PURE__ */ d("p", { style: v.empty, children: "Chọn một Shape hoặc Connector trên canvas để xem thuộc tính." }),
      /* @__PURE__ */ d(Xr, { flowActions: o, onUpdateFlowActions: f })
    ] });
  const l = Qe.find((p) => p.type === e.type), u = (r || []).filter((p) => p.shapeId === e.id), h = (p, g) => s == null ? void 0 : s(e.id, { [p]: g });
  return /* @__PURE__ */ y("div", { style: v.panel, children: [
    /* @__PURE__ */ y("div", { style: v.title, children: [
      /* @__PURE__ */ d("span", { style: { color: (l == null ? void 0 : l.color) || "#fff" }, children: l == null ? void 0 : l.icon }),
      " ",
      (l == null ? void 0 : l.label) || e.type,
      " Properties"
    ] }),
    /* @__PURE__ */ d(P, { label: "Name", children: /* @__PURE__ */ d(K, { value: e.name, onChange: (p) => h("name", p) }) }),
    /* @__PURE__ */ y("div", { style: v.group, children: [
      /* @__PURE__ */ d("div", { style: v.label, children: "Type" }),
      /* @__PURE__ */ d("div", { style: { ...v.badge, background: ((l == null ? void 0 : l.color) || "#64748b") + "20", color: (l == null ? void 0 : l.color) || "#64748b" }, children: (l == null ? void 0 : l.label) || e.type })
    ] }),
    /* @__PURE__ */ y("div", { style: v.group, children: [
      /* @__PURE__ */ d("div", { style: v.label, children: "Position" }),
      /* @__PURE__ */ y("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ d("input", { style: { ...v.input, width: "50%" }, type: "number", value: e.x || 0, onChange: (p) => h("x", Number(p.target.value)) }),
        /* @__PURE__ */ d("input", { style: { ...v.input, width: "50%" }, type: "number", value: e.y || 0, onChange: (p) => h("y", Number(p.target.value)) })
      ] })
    ] }),
    /* @__PURE__ */ d(Yr, { shape: e, onChange: h }),
    u.length > 0 && /* @__PURE__ */ y("div", { style: v.group, children: [
      /* @__PURE__ */ d("div", { style: { ...v.label, color: "#f87171" }, children: "Validation Errors" }),
      /* @__PURE__ */ d("ul", { style: v.errList, children: u.map((p, g) => /* @__PURE__ */ y("li", { style: v.errItem, children: [
        "⚠ ",
        p.message
      ] }, g)) })
    ] }),
    /* @__PURE__ */ d("button", { style: v.deleteBtn, onClick: () => a == null ? void 0 : a(e.id), children: "🗑 Delete Shape" })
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
function Zr(e, t) {
  const n = [], r = e.filter((s) => s.type === "Start"), o = e.filter((s) => s.type === "End");
  return r.length === 0 && n.push({ shapeId: null, message: "Flow must have exactly 1 Start shape" }), r.length > 1 && r.forEach((s) => n.push({ shapeId: s.id, message: "Only 1 Start shape allowed" })), o.length === 0 && n.push({ shapeId: null, message: "Flow must have at least 1 End shape" }), e.forEach((s) => {
    s.type !== "Start" && s.type !== "Annotation" && !t.some((i) => i.toShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no incoming connector` }), s.type !== "End" && s.type !== "Annotation" && s.type !== "Swimlane" && !t.some((i) => i.fromShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no outgoing connector` });
  }), n;
}
function eo(e, t, n, r) {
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
function to() {
  const { id: e } = nn(), t = vt(), n = e === "new", r = typeof URLSearchParams < "u" ? new URLSearchParams(typeof window < "u" ? window.location.search : "") : null, o = (r == null ? void 0 : r.get("processName")) || "", [s, i] = _(n ? o || "New Flow" : ""), [a, f] = _([]), [l, u] = _([]), [h, E] = _([]), [C, p] = _(null), [g, m] = _(1), [A, B] = _(!n), [N, I] = _(null), [L, j] = _(!1), [k, te] = _([]);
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
      i((R == null ? void 0 : R.name) || e), f((R == null ? void 0 : R.shapes) || []), u((R == null ? void 0 : R.connectors) || []), E((R == null ? void 0 : R.flowActions) || []);
    }).catch((w) => I(w.message)).finally(() => B(!1));
  }, [e, n]), we(() => {
    a.length > 0 ? te(Zr(a, l)) : te([]);
  }, [a, l]);
  const ne = se((w) => f((R) => [...R, w]), []), ae = se((w, R) => {
    f((T) => T.map((O) => O.id === w ? { ...O, ...R } : O));
  }, []), de = se((w) => f(w), []), re = se((w, R) => {
    u((T) => T.map((O) => O.id === w ? { ...O, ...R } : O));
  }, []), J = se((w) => {
    if (w != null && w.startsWith("conn_")) {
      u((R) => R.filter((T) => T.id !== w)), C === w && p(null);
      return;
    }
    f((R) => R.filter((T) => T.id !== w)), u((R) => R.filter((T) => T.fromShapeId !== w && T.toShapeId !== w)), C === w && p(null);
  }, [C]), Y = se((w) => u((R) => [...R, w]), []), fe = async () => {
    var R;
    const w = eo(s, a, l, h);
    try {
      if (n) {
        const T = await Se.create(w);
        j(!0), setTimeout(() => j(!1), 2e3);
        const O = (R = T.data) == null ? void 0 : R.id;
        O && t(`/studio/flows/${O}`, { replace: !0 });
      } else
        await Se.update(e, w), j(!0), setTimeout(() => j(!1), 2e3);
    } catch (T) {
      I(T.message);
    }
  }, F = a.find((w) => w.id === C), b = l.find((w) => w.id === C), x = k.length;
  return A ? /* @__PURE__ */ d("div", { style: M.loading, children: "Đang tải Flow..." }) : N && !a.length ? /* @__PURE__ */ y("div", { style: M.err, children: [
    "Lỗi: ",
    N
  ] }) : /* @__PURE__ */ y("div", { style: M.page, children: [
    /* @__PURE__ */ y("div", { style: M.header, children: [
      /* @__PURE__ */ y("div", { style: M.titleArea, children: [
        /* @__PURE__ */ d("span", { style: { fontSize: "1.2rem" }, children: "🔀" }),
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ d(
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
            x > 0 && /* @__PURE__ */ y("span", { style: M.errCount, children: [
              " · ",
              x,
              " errors"
            ] })
          ] })
        ] }),
        L && /* @__PURE__ */ d("span", { style: M.saved, children: "✓ Saved" })
      ] }),
      /* @__PURE__ */ y("div", { style: M.actions, children: [
        /* @__PURE__ */ d("button", { style: { ...M.btn, ...M.backBtn }, onClick: () => t("/studio/flows"), children: "← Back" }),
        /* @__PURE__ */ d("button", { style: { ...M.btn, ...M.saveBtn }, onClick: fe, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ y("div", { style: M.body, children: [
      /* @__PURE__ */ d(Wr, {}),
      /* @__PURE__ */ d(
        Kr,
        {
          shapes: a,
          connectors: l,
          validationErrors: k,
          selectedId: C,
          onSelectShape: p,
          onUpdateShape: ae,
          onUpdateShapes: de,
          onAddShape: ne,
          onAddConnector: Y,
          onDeleteShape: J,
          zoom: g,
          onZoomChange: m
        }
      ),
      /* @__PURE__ */ d(
        Qr,
        {
          shape: F,
          connector: b,
          shapes: a,
          validationErrors: k,
          flowActions: h,
          onUpdateShape: ae,
          onUpdateConnector: re,
          onDeleteShape: J,
          onUpdateFlowActions: E
        }
      )
    ] })
  ] });
}
const no = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: to
}, Symbol.toStringTag, { value: "Module" })), Rt = () => typeof window < "u" && window.__BPM_SHELL__, Et = { RUNNING: "#22c55e", COMPLETED: "#6366f1", FAILED: "#ef4444", SUSPENDED: "#f59e0b" }, oe = {
  page: { padding: "2rem", minHeight: "100%" },
  title: { color: "var(--text-primary, #f1f5f9)", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  card: { background: "var(--bg-surface, #1e293b)", border: "1px solid var(--border-light, #334155)", borderRadius: "0.75rem", padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  name: { color: "var(--text-primary, #f1f5f9)", fontWeight: 600 },
  meta: { color: "var(--text-muted, #64748b)", fontSize: "0.8rem", marginTop: "0.2rem" },
  muted: { color: "var(--text-muted, #64748b)" },
  err: { color: "var(--error, #f87171)" }
};
function ro() {
  const [e, t] = _([]), [n, r] = _(!0), [o, s] = _(null);
  return we(() => {
    var i;
    return (i = Rt()) == null || i.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows", path: "/studio/flows" },
      { label: "Instances" }
    ]), Se.listInstances().then((a) => {
      var f;
      return t(((f = a.data) == null ? void 0 : f.content) || a.data || []);
    }).catch((a) => s(a.message)).finally(() => r(!1)), () => {
      var a;
      return (a = Rt()) == null ? void 0 : a.clearBreadcrumb();
    };
  }, []), /* @__PURE__ */ y("div", { style: oe.page, children: [
    /* @__PURE__ */ d("h1", { style: oe.title, children: "🔄 Flow Instances" }),
    n && /* @__PURE__ */ d("p", { style: oe.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ y("p", { style: oe.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ y("div", { children: [
      e.map((i) => /* @__PURE__ */ y("div", { style: oe.card, children: [
        /* @__PURE__ */ y("div", { children: [
          /* @__PURE__ */ d("div", { style: oe.name, children: i.id }),
          /* @__PURE__ */ y("div", { style: oe.meta, children: [
            i.flowId || i.flowName,
            " · ",
            i.currentStep || "N/A"
          ] })
        ] }),
        /* @__PURE__ */ d("span", { style: { padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700, background: `${Et[i.status] || "#64748b"}20`, color: Et[i.status] || "#64748b" }, children: i.status })
      ] }, i.id)),
      !n && e.length === 0 && /* @__PURE__ */ d("p", { style: oe.muted, children: "Chưa có instance nào." })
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
  an as routes
};
