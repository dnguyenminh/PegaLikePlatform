import { jsx as l, jsxs as b, Fragment as Z } from "react/jsx-runtime";
import { lazy as dt, Suspense as Tn, useState as _, useEffect as Fe, useRef as St, useCallback as ie } from "react";
import { Routes as Rn, Route as En, useNavigate as Wt, useParams as xn } from "react-router-dom";
const An = dt(() => Promise.resolve().then(() => co)), Cn = dt(() => Promise.resolve().then(() => No)), Pn = dt(() => Promise.resolve().then(() => Io)), Nn = [
  { path: "/studio/flows", element: /* @__PURE__ */ l(An, {}) },
  { path: "/studio/flows/instances", element: /* @__PURE__ */ l(Pn, {}) },
  { path: "/studio/flows/:id", element: /* @__PURE__ */ l(Cn, {}) }
], _o = [
  { label: "Flows", path: "/studio/flows", icon: "🔀" }
];
function Lo() {
  return /* @__PURE__ */ l(Tn, { fallback: /* @__PURE__ */ l("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Workflow..." }), children: /* @__PURE__ */ l(Rn, { children: Nn.map((e) => /* @__PURE__ */ l(En, { path: e.path.replace("/studio/flows", ""), element: e.element }, e.path)) }) });
}
function Ht(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: On } = Object.prototype, { getPrototypeOf: ft } = Object, { iterator: Ge, toStringTag: qt } = Symbol, Qe = /* @__PURE__ */ ((e) => (t) => {
  const n = On.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), se = (e) => (e = e.toLowerCase(), (t) => Qe(t) === e), Ze = (e) => (t) => typeof t === e, { isArray: Ie } = Array, Oe = Ze("undefined");
function Le(e) {
  return e !== null && !Oe(e) && e.constructor !== null && !Oe(e.constructor) && J(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Xt = se("ArrayBuffer");
function In(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Xt(e.buffer), t;
}
const kn = Ze("string"), J = Ze("function"), Yt = Ze("number"), Me = (e) => e !== null && typeof e == "object", Dn = (e) => e === !0 || e === !1, Ye = (e) => {
  if (Qe(e) !== "object")
    return !1;
  const t = ft(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(qt in e) && !(Ge in e);
}, Fn = (e) => {
  if (!Me(e) || Le(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, _n = se("Date"), Ln = se("File"), Mn = (e) => !!(e && typeof e.uri < "u"), Bn = (e) => e && typeof e.getParts < "u", Un = se("Blob"), $n = se("FileList"), jn = (e) => Me(e) && J(e.pipe);
function zn() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const vt = zn(), Tt = typeof vt.FormData < "u" ? vt.FormData : void 0, Wn = (e) => {
  let t;
  return e && (Tt && e instanceof Tt || J(e.append) && ((t = Qe(e)) === "formdata" || // detect form-data instance
  t === "object" && J(e.toString) && e.toString() === "[object FormData]"));
}, Hn = se("URLSearchParams"), [qn, Xn, Yn, Vn] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(se), Kn = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Be(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), Ie(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (Le(e))
      return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = s.length;
    let a;
    for (r = 0; r < i; r++)
      a = s[r], t.call(null, e[a], a, e);
  }
}
function Vt(e, t) {
  if (Le(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const Te = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Kt = (e) => !Oe(e) && e !== Te;
function at() {
  const { caseless: e, skipUndefined: t } = Kt(this) && this || {}, n = {}, r = (o, s) => {
    if (s === "__proto__" || s === "constructor" || s === "prototype")
      return;
    const i = e && Vt(n, s) || s;
    Ye(n[i]) && Ye(o) ? n[i] = at(n[i], o) : Ye(o) ? n[i] = at({}, o) : Ie(o) ? n[i] = o.slice() : (!t || !Oe(o)) && (n[i] = o);
  };
  for (let o = 0, s = arguments.length; o < s; o++)
    arguments[o] && Be(arguments[o], r);
  return n;
}
const Jn = (e, t, n, { allOwnKeys: r } = {}) => (Be(
  t,
  (o, s) => {
    n && J(o) ? Object.defineProperty(e, s, {
      value: Ht(o, n),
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
), e), Gn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), Qn = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, Zn = (e, t, n, r) => {
  let o, s, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
      i = o[s], (!r || r(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = n !== !1 && ft(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, er = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, tr = (e) => {
  if (!e) return null;
  if (Ie(e)) return e;
  let t = e.length;
  if (!Yt(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, nr = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && ft(Uint8Array)), rr = (e, t) => {
  const r = (e && e[Ge]).call(e);
  let o;
  for (; (o = r.next()) && !o.done; ) {
    const s = o.value;
    t.call(e, s[0], s[1]);
  }
}, or = (e, t) => {
  let n;
  const r = [];
  for (; (n = e.exec(t)) !== null; )
    r.push(n);
  return r;
}, ir = se("HTMLFormElement"), sr = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), Rt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), ar = se("RegExp"), Jt = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Be(n, (o, s) => {
    let i;
    (i = t(o, s, e)) !== !1 && (r[s] = i || o);
  }), Object.defineProperties(e, r);
}, lr = (e) => {
  Jt(e, (t, n) => {
    if (J(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
      return !1;
    const r = e[n];
    if (J(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, cr = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((s) => {
      n[s] = !0;
    });
  };
  return Ie(e) ? r(e) : r(String(e).split(t)), n;
}, ur = () => {
}, dr = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function fr(e) {
  return !!(e && J(e.append) && e[qt] === "FormData" && e[Ge]);
}
const pr = (e) => {
  const t = new Array(10), n = (r, o) => {
    if (Me(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (Le(r))
        return r;
      if (!("toJSON" in r)) {
        t[o] = r;
        const s = Ie(r) ? [] : {};
        return Be(r, (i, a) => {
          const u = n(i, o + 1);
          !Oe(u) && (s[a] = u);
        }), t[o] = void 0, s;
      }
    }
    return r;
  };
  return n(e, 0);
}, mr = se("AsyncFunction"), hr = (e) => e && (Me(e) || J(e)) && J(e.then) && J(e.catch), Gt = ((e, t) => e ? setImmediate : t ? ((n, r) => (Te.addEventListener(
  "message",
  ({ source: o, data: s }) => {
    o === Te && s === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), Te.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", J(Te.postMessage)), yr = typeof queueMicrotask < "u" ? queueMicrotask.bind(Te) : typeof process < "u" && process.nextTick || Gt, br = (e) => e != null && J(e[Ge]), d = {
  isArray: Ie,
  isArrayBuffer: Xt,
  isBuffer: Le,
  isFormData: Wn,
  isArrayBufferView: In,
  isString: kn,
  isNumber: Yt,
  isBoolean: Dn,
  isObject: Me,
  isPlainObject: Ye,
  isEmptyObject: Fn,
  isReadableStream: qn,
  isRequest: Xn,
  isResponse: Yn,
  isHeaders: Vn,
  isUndefined: Oe,
  isDate: _n,
  isFile: Ln,
  isReactNativeBlob: Mn,
  isReactNative: Bn,
  isBlob: Un,
  isRegExp: ar,
  isFunction: J,
  isStream: jn,
  isURLSearchParams: Hn,
  isTypedArray: nr,
  isFileList: $n,
  forEach: Be,
  merge: at,
  extend: Jn,
  trim: Kn,
  stripBOM: Gn,
  inherits: Qn,
  toFlatObject: Zn,
  kindOf: Qe,
  kindOfTest: se,
  endsWith: er,
  toArray: tr,
  forEachEntry: rr,
  matchAll: or,
  isHTMLForm: ir,
  hasOwnProperty: Rt,
  hasOwnProp: Rt,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: Jt,
  freezeMethods: lr,
  toObjectSet: cr,
  toCamelCase: sr,
  noop: ur,
  toFiniteNumber: dr,
  findKey: Vt,
  global: Te,
  isContextDefined: Kt,
  isSpecCompliantForm: fr,
  toJSONObject: pr,
  isAsyncFn: mr,
  isThenable: hr,
  setImmediate: Gt,
  asap: yr,
  isIterable: br
};
let E = class Qt extends Error {
  static from(t, n, r, o, s, i) {
    const a = new Qt(t.message, n || t.code, r, o, s);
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
const gr = null;
function lt(e) {
  return d.isPlainObject(e) || d.isArray(e);
}
function Zt(e) {
  return d.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function nt(e, t, n) {
  return e ? e.concat(t).map(function(o, s) {
    return o = Zt(o), !n && s ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function wr(e) {
  return d.isArray(e) && !e.some(lt);
}
const Sr = d.toFlatObject(d, {}, null, function(t) {
  return /^is[A-Z]/.test(t);
});
function et(e, t, n) {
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
    function(g, y) {
      return !d.isUndefined(y[g]);
    }
  );
  const r = n.metaTokens, o = n.visitor || f, s = n.dots, i = n.indexes, u = (n.Blob || typeof Blob < "u" && Blob) && d.isSpecCompliantForm(t);
  if (!d.isFunction(o))
    throw new TypeError("visitor must be a function");
  function c(m) {
    if (m === null) return "";
    if (d.isDate(m))
      return m.toISOString();
    if (d.isBoolean(m))
      return m.toString();
    if (!u && d.isBlob(m))
      throw new E("Blob is not supported. Use a Buffer instead.");
    return d.isArrayBuffer(m) || d.isTypedArray(m) ? u && typeof Blob == "function" ? new Blob([m]) : Buffer.from(m) : m;
  }
  function f(m, g, y) {
    let O = m;
    if (d.isReactNative(t) && d.isReactNativeBlob(m))
      return t.append(nt(y, g, s), c(m)), !1;
    if (m && !y && typeof m == "object") {
      if (d.endsWith(g, "{}"))
        g = r ? g : g.slice(0, -2), m = JSON.stringify(m);
      else if (d.isArray(m) && wr(m) || (d.isFileList(m) || d.endsWith(g, "[]")) && (O = d.toArray(m)))
        return g = Zt(g), O.forEach(function(I, M) {
          !(d.isUndefined(I) || I === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? nt([g], M, s) : i === null ? g : g + "[]",
            c(I)
          );
        }), !1;
    }
    return lt(m) ? !0 : (t.append(nt(y, g, s), c(m)), !1);
  }
  const h = [], x = Object.assign(Sr, {
    defaultVisitor: f,
    convertValue: c,
    isVisitable: lt
  });
  function N(m, g) {
    if (!d.isUndefined(m)) {
      if (h.indexOf(m) !== -1)
        throw Error("Circular reference detected in " + g.join("."));
      h.push(m), d.forEach(m, function(O, j) {
        (!(d.isUndefined(O) || O === null) && o.call(t, O, d.isString(j) ? j.trim() : j, g, x)) === !0 && N(O, g ? g.concat(j) : [j]);
      }), h.pop();
    }
  }
  if (!d.isObject(e))
    throw new TypeError("data must be an object");
  return N(e), t;
}
function Et(e) {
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
function pt(e, t) {
  this._pairs = [], e && et(e, this, t);
}
const en = pt.prototype;
en.append = function(t, n) {
  this._pairs.push([t, n]);
};
en.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, Et);
  } : Et;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function vr(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function tn(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || vr, o = d.isFunction(n) ? {
    serialize: n
  } : n, s = o && o.serialize;
  let i;
  if (s ? i = s(t, o) : i = d.isURLSearchParams(t) ? t.toString() : new pt(t, o).toString(r), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class xt {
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
const mt = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, Tr = typeof URLSearchParams < "u" ? URLSearchParams : pt, Rr = typeof FormData < "u" ? FormData : null, Er = typeof Blob < "u" ? Blob : null, xr = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Tr,
    FormData: Rr,
    Blob: Er
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, ht = typeof window < "u" && typeof document < "u", ct = typeof navigator == "object" && navigator || void 0, Ar = ht && (!ct || ["ReactNative", "NativeScript", "NS"].indexOf(ct.product) < 0), Cr = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", Pr = ht && window.location.href || "http://localhost", Nr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: ht,
  hasStandardBrowserEnv: Ar,
  hasStandardBrowserWebWorkerEnv: Cr,
  navigator: ct,
  origin: Pr
}, Symbol.toStringTag, { value: "Module" })), X = {
  ...Nr,
  ...xr
};
function Or(e, t) {
  return et(e, new X.classes.URLSearchParams(), {
    visitor: function(n, r, o, s) {
      return X.isNode && d.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function Ir(e) {
  return d.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function kr(e) {
  const t = {}, n = Object.keys(e);
  let r;
  const o = n.length;
  let s;
  for (r = 0; r < o; r++)
    s = n[r], t[s] = e[s];
  return t;
}
function nn(e) {
  function t(n, r, o, s) {
    let i = n[s++];
    if (i === "__proto__") return !0;
    const a = Number.isFinite(+i), u = s >= n.length;
    return i = !i && d.isArray(o) ? o.length : i, u ? (d.hasOwnProp(o, i) ? o[i] = [o[i], r] : o[i] = r, !a) : ((!o[i] || !d.isObject(o[i])) && (o[i] = []), t(n, r, o[i], s) && d.isArray(o[i]) && (o[i] = kr(o[i])), !a);
  }
  if (d.isFormData(e) && d.isFunction(e.entries)) {
    const n = {};
    return d.forEachEntry(e, (r, o) => {
      t(Ir(r), o, n, 0);
    }), n;
  }
  return null;
}
function Dr(e, t, n) {
  if (d.isString(e))
    try {
      return (t || JSON.parse)(e), d.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const Ue = {
  transitional: mt,
  adapter: ["xhr", "http", "fetch"],
  transformRequest: [
    function(t, n) {
      const r = n.getContentType() || "", o = r.indexOf("application/json") > -1, s = d.isObject(t);
      if (s && d.isHTMLForm(t) && (t = new FormData(t)), d.isFormData(t))
        return o ? JSON.stringify(nn(t)) : t;
      if (d.isArrayBuffer(t) || d.isBuffer(t) || d.isStream(t) || d.isFile(t) || d.isBlob(t) || d.isReadableStream(t))
        return t;
      if (d.isArrayBufferView(t))
        return t.buffer;
      if (d.isURLSearchParams(t))
        return n.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), t.toString();
      let a;
      if (s) {
        if (r.indexOf("application/x-www-form-urlencoded") > -1)
          return Or(t, this.formSerializer).toString();
        if ((a = d.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const u = this.env && this.env.FormData;
          return et(
            a ? { "files[]": t } : t,
            u && new u(),
            this.formSerializer
          );
        }
      }
      return s || o ? (n.setContentType("application/json", !1), Dr(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || Ue.transitional, r = n && n.forcedJSONParsing, o = this.responseType === "json";
      if (d.isResponse(t) || d.isReadableStream(t))
        return t;
      if (t && d.isString(t) && (r && !this.responseType || o)) {
        const i = !(n && n.silentJSONParsing) && o;
        try {
          return JSON.parse(t, this.parseReviver);
        } catch (a) {
          if (i)
            throw a.name === "SyntaxError" ? E.from(a, E.ERR_BAD_RESPONSE, this, null, this.response) : a;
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
    FormData: X.classes.FormData,
    Blob: X.classes.Blob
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
  Ue.headers[e] = {};
});
const Fr = d.toObjectSet([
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
]), _r = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim(), !(!n || t[n] && Fr[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, At = Symbol("internals");
function De(e) {
  return e && String(e).trim().toLowerCase();
}
function Ve(e) {
  return e === !1 || e == null ? e : d.isArray(e) ? e.map(Ve) : String(e).replace(/[\r\n]+$/, "");
}
function Lr(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const Mr = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function rt(e, t, n, r, o) {
  if (d.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!d.isString(t)) {
    if (d.isString(r))
      return t.indexOf(r) !== -1;
    if (d.isRegExp(r))
      return r.test(t);
  }
}
function Br(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function Ur(e, t) {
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
let G = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function s(a, u, c) {
      const f = De(u);
      if (!f)
        throw new Error("header name must be a non-empty string");
      const h = d.findKey(o, f);
      (!h || o[h] === void 0 || c === !0 || c === void 0 && o[h] !== !1) && (o[h || u] = Ve(a));
    }
    const i = (a, u) => d.forEach(a, (c, f) => s(c, f, u));
    if (d.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (d.isString(t) && (t = t.trim()) && !Mr(t))
      i(_r(t), n);
    else if (d.isObject(t) && d.isIterable(t)) {
      let a = {}, u, c;
      for (const f of t) {
        if (!d.isArray(f))
          throw TypeError("Object iterator must return a key-value pair");
        a[c = f[0]] = (u = a[c]) ? d.isArray(u) ? [...u, f[1]] : [u, f[1]] : f[1];
      }
      i(a, n);
    } else
      t != null && s(n, t, r);
    return this;
  }
  get(t, n) {
    if (t = De(t), t) {
      const r = d.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return Lr(o);
        if (d.isFunction(n))
          return n.call(this, o, r);
        if (d.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = De(t), t) {
      const r = d.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || rt(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function s(i) {
      if (i = De(i), i) {
        const a = d.findKey(r, i);
        a && (!n || rt(r, r[a], a, n)) && (delete r[a], o = !0);
      }
    }
    return d.isArray(t) ? t.forEach(s) : s(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || rt(this, this[s], s, t, !0)) && (delete this[s], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return d.forEach(this, (o, s) => {
      const i = d.findKey(r, s);
      if (i) {
        n[i] = Ve(o), delete n[s];
        return;
      }
      const a = t ? Br(s) : String(s).trim();
      a !== s && delete n[s], n[a] = Ve(o), r[a] = !0;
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
    const r = (this[At] = this[At] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function s(i) {
      const a = De(i);
      r[a] || (Ur(o, i), r[a] = !0);
    }
    return d.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
G.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
d.reduceDescriptors(G.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
d.freezeMethods(G);
function ot(e, t) {
  const n = this || Ue, r = t || n, o = G.from(r.headers);
  let s = r.data;
  return d.forEach(e, function(a) {
    s = a.call(n, s, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), s;
}
function rn(e) {
  return !!(e && e.__CANCEL__);
}
let $e = class extends E {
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
    super(t ?? "canceled", E.ERR_CANCELED, n, r), this.name = "CanceledError", this.__CANCEL__ = !0;
  }
};
function on(e, t, n) {
  const r = n.config.validateStatus;
  !n.status || !r || r(n.status) ? e(n) : t(
    new E(
      "Request failed with status code " + n.status,
      [E.ERR_BAD_REQUEST, E.ERR_BAD_RESPONSE][Math.floor(n.status / 100) - 4],
      n.config,
      n.request,
      n
    )
  );
}
function $r(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function jr(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, s = 0, i;
  return t = t !== void 0 ? t : 1e3, function(u) {
    const c = Date.now(), f = r[s];
    i || (i = c), n[o] = u, r[o] = c;
    let h = s, x = 0;
    for (; h !== o; )
      x += n[h++], h = h % e;
    if (o = (o + 1) % e, o === s && (s = (s + 1) % e), c - i < t)
      return;
    const N = f && c - f;
    return N ? Math.round(x * 1e3 / N) : void 0;
  };
}
function zr(e, t) {
  let n = 0, r = 1e3 / t, o, s;
  const i = (c, f = Date.now()) => {
    n = f, o = null, s && (clearTimeout(s), s = null), e(...c);
  };
  return [(...c) => {
    const f = Date.now(), h = f - n;
    h >= r ? i(c, f) : (o = c, s || (s = setTimeout(() => {
      s = null, i(o);
    }, r - h)));
  }, () => o && i(o)];
}
const Je = (e, t, n = 3) => {
  let r = 0;
  const o = jr(50, 250);
  return zr((s) => {
    const i = s.loaded, a = s.lengthComputable ? s.total : void 0, u = i - r, c = o(u), f = i <= a;
    r = i;
    const h = {
      loaded: i,
      total: a,
      progress: a ? i / a : void 0,
      bytes: u,
      rate: c || void 0,
      estimated: c && a && f ? (a - i) / c : void 0,
      event: s,
      lengthComputable: a != null,
      [t ? "download" : "upload"]: !0
    };
    e(h);
  }, n);
}, Ct = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, Pt = (e) => (...t) => d.asap(() => e(...t)), Wr = X.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, X.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(X.origin),
  X.navigator && /(msie|trident)/i.test(X.navigator.userAgent)
) : () => !0, Hr = X.hasStandardBrowserEnv ? (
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
function qr(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Xr(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function sn(e, t, n) {
  let r = !qr(t);
  return e && (r || n == !1) ? Xr(e, t) : t;
}
const Nt = (e) => e instanceof G ? { ...e } : e;
function Ee(e, t) {
  t = t || {};
  const n = {};
  function r(c, f, h, x) {
    return d.isPlainObject(c) && d.isPlainObject(f) ? d.merge.call({ caseless: x }, c, f) : d.isPlainObject(f) ? d.merge({}, f) : d.isArray(f) ? f.slice() : f;
  }
  function o(c, f, h, x) {
    if (d.isUndefined(f)) {
      if (!d.isUndefined(c))
        return r(void 0, c, h, x);
    } else return r(c, f, h, x);
  }
  function s(c, f) {
    if (!d.isUndefined(f))
      return r(void 0, f);
  }
  function i(c, f) {
    if (d.isUndefined(f)) {
      if (!d.isUndefined(c))
        return r(void 0, c);
    } else return r(void 0, f);
  }
  function a(c, f, h) {
    if (h in t)
      return r(c, f);
    if (h in e)
      return r(void 0, c);
  }
  const u = {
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
    headers: (c, f, h) => o(Nt(c), Nt(f), h, !0)
  };
  return d.forEach(Object.keys({ ...e, ...t }), function(f) {
    if (f === "__proto__" || f === "constructor" || f === "prototype") return;
    const h = d.hasOwnProp(u, f) ? u[f] : o, x = h(e[f], t[f], f);
    d.isUndefined(x) && h !== a || (n[f] = x);
  }), n;
}
const an = (e) => {
  const t = Ee({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: o, xsrfCookieName: s, headers: i, auth: a } = t;
  if (t.headers = i = G.from(i), t.url = tn(
    sn(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && i.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), d.isFormData(n)) {
    if (X.hasStandardBrowserEnv || X.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (d.isFunction(n.getHeaders)) {
      const u = n.getHeaders(), c = ["content-type", "content-length"];
      Object.entries(u).forEach(([f, h]) => {
        c.includes(f.toLowerCase()) && i.set(f, h);
      });
    }
  }
  if (X.hasStandardBrowserEnv && (r && d.isFunction(r) && (r = r(t)), r || r !== !1 && Wr(t.url))) {
    const u = o && s && Hr.read(s);
    u && i.set(o, u);
  }
  return t;
}, Yr = typeof XMLHttpRequest < "u", Vr = Yr && function(e) {
  return new Promise(function(n, r) {
    const o = an(e);
    let s = o.data;
    const i = G.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: u, onDownloadProgress: c } = o, f, h, x, N, m;
    function g() {
      N && N(), m && m(), o.cancelToken && o.cancelToken.unsubscribe(f), o.signal && o.signal.removeEventListener("abort", f);
    }
    let y = new XMLHttpRequest();
    y.open(o.method.toUpperCase(), o.url, !0), y.timeout = o.timeout;
    function O() {
      if (!y)
        return;
      const I = G.from(
        "getAllResponseHeaders" in y && y.getAllResponseHeaders()
      ), P = {
        data: !a || a === "text" || a === "json" ? y.responseText : y.response,
        status: y.status,
        statusText: y.statusText,
        headers: I,
        config: e,
        request: y
      };
      on(
        function(B) {
          n(B), g();
        },
        function(B) {
          r(B), g();
        },
        P
      ), y = null;
    }
    "onloadend" in y ? y.onloadend = O : y.onreadystatechange = function() {
      !y || y.readyState !== 4 || y.status === 0 && !(y.responseURL && y.responseURL.indexOf("file:") === 0) || setTimeout(O);
    }, y.onabort = function() {
      y && (r(new E("Request aborted", E.ECONNABORTED, e, y)), y = null);
    }, y.onerror = function(M) {
      const P = M && M.message ? M.message : "Network Error", Y = new E(P, E.ERR_NETWORK, e, y);
      Y.event = M || null, r(Y), y = null;
    }, y.ontimeout = function() {
      let M = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const P = o.transitional || mt;
      o.timeoutErrorMessage && (M = o.timeoutErrorMessage), r(
        new E(
          M,
          P.clarifyTimeoutError ? E.ETIMEDOUT : E.ECONNABORTED,
          e,
          y
        )
      ), y = null;
    }, s === void 0 && i.setContentType(null), "setRequestHeader" in y && d.forEach(i.toJSON(), function(M, P) {
      y.setRequestHeader(P, M);
    }), d.isUndefined(o.withCredentials) || (y.withCredentials = !!o.withCredentials), a && a !== "json" && (y.responseType = o.responseType), c && ([x, m] = Je(c, !0), y.addEventListener("progress", x)), u && y.upload && ([h, N] = Je(u), y.upload.addEventListener("progress", h), y.upload.addEventListener("loadend", N)), (o.cancelToken || o.signal) && (f = (I) => {
      y && (r(!I || I.type ? new $e(null, e, y) : I), y.abort(), y = null);
    }, o.cancelToken && o.cancelToken.subscribe(f), o.signal && (o.signal.aborted ? f() : o.signal.addEventListener("abort", f)));
    const j = $r(o.url);
    if (j && X.protocols.indexOf(j) === -1) {
      r(
        new E(
          "Unsupported protocol " + j + ":",
          E.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    y.send(s || null);
  });
}, Kr = (e, t) => {
  const { length: n } = e = e ? e.filter(Boolean) : [];
  if (t || n) {
    let r = new AbortController(), o;
    const s = function(c) {
      if (!o) {
        o = !0, a();
        const f = c instanceof Error ? c : this.reason;
        r.abort(
          f instanceof E ? f : new $e(f instanceof Error ? f.message : f)
        );
      }
    };
    let i = t && setTimeout(() => {
      i = null, s(new E(`timeout of ${t}ms exceeded`, E.ETIMEDOUT));
    }, t);
    const a = () => {
      e && (i && clearTimeout(i), i = null, e.forEach((c) => {
        c.unsubscribe ? c.unsubscribe(s) : c.removeEventListener("abort", s);
      }), e = null);
    };
    e.forEach((c) => c.addEventListener("abort", s));
    const { signal: u } = r;
    return u.unsubscribe = () => d.asap(a), u;
  }
}, Jr = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, Gr = async function* (e, t) {
  for await (const n of Qr(e))
    yield* Jr(n, t);
}, Qr = async function* (e) {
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
}, Ot = (e, t, n, r) => {
  const o = Gr(e, t);
  let s = 0, i, a = (u) => {
    i || (i = !0, r && r(u));
  };
  return new ReadableStream(
    {
      async pull(u) {
        try {
          const { done: c, value: f } = await o.next();
          if (c) {
            a(), u.close();
            return;
          }
          let h = f.byteLength;
          if (n) {
            let x = s += h;
            n(x);
          }
          u.enqueue(new Uint8Array(f));
        } catch (c) {
          throw a(c), c;
        }
      },
      cancel(u) {
        return a(u), o.return();
      }
    },
    {
      highWaterMark: 2
    }
  );
}, It = 64 * 1024, { isFunction: ze } = d, Zr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(d.global), { ReadableStream: kt, TextEncoder: Dt } = d.global, Ft = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, eo = (e) => {
  e = d.merge.call(
    {
      skipUndefined: !0
    },
    Zr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, o = t ? ze(t) : typeof fetch == "function", s = ze(n), i = ze(r);
  if (!o)
    return !1;
  const a = o && ze(kt), u = o && (typeof Dt == "function" ? /* @__PURE__ */ ((m) => (g) => m.encode(g))(new Dt()) : async (m) => new Uint8Array(await new n(m).arrayBuffer())), c = s && a && Ft(() => {
    let m = !1;
    const g = new kt(), y = new n(X.origin, {
      body: g,
      method: "POST",
      get duplex() {
        return m = !0, "half";
      }
    }).headers.has("Content-Type");
    return g.cancel(), m && !y;
  }), f = i && a && Ft(() => d.isReadableStream(new r("").body)), h = {
    stream: f && ((m) => m.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((m) => {
    !h[m] && (h[m] = (g, y) => {
      let O = g && g[m];
      if (O)
        return O.call(g);
      throw new E(
        `Response type '${m}' is not supported`,
        E.ERR_NOT_SUPPORT,
        y
      );
    });
  });
  const x = async (m) => {
    if (m == null)
      return 0;
    if (d.isBlob(m))
      return m.size;
    if (d.isSpecCompliantForm(m))
      return (await new n(X.origin, {
        method: "POST",
        body: m
      }).arrayBuffer()).byteLength;
    if (d.isArrayBufferView(m) || d.isArrayBuffer(m))
      return m.byteLength;
    if (d.isURLSearchParams(m) && (m = m + ""), d.isString(m))
      return (await u(m)).byteLength;
  }, N = async (m, g) => {
    const y = d.toFiniteNumber(m.getContentLength());
    return y ?? x(g);
  };
  return async (m) => {
    let {
      url: g,
      method: y,
      data: O,
      signal: j,
      cancelToken: I,
      timeout: M,
      onDownloadProgress: P,
      onUploadProgress: Y,
      responseType: B,
      headers: oe,
      withCredentials: Q = "same-origin",
      fetchOptions: me
    } = an(m), ae = t || fetch;
    B = B ? (B + "").toLowerCase() : "text";
    let he = Kr(
      [j, I && I.toAbortSignal()],
      M
    ), ue = null;
    const ee = he && he.unsubscribe && (() => {
      he.unsubscribe();
    });
    let de;
    try {
      if (Y && c && y !== "get" && y !== "head" && (de = await N(oe, O)) !== 0) {
        let w = new n(g, {
          method: "POST",
          body: O,
          duplex: "half"
        }), A;
        if (d.isFormData(O) && (A = w.headers.get("content-type")) && oe.setContentType(A), w.body) {
          const [L, H] = Ct(
            de,
            Je(Pt(Y))
          );
          O = Ot(w.body, It, L, H);
        }
      }
      d.isString(Q) || (Q = Q ? "include" : "omit");
      const $ = s && "credentials" in n.prototype, le = {
        ...me,
        signal: he,
        method: y.toUpperCase(),
        headers: oe.normalize().toJSON(),
        body: O,
        duplex: "half",
        credentials: $ ? Q : void 0
      };
      ue = s && new n(g, le);
      let z = await (s ? ae(ue, me) : ae(g, le));
      const xe = f && (B === "stream" || B === "response");
      if (f && (P || xe && ee)) {
        const w = {};
        ["status", "statusText", "headers"].forEach((je) => {
          w[je] = z[je];
        });
        const A = d.toFiniteNumber(z.headers.get("content-length")), [L, H] = P && Ct(
          A,
          Je(Pt(P), !0)
        ) || [];
        z = new r(
          Ot(z.body, It, L, () => {
            H && H(), ee && ee();
          }),
          w
        );
      }
      B = B || "text";
      let Ae = await h[d.findKey(h, B) || "text"](
        z,
        m
      );
      return !xe && ee && ee(), await new Promise((w, A) => {
        on(w, A, {
          data: Ae,
          headers: G.from(z.headers),
          status: z.status,
          statusText: z.statusText,
          config: m,
          request: ue
        });
      });
    } catch ($) {
      throw ee && ee(), $ && $.name === "TypeError" && /Load failed|fetch/i.test($.message) ? Object.assign(
        new E(
          "Network Error",
          E.ERR_NETWORK,
          m,
          ue,
          $ && $.response
        ),
        {
          cause: $.cause || $
        }
      ) : E.from($, $ && $.code, m, ue, $ && $.response);
    }
  };
}, to = /* @__PURE__ */ new Map(), ln = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, s = [r, o, n];
  let i = s.length, a = i, u, c, f = to;
  for (; a--; )
    u = s[a], c = f.get(u), c === void 0 && f.set(u, c = a ? /* @__PURE__ */ new Map() : eo(t)), f = c;
  return c;
};
ln();
const yt = {
  http: gr,
  xhr: Vr,
  fetch: {
    get: ln
  }
};
d.forEach(yt, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const _t = (e) => `- ${e}`, no = (e) => d.isFunction(e) || e === null || e === !1;
function ro(e, t) {
  e = d.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const s = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (o = r, !no(r) && (o = yt[(a = String(r)).toLowerCase()], o === void 0))
      throw new E(`Unknown adapter '${a}'`);
    if (o && (d.isFunction(o) || (o = o.get(t))))
      break;
    s[a || "#" + i] = o;
  }
  if (!o) {
    const i = Object.entries(s).map(
      ([u, c]) => `adapter ${u} ` + (c === !1 ? "is not supported by the environment" : "is not available in the build")
    );
    let a = n ? i.length > 1 ? `since :
` + i.map(_t).join(`
`) : " " + _t(i[0]) : "as no adapter specified";
    throw new E(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return o;
}
const cn = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: ro,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: yt
};
function it(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new $e(null, e);
}
function Lt(e) {
  return it(e), e.headers = G.from(e.headers), e.data = ot.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), cn.getAdapter(e.adapter || Ue.adapter, e)(e).then(
    function(r) {
      return it(e), r.data = ot.call(e, e.transformResponse, r), r.headers = G.from(r.headers), r;
    },
    function(r) {
      return rn(r) || (it(e), r && r.response && (r.response.data = ot.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = G.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const un = "1.14.0", tt = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  tt[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const Mt = {};
tt.transitional = function(t, n, r) {
  function o(s, i) {
    return "[Axios v" + un + "] Transitional option '" + s + "'" + i + (r ? ". " + r : "");
  }
  return (s, i, a) => {
    if (t === !1)
      throw new E(
        o(i, " has been removed" + (n ? " in " + n : "")),
        E.ERR_DEPRECATED
      );
    return n && !Mt[i] && (Mt[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(s, i, a) : !0;
  };
};
tt.spelling = function(t) {
  return (n, r) => (console.warn(`${r} is likely a misspelling of ${t}`), !0);
};
function oo(e, t, n) {
  if (typeof e != "object")
    throw new E("options must be an object", E.ERR_BAD_OPTION_VALUE);
  const r = Object.keys(e);
  let o = r.length;
  for (; o-- > 0; ) {
    const s = r[o], i = t[s];
    if (i) {
      const a = e[s], u = a === void 0 || i(a, s, e);
      if (u !== !0)
        throw new E(
          "option " + s + " must be " + u,
          E.ERR_BAD_OPTION_VALUE
        );
      continue;
    }
    if (n !== !0)
      throw new E("Unknown option " + s, E.ERR_BAD_OPTION);
  }
}
const Ke = {
  assertOptions: oo,
  validators: tt
}, ne = Ke.validators;
let Re = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new xt(),
      response: new xt()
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = Ee(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: s } = n;
    r !== void 0 && Ke.assertOptions(
      r,
      {
        silentJSONParsing: ne.transitional(ne.boolean),
        forcedJSONParsing: ne.transitional(ne.boolean),
        clarifyTimeoutError: ne.transitional(ne.boolean),
        legacyInterceptorReqResOrdering: ne.transitional(ne.boolean)
      },
      !1
    ), o != null && (d.isFunction(o) ? n.paramsSerializer = {
      serialize: o
    } : Ke.assertOptions(
      o,
      {
        encode: ne.function,
        serialize: ne.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), Ke.assertOptions(
      n,
      {
        baseUrl: ne.spelling("baseURL"),
        withXsrfToken: ne.spelling("withXSRFToken")
      },
      !0
    ), n.method = (n.method || this.defaults.method || "get").toLowerCase();
    let i = s && d.merge(s.common, s[n.method]);
    s && d.forEach(["delete", "get", "head", "post", "put", "patch", "common"], (m) => {
      delete s[m];
    }), n.headers = G.concat(i, s);
    const a = [];
    let u = !0;
    this.interceptors.request.forEach(function(g) {
      if (typeof g.runWhen == "function" && g.runWhen(n) === !1)
        return;
      u = u && g.synchronous;
      const y = n.transitional || mt;
      y && y.legacyInterceptorReqResOrdering ? a.unshift(g.fulfilled, g.rejected) : a.push(g.fulfilled, g.rejected);
    });
    const c = [];
    this.interceptors.response.forEach(function(g) {
      c.push(g.fulfilled, g.rejected);
    });
    let f, h = 0, x;
    if (!u) {
      const m = [Lt.bind(this), void 0];
      for (m.unshift(...a), m.push(...c), x = m.length, f = Promise.resolve(n); h < x; )
        f = f.then(m[h++], m[h++]);
      return f;
    }
    x = a.length;
    let N = n;
    for (; h < x; ) {
      const m = a[h++], g = a[h++];
      try {
        N = m(N);
      } catch (y) {
        g.call(this, y);
        break;
      }
    }
    try {
      f = Lt.call(this, N);
    } catch (m) {
      return Promise.reject(m);
    }
    for (h = 0, x = c.length; h < x; )
      f = f.then(c[h++], c[h++]);
    return f;
  }
  getUri(t) {
    t = Ee(this.defaults, t);
    const n = sn(t.baseURL, t.url, t.allowAbsoluteUrls);
    return tn(n, t.params, t.paramsSerializer);
  }
};
d.forEach(["delete", "get", "head", "options"], function(t) {
  Re.prototype[t] = function(n, r) {
    return this.request(
      Ee(r || {}, {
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
        Ee(a || {}, {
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
  Re.prototype[t] = n(), Re.prototype[t + "Form"] = n(!0);
});
let io = class dn {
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
      r.reason || (r.reason = new $e(s, i, a), n(r.reason));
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
      token: new dn(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function so(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function ao(e) {
  return d.isObject(e) && e.isAxiosError === !0;
}
const ut = {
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
Object.entries(ut).forEach(([e, t]) => {
  ut[t] = e;
});
function fn(e) {
  const t = new Re(e), n = Ht(Re.prototype.request, t);
  return d.extend(n, Re.prototype, t, { allOwnKeys: !0 }), d.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return fn(Ee(e, o));
  }, n;
}
const U = fn(Ue);
U.Axios = Re;
U.CanceledError = $e;
U.CancelToken = io;
U.isCancel = rn;
U.VERSION = un;
U.toFormData = et;
U.AxiosError = E;
U.Cancel = U.CanceledError;
U.all = function(t) {
  return Promise.all(t);
};
U.spread = so;
U.isAxiosError = ao;
U.mergeConfig = Ee;
U.AxiosHeaders = G;
U.formToJSON = (e) => nn(d.isHTMLForm(e) ? new FormData(e) : e);
U.getAdapter = cn.getAdapter;
U.HttpStatusCode = ut;
U.default = U;
const {
  Axios: $o,
  AxiosError: jo,
  CanceledError: zo,
  isCancel: Wo,
  CancelToken: Ho,
  VERSION: qo,
  all: Xo,
  Cancel: Yo,
  isAxiosError: Vo,
  spread: Ko,
  toFormData: Jo,
  AxiosHeaders: Go,
  HttpStatusCode: Qo,
  formToJSON: Zo,
  getAdapter: ei,
  mergeConfig: ti
} = U, we = U.create({
  baseURL: "http://localhost:8080/api/v1",
  timeout: 3e4,
  headers: { "Content-Type": "application/json" }
});
we.interceptors.request.use((e) => {
  var t;
  try {
    const n = JSON.parse(localStorage.getItem("bpm-auth-storage") || "{}"), r = (t = n == null ? void 0 : n.state) == null ? void 0 : t.accessToken;
    r && (e.headers.Authorization = `Bearer ${r}`);
  } catch {
  }
  return e;
});
const _e = {
  list: (e) => we.get("/flows", { params: e }),
  get: (e) => we.get(`/flows/${e}`),
  create: (e) => we.post("/flows", e),
  update: (e, t) => we.put(`/flows/${e}`, t),
  execute: (e, t) => we.post(`/flows/${e}/execute`, t),
  advance: (e, t) => we.put(`/flow-instances/${e}/advance`, t),
  listInstances: (e) => we.get("/flow-instances", { params: e })
}, We = () => typeof window < "u" && window.__BPM_SHELL__, ce = {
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
function lo() {
  const [e, t] = _([]), [n, r] = _(!0), [o, s] = _(null), i = Wt();
  Fe(() => {
    var c;
    return (c = We()) == null || c.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows" }
    ]), _e.list().then((f) => {
      var h;
      return t(((h = f.data) == null ? void 0 : h.content) || f.data || []);
    }).catch((f) => s(f.message)).finally(() => r(!1)), () => {
      var f;
      return (f = We()) == null ? void 0 : f.clearBreadcrumb();
    };
  }, []);
  const a = (c) => {
    var f;
    (f = We()) == null || f.openTab({
      id: `flow-${c.id}`,
      label: c.name || c.id,
      icon: "🔀",
      path: `/studio/flows/${c.id}`
    }), i(`/studio/flows/${c.id}`);
  }, u = () => {
    var c;
    (c = We()) == null || c.openTab({
      id: "flow-new",
      label: "New Flow",
      icon: "🔀",
      path: "/studio/flows/new"
    }), i("/studio/flows/new");
  };
  return /* @__PURE__ */ b("div", { style: ce.page, children: [
    /* @__PURE__ */ b("div", { style: ce.header, children: [
      /* @__PURE__ */ l("h1", { style: ce.title, children: "🔄 Flows" }),
      /* @__PURE__ */ l("button", { style: ce.btn, onClick: u, children: "+ Tạo Flow" })
    ] }),
    n && /* @__PURE__ */ l("p", { style: ce.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ b("p", { style: ce.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ b("div", { children: [
      e.map((c) => /* @__PURE__ */ b(
        "div",
        {
          style: ce.card,
          onClick: () => a(c),
          onMouseEnter: (f) => f.currentTarget.style.borderColor = "#6366f1",
          onMouseLeave: (f) => f.currentTarget.style.borderColor = "#334155",
          children: [
            /* @__PURE__ */ b("div", { children: [
              /* @__PURE__ */ l("div", { style: ce.name, children: c.name || c.id }),
              /* @__PURE__ */ b("div", { style: ce.meta, children: [
                c.description || "Flow definition",
                " · v",
                c.version || 1
              ] })
            ] }),
            /* @__PURE__ */ l("span", { style: { color: "#6366f1", fontSize: "0.8rem", fontWeight: 600 }, children: c.status || "ACTIVE" })
          ]
        },
        c.id
      )),
      !n && e.length === 0 && /* @__PURE__ */ l("p", { style: ce.muted, children: "Chưa có flow nào." })
    ] })
  ] });
}
const co = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: lo
}, Symbol.toStringTag, { value: "Module" })), pn = [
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
], mn = [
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
], hn = [
  { type: "AskQuestion", icon: "❔", color: "#0ea5e9", label: "Ask a Question" },
  { type: "SendMessage", icon: "💭", color: "#0ea5e9", label: "Send a Message" },
  { type: "ConversationFlow", icon: "🗨️", color: "#0ea5e9", label: "Conversation Flow" },
  { type: "CustomEvent", icon: "⚡", color: "#0ea5e9", label: "Custom Event" }
], yn = [
  { type: "Ticket", icon: "🎫", color: "#d97706", label: "Ticket" },
  { type: "PersistCase", icon: "💾", color: "#64748b", label: "Persist Case" }
], uo = [
  { id: "general", label: "General", shapes: pn },
  { id: "automations", label: "Automations", shapes: mn },
  { id: "conversation", label: "Conversation", shapes: hn },
  { id: "system", label: "System", shapes: yn }
], bt = [...pn, ...mn, ...hn, ...yn], Ce = {
  panel: { width: 220, background: "#1e293b", borderRight: "1px solid #334155", padding: "0.75rem", overflowY: "auto", flexShrink: 0 },
  catHeader: { color: "#94a3b8", fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: "0.75rem", marginBottom: "0.35rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.35rem", userSelect: "none" },
  chevron: { fontSize: "0.55rem", transition: "transform 0.15s" },
  item: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.35rem 0.5rem", marginBottom: "0.15rem", borderRadius: "0.375rem", cursor: "grab", userSelect: "none", border: "1px solid transparent", transition: "all 0.15s" },
  icon: { fontSize: "0.9rem", width: 22, textAlign: "center", flexShrink: 0 },
  label: { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }
};
function fo({ onDragStart: e }) {
  const [t, n] = _(null), [r, o] = _({}), s = (i) => o((a) => ({ ...a, [i]: !a[i] }));
  return /* @__PURE__ */ l("div", { style: Ce.panel, children: uo.map((i) => /* @__PURE__ */ b("div", { children: [
    /* @__PURE__ */ b("div", { style: Ce.catHeader, onClick: () => s(i.id), children: [
      /* @__PURE__ */ l("span", { style: { ...Ce.chevron, transform: r[i.id] ? "rotate(-90deg)" : "rotate(0deg)" }, children: "▾" }),
      i.label,
      " (",
      i.shapes.length,
      ")"
    ] }),
    !r[i.id] && i.shapes.map((a) => /* @__PURE__ */ b(
      "div",
      {
        style: { ...Ce.item, background: t === a.type ? "#334155" : "transparent", borderColor: t === a.type ? a.color + "60" : "transparent" },
        draggable: !0,
        onDragStart: (u) => {
          u.dataTransfer.setData("application/bpm-shape", JSON.stringify(a)), e == null || e(a);
        },
        onMouseEnter: () => n(a.type),
        onMouseLeave: () => n(null),
        children: [
          /* @__PURE__ */ l("span", { style: { ...Ce.icon, color: a.color }, children: a.icon }),
          /* @__PURE__ */ l("span", { style: Ce.label, children: a.label })
        ]
      },
      a.type
    ))
  ] }, i.id)) });
}
const Bt = 20, po = 100, mo = 48, fe = 140, pe = 56, He = 5, Pe = 10, re = (e) => Math.round(e / Bt) * Bt;
function ho(e) {
  var t;
  return ((t = bt.find((n) => n.type === e)) == null ? void 0 : t.color) || "#64748b";
}
function yo(e) {
  var t;
  return ((t = bt.find((n) => n.type === e)) == null ? void 0 : t.icon) || "?";
}
function gt(e) {
  const t = e.w || fe, n = e.h || pe;
  return [
    // Top: left, center, right
    { key: "top-l", x: e.x + t * 0.25, y: e.y },
    { key: "top-c", x: e.x + t * 0.5, y: e.y },
    { key: "top-r", x: e.x + t * 0.75, y: e.y },
    // Right: top, center, bottom
    { key: "right-t", x: e.x + t, y: e.y + n * 0.25 },
    { key: "right-c", x: e.x + t, y: e.y + n * 0.5 },
    { key: "right-b", x: e.x + t, y: e.y + n * 0.75 },
    // Bottom: left, center, right
    { key: "bottom-l", x: e.x + t * 0.25, y: e.y + n },
    { key: "bottom-c", x: e.x + t * 0.5, y: e.y + n },
    { key: "bottom-r", x: e.x + t * 0.75, y: e.y + n },
    // Left: top, center, bottom
    { key: "left-t", x: e.x, y: e.y + n * 0.25 },
    { key: "left-c", x: e.x, y: e.y + n * 0.5 },
    { key: "left-b", x: e.x, y: e.y + n * 0.75 }
  ];
}
function ve(e, t, n) {
  const r = gt(e);
  let o = r[0], s = 1 / 0;
  for (const i of r) {
    const a = (i.x - t) ** 2 + (i.y - n) ** 2;
    a < s && (s = a, o = i);
  }
  return o;
}
function Ne(e, t, n, r, o, s, i) {
  const a = e.find((f) => f.id === t);
  if (!a) return { x: r ?? 0, y: o ?? 0 };
  if (n) {
    const f = gt(a).find((h) => h.key === n);
    if (f) return f;
  }
  if (s != null && i != null)
    return ve(a, s, i);
  const u = a.w || fe, c = a.h || pe;
  return { x: a.x + u, y: a.y + c / 2 };
}
function st(e, t, n, r) {
  const o = Math.abs(n - e), s = Math.abs(r - t), i = Math.max(o, s) * 0.4;
  return Math.abs(n - e) > Math.abs(r - t) ? `M ${e} ${t} C ${e + i} ${t}, ${n - i} ${r}, ${n} ${r}` : `M ${e} ${t} C ${e} ${t + i}, ${n} ${r - i}, ${n} ${r}`;
}
function Ut(e, t, n, r) {
  return Math.atan2(r - t, n - e) * 180 / Math.PI;
}
function bo(e, t) {
  if (!e.length) return e;
  const n = {}, r = /* @__PURE__ */ new Set();
  t.forEach((c) => {
    n[c.fromShapeId] || (n[c.fromShapeId] = []), n[c.fromShapeId].push(c.toShapeId), r.add(c.toShapeId);
  });
  const o = e.filter((c) => !r.has(c.id)).map((c) => c.id);
  o.length || o.push(e[0].id);
  const s = {}, i = [...o];
  for (o.forEach((c) => {
    s[c] = 0;
  }); i.length; ) {
    const c = i.shift();
    for (const f of n[c] || [])
      s[f] === void 0 && (s[f] = s[c] + 1, i.push(f));
  }
  const a = {};
  e.forEach((c) => {
    const f = s[c.id] ?? 0;
    a[f] || (a[f] = []), a[f].push(c.id);
  });
  const u = {};
  return Object.entries(a).forEach(([c, f]) => {
    f.forEach((h, x) => {
      u[h] = { x: re(80 + x * 200), y: re(60 + Number(c) * 130) };
    });
  }), e.map((c) => u[c.id] ? { ...c, ...u[c.id] } : c);
}
function go({
  shapes: e,
  connectors: t,
  validationErrors: n,
  selectedId: r,
  onSelectShape: o,
  onUpdateShape: s,
  onUpdateShapes: i,
  onAddShape: a,
  onAddConnector: u,
  onUpdateConnector: c,
  onDeleteShape: f,
  onDeleteConnector: h,
  zoom: x,
  onZoomChange: N
}) {
  const m = St(null), [g, y] = _(null), [O, j] = _(null), [I, M] = _(null), [P, Y] = _(null), [B, oe] = _({ x: 0, y: 0 }), [Q, me] = _(!1), ae = St(null), [he, ue] = _({ x: 0, y: 0 }), [ee, de] = _(null), [$, le] = _(null), z = ie((p) => {
    const C = m.current.getBoundingClientRect();
    return { x: (p.clientX - C.left - B.x) / x, y: (p.clientY - C.top - B.y) / x };
  }, [B, x]), xe = ie((p) => {
    p.preventDefault();
    const C = p.dataTransfer.getData("application/bpm-shape");
    if (!C) return;
    const k = JSON.parse(C), { x: S, y: R } = z(p);
    a == null || a({ ...k, id: `shape_${Date.now()}`, x: re(S - fe / 2), y: re(R - pe / 2), w: fe, h: pe, name: k.label });
  }, [a, z]), Ae = ie((p) => {
    const { x: C, y: k } = z(p);
    if (ue({ x: C, y: k }), g)
      s == null || s(g.id, { x: re(C - g.ox), y: re(k - g.oy) });
    else if (O) {
      const S = e.find((R) => R.id === O.id);
      if (S) {
        const R = re(Math.max(po, C - S.x)), v = re(Math.max(mo, k - S.y));
        s == null || s(O.id, { w: R, h: v });
      }
    } else if (I) {
      const S = e.find((D) => {
        const te = D.w || fe, ye = D.h || pe;
        return C >= D.x - 15 && C <= D.x + te + 15 && k >= D.y - 15 && k <= D.y + ye + 15;
      }), R = S ? ve(S, C, k) : null, v = R ? Math.hypot(R.x - C, R.y - k) : 1 / 0;
      le(v < 25 && S ? { shapeId: S.id, key: R.key } : null), M((D) => ({ ...D, curX: C, curY: k, hoverShape: (S == null ? void 0 : S.id) || null }));
    } else if (P) {
      const S = e.find((D) => {
        if (D.id === P.fromId) return !1;
        const te = D.w || fe, ye = D.h || pe;
        return C >= D.x - 15 && C <= D.x + te + 15 && k >= D.y - 15 && k <= D.y + ye + 15;
      }), R = S ? ve(S, C, k) : null, v = R ? Math.hypot(R.x - C, R.y - k) : 1 / 0;
      le(v < 25 && S ? { shapeId: S.id, key: R.key } : null), Y((D) => ({ ...D, curX: C, curY: k }));
    } else Q && ae.current && oe({ x: p.clientX - ae.current.x, y: p.clientY - ae.current.y });
  }, [g, O, I, P, Q, e, z, s]), w = ie((p) => {
    const { x: C, y: k } = z(p);
    if (I) {
      const S = e.find((v) => {
        const D = v.w || fe, te = v.h || pe;
        return C >= v.x - 15 && C <= v.x + D + 15 && k >= v.y - 15 && k <= v.y + te + 15;
      }), R = t.find((v) => v.id === I.connId);
      if (R) {
        const v = {};
        if (I.end === "from")
          if (S && S.id !== R.toShapeId) {
            const D = ve(S, C, k);
            v.fromShapeId = S.id, v.fromPort = D.key, v.fromFreeX = void 0, v.fromFreeY = void 0;
          } else
            v.fromShapeId = null, v.fromPort = null, v.fromFreeX = re(C), v.fromFreeY = re(k);
        else if (S && S.id !== R.fromShapeId) {
          const D = ve(S, C, k);
          v.toShapeId = S.id, v.toPort = D.key, v.toFreeX = void 0, v.toFreeY = void 0;
        } else
          v.toShapeId = null, v.toPort = null, v.toFreeX = re(C), v.toFreeY = re(k);
        c == null || c(I.connId, v);
      }
      M(null), le(null);
    }
    if (P) {
      const S = e.find((R) => {
        const v = R.w || fe, D = R.h || pe;
        return C >= R.x - 15 && C <= R.x + v + 15 && k >= R.y - 15 && k <= R.y + D + 15;
      });
      if (S && S.id !== P.fromId) {
        const R = e.find((te) => te.id === P.fromId), v = ve(S, C, k), D = ve(R, P.startX, P.startY);
        u == null || u({
          id: `conn_${Date.now()}`,
          fromShapeId: P.fromId,
          fromPort: D.key,
          toShapeId: S.id,
          toPort: v.key,
          label: "",
          condition: ""
        });
      }
      Y(null), le(null);
    }
    y(null), j(null), Q && (me(!1), ae.current = null);
  }, [I, P, e, t, Q, z, u, c]), A = (p) => {
    p.button === 1 || p.button === 0 && p.altKey ? (me(!0), ae.current = { x: p.clientX - B.x, y: p.clientY - B.y }) : o == null || o(null);
  }, L = ie((p) => {
    if (!p.ctrlKey && !p.metaKey) return;
    p.preventDefault();
    const C = p.deltaY > 0 ? -0.08 : 0.08;
    N == null || N(Math.min(2, Math.max(0.3, x + C)));
  }, [x, N]), H = (p) => {
    p.key === "Escape" && (Y(null), M(null), le(null)), (p.key === "Delete" || p.key === "Backspace") && r && (t.find((C) => C.id === r) ? h == null || h(r) : f == null || f(r));
  }, je = (p) => (n || []).filter((C) => C.shapeId === p), bn = (p) => {
    const C = p.fromShapeId ? Ne(e, p.fromShapeId, p.fromPort, p.fromFreeX, p.fromFreeY) : { x: p.fromFreeX ?? 0, y: p.fromFreeY ?? 0 }, k = p.toShapeId ? Ne(e, p.toShapeId, p.toPort, p.toFreeX, p.toFreeY) : { x: p.toFreeX ?? 0, y: p.toFreeY ?? 0 }, S = p.fromShapeId && !p.fromPort ? Ne(e, p.fromShapeId, p.fromPort, p.fromFreeX, p.fromFreeY, k.x, k.y) : C, R = p.toShapeId && !p.toPort ? Ne(e, p.toShapeId, p.toPort, p.toFreeX, p.toFreeY, S.x, S.y) : k, v = r === p.id, D = v ? "#60a5fa" : "#94a3b8", te = Ut(S.x, S.y, R.x, R.y), ye = te * Math.PI / 180, W = R.x, be = R.y, Se = R.x - Math.cos(ye) * Pe, wn = R.y - Math.sin(ye) * Pe, wt = st(S.x, S.y, Se, wn), Sn = (S.x + R.x) / 2, vn = (S.y + R.y) / 2;
    return /* @__PURE__ */ b("g", { children: [
      /* @__PURE__ */ l(
        "path",
        {
          d: wt,
          stroke: "transparent",
          strokeWidth: 14,
          fill: "none",
          style: { cursor: "pointer" },
          onClick: (ke) => {
            ke.stopPropagation(), o == null || o(p.id);
          }
        }
      ),
      /* @__PURE__ */ l(
        "path",
        {
          d: wt,
          stroke: D,
          strokeWidth: v ? 2.5 : 1.8,
          fill: "none",
          strokeDasharray: !p.fromShapeId || !p.toShapeId ? "6 3" : "none"
        }
      ),
      /* @__PURE__ */ l(
        "polygon",
        {
          points: `${-Pe},${-Pe / 2} 0,0 ${-Pe},${Pe / 2}`,
          fill: D,
          transform: `translate(${W},${be}) rotate(${te})`
        }
      ),
      /* @__PURE__ */ l(
        "circle",
        {
          cx: S.x,
          cy: S.y,
          r: v ? 6 : 4,
          fill: v ? "#22c55e" : "#475569",
          stroke: "#fff",
          strokeWidth: 1.5,
          style: { cursor: "grab" },
          onMouseDown: (ke) => {
            ke.stopPropagation(), o == null || o(p.id), M({ connId: p.id, end: "from", curX: S.x, curY: S.y, hoverShape: null });
          }
        }
      ),
      /* @__PURE__ */ l(
        "circle",
        {
          cx: R.x,
          cy: R.y,
          r: v ? 6 : 4,
          fill: v ? "#ef4444" : "#475569",
          stroke: "#fff",
          strokeWidth: 1.5,
          style: { cursor: "grab" },
          onMouseDown: (ke) => {
            ke.stopPropagation(), o == null || o(p.id), M({ connId: p.id, end: "to", curX: R.x, curY: R.y, hoverShape: null });
          }
        }
      ),
      p.label && /* @__PURE__ */ l("text", { x: Sn, y: vn - 8, fill: "#94a3b8", fontSize: "10", textAnchor: "middle", children: p.label })
    ] }, p.id);
  }, gn = (p) => {
    const C = p.w || fe, k = p.h || pe, S = ho(p.type), R = je(p.id), v = r === p.id, D = ee === p.id, te = gt(p), ye = v || D || P;
    return /* @__PURE__ */ b("div", { children: [
      /* @__PURE__ */ b(
        "div",
        {
          style: {
            position: "absolute",
            left: p.x,
            top: p.y,
            width: C,
            height: k,
            borderRadius: "0.5rem",
            display: "flex",
            alignItems: "center",
            gap: "0.5rem",
            padding: "0 0.75rem",
            cursor: "move",
            userSelect: "none",
            background: S + "20",
            border: `2px solid ${v ? "#fff" : S}`,
            boxShadow: v ? `0 0 0 2px ${S}80` : "none",
            transition: "box-shadow 0.15s"
          },
          onMouseDown: (W) => {
            if (W.button !== 0) return;
            W.stopPropagation(), o == null || o(p.id);
            const { x: be, y: Se } = z(W);
            y({ id: p.id, ox: be - p.x, oy: Se - p.y });
          },
          onMouseEnter: () => de(p.id),
          onMouseLeave: () => de(null),
          role: "button",
          "aria-label": `${p.type}: ${p.name || p.type}`,
          children: [
            /* @__PURE__ */ l("span", { style: { fontSize: "1.1rem" }, children: yo(p.type) }),
            /* @__PURE__ */ l("span", { style: { color: "#fff", fontSize: "0.72rem", fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", flex: 1 }, children: p.name || p.type }),
            R.length > 0 && /* @__PURE__ */ l("div", { style: {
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
            }, title: R.map((W) => W.message).join(", "), children: R.length })
          ]
        }
      ),
      ye && te.map((W) => {
        const be = $ && $.shapeId === p.id && $.key === W.key;
        return /* @__PURE__ */ l(
          "div",
          {
            style: {
              position: "absolute",
              left: W.x - He,
              top: W.y - He,
              width: He * 2,
              height: He * 2,
              borderRadius: "50%",
              background: be ? "#22c55e" : "#475569",
              border: be ? "2px solid #fff" : "2px solid #94a3b8",
              cursor: "crosshair",
              zIndex: 4,
              transform: be ? "scale(2)" : "scale(1)",
              transition: "transform 0.12s, background 0.12s, border 0.12s",
              boxShadow: be ? "0 0 8px #22c55e" : "none"
            },
            onMouseDown: (Se) => {
              Se.stopPropagation(), Y({ fromId: p.id, startX: W.x, startY: W.y, curX: W.x, curY: W.y });
            },
            onMouseUp: (Se) => {
              Se.stopPropagation();
            }
          },
          W.key
        );
      }),
      v && /* @__PURE__ */ l(
        "div",
        {
          style: {
            position: "absolute",
            left: p.x + C - 5,
            top: p.y + k - 5,
            width: 10,
            height: 10,
            cursor: "nwse-resize",
            zIndex: 5,
            background: "#60a5fa",
            borderRadius: 2,
            border: "1px solid #fff"
          },
          onMouseDown: (W) => {
            W.stopPropagation(), j({ id: p.id });
          }
        }
      )
    ] }, p.id);
  };
  return /* @__PURE__ */ b(
    "div",
    {
      ref: m,
      style: {
        flex: 1,
        position: "relative",
        overflow: "hidden",
        background: "#0f172a",
        backgroundImage: "radial-gradient(circle, #1e293b 1px, transparent 1px)",
        backgroundSize: "20px 20px"
      },
      onDrop: xe,
      onDragOver: (p) => p.preventDefault(),
      onMouseDown: A,
      onMouseMove: Ae,
      onMouseUp: w,
      onWheel: L,
      onKeyDown: H,
      tabIndex: 0,
      role: "application",
      "aria-label": "Flow Designer Canvas",
      children: [
        /* @__PURE__ */ b("div", { style: { position: "absolute", top: 8, right: 8, display: "flex", gap: "0.25rem", zIndex: 10 }, children: [
          /* @__PURE__ */ l("button", { style: qe, onClick: () => N == null ? void 0 : N(Math.min(x + 0.1, 2)), title: "Zoom In", children: "🔍+" }),
          /* @__PURE__ */ l("button", { style: qe, onClick: () => N == null ? void 0 : N(Math.max(x - 0.1, 0.3)), title: "Zoom Out", children: "🔍−" }),
          /* @__PURE__ */ l("button", { style: qe, onClick: () => {
            N == null || N(1), oe({ x: 0, y: 0 });
          }, title: "Reset View", children: "⟲" }),
          /* @__PURE__ */ l("button", { style: qe, onClick: () => i == null ? void 0 : i(bo(e, t)), title: "Auto Layout", children: "⊞" })
        ] }),
        P && /* @__PURE__ */ l("div", { style: { position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", zIndex: 10, padding: "0.25rem 0.75rem", background: "#22c55e", borderRadius: "0.25rem", color: "#fff", fontSize: "0.7rem", fontWeight: 600 }, children: "Kéo đến shape đích để kết nối • Esc để hủy" }),
        I && /* @__PURE__ */ l("div", { style: { position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", zIndex: 10, padding: "0.25rem 0.75rem", background: "#6366f1", borderRadius: "0.25rem", color: "#fff", fontSize: "0.7rem", fontWeight: 600 }, children: "Kéo đến shape mới để chuyển kết nối • Thả vào vùng trống để tách rời" }),
        /* @__PURE__ */ b("div", { style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", transform: `translate(${B.x}px, ${B.y}px) scale(${x})`, transformOrigin: "0 0" }, children: [
          /* @__PURE__ */ l("svg", { style: { position: "absolute", top: 0, left: 0, width: "100%", height: "100%", overflow: "visible", pointerEvents: "none" }, children: /* @__PURE__ */ b("g", { style: { pointerEvents: "auto" }, children: [
            (t || []).map(bn),
            P && /* @__PURE__ */ b("g", { children: [
              /* @__PURE__ */ l(
                "path",
                {
                  d: st(P.startX, P.startY, P.curX, P.curY),
                  stroke: "#22c55e",
                  strokeWidth: 2,
                  fill: "none",
                  strokeDasharray: "6 3",
                  style: { pointerEvents: "none" }
                }
              ),
              /* @__PURE__ */ l(
                "polygon",
                {
                  points: "0,-4 8,0 0,4",
                  fill: "#22c55e",
                  transform: `translate(${P.curX},${P.curY}) rotate(${Ut(P.startX, P.startY, P.curX, P.curY)})`
                }
              )
            ] }),
            I && (() => {
              const p = t.find((D) => D.id === I.connId);
              if (!p) return null;
              const k = (I.end === "from" ? "to" : "from") === "from" ? Ne(e, p.fromShapeId, p.fromPort, p.fromFreeX, p.fromFreeY) : Ne(e, p.toShapeId, p.toPort, p.toFreeX, p.toFreeY), S = { x: I.curX, y: I.curY }, [R, v] = I.end === "from" ? [S, k] : [k, S];
              return /* @__PURE__ */ l(
                "path",
                {
                  d: st(R.x, R.y, v.x, v.y),
                  stroke: "#6366f1",
                  strokeWidth: 2,
                  fill: "none",
                  strokeDasharray: "4 4",
                  style: { pointerEvents: "none" }
                }
              );
            })()
          ] }) }),
          (e || []).map(gn),
          (!e || e.length === 0) && /* @__PURE__ */ b("div", { style: { position: "absolute", top: "50%", left: "50%", transform: "translate(-50%, -50%)", color: "#475569", fontSize: "0.9rem", textAlign: "center", pointerEvents: "none" }, children: [
            "Kéo Shape từ palette bên trái vào đây",
            /* @__PURE__ */ l("br", {}),
            "để bắt đầu thiết kế Flow"
          ] })
        ] })
      ]
    }
  );
}
const qe = {
  padding: "0.3rem 0.5rem",
  background: "#1e293b",
  border: "1px solid #334155",
  borderRadius: "0.25rem",
  color: "#94a3b8",
  fontSize: "0.75rem",
  cursor: "pointer"
}, T = {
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
function F({ label: e, hint: t, children: n }) {
  return /* @__PURE__ */ b("div", { style: T.group, children: [
    /* @__PURE__ */ l("div", { style: T.label, children: e }),
    n,
    t && /* @__PURE__ */ l("div", { style: T.hint, children: t })
  ] });
}
function q({ value: e, placeholder: t, onChange: n, type: r = "text" }) {
  return /* @__PURE__ */ l("input", { style: T.input, type: r, value: e || "", placeholder: t, onChange: (o) => n(r === "number" ? Number(o.target.value) : o.target.value) });
}
function Xe({ value: e, placeholder: t, onChange: n }) {
  return /* @__PURE__ */ l("textarea", { style: T.textarea, value: e || "", placeholder: t, onChange: (r) => n(r.target.value) });
}
function K({ value: e, options: t, onChange: n }) {
  var r;
  return /* @__PURE__ */ l("select", { style: T.select, value: e || ((r = t[0]) == null ? void 0 : r.value) || "", onChange: (o) => n(o.target.value), children: t.map((o) => /* @__PURE__ */ l("option", { value: o.value, children: o.label }, o.value)) });
}
function wo({ label: e, checked: t, onChange: n }) {
  return /* @__PURE__ */ b("label", { style: { display: "flex", alignItems: "center", color: "#e2e8f0", fontSize: "0.8rem", cursor: "pointer" }, children: [
    /* @__PURE__ */ l("input", { type: "checkbox", style: T.checkbox, checked: t || !1, onChange: (r) => n(r.target.checked) }),
    e
  ] });
}
function So({ shape: e, onChange: t }) {
  const n = e.type, r = (a) => (u) => t(a, u), o = (a, u, c) => /* @__PURE__ */ l(F, { label: a, children: /* @__PURE__ */ l(q, { value: e[u], placeholder: c, onChange: r(u) }) }), s = (a, u, c) => /* @__PURE__ */ l(F, { label: a, children: /* @__PURE__ */ l(q, { value: e[u], placeholder: c, type: "number", onChange: r(u) }) });
  if (n === "Assignment") return /* @__PURE__ */ b(Z, { children: [
    /* @__PURE__ */ l(F, { label: "Routing Strategy", children: /* @__PURE__ */ l(K, { value: e.routingStrategy, onChange: r("routingStrategy"), options: [
      { value: "WORKLIST", label: "Worklist (specific operator)" },
      { value: "WORKBASKET", label: "Workbasket (work queue)" },
      { value: "SKILL_BASED", label: "Skill-based routing" },
      { value: "BUSINESS_LOGIC", label: "Business logic (rule)" },
      { value: "ROUND_ROBIN", label: "Round robin" }
    ] }) }),
    o("Assign To", "assignTo", "Operator ID or expression"),
    (e.routingStrategy === "WORKBASKET" || e.routingStrategy === "SKILL_BASED") && o("Work Queue", "workQueue", "Work queue name"),
    e.routingStrategy === "BUSINESS_LOGIC" && o("Routing Rule", "routingRuleId", "Routing rule reference"),
    /* @__PURE__ */ l(F, { label: "Instruction Text", hint: "Guidance displayed to the operator", children: /* @__PURE__ */ l(Xe, { value: e.instructionText, placeholder: "Instructions for the operator...", onChange: r("instructionText") }) }),
    o("SLA Reference", "slaRef", "SLA rule name"),
    /* @__PURE__ */ l("div", { style: T.hint, children: "💡 Flow Actions (forms, pre/post processing) are configured on connectors leaving this shape." })
  ] });
  if (n === "End") return /* @__PURE__ */ b(F, { label: "Resolved Status", children: [
    /* @__PURE__ */ l(K, { value: e.status, onChange: r("status"), options: [
      { value: "Resolved-Completed", label: "Resolved-Completed" },
      { value: "Resolved-Rejected", label: "Resolved-Rejected" },
      { value: "Resolved-Withdrawn", label: "Resolved-Withdrawn" },
      { value: "custom", label: "(Custom status)" }
    ] }),
    e.status === "custom" && /* @__PURE__ */ l(q, { value: e.customStatus, placeholder: "Custom status...", onChange: r("customStatus") })
  ] });
  if (n === "Decision") return /* @__PURE__ */ b(Z, { children: [
    /* @__PURE__ */ l(F, { label: "Decision Logic Type", children: /* @__PURE__ */ l(K, { value: e.decisionLogicType, onChange: r("decisionLogicType"), options: [
      { value: "WHEN_RULE", label: "When Rule" },
      { value: "EXPRESSION", label: "Expression" },
      { value: "DECISION_TABLE", label: "Decision Table" },
      { value: "DECISION_TREE", label: "Decision Tree" }
    ] }) }),
    (!e.decisionLogicType || e.decisionLogicType === "WHEN_RULE") && o("When Rule", "whenRule", "When rule name"),
    e.decisionLogicType === "EXPRESSION" && /* @__PURE__ */ l(F, { label: "Expression", children: /* @__PURE__ */ l(Xe, { value: e.expression, placeholder: "Boolean expression...", onChange: r("expression") }) }),
    e.decisionLogicType === "DECISION_TABLE" && o("Decision Table", "decisionTableRef", "Decision Table name"),
    e.decisionLogicType === "DECISION_TREE" && o("Decision Tree", "decisionTreeRef", "Decision Tree name")
  ] });
  if (n === "Approval") return /* @__PURE__ */ b(Z, { children: [
    o("Approver", "approver", "Operator or reporting structure"),
    /* @__PURE__ */ l(F, { label: "Approval Mode", children: /* @__PURE__ */ l(K, { value: e.approvalType, onChange: r("approvalType"), options: [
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
  if (n === "Wait") return /* @__PURE__ */ b(Z, { children: [
    /* @__PURE__ */ l(F, { label: "Wait Condition Type", children: /* @__PURE__ */ l(K, { value: e.waitConditionType, onChange: r("waitConditionType"), options: [
      { value: "DURATION", label: "Duration" },
      { value: "DATETIME_PROPERTY", label: "DateTime property" },
      { value: "CASE_STATUS", label: "Case status change" },
      { value: "EVENT", label: "External event" }
    ] }) }),
    (!e.waitConditionType || e.waitConditionType === "DURATION") && /* @__PURE__ */ b("div", { style: { display: "flex", gap: "0.5rem" }, children: [
      /* @__PURE__ */ l("div", { style: { flex: 1 }, children: s("Duration", "durationValue", "30") }),
      /* @__PURE__ */ l("div", { style: { flex: 1 }, children: /* @__PURE__ */ l(F, { label: "Unit", children: /* @__PURE__ */ l(K, { value: e.durationUnit, onChange: r("durationUnit"), options: [
        { value: "MINUTES", label: "Minutes" },
        { value: "HOURS", label: "Hours" },
        { value: "DAYS", label: "Days" },
        { value: "BUSINESS_DAYS", label: "Business Days" }
      ] }) }) })
    ] }),
    e.waitConditionType === "DATETIME_PROPERTY" && o("DateTime Property", "dateTimeProperty", ".PropertyPath"),
    e.waitConditionType === "CASE_STATUS" && /* @__PURE__ */ b(Z, { children: [
      o("Target Case", "targetCaseId", "Case ID expression"),
      o("Target Status", "targetStatus", "e.g. Resolved-Completed")
    ] }),
    e.waitConditionType === "EVENT" && o("Event Name", "eventName", "Event name to wait for")
  ] });
  if (n === "CreateCase") return /* @__PURE__ */ b(Z, { children: [
    o("Case Type", "caseType", "e.g. LoanRequest"),
    /* @__PURE__ */ l(F, { label: "Relationship", children: /* @__PURE__ */ l(K, { value: e.caseRelation, onChange: r("caseRelation"), options: [
      { value: "CHILD", label: "Child Case" },
      { value: "TOP_LEVEL", label: "Top-level Case" },
      { value: "SPIN_OFF", label: "Spin-off" }
    ] }) }),
    o("Init Data Transform", "dataTransformId", "Data Transform to initialize child"),
    e.caseRelation === "CHILD" && /* @__PURE__ */ l(F, { label: "Data Propagation", children: /* @__PURE__ */ l(K, { value: e.propagationMode, onChange: r("propagationMode"), options: [
      { value: "NONE", label: "None" },
      { value: "PARENT_TO_CHILD", label: "Parent → Child" },
      { value: "BIDIRECTIONAL", label: "Bidirectional" }
    ] }) })
  ] });
  if (n === "SubProcess") return o("Sub-Flow Name", "subFlowName", "Flow name");
  if (n === "Fork") return /* @__PURE__ */ l(F, { label: "Join Type", hint: "AND = wait all branches, OR = wait first", children: /* @__PURE__ */ l(K, { value: e.joinType, onChange: r("joinType"), options: [
    { value: "AND", label: "AND (wait all)" },
    { value: "OR", label: "OR (wait any)" }
  ] }) });
  if (n === "SplitForEach") return /* @__PURE__ */ b(Z, { children: [
    o("Iterator Property", "iteratorPropertyPath", ".PageListProperty"),
    o("Sub-Flow", "subFlowId", "Flow to run for each item")
  ] });
  if (n === "Swimlane") return /* @__PURE__ */ b(Z, { children: [
    o("Swimlane Name", "swimlaneName", "Lane name"),
    o("Role / Team", "roleName", "Role or team responsible")
  ] });
  if (n === "Ticket") return /* @__PURE__ */ l(F, { label: "Ticket Name", hint: "Named checkpoint — flow can jump here", children: /* @__PURE__ */ l(q, { value: e.ticketName, placeholder: "e.g. ErrorHandler", onChange: r("ticketName") }) });
  if (n === "PersistCase") return /* @__PURE__ */ l("div", { style: T.hint, children: "💾 Forces a save of case data at this point in the flow. No configuration needed." });
  if (n === "SendEmail") return /* @__PURE__ */ b(Z, { children: [
    o("To", "emailTo", "Recipient expression"),
    o("CC", "ccExpression", "CC recipients"),
    o("Correspondence", "correspondence", "Correspondence rule name")
  ] });
  if (n === "Annotation") return /* @__PURE__ */ l(F, { label: "Annotation Text", children: /* @__PURE__ */ l(Xe, { value: e.annotationText, placeholder: "Notes or comments...", onChange: r("annotationText") }) });
  if (n === "AskQuestion") return /* @__PURE__ */ b(Z, { children: [
    /* @__PURE__ */ l(F, { label: "Question Text", children: /* @__PURE__ */ l(Xe, { value: e.questionText, placeholder: "What to ask the user...", onChange: r("questionText") }) }),
    /* @__PURE__ */ l(F, { label: "Response Type", children: /* @__PURE__ */ l(K, { value: e.questionType, onChange: r("questionType"), options: [
      { value: "TEXT", label: "Free text" },
      { value: "SINGLE_CHOICE", label: "Single choice" },
      { value: "MULTI_CHOICE", label: "Multiple choice" },
      { value: "DATE", label: "Date" },
      { value: "NUMBER", label: "Number" },
      { value: "BOOLEAN", label: "Yes/No" }
    ] }) }),
    o("Response Property", "responsePropertyPath", ".PropertyPath")
  ] });
  if (n === "CustomEvent") return /* @__PURE__ */ l(Z, { children: o("Event Name", "eventName", "Custom event name") });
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
  return i[n] ? o(...i[n]) : n === "UpdateCase" ? /* @__PURE__ */ b(Z, { children: [
    o("Target Case", "targetCase", 'Case ID or "all children"'),
    o("Property to Update", "updateProperty", "e.g. .pyUrgencyWork")
  ] }) : null;
}
function vo({ connector: e, shapes: t, onChange: n }) {
  var i;
  const r = t == null ? void 0 : t.find((a) => a.id === e.fromShapeId), o = (r == null ? void 0 : r.type) === "Assignment" || (r == null ? void 0 : r.type) === "Approval" || (r == null ? void 0 : r.type) === "AssignmentService", s = (a) => (u) => n(a, u);
  return /* @__PURE__ */ b(Z, { children: [
    /* @__PURE__ */ l(F, { label: "Label", children: /* @__PURE__ */ l(q, { value: e.label, placeholder: 'e.g. "Approved", "Rejected"', onChange: s("label") }) }),
    o && /* @__PURE__ */ b("div", { style: T.section, children: [
      /* @__PURE__ */ l("div", { style: T.sectionTitle, children: "⚡ Flow Action" }),
      /* @__PURE__ */ l(F, { label: "Flow Action Name", hint: "Name of the action button (e.g. Submit, Approve)", children: /* @__PURE__ */ l(q, { value: e.flowActionName, placeholder: "e.g. Submit", onChange: s("flowActionName") }) }),
      /* @__PURE__ */ l(F, { label: "Likelihood (%)", hint: "Expected % of users choosing this path (1-100)", children: /* @__PURE__ */ l(q, { value: e.likelihood, placeholder: "100", type: "number", onChange: s("likelihood") }) })
    ] }),
    !o && /* @__PURE__ */ b("div", { style: T.section, children: [
      /* @__PURE__ */ l("div", { style: T.sectionTitle, children: "🔀 Condition" }),
      /* @__PURE__ */ l(F, { label: "Condition Type", children: /* @__PURE__ */ l(K, { value: e.conditionType, onChange: s("conditionType"), options: [
        { value: "ALWAYS", label: "Always (unconditional)" },
        { value: "WHEN", label: "When Rule" },
        { value: "RESULT", label: "Result value match" },
        { value: "ELSE", label: "Otherwise (else)" },
        { value: "PERCENTAGE", label: "Percentage (for Decision Fork)" }
      ] }) }),
      e.conditionType === "WHEN" && /* @__PURE__ */ l(F, { label: "When Rule", hint: "When Rule reference to evaluate at run time", children: /* @__PURE__ */ l(q, { value: e.whenRule, placeholder: "IsApproved", onChange: s("whenRule") }) }),
      e.conditionType === "RESULT" && /* @__PURE__ */ l(F, { label: "Result Value", hint: "Return value to match (e.g. True, False, or property value)", children: /* @__PURE__ */ l(q, { value: e.result, placeholder: "True", onChange: s("result") }) }),
      /* @__PURE__ */ l(F, { label: "Likelihood (%)", hint: "Expected % — connectors evaluated in decreasing order", children: /* @__PURE__ */ l(q, { value: e.likelihood, placeholder: "50", type: "number", onChange: s("likelihood") }) }),
      /* @__PURE__ */ l(F, { label: "", children: /* @__PURE__ */ l(wo, { label: "Default branch (otherwise)", checked: e.isDefault, onChange: s("isDefault") }) })
    ] }),
    /* @__PURE__ */ b("div", { style: T.section, children: [
      /* @__PURE__ */ l("div", { style: T.sectionTitle, children: "📋 Set Properties on Advance" }),
      /* @__PURE__ */ l(F, { label: "Method", children: /* @__PURE__ */ l(K, { value: e.setPropertiesMode || (e.dataTransformName ? "DATA_TRANSFORM" : (i = e.setProperties) != null && i.length ? "EXPLICIT" : ""), onChange: (a) => {
        a === "DATA_TRANSFORM" ? (n("setPropertiesMode", "DATA_TRANSFORM"), n("setProperties", null)) : a === "EXPLICIT" ? (n("setPropertiesMode", "EXPLICIT"), n("dataTransformName", null)) : (n("setPropertiesMode", ""), n("dataTransformName", null), n("setProperties", null));
      }, options: [
        { value: "", label: "(none)" },
        { value: "EXPLICIT", label: "Set properties explicitly" },
        { value: "DATA_TRANSFORM", label: "Use a Data Transform" }
      ] }) }),
      e.setPropertiesMode === "DATA_TRANSFORM" && /* @__PURE__ */ l(F, { label: "Data Transform", hint: "Data Transform rule to set properties when advancing", children: /* @__PURE__ */ l(q, { value: e.dataTransformName, placeholder: "SetApprovalData", onChange: s("dataTransformName") }) }),
      e.setPropertiesMode === "EXPLICIT" && /* @__PURE__ */ l(To, { items: e.setProperties || [], onChange: s("setProperties") })
    ] }),
    /* @__PURE__ */ l(F, { label: "Audit Note", hint: "Rule reference for audit trail message", children: /* @__PURE__ */ l(q, { value: e.auditNote, placeholder: "AuditNote rule name", onChange: s("auditNote") }) })
  ] });
}
function To({ items: e, onChange: t }) {
  const n = e || [], r = () => t([...n, { property: "", value: "" }]), o = (i, a, u) => t(n.map((c, f) => f === i ? { ...c, [a]: u } : c)), s = (i) => t(n.filter((a, u) => u !== i));
  return /* @__PURE__ */ b("div", { style: { marginTop: "0.25rem" }, children: [
    n.map((i, a) => /* @__PURE__ */ b("div", { style: { display: "flex", gap: "0.25rem", marginBottom: "0.25rem", alignItems: "center" }, children: [
      /* @__PURE__ */ l("input", { style: { ...T.input, flex: 1, padding: "0.25rem" }, value: i.property || "", placeholder: ".Status", onChange: (u) => o(a, "property", u.target.value) }),
      /* @__PURE__ */ l("span", { style: { color: "#64748b", fontSize: "0.7rem" }, children: "=" }),
      /* @__PURE__ */ l("input", { style: { ...T.input, flex: 1, padding: "0.25rem" }, value: i.value || "", placeholder: "Approved", onChange: (u) => o(a, "value", u.target.value) }),
      /* @__PURE__ */ l("button", { style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.7rem", padding: "0.25rem" }, onClick: () => s(a), children: "✕" })
    ] }, a)),
    /* @__PURE__ */ l("button", { style: { background: "none", border: "1px dashed #475569", borderRadius: "0.25rem", color: "#94a3b8", fontSize: "0.7rem", padding: "0.25rem 0.5rem", cursor: "pointer", width: "100%" }, onClick: r, children: "+ Add Property" })
  ] });
}
function $t({ label: e, steps: t, onChange: n }) {
  const r = t || [], o = () => n([...r, { type: "DATA_TRANSFORM", ruleName: "" }]), s = (a, u, c) => n(r.map((f, h) => h === a ? { ...f, [u]: c } : f)), i = (a) => n(r.filter((u, c) => c !== a));
  return /* @__PURE__ */ b("div", { style: { marginTop: "0.25rem" }, children: [
    /* @__PURE__ */ l("div", { style: { ...T.label, color: "#94a3b8" }, children: e }),
    r.map((a, u) => /* @__PURE__ */ b("div", { style: { display: "flex", gap: "0.25rem", marginBottom: "0.25rem", alignItems: "center" }, children: [
      /* @__PURE__ */ b("select", { style: { ...T.select, width: "40%", padding: "0.25rem" }, value: a.type, onChange: (c) => s(u, "type", c.target.value), children: [
        /* @__PURE__ */ l("option", { value: "DATA_TRANSFORM", children: "Data Transform" }),
        /* @__PURE__ */ l("option", { value: "ACTIVITY", children: "Activity" }),
        /* @__PURE__ */ l("option", { value: "AUTOMATION", children: "Automation" })
      ] }),
      /* @__PURE__ */ l("input", { style: { ...T.input, flex: 1, padding: "0.25rem" }, value: a.ruleName || "", placeholder: "Rule name", onChange: (c) => s(u, "ruleName", c.target.value) }),
      /* @__PURE__ */ l("button", { style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.7rem", padding: "0.25rem" }, onClick: () => i(u), children: "✕" })
    ] }, u)),
    /* @__PURE__ */ l("button", { style: { background: "none", border: "none", color: "#60a5fa", cursor: "pointer", fontSize: "0.7rem", padding: "0.15rem 0" }, onClick: o, children: "+ Add step" })
  ] });
}
function Ro({ flowActions: e, onUpdateFlowActions: t }) {
  if (!t) return null;
  const n = e || [], r = () => {
    t([...n, {
      actionName: "New Action",
      actionType: "CONNECTOR",
      viewId: "",
      style: "PRIMARY"
    }]);
  }, o = (i, a, u) => {
    const c = n.map((f, h) => h === i ? { ...f, [a]: u } : f);
    t(c);
  }, s = (i) => {
    t(n.filter((a, u) => u !== i));
  };
  return /* @__PURE__ */ b("div", { style: T.section, children: [
    /* @__PURE__ */ l("div", { style: T.sectionTitle, children: "⚡ Flow Actions" }),
    /* @__PURE__ */ l("div", { style: T.hint, children: "Define actions available on Assignment connectors" }),
    n.map((i, a) => /* @__PURE__ */ b("div", { style: { marginTop: "0.5rem", padding: "0.5rem", background: "#0f172a", borderRadius: "0.375rem", border: "1px solid #334155" }, children: [
      /* @__PURE__ */ b("div", { style: { display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.25rem" }, children: [
        /* @__PURE__ */ b("span", { style: { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 600 }, children: [
          "Action #",
          a + 1
        ] }),
        /* @__PURE__ */ l("button", { style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.7rem" }, onClick: () => s(a), children: "✕ Remove" })
      ] }),
      /* @__PURE__ */ l(F, { label: "Name", children: /* @__PURE__ */ l(q, { value: i.actionName, placeholder: "Submit", onChange: (u) => o(a, "actionName", u) }) }),
      /* @__PURE__ */ l(F, { label: "Type", children: /* @__PURE__ */ l(K, { value: i.actionType, onChange: (u) => o(a, "actionType", u), options: [
        { value: "CONNECTOR", label: "Connector (advances flow)" },
        { value: "LOCAL", label: "Local (no advance)" }
      ] }) }),
      /* @__PURE__ */ l(F, { label: "View / Section", hint: "Form displayed for this action", children: /* @__PURE__ */ l(q, { value: i.viewId, placeholder: "Section rule name", onChange: (u) => o(a, "viewId", u) }) }),
      /* @__PURE__ */ l(F, { label: "Style", children: /* @__PURE__ */ l(K, { value: i.style, onChange: (u) => o(a, "style", u), options: [
        { value: "PRIMARY", label: "Primary" },
        { value: "SECONDARY", label: "Secondary" },
        { value: "DANGER", label: "Danger" },
        { value: "LINK", label: "Link" }
      ] }) }),
      /* @__PURE__ */ l(F, { label: "Validate Rule", children: /* @__PURE__ */ l(q, { value: i.validateRule, placeholder: "Validate rule name", onChange: (u) => o(a, "validateRule", u) }) }),
      /* @__PURE__ */ l(F, { label: "Confirm Message", children: /* @__PURE__ */ l(q, { value: i.confirmMessage, placeholder: "Are you sure?", onChange: (u) => o(a, "confirmMessage", u) }) }),
      /* @__PURE__ */ l($t, { label: "Pre-Processing", steps: i.preProcessing, onChange: (u) => o(a, "preProcessing", u) }),
      /* @__PURE__ */ l($t, { label: "Post-Processing", steps: i.postProcessing, onChange: (u) => o(a, "postProcessing", u) })
    ] }, a)),
    /* @__PURE__ */ l("button", { style: { ...T.deleteBtn, background: "#1e3a5f", borderColor: "#2563eb", color: "#60a5fa", marginTop: "0.5rem" }, onClick: r, children: "+ Add Flow Action" })
  ] });
}
function Eo({ parameters: e, onUpdate: t }) {
  if (!t) return null;
  const n = e || [], r = () => t([...n, { name: "", type: "TEXT", direction: "IN", required: !1 }]), o = (i, a, u) => t(n.map((c, f) => f === i ? { ...c, [a]: u } : c)), s = (i) => t(n.filter((a, u) => u !== i));
  return /* @__PURE__ */ b("div", { style: { marginTop: "1rem", borderTop: "1px solid #334155", paddingTop: "0.75rem" }, children: [
    /* @__PURE__ */ l("div", { style: { ...T.label, marginBottom: "0.5rem" }, children: "📥 Flow Parameters" }),
    n.map((i, a) => /* @__PURE__ */ b("div", { style: { marginBottom: "0.5rem", padding: "0.4rem", background: "#0f172a", borderRadius: "0.25rem", border: "1px solid #334155" }, children: [
      /* @__PURE__ */ b("div", { style: { display: "flex", gap: "0.25rem", marginBottom: "0.25rem" }, children: [
        /* @__PURE__ */ l("input", { style: { ...T.input, flex: 1, padding: "0.25rem" }, value: i.name || "", placeholder: "paramName", onChange: (u) => o(a, "name", u.target.value) }),
        /* @__PURE__ */ b("select", { style: { ...T.select, width: "30%", padding: "0.25rem" }, value: i.direction, onChange: (u) => o(a, "direction", u.target.value), children: [
          /* @__PURE__ */ l("option", { value: "IN", children: "IN" }),
          /* @__PURE__ */ l("option", { value: "OUT", children: "OUT" }),
          /* @__PURE__ */ l("option", { value: "IN_OUT", children: "IN/OUT" })
        ] }),
        /* @__PURE__ */ l("button", { style: { background: "none", border: "none", color: "#f87171", cursor: "pointer", fontSize: "0.7rem" }, onClick: () => s(a), children: "✕" })
      ] }),
      /* @__PURE__ */ b("div", { style: { display: "flex", gap: "0.25rem" }, children: [
        /* @__PURE__ */ b("select", { style: { ...T.select, flex: 1, padding: "0.25rem" }, value: i.type, onChange: (u) => o(a, "type", u.target.value), children: [
          /* @__PURE__ */ l("option", { value: "TEXT", children: "Text" }),
          /* @__PURE__ */ l("option", { value: "INTEGER", children: "Integer" }),
          /* @__PURE__ */ l("option", { value: "DECIMAL", children: "Decimal" }),
          /* @__PURE__ */ l("option", { value: "BOOLEAN", children: "Boolean" }),
          /* @__PURE__ */ l("option", { value: "DATE", children: "Date" }),
          /* @__PURE__ */ l("option", { value: "DATETIME", children: "DateTime" }),
          /* @__PURE__ */ l("option", { value: "PAGE", children: "Page" }),
          /* @__PURE__ */ l("option", { value: "PAGE_LIST", children: "Page List" })
        ] }),
        /* @__PURE__ */ b("label", { style: { color: "#94a3b8", fontSize: "0.7rem", display: "flex", alignItems: "center", gap: "0.2rem" }, children: [
          /* @__PURE__ */ l("input", { type: "checkbox", checked: i.required || !1, onChange: (u) => o(a, "required", u.target.checked) }),
          " Req"
        ] })
      ] })
    ] }, a)),
    /* @__PURE__ */ l("button", { style: { background: "none", border: "1px dashed #475569", borderRadius: "0.25rem", color: "#94a3b8", fontSize: "0.7rem", padding: "0.3rem 0.5rem", cursor: "pointer", width: "100%" }, onClick: r, children: "+ Add Parameter" })
  ] });
}
function xo({ shape: e, connector: t, shapes: n, validationErrors: r, flowActions: o, flowParameters: s, onUpdateShape: i, onUpdateConnector: a, onDeleteShape: u, onUpdateFlowActions: c, onUpdateFlowParameters: f }) {
  var m, g;
  if (t) {
    const y = (O, j) => a == null ? void 0 : a(t.id, { [O]: j });
    return /* @__PURE__ */ b("div", { style: T.panel, children: [
      /* @__PURE__ */ l("div", { style: T.title, children: "🔗 Connector Properties" }),
      /* @__PURE__ */ b("div", { style: T.group, children: [
        /* @__PURE__ */ l("div", { style: T.label, children: "From → To" }),
        /* @__PURE__ */ b("div", { style: { color: "#e2e8f0", fontSize: "0.8rem" }, children: [
          ((m = n == null ? void 0 : n.find((O) => O.id === t.fromShapeId)) == null ? void 0 : m.name) || t.fromShapeId,
          " → ",
          ((g = n == null ? void 0 : n.find((O) => O.id === t.toShapeId)) == null ? void 0 : g.name) || t.toShapeId
        ] })
      ] }),
      /* @__PURE__ */ l(vo, { connector: t, shapes: n, onChange: y }),
      /* @__PURE__ */ l("button", { style: T.deleteBtn, onClick: () => u == null ? void 0 : u(t.id), children: "🗑 Delete Connector" })
    ] });
  }
  if (!e)
    return /* @__PURE__ */ b("div", { style: T.panel, children: [
      /* @__PURE__ */ l("div", { style: T.title, children: "Properties" }),
      /* @__PURE__ */ l("p", { style: T.empty, children: "Chọn một Shape hoặc Connector trên canvas để xem thuộc tính." }),
      /* @__PURE__ */ l(Ro, { flowActions: o, onUpdateFlowActions: c }),
      /* @__PURE__ */ l(Eo, { parameters: s, onUpdate: f })
    ] });
  const h = bt.find((y) => y.type === e.type), x = (r || []).filter((y) => y.shapeId === e.id), N = (y, O) => i == null ? void 0 : i(e.id, { [y]: O });
  return /* @__PURE__ */ b("div", { style: T.panel, children: [
    /* @__PURE__ */ b("div", { style: T.title, children: [
      /* @__PURE__ */ l("span", { style: { color: (h == null ? void 0 : h.color) || "#fff" }, children: h == null ? void 0 : h.icon }),
      " ",
      (h == null ? void 0 : h.label) || e.type,
      " Properties"
    ] }),
    /* @__PURE__ */ l(F, { label: "Name", children: /* @__PURE__ */ l(q, { value: e.name, onChange: (y) => N("name", y) }) }),
    /* @__PURE__ */ b("div", { style: T.group, children: [
      /* @__PURE__ */ l("div", { style: T.label, children: "Type" }),
      /* @__PURE__ */ l("div", { style: { ...T.badge, background: ((h == null ? void 0 : h.color) || "#64748b") + "20", color: (h == null ? void 0 : h.color) || "#64748b" }, children: (h == null ? void 0 : h.label) || e.type })
    ] }),
    /* @__PURE__ */ b("div", { style: T.group, children: [
      /* @__PURE__ */ l("div", { style: T.label, children: "Position" }),
      /* @__PURE__ */ b("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ l("input", { style: { ...T.input, width: "50%" }, type: "number", value: e.x || 0, onChange: (y) => N("x", Number(y.target.value)) }),
        /* @__PURE__ */ l("input", { style: { ...T.input, width: "50%" }, type: "number", value: e.y || 0, onChange: (y) => N("y", Number(y.target.value)) })
      ] })
    ] }),
    /* @__PURE__ */ l(So, { shape: e, onChange: N }),
    x.length > 0 && /* @__PURE__ */ b("div", { style: T.group, children: [
      /* @__PURE__ */ l("div", { style: { ...T.label, color: "#f87171" }, children: "Validation Errors" }),
      /* @__PURE__ */ l("ul", { style: T.errList, children: x.map((y, O) => /* @__PURE__ */ b("li", { style: T.errItem, children: [
        "⚠ ",
        y.message
      ] }, O)) })
    ] }),
    /* @__PURE__ */ l("button", { style: T.deleteBtn, onClick: () => u == null ? void 0 : u(e.id), children: "🗑 Delete Shape" })
  ] });
}
const V = {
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
function Ao(e, t) {
  const n = [], r = e.filter((s) => s.type === "Start"), o = e.filter((s) => s.type === "End");
  return r.length === 0 && n.push({ shapeId: null, message: "Flow must have exactly 1 Start shape" }), r.length > 1 && r.forEach((s) => n.push({ shapeId: s.id, message: "Only 1 Start shape allowed" })), o.length === 0 && n.push({ shapeId: null, message: "Flow must have at least 1 End shape" }), e.forEach((s) => {
    s.type !== "Start" && s.type !== "Annotation" && s.type !== "Swimlane" && !t.some((i) => i.toShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no incoming connector` }), s.type !== "End" && s.type !== "Annotation" && s.type !== "Swimlane" && !t.some((i) => i.fromShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no outgoing connector` });
  }), n;
}
function Co(e, t, n, r) {
  const o = /* @__PURE__ */ new Set(["id", "type", "name", "x", "y", "icon", "color", "label"]), s = (i) => {
    const a = {};
    return Object.entries(i).forEach(([u, c]) => {
      c !== void 0 && c !== "" && c !== null && (a[u] = c);
    }), a;
  };
  return {
    ruleType: "Rule-Obj-Flow",
    name: e,
    shapes: t.map((i) => {
      const a = { id: i.id, type: i.type, name: i.name, x: i.x, y: i.y };
      return Object.keys(i).forEach((u) => {
        !o.has(u) && i[u] !== void 0 && i[u] !== "" && (a[u] = i[u]);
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
    ...r != null && r.length ? { flowActions: r } : {},
    ...flowParameters != null && flowParameters.length ? { parameters: flowParameters } : {}
  };
}
function Po() {
  const { id: e } = xn(), t = Wt(), n = e === "new", r = typeof URLSearchParams < "u" ? new URLSearchParams(typeof window < "u" ? window.location.search : "") : null, o = (r == null ? void 0 : r.get("processName")) || "", [s, i] = _(n ? o || "New Flow" : ""), [a, u] = _([]), [c, f] = _([]), [h, x] = _([]), [N, m] = _([]), [g, y] = _(null), [O, j] = _(1), [I, M] = _(!n), [P, Y] = _(null), [B, oe] = _(!1), [Q, me] = _([]);
  Fe(() => {
    const w = typeof window < "u" && window.__BPM_SHELL__;
    return w == null || w.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows", path: "/studio/flows" },
      { label: s || (n ? "New Flow" : e) }
    ]), () => w == null ? void 0 : w.clearBreadcrumb();
  }, [s, e, n]), Fe(() => {
    n || _e.get(e).then((w) => {
      var L;
      const A = ((L = w.data) == null ? void 0 : L.content) || w.data;
      i((A == null ? void 0 : A.name) || e), u((A == null ? void 0 : A.shapes) || []), f((A == null ? void 0 : A.connectors) || []), x((A == null ? void 0 : A.flowActions) || []), m((A == null ? void 0 : A.parameters) || []);
    }).catch((w) => Y(w.message)).finally(() => M(!1));
  }, [e, n]), Fe(() => {
    a.length > 0 ? me(Ao(a, c)) : me([]);
  }, [a, c]);
  const ae = ie((w) => u((A) => [...A, w]), []), he = ie((w, A) => {
    u((L) => L.map((H) => H.id === w ? { ...H, ...A } : H));
  }, []), ue = ie((w) => u(w), []), ee = ie((w, A) => {
    f((L) => L.map((H) => H.id === w ? { ...H, ...A } : H));
  }, []), de = ie((w) => {
    if (w != null && w.startsWith("conn_")) {
      f((A) => A.filter((L) => L.id !== w)), g === w && y(null);
      return;
    }
    u((A) => A.filter((L) => L.id !== w)), f((A) => A.filter((L) => L.fromShapeId !== w && L.toShapeId !== w)), g === w && y(null);
  }, [g]), $ = ie((w) => f((A) => [...A, w]), []), le = async () => {
    var A;
    const w = Co(s, a, c, h);
    try {
      if (n) {
        const L = await _e.create(w);
        oe(!0), setTimeout(() => oe(!1), 2e3);
        const H = (A = L.data) == null ? void 0 : A.id;
        H && t(`/studio/flows/${H}`, { replace: !0 });
      } else
        await _e.update(e, w), oe(!0), setTimeout(() => oe(!1), 2e3);
    } catch (L) {
      Y(L.message);
    }
  }, z = a.find((w) => w.id === g), xe = c.find((w) => w.id === g), Ae = Q.length;
  return I ? /* @__PURE__ */ l("div", { style: V.loading, children: "Đang tải Flow..." }) : P && !a.length ? /* @__PURE__ */ b("div", { style: V.err, children: [
    "Lỗi: ",
    P
  ] }) : /* @__PURE__ */ b("div", { style: V.page, children: [
    /* @__PURE__ */ b("div", { style: V.header, children: [
      /* @__PURE__ */ b("div", { style: V.titleArea, children: [
        /* @__PURE__ */ l("span", { style: { fontSize: "1.2rem" }, children: "🔀" }),
        /* @__PURE__ */ b("div", { children: [
          /* @__PURE__ */ l(
            "input",
            {
              style: { ...V.title, background: "transparent", border: "none", outline: "none", width: 200 },
              value: s,
              onChange: (w) => i(w.target.value)
            }
          ),
          /* @__PURE__ */ b("div", { style: V.meta, children: [
            a.length,
            " shapes · ",
            c.length,
            " connectors",
            Ae > 0 && /* @__PURE__ */ b("span", { style: V.errCount, children: [
              " · ",
              Ae,
              " errors"
            ] })
          ] })
        ] }),
        B && /* @__PURE__ */ l("span", { style: V.saved, children: "✓ Saved" })
      ] }),
      /* @__PURE__ */ b("div", { style: V.actions, children: [
        /* @__PURE__ */ l("button", { style: { ...V.btn, ...V.backBtn }, onClick: () => t("/studio/flows"), children: "← Back" }),
        /* @__PURE__ */ l("button", { style: { ...V.btn, ...V.saveBtn }, onClick: le, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ b("div", { style: V.body, children: [
      /* @__PURE__ */ l(fo, {}),
      /* @__PURE__ */ l(
        go,
        {
          shapes: a,
          connectors: c,
          validationErrors: Q,
          selectedId: g,
          onSelectShape: y,
          onUpdateShape: he,
          onUpdateShapes: ue,
          onAddShape: ae,
          onAddConnector: $,
          onUpdateConnector: ee,
          onDeleteShape: de,
          onDeleteConnector: (w) => de(w),
          zoom: O,
          onZoomChange: j
        }
      ),
      /* @__PURE__ */ l(
        xo,
        {
          shape: z,
          connector: xe,
          shapes: a,
          validationErrors: Q,
          flowActions: h,
          flowParameters: N,
          onUpdateShape: he,
          onUpdateConnector: ee,
          onDeleteShape: de,
          onUpdateFlowActions: x,
          onUpdateFlowParameters: m
        }
      )
    ] })
  ] });
}
const No = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Po
}, Symbol.toStringTag, { value: "Module" })), jt = () => typeof window < "u" && window.__BPM_SHELL__, zt = { RUNNING: "#22c55e", COMPLETED: "#6366f1", FAILED: "#ef4444", SUSPENDED: "#f59e0b" }, ge = {
  page: { padding: "2rem", minHeight: "100%" },
  title: { color: "var(--text-primary, #f1f5f9)", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  card: { background: "var(--bg-surface, #1e293b)", border: "1px solid var(--border-light, #334155)", borderRadius: "0.75rem", padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  name: { color: "var(--text-primary, #f1f5f9)", fontWeight: 600 },
  meta: { color: "var(--text-muted, #64748b)", fontSize: "0.8rem", marginTop: "0.2rem" },
  muted: { color: "var(--text-muted, #64748b)" },
  err: { color: "var(--error, #f87171)" }
};
function Oo() {
  const [e, t] = _([]), [n, r] = _(!0), [o, s] = _(null);
  return Fe(() => {
    var i;
    return (i = jt()) == null || i.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows", path: "/studio/flows" },
      { label: "Instances" }
    ]), _e.listInstances().then((a) => {
      var u;
      return t(((u = a.data) == null ? void 0 : u.content) || a.data || []);
    }).catch((a) => s(a.message)).finally(() => r(!1)), () => {
      var a;
      return (a = jt()) == null ? void 0 : a.clearBreadcrumb();
    };
  }, []), /* @__PURE__ */ b("div", { style: ge.page, children: [
    /* @__PURE__ */ l("h1", { style: ge.title, children: "🔄 Flow Instances" }),
    n && /* @__PURE__ */ l("p", { style: ge.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ b("p", { style: ge.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ b("div", { children: [
      e.map((i) => /* @__PURE__ */ b("div", { style: ge.card, children: [
        /* @__PURE__ */ b("div", { children: [
          /* @__PURE__ */ l("div", { style: ge.name, children: i.id }),
          /* @__PURE__ */ b("div", { style: ge.meta, children: [
            i.flowId || i.flowName,
            " · ",
            i.currentStep || "N/A"
          ] })
        ] }),
        /* @__PURE__ */ l("span", { style: { padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700, background: `${zt[i.status] || "#64748b"}20`, color: zt[i.status] || "#64748b" }, children: i.status })
      ] }, i.id)),
      !n && e.length === 0 && /* @__PURE__ */ l("p", { style: ge.muted, children: "Chưa có instance nào." })
    ] })
  ] });
}
const Io = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Oo
}, Symbol.toStringTag, { value: "Module" }));
export {
  Lo as default,
  _o as navItems,
  Nn as routes
};
