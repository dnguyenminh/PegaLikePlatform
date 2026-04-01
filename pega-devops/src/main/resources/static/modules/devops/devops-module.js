var Xt = (t) => {
  throw TypeError(t);
};
var yt = (t, e, r) => e.has(t) || Xt("Cannot " + r);
var b = (t, e, r) => (yt(t, e, "read from private field"), r ? r.call(t) : e.get(t)), T = (t, e, r) => e.has(t) ? Xt("Cannot add the same private member more than once") : e instanceof WeakSet ? e.add(t) : e.set(t, r), x = (t, e, r, n) => (yt(t, e, "write to private field"), n ? n.call(t, r) : e.set(t, r), r), _ = (t, e, r) => (yt(t, e, "access private method"), r);
import { jsx as l, jsxs as g, Fragment as sn } from "react/jsx-runtime";
import * as D from "react";
import { lazy as Se, Suspense as on, useState as P, useEffect as Me, useCallback as Tr } from "react";
import { Routes as an, Route as ln, useNavigate as Ut, useParams as cn, useSearchParams as dn } from "react-router-dom";
const un = Se(() => Promise.resolve().then(() => Ys)), fn = Se(() => Promise.resolve().then(() => ti)), hn = Se(() => Promise.resolve().then(() => ni)), pn = Se(() => Promise.resolve().then(() => ii)), mn = Se(() => Promise.resolve().then(() => ai)), bn = Se(() => Promise.resolve().then(() => ci)), yn = Se(() => Promise.resolve().then(() => ui)), gn = Se(() => Promise.resolve().then(() => Yi)), Sn = [
  { path: "/", element: /* @__PURE__ */ l(un, {}) },
  { path: "/export", element: /* @__PURE__ */ l(fn, {}) },
  { path: "/guardrails", element: /* @__PURE__ */ l(hn, {}) },
  { path: "/rulesets", element: /* @__PURE__ */ l(pn, {}) },
  { path: "/applications", element: /* @__PURE__ */ l(mn, {}) },
  { path: "/products", element: /* @__PURE__ */ l(bn, {}) },
  { path: "/patches", element: /* @__PURE__ */ l(yn, {}) },
  { path: "/validation/:className/:ruleName", element: /* @__PURE__ */ l(gn, {}) }
], so = [
  { label: "DevOps", path: "/studio/devops", icon: "🚀" },
  { label: "Ruleset Manager", path: "/studio/devops/rulesets", icon: "📦" },
  { label: "Applications", path: "/studio/devops/applications", icon: "🏗️" },
  { label: "Product Packages", path: "/studio/devops/products", icon: "📋" },
  { label: "Patch Manager", path: "/studio/devops/patches", icon: "🩹" },
  { label: "Validation Rules", path: "/studio/devops/validation", icon: "✅" }
];
function io() {
  return /* @__PURE__ */ l(on, { fallback: /* @__PURE__ */ l("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Loading DevOps..." }), children: /* @__PURE__ */ l(an, { children: Sn.map((t) => /* @__PURE__ */ l(ln, { path: t.path, element: t.element }, t.path)) }) });
}
function Nr(t, e) {
  return function() {
    return t.apply(e, arguments);
  };
}
const { toString: Rn } = Object.prototype, { getPrototypeOf: Mt } = Object, { iterator: ct, toStringTag: kr } = Symbol, dt = /* @__PURE__ */ ((t) => (e) => {
  const r = Rn.call(e);
  return t[r] || (t[r] = r.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), te = (t) => (t = t.toLowerCase(), (e) => dt(e) === t), ut = (t) => (e) => typeof e === t, { isArray: ze } = Array, Ue = ut("undefined");
function Je(t) {
  return t !== null && !Ue(t) && t.constructor !== null && !Ue(t.constructor) && W(t.constructor.isBuffer) && t.constructor.isBuffer(t);
}
const _r = te("ArrayBuffer");
function vn(t) {
  let e;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? e = ArrayBuffer.isView(t) : e = t && t.buffer && _r(t.buffer), e;
}
const wn = ut("string"), W = ut("function"), Lr = ut("number"), Ke = (t) => t !== null && typeof t == "object", En = (t) => t === !0 || t === !1, rt = (t) => {
  if (dt(t) !== "object")
    return !1;
  const e = Mt(t);
  return (e === null || e === Object.prototype || Object.getPrototypeOf(e) === null) && !(kr in t) && !(ct in t);
}, On = (t) => {
  if (!Ke(t) || Je(t))
    return !1;
  try {
    return Object.keys(t).length === 0 && Object.getPrototypeOf(t) === Object.prototype;
  } catch {
    return !1;
  }
}, xn = te("Date"), Cn = te("File"), An = (t) => !!(t && typeof t.uri < "u"), Pn = (t) => t && typeof t.getParts < "u", Tn = te("Blob"), Nn = te("FileList"), kn = (t) => Ke(t) && W(t.pipe);
function _n() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Zt = _n(), Yt = typeof Zt.FormData < "u" ? Zt.FormData : void 0, Ln = (t) => {
  let e;
  return t && (Yt && t instanceof Yt || W(t.append) && ((e = dt(t)) === "formdata" || // detect form-data instance
  e === "object" && W(t.toString) && t.toString() === "[object FormData]"));
}, In = te("URLSearchParams"), [Fn, Bn, jn, Dn] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(te), Un = (t) => t.trim ? t.trim() : t.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Qe(t, e, { allOwnKeys: r = !1 } = {}) {
  if (t === null || typeof t > "u")
    return;
  let n, s;
  if (typeof t != "object" && (t = [t]), ze(t))
    for (n = 0, s = t.length; n < s; n++)
      e.call(null, t[n], n, t);
  else {
    if (Je(t))
      return;
    const o = r ? Object.getOwnPropertyNames(t) : Object.keys(t), i = o.length;
    let a;
    for (n = 0; n < i; n++)
      a = o[n], e.call(null, t[a], a, t);
  }
}
function Ir(t, e) {
  if (Je(t))
    return null;
  e = e.toLowerCase();
  const r = Object.keys(t);
  let n = r.length, s;
  for (; n-- > 0; )
    if (s = r[n], e === s.toLowerCase())
      return s;
  return null;
}
const Ee = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Fr = (t) => !Ue(t) && t !== Ee;
function Et() {
  const { caseless: t, skipUndefined: e } = Fr(this) && this || {}, r = {}, n = (s, o) => {
    if (o === "__proto__" || o === "constructor" || o === "prototype")
      return;
    const i = t && Ir(r, o) || o;
    rt(r[i]) && rt(s) ? r[i] = Et(r[i], s) : rt(s) ? r[i] = Et({}, s) : ze(s) ? r[i] = s.slice() : (!e || !Ue(s)) && (r[i] = s);
  };
  for (let s = 0, o = arguments.length; s < o; s++)
    arguments[s] && Qe(arguments[s], n);
  return r;
}
const Mn = (t, e, r, { allOwnKeys: n } = {}) => (Qe(
  e,
  (s, o) => {
    r && W(s) ? Object.defineProperty(t, o, {
      value: Nr(s, r),
      writable: !0,
      enumerable: !0,
      configurable: !0
    }) : Object.defineProperty(t, o, {
      value: s,
      writable: !0,
      enumerable: !0,
      configurable: !0
    });
  },
  { allOwnKeys: n }
), t), zn = (t) => (t.charCodeAt(0) === 65279 && (t = t.slice(1)), t), $n = (t, e, r, n) => {
  t.prototype = Object.create(e.prototype, n), Object.defineProperty(t.prototype, "constructor", {
    value: t,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(t, "super", {
    value: e.prototype
  }), r && Object.assign(t.prototype, r);
}, Vn = (t, e, r, n) => {
  let s, o, i;
  const a = {};
  if (e = e || {}, t == null) return e;
  do {
    for (s = Object.getOwnPropertyNames(t), o = s.length; o-- > 0; )
      i = s[o], (!n || n(i, t, e)) && !a[i] && (e[i] = t[i], a[i] = !0);
    t = r !== !1 && Mt(t);
  } while (t && (!r || r(t, e)) && t !== Object.prototype);
  return e;
}, qn = (t, e, r) => {
  t = String(t), (r === void 0 || r > t.length) && (r = t.length), r -= e.length;
  const n = t.indexOf(e, r);
  return n !== -1 && n === r;
}, Hn = (t) => {
  if (!t) return null;
  if (ze(t)) return t;
  let e = t.length;
  if (!Lr(e)) return null;
  const r = new Array(e);
  for (; e-- > 0; )
    r[e] = t[e];
  return r;
}, Wn = /* @__PURE__ */ ((t) => (e) => t && e instanceof t)(typeof Uint8Array < "u" && Mt(Uint8Array)), Jn = (t, e) => {
  const n = (t && t[ct]).call(t);
  let s;
  for (; (s = n.next()) && !s.done; ) {
    const o = s.value;
    e.call(t, o[0], o[1]);
  }
}, Kn = (t, e) => {
  let r;
  const n = [];
  for (; (r = t.exec(e)) !== null; )
    n.push(r);
  return n;
}, Qn = te("HTMLFormElement"), Gn = (t) => t.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(r, n, s) {
  return n.toUpperCase() + s;
}), er = (({ hasOwnProperty: t }) => (e, r) => t.call(e, r))(Object.prototype), Xn = te("RegExp"), Br = (t, e) => {
  const r = Object.getOwnPropertyDescriptors(t), n = {};
  Qe(r, (s, o) => {
    let i;
    (i = e(s, o, t)) !== !1 && (n[o] = i || s);
  }), Object.defineProperties(t, n);
}, Zn = (t) => {
  Br(t, (e, r) => {
    if (W(t) && ["arguments", "caller", "callee"].indexOf(r) !== -1)
      return !1;
    const n = t[r];
    if (W(n)) {
      if (e.enumerable = !1, "writable" in e) {
        e.writable = !1;
        return;
      }
      e.set || (e.set = () => {
        throw Error("Can not rewrite read-only method '" + r + "'");
      });
    }
  });
}, Yn = (t, e) => {
  const r = {}, n = (s) => {
    s.forEach((o) => {
      r[o] = !0;
    });
  };
  return ze(t) ? n(t) : n(String(t).split(e)), r;
}, es = () => {
}, ts = (t, e) => t != null && Number.isFinite(t = +t) ? t : e;
function rs(t) {
  return !!(t && W(t.append) && t[kr] === "FormData" && t[ct]);
}
const ns = (t) => {
  const e = new Array(10), r = (n, s) => {
    if (Ke(n)) {
      if (e.indexOf(n) >= 0)
        return;
      if (Je(n))
        return n;
      if (!("toJSON" in n)) {
        e[s] = n;
        const o = ze(n) ? [] : {};
        return Qe(n, (i, a) => {
          const h = r(i, s + 1);
          !Ue(h) && (o[a] = h);
        }), e[s] = void 0, o;
      }
    }
    return n;
  };
  return r(t, 0);
}, ss = te("AsyncFunction"), is = (t) => t && (Ke(t) || W(t)) && W(t.then) && W(t.catch), jr = ((t, e) => t ? setImmediate : e ? ((r, n) => (Ee.addEventListener(
  "message",
  ({ source: s, data: o }) => {
    s === Ee && o === r && n.length && n.shift()();
  },
  !1
), (s) => {
  n.push(s), Ee.postMessage(r, "*");
}))(`axios@${Math.random()}`, []) : (r) => setTimeout(r))(typeof setImmediate == "function", W(Ee.postMessage)), os = typeof queueMicrotask < "u" ? queueMicrotask.bind(Ee) : typeof process < "u" && process.nextTick || jr, as = (t) => t != null && W(t[ct]), d = {
  isArray: ze,
  isArrayBuffer: _r,
  isBuffer: Je,
  isFormData: Ln,
  isArrayBufferView: vn,
  isString: wn,
  isNumber: Lr,
  isBoolean: En,
  isObject: Ke,
  isPlainObject: rt,
  isEmptyObject: On,
  isReadableStream: Fn,
  isRequest: Bn,
  isResponse: jn,
  isHeaders: Dn,
  isUndefined: Ue,
  isDate: xn,
  isFile: Cn,
  isReactNativeBlob: An,
  isReactNative: Pn,
  isBlob: Tn,
  isRegExp: Xn,
  isFunction: W,
  isStream: kn,
  isURLSearchParams: In,
  isTypedArray: Wn,
  isFileList: Nn,
  forEach: Qe,
  merge: Et,
  extend: Mn,
  trim: Un,
  stripBOM: zn,
  inherits: $n,
  toFlatObject: Vn,
  kindOf: dt,
  kindOfTest: te,
  endsWith: qn,
  toArray: Hn,
  forEachEntry: Jn,
  matchAll: Kn,
  isHTMLForm: Qn,
  hasOwnProperty: er,
  hasOwnProp: er,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: Br,
  freezeMethods: Zn,
  toObjectSet: Yn,
  toCamelCase: Gn,
  noop: es,
  toFiniteNumber: ts,
  findKey: Ir,
  global: Ee,
  isContextDefined: Fr,
  isSpecCompliantForm: rs,
  toJSONObject: ns,
  isAsyncFn: ss,
  isThenable: is,
  setImmediate: jr,
  asap: os,
  isIterable: as
};
let E = class Dr extends Error {
  static from(e, r, n, s, o, i) {
    const a = new Dr(e.message, r || e.code, n, s, o);
    return a.cause = e, a.name = e.name, e.status != null && a.status == null && (a.status = e.status), i && Object.assign(a, i), a;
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
  constructor(e, r, n, s, o) {
    super(e), Object.defineProperty(this, "message", {
      value: e,
      enumerable: !0,
      writable: !0,
      configurable: !0
    }), this.name = "AxiosError", this.isAxiosError = !0, r && (this.code = r), n && (this.config = n), s && (this.request = s), o && (this.response = o, this.status = o.status);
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
E.ERR_BAD_OPTION_VALUE = "ERR_BAD_OPTION_VALUE";
E.ERR_BAD_OPTION = "ERR_BAD_OPTION";
E.ECONNABORTED = "ECONNABORTED";
E.ETIMEDOUT = "ETIMEDOUT";
E.ERR_NETWORK = "ERR_NETWORK";
E.ERR_FR_TOO_MANY_REDIRECTS = "ERR_FR_TOO_MANY_REDIRECTS";
E.ERR_DEPRECATED = "ERR_DEPRECATED";
E.ERR_BAD_RESPONSE = "ERR_BAD_RESPONSE";
E.ERR_BAD_REQUEST = "ERR_BAD_REQUEST";
E.ERR_CANCELED = "ERR_CANCELED";
E.ERR_NOT_SUPPORT = "ERR_NOT_SUPPORT";
E.ERR_INVALID_URL = "ERR_INVALID_URL";
const ls = null;
function Ot(t) {
  return d.isPlainObject(t) || d.isArray(t);
}
function Ur(t) {
  return d.endsWith(t, "[]") ? t.slice(0, -2) : t;
}
function gt(t, e, r) {
  return t ? t.concat(e).map(function(s, o) {
    return s = Ur(s), !r && o ? "[" + s + "]" : s;
  }).join(r ? "." : "") : e;
}
function cs(t) {
  return d.isArray(t) && !t.some(Ot);
}
const ds = d.toFlatObject(d, {}, null, function(e) {
  return /^is[A-Z]/.test(e);
});
function ft(t, e, r) {
  if (!d.isObject(t))
    throw new TypeError("target must be an object");
  e = e || new FormData(), r = d.toFlatObject(
    r,
    {
      metaTokens: !0,
      dots: !1,
      indexes: !1
    },
    !1,
    function(f, u) {
      return !d.isUndefined(u[f]);
    }
  );
  const n = r.metaTokens, s = r.visitor || c, o = r.dots, i = r.indexes, h = (r.Blob || typeof Blob < "u" && Blob) && d.isSpecCompliantForm(e);
  if (!d.isFunction(s))
    throw new TypeError("visitor must be a function");
  function p(y) {
    if (y === null) return "";
    if (d.isDate(y))
      return y.toISOString();
    if (d.isBoolean(y))
      return y.toString();
    if (!h && d.isBlob(y))
      throw new E("Blob is not supported. Use a Buffer instead.");
    return d.isArrayBuffer(y) || d.isTypedArray(y) ? h && typeof Blob == "function" ? new Blob([y]) : Buffer.from(y) : y;
  }
  function c(y, f, u) {
    let w = y;
    if (d.isReactNative(e) && d.isReactNativeBlob(y))
      return e.append(gt(u, f, o), p(y)), !1;
    if (y && !u && typeof y == "object") {
      if (d.endsWith(f, "{}"))
        f = n ? f : f.slice(0, -2), y = JSON.stringify(y);
      else if (d.isArray(y) && cs(y) || (d.isFileList(y) || d.endsWith(f, "[]")) && (w = d.toArray(y)))
        return f = Ur(f), w.forEach(function(S, O) {
          !(d.isUndefined(S) || S === null) && e.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? gt([f], O, o) : i === null ? f : f + "[]",
            p(S)
          );
        }), !1;
    }
    return Ot(y) ? !0 : (e.append(gt(u, f, o), p(y)), !1);
  }
  const m = [], v = Object.assign(ds, {
    defaultVisitor: c,
    convertValue: p,
    isVisitable: Ot
  });
  function R(y, f) {
    if (!d.isUndefined(y)) {
      if (m.indexOf(y) !== -1)
        throw Error("Circular reference detected in " + f.join("."));
      m.push(y), d.forEach(y, function(w, C) {
        (!(d.isUndefined(w) || w === null) && s.call(e, w, d.isString(C) ? C.trim() : C, f, v)) === !0 && R(w, f ? f.concat(C) : [C]);
      }), m.pop();
    }
  }
  if (!d.isObject(t))
    throw new TypeError("data must be an object");
  return R(t), e;
}
function tr(t) {
  const e = {
    "!": "%21",
    "'": "%27",
    "(": "%28",
    ")": "%29",
    "~": "%7E",
    "%20": "+",
    "%00": "\0"
  };
  return encodeURIComponent(t).replace(/[!'()~]|%20|%00/g, function(n) {
    return e[n];
  });
}
function zt(t, e) {
  this._pairs = [], t && ft(t, this, e);
}
const Mr = zt.prototype;
Mr.append = function(e, r) {
  this._pairs.push([e, r]);
};
Mr.toString = function(e) {
  const r = e ? function(n) {
    return e.call(this, n, tr);
  } : tr;
  return this._pairs.map(function(s) {
    return r(s[0]) + "=" + r(s[1]);
  }, "").join("&");
};
function us(t) {
  return encodeURIComponent(t).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function zr(t, e, r) {
  if (!e)
    return t;
  const n = r && r.encode || us, s = d.isFunction(r) ? {
    serialize: r
  } : r, o = s && s.serialize;
  let i;
  if (o ? i = o(e, s) : i = d.isURLSearchParams(e) ? e.toString() : new zt(e, s).toString(n), i) {
    const a = t.indexOf("#");
    a !== -1 && (t = t.slice(0, a)), t += (t.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return t;
}
class rr {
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
  use(e, r, n) {
    return this.handlers.push({
      fulfilled: e,
      rejected: r,
      synchronous: n ? n.synchronous : !1,
      runWhen: n ? n.runWhen : null
    }), this.handlers.length - 1;
  }
  /**
   * Remove an interceptor from the stack
   *
   * @param {Number} id The ID that was returned by `use`
   *
   * @returns {void}
   */
  eject(e) {
    this.handlers[e] && (this.handlers[e] = null);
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
  forEach(e) {
    d.forEach(this.handlers, function(n) {
      n !== null && e(n);
    });
  }
}
const $t = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, fs = typeof URLSearchParams < "u" ? URLSearchParams : zt, hs = typeof FormData < "u" ? FormData : null, ps = typeof Blob < "u" ? Blob : null, ms = {
  isBrowser: !0,
  classes: {
    URLSearchParams: fs,
    FormData: hs,
    Blob: ps
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Vt = typeof window < "u" && typeof document < "u", xt = typeof navigator == "object" && navigator || void 0, bs = Vt && (!xt || ["ReactNative", "NativeScript", "NS"].indexOf(xt.product) < 0), ys = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", gs = Vt && window.location.href || "http://localhost", Ss = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Vt,
  hasStandardBrowserEnv: bs,
  hasStandardBrowserWebWorkerEnv: ys,
  navigator: xt,
  origin: gs
}, Symbol.toStringTag, { value: "Module" })), U = {
  ...Ss,
  ...ms
};
function Rs(t, e) {
  return ft(t, new U.classes.URLSearchParams(), {
    visitor: function(r, n, s, o) {
      return U.isNode && d.isBuffer(r) ? (this.append(n, r.toString("base64")), !1) : o.defaultVisitor.apply(this, arguments);
    },
    ...e
  });
}
function vs(t) {
  return d.matchAll(/\w+|\[(\w*)]/g, t).map((e) => e[0] === "[]" ? "" : e[1] || e[0]);
}
function ws(t) {
  const e = {}, r = Object.keys(t);
  let n;
  const s = r.length;
  let o;
  for (n = 0; n < s; n++)
    o = r[n], e[o] = t[o];
  return e;
}
function $r(t) {
  function e(r, n, s, o) {
    let i = r[o++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), h = o >= r.length;
    return i = !i && d.isArray(s) ? s.length : i, h ? (d.hasOwnProp(s, i) ? s[i] = [s[i], n] : s[i] = n, !a) : ((!s[i] || !d.isObject(s[i])) && (s[i] = []), e(r, n, s[i], o) && d.isArray(s[i]) && (s[i] = ws(s[i])), !a);
  }
  if (d.isFormData(t) && d.isFunction(t.entries)) {
    const r = {};
    return d.forEachEntry(t, (n, s) => {
      e(vs(n), s, r, 0);
    }), r;
  }
  return null;
}
function Es(t, e, r) {
  if (d.isString(t))
    try {
      return (e || JSON.parse)(t), d.trim(t);
    } catch (n) {
      if (n.name !== "SyntaxError")
        throw n;
    }
  return (r || JSON.stringify)(t);
}
const Ge = {
  transitional: $t,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(e, r) {
      const n = r.getContentType() || "", s = n.indexOf("application/json") > -1, o = d.isObject(e);
      if (o && d.isHTMLForm(e) && (e = new FormData(e)), d.isFormData(e))
        return s ? JSON.stringify($r(e)) : e;
      if (d.isArrayBuffer(e) || d.isBuffer(e) || d.isStream(e) || d.isFile(e) || d.isBlob(e) || d.isReadableStream(e))
        return e;
      if (d.isArrayBufferView(e))
        return e.buffer;
      if (d.isURLSearchParams(e))
        return r.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), e.toString();
      let a;
      if (o) {
        if (n.indexOf("application/x-www-form-urlencoded") > -1)
          return Rs(e, this.formSerializer).toString();
        if ((a = d.isFileList(e)) || n.indexOf("multipart/form-data") > -1) {
          const h = this.env && this.env.FormData;
          return ft(
            a ? { "files[]": e } : e,
            h && new h(),
            this.formSerializer
          );
        }
      }
      return o || s ? (r.setContentType("application/json", !1), Es(e)) : e;
    }
  ],
  transformResponse: [
    function(e) {
      const r = this.transitional || Ge.transitional, n = r && r.forcedJSONParsing, s = this.responseType === "json";
      if (d.isResponse(e) || d.isReadableStream(e))
        return e;
      if (e && d.isString(e) && (n && !this.responseType || s)) {
        const i = !(r && r.silentJSONParsing) && s;
        try {
          return JSON.parse(e, this.parseReviver);
        } catch (a) {
          if (i)
            throw a.name === "SyntaxError" ? E.from(a, E.ERR_BAD_RESPONSE, this, null, this.response) : a;
        }
      }
      return e;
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
  validateStatus: function(e) {
    return e >= 200 && e < 300;
  },
  headers: {
    common: {
      Accept: "application/json, text/plain, */*",
      "Content-Type": void 0
    }
  }
};
d.forEach(["delete", "get", "head", "post", "put", "patch"], (t) => {
  Ge.headers[t] = {};
});
const Os = d.toObjectSet([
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
]), xs = (t) => {
  const e = {};
  let r, n, s;
  return t && t.split(`
`).forEach(function(i) {
    s = i.indexOf(":"), r = i.substring(0, s).trim().toLowerCase(), n = i.substring(s + 1).trim(), !(!r || e[r] && Os[r]) && (r === "set-cookie" ? e[r] ? e[r].push(n) : e[r] = [n] : e[r] = e[r] ? e[r] + ", " + n : n);
  }), e;
}, nr = Symbol("internals");
function $e(t) {
  return t && String(t).trim().toLowerCase();
}
function nt(t) {
  return t === !1 || t == null ? t : d.isArray(t) ? t.map(nt) : String(t).replace(/[\r\n]+$/, "");
}
function Cs(t) {
  const e = /* @__PURE__ */ Object.create(null), r = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let n;
  for (; n = r.exec(t); )
    e[n[1]] = n[2];
  return e;
}
const As = (t) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(t.trim());
function St(t, e, r, n, s) {
  if (d.isFunction(n))
    return n.call(this, e, r);
  if (s && (e = r), !!d.isString(e)) {
    if (d.isString(n))
      return e.indexOf(n) !== -1;
    if (d.isRegExp(n))
      return n.test(e);
  }
}
function Ps(t) {
  return t.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (e, r, n) => r.toUpperCase() + n);
}
function Ts(t, e) {
  const r = d.toCamelCase(" " + e);
  ["get", "set", "has"].forEach((n) => {
    Object.defineProperty(t, n + r, {
      value: function(s, o, i) {
        return this[n].call(this, e, s, o, i);
      },
      configurable: !0
    });
  });
}
let J = class {
  constructor(e) {
    e && this.set(e);
  }
  set(e, r, n) {
    const s = this;
    function o(a, h, p) {
      const c = $e(h);
      if (!c)
        throw new Error("header name must be a non-empty string");
      const m = d.findKey(s, c);
      (!m || s[m] === void 0 || p === !0 || p === void 0 && s[m] !== !1) && (s[m || h] = nt(a));
    }
    const i = (a, h) => d.forEach(a, (p, c) => o(p, c, h));
    if (d.isPlainObject(e) || e instanceof this.constructor)
      i(e, r);
    else if (d.isString(e) && (e = e.trim()) && !As(e))
      i(xs(e), r);
    else if (d.isObject(e) && d.isIterable(e)) {
      let a = {}, h, p;
      for (const c of e) {
        if (!d.isArray(c))
          throw TypeError("Object iterator must return a key-value pair");
        a[p = c[0]] = (h = a[p]) ? d.isArray(h) ? [...h, c[1]] : [h, c[1]] : c[1];
      }
      i(a, r);
    } else
      e != null && o(r, e, n);
    return this;
  }
  get(e, r) {
    if (e = $e(e), e) {
      const n = d.findKey(this, e);
      if (n) {
        const s = this[n];
        if (!r)
          return s;
        if (r === !0)
          return Cs(s);
        if (d.isFunction(r))
          return r.call(this, s, n);
        if (d.isRegExp(r))
          return r.exec(s);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(e, r) {
    if (e = $e(e), e) {
      const n = d.findKey(this, e);
      return !!(n && this[n] !== void 0 && (!r || St(this, this[n], n, r)));
    }
    return !1;
  }
  delete(e, r) {
    const n = this;
    let s = !1;
    function o(i) {
      if (i = $e(i), i) {
        const a = d.findKey(n, i);
        a && (!r || St(n, n[a], a, r)) && (delete n[a], s = !0);
      }
    }
    return d.isArray(e) ? e.forEach(o) : o(e), s;
  }
  clear(e) {
    const r = Object.keys(this);
    let n = r.length, s = !1;
    for (; n--; ) {
      const o = r[n];
      (!e || St(this, this[o], o, e, !0)) && (delete this[o], s = !0);
    }
    return s;
  }
  normalize(e) {
    const r = this, n = {};
    return d.forEach(this, (s, o) => {
      const i = d.findKey(n, o);
      if (i) {
        r[i] = nt(s), delete r[o];
        return;
      }
      const a = e ? Ps(o) : String(o).trim();
      a !== o && delete r[o], r[a] = nt(s), n[a] = !0;
    }), this;
  }
  concat(...e) {
    return this.constructor.concat(this, ...e);
  }
  toJSON(e) {
    const r = /* @__PURE__ */ Object.create(null);
    return d.forEach(this, (n, s) => {
      n != null && n !== !1 && (r[s] = e && d.isArray(n) ? n.join(", ") : n);
    }), r;
  }
  [Symbol.iterator]() {
    return Object.entries(this.toJSON())[Symbol.iterator]();
  }
  toString() {
    return Object.entries(this.toJSON()).map(([e, r]) => e + ": " + r).join(`
`);
  }
  getSetCookie() {
    return this.get("set-cookie") || [];
  }
  get [Symbol.toStringTag]() {
    return "AxiosHeaders";
  }
  static from(e) {
    return e instanceof this ? e : new this(e);
  }
  static concat(e, ...r) {
    const n = new this(e);
    return r.forEach((s) => n.set(s)), n;
  }
  static accessor(e) {
    const n = (this[nr] = this[nr] = {
      accessors: {}
    }).accessors, s = this.prototype;
    function o(i) {
      const a = $e(i);
      n[a] || (Ts(s, i), n[a] = !0);
    }
    return d.isArray(e) ? e.forEach(o) : o(e), this;
  }
};
J.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
d.reduceDescriptors(J.prototype, ({ value: t }, e) => {
  let r = e[0].toUpperCase() + e.slice(1);
  return {
    get: () => t,
    set(n) {
      this[r] = n;
    }
  };
});
d.freezeMethods(J);
function Rt(t, e) {
  const r = this || Ge, n = e || r, s = J.from(n.headers);
  let o = n.data;
  return d.forEach(t, function(a) {
    o = a.call(r, o, s.normalize(), e ? e.status : void 0);
  }), s.normalize(), o;
}
function Vr(t) {
  return !!(t && t.__CANCEL__);
}
let Xe = class extends E {
  /**
   * A `CanceledError` is an object that is thrown when an operation is canceled.
   *
   * @param {string=} message The message.
   * @param {Object=} config The config.
   * @param {Object=} request The request.
   *
   * @returns {CanceledError} The created error.
   */
  constructor(e, r, n) {
    super(e ?? "canceled", E.ERR_CANCELED, r, n), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function qr(t, e, r) {
  const n = r.config.validateStatus;
  !r.status || !n || n(r.status) ? t(r) : e(
    new E(
      "Request failed with status code " + r.status,
      [E.ERR_BAD_REQUEST, E.ERR_BAD_RESPONSE][Math.floor(r.status / 100) - 4],
      r.config,
      r.request,
      r
    )
  );
}
function Ns(t) {
  const e = /^([-+\w]{1,25})(:?\/\/|:)/.exec(t);
  return e && e[1] || "";
}
function ks(t, e) {
  t = t || 10;
  const r = new Array(t), n = new Array(t);
  let s = 0, o = 0, i;
  return e = e !== void 0 ? e : 1e3, function(h) {
    const p = Date.now(), c = n[o];
    i || (i = p), r[s] = h, n[s] = p;
    let m = o, v = 0;
    for (; m !== s; )
      v += r[m++], m = m % t;
    if (s = (s + 1) % t, s === o && (o = (o + 1) % t), p - i < e)
      return;
    const R = c && p - c;
    return R ? Math.round(v * 1e3 / R) : void 0;
  };
}
function _s(t, e) {
  let r = 0, n = 1e3 / e, s, o;
  const i = (p, c = Date.now()) => {
    r = c, s = null, o && (clearTimeout(o), o = null), t(...p);
  };
  return [(...p) => {
    const c = Date.now(), m = c - r;
    m >= n ? i(p, c) : (s = p, o || (o = setTimeout(() => {
      o = null, i(s);
    }, n - m)));
  }, () => s && i(s)];
}
const ot = (t, e, r = 3) => {
  let n = 0;
  const s = ks(50, 250);
  return _s((o) => {
    const i = o.loaded, a = o.lengthComputable ? o.total : void 0, h = i - n, p = s(h), c = i <= a;
    n = i;
    const m = {
      loaded: i,
      total: a,
      progress: a ? i / a : void 0,
      bytes: h,
      rate: p || void 0,
      estimated: p && a && c ? (a - i) / p : void 0,
      event: o,
      lengthComputable: a != null,
      [e ? "download" : "upload"]: !0
    };
    t(m);
  }, r);
}, sr = (t, e) => {
  const r = t != null;
  return [
    (n) => e[0]({
      lengthComputable: r,
      total: t,
      loaded: n
    }),
    e[1]
  ];
}, ir = (t) => (...e) => d.asap(() => t(...e)), Ls = U.hasStandardBrowserEnv ? /* @__PURE__ */ ((t, e) => (r) => (r = new URL(r, U.origin), t.protocol === r.protocol && t.host === r.host && (e || t.port === r.port)))(
  new URL(U.origin),
  U.navigator && /(msie|trident)/i.test(U.navigator.userAgent)
) : () => !0, Is = U.hasStandardBrowserEnv ? (
  // Standard browser envs support document.cookie
  {
    write(t, e, r, n, s, o, i) {
      if (typeof document > "u") return;
      const a = [`${t}=${encodeURIComponent(e)}`];
      d.isNumber(r) && a.push(`expires=${new Date(r).toUTCString()}`), d.isString(n) && a.push(`path=${n}`), d.isString(s) && a.push(`domain=${s}`), o === !0 && a.push("secure"), d.isString(i) && a.push(`SameSite=${i}`), document.cookie = a.join("; ");
    },
    read(t) {
      if (typeof document > "u") return null;
      const e = document.cookie.match(new RegExp("(?:^|; )" + t + "=([^;]*)"));
      return e ? decodeURIComponent(e[1]) : null;
    },
    remove(t) {
      this.write(t, "", Date.now() - 864e5, "/");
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
function Fs(t) {
  return typeof t != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(t);
}
function Bs(t, e) {
  return e ? t.replace(/\/?\/$/, "") + "/" + e.replace(/^\/+/, "") : t;
}
function Hr(t, e, r) {
  let n = !Fs(e);
  return t && (n || r == !1) ? Bs(t, e) : e;
}
const or = (t) => t instanceof J ? { ...t } : t;
function Te(t, e) {
  e = e || {};
  const r = {};
  function n(p, c, m, v) {
    return d.isPlainObject(p) && d.isPlainObject(c) ? d.merge.call({ caseless: v }, p, c) : d.isPlainObject(c) ? d.merge({}, c) : d.isArray(c) ? c.slice() : c;
  }
  function s(p, c, m, v) {
    if (d.isUndefined(c)) {
      if (!d.isUndefined(p))
        return n(void 0, p, m, v);
    } else return n(p, c, m, v);
  }
  function o(p, c) {
    if (!d.isUndefined(c))
      return n(void 0, c);
  }
  function i(p, c) {
    if (d.isUndefined(c)) {
      if (!d.isUndefined(p))
        return n(void 0, p);
    } else return n(void 0, c);
  }
  function a(p, c, m) {
    if (m in e)
      return n(p, c);
    if (m in t)
      return n(void 0, p);
  }
  const h = {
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
    validateStatus: a,
    headers: (p, c, m) => s(or(p), or(c), m, !0)
  };
  return d.forEach(Object.keys({ ...t, ...e }), function(c) {
    if (c === "__proto__" || c === "constructor" || c === "prototype") return;
    const m = d.hasOwnProp(h, c) ? h[c] : s, v = m(t[c], e[c], c);
    d.isUndefined(v) && m !== a || (r[c] = v);
  }), r;
}
const Wr = (t) => {
  const e = Te({}, t);
  let { data: r, withXSRFToken: n, xsrfHeaderName: s, xsrfCookieName: o, headers: i, auth: a } = e;
  if (e.headers = i = J.from(i), e.url = zr(
    Hr(e.baseURL, e.url, e.allowAbsoluteUrls),
    t.params,
    t.paramsSerializer
  ), a && i.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), d.isFormData(r)) {
    if (U.hasStandardBrowserEnv || U.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (d.isFunction(r.getHeaders)) {
      const h = r.getHeaders(), p = ["content-type", "content-length"];
      Object.entries(h).forEach(([c, m]) => {
        p.includes(c.toLowerCase()) && i.set(c, m);
      });
    }
  }
  if (U.hasStandardBrowserEnv && (n && d.isFunction(n) && (n = n(e)), n || n !== !1 && Ls(e.url))) {
    const h = s && o && Is.read(o);
    h && i.set(s, h);
  }
  return e;
}, js = typeof XMLHttpRequest < "u", Ds = js && function(t) {
  return new Promise(function(r, n) {
    const s = Wr(t);
    let o = s.data;
    const i = J.from(s.headers).normalize();
    let { responseType: a, onUploadProgress: h, onDownloadProgress: p } = s, c, m, v, R, y;
    function f() {
      R && R(), y && y(), s.cancelToken && s.cancelToken.unsubscribe(c), s.signal && s.signal.removeEventListener("abort", c);
    }
    let u = new XMLHttpRequest();
    u.open(s.method.toUpperCase(), s.url, !0), u.timeout = s.timeout;
    function w() {
      if (!u)
        return;
      const S = J.from(
        "getAllResponseHeaders" in u && u.getAllResponseHeaders()
      ), j = {
        data: !a || a === "text" || a === "json" ? u.responseText : u.response,
        status: u.status,
        statusText: u.statusText,
        headers: S,
        config: t,
        request: u
      };
      qr(
        function(K) {
          r(K), f();
        },
        function(K) {
          n(K), f();
        },
        j
      ), u = null;
    }
    "onloadend" in u ? u.onloadend = w : u.onreadystatechange = function() {
      !u || u.readyState !== 4 || u.status === 0 && !(u.responseURL && u.responseURL.indexOf("file:") === 0) || setTimeout(w);
    }, u.onabort = function() {
      u && (n(new E("Request aborted", E.ECONNABORTED, t, u)), u = null);
    }, u.onerror = function(O) {
      const j = O && O.message ? O.message : "Network Error", re = new E(j, E.ERR_NETWORK, t, u);
      re.event = O || null, n(re), u = null;
    }, u.ontimeout = function() {
      let O = s.timeout ? "timeout of " + s.timeout + "ms exceeded" : "timeout exceeded";
      const j = s.transitional || $t;
      s.timeoutErrorMessage && (O = s.timeoutErrorMessage), n(
        new E(
          O,
          j.clarifyTimeoutError ? E.ETIMEDOUT : E.ECONNABORTED,
          t,
          u
        )
      ), u = null;
    }, o === void 0 && i.setContentType(null), "setRequestHeader" in u && d.forEach(i.toJSON(), function(O, j) {
      u.setRequestHeader(j, O);
    }), d.isUndefined(s.withCredentials) || (u.withCredentials = !!s.withCredentials), a && a !== "json" && (u.responseType = s.responseType), p && ([v, y] = ot(p, !0), u.addEventListener("progress", v)), h && u.upload && ([m, R] = ot(h), u.upload.addEventListener("progress", m), u.upload.addEventListener("loadend", R)), (s.cancelToken || s.signal) && (c = (S) => {
      u && (n(!S || S.type ? new Xe(null, t, u) : S), u.abort(), u = null);
    }, s.cancelToken && s.cancelToken.subscribe(c), s.signal && (s.signal.aborted ? c() : s.signal.addEventListener("abort", c)));
    const C = Ns(s.url);
    if (C && U.protocols.indexOf(C) === -1) {
      n(
        new E(
          "Unsupported protocol " + C + ":",
          E.ERR_BAD_REQUEST,
          t
        )
      );
      return;
    }
    u.send(o || null);
  });
}, Us = (t, e) => {
  const { length: r } = t = t ? t.filter(Boolean) : [];
  if (e || r) {
    let n = new AbortController(), s;
    const o = function(p) {
      if (!s) {
        s = !0, a();
        const c = p instanceof Error ? p : this.reason;
        n.abort(
          c instanceof E ? c : new Xe(c instanceof Error ? c.message : c)
        );
      }
    };
    let i = e && setTimeout(() => {
      i = null, o(new E(`timeout of ${e}ms exceeded`, E.ETIMEDOUT));
    }, e);
    const a = () => {
      t && (i && clearTimeout(i), i = null, t.forEach((p) => {
        p.unsubscribe ? p.unsubscribe(o) : p.removeEventListener("abort", o);
      }), t = null);
    };
    t.forEach((p) => p.addEventListener("abort", o));
    const { signal: h } = n;
    return h.unsubscribe = () => d.asap(a), h;
  }
}, Ms = function* (t, e) {
  let r = t.byteLength;
  if (r < e) {
    yield t;
    return;
  }
  let n = 0, s;
  for (; n < r; )
    s = n + e, yield t.slice(n, s), n = s;
}, zs = async function* (t, e) {
  for await (const r of $s(t))
    yield* Ms(r, e);
}, $s = async function* (t) {
  if (t[Symbol.asyncIterator]) {
    yield* t;
    return;
  }
  const e = t.getReader();
  try {
    for (; ; ) {
      const { done: r, value: n } = await e.read();
      if (r)
        break;
      yield n;
    }
  } finally {
    await e.cancel();
  }
}, ar = (t, e, r, n) => {
  const s = zs(t, e);
  let o = 0, i, a = (h) => {
    i || (i = !0, n && n(h));
  };
  return new ReadableStream(
    {
      async pull(h) {
        try {
          const { done: p, value: c } = await s.next();
          if (p) {
            a(), h.close();
            return;
          }
          let m = c.byteLength;
          if (r) {
            let v = o += m;
            r(v);
          }
          h.enqueue(new Uint8Array(c));
        } catch (p) {
          throw a(p), p;
        }
      },
      cancel(h) {
        return a(h), s.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, lr = 64 * 1024, { isFunction: Ye } = d, Vs = (({ Request: t, Response: e }) => ({
  Request: t,
  Response: e
}))(d.global), { ReadableStream: cr, TextEncoder: dr } = d.global, ur = (t, ...e) => {
  try {
    return !!t(...e);
  } catch {
    return !1;
  }
}, qs = (t) => {
  t = d.merge.call(
    {
      skipUndefined: !0
    },
    Vs,
    t
  );
  const { fetch: e, Request: r, Response: n } = t, s = e ? Ye(e) : typeof fetch == "function", o = Ye(r), i = Ye(n);
  if (!s)
    return !1;
  const a = s && Ye(cr), h = s && (typeof dr == "function" ? /* @__PURE__ */ ((y) => (f) => y.encode(f))(new dr()) : async (y) => new Uint8Array(await new r(y).arrayBuffer())), p = o && a && ur(() => {
    let y = !1;
    const f = new cr(), u = new r(U.origin, {
      body: f,
      method: "POST",
      get duplex() {
        return y = !0, "half";
      }
    }).headers.has("Content-Type");
    return f.cancel(), y && !u;
  }), c = i && a && ur(() => d.isReadableStream(new n("").body)), m = {
    stream: c && ((y) => y.body)
  };
  s && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((y) => {
    !m[y] && (m[y] = (f, u) => {
      let w = f && f[y];
      if (w)
        return w.call(f);
      throw new E(
        `Response type '${y}' is not supported`,
        E.ERR_NOT_SUPPORT,
        u
      );
    });
  });
  const v = async (y) => {
    if (y == null)
      return 0;
    if (d.isBlob(y))
      return y.size;
    if (d.isSpecCompliantForm(y))
      return (await new r(U.origin, {
        method: "POST",
        body: y
      }).arrayBuffer()).byteLength;
    if (d.isArrayBufferView(y) || d.isArrayBuffer(y))
      return y.byteLength;
    if (d.isURLSearchParams(y) && (y = y + ""), d.isString(y))
      return (await h(y)).byteLength;
  }, R = async (y, f) => {
    const u = d.toFiniteNumber(y.getContentLength());
    return u ?? v(f);
  };
  return async (y) => {
    let {
      url: f,
      method: u,
      data: w,
      signal: C,
      cancelToken: S,
      timeout: O,
      onDownloadProgress: j,
      onUploadProgress: re,
      responseType: K,
      headers: Q,
      withCredentials: Re = "same-origin",
      fetchOptions: M
    } = Wr(y), ce = e || fetch;
    K = K ? (K + "").toLowerCase() : "text";
    let se = Us(
      [C, S && S.toAbortSignal()],
      O
    ), de = null;
    const G = se && se.unsubscribe && (() => {
      se.unsubscribe();
    });
    let ve;
    try {
      if (re && p && u !== "get" && u !== "head" && (ve = await R(Q, w)) !== 0) {
        let fe = new r(f, {
          method: "POST",
          body: w,
          duplex: "half"
        }), Ne;
        if (d.isFormData(w) && (Ne = fe.headers.get("content-type")) && Q.setContentType(Ne), fe.body) {
          const [bt, Ze] = sr(
            ve,
            ot(ir(re))
          );
          w = ar(fe.body, lr, bt, Ze);
        }
      }
      d.isString(Re) || (Re = Re ? "include" : "omit");
      const V = o && "credentials" in r.prototype, Kt = {
        ...M,
        signal: se,
        method: u.toUpperCase(),
        headers: Q.normalize().toJSON(),
        body: w,
        duplex: "half",
        credentials: V ? Re : void 0
      };
      de = o && new r(f, Kt);
      let ue = await (o ? ce(de, M) : ce(f, Kt));
      const Qt = c && (K === "stream" || K === "response");
      if (c && (j || Qt && G)) {
        const fe = {};
        ["status", "statusText", "headers"].forEach((Gt) => {
          fe[Gt] = ue[Gt];
        });
        const Ne = d.toFiniteNumber(ue.headers.get("content-length")), [bt, Ze] = j && sr(
          Ne,
          ot(ir(j), !0)
        ) || [];
        ue = new n(
          ar(ue.body, lr, bt, () => {
            Ze && Ze(), G && G();
          }),
          fe
        );
      }
      K = K || "text";
      let nn = await m[d.findKey(m, K) || "text"](
        ue,
        y
      );
      return !Qt && G && G(), await new Promise((fe, Ne) => {
        qr(fe, Ne, {
          data: nn,
          headers: J.from(ue.headers),
          status: ue.status,
          statusText: ue.statusText,
          config: y,
          request: de
        });
      });
    } catch (V) {
      throw G && G(), V && V.name === "TypeError" && /Load failed|fetch/i.test(V.message) ? Object.assign(
        new E(
          "Network Error",
          E.ERR_NETWORK,
          y,
          de,
          V && V.response
        ),
        {
          cause: V.cause || V
        }
      ) : E.from(V, V && V.code, y, de, V && V.response);
    }
  };
}, Hs = /* @__PURE__ */ new Map(), Jr = (t) => {
  let e = t && t.env || {};
  const { fetch: r, Request: n, Response: s } = e, o = [n, s, r];
  let i = o.length, a = i, h, p, c = Hs;
  for (; a--; )
    h = o[a], p = c.get(h), p === void 0 && c.set(h, p = a ? /* @__PURE__ */ new Map() : qs(e)), c = p;
  return p;
};
Jr();
const qt = {
  http: ls,
  xhr: Ds,
  fetch: {
    get: Jr
  }
};
d.forEach(qt, (t, e) => {
  if (t) {
    try {
      Object.defineProperty(t, "name", { value: e });
    } catch {
    }
    Object.defineProperty(t, "adapterName", { value: e });
  }
});
const fr = (t) => `- ${t}`, Ws = (t) => d.isFunction(t) || t === null || t === !1;
function Js(t, e) {
  t = d.isArray(t) ? t : [t];
  const { length: r } = t;
  let n, s;
  const o = {};
  for (let i = 0; i < r; i++) {
    n = t[i];
    let a;
    if (s = n, !Ws(n) && (s = qt[(a = String(n)).toLowerCase()], s === void 0))
      throw new E(`Unknown adapter '${a}'`);
    if (s && (d.isFunction(s) || (s = s.get(e))))
      break;
    o[a || "#" + i] = s;
  }
  if (!s) {
    const i = Object.entries(o).map(
      ([h, p]) => `adapter ${h} ` + (p === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = r ? i.length > 1 ? `since :
` + i.map(fr).join(`
`) : " " + fr(i[0]) : "as no adapter specified";
    throw new E(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return s;
}
const Kr = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: Js,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: qt
};
function vt(t) {
  if (t.cancelToken && t.cancelToken.throwIfRequested(), t.signal && t.signal.aborted)
    throw new Xe(null, t);
}
function hr(t) {
  return vt(t), t.headers = J.from(t.headers), t.data = Rt.call(t, t.transformRequest), ["post", "put", "patch"].indexOf(t.method) !== -1 && t.headers.setContentType("application/x-www-form-urlencoded", !1), Kr.getAdapter(t.adapter || Ge.adapter, t)(t).then(
    function(n) {
      return vt(t), n.data = Rt.call(t, t.transformResponse, n), n.headers = J.from(n.headers), n;
    },
    function(n) {
      return Vr(n) || (vt(t), n && n.response && (n.response.data = Rt.call(
        t,
        t.transformResponse,
        n.response
      ), n.response.headers = J.from(n.response.headers))), Promise.reject(n);
    }
  );
}
const Qr = "1.14.0", ht = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((t, e) => {
  ht[t] = function(n) {
    return typeof n === t || "a" + (e < 1 ? "n " : " ") + t;
  };
});
const pr = {};
ht.transitional = function(e, r, n) {
  function s(o, i) {
    return "[Axios v" + Qr + "] Transitional option '" + o + "'" + i + (n ? ". " + n : "");
  }
  return (o, i, a) => {
    if (e === !1)
      throw new E(
        s(i, " has been removed" + (r ? " in " + r : "")),
        E.ERR_DEPRECATED
      );
    return r && !pr[i] && (pr[i] = !0, console.warn(
      s(
        i,
        " has been deprecated since v" + r + " and will be removed in the near future"
      )
    )), e ? e(o, i, a) : !0;
  };
};
ht.spelling = function(e) {
  return (r, n) => (console.warn(`${n} is likely a misspelling of ${e}`), !0);
};
function Ks(t, e, r) {
  if (typeof t != "object")
    throw new E("options must be an object", E.ERR_BAD_OPTION_VALUE);
  const n = Object.keys(t);
  let s = n.length;
  for (; s-- > 0; ) {
    const o = n[s], i = e[o];
    if (i) {
      const a = t[o], h = a === void 0 || i(a, o, t);
      if (h !== !0)
        throw new E(
          "option " + o + " must be " + h,
          E.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (r !== !0)
      throw new E("Unknown option " + o, E.ERR_BAD_OPTION);
  }
}
const st = {
  assertOptions: Ks,
  validators: ht
}, X = st.validators;
let Pe = class {
  constructor(e) {
    this.defaults = e || {}, this.interceptors = {
      request: new rr(),
      response: new rr()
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
  async request(e, r) {
    try {
      return await this._request(e, r);
    } catch (n) {
      if (n instanceof Error) {
        let s = {};
        Error.captureStackTrace ? Error.captureStackTrace(s) : s = new Error();
        const o = s.stack ? s.stack.replace(/^.+\n/, "") : "";
        try {
          n.stack ? o && !String(n.stack).endsWith(o.replace(/^.+\n.+\n/, "")) && (n.stack += `
` + o) : n.stack = o;
        } catch {
        }
      }
      throw n;
    }
  }
  _request(e, r) {
    typeof e == "string" ? (r = r || {}, r.url = e) : r = e || {}, r = Te(this.defaults, r);
    const { transitional: n, paramsSerializer: s, headers: o } = r;
    n !== void 0 && st.assertOptions(
      n,
      {
        silentJSONParsing: X.transitional(X.boolean),
        forcedJSONParsing: X.transitional(X.boolean),
        clarifyTimeoutError: X.transitional(X.boolean),
        legacyInterceptorReqResOrdering: X.transitional(X.boolean)
      },
      !1
    ), s != null && (d.isFunction(s) ? r.paramsSerializer = {
      serialize: s
    } : st.assertOptions(
      s,
      {
        encode: X.function,
        serialize: X.function
      },
      !0
    )), r.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? r.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : r.allowAbsoluteUrls = !0), st.assertOptions(
      r,
      {
        baseUrl: X.spelling("baseURL"),
        withXsrfToken: X.spelling("withXSRFToken")
      },
      !0
    ), r.method = (r.method || this.defaults.method || "get").toLowerCase();
    let i = o && d.merge(o.common, o[r.method]);
    o && d.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (y) => {
      delete o[y];
    }), r.headers = J.concat(i, o);
    const a = [];
    let h = !0;
    this.interceptors.request.forEach(function(f) {
      if (typeof f.runWhen == "function" && f.runWhen(r) === !1)
        return;
      h = h && f.synchronous;
      const u = r.transitional || $t;
      u && u.legacyInterceptorReqResOrdering ? a.unshift(f.fulfilled, f.rejected) : a.push(f.fulfilled, f.rejected);
    });
    const p = [];
    this.interceptors.response.forEach(function(f) {
      p.push(f.fulfilled, f.rejected);
    });
    let c, m = 0, v;
    if (!h) {
      const y = [hr.bind(this), void 0];
      for (y.unshift(...a), y.push(...p), v = y.length, c = Promise.resolve(r); m < v; )
        c = c.then(y[m++], y[m++]);
      return c;
    }
    v = a.length;
    let R = r;
    for (; m < v; ) {
      const y = a[m++], f = a[m++];
      try {
        R = y(R);
      } catch (u) {
        f.call(this, u);
        break;
      }
    }
    try {
      c = hr.call(this, R);
    } catch (y) {
      return Promise.reject(y);
    }
    for (m = 0, v = p.length; m < v; )
      c = c.then(p[m++], p[m++]);
    return c;
  }
  getUri(e) {
    e = Te(this.defaults, e);
    const r = Hr(e.baseURL, e.url, e.allowAbsoluteUrls);
    return zr(r, e.params, e.paramsSerializer);
  }
};
d.forEach(["delete", "get", "head", "options"], function(e) {
  Pe.prototype[e] = function(r, n) {
    return this.request(
      Te(n || {}, {
        method: e,
        url: r,
        data: (n || {}).data
      })
    );
  };
});
d.forEach(["post", "put", "patch"], function(e) {
  function r(n) {
    return function(o, i, a) {
      return this.request(
        Te(a || {}, {
          method: e,
          headers: n ? {
            "Content-Type": "multipart/form-data"
          } : {},
          url: o,
          data: i
        })
      );
    };
  }
  Pe.prototype[e] = r(), Pe.prototype[e + "Form"] = r(!0);
});
let Qs = class Gr {
  constructor(e) {
    if (typeof e != "function")
      throw new TypeError("executor must be a function.");
    let r;
    this.promise = new Promise(function(o) {
      r = o;
    });
    const n = this;
    this.promise.then((s) => {
      if (!n._listeners) return;
      let o = n._listeners.length;
      for (; o-- > 0; )
        n._listeners[o](s);
      n._listeners = null;
    }), this.promise.then = (s) => {
      let o;
      const i = new Promise((a) => {
        n.subscribe(a), o = a;
      }).then(s);
      return i.cancel = function() {
        n.unsubscribe(o);
      }, i;
    }, e(function(o, i, a) {
      n.reason || (n.reason = new Xe(o, i, a), r(n.reason));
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
  subscribe(e) {
    if (this.reason) {
      e(this.reason);
      return;
    }
    this._listeners ? this._listeners.push(e) : this._listeners = [e];
  }
  /**
   * Unsubscribe from the cancel signal
   */
  unsubscribe(e) {
    if (!this._listeners)
      return;
    const r = this._listeners.indexOf(e);
    r !== -1 && this._listeners.splice(r, 1);
  }
  toAbortSignal() {
    const e = new AbortController(), r = (n) => {
      e.abort(n);
    };
    return this.subscribe(r), e.signal.unsubscribe = () => this.unsubscribe(r), e.signal;
  }
  /**
   * Returns an object that contains a new `CancelToken` and a function that, when called,
   * cancels the `CancelToken`.
   */
  static source() {
    let e;
    return {
      token: new Gr(function(s) {
        e = s;
      }),
      cancel: e
    };
  }
};
function Gs(t) {
  return function(r) {
    return t.apply(null, r);
  };
}
function Xs(t) {
  return d.isObject(t) && t.isAxiosError === !0;
}
const Ct = {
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
Object.entries(Ct).forEach(([t, e]) => {
  Ct[e] = t;
});
function Xr(t) {
  const e = new Pe(t), r = Nr(Pe.prototype.request, e);
  return d.extend(r, Pe.prototype, e, { allOwnKeys: !0 }), d.extend(r, e, null, { allOwnKeys: !0 }), r.create = function(s) {
    return Xr(Te(t, s));
  }, r;
}
const B = Xr(Ge);
B.Axios = Pe;
B.CanceledError = Xe;
B.CancelToken = Qs;
B.isCancel = Vr;
B.VERSION = Qr;
B.toFormData = ft;
B.AxiosError = E;
B.Cancel = B.CanceledError;
B.all = function(e) {
  return Promise.all(e);
};
B.spread = Gs;
B.isAxiosError = Xs;
B.mergeConfig = Te;
B.AxiosHeaders = J;
B.formToJSON = (t) => $r(d.isHTMLForm(t) ? new FormData(t) : t);
B.getAdapter = Kr.getAdapter;
B.HttpStatusCode = Ct;
B.default = B;
const {
  Axios: co,
  AxiosError: uo,
  CanceledError: fo,
  isCancel: ho,
  CancelToken: po,
  VERSION: mo,
  all: bo,
  Cancel: yo,
  isAxiosError: go,
  spread: So,
  toFormData: Ro,
  AxiosHeaders: vo,
  HttpStatusCode: wo,
  formToJSON: Eo,
  getAdapter: Oo,
  mergeConfig: xo
} = B, we = B.create({ baseURL: "/api/v1/devops" }), ke = {
  listRulesets: () => we.get("/rulesets").then((t) => t.data),
  lockRuleset: (t, e, r) => we.post(`/rulesets/${t}/lock?version=${e}&password=${r}`),
  makeAvailable: (t, e) => we.post(`/rulesets/${t}/available?version=${e}`),
  checkGuardrails: (t, e) => we.post(`/guardrails/check?ruleset=${t}&version=${e}`).then((r) => r.data),
  exportRAP: (t, e) => we.post(`/rap/export?operatorId=${e}`, t, { responseType: "blob" }),
  validateRAP: (t) => we.post("/rap/validate", t).then((e) => e.data),
  searchRules: (t) => we.get(`/rules/search?query=${t}`).then((e) => e.data)
};
function Zs() {
  const [t, e] = P([]), [r, n] = P(!0), s = Ut();
  Me(() => {
    ke.listRulesets().then((i) => e(Array.isArray(i) ? i : [])).catch(() => e([])).finally(() => n(!1));
  }, []);
  const o = async (i, a) => {
    const h = prompt("Lock password:");
    h && (await ke.lockRuleset(i, a, h), alert("Locked!"));
  };
  return /* @__PURE__ */ g("div", { "data-testid": "ruleset-list-page", style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📦 Rulesets" }),
      /* @__PURE__ */ g("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ l("button", { onClick: () => s("export"), style: Z.btnSec, children: "📤 RAP Export" }),
        /* @__PURE__ */ l("button", { onClick: () => s("guardrails"), style: Z.btnSec, children: "🛡️ Guardrails" })
      ] })
    ] }),
    r ? /* @__PURE__ */ l("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ g("table", { style: Z.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Name", "Version", "Status", "Actions"].map((i) => /* @__PURE__ */ l("th", { style: Z.th, children: i }, i)) }) }),
      /* @__PURE__ */ l("tbody", { children: t.length === 0 ? /* @__PURE__ */ l("tr", { children: /* @__PURE__ */ l("td", { colSpan: 4, style: { ...Z.td, textAlign: "center", color: "#64748b" }, children: "No rulesets found" }) }) : t.map((i, a) => /* @__PURE__ */ g("tr", { style: Z.tr, children: [
        /* @__PURE__ */ l("td", { style: Z.td, children: i.name || i.rulesetName }),
        /* @__PURE__ */ l("td", { style: Z.td, children: i.version || i.rulesetVersion }),
        /* @__PURE__ */ l("td", { style: Z.td, children: /* @__PURE__ */ l("span", { style: { color: i.status === "AVAILABLE" ? "#4ade80" : i.status === "LOCKED" ? "#fbbf24" : "#60a5fa" }, children: i.status }) }),
        /* @__PURE__ */ g("td", { style: Z.td, children: [
          i.status === "OPEN" && /* @__PURE__ */ l("button", { style: Z.link, onClick: () => o(i.name || i.rulesetName, i.version || i.rulesetVersion), children: "Lock" }),
          i.status === "LOCKED" && /* @__PURE__ */ l("button", { style: Z.link, onClick: () => ke.makeAvailable(i.name || i.rulesetName, i.version || i.rulesetVersion), children: "Make Available" })
        ] })
      ] }, a)) })
    ] })
  ] });
}
const Z = {
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  btnSec: { padding: "0.4rem 0.8rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.78rem" },
  link: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: "0.75rem" }
}, Ys = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zs
}, Symbol.toStringTag, { value: "Module" }));
function ei() {
  const t = Ut(), [e, r] = P({ productName: "", productVersion: "01.01.01", rulesetNames: "" }), [n, s] = P(null), [o, i] = P(!1), a = (m, v) => r((R) => ({ ...R, [m]: v })), h = () => ({
    productName: e.productName,
    productVersion: e.productVersion,
    rulesetNames: e.rulesetNames.split(",").map((m) => m.trim()).filter(Boolean)
  }), p = async () => {
    try {
      s(await ke.validateRAP(h()));
    } catch (m) {
      s({ error: m.message });
    }
  }, c = async () => {
    i(!0);
    try {
      const m = await ke.exportRAP(h(), "admin"), v = URL.createObjectURL(m.data), R = document.createElement("a");
      R.href = v, R.download = `${e.productName}-${e.productVersion}.zip`, R.click(), URL.revokeObjectURL(v);
    } finally {
      i(!1);
    }
  };
  return /* @__PURE__ */ g("div", { style: { padding: "1.5rem", maxWidth: "40rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📤 RAP Export" }),
      /* @__PURE__ */ l("button", { onClick: () => t("/"), style: Y.btnSec, children: "← Rulesets" })
    ] }),
    /* @__PURE__ */ g("div", { style: Y.field, children: [
      /* @__PURE__ */ l("label", { style: Y.label, children: "Product Name" }),
      /* @__PURE__ */ l("input", { style: Y.input, value: e.productName, onChange: (m) => a("productName", m.target.value), placeholder: "e.g. MyApp" })
    ] }),
    /* @__PURE__ */ g("div", { style: Y.field, children: [
      /* @__PURE__ */ l("label", { style: Y.label, children: "Version" }),
      /* @__PURE__ */ l("input", { style: Y.input, value: e.productVersion, onChange: (m) => a("productVersion", m.target.value) })
    ] }),
    /* @__PURE__ */ g("div", { style: Y.field, children: [
      /* @__PURE__ */ l("label", { style: Y.label, children: "Rulesets (comma-separated)" }),
      /* @__PURE__ */ l("input", { style: Y.input, value: e.rulesetNames, onChange: (m) => a("rulesetNames", m.target.value), placeholder: "e.g. MyApp, MyApp-Int" })
    ] }),
    /* @__PURE__ */ g("div", { style: { display: "flex", gap: "0.5rem", marginTop: "1rem" }, children: [
      /* @__PURE__ */ l("button", { onClick: p, style: Y.btnSec, children: "🔍 Validate" }),
      /* @__PURE__ */ l("button", { onClick: c, disabled: o, style: Y.btnPri, children: o ? "Exporting..." : "📦 Export ZIP" })
    ] }),
    n && /* @__PURE__ */ l("div", { style: { marginTop: "1rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "0.75rem", fontSize: "0.78rem" }, children: n.error ? /* @__PURE__ */ l("span", { style: { color: "#f87171" }, children: n.error }) : /* @__PURE__ */ g(sn, { children: [
      /* @__PURE__ */ g("div", { style: { color: "#4ade80" }, children: [
        "✅ Total Rules: ",
        n.totalRules
      ] }),
      /* @__PURE__ */ g("div", { style: { color: "#94a3b8", marginTop: "0.25rem" }, children: [
        "Dependencies: ",
        JSON.stringify(n.dependencies)
      ] }),
      /* @__PURE__ */ g("div", { style: { color: "#94a3b8", marginTop: "0.25rem" }, children: [
        "Guardrails: ",
        JSON.stringify(n.guardrails)
      ] })
    ] }) })
  ] });
}
const Y = {
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  btnSec: { padding: "0.45rem 1rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.8rem" }
}, ti = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ei
}, Symbol.toStringTag, { value: "Module" }));
function ri() {
  const t = Ut(), [e, r] = P(""), [n, s] = P("01.01.01"), [o, i] = P(null), [a, h] = P(!1), p = async () => {
    if (e) {
      h(!0);
      try {
        i(await ke.checkGuardrails(e, n));
      } catch (c) {
        i({ error: c.message });
      } finally {
        h(!1);
      }
    }
  };
  return /* @__PURE__ */ g("div", { style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "🛡️ Guardrail Check" }),
      /* @__PURE__ */ l("button", { onClick: () => t("/"), style: ne.btnSec, children: "← Rulesets" })
    ] }),
    /* @__PURE__ */ g("div", { style: { display: "flex", gap: "0.75rem", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("input", { style: ne.input, value: e, onChange: (c) => r(c.target.value), placeholder: "Ruleset name" }),
      /* @__PURE__ */ l("input", { style: { ...ne.input, maxWidth: "8rem" }, value: n, onChange: (c) => s(c.target.value) }),
      /* @__PURE__ */ l("button", { onClick: p, disabled: a, style: ne.btnPri, children: a ? "Checking..." : "🔍 Check" })
    ] }),
    o && !o.error && /* @__PURE__ */ g("div", { children: [
      /* @__PURE__ */ g("div", { style: { marginBottom: "0.5rem", color: "#94a3b8", fontSize: "0.8rem" }, children: [
        "Score: ",
        /* @__PURE__ */ l("span", { style: { color: (o.score || 0) >= 80 ? "#4ade80" : "#f87171", fontWeight: 700 }, children: o.score || "N/A" })
      ] }),
      o.violations && o.violations.length > 0 ? /* @__PURE__ */ g("table", { style: ne.table, children: [
        /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Severity", "Rule", "Message"].map((c) => /* @__PURE__ */ l("th", { style: ne.th, children: c }, c)) }) }),
        /* @__PURE__ */ l("tbody", { children: o.violations.map((c, m) => /* @__PURE__ */ g("tr", { style: ne.tr, children: [
          /* @__PURE__ */ l("td", { style: ne.td, children: /* @__PURE__ */ l("span", { style: { color: c.severity === "ERROR" ? "#f87171" : c.severity === "WARNING" ? "#fbbf24" : "#60a5fa" }, children: c.severity }) }),
          /* @__PURE__ */ l("td", { style: ne.td, children: c.ruleName || c.rule }),
          /* @__PURE__ */ l("td", { style: ne.td, children: c.message })
        ] }, m)) })
      ] }) : /* @__PURE__ */ l("div", { style: { color: "#4ade80", fontSize: "0.85rem" }, children: "✅ No violations found!" })
    ] }),
    (o == null ? void 0 : o.error) && /* @__PURE__ */ g("div", { style: { color: "#f87171" }, children: [
      "Error: ",
      o.error
    ] })
  ] });
}
const ne = {
  input: { flex: 1, padding: "0.45rem 0.6rem", background: "#1e293b", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600, whiteSpace: "nowrap" },
  btnSec: { padding: "0.4rem 0.8rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.78rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" }
}, ni = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: ri
}, Symbol.toStringTag, { value: "Module" }));
function si() {
  const [t, e] = P([]), [r, n] = P(!0), [s, o] = P(!1), [i, a] = P({ name: "", description: "" }), [h, p] = P(null), [c, m] = P([]), [v, R] = P(!1), y = () => {
    n(!0), fetch("/api/v1/rulesets").then((S) => S.json()).then((S) => e(Array.isArray(S) ? S : [])).catch(() => e([])).finally(() => n(!1));
  };
  Me(() => {
    y();
  }, []);
  const f = () => {
    i.name && fetch("/api/v1/rulesets", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(i)
    }).then(() => {
      o(!1), a({ name: "", description: "" }), y();
    });
  }, u = (S) => {
    p(S), R(!0), fetch(`/api/v1/rulesets/${S}/versions`).then((O) => O.json()).then((O) => m(Array.isArray(O) ? O : [])).catch(() => m([])).finally(() => R(!1));
  }, w = (S, O) => {
    fetch(`/api/v1/rulesets/${S}/versions/${O}/lock`, { method: "POST" }).then(() => u(S));
  }, C = (S, O) => {
    fetch(`/api/v1/rulesets/${S}/versions/${O}/unlock`, { method: "POST" }).then(() => u(S));
  };
  return /* @__PURE__ */ g("div", { "data-testid": "ruleset-manager-page", style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📦 Ruleset Manager" }),
      /* @__PURE__ */ l("button", { "data-testid": "create-ruleset-button", onClick: () => o(!s), style: k.btnPri, children: "+ Create Ruleset" })
    ] }),
    s && /* @__PURE__ */ g("div", { style: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "1rem", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ g("div", { style: k.field, children: [
        /* @__PURE__ */ l("label", { style: k.label, children: "Ruleset Name" }),
        /* @__PURE__ */ l(
          "input",
          {
            "data-testid": "ruleset-name-input",
            style: k.input,
            value: i.name,
            onChange: (S) => a((O) => ({ ...O, name: S.target.value })),
            placeholder: "e.g. MyApp"
          }
        )
      ] }),
      /* @__PURE__ */ g("div", { style: k.field, children: [
        /* @__PURE__ */ l("label", { style: k.label, children: "Description" }),
        /* @__PURE__ */ l(
          "input",
          {
            style: k.input,
            value: i.description,
            onChange: (S) => a((O) => ({ ...O, description: S.target.value })),
            placeholder: "Description"
          }
        )
      ] }),
      /* @__PURE__ */ l("button", { "data-testid": "save-button", onClick: f, style: k.btnPri, children: "Save" })
    ] }),
    r ? /* @__PURE__ */ l("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ g("table", { "data-testid": "ruleset-table", style: k.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Name", "Version", "Status", "Description"].map((S) => /* @__PURE__ */ l("th", { style: k.th, children: S }, S)) }) }),
      /* @__PURE__ */ l("tbody", { children: t.length === 0 ? /* @__PURE__ */ l("tr", { children: /* @__PURE__ */ l("td", { colSpan: 4, style: { ...k.td, textAlign: "center", color: "#64748b" }, children: "No rulesets" }) }) : t.map((S, O) => /* @__PURE__ */ g(
        "tr",
        {
          style: { ...k.tr, cursor: "pointer", background: h === (S.name || S.rulesetName) ? "#1e293b" : "transparent" },
          onClick: () => u(S.name || S.rulesetName),
          children: [
            /* @__PURE__ */ l("td", { style: k.td, children: S.name || S.rulesetName }),
            /* @__PURE__ */ l("td", { style: k.td, children: S.version || S.rulesetVersion }),
            /* @__PURE__ */ l("td", { style: k.td, children: /* @__PURE__ */ l("span", { style: { color: S.status === "AVAILABLE" ? "#4ade80" : S.status === "LOCKED" ? "#fbbf24" : "#60a5fa" }, children: S.status }) }),
            /* @__PURE__ */ l("td", { style: k.td, children: S.description || "" })
          ]
        },
        O
      )) })
    ] }),
    h && /* @__PURE__ */ g("div", { style: { marginTop: "1.5rem" }, children: [
      /* @__PURE__ */ g("h3", { style: { color: "#f1f5f9", fontSize: "0.95rem", marginBottom: "0.75rem" }, children: [
        "Versions of ",
        /* @__PURE__ */ l("span", { style: { color: "#6366f1" }, children: h })
      ] }),
      v ? /* @__PURE__ */ l("div", { style: { color: "#64748b" }, children: "Loading versions..." }) : /* @__PURE__ */ g("table", { "data-testid": "ruleset-versions-table", style: k.table, children: [
        /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Version", "Status", "Created", "Actions"].map((S) => /* @__PURE__ */ l("th", { style: k.th, children: S }, S)) }) }),
        /* @__PURE__ */ l("tbody", { children: c.length === 0 ? /* @__PURE__ */ l("tr", { children: /* @__PURE__ */ l("td", { colSpan: 4, style: { ...k.td, textAlign: "center", color: "#64748b" }, children: "No versions" }) }) : c.map((S, O) => /* @__PURE__ */ g("tr", { style: k.tr, children: [
          /* @__PURE__ */ l("td", { style: k.td, children: S.version }),
          /* @__PURE__ */ l("td", { style: k.td, children: /* @__PURE__ */ l("span", { style: { color: S.status === "AVAILABLE" ? "#4ade80" : S.status === "LOCKED" ? "#fbbf24" : "#60a5fa" }, children: S.status }) }),
          /* @__PURE__ */ l("td", { style: k.td, children: S.createdAt || S.created || "—" }),
          /* @__PURE__ */ g("td", { style: k.td, children: [
            S.status === "OPEN" && /* @__PURE__ */ l("button", { "data-testid": "lock-button", onClick: (j) => {
              j.stopPropagation(), w(h, S.version);
            }, style: k.link, children: "🔒 Lock" }),
            S.status === "LOCKED" && /* @__PURE__ */ l("button", { onClick: (j) => {
              j.stopPropagation(), C(h, S.version);
            }, style: k.link, children: "🔓 Unlock" })
          ] })
        ] }, O)) })
      ] })
    ] })
  ] });
}
const k = {
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  link: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: "0.75rem" },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" }
}, ii = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: si
}, Symbol.toStringTag, { value: "Module" }));
function oi() {
  const [t, e] = P([]), [r, n] = P(!0), [s, o] = P(!1), [i, a] = P({ appName: "", appVersion: "01.01.01", builtOnApplication: "", description: "" }), [h, p] = P(null), c = () => {
    n(!0), fetch("/api/v1/rules?ruleType=Rule-Application").then((f) => f.json()).then((f) => e(Array.isArray(f) ? f : [])).catch(() => e([])).finally(() => n(!1));
  };
  Me(() => {
    c();
  }, []);
  const m = (f, u) => a((w) => ({ ...w, [f]: u })), v = () => {
    i.appName && fetch("/api/v1/rules", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ruleType: "Rule-Application",
        ruleName: i.appName,
        content: {
          applicationName: i.appName,
          applicationVersion: i.appVersion,
          builtOnApplication: i.builtOnApplication || null,
          description: i.description
        }
      })
    }).then(() => {
      o(!1), a({ appName: "", appVersion: "01.01.01", builtOnApplication: "", description: "" }), c();
    });
  }, R = h ? t.find((f) => (f.ruleName || f.applicationName) === h) : null, y = (R == null ? void 0 : R.content) || {};
  return /* @__PURE__ */ g("div", { "data-testid": "application-manager-page", style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "🏗️ Application Manager" }),
      /* @__PURE__ */ l("button", { "data-testid": "create-app-button", onClick: () => o(!s), style: I.btnPri, children: "+ Create Application" })
    ] }),
    s && /* @__PURE__ */ g("div", { style: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "1rem", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ g("div", { style: I.field, children: [
        /* @__PURE__ */ l("label", { style: I.label, children: "Application Name" }),
        /* @__PURE__ */ l(
          "input",
          {
            "data-testid": "app-name-input",
            style: I.input,
            value: i.appName,
            onChange: (f) => m("appName", f.target.value),
            placeholder: "e.g. FeCredit-Loan"
          }
        )
      ] }),
      /* @__PURE__ */ g("div", { style: I.field, children: [
        /* @__PURE__ */ l("label", { style: I.label, children: "Version" }),
        /* @__PURE__ */ l(
          "input",
          {
            "data-testid": "app-version-input",
            style: I.input,
            value: i.appVersion,
            onChange: (f) => m("appVersion", f.target.value)
          }
        )
      ] }),
      /* @__PURE__ */ g("div", { style: I.field, children: [
        /* @__PURE__ */ l("label", { style: I.label, children: "Built-On Application" }),
        /* @__PURE__ */ g(
          "select",
          {
            "data-testid": "built-on-select",
            style: I.input,
            value: i.builtOnApplication,
            onChange: (f) => m("builtOnApplication", f.target.value),
            children: [
              /* @__PURE__ */ l("option", { value: "", children: "— None —" }),
              t.map((f, u) => /* @__PURE__ */ l("option", { value: f.ruleName || f.applicationName, children: f.ruleName || f.applicationName }, u))
            ]
          }
        )
      ] }),
      /* @__PURE__ */ g("div", { style: I.field, children: [
        /* @__PURE__ */ l("label", { style: I.label, children: "Description" }),
        /* @__PURE__ */ l(
          "input",
          {
            style: I.input,
            value: i.description,
            onChange: (f) => m("description", f.target.value),
            placeholder: "Description"
          }
        )
      ] }),
      /* @__PURE__ */ l("button", { "data-testid": "save-button", onClick: v, style: I.btnPri, children: "Save" })
    ] }),
    r ? /* @__PURE__ */ l("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ g("table", { "data-testid": "app-table", style: I.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Application", "Version", "Built-On", "Status"].map((f) => /* @__PURE__ */ l("th", { style: I.th, children: f }, f)) }) }),
      /* @__PURE__ */ l("tbody", { children: t.length === 0 ? /* @__PURE__ */ l("tr", { children: /* @__PURE__ */ l("td", { colSpan: 4, style: { ...I.td, textAlign: "center", color: "#64748b" }, children: "No applications" }) }) : t.map((f, u) => {
        var S;
        const w = f.ruleName || f.applicationName || ((S = f.content) == null ? void 0 : S.applicationName), C = f.content || {};
        return /* @__PURE__ */ g(
          "tr",
          {
            style: { ...I.tr, cursor: "pointer", background: h === w ? "#1e293b" : "transparent" },
            onClick: () => p(w),
            children: [
              /* @__PURE__ */ l("td", { style: I.td, children: w }),
              /* @__PURE__ */ l("td", { style: I.td, children: C.applicationVersion || f.version || "—" }),
              /* @__PURE__ */ l("td", { style: I.td, children: C.builtOnApplication || "—" }),
              /* @__PURE__ */ l("td", { style: I.td, children: /* @__PURE__ */ l("span", { style: { color: (f.status || C.status) === "ACTIVE" ? "#4ade80" : "#60a5fa" }, children: f.status || C.status || "DRAFT" }) })
            ]
          },
          u
        );
      }) })
    ] }),
    R && /* @__PURE__ */ g("div", { style: { marginTop: "1.5rem" }, children: [
      /* @__PURE__ */ g("h3", { style: { color: "#f1f5f9", fontSize: "0.95rem", marginBottom: "0.75rem" }, children: [
        "📋 ",
        /* @__PURE__ */ l("span", { style: { color: "#6366f1" }, children: h }),
        " Details"
      ] }),
      /* @__PURE__ */ g("div", { style: { display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }, children: [
        /* @__PURE__ */ g("div", { children: [
          /* @__PURE__ */ l("h4", { style: { color: "#94a3b8", fontSize: "0.78rem", textTransform: "uppercase", marginBottom: "0.5rem" }, children: "Rulesets" }),
          (y.applicationRulesets || []).length === 0 ? /* @__PURE__ */ l("div", { style: { color: "#475569", fontSize: "0.8rem" }, children: "No rulesets configured" }) : (y.applicationRulesets || []).map((f, u) => /* @__PURE__ */ g("div", { style: { color: "#e2e8f0", fontSize: "0.8rem", padding: "0.25rem 0" }, children: [
            "📦 ",
            f.rulesetName || f,
            " ",
            f.rulesetVersion ? `(${f.rulesetVersion})` : ""
          ] }, u))
        ] }),
        /* @__PURE__ */ g("div", { children: [
          /* @__PURE__ */ l("h4", { style: { color: "#94a3b8", fontSize: "0.78rem", textTransform: "uppercase", marginBottom: "0.5rem" }, children: "Case Types" }),
          (y.caseTypeIds || []).length === 0 ? /* @__PURE__ */ l("div", { style: { color: "#475569", fontSize: "0.8rem" }, children: "No case types" }) : (y.caseTypeIds || []).map((f, u) => /* @__PURE__ */ g("div", { style: { color: "#e2e8f0", fontSize: "0.8rem", padding: "0.25rem 0" }, children: [
            "💼 ",
            f
          ] }, u))
        ] })
      ] }),
      y.description && /* @__PURE__ */ l("div", { style: { marginTop: "0.75rem", color: "#94a3b8", fontSize: "0.8rem" }, children: y.description })
    ] })
  ] });
}
const I = {
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" }
}, ai = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: oi
}, Symbol.toStringTag, { value: "Module" })), et = "/api/v1";
function li() {
  const [t, e] = P([]), [r, n] = P(!0), [s, o] = P(!1), [i, a] = P({ productName: "", productVersion: "01.01.01", applications: "", includeDataTypes: !1, includeOperators: !1 }), [h, p] = P(!1), c = (f, u) => a((w) => ({ ...w, [f]: u })), m = Tr(async () => {
    n(!0);
    try {
      const f = await fetch(`${et}/rules?ruleType=Rule-Admin-Product`);
      e(f.ok ? await f.json() : []);
    } catch {
      e([]);
    } finally {
      n(!1);
    }
  }, []);
  Me(() => {
    m();
  }, [m]);
  const v = async () => {
    if (i.productName.trim()) {
      p(!0);
      try {
        await fetch(`${et}/rules`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ruleType: "Rule-Admin-Product",
            content: {
              productName: i.productName,
              productVersion: i.productVersion,
              applications: i.applications.split(",").map((f) => f.trim()).filter(Boolean),
              includeDataTypes: i.includeDataTypes,
              includeOperators: i.includeOperators
            }
          })
        }), o(!1), a({ productName: "", productVersion: "01.01.01", applications: "", includeDataTypes: !1, includeOperators: !1 }), m();
      } finally {
        p(!1);
      }
    }
  }, R = async (f) => {
    const u = await fetch(`${et}/devops/rap/export?ruleset=${encodeURIComponent(f)}`);
    if (!u.ok) return alert("Export failed");
    const w = await u.blob(), C = document.createElement("a");
    C.href = URL.createObjectURL(w), C.download = `${f}.zip`, C.click(), URL.revokeObjectURL(C.href);
  };
  return /* @__PURE__ */ g("div", { "data-testid": "product-package-page", style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "📦 Product Packages (RAP)" }),
      /* @__PURE__ */ g("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ l("button", { "data-testid": "import-rap-button", onClick: async () => {
          const f = document.createElement("input");
          f.type = "file", f.accept = ".zip", f.onchange = async () => {
            var S;
            const u = (S = f.files) == null ? void 0 : S[0];
            if (!u) return;
            const w = new FormData();
            w.append("file", u);
            const C = await fetch(`${et}/devops/rap/import`, { method: "POST", body: w });
            alert(C.ok ? "Import successful" : "Import failed"), m();
          }, f.click();
        }, style: L.btnSec, children: "📥 Import RAP" }),
        /* @__PURE__ */ l("button", { "data-testid": "create-product-button", onClick: () => o((f) => !f), style: L.btnPri, children: "+ New Product" })
      ] })
    ] }),
    s && /* @__PURE__ */ g("div", { style: L.formCard, children: [
      /* @__PURE__ */ g("div", { style: L.field, children: [
        /* @__PURE__ */ l("label", { style: L.label, children: "Product Name" }),
        /* @__PURE__ */ l("input", { "data-testid": "product-name-input", style: L.input, value: i.productName, onChange: (f) => c("productName", f.target.value), placeholder: "e.g. MyApp" })
      ] }),
      /* @__PURE__ */ g("div", { style: L.field, children: [
        /* @__PURE__ */ l("label", { style: L.label, children: "Version" }),
        /* @__PURE__ */ l("input", { style: L.input, value: i.productVersion, onChange: (f) => c("productVersion", f.target.value) })
      ] }),
      /* @__PURE__ */ g("div", { style: L.field, children: [
        /* @__PURE__ */ l("label", { style: L.label, children: "Applications (comma-separated)" }),
        /* @__PURE__ */ l("input", { style: L.input, value: i.applications, onChange: (f) => c("applications", f.target.value), placeholder: "e.g. LoanApp, OnboardingApp" })
      ] }),
      /* @__PURE__ */ g("div", { style: { display: "flex", gap: "1.5rem", marginBottom: "0.75rem" }, children: [
        /* @__PURE__ */ g("label", { style: { ...L.label, display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }, children: [
          /* @__PURE__ */ l("input", { type: "checkbox", checked: i.includeDataTypes, onChange: (f) => c("includeDataTypes", f.target.checked) }),
          " Include Data Types"
        ] }),
        /* @__PURE__ */ g("label", { style: { ...L.label, display: "flex", alignItems: "center", gap: "0.4rem", cursor: "pointer" }, children: [
          /* @__PURE__ */ l("input", { type: "checkbox", checked: i.includeOperators, onChange: (f) => c("includeOperators", f.target.checked) }),
          " Include Operators"
        ] })
      ] }),
      /* @__PURE__ */ l("button", { "data-testid": "save-button", onClick: v, disabled: h, style: L.btnPri, children: h ? "Saving..." : "💾 Save Product" })
    ] }),
    r ? /* @__PURE__ */ l("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ g("table", { "data-testid": "product-table", style: L.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Product Name", "Version", "Applications", "Actions"].map((f) => /* @__PURE__ */ l("th", { style: L.th, children: f }, f)) }) }),
      /* @__PURE__ */ l("tbody", { children: t.length === 0 ? /* @__PURE__ */ l("tr", { children: /* @__PURE__ */ l("td", { colSpan: 4, style: { ...L.td, textAlign: "center", color: "#64748b" }, children: "No products found" }) }) : t.map((f, u) => {
        var w, C, S;
        return /* @__PURE__ */ g("tr", { style: L.tr, children: [
          /* @__PURE__ */ l("td", { style: L.td, children: ((w = f.content) == null ? void 0 : w.productName) ?? f.ruleName ?? "—" }),
          /* @__PURE__ */ l("td", { style: L.td, children: ((C = f.content) == null ? void 0 : C.productVersion) ?? "—" }),
          /* @__PURE__ */ l("td", { style: L.td, children: (((S = f.content) == null ? void 0 : S.applications) ?? []).join(", ") || "—" }),
          /* @__PURE__ */ l("td", { style: L.td, children: /* @__PURE__ */ l("button", { "data-testid": "export-rap-button", onClick: () => {
            var O;
            return R(((O = f.content) == null ? void 0 : O.productName) ?? f.ruleName);
          }, style: L.link, children: "📤 Export" }) })
        ] }, u);
      }) })
    ] })
  ] });
}
const L = {
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  formCard: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "1rem", marginBottom: "1rem" },
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  btnSec: { padding: "0.45rem 1rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.8rem" },
  link: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: "0.75rem" }
}, ci = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: li
}, Symbol.toStringTag, { value: "Module" })), wt = "/api/v1";
function di() {
  const [t, e] = P([]), [r, n] = P(!0), [s, o] = P(!1), [i, a] = P({ patchName: "", description: "", includedRules: [], ruleInput: "" }), [h, p] = P(!1), c = (u, w) => a((C) => ({ ...C, [u]: w })), m = Tr(async () => {
    n(!0);
    try {
      const u = await fetch(`${wt}/rules?ruleType=Rule-Admin-Patch`);
      e(u.ok ? await u.json() : []);
    } catch {
      e([]);
    } finally {
      n(!1);
    }
  }, []);
  Me(() => {
    m();
  }, [m]);
  const v = () => {
    const u = i.ruleInput.trim();
    u && !i.includedRules.includes(u) && (c("includedRules", [...i.includedRules, u]), c("ruleInput", ""));
  }, R = (u) => c("includedRules", i.includedRules.filter((w) => w !== u)), y = async () => {
    if (i.patchName.trim()) {
      p(!0);
      try {
        await fetch(`${wt}/rules`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ruleType: "Rule-Admin-Patch",
            content: {
              patchName: i.patchName,
              description: i.description,
              includedRules: i.includedRules
            }
          })
        }), o(!1), a({ patchName: "", description: "", includedRules: [], ruleInput: "" }), m();
      } finally {
        p(!1);
      }
    }
  }, f = async (u) => {
    var w;
    confirm(`Apply patch "${((w = u.content) == null ? void 0 : w.patchName) ?? u.ruleName}"?`) && (await fetch(`${wt}/rules`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ruleType: "Rule-Admin-Patch", action: "apply", ruleId: u.id })
    }), alert("Patch applied"), m());
  };
  return /* @__PURE__ */ g("div", { "data-testid": "patch-manager-page", style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h2", { style: { margin: 0, color: "#f1f5f9", fontSize: "1.1rem" }, children: "🩹 Patch Manager" }),
      /* @__PURE__ */ l("button", { "data-testid": "create-patch-button", onClick: () => o((u) => !u), style: F.btnPri, children: "+ New Patch" })
    ] }),
    s && /* @__PURE__ */ g("div", { style: F.formCard, children: [
      /* @__PURE__ */ g("div", { style: F.field, children: [
        /* @__PURE__ */ l("label", { style: F.label, children: "Patch Name" }),
        /* @__PURE__ */ l("input", { "data-testid": "patch-name-input", style: F.input, value: i.patchName, onChange: (u) => c("patchName", u.target.value), placeholder: "e.g. PATCH-2025-06" })
      ] }),
      /* @__PURE__ */ g("div", { style: F.field, children: [
        /* @__PURE__ */ l("label", { style: F.label, children: "Description" }),
        /* @__PURE__ */ l("input", { style: F.input, value: i.description, onChange: (u) => c("description", u.target.value), placeholder: "Patch description" })
      ] }),
      /* @__PURE__ */ g("div", { style: F.field, children: [
        /* @__PURE__ */ l("label", { style: F.label, children: "Included Rules" }),
        /* @__PURE__ */ g("div", { style: { display: "flex", gap: "0.5rem" }, children: [
          /* @__PURE__ */ l("input", { style: { ...F.input, flex: 1 }, value: i.ruleInput, onChange: (u) => c("ruleInput", u.target.value), onKeyDown: (u) => u.key === "Enter" && (u.preventDefault(), v()), placeholder: "Rule name → press Enter or Add" }),
          /* @__PURE__ */ l("button", { "data-testid": "add-rule-button", onClick: v, style: F.btnSec, children: "Add" })
        ] }),
        /* @__PURE__ */ l("ul", { "data-testid": "included-rules-list", style: { listStyle: "none", padding: 0, margin: "0.5rem 0 0" }, children: i.includedRules.map((u) => /* @__PURE__ */ g("li", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", padding: "0.3rem 0.5rem", background: "#0f172a", borderRadius: "0.25rem", marginBottom: "0.25rem", fontSize: "0.78rem", color: "#e2e8f0" }, children: [
          u,
          /* @__PURE__ */ l("button", { onClick: () => R(u), style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.75rem" }, children: "✕" })
        ] }, u)) })
      ] }),
      /* @__PURE__ */ l("button", { "data-testid": "save-button", onClick: y, disabled: h, style: F.btnPri, children: h ? "Saving..." : "💾 Save Patch" })
    ] }),
    r ? /* @__PURE__ */ l("div", { style: { color: "#64748b" }, children: "Loading..." }) : /* @__PURE__ */ g("table", { "data-testid": "patch-table", style: F.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Patch Name", "Description", "Rules", "Actions"].map((u) => /* @__PURE__ */ l("th", { style: F.th, children: u }, u)) }) }),
      /* @__PURE__ */ l("tbody", { children: t.length === 0 ? /* @__PURE__ */ l("tr", { children: /* @__PURE__ */ l("td", { colSpan: 4, style: { ...F.td, textAlign: "center", color: "#64748b" }, children: "No patches found" }) }) : t.map((u, w) => {
        var C, S, O;
        return /* @__PURE__ */ g("tr", { style: F.tr, children: [
          /* @__PURE__ */ l("td", { style: F.td, children: ((C = u.content) == null ? void 0 : C.patchName) ?? u.ruleName ?? "—" }),
          /* @__PURE__ */ l("td", { style: F.td, children: ((S = u.content) == null ? void 0 : S.description) ?? "—" }),
          /* @__PURE__ */ g("td", { style: F.td, children: [
            (((O = u.content) == null ? void 0 : O.includedRules) ?? []).length,
            " rules"
          ] }),
          /* @__PURE__ */ l("td", { style: F.td, children: /* @__PURE__ */ l("button", { "data-testid": "apply-patch-button", onClick: () => f(u), style: F.link, children: "⚡ Apply" }) })
        ] }, w);
      }) })
    ] })
  ] });
}
const F = {
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #334155", fontSize: "0.72rem", textTransform: "uppercase" },
  tr: { borderBottom: "1px solid #1e293b" },
  td: { padding: "0.6rem 0.75rem", color: "#e2e8f0" },
  formCard: { background: "#1e293b", border: "1px solid #334155", borderRadius: "0.5rem", padding: "1rem", marginBottom: "1rem" },
  field: { marginBottom: "0.75rem" },
  label: { display: "block", fontSize: "0.75rem", color: "#94a3b8", marginBottom: "0.25rem", fontWeight: 600 },
  input: { width: "100%", padding: "0.45rem 0.6rem", background: "#0f172a", border: "1px solid #334155", borderRadius: "0.375rem", color: "#e2e8f0", fontSize: "0.82rem" },
  btnPri: { padding: "0.45rem 1rem", background: "#6366f1", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.8rem", fontWeight: 600 },
  btnSec: { padding: "0.45rem 1rem", background: "transparent", border: "1px solid #475569", borderRadius: "0.375rem", color: "#e2e8f0", cursor: "pointer", fontSize: "0.8rem" },
  link: { background: "none", border: "none", color: "#6366f1", cursor: "pointer", fontSize: "0.75rem" }
}, ui = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: di
}, Symbol.toStringTag, { value: "Module" }));
var pt = class {
  constructor() {
    this.listeners = /* @__PURE__ */ new Set(), this.subscribe = this.subscribe.bind(this);
  }
  subscribe(t) {
    return this.listeners.add(t), this.onSubscribe(), () => {
      this.listeners.delete(t), this.onUnsubscribe();
    };
  }
  hasListeners() {
    return this.listeners.size > 0;
  }
  onSubscribe() {
  }
  onUnsubscribe() {
  }
}, Oe, he, _e, Or, fi = (Or = class extends pt {
  constructor() {
    super();
    T(this, Oe);
    T(this, he);
    T(this, _e);
    x(this, _e, (e) => {
      if (typeof window < "u" && window.addEventListener) {
        const r = () => e();
        return window.addEventListener("visibilitychange", r, !1), () => {
          window.removeEventListener("visibilitychange", r);
        };
      }
    });
  }
  onSubscribe() {
    b(this, he) || this.setEventListener(b(this, _e));
  }
  onUnsubscribe() {
    var e;
    this.hasListeners() || ((e = b(this, he)) == null || e.call(this), x(this, he, void 0));
  }
  setEventListener(e) {
    var r;
    x(this, _e, e), (r = b(this, he)) == null || r.call(this), x(this, he, e((n) => {
      typeof n == "boolean" ? this.setFocused(n) : this.onFocus();
    }));
  }
  setFocused(e) {
    b(this, Oe) !== e && (x(this, Oe, e), this.onFocus());
  }
  onFocus() {
    const e = this.isFocused();
    this.listeners.forEach((r) => {
      r(e);
    });
  }
  isFocused() {
    var e;
    return typeof b(this, Oe) == "boolean" ? b(this, Oe) : ((e = globalThis.document) == null ? void 0 : e.visibilityState) !== "hidden";
  }
}, Oe = new WeakMap(), he = new WeakMap(), _e = new WeakMap(), Or), hi = new fi(), pi = {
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
  setTimeout: (t, e) => setTimeout(t, e),
  clearTimeout: (t) => clearTimeout(t),
  setInterval: (t, e) => setInterval(t, e),
  clearInterval: (t) => clearInterval(t)
}, pe, Dt, xr, mi = (xr = class {
  constructor() {
    // We cannot have TimeoutManager<T> as we must instantiate it with a concrete
    // type at app boot; and if we leave that type, then any new timer provider
    // would need to support ReturnType<typeof setTimeout>, which is infeasible.
    //
    // We settle for type safety for the TimeoutProvider type, and accept that
    // this class is unsafe internally to allow for extension.
    T(this, pe, pi);
    T(this, Dt, !1);
  }
  setTimeoutProvider(t) {
    x(this, pe, t);
  }
  setTimeout(t, e) {
    return b(this, pe).setTimeout(t, e);
  }
  clearTimeout(t) {
    b(this, pe).clearTimeout(t);
  }
  setInterval(t, e) {
    return b(this, pe).setInterval(t, e);
  }
  clearInterval(t) {
    b(this, pe).clearInterval(t);
  }
}, pe = new WeakMap(), Dt = new WeakMap(), xr), tt = new mi();
function bi(t) {
  setTimeout(t, 0);
}
var yi = typeof window > "u" || "Deno" in globalThis;
function at() {
}
function mr(t) {
  return typeof t == "number" && t >= 0 && t !== 1 / 0;
}
function gi(t, e) {
  return Math.max(t + (e || 0) - Date.now(), 0);
}
function qe(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function ee(t, e) {
  return typeof t == "function" ? t(e) : t;
}
function br(t) {
  return JSON.stringify(
    t,
    (e, r) => At(r) ? Object.keys(r).sort().reduce((n, s) => (n[s] = r[s], n), {}) : r
  );
}
var Si = Object.prototype.hasOwnProperty;
function Zr(t, e, r = 0) {
  if (t === e)
    return t;
  if (r > 500) return e;
  const n = yr(t) && yr(e);
  if (!n && !(At(t) && At(e))) return e;
  const o = (n ? t : Object.keys(t)).length, i = n ? e : Object.keys(e), a = i.length, h = n ? new Array(a) : {};
  let p = 0;
  for (let c = 0; c < a; c++) {
    const m = n ? c : i[c], v = t[m], R = e[m];
    if (v === R) {
      h[m] = v, (n ? c < o : Si.call(t, m)) && p++;
      continue;
    }
    if (v === null || R === null || typeof v != "object" || typeof R != "object") {
      h[m] = R;
      continue;
    }
    const y = Zr(v, R, r + 1);
    h[m] = y, y === v && p++;
  }
  return o === a && p === o ? t : h;
}
function lt(t, e) {
  if (!e || Object.keys(t).length !== Object.keys(e).length)
    return !1;
  for (const r in t)
    if (t[r] !== e[r])
      return !1;
  return !0;
}
function yr(t) {
  return Array.isArray(t) && t.length === Object.keys(t).length;
}
function At(t) {
  if (!gr(t))
    return !1;
  const e = t.constructor;
  if (e === void 0)
    return !0;
  const r = e.prototype;
  return !(!gr(r) || !r.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(t) !== Object.prototype);
}
function gr(t) {
  return Object.prototype.toString.call(t) === "[object Object]";
}
function Sr(t, e, r) {
  return typeof r.structuralSharing == "function" ? r.structuralSharing(t, e) : r.structuralSharing !== !1 ? Zr(t, e) : e;
}
function Ht(t, e) {
  return typeof t == "function" ? t(...e) : !!t;
}
var Pt = /* @__PURE__ */ (() => {
  let t = () => yi;
  return {
    /**
     * Returns whether the current runtime should be treated as a server environment.
     */
    isServer() {
      return t();
    },
    /**
     * Overrides the server check globally.
     */
    setIsServer(e) {
      t = e;
    }
  };
})();
function Rr() {
  let t, e;
  const r = new Promise((s, o) => {
    t = s, e = o;
  });
  r.status = "pending", r.catch(() => {
  });
  function n(s) {
    Object.assign(r, s), delete r.resolve, delete r.reject;
  }
  return r.resolve = (s) => {
    n({
      status: "fulfilled",
      value: s
    }), t(s);
  }, r.reject = (s) => {
    n({
      status: "rejected",
      reason: s
    }), e(s);
  }, r;
}
var Ri = bi;
function vi() {
  let t = [], e = 0, r = (a) => {
    a();
  }, n = (a) => {
    a();
  }, s = Ri;
  const o = (a) => {
    e ? t.push(a) : s(() => {
      r(a);
    });
  }, i = () => {
    const a = t;
    t = [], a.length && s(() => {
      n(() => {
        a.forEach((h) => {
          r(h);
        });
      });
    });
  };
  return {
    batch: (a) => {
      let h;
      e++;
      try {
        h = a();
      } finally {
        e--, e || i();
      }
      return h;
    },
    /**
     * All calls to the wrapped function will be batched.
     */
    batchCalls: (a) => (...h) => {
      o(() => {
        a(...h);
      });
    },
    schedule: o,
    /**
     * Use this method to set a custom notify function.
     * This can be used to for example wrap notifications with `React.act` while running tests.
     */
    setNotifyFunction: (a) => {
      r = a;
    },
    /**
     * Use this method to set a custom function to batch notifications together into a single tick.
     * By default React Query will use the batch function provided by ReactDOM or React Native.
     */
    setBatchNotifyFunction: (a) => {
      n = a;
    },
    setScheduler: (a) => {
      s = a;
    }
  };
}
var mt = vi(), Le, me, Ie, Cr, wi = (Cr = class extends pt {
  constructor() {
    super();
    T(this, Le, !0);
    T(this, me);
    T(this, Ie);
    x(this, Ie, (e) => {
      if (typeof window < "u" && window.addEventListener) {
        const r = () => e(!0), n = () => e(!1);
        return window.addEventListener("online", r, !1), window.addEventListener("offline", n, !1), () => {
          window.removeEventListener("online", r), window.removeEventListener("offline", n);
        };
      }
    });
  }
  onSubscribe() {
    b(this, me) || this.setEventListener(b(this, Ie));
  }
  onUnsubscribe() {
    var e;
    this.hasListeners() || ((e = b(this, me)) == null || e.call(this), x(this, me, void 0));
  }
  setEventListener(e) {
    var r;
    x(this, Ie, e), (r = b(this, me)) == null || r.call(this), x(this, me, e(this.setOnline.bind(this)));
  }
  setOnline(e) {
    b(this, Le) !== e && (x(this, Le, e), this.listeners.forEach((n) => {
      n(e);
    }));
  }
  isOnline() {
    return b(this, Le);
  }
}, Le = new WeakMap(), me = new WeakMap(), Ie = new WeakMap(), Cr), Ei = new wi();
function Oi(t) {
  return (t ?? "online") === "online" ? Ei.isOnline() : !0;
}
function xi(t, e) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: Oi(e.networkMode) ? "fetching" : "paused",
    ...t === void 0 && {
      error: null,
      status: "pending"
    }
  };
}
var q, A, He, $, xe, Fe, ie, be, We, Be, je, Ce, Ae, ye, De, N, Ve, Tt, Nt, kt, _t, Lt, It, Ft, Yr, Ar, Ci = (Ar = class extends pt {
  constructor(e, r) {
    super();
    T(this, N);
    T(this, q);
    T(this, A);
    T(this, He);
    T(this, $);
    T(this, xe);
    T(this, Fe);
    T(this, ie);
    T(this, be);
    T(this, We);
    T(this, Be);
    // This property keeps track of the last query with defined data.
    // It will be used to pass the previous data and query to the placeholder function between renders.
    T(this, je);
    T(this, Ce);
    T(this, Ae);
    T(this, ye);
    T(this, De, /* @__PURE__ */ new Set());
    this.options = r, x(this, q, e), x(this, be, null), x(this, ie, Rr()), this.bindMethods(), this.setOptions(r);
  }
  bindMethods() {
    this.refetch = this.refetch.bind(this);
  }
  onSubscribe() {
    this.listeners.size === 1 && (b(this, A).addObserver(this), vr(b(this, A), this.options) ? _(this, N, Ve).call(this) : this.updateResult(), _(this, N, _t).call(this));
  }
  onUnsubscribe() {
    this.hasListeners() || this.destroy();
  }
  shouldFetchOnReconnect() {
    return Bt(
      b(this, A),
      this.options,
      this.options.refetchOnReconnect
    );
  }
  shouldFetchOnWindowFocus() {
    return Bt(
      b(this, A),
      this.options,
      this.options.refetchOnWindowFocus
    );
  }
  destroy() {
    this.listeners = /* @__PURE__ */ new Set(), _(this, N, Lt).call(this), _(this, N, It).call(this), b(this, A).removeObserver(this);
  }
  setOptions(e) {
    const r = this.options, n = b(this, A);
    if (this.options = b(this, q).defaultQueryOptions(e), this.options.enabled !== void 0 && typeof this.options.enabled != "boolean" && typeof this.options.enabled != "function" && typeof ee(this.options.enabled, b(this, A)) != "boolean")
      throw new Error(
        "Expected enabled to be a boolean or a callback that returns a boolean"
      );
    _(this, N, Ft).call(this), b(this, A).setOptions(this.options), r._defaulted && !lt(this.options, r) && b(this, q).getQueryCache().notify({
      type: "observerOptionsUpdated",
      query: b(this, A),
      observer: this
    });
    const s = this.hasListeners();
    s && wr(
      b(this, A),
      n,
      this.options,
      r
    ) && _(this, N, Ve).call(this), this.updateResult(), s && (b(this, A) !== n || ee(this.options.enabled, b(this, A)) !== ee(r.enabled, b(this, A)) || qe(this.options.staleTime, b(this, A)) !== qe(r.staleTime, b(this, A))) && _(this, N, Tt).call(this);
    const o = _(this, N, Nt).call(this);
    s && (b(this, A) !== n || ee(this.options.enabled, b(this, A)) !== ee(r.enabled, b(this, A)) || o !== b(this, ye)) && _(this, N, kt).call(this, o);
  }
  getOptimisticResult(e) {
    const r = b(this, q).getQueryCache().build(b(this, q), e), n = this.createResult(r, e);
    return Pi(this, n) && (x(this, $, n), x(this, Fe, this.options), x(this, xe, b(this, A).state)), n;
  }
  getCurrentResult() {
    return b(this, $);
  }
  trackResult(e, r) {
    return new Proxy(e, {
      get: (n, s) => (this.trackProp(s), r == null || r(s), s === "promise" && (this.trackProp("data"), !this.options.experimental_prefetchInRender && b(this, ie).status === "pending" && b(this, ie).reject(
        new Error(
          "experimental_prefetchInRender feature flag is not enabled"
        )
      )), Reflect.get(n, s))
    });
  }
  trackProp(e) {
    b(this, De).add(e);
  }
  getCurrentQuery() {
    return b(this, A);
  }
  refetch({ ...e } = {}) {
    return this.fetch({
      ...e
    });
  }
  fetchOptimistic(e) {
    const r = b(this, q).defaultQueryOptions(e), n = b(this, q).getQueryCache().build(b(this, q), r);
    return n.fetch().then(() => this.createResult(n, r));
  }
  fetch(e) {
    return _(this, N, Ve).call(this, {
      ...e,
      cancelRefetch: e.cancelRefetch ?? !0
    }).then(() => (this.updateResult(), b(this, $)));
  }
  createResult(e, r) {
    var Re;
    const n = b(this, A), s = this.options, o = b(this, $), i = b(this, xe), a = b(this, Fe), p = e !== n ? e.state : b(this, He), { state: c } = e;
    let m = { ...c }, v = !1, R;
    if (r._optimisticResults) {
      const M = this.hasListeners(), ce = !M && vr(e, r), se = M && wr(e, n, r, s);
      (ce || se) && (m = {
        ...m,
        ...xi(c.data, e.options)
      }), r._optimisticResults === "isRestoring" && (m.fetchStatus = "idle");
    }
    let { error: y, errorUpdatedAt: f, status: u } = m;
    R = m.data;
    let w = !1;
    if (r.placeholderData !== void 0 && R === void 0 && u === "pending") {
      let M;
      o != null && o.isPlaceholderData && r.placeholderData === (a == null ? void 0 : a.placeholderData) ? (M = o.data, w = !0) : M = typeof r.placeholderData == "function" ? r.placeholderData(
        (Re = b(this, je)) == null ? void 0 : Re.state.data,
        b(this, je)
      ) : r.placeholderData, M !== void 0 && (u = "success", R = Sr(
        o == null ? void 0 : o.data,
        M,
        r
      ), v = !0);
    }
    if (r.select && R !== void 0 && !w)
      if (o && R === (i == null ? void 0 : i.data) && r.select === b(this, We))
        R = b(this, Be);
      else
        try {
          x(this, We, r.select), R = r.select(R), R = Sr(o == null ? void 0 : o.data, R, r), x(this, Be, R), x(this, be, null);
        } catch (M) {
          x(this, be, M);
        }
    b(this, be) && (y = b(this, be), R = b(this, Be), f = Date.now(), u = "error");
    const C = m.fetchStatus === "fetching", S = u === "pending", O = u === "error", j = S && C, re = R !== void 0, Q = {
      status: u,
      fetchStatus: m.fetchStatus,
      isPending: S,
      isSuccess: u === "success",
      isError: O,
      isInitialLoading: j,
      isLoading: j,
      data: R,
      dataUpdatedAt: m.dataUpdatedAt,
      error: y,
      errorUpdatedAt: f,
      failureCount: m.fetchFailureCount,
      failureReason: m.fetchFailureReason,
      errorUpdateCount: m.errorUpdateCount,
      isFetched: e.isFetched(),
      isFetchedAfterMount: m.dataUpdateCount > p.dataUpdateCount || m.errorUpdateCount > p.errorUpdateCount,
      isFetching: C,
      isRefetching: C && !S,
      isLoadingError: O && !re,
      isPaused: m.fetchStatus === "paused",
      isPlaceholderData: v,
      isRefetchError: O && re,
      isStale: Wt(e, r),
      refetch: this.refetch,
      promise: b(this, ie),
      isEnabled: ee(r.enabled, e) !== !1
    };
    if (this.options.experimental_prefetchInRender) {
      const M = Q.data !== void 0, ce = Q.status === "error" && !M, se = (ve) => {
        ce ? ve.reject(Q.error) : M && ve.resolve(Q.data);
      }, de = () => {
        const ve = x(this, ie, Q.promise = Rr());
        se(ve);
      }, G = b(this, ie);
      switch (G.status) {
        case "pending":
          e.queryHash === n.queryHash && se(G);
          break;
        case "fulfilled":
          (ce || Q.data !== G.value) && de();
          break;
        case "rejected":
          (!ce || Q.error !== G.reason) && de();
          break;
      }
    }
    return Q;
  }
  updateResult() {
    const e = b(this, $), r = this.createResult(b(this, A), this.options);
    if (x(this, xe, b(this, A).state), x(this, Fe, this.options), b(this, xe).data !== void 0 && x(this, je, b(this, A)), lt(r, e))
      return;
    x(this, $, r);
    const n = () => {
      if (!e)
        return !0;
      const { notifyOnChangeProps: s } = this.options, o = typeof s == "function" ? s() : s;
      if (o === "all" || !o && !b(this, De).size)
        return !0;
      const i = new Set(
        o ?? b(this, De)
      );
      return this.options.throwOnError && i.add("error"), Object.keys(b(this, $)).some((a) => {
        const h = a;
        return b(this, $)[h] !== e[h] && i.has(h);
      });
    };
    _(this, N, Yr).call(this, { listeners: n() });
  }
  onQueryUpdate() {
    this.updateResult(), this.hasListeners() && _(this, N, _t).call(this);
  }
}, q = new WeakMap(), A = new WeakMap(), He = new WeakMap(), $ = new WeakMap(), xe = new WeakMap(), Fe = new WeakMap(), ie = new WeakMap(), be = new WeakMap(), We = new WeakMap(), Be = new WeakMap(), je = new WeakMap(), Ce = new WeakMap(), Ae = new WeakMap(), ye = new WeakMap(), De = new WeakMap(), N = new WeakSet(), Ve = function(e) {
  _(this, N, Ft).call(this);
  let r = b(this, A).fetch(
    this.options,
    e
  );
  return e != null && e.throwOnError || (r = r.catch(at)), r;
}, Tt = function() {
  _(this, N, Lt).call(this);
  const e = qe(
    this.options.staleTime,
    b(this, A)
  );
  if (Pt.isServer() || b(this, $).isStale || !mr(e))
    return;
  const n = gi(b(this, $).dataUpdatedAt, e) + 1;
  x(this, Ce, tt.setTimeout(() => {
    b(this, $).isStale || this.updateResult();
  }, n));
}, Nt = function() {
  return (typeof this.options.refetchInterval == "function" ? this.options.refetchInterval(b(this, A)) : this.options.refetchInterval) ?? !1;
}, kt = function(e) {
  _(this, N, It).call(this), x(this, ye, e), !(Pt.isServer() || ee(this.options.enabled, b(this, A)) === !1 || !mr(b(this, ye)) || b(this, ye) === 0) && x(this, Ae, tt.setInterval(() => {
    (this.options.refetchIntervalInBackground || hi.isFocused()) && _(this, N, Ve).call(this);
  }, b(this, ye)));
}, _t = function() {
  _(this, N, Tt).call(this), _(this, N, kt).call(this, _(this, N, Nt).call(this));
}, Lt = function() {
  b(this, Ce) && (tt.clearTimeout(b(this, Ce)), x(this, Ce, void 0));
}, It = function() {
  b(this, Ae) && (tt.clearInterval(b(this, Ae)), x(this, Ae, void 0));
}, Ft = function() {
  const e = b(this, q).getQueryCache().build(b(this, q), this.options);
  if (e === b(this, A))
    return;
  const r = b(this, A);
  x(this, A, e), x(this, He, e.state), this.hasListeners() && (r == null || r.removeObserver(this), e.addObserver(this));
}, Yr = function(e) {
  mt.batch(() => {
    e.listeners && this.listeners.forEach((r) => {
      r(b(this, $));
    }), b(this, q).getQueryCache().notify({
      query: b(this, A),
      type: "observerResultsUpdated"
    });
  });
}, Ar);
function Ai(t, e) {
  return ee(e.enabled, t) !== !1 && t.state.data === void 0 && !(t.state.status === "error" && e.retryOnMount === !1);
}
function vr(t, e) {
  return Ai(t, e) || t.state.data !== void 0 && Bt(t, e, e.refetchOnMount);
}
function Bt(t, e, r) {
  if (ee(e.enabled, t) !== !1 && qe(e.staleTime, t) !== "static") {
    const n = typeof r == "function" ? r(t) : r;
    return n === "always" || n !== !1 && Wt(t, e);
  }
  return !1;
}
function wr(t, e, r, n) {
  return (t !== e || ee(n.enabled, t) === !1) && (!r.suspense || t.state.status !== "error") && Wt(t, r);
}
function Wt(t, e) {
  return ee(e.enabled, t) !== !1 && t.isStaleByTime(qe(e.staleTime, t));
}
function Pi(t, e) {
  return !lt(t.getCurrentResult(), e);
}
function Ti() {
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
var oe, ge, H, ae, le, it, jt, Pr, Ni = (Pr = class extends pt {
  constructor(e, r) {
    super();
    T(this, le);
    T(this, oe);
    T(this, ge);
    T(this, H);
    T(this, ae);
    x(this, oe, e), this.setOptions(r), this.bindMethods(), _(this, le, it).call(this);
  }
  bindMethods() {
    this.mutate = this.mutate.bind(this), this.reset = this.reset.bind(this);
  }
  setOptions(e) {
    var n;
    const r = this.options;
    this.options = b(this, oe).defaultMutationOptions(e), lt(this.options, r) || b(this, oe).getMutationCache().notify({
      type: "observerOptionsUpdated",
      mutation: b(this, H),
      observer: this
    }), r != null && r.mutationKey && this.options.mutationKey && br(r.mutationKey) !== br(this.options.mutationKey) ? this.reset() : ((n = b(this, H)) == null ? void 0 : n.state.status) === "pending" && b(this, H).setOptions(this.options);
  }
  onUnsubscribe() {
    var e;
    this.hasListeners() || (e = b(this, H)) == null || e.removeObserver(this);
  }
  onMutationUpdate(e) {
    _(this, le, it).call(this), _(this, le, jt).call(this, e);
  }
  getCurrentResult() {
    return b(this, ge);
  }
  reset() {
    var e;
    (e = b(this, H)) == null || e.removeObserver(this), x(this, H, void 0), _(this, le, it).call(this), _(this, le, jt).call(this);
  }
  mutate(e, r) {
    var n;
    return x(this, ae, r), (n = b(this, H)) == null || n.removeObserver(this), x(this, H, b(this, oe).getMutationCache().build(b(this, oe), this.options)), b(this, H).addObserver(this), b(this, H).execute(e);
  }
}, oe = new WeakMap(), ge = new WeakMap(), H = new WeakMap(), ae = new WeakMap(), le = new WeakSet(), it = function() {
  var r;
  const e = ((r = b(this, H)) == null ? void 0 : r.state) ?? Ti();
  x(this, ge, {
    ...e,
    isPending: e.status === "pending",
    isSuccess: e.status === "success",
    isError: e.status === "error",
    isIdle: e.status === "idle",
    mutate: this.mutate,
    reset: this.reset
  });
}, jt = function(e) {
  mt.batch(() => {
    var r, n, s, o, i, a, h, p;
    if (b(this, ae) && this.hasListeners()) {
      const c = b(this, ge).variables, m = b(this, ge).context, v = {
        client: b(this, oe),
        meta: this.options.meta,
        mutationKey: this.options.mutationKey
      };
      if ((e == null ? void 0 : e.type) === "success") {
        try {
          (n = (r = b(this, ae)).onSuccess) == null || n.call(
            r,
            e.data,
            c,
            m,
            v
          );
        } catch (R) {
          Promise.reject(R);
        }
        try {
          (o = (s = b(this, ae)).onSettled) == null || o.call(
            s,
            e.data,
            null,
            c,
            m,
            v
          );
        } catch (R) {
          Promise.reject(R);
        }
      } else if ((e == null ? void 0 : e.type) === "error") {
        try {
          (a = (i = b(this, ae)).onError) == null || a.call(
            i,
            e.error,
            c,
            m,
            v
          );
        } catch (R) {
          Promise.reject(R);
        }
        try {
          (p = (h = b(this, ae)).onSettled) == null || p.call(
            h,
            void 0,
            e.error,
            c,
            m,
            v
          );
        } catch (R) {
          Promise.reject(R);
        }
      }
    }
    this.listeners.forEach((c) => {
      c(b(this, ge));
    });
  });
}, Pr), ki = D.createContext(
  void 0
), Jt = (t) => {
  const e = D.useContext(ki);
  if (!e)
    throw new Error("No QueryClient set, use QueryClientProvider to set one");
  return e;
}, en = D.createContext(!1), _i = () => D.useContext(en);
en.Provider;
function Li() {
  let t = !1;
  return {
    clearReset: () => {
      t = !1;
    },
    reset: () => {
      t = !0;
    },
    isReset: () => t
  };
}
var Ii = D.createContext(Li()), Fi = () => D.useContext(Ii), Bi = (t, e, r) => {
  const n = r != null && r.state.error && typeof t.throwOnError == "function" ? Ht(t.throwOnError, [r.state.error, r]) : t.throwOnError;
  (t.suspense || t.experimental_prefetchInRender || n) && (e.isReset() || (t.retryOnMount = !1));
}, ji = (t) => {
  D.useEffect(() => {
    t.clearReset();
  }, [t]);
}, Di = ({
  result: t,
  errorResetBoundary: e,
  throwOnError: r,
  query: n,
  suspense: s
}) => t.isError && !e.isReset() && !t.isFetching && n && (s && t.data === void 0 || Ht(r, [t.error, n])), Ui = (t) => {
  if (t.suspense) {
    const r = (s) => s === "static" ? s : Math.max(s ?? 1e3, 1e3), n = t.staleTime;
    t.staleTime = typeof n == "function" ? (...s) => r(n(...s)) : r(n), typeof t.gcTime == "number" && (t.gcTime = Math.max(
      t.gcTime,
      1e3
    ));
  }
}, Mi = (t, e) => t.isLoading && t.isFetching && !e, zi = (t, e) => (t == null ? void 0 : t.suspense) && e.isPending, Er = (t, e, r) => e.fetchOptimistic(t).catch(() => {
  r.clearReset();
});
function $i(t, e, r) {
  var v, R, y, f;
  const n = _i(), s = Fi(), o = Jt(), i = o.defaultQueryOptions(t);
  (R = (v = o.getDefaultOptions().queries) == null ? void 0 : v._experimental_beforeQuery) == null || R.call(
    v,
    i
  );
  const a = o.getQueryCache().get(i.queryHash);
  i._optimisticResults = n ? "isRestoring" : "optimistic", Ui(i), Bi(i, s, a), ji(s);
  const h = !o.getQueryCache().get(i.queryHash), [p] = D.useState(
    () => new e(
      o,
      i
    )
  ), c = p.getOptimisticResult(i), m = !n && t.subscribed !== !1;
  if (D.useSyncExternalStore(
    D.useCallback(
      (u) => {
        const w = m ? p.subscribe(mt.batchCalls(u)) : at;
        return p.updateResult(), w;
      },
      [p, m]
    ),
    () => p.getCurrentResult(),
    () => p.getCurrentResult()
  ), D.useEffect(() => {
    p.setOptions(i);
  }, [i, p]), zi(i, c))
    throw Er(i, p, s);
  if (Di({
    result: c,
    errorResetBoundary: s,
    throwOnError: i.throwOnError,
    query: a,
    suspense: i.suspense
  }))
    throw c.error;
  if ((f = (y = o.getDefaultOptions().queries) == null ? void 0 : y._experimental_afterQuery) == null || f.call(
    y,
    i,
    c
  ), i.experimental_prefetchInRender && !Pt.isServer() && Mi(c, n)) {
    const u = h ? (
      // Fetch immediately on render in order to ensure `.promise` is resolved even if the component is unmounted
      Er(i, p, s)
    ) : (
      // subscribe to the "cache promise" so that we can finalize the currentThenable once data comes in
      a == null ? void 0 : a.promise
    );
    u == null || u.catch(at).finally(() => {
      p.updateResult();
    });
  }
  return i.notifyOnChangeProps ? c : p.trackResult(c);
}
function Vi(t, e) {
  return $i(t, Ci);
}
function qi(t, e) {
  const r = Jt(), [n] = D.useState(
    () => new Ni(
      r,
      t
    )
  );
  D.useEffect(() => {
    n.setOptions(t);
  }, [n, t]);
  const s = D.useSyncExternalStore(
    D.useCallback(
      (i) => n.subscribe(mt.batchCalls(i)),
      [n]
    ),
    () => n.getCurrentResult(),
    () => n.getCurrentResult()
  ), o = D.useCallback(
    (i, a) => {
      n.mutate(i, a).catch(at);
    },
    [n]
  );
  if (s.error && Ht(n.options.throwOnError, [s.error]))
    throw s.error;
  return { ...s, mutate: o, mutateAsync: s.mutate };
}
const tn = "/api/rules", rn = () => {
  var t;
  try {
    const e = localStorage.getItem("auth-storage");
    if (e) {
      const r = JSON.parse(e);
      return ((t = r == null ? void 0 : r.state) == null ? void 0 : t.token) || "";
    }
  } catch (e) {
    console.error("Failed to parse auth token", e);
  }
  return "";
}, Hi = (t, e, r, n) => Vi({
  queryKey: ["rule", t, e, r, n],
  queryFn: async () => {
    if (!t || !e || !r || !n) return null;
    const s = await fetch(`${tn}/${t}/${e}/${r}?rulesetId=${n}`, {
      headers: {
        Authorization: `Bearer ${rn()}`
      }
    });
    if (!s.ok) {
      if (s.status === 404) return null;
      throw new Error(`Failed to fetch rule: ${s.statusText}`);
    }
    return s.json();
  },
  enabled: !!(t && e && r && n)
}), Wi = () => {
  const t = Jt();
  return qi({
    mutationFn: async (e) => {
      const r = await fetch(tn, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${rn()}`
        },
        body: JSON.stringify(e)
      });
      if (!r.ok)
        throw new Error(`Failed to save rule: ${r.statusText}`);
      return r.json();
    },
    onSuccess: (e, r) => {
      t.invalidateQueries({
        queryKey: ["rule", r.ruleType, r.className, r.ruleName, r.rulesetId]
      });
    }
  });
}, Ji = ({ ruleType: t, defaultPayload: e, renderUI: r }) => {
  const { className: n, ruleName: s } = cn(), [o] = dn(), i = o.get("rulesetId") || "Default:01-01-01", { data: a, isLoading: h, error: p } = Hi(t, n, s, i), c = Wi(), [m, v] = P(e);
  Me(() => {
    a && a.content && v(a.content);
  }, [a]);
  const R = () => {
    c.mutate({
      rulesetId: i,
      className: n,
      ruleName: s,
      ruleType: t,
      content: m,
      tenantId: "default-tenant"
      // Can optionally be pulled from useAuthStore
    });
  };
  return h ? /* @__PURE__ */ l("div", { className: "flex items-center justify-center w-full h-full bg-slate-50", children: /* @__PURE__ */ g("div", { className: "text-lg font-medium text-slate-400 animate-pulse", children: [
    "Loading ",
    t,
    " Designer..."
  ] }) }) : p ? /* @__PURE__ */ l("div", { className: "flex items-center justify-center w-full h-full bg-slate-50", children: /* @__PURE__ */ g("div", { className: "text-red-500 bg-red-50 px-6 py-4 rounded-lg border border-red-200", children: [
    /* @__PURE__ */ l("h3", { className: "font-bold", children: "Failed to load rule" }),
    /* @__PURE__ */ l("p", { children: p.message })
  ] }) }) : /* @__PURE__ */ g("div", { className: "flex flex-col h-full bg-slate-50 overflow-hidden", children: [
    /* @__PURE__ */ g("header", { className: "flex items-center justify-between px-6 py-3 bg-white border-b border-slate-200 shadow-sm z-10 shrink-0", children: [
      /* @__PURE__ */ g("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ l("span", { style: { backgroundColor: "#ebf4ff", color: "#1e40af" }, className: "px-3 py-1 text-xs font-bold rounded-full", children: t }),
        /* @__PURE__ */ g("h2", { className: "text-xl font-bold text-slate-800 tracking-tight", children: [
          n,
          " • ",
          s
        ] }),
        !a && /* @__PURE__ */ l("span", { className: "text-sm font-semibold text-emerald-600 px-2 py-0.5 bg-emerald-50 rounded border border-emerald-100", children: "Draft" }),
        c.isSuccess && !c.isPending && /* @__PURE__ */ l("span", { className: "text-sm font-semibold text-green-600 transition-opacity", children: "✓ Saved" })
      ] }),
      /* @__PURE__ */ g("div", { className: "flex items-center gap-4", children: [
        /* @__PURE__ */ g("div", { className: "flex items-center gap-2", children: [
          /* @__PURE__ */ l("span", { className: "text-xs font-semibold text-slate-400 uppercase tracking-wider", children: "Ruleset" }),
          /* @__PURE__ */ l("span", { className: "text-sm font-mono text-slate-700 font-medium bg-slate-100 px-2 py-1 rounded", children: i })
        ] }),
        /* @__PURE__ */ l(
          "button",
          {
            "data-testid": "save-button",
            onClick: R,
            disabled: c.isPending,
            style: { backgroundColor: "#2563eb" },
            className: "px-5 py-2 text-sm font-semibold text-white transition-opacity rounded-md hover:opacity-90 disabled:opacity-50 shadow-sm",
            children: c.isPending ? "Saving..." : "Save"
          }
        ),
        /* @__PURE__ */ l("button", { className: "p-2 text-slate-400 hover:text-slate-600 rounded-md hover:bg-slate-100", children: /* @__PURE__ */ g("svg", { width: "20", height: "20", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", children: [
          /* @__PURE__ */ l("circle", { cx: "12", cy: "12", r: "1" }),
          /* @__PURE__ */ l("circle", { cx: "12", cy: "5", r: "1" }),
          /* @__PURE__ */ l("circle", { cx: "12", cy: "19", r: "1" })
        ] }) })
      ] })
    ] }),
    /* @__PURE__ */ l("main", { className: "flex-1 overflow-auto relative", children: r(m, v) })
  ] });
}, Ki = ["REGEX", "WHEN_RULE", "RANGE"], Qi = {
  validationItems: []
}, Gi = () => ({ property: "", format: "REGEX", pattern: "", errorMessageKey: "" }), Xi = ({ payload: t, setPayload: e }) => {
  const r = t.validationItems || [], n = (i, a, h) => {
    const p = r.map((c, m) => m === i ? { ...c, [a]: h } : c);
    e({ ...t, validationItems: p });
  }, s = () => e({ ...t, validationItems: [...r, Gi()] }), o = (i) => e({ ...t, validationItems: r.filter((a, h) => h !== i) });
  return /* @__PURE__ */ g("div", { "data-testid": "validation-designer-form", style: { padding: "1.5rem" }, children: [
    /* @__PURE__ */ g("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "1rem" }, children: [
      /* @__PURE__ */ l("h3", { style: { margin: 0, color: "#1e293b", fontSize: "0.95rem" }, children: "Validation Items" }),
      /* @__PURE__ */ l("button", { "data-testid": "add-validation-button", onClick: s, style: z.btnPri, children: "+ Add Validation" })
    ] }),
    /* @__PURE__ */ g("table", { "data-testid": "validation-table", style: z.table, children: [
      /* @__PURE__ */ l("thead", { children: /* @__PURE__ */ l("tr", { children: ["Property", "Format", "Pattern / Rule", "Error Message", ""].map((i) => /* @__PURE__ */ l("th", { style: z.th, children: i }, i)) }) }),
      /* @__PURE__ */ l("tbody", { children: r.length === 0 ? /* @__PURE__ */ l("tr", { children: /* @__PURE__ */ l("td", { colSpan: 5, style: { ...z.td, textAlign: "center", color: "#94a3b8" }, children: 'No validation items. Click "Add Validation" to start.' }) }) : r.map((i, a) => /* @__PURE__ */ g("tr", { style: z.tr, children: [
        /* @__PURE__ */ l("td", { style: z.td, children: /* @__PURE__ */ l(
          "input",
          {
            style: z.input,
            value: i.property,
            onChange: (h) => n(a, "property", h.target.value),
            placeholder: ".PropertyPath"
          }
        ) }),
        /* @__PURE__ */ l("td", { style: z.td, children: /* @__PURE__ */ l("select", { style: z.input, value: i.format, onChange: (h) => n(a, "format", h.target.value), children: Ki.map((h) => /* @__PURE__ */ l("option", { value: h, children: h }, h)) }) }),
        /* @__PURE__ */ l("td", { style: z.td, children: /* @__PURE__ */ l(
          "input",
          {
            style: z.input,
            value: i.pattern || i.rule || "",
            onChange: (h) => n(a, "pattern", h.target.value),
            placeholder: i.format === "REGEX" ? "Regex pattern" : i.format === "WHEN_RULE" ? "When Rule ID" : "min,max"
          }
        ) }),
        /* @__PURE__ */ l("td", { style: z.td, children: /* @__PURE__ */ l(
          "input",
          {
            style: z.input,
            value: i.errorMessageKey,
            onChange: (h) => n(a, "errorMessageKey", h.target.value),
            placeholder: "Error message key"
          }
        ) }),
        /* @__PURE__ */ l("td", { style: z.td, children: /* @__PURE__ */ l("button", { onClick: () => o(a), style: z.link, title: "Remove", children: "✕" }) })
      ] }, a)) })
    ] })
  ] });
};
function Zi() {
  return /* @__PURE__ */ l(
    Ji,
    {
      ruleType: "Rule-Obj-Validate",
      defaultPayload: Qi,
      renderUI: (t, e) => /* @__PURE__ */ l(Xi, { payload: t, setPayload: e })
    }
  );
}
const z = {
  btnPri: { padding: "0.4rem 0.8rem", background: "#2563eb", border: "none", borderRadius: "0.375rem", color: "#fff", cursor: "pointer", fontSize: "0.78rem", fontWeight: 600 },
  link: { background: "none", border: "none", color: "#ef4444", cursor: "pointer", fontSize: "0.85rem", fontWeight: 700 },
  table: { width: "100%", borderCollapse: "collapse", fontSize: "0.8rem" },
  th: { textAlign: "left", padding: "0.5rem 0.75rem", color: "#64748b", borderBottom: "1px solid #e2e8f0", fontSize: "0.72rem", textTransform: "uppercase", fontWeight: 600 },
  tr: { borderBottom: "1px solid #f1f5f9" },
  td: { padding: "0.4rem 0.5rem" },
  input: { width: "100%", padding: "0.35rem 0.5rem", border: "1px solid #cbd5e1", borderRadius: "0.25rem", fontSize: "0.8rem", color: "#1e293b" }
}, Yi = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Zi
}, Symbol.toStringTag, { value: "Module" }));
export {
  io as default,
  so as navItems,
  Sn as routes
};
