import { jsx as h, jsxs as w, Fragment as ue } from "react/jsx-runtime";
import { lazy as ze, Suspense as Gt, useState as _, useEffect as ye, useRef as Qe, useCallback as ne } from "react";
import { Routes as Xt, Route as Yt, useNavigate as wt, useParams as Qt } from "react-router-dom";
const Zt = ze(() => Promise.resolve().then(() => Ir)), en = ze(() => Promise.resolve().then(() => Xr)), tn = ze(() => Promise.resolve().then(() => Qr)), nn = [
  { path: "/studio/flows", element: /* @__PURE__ */ h(Zt, {}) },
  { path: "/studio/flows/instances", element: /* @__PURE__ */ h(tn, {}) },
  { path: "/studio/flows/:id", element: /* @__PURE__ */ h(en, {}) }
], no = [
  { label: "Flows", path: "/studio/flows", icon: "🔀" }
];
function ro() {
  return /* @__PURE__ */ h(Gt, { fallback: /* @__PURE__ */ h("div", { style: { padding: "2rem", color: "#94a3b8" }, children: "Đang tải Workflow..." }), children: /* @__PURE__ */ h(Xt, { children: nn.map((e) => /* @__PURE__ */ h(Yt, { path: e.path.replace("/studio/flows", ""), element: e.element }, e.path)) }) });
}
function St(e, t) {
  return function() {
    return e.apply(t, arguments);
  };
}
const { toString: rn } = Object.prototype, { getPrototypeOf: He } = Object, { iterator: Pe, toStringTag: Rt } = Symbol, Ne = /* @__PURE__ */ ((e) => (t) => {
  const n = rn.call(t);
  return e[n] || (e[n] = n.slice(8, -1).toLowerCase());
})(/* @__PURE__ */ Object.create(null)), J = (e) => (e = e.toLowerCase(), (t) => Ne(t) === e), _e = (e) => (t) => typeof t === e, { isArray: pe } = Array, fe = _e("undefined");
function ge(e) {
  return e !== null && !fe(e) && e.constructor !== null && !fe(e.constructor) && $(e.constructor.isBuffer) && e.constructor.isBuffer(e);
}
const Et = J("ArrayBuffer");
function on(e) {
  let t;
  return typeof ArrayBuffer < "u" && ArrayBuffer.isView ? t = ArrayBuffer.isView(e) : t = e && e.buffer && Et(e.buffer), t;
}
const sn = _e("string"), $ = _e("function"), xt = _e("number"), we = (e) => e !== null && typeof e == "object", an = (e) => e === !0 || e === !1, Te = (e) => {
  if (Ne(e) !== "object")
    return !1;
  const t = He(e);
  return (t === null || t === Object.prototype || Object.getPrototypeOf(t) === null) && !(Rt in e) && !(Pe in e);
}, ln = (e) => {
  if (!we(e) || ge(e))
    return !1;
  try {
    return Object.keys(e).length === 0 && Object.getPrototypeOf(e) === Object.prototype;
  } catch {
    return !1;
  }
}, cn = J("Date"), un = J("File"), dn = (e) => !!(e && typeof e.uri < "u"), fn = (e) => e && typeof e.getParts < "u", pn = J("Blob"), hn = J("FileList"), mn = (e) => we(e) && $(e.pipe);
function yn() {
  return typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {};
}
const Ze = yn(), et = typeof Ze.FormData < "u" ? Ze.FormData : void 0, bn = (e) => {
  let t;
  return e && (et && e instanceof et || $(e.append) && ((t = Ne(e)) === "formdata" || // detect form-data instance
  t === "object" && $(e.toString) && e.toString() === "[object FormData]"));
}, gn = J("URLSearchParams"), [wn, Sn, Rn, En] = [
  "ReadableStream",
  "Request",
  "Response",
  "Headers"
].map(J), xn = (e) => e.trim ? e.trim() : e.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
function Se(e, t, { allOwnKeys: n = !1 } = {}) {
  if (e === null || typeof e > "u")
    return;
  let r, o;
  if (typeof e != "object" && (e = [e]), pe(e))
    for (r = 0, o = e.length; r < o; r++)
      t.call(null, e[r], r, e);
  else {
    if (ge(e))
      return;
    const s = n ? Object.getOwnPropertyNames(e) : Object.keys(e), i = s.length;
    let a;
    for (r = 0; r < i; r++)
      a = s[r], t.call(null, e[a], a, e);
  }
}
function vt(e, t) {
  if (ge(e))
    return null;
  t = t.toLowerCase();
  const n = Object.keys(e);
  let r = n.length, o;
  for (; r-- > 0; )
    if (o = n[r], t === o.toLowerCase())
      return o;
  return null;
}
const oe = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : global, Tt = (e) => !fe(e) && e !== oe;
function Ue() {
  const { caseless: e, skipUndefined: t } = Tt(this) && this || {}, n = {}, r = (o, s) => {
    if (s === "__proto__" || s === "constructor" || s === "prototype")
      return;
    const i = e && vt(n, s) || s;
    Te(n[i]) && Te(o) ? n[i] = Ue(n[i], o) : Te(o) ? n[i] = Ue({}, o) : pe(o) ? n[i] = o.slice() : (!t || !fe(o)) && (n[i] = o);
  };
  for (let o = 0, s = arguments.length; o < s; o++)
    arguments[o] && Se(arguments[o], r);
  return n;
}
const vn = (e, t, n, { allOwnKeys: r } = {}) => (Se(
  t,
  (o, s) => {
    n && $(o) ? Object.defineProperty(e, s, {
      value: St(o, n),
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
), e), Tn = (e) => (e.charCodeAt(0) === 65279 && (e = e.slice(1)), e), An = (e, t, n, r) => {
  e.prototype = Object.create(t.prototype, r), Object.defineProperty(e.prototype, "constructor", {
    value: e,
    writable: !0,
    enumerable: !1,
    configurable: !0
  }), Object.defineProperty(e, "super", {
    value: t.prototype
  }), n && Object.assign(e.prototype, n);
}, Cn = (e, t, n, r) => {
  let o, s, i;
  const a = {};
  if (t = t || {}, e == null) return t;
  do {
    for (o = Object.getOwnPropertyNames(e), s = o.length; s-- > 0; )
      i = o[s], (!r || r(i, e, t)) && !a[i] && (t[i] = e[i], a[i] = !0);
    e = n !== !1 && He(e);
  } while (e && (!n || n(e, t)) && e !== Object.prototype);
  return t;
}, On = (e, t, n) => {
  e = String(e), (n === void 0 || n > e.length) && (n = e.length), n -= t.length;
  const r = e.indexOf(t, n);
  return r !== -1 && r === n;
}, Pn = (e) => {
  if (!e) return null;
  if (pe(e)) return e;
  let t = e.length;
  if (!xt(t)) return null;
  const n = new Array(t);
  for (; t-- > 0; )
    n[t] = e[t];
  return n;
}, Nn = /* @__PURE__ */ ((e) => (t) => e && t instanceof e)(typeof Uint8Array < "u" && He(Uint8Array)), _n = (e, t) => {
  const r = (e && e[Pe]).call(e);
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
}, kn = J("HTMLFormElement"), Dn = (e) => e.toLowerCase().replace(/[-_\s]([a-z\d])(\w*)/g, function(n, r, o) {
  return r.toUpperCase() + o;
}), tt = (({ hasOwnProperty: e }) => (t, n) => e.call(t, n))(Object.prototype), Ln = J("RegExp"), At = (e, t) => {
  const n = Object.getOwnPropertyDescriptors(e), r = {};
  Se(n, (o, s) => {
    let i;
    (i = t(o, s, e)) !== !1 && (r[s] = i || o);
  }), Object.defineProperties(e, r);
}, Bn = (e) => {
  At(e, (t, n) => {
    if ($(e) && ["arguments", "caller", "callee"].indexOf(n) !== -1)
      return !1;
    const r = e[n];
    if ($(r)) {
      if (t.enumerable = !1, "writable" in t) {
        t.writable = !1;
        return;
      }
      t.set || (t.set = () => {
        throw Error("Can not rewrite read-only method '" + n + "'");
      });
    }
  });
}, In = (e, t) => {
  const n = {}, r = (o) => {
    o.forEach((s) => {
      n[s] = !0;
    });
  };
  return pe(e) ? r(e) : r(String(e).split(t)), n;
}, Un = () => {
}, Mn = (e, t) => e != null && Number.isFinite(e = +e) ? e : t;
function $n(e) {
  return !!(e && $(e.append) && e[Rt] === "FormData" && e[Pe]);
}
const jn = (e) => {
  const t = new Array(10), n = (r, o) => {
    if (we(r)) {
      if (t.indexOf(r) >= 0)
        return;
      if (ge(r))
        return r;
      if (!("toJSON" in r)) {
        t[o] = r;
        const s = pe(r) ? [] : {};
        return Se(r, (i, a) => {
          const f = n(i, o + 1);
          !fe(f) && (s[a] = f);
        }), t[o] = void 0, s;
      }
    }
    return r;
  };
  return n(e, 0);
}, zn = J("AsyncFunction"), Hn = (e) => e && (we(e) || $(e)) && $(e.then) && $(e.catch), Ct = ((e, t) => e ? setImmediate : t ? ((n, r) => (oe.addEventListener(
  "message",
  ({ source: o, data: s }) => {
    o === oe && s === n && r.length && r.shift()();
  },
  !1
), (o) => {
  r.push(o), oe.postMessage(n, "*");
}))(`axios@${Math.random()}`, []) : (n) => setTimeout(n))(typeof setImmediate == "function", $(oe.postMessage)), qn = typeof queueMicrotask < "u" ? queueMicrotask.bind(oe) : typeof process < "u" && process.nextTick || Ct, Wn = (e) => e != null && $(e[Pe]), c = {
  isArray: pe,
  isArrayBuffer: Et,
  isBuffer: ge,
  isFormData: bn,
  isArrayBufferView: on,
  isString: sn,
  isNumber: xt,
  isBoolean: an,
  isObject: we,
  isPlainObject: Te,
  isEmptyObject: ln,
  isReadableStream: wn,
  isRequest: Sn,
  isResponse: Rn,
  isHeaders: En,
  isUndefined: fe,
  isDate: cn,
  isFile: un,
  isReactNativeBlob: dn,
  isReactNative: fn,
  isBlob: pn,
  isRegExp: Ln,
  isFunction: $,
  isStream: mn,
  isURLSearchParams: gn,
  isTypedArray: Nn,
  isFileList: hn,
  forEach: Se,
  merge: Ue,
  extend: vn,
  trim: xn,
  stripBOM: Tn,
  inherits: An,
  toFlatObject: Cn,
  kindOf: Ne,
  kindOfTest: J,
  endsWith: On,
  toArray: Pn,
  forEachEntry: _n,
  matchAll: Fn,
  isHTMLForm: kn,
  hasOwnProperty: tt,
  hasOwnProp: tt,
  // an alias to avoid ESLint no-prototype-builtins detection
  reduceDescriptors: At,
  freezeMethods: Bn,
  toObjectSet: In,
  toCamelCase: Dn,
  noop: Un,
  toFiniteNumber: Mn,
  findKey: vt,
  global: oe,
  isContextDefined: Tt,
  isSpecCompliantForm: $n,
  toJSONObject: jn,
  isAsyncFn: zn,
  isThenable: Hn,
  setImmediate: Ct,
  asap: qn,
  isIterable: Wn
};
let S = class Ot extends Error {
  static from(t, n, r, o, s, i) {
    const a = new Ot(t.message, n || t.code, r, o, s);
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
const Jn = null;
function Me(e) {
  return c.isPlainObject(e) || c.isArray(e);
}
function Pt(e) {
  return c.endsWith(e, "[]") ? e.slice(0, -2) : e;
}
function De(e, t, n) {
  return e ? e.concat(t).map(function(o, s) {
    return o = Pt(o), !n && s ? "[" + o + "]" : o;
  }).join(n ? "." : "") : t;
}
function Vn(e) {
  return c.isArray(e) && !e.some(Me);
}
const Kn = c.toFlatObject(c, {}, null, function(t) {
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
    function(b, y) {
      return !c.isUndefined(y[b]);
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
  function u(p, b, y) {
    let v = p;
    if (c.isReactNative(t) && c.isReactNativeBlob(p))
      return t.append(De(y, b, s), l(p)), !1;
    if (p && !y && typeof p == "object") {
      if (c.endsWith(b, "{}"))
        b = r ? b : b.slice(0, -2), p = JSON.stringify(p);
      else if (c.isArray(p) && Vn(p) || (c.isFileList(p) || c.endsWith(b, "[]")) && (v = c.toArray(p)))
        return b = Pt(b), v.forEach(function(C, P) {
          !(c.isUndefined(C) || C === null) && t.append(
            // eslint-disable-next-line no-nested-ternary
            i === !0 ? De([b], P, s) : i === null ? b : b + "[]",
            l(C)
          );
        }), !1;
    }
    return Me(p) ? !0 : (t.append(De(y, b, s), l(p)), !1);
  }
  const m = [], E = Object.assign(Kn, {
    defaultVisitor: u,
    convertValue: l,
    isVisitable: Me
  });
  function A(p, b) {
    if (!c.isUndefined(p)) {
      if (m.indexOf(p) !== -1)
        throw Error("Circular reference detected in " + b.join("."));
      m.push(p), c.forEach(p, function(v, D) {
        (!(c.isUndefined(v) || v === null) && o.call(t, v, c.isString(D) ? D.trim() : D, b, E)) === !0 && A(v, b ? b.concat(D) : [D]);
      }), m.pop();
    }
  }
  if (!c.isObject(e))
    throw new TypeError("data must be an object");
  return A(e), t;
}
function nt(e) {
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
function qe(e, t) {
  this._pairs = [], e && Fe(e, this, t);
}
const Nt = qe.prototype;
Nt.append = function(t, n) {
  this._pairs.push([t, n]);
};
Nt.toString = function(t) {
  const n = t ? function(r) {
    return t.call(this, r, nt);
  } : nt;
  return this._pairs.map(function(o) {
    return n(o[0]) + "=" + n(o[1]);
  }, "").join("&");
};
function Gn(e) {
  return encodeURIComponent(e).replace(/%3A/gi, ":").replace(/%24/g, "$").replace(/%2C/gi, ",").replace(/%20/g, "+");
}
function _t(e, t, n) {
  if (!t)
    return e;
  const r = n && n.encode || Gn, o = c.isFunction(n) ? {
    serialize: n
  } : n, s = o && o.serialize;
  let i;
  if (s ? i = s(t, o) : i = c.isURLSearchParams(t) ? t.toString() : new qe(t, o).toString(r), i) {
    const a = e.indexOf("#");
    a !== -1 && (e = e.slice(0, a)), e += (e.indexOf("?") === -1 ? "?" : "&") + i;
  }
  return e;
}
class rt {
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
const We = {
  silentJSONParsing: !0,
  forcedJSONParsing: !0,
  clarifyTimeoutError: !1,
  legacyInterceptorReqResOrdering: !0
}, Xn = typeof URLSearchParams < "u" ? URLSearchParams : qe, Yn = typeof FormData < "u" ? FormData : null, Qn = typeof Blob < "u" ? Blob : null, Zn = {
  isBrowser: !0,
  classes: {
    URLSearchParams: Xn,
    FormData: Yn,
    Blob: Qn
  },
  protocols: ["http", "https", "file", "blob", "url", "data"]
}, Je = typeof window < "u" && typeof document < "u", $e = typeof navigator == "object" && navigator || void 0, er = Je && (!$e || ["ReactNative", "NativeScript", "NS"].indexOf($e.product) < 0), tr = typeof WorkerGlobalScope < "u" && // eslint-disable-next-line no-undef
self instanceof WorkerGlobalScope && typeof self.importScripts == "function", nr = Je && window.location.href || "http://localhost", rr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  hasBrowserEnv: Je,
  hasStandardBrowserEnv: er,
  hasStandardBrowserWebWorkerEnv: tr,
  navigator: $e,
  origin: nr
}, Symbol.toStringTag, { value: "Module" })), I = {
  ...rr,
  ...Zn
};
function or(e, t) {
  return Fe(e, new I.classes.URLSearchParams(), {
    visitor: function(n, r, o, s) {
      return I.isNode && c.isBuffer(n) ? (this.append(r, n.toString("base64")), !1) : s.defaultVisitor.apply(this, arguments);
    },
    ...t
  });
}
function ir(e) {
  return c.matchAll(/\w+|\[(\w*)]/g, e).map((t) => t[0] === "[]" ? "" : t[1] || t[0]);
}
function sr(e) {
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
    return i = !i && c.isArray(o) ? o.length : i, f ? (c.hasOwnProp(o, i) ? o[i] = [o[i], r] : o[i] = r, !a) : ((!o[i] || !c.isObject(o[i])) && (o[i] = []), t(n, r, o[i], s) && c.isArray(o[i]) && (o[i] = sr(o[i])), !a);
  }
  if (c.isFormData(e) && c.isFunction(e.entries)) {
    const n = {};
    return c.forEachEntry(e, (r, o) => {
      t(ir(r), o, n, 0);
    }), n;
  }
  return null;
}
function ar(e, t, n) {
  if (c.isString(e))
    try {
      return (t || JSON.parse)(e), c.trim(e);
    } catch (r) {
      if (r.name !== "SyntaxError")
        throw r;
    }
  return (n || JSON.stringify)(e);
}
const Re = {
  transitional: We,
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
          return or(t, this.formSerializer).toString();
        if ((a = c.isFileList(t)) || r.indexOf("multipart/form-data") > -1) {
          const f = this.env && this.env.FormData;
          return Fe(
            a ? { "files[]": t } : t,
            f && new f(),
            this.formSerializer
          );
        }
      }
      return s || o ? (n.setContentType("application/json", !1), ar(t)) : t;
    }
  ],
  transformResponse: [
    function(t) {
      const n = this.transitional || Re.transitional, r = n && n.forcedJSONParsing, o = this.responseType === "json";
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
    FormData: I.classes.FormData,
    Blob: I.classes.Blob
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
  Re.headers[e] = {};
});
const lr = c.toObjectSet([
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
]), cr = (e) => {
  const t = {};
  let n, r, o;
  return e && e.split(`
`).forEach(function(i) {
    o = i.indexOf(":"), n = i.substring(0, o).trim().toLowerCase(), r = i.substring(o + 1).trim(), !(!n || t[n] && lr[n]) && (n === "set-cookie" ? t[n] ? t[n].push(r) : t[n] = [r] : t[n] = t[n] ? t[n] + ", " + r : r);
  }), t;
}, ot = Symbol("internals");
function me(e) {
  return e && String(e).trim().toLowerCase();
}
function Ae(e) {
  return e === !1 || e == null ? e : c.isArray(e) ? e.map(Ae) : String(e).replace(/[\r\n]+$/, "");
}
function ur(e) {
  const t = /* @__PURE__ */ Object.create(null), n = /([^\s,;=]+)\s*(?:=\s*([^,;]+))?/g;
  let r;
  for (; r = n.exec(e); )
    t[r[1]] = r[2];
  return t;
}
const dr = (e) => /^[-_a-zA-Z0-9^`|~,!#$%&'*+.]+$/.test(e.trim());
function Le(e, t, n, r, o) {
  if (c.isFunction(r))
    return r.call(this, t, n);
  if (o && (t = n), !!c.isString(t)) {
    if (c.isString(r))
      return t.indexOf(r) !== -1;
    if (c.isRegExp(r))
      return r.test(t);
  }
}
function fr(e) {
  return e.trim().toLowerCase().replace(/([a-z\d])(\w*)/g, (t, n, r) => n.toUpperCase() + r);
}
function pr(e, t) {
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
let j = class {
  constructor(t) {
    t && this.set(t);
  }
  set(t, n, r) {
    const o = this;
    function s(a, f, l) {
      const u = me(f);
      if (!u)
        throw new Error("header name must be a non-empty string");
      const m = c.findKey(o, u);
      (!m || o[m] === void 0 || l === !0 || l === void 0 && o[m] !== !1) && (o[m || f] = Ae(a));
    }
    const i = (a, f) => c.forEach(a, (l, u) => s(l, u, f));
    if (c.isPlainObject(t) || t instanceof this.constructor)
      i(t, n);
    else if (c.isString(t) && (t = t.trim()) && !dr(t))
      i(cr(t), n);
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
    if (t = me(t), t) {
      const r = c.findKey(this, t);
      if (r) {
        const o = this[r];
        if (!n)
          return o;
        if (n === !0)
          return ur(o);
        if (c.isFunction(n))
          return n.call(this, o, r);
        if (c.isRegExp(n))
          return n.exec(o);
        throw new TypeError("parser must be boolean|regexp|function");
      }
    }
  }
  has(t, n) {
    if (t = me(t), t) {
      const r = c.findKey(this, t);
      return !!(r && this[r] !== void 0 && (!n || Le(this, this[r], r, n)));
    }
    return !1;
  }
  delete(t, n) {
    const r = this;
    let o = !1;
    function s(i) {
      if (i = me(i), i) {
        const a = c.findKey(r, i);
        a && (!n || Le(r, r[a], a, n)) && (delete r[a], o = !0);
      }
    }
    return c.isArray(t) ? t.forEach(s) : s(t), o;
  }
  clear(t) {
    const n = Object.keys(this);
    let r = n.length, o = !1;
    for (; r--; ) {
      const s = n[r];
      (!t || Le(this, this[s], s, t, !0)) && (delete this[s], o = !0);
    }
    return o;
  }
  normalize(t) {
    const n = this, r = {};
    return c.forEach(this, (o, s) => {
      const i = c.findKey(r, s);
      if (i) {
        n[i] = Ae(o), delete n[s];
        return;
      }
      const a = t ? fr(s) : String(s).trim();
      a !== s && delete n[s], n[a] = Ae(o), r[a] = !0;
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
    const r = (this[ot] = this[ot] = {
      accessors: {}
    }).accessors, o = this.prototype;
    function s(i) {
      const a = me(i);
      r[a] || (pr(o, i), r[a] = !0);
    }
    return c.isArray(t) ? t.forEach(s) : s(t), this;
  }
};
j.accessor([
  "Content-Type",
  "Content-Length",
  "Accept",
  "Accept-Encoding",
  "User-Agent",
  "Authorization"
]);
c.reduceDescriptors(j.prototype, ({ value: e }, t) => {
  let n = t[0].toUpperCase() + t.slice(1);
  return {
    get: () => e,
    set(r) {
      this[n] = r;
    }
  };
});
c.freezeMethods(j);
function Be(e, t) {
  const n = this || Re, r = t || n, o = j.from(r.headers);
  let s = r.data;
  return c.forEach(e, function(a) {
    s = a.call(n, s, o.normalize(), t ? t.status : void 0);
  }), o.normalize(), s;
}
function kt(e) {
  return !!(e && e.__CANCEL__);
}
let Ee = class extends S {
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
function Dt(e, t, n) {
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
function hr(e) {
  const t = /^([-+\w]{1,25})(:?\/\/|:)/.exec(e);
  return t && t[1] || "";
}
function mr(e, t) {
  e = e || 10;
  const n = new Array(e), r = new Array(e);
  let o = 0, s = 0, i;
  return t = t !== void 0 ? t : 1e3, function(f) {
    const l = Date.now(), u = r[s];
    i || (i = l), n[o] = f, r[o] = l;
    let m = s, E = 0;
    for (; m !== o; )
      E += n[m++], m = m % e;
    if (o = (o + 1) % e, o === s && (s = (s + 1) % e), l - i < t)
      return;
    const A = u && l - u;
    return A ? Math.round(E * 1e3 / A) : void 0;
  };
}
function yr(e, t) {
  let n = 0, r = 1e3 / t, o, s;
  const i = (l, u = Date.now()) => {
    n = u, o = null, s && (clearTimeout(s), s = null), e(...l);
  };
  return [(...l) => {
    const u = Date.now(), m = u - n;
    m >= r ? i(l, u) : (o = l, s || (s = setTimeout(() => {
      s = null, i(o);
    }, r - m)));
  }, () => o && i(o)];
}
const Oe = (e, t, n = 3) => {
  let r = 0;
  const o = mr(50, 250);
  return yr((s) => {
    const i = s.loaded, a = s.lengthComputable ? s.total : void 0, f = i - r, l = o(f), u = i <= a;
    r = i;
    const m = {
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
    e(m);
  }, n);
}, it = (e, t) => {
  const n = e != null;
  return [
    (r) => t[0]({
      lengthComputable: n,
      total: e,
      loaded: r
    }),
    t[1]
  ];
}, st = (e) => (...t) => c.asap(() => e(...t)), br = I.hasStandardBrowserEnv ? /* @__PURE__ */ ((e, t) => (n) => (n = new URL(n, I.origin), e.protocol === n.protocol && e.host === n.host && (t || e.port === n.port)))(
  new URL(I.origin),
  I.navigator && /(msie|trident)/i.test(I.navigator.userAgent)
) : () => !0, gr = I.hasStandardBrowserEnv ? (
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
function wr(e) {
  return typeof e != "string" ? !1 : /^([a-z][a-z\d+\-.]*:)?\/\//i.test(e);
}
function Sr(e, t) {
  return t ? e.replace(/\/?\/$/, "") + "/" + t.replace(/^\/+/, "") : e;
}
function Lt(e, t, n) {
  let r = !wr(t);
  return e && (r || n == !1) ? Sr(e, t) : t;
}
const at = (e) => e instanceof j ? { ...e } : e;
function se(e, t) {
  t = t || {};
  const n = {};
  function r(l, u, m, E) {
    return c.isPlainObject(l) && c.isPlainObject(u) ? c.merge.call({ caseless: E }, l, u) : c.isPlainObject(u) ? c.merge({}, u) : c.isArray(u) ? u.slice() : u;
  }
  function o(l, u, m, E) {
    if (c.isUndefined(u)) {
      if (!c.isUndefined(l))
        return r(void 0, l, m, E);
    } else return r(l, u, m, E);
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
  function a(l, u, m) {
    if (m in t)
      return r(l, u);
    if (m in e)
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
    headers: (l, u, m) => o(at(l), at(u), m, !0)
  };
  return c.forEach(Object.keys({ ...e, ...t }), function(u) {
    if (u === "__proto__" || u === "constructor" || u === "prototype") return;
    const m = c.hasOwnProp(f, u) ? f[u] : o, E = m(e[u], t[u], u);
    c.isUndefined(E) && m !== a || (n[u] = E);
  }), n;
}
const Bt = (e) => {
  const t = se({}, e);
  let { data: n, withXSRFToken: r, xsrfHeaderName: o, xsrfCookieName: s, headers: i, auth: a } = t;
  if (t.headers = i = j.from(i), t.url = _t(
    Lt(t.baseURL, t.url, t.allowAbsoluteUrls),
    e.params,
    e.paramsSerializer
  ), a && i.set(
    "Authorization",
    "Basic " + btoa(
      (a.username || "") + ":" + (a.password ? unescape(encodeURIComponent(a.password)) : "")
    )
  ), c.isFormData(n)) {
    if (I.hasStandardBrowserEnv || I.hasStandardBrowserWebWorkerEnv)
      i.setContentType(void 0);
    else if (c.isFunction(n.getHeaders)) {
      const f = n.getHeaders(), l = ["content-type", "content-length"];
      Object.entries(f).forEach(([u, m]) => {
        l.includes(u.toLowerCase()) && i.set(u, m);
      });
    }
  }
  if (I.hasStandardBrowserEnv && (r && c.isFunction(r) && (r = r(t)), r || r !== !1 && br(t.url))) {
    const f = o && s && gr.read(s);
    f && i.set(o, f);
  }
  return t;
}, Rr = typeof XMLHttpRequest < "u", Er = Rr && function(e) {
  return new Promise(function(n, r) {
    const o = Bt(e);
    let s = o.data;
    const i = j.from(o.headers).normalize();
    let { responseType: a, onUploadProgress: f, onDownloadProgress: l } = o, u, m, E, A, p;
    function b() {
      A && A(), p && p(), o.cancelToken && o.cancelToken.unsubscribe(u), o.signal && o.signal.removeEventListener("abort", u);
    }
    let y = new XMLHttpRequest();
    y.open(o.method.toUpperCase(), o.url, !0), y.timeout = o.timeout;
    function v() {
      if (!y)
        return;
      const C = j.from(
        "getAllResponseHeaders" in y && y.getAllResponseHeaders()
      ), N = {
        data: !a || a === "text" || a === "json" ? y.responseText : y.response,
        status: y.status,
        statusText: y.statusText,
        headers: C,
        config: e,
        request: y
      };
      Dt(
        function(B) {
          n(B), b();
        },
        function(B) {
          r(B), b();
        },
        N
      ), y = null;
    }
    "onloadend" in y ? y.onloadend = v : y.onreadystatechange = function() {
      !y || y.readyState !== 4 || y.status === 0 && !(y.responseURL && y.responseURL.indexOf("file:") === 0) || setTimeout(v);
    }, y.onabort = function() {
      y && (r(new S("Request aborted", S.ECONNABORTED, e, y)), y = null);
    }, y.onerror = function(P) {
      const N = P && P.message ? P.message : "Network Error", z = new S(N, S.ERR_NETWORK, e, y);
      z.event = P || null, r(z), y = null;
    }, y.ontimeout = function() {
      let P = o.timeout ? "timeout of " + o.timeout + "ms exceeded" : "timeout exceeded";
      const N = o.transitional || We;
      o.timeoutErrorMessage && (P = o.timeoutErrorMessage), r(
        new S(
          P,
          N.clarifyTimeoutError ? S.ETIMEDOUT : S.ECONNABORTED,
          e,
          y
        )
      ), y = null;
    }, s === void 0 && i.setContentType(null), "setRequestHeader" in y && c.forEach(i.toJSON(), function(P, N) {
      y.setRequestHeader(N, P);
    }), c.isUndefined(o.withCredentials) || (y.withCredentials = !!o.withCredentials), a && a !== "json" && (y.responseType = o.responseType), l && ([E, p] = Oe(l, !0), y.addEventListener("progress", E)), f && y.upload && ([m, A] = Oe(f), y.upload.addEventListener("progress", m), y.upload.addEventListener("loadend", A)), (o.cancelToken || o.signal) && (u = (C) => {
      y && (r(!C || C.type ? new Ee(null, e, y) : C), y.abort(), y = null);
    }, o.cancelToken && o.cancelToken.subscribe(u), o.signal && (o.signal.aborted ? u() : o.signal.addEventListener("abort", u)));
    const D = hr(o.url);
    if (D && I.protocols.indexOf(D) === -1) {
      r(
        new S(
          "Unsupported protocol " + D + ":",
          S.ERR_BAD_REQUEST,
          e
        )
      );
      return;
    }
    y.send(s || null);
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
          u instanceof S ? u : new Ee(u instanceof Error ? u.message : u)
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
}, vr = function* (e, t) {
  let n = e.byteLength;
  if (n < t) {
    yield e;
    return;
  }
  let r = 0, o;
  for (; r < n; )
    o = r + t, yield e.slice(r, o), r = o;
}, Tr = async function* (e, t) {
  for await (const n of Ar(e))
    yield* vr(n, t);
}, Ar = async function* (e) {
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
}, lt = (e, t, n, r) => {
  const o = Tr(e, t);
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
          let m = u.byteLength;
          if (n) {
            let E = s += m;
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
}, ct = 64 * 1024, { isFunction: xe } = c, Cr = (({ Request: e, Response: t }) => ({
  Request: e,
  Response: t
}))(c.global), { ReadableStream: ut, TextEncoder: dt } = c.global, ft = (e, ...t) => {
  try {
    return !!e(...t);
  } catch {
    return !1;
  }
}, Or = (e) => {
  e = c.merge.call(
    {
      skipUndefined: !0
    },
    Cr,
    e
  );
  const { fetch: t, Request: n, Response: r } = e, o = t ? xe(t) : typeof fetch == "function", s = xe(n), i = xe(r);
  if (!o)
    return !1;
  const a = o && xe(ut), f = o && (typeof dt == "function" ? /* @__PURE__ */ ((p) => (b) => p.encode(b))(new dt()) : async (p) => new Uint8Array(await new n(p).arrayBuffer())), l = s && a && ft(() => {
    let p = !1;
    const b = new ut(), y = new n(I.origin, {
      body: b,
      method: "POST",
      get duplex() {
        return p = !0, "half";
      }
    }).headers.has("Content-Type");
    return b.cancel(), p && !y;
  }), u = i && a && ft(() => c.isReadableStream(new r("").body)), m = {
    stream: u && ((p) => p.body)
  };
  o && ["text", "arrayBuffer", "blob", "formData", "stream"].forEach((p) => {
    !m[p] && (m[p] = (b, y) => {
      let v = b && b[p];
      if (v)
        return v.call(b);
      throw new S(
        `Response type '${p}' is not supported`,
        S.ERR_NOT_SUPPORT,
        y
      );
    });
  });
  const E = async (p) => {
    if (p == null)
      return 0;
    if (c.isBlob(p))
      return p.size;
    if (c.isSpecCompliantForm(p))
      return (await new n(I.origin, {
        method: "POST",
        body: p
      }).arrayBuffer()).byteLength;
    if (c.isArrayBufferView(p) || c.isArrayBuffer(p))
      return p.byteLength;
    if (c.isURLSearchParams(p) && (p = p + ""), c.isString(p))
      return (await f(p)).byteLength;
  }, A = async (p, b) => {
    const y = c.toFiniteNumber(p.getContentLength());
    return y ?? E(b);
  };
  return async (p) => {
    let {
      url: b,
      method: y,
      data: v,
      signal: D,
      cancelToken: C,
      timeout: P,
      onDownloadProgress: N,
      onUploadProgress: z,
      responseType: B,
      headers: Y,
      withCredentials: Q = "same-origin",
      fetchOptions: ae
    } = Bt(p), re = t || fetch;
    B = B ? (B + "").toLowerCase() : "text";
    let Z = xr(
      [D, C && C.toAbortSignal()],
      P
    ), V = null;
    const W = Z && Z.unsubscribe && (() => {
      Z.unsubscribe();
    });
    let le;
    try {
      if (z && l && y !== "get" && y !== "head" && (le = await A(Y, v)) !== 0) {
        let L = new n(b, {
          method: "POST",
          body: v,
          duplex: "half"
        }), O;
        if (c.isFormData(v) && (O = L.headers.get("content-type")) && Y.setContentType(O), L.body) {
          const [X, H] = it(
            le,
            Oe(st(z))
          );
          v = lt(L.body, ct, X, H);
        }
      }
      c.isString(Q) || (Q = Q ? "include" : "omit");
      const k = s && "credentials" in n.prototype, d = {
        ...ae,
        signal: Z,
        method: y.toUpperCase(),
        headers: Y.normalize().toJSON(),
        body: v,
        duplex: "half",
        credentials: k ? Q : void 0
      };
      V = s && new n(b, d);
      let g = await (s ? re(V, ae) : re(b, d));
      const x = u && (B === "stream" || B === "response");
      if (u && (N || x && W)) {
        const L = {};
        ["status", "statusText", "headers"].forEach((K) => {
          L[K] = g[K];
        });
        const O = c.toFiniteNumber(g.headers.get("content-length")), [X, H] = N && it(
          O,
          Oe(st(N), !0)
        ) || [];
        g = new r(
          lt(g.body, ct, X, () => {
            H && H(), W && W();
          }),
          L
        );
      }
      B = B || "text";
      let T = await m[c.findKey(m, B) || "text"](
        g,
        p
      );
      return !x && W && W(), await new Promise((L, O) => {
        Dt(L, O, {
          data: T,
          headers: j.from(g.headers),
          status: g.status,
          statusText: g.statusText,
          config: p,
          request: V
        });
      });
    } catch (k) {
      throw W && W(), k && k.name === "TypeError" && /Load failed|fetch/i.test(k.message) ? Object.assign(
        new S(
          "Network Error",
          S.ERR_NETWORK,
          p,
          V,
          k && k.response
        ),
        {
          cause: k.cause || k
        }
      ) : S.from(k, k && k.code, p, V, k && k.response);
    }
  };
}, Pr = /* @__PURE__ */ new Map(), It = (e) => {
  let t = e && e.env || {};
  const { fetch: n, Request: r, Response: o } = t, s = [r, o, n];
  let i = s.length, a = i, f, l, u = Pr;
  for (; a--; )
    f = s[a], l = u.get(f), l === void 0 && u.set(f, l = a ? /* @__PURE__ */ new Map() : Or(t)), u = l;
  return l;
};
It();
const Ve = {
  http: Jn,
  xhr: Er,
  fetch: {
    get: It
  }
};
c.forEach(Ve, (e, t) => {
  if (e) {
    try {
      Object.defineProperty(e, "name", { value: t });
    } catch {
    }
    Object.defineProperty(e, "adapterName", { value: t });
  }
});
const pt = (e) => `- ${e}`, Nr = (e) => c.isFunction(e) || e === null || e === !1;
function _r(e, t) {
  e = c.isArray(e) ? e : [e];
  const { length: n } = e;
  let r, o;
  const s = {};
  for (let i = 0; i < n; i++) {
    r = e[i];
    let a;
    if (o = r, !Nr(r) && (o = Ve[(a = String(r)).toLowerCase()], o === void 0))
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
` + i.map(pt).join(`
`) : " " + pt(i[0]) : "as no adapter specified";
    throw new S(
      "There is no suitable adapter to dispatch the request " + a,
      "ERR_NOT_SUPPORT"
    );
  }
  return o;
}
const Ut = {
  /**
   * Resolve an adapter from a list of adapter names or functions.
   * @type {Function}
   */
  getAdapter: _r,
  /**
   * Exposes all known adapters
   * @type {Object<string, Function|Object>}
   */
  adapters: Ve
};
function Ie(e) {
  if (e.cancelToken && e.cancelToken.throwIfRequested(), e.signal && e.signal.aborted)
    throw new Ee(null, e);
}
function ht(e) {
  return Ie(e), e.headers = j.from(e.headers), e.data = Be.call(e, e.transformRequest), ["post", "put", "patch"].indexOf(e.method) !== -1 && e.headers.setContentType("application/x-www-form-urlencoded", !1), Ut.getAdapter(e.adapter || Re.adapter, e)(e).then(
    function(r) {
      return Ie(e), r.data = Be.call(e, e.transformResponse, r), r.headers = j.from(r.headers), r;
    },
    function(r) {
      return kt(r) || (Ie(e), r && r.response && (r.response.data = Be.call(
        e,
        e.transformResponse,
        r.response
      ), r.response.headers = j.from(r.response.headers))), Promise.reject(r);
    }
  );
}
const Mt = "1.14.0", ke = {};
["object", "boolean", "number", "function", "string", "symbol"].forEach((e, t) => {
  ke[e] = function(r) {
    return typeof r === e || "a" + (t < 1 ? "n " : " ") + e;
  };
});
const mt = {};
ke.transitional = function(t, n, r) {
  function o(s, i) {
    return "[Axios v" + Mt + "] Transitional option '" + s + "'" + i + (r ? ". " + r : "");
  }
  return (s, i, a) => {
    if (t === !1)
      throw new S(
        o(i, " has been removed" + (n ? " in " + n : "")),
        S.ERR_DEPRECATED
      );
    return n && !mt[i] && (mt[i] = !0, console.warn(
      o(
        i,
        " has been deprecated since v" + n + " and will be removed in the near future"
      )
    )), t ? t(s, i, a) : !0;
  };
};
ke.spelling = function(t) {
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
const Ce = {
  assertOptions: Fr,
  validators: ke
}, q = Ce.validators;
let ie = class {
  constructor(t) {
    this.defaults = t || {}, this.interceptors = {
      request: new rt(),
      response: new rt()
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
    typeof t == "string" ? (n = n || {}, n.url = t) : n = t || {}, n = se(this.defaults, n);
    const { transitional: r, paramsSerializer: o, headers: s } = n;
    r !== void 0 && Ce.assertOptions(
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
    } : Ce.assertOptions(
      o,
      {
        encode: q.function,
        serialize: q.function
      },
      !0
    )), n.allowAbsoluteUrls !== void 0 || (this.defaults.allowAbsoluteUrls !== void 0 ? n.allowAbsoluteUrls = this.defaults.allowAbsoluteUrls : n.allowAbsoluteUrls = !0), Ce.assertOptions(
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
    }), n.headers = j.concat(i, s);
    const a = [];
    let f = !0;
    this.interceptors.request.forEach(function(b) {
      if (typeof b.runWhen == "function" && b.runWhen(n) === !1)
        return;
      f = f && b.synchronous;
      const y = n.transitional || We;
      y && y.legacyInterceptorReqResOrdering ? a.unshift(b.fulfilled, b.rejected) : a.push(b.fulfilled, b.rejected);
    });
    const l = [];
    this.interceptors.response.forEach(function(b) {
      l.push(b.fulfilled, b.rejected);
    });
    let u, m = 0, E;
    if (!f) {
      const p = [ht.bind(this), void 0];
      for (p.unshift(...a), p.push(...l), E = p.length, u = Promise.resolve(n); m < E; )
        u = u.then(p[m++], p[m++]);
      return u;
    }
    E = a.length;
    let A = n;
    for (; m < E; ) {
      const p = a[m++], b = a[m++];
      try {
        A = p(A);
      } catch (y) {
        b.call(this, y);
        break;
      }
    }
    try {
      u = ht.call(this, A);
    } catch (p) {
      return Promise.reject(p);
    }
    for (m = 0, E = l.length; m < E; )
      u = u.then(l[m++], l[m++]);
    return u;
  }
  getUri(t) {
    t = se(this.defaults, t);
    const n = Lt(t.baseURL, t.url, t.allowAbsoluteUrls);
    return _t(n, t.params, t.paramsSerializer);
  }
};
c.forEach(["delete", "get", "head", "options"], function(t) {
  ie.prototype[t] = function(n, r) {
    return this.request(
      se(r || {}, {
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
        se(a || {}, {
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
  ie.prototype[t] = n(), ie.prototype[t + "Form"] = n(!0);
});
let kr = class $t {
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
      r.reason || (r.reason = new Ee(s, i, a), n(r.reason));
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
      token: new $t(function(o) {
        t = o;
      }),
      cancel: t
    };
  }
};
function Dr(e) {
  return function(n) {
    return e.apply(null, n);
  };
}
function Lr(e) {
  return c.isObject(e) && e.isAxiosError === !0;
}
const je = {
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
Object.entries(je).forEach(([e, t]) => {
  je[t] = e;
});
function jt(e) {
  const t = new ie(e), n = St(ie.prototype.request, t);
  return c.extend(n, ie.prototype, t, { allOwnKeys: !0 }), c.extend(n, t, null, { allOwnKeys: !0 }), n.create = function(o) {
    return jt(se(e, o));
  }, n;
}
const F = jt(Re);
F.Axios = ie;
F.CanceledError = Ee;
F.CancelToken = kr;
F.isCancel = kt;
F.VERSION = Mt;
F.toFormData = Fe;
F.AxiosError = S;
F.Cancel = F.CanceledError;
F.all = function(t) {
  return Promise.all(t);
};
F.spread = Dr;
F.isAxiosError = Lr;
F.mergeConfig = se;
F.AxiosHeaders = j;
F.formToJSON = (e) => Ft(c.isHTMLForm(e) ? new FormData(e) : e);
F.getAdapter = Ut.getAdapter;
F.HttpStatusCode = je;
F.default = F;
const {
  Axios: ao,
  AxiosError: lo,
  CanceledError: co,
  isCancel: uo,
  CancelToken: fo,
  VERSION: po,
  all: ho,
  Cancel: mo,
  isAxiosError: yo,
  spread: bo,
  toFormData: go,
  AxiosHeaders: wo,
  HttpStatusCode: So,
  formToJSON: Ro,
  getAdapter: Eo,
  mergeConfig: xo
} = F, te = F.create({
  baseURL: "http://localhost:8080/api/v1",
  timeout: 3e4,
  headers: { "Content-Type": "application/json" }
});
te.interceptors.request.use((e) => {
  var t;
  try {
    const n = JSON.parse(localStorage.getItem("bpm-auth-storage") || "{}"), r = (t = n == null ? void 0 : n.state) == null ? void 0 : t.accessToken;
    r && (e.headers.Authorization = `Bearer ${r}`);
  } catch {
  }
  return e;
});
const be = {
  list: (e) => te.get("/flows", { params: e }),
  get: (e) => te.get(`/flows/${e}`),
  create: (e) => te.post("/flows", e),
  update: (e, t) => te.put(`/flows/${e}`, t),
  execute: (e, t) => te.post(`/flows/${e}/execute`, t),
  advance: (e, t) => te.put(`/flow-instances/${e}/advance`, t),
  listInstances: (e) => te.get("/flow-instances", { params: e })
}, ve = () => typeof window < "u" && window.__BPM_SHELL__, G = {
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
function Br() {
  const [e, t] = _([]), [n, r] = _(!0), [o, s] = _(null), i = wt();
  ye(() => {
    var l;
    return (l = ve()) == null || l.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows" }
    ]), be.list().then((u) => {
      var m;
      return t(((m = u.data) == null ? void 0 : m.content) || u.data || []);
    }).catch((u) => s(u.message)).finally(() => r(!1)), () => {
      var u;
      return (u = ve()) == null ? void 0 : u.clearBreadcrumb();
    };
  }, []);
  const a = (l) => {
    var u;
    (u = ve()) == null || u.openTab({
      id: `flow-${l.id}`,
      label: l.name || l.id,
      icon: "🔀",
      path: `/studio/flows/${l.id}`
    }), i(`/studio/flows/${l.id}`);
  }, f = () => {
    var l;
    (l = ve()) == null || l.openTab({
      id: "flow-new",
      label: "New Flow",
      icon: "🔀",
      path: "/studio/flows/new"
    }), i("/studio/flows/new");
  };
  return /* @__PURE__ */ w("div", { style: G.page, children: [
    /* @__PURE__ */ w("div", { style: G.header, children: [
      /* @__PURE__ */ h("h1", { style: G.title, children: "🔄 Flows" }),
      /* @__PURE__ */ h("button", { style: G.btn, onClick: f, children: "+ Tạo Flow" })
    ] }),
    n && /* @__PURE__ */ h("p", { style: G.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ w("p", { style: G.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ w("div", { children: [
      e.map((l) => /* @__PURE__ */ w(
        "div",
        {
          style: G.card,
          onClick: () => a(l),
          onMouseEnter: (u) => u.currentTarget.style.borderColor = "#6366f1",
          onMouseLeave: (u) => u.currentTarget.style.borderColor = "#334155",
          children: [
            /* @__PURE__ */ w("div", { children: [
              /* @__PURE__ */ h("div", { style: G.name, children: l.name || l.id }),
              /* @__PURE__ */ w("div", { style: G.meta, children: [
                l.description || "Flow definition",
                " · v",
                l.version || 1
              ] })
            ] }),
            /* @__PURE__ */ h("span", { style: { color: "#6366f1", fontSize: "0.8rem", fontWeight: 600 }, children: l.status || "ACTIVE" })
          ]
        },
        l.id
      )),
      !n && e.length === 0 && /* @__PURE__ */ h("p", { style: G.muted, children: "Chưa có flow nào." })
    ] })
  ] });
}
const Ir = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Br
}, Symbol.toStringTag, { value: "Module" })), zt = [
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
], Ht = [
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
], qt = [
  { type: "AskQuestion", icon: "❔", color: "#0ea5e9", label: "Ask a Question" },
  { type: "SendMessage", icon: "💭", color: "#0ea5e9", label: "Send a Message" },
  { type: "ConversationFlow", icon: "🗨️", color: "#0ea5e9", label: "Conversation Flow" },
  { type: "CustomEvent", icon: "⚡", color: "#0ea5e9", label: "Custom Event" }
], Ur = [
  { id: "general", label: "General", shapes: zt },
  { id: "automations", label: "Automations", shapes: Ht },
  { id: "conversation", label: "Conversation", shapes: qt }
], Ke = [...zt, ...Ht, ...qt], ce = {
  panel: { width: 220, background: "#1e293b", borderRight: "1px solid #334155", padding: "0.75rem", overflowY: "auto", flexShrink: 0 },
  catHeader: { color: "#94a3b8", fontSize: "0.65rem", fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.05em", marginTop: "0.75rem", marginBottom: "0.35rem", cursor: "pointer", display: "flex", alignItems: "center", gap: "0.35rem", userSelect: "none" },
  chevron: { fontSize: "0.55rem", transition: "transform 0.15s" },
  item: { display: "flex", alignItems: "center", gap: "0.5rem", padding: "0.35rem 0.5rem", marginBottom: "0.15rem", borderRadius: "0.375rem", cursor: "grab", userSelect: "none", border: "1px solid transparent", transition: "all 0.15s" },
  icon: { fontSize: "0.9rem", width: 22, textAlign: "center", flexShrink: 0 },
  label: { color: "#e2e8f0", fontSize: "0.75rem", fontWeight: 500, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }
};
function Mr({ onDragStart: e }) {
  const [t, n] = _(null), [r, o] = _({}), s = (i) => o((a) => ({ ...a, [i]: !a[i] }));
  return /* @__PURE__ */ h("div", { style: ce.panel, children: Ur.map((i) => /* @__PURE__ */ w("div", { children: [
    /* @__PURE__ */ w("div", { style: ce.catHeader, onClick: () => s(i.id), children: [
      /* @__PURE__ */ h("span", { style: { ...ce.chevron, transform: r[i.id] ? "rotate(-90deg)" : "rotate(0deg)" }, children: "▾" }),
      i.label,
      " (",
      i.shapes.length,
      ")"
    ] }),
    !r[i.id] && i.shapes.map((a) => /* @__PURE__ */ w(
      "div",
      {
        style: { ...ce.item, background: t === a.type ? "#334155" : "transparent", borderColor: t === a.type ? a.color + "60" : "transparent" },
        draggable: !0,
        onDragStart: (f) => {
          f.dataTransfer.setData("application/bpm-shape", JSON.stringify(a)), e == null || e(a);
        },
        onMouseEnter: () => n(a.type),
        onMouseLeave: () => n(null),
        children: [
          /* @__PURE__ */ h("span", { style: { ...ce.icon, color: a.color }, children: a.icon }),
          /* @__PURE__ */ h("span", { style: ce.label, children: a.label })
        ]
      },
      a.type
    ))
  ] }, i.id)) });
}
const yt = 20;
function de(e) {
  return Math.round(e / yt) * yt;
}
function $r(e) {
  var t;
  return ((t = Ke.find((n) => n.type === e)) == null ? void 0 : t.color) || "#64748b";
}
function jr(e) {
  var t;
  return ((t = Ke.find((n) => n.type === e)) == null ? void 0 : t.icon) || "?";
}
const M = {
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
function zr(e, t) {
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
    const m = Number(l);
    u.forEach((E, A) => {
      f[E] = { x: de(60 + A * 180), y: de(60 + m * 120) };
    });
  }), e.map((l) => f[l.id] ? { ...l, ...f[l.id] } : l);
}
function Hr({ shapes: e, connectors: t, validationErrors: n, selectedId: r, onSelectShape: o, onUpdateShape: s, onUpdateShapes: i, onAddShape: a, onAddConnector: f, onDeleteShape: l, zoom: u, onZoomChange: m }) {
  const E = Qe(null), [A, p] = _(null), [b, y] = _(null), [v, D] = _({ x: 0, y: 0 }), [C, P] = _(!1), N = Qe(null), z = ne((d) => {
    d.preventDefault();
    const g = d.dataTransfer.getData("application/bpm-shape");
    if (!g) return;
    const x = JSON.parse(g), T = E.current.getBoundingClientRect(), L = de((d.clientX - T.left - v.x) / u), O = de((d.clientY - T.top - v.y) / u);
    a == null || a({ ...x, id: `shape_${Date.now()}`, x: L, y: O, name: x.label });
  }, [a, v, u]), B = (d) => d.preventDefault(), Y = (d, g) => {
    if (d.button !== 0) return;
    d.stopPropagation(), o == null || o(g.id);
    const x = E.current.getBoundingClientRect();
    p({ id: g.id, offsetX: d.clientX - x.left - v.x - g.x * u, offsetY: d.clientY - x.top - v.y - g.y * u });
  }, Q = (d) => {
    if (A) {
      const g = E.current.getBoundingClientRect(), x = de((d.clientX - g.left - v.x - A.offsetX) / u), T = de((d.clientY - g.top - v.y - A.offsetY) / u);
      s == null || s(A.id, { x, y: T });
    }
    C && N.current && D({ x: d.clientX - N.current.x, y: d.clientY - N.current.y });
  }, ae = () => {
    A && p(null), C && (P(!1), N.current = null);
  }, re = (d) => {
    d.button === 1 || d.button === 0 && d.altKey ? (P(!0), N.current = { x: d.clientX - v.x, y: d.clientY - v.y }) : (o == null || o(null), b && y(null));
  }, Z = ne((d) => {
    if (!d.ctrlKey && !d.metaKey) return;
    d.preventDefault();
    const g = d.deltaY > 0 ? -0.08 : 0.08;
    m == null || m(Math.min(2, Math.max(0.3, u + g)));
  }, [u, m]), V = (d) => {
    b ? b !== d && (f == null || f({ id: `conn_${Date.now()}`, fromShapeId: b, toShapeId: d, label: "", condition: "" }), y(null)) : y(d);
  }, W = (d) => {
    d.key === "Escape" && b ? y(null) : (d.key === "Delete" || d.key === "Backspace") && r && (l == null || l(r));
  }, le = () => {
    const d = zr(e, t);
    i == null || i(d);
  }, k = (d) => (n || []).filter((g) => g.shapeId === d);
  return /* @__PURE__ */ w(
    "div",
    {
      ref: E,
      style: M.canvas,
      onDrop: z,
      onDragOver: B,
      onMouseDown: re,
      onMouseMove: Q,
      onMouseUp: ae,
      onWheel: Z,
      onKeyDown: W,
      tabIndex: 0,
      role: "application",
      "aria-label": "Flow Designer Canvas",
      children: [
        /* @__PURE__ */ w("div", { style: M.toolbar, children: [
          /* @__PURE__ */ h("button", { style: M.toolBtn, onClick: () => m == null ? void 0 : m(Math.min(u + 0.1, 2)), title: "Zoom In", children: "🔍+" }),
          /* @__PURE__ */ h("button", { style: M.toolBtn, onClick: () => m == null ? void 0 : m(Math.max(u - 0.1, 0.3)), title: "Zoom Out", children: "🔍−" }),
          /* @__PURE__ */ h("button", { style: M.toolBtn, onClick: () => {
            m == null || m(1), D({ x: 0, y: 0 });
          }, title: "Reset View", children: "⟲" }),
          /* @__PURE__ */ h("button", { style: M.toolBtn, onClick: le, title: "Auto Layout", children: "⊞" })
        ] }),
        b && /* @__PURE__ */ h("div", { style: { position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", zIndex: 10, padding: "0.25rem 0.75rem", background: "#6366f1", borderRadius: "0.25rem", color: "#fff", fontSize: "0.7rem", fontWeight: 600 }, children: "Click target shape to connect" }),
        /* @__PURE__ */ w("div", { style: { ...M.inner, transform: `translate(${v.x}px, ${v.y}px) scale(${u})`, transformOrigin: "0 0" }, children: [
          (t || []).map((d) => {
            const g = e.find((he) => he.id === d.fromShapeId), x = e.find((he) => he.id === d.toShapeId);
            if (!g || !x) return null;
            const T = g.x + 120, L = g.y + 28, O = x.x, X = x.y + 28, H = Math.min(T, O) - 20, K = Math.min(L, X) - 20, Wt = Math.max(T, O) + 20, Jt = Math.max(L, X) + 20, Vt = Wt - H, Kt = Math.max(Jt - K, 1), Ge = Math.abs(O - T) * 0.5, Xe = `M ${T - H} ${L - K} C ${T + Ge - H} ${L - K}, ${O - Ge - H} ${X - K}, ${O - H} ${X - K}`, Ye = r === d.id;
            return /* @__PURE__ */ w("svg", { style: { position: "absolute", left: H, top: K, pointerEvents: "none", overflow: "visible" }, width: Vt, height: Kt, children: [
              /* @__PURE__ */ h("defs", { children: /* @__PURE__ */ h("marker", { id: `arrow-${d.id}`, markerWidth: "8", markerHeight: "6", refX: "8", refY: "3", orient: "auto", children: /* @__PURE__ */ h("polygon", { points: "0 0, 8 3, 0 6", fill: Ye ? "#60a5fa" : "#94a3b8" }) }) }),
              /* @__PURE__ */ h(
                "path",
                {
                  d: Xe,
                  stroke: "transparent",
                  strokeWidth: 12,
                  fill: "none",
                  style: { pointerEvents: "stroke", cursor: "pointer" },
                  onClick: (he) => {
                    he.stopPropagation(), o == null || o(d.id);
                  }
                }
              ),
              /* @__PURE__ */ h("path", { d: Xe, stroke: Ye ? "#60a5fa" : "#94a3b8", strokeWidth: 2, fill: "none", markerEnd: `url(#arrow-${d.id})` }),
              d.label && /* @__PURE__ */ h("text", { x: (T + O) / 2 - H, y: (L + X) / 2 - K - 8, fill: "#94a3b8", fontSize: "10", textAnchor: "middle", children: d.label })
            ] }, d.id);
          }),
          (e || []).map((d) => {
            const g = $r(d.type), x = k(d.id), T = r === d.id, L = b === d.id;
            return /* @__PURE__ */ w(
              "div",
              {
                style: {
                  ...M.shape,
                  left: d.x,
                  top: d.y,
                  background: g + "20",
                  border: `2px solid ${L ? "#22c55e" : T ? "#fff" : g}`,
                  boxShadow: T ? `0 0 0 2px ${g}80` : "none"
                },
                onMouseDown: (O) => Y(O, d),
                role: "button",
                "aria-label": `${d.type}: ${d.name || d.type}`,
                children: [
                  /* @__PURE__ */ h("span", { style: M.shapeIcon, children: jr(d.type) }),
                  /* @__PURE__ */ h("span", { style: M.shapeLabel, children: d.name || d.type }),
                  d.type !== "End" && /* @__PURE__ */ h(
                    "div",
                    {
                      style: { ...M.port, right: -6, top: "50%", transform: "translateY(-50%)" },
                      onClick: (O) => {
                        O.stopPropagation(), V(d.id);
                      },
                      title: "Connect from here"
                    }
                  ),
                  d.type !== "Start" && /* @__PURE__ */ h(
                    "div",
                    {
                      style: { ...M.port, left: -6, top: "50%", transform: "translateY(-50%)" },
                      onClick: (O) => {
                        O.stopPropagation(), V(d.id);
                      },
                      title: "Connect to here"
                    }
                  ),
                  x.length > 0 && /* @__PURE__ */ h("div", { style: M.validationBadge, title: x.map((O) => O.message).join(", "), children: x.length })
                ]
              },
              d.id
            );
          }),
          (!e || e.length === 0) && /* @__PURE__ */ w("div", { style: M.dropHint, children: [
            "Kéo Shape từ palette bên trái vào đây",
            /* @__PURE__ */ h("br", {}),
            "để bắt đầu thiết kế Flow"
          ] })
        ] })
      ]
    }
  );
}
const R = {
  panel: {
    width: 280,
    background: "#1e293b",
    borderLeft: "1px solid #334155",
    padding: "1rem",
    overflowY: "auto",
    flexShrink: 0
  },
  title: { color: "#f1f5f9", fontWeight: 700, fontSize: "0.9rem", marginBottom: "1rem" },
  empty: { color: "#64748b", fontSize: "0.8rem", fontStyle: "italic" },
  group: { marginBottom: "1rem" },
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
  checkbox: { marginRight: "0.5rem" }
};
function qr({ shape: e, onChange: t }) {
  const n = e.type, r = (o, s, i, a = "text") => /* @__PURE__ */ w("div", { style: R.group, children: [
    /* @__PURE__ */ h("div", { style: R.label, children: o }),
    /* @__PURE__ */ h(
      "input",
      {
        style: R.input,
        type: a,
        value: e[s] || "",
        placeholder: i,
        onChange: (f) => t(s, a === "number" ? Number(f.target.value) : f.target.value)
      }
    )
  ] });
  return n === "Assignment" ? r("Assign To", "assignTo", "Operator or Work Queue") : n === "Decision" ? r("When Rule", "whenRule", "When rule name") : n === "SubProcess" ? r("Sub-Flow Name", "subFlowName", "Flow name") : n === "Wait" ? r("Wait Duration (min)", "waitMinutes", "Minutes", "number") : n === "Approval" ? /* @__PURE__ */ w(ue, { children: [
    r("Approver", "approver", "Operator or reporting structure"),
    /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: R.label, children: "Approval Type" }),
      /* @__PURE__ */ w(
        "select",
        {
          style: R.select,
          value: e.approvalType || "single",
          onChange: (o) => t("approvalType", o.target.value),
          children: [
            /* @__PURE__ */ h("option", { value: "single", children: "Single Approver" }),
            /* @__PURE__ */ h("option", { value: "cascading", children: "Cascading" }),
            /* @__PURE__ */ h("option", { value: "authority", children: "Authority Matrix" })
          ]
        }
      )
    ] })
  ] }) : n === "SendEmail" ? /* @__PURE__ */ w(ue, { children: [
    r("To (Participants)", "emailTo", "Comma-separated participants"),
    r("Correspondence", "correspondence", "Correspondence rule name")
  ] }) : n === "SendNotification" ? r("Notification Rule", "notificationRule", "Notification rule name") : n === "CreateCase" ? /* @__PURE__ */ w(ue, { children: [
    r("Case Type", "caseType", "e.g. LoanRequest"),
    /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: R.label, children: "Relationship" }),
      /* @__PURE__ */ w(
        "select",
        {
          style: R.select,
          value: e.caseRelation || "child",
          onChange: (o) => t("caseRelation", o.target.value),
          children: [
            /* @__PURE__ */ h("option", { value: "child", children: "Child Case" }),
            /* @__PURE__ */ h("option", { value: "toplevel", children: "Top-level Case" }),
            /* @__PURE__ */ h("option", { value: "spinoff", children: "Spin-off" })
          ]
        }
      )
    ] })
  ] }) : n === "RunDataTransform" ? r("Data Transform", "dataTransform", "Data Transform name") : n === "ChangeToStage" ? r("Target Stage", "targetStage", "Stage name") : n === "PostToPulse" ? r("Message", "pulseMessage", "Pulse message text") : n === "AttachContent" ? /* @__PURE__ */ w(ue, { children: [
    r("Attachment Category", "attachCategory", "e.g. File, URL"),
    /* @__PURE__ */ h("div", { style: R.hint, children: "Attaches a file or URL to the Case" })
  ] }) : n === "CreatePDF" ? r("Section Name", "pdfSection", "Section to render as PDF") : n === "GenerateDocument" ? r("Document Template", "docTemplate", "Word template name") : n === "SearchDuplicates" ? r("Match Criteria", "matchCriteria", "Properties to match") : n === "UpdateCase" ? /* @__PURE__ */ w(ue, { children: [
    r("Target Case", "targetCase", 'Case ID or "all children"'),
    r("Property to Update", "updateProperty", "e.g. .pyUrgencyWork")
  ] }) : n === "LoadDataPage" || n === "SaveDataPage" ? r("Data Page", "dataPage", "Data Page name") : n === "RunInBackground" ? r("Activity", "bgActivity", "Activity name") : n === "Agent" ? r("Agent Rule", "agentRule", "Agent rule name") : n === "GenAIConnect" ? r("GenAI Connect Rule", "genaiRule", "Connect GenAI rule name") : n === "Questionnaire" ? r("Questionnaire Name", "questionnaire", "Questionnaire rule") : n === "PushNotification" ? r("Notification Template", "pushTemplate", "Template name") : n === "Integrator" ? r("Connector Activity", "connectorActivity", "Activity name") : n === "AskQuestion" ? r("Question Text", "questionText", "What to ask the user") : n === "SendMessage" ? r("Message Text", "messageText", "Message to display") : n === "ConversationFlow" ? r("Conversation Process", "convProcess", "Process name") : null;
}
function Wr({ connector: e, onChange: t }) {
  return /* @__PURE__ */ w(ue, { children: [
    /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: R.label, children: "Label" }),
      /* @__PURE__ */ h(
        "input",
        {
          style: R.input,
          value: e.label || "",
          placeholder: 'e.g. "Approved", "Rejected"',
          onChange: (n) => t("label", n.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: R.label, children: "When Condition" }),
      /* @__PURE__ */ h(
        "input",
        {
          style: R.input,
          value: e.condition || "",
          placeholder: "When rule name or expression",
          onChange: (n) => t("condition", n.target.value)
        }
      ),
      /* @__PURE__ */ h("div", { style: R.hint, children: "Branch condition for Decision connectors" })
    ] }),
    /* @__PURE__ */ h("div", { style: R.group, children: /* @__PURE__ */ w("label", { style: { display: "flex", alignItems: "center", color: "#e2e8f0", fontSize: "0.8rem", cursor: "pointer" }, children: [
      /* @__PURE__ */ h(
        "input",
        {
          type: "checkbox",
          style: R.checkbox,
          checked: e.isDefault || !1,
          onChange: (n) => t("isDefault", n.target.checked)
        }
      ),
      "Default branch"
    ] }) })
  ] });
}
function Jr({ shape: e, connector: t, validationErrors: n, onUpdateShape: r, onUpdateConnector: o, onDeleteShape: s }) {
  if (t) {
    const l = (u, m) => o == null ? void 0 : o(t.id, { [u]: m });
    return /* @__PURE__ */ w("div", { style: R.panel, children: [
      /* @__PURE__ */ h("div", { style: R.title, children: "🔗 Connector Properties" }),
      /* @__PURE__ */ w("div", { style: R.group, children: [
        /* @__PURE__ */ h("div", { style: R.label, children: "From → To" }),
        /* @__PURE__ */ w("div", { style: { color: "#e2e8f0", fontSize: "0.8rem" }, children: [
          t.fromShapeId,
          " → ",
          t.toShapeId
        ] })
      ] }),
      /* @__PURE__ */ h(Wr, { connector: t, onChange: l }),
      /* @__PURE__ */ h("button", { style: R.deleteBtn, onClick: () => s == null ? void 0 : s(t.id), children: "🗑 Delete Connector" })
    ] });
  }
  if (!e)
    return /* @__PURE__ */ w("div", { style: R.panel, children: [
      /* @__PURE__ */ h("div", { style: R.title, children: "Properties" }),
      /* @__PURE__ */ h("p", { style: R.empty, children: "Chọn một Shape hoặc Connector trên canvas để xem thuộc tính." })
    ] });
  const i = Ke.find((l) => l.type === e.type), a = (n || []).filter((l) => l.shapeId === e.id), f = (l, u) => r == null ? void 0 : r(e.id, { [l]: u });
  return /* @__PURE__ */ w("div", { style: R.panel, children: [
    /* @__PURE__ */ w("div", { style: R.title, children: [
      /* @__PURE__ */ h("span", { style: { color: (i == null ? void 0 : i.color) || "#fff" }, children: i == null ? void 0 : i.icon }),
      " ",
      (i == null ? void 0 : i.label) || e.type,
      " Properties"
    ] }),
    /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: R.label, children: "Name" }),
      /* @__PURE__ */ h("input", { style: R.input, value: e.name || "", onChange: (l) => f("name", l.target.value) })
    ] }),
    /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: R.label, children: "Type" }),
      /* @__PURE__ */ h("div", { style: { ...R.badge, background: ((i == null ? void 0 : i.color) || "#64748b") + "20", color: (i == null ? void 0 : i.color) || "#64748b" }, children: (i == null ? void 0 : i.label) || e.type })
    ] }),
    /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: R.label, children: "Position" }),
      /* @__PURE__ */ w("div", { style: { display: "flex", gap: "0.5rem" }, children: [
        /* @__PURE__ */ h("input", { style: { ...R.input, width: "50%" }, type: "number", value: e.x || 0, onChange: (l) => f("x", Number(l.target.value)) }),
        /* @__PURE__ */ h("input", { style: { ...R.input, width: "50%" }, type: "number", value: e.y || 0, onChange: (l) => f("y", Number(l.target.value)) })
      ] })
    ] }),
    /* @__PURE__ */ h(qr, { shape: e, onChange: f }),
    a.length > 0 && /* @__PURE__ */ w("div", { style: R.group, children: [
      /* @__PURE__ */ h("div", { style: { ...R.label, color: "#f87171" }, children: "Validation Errors" }),
      /* @__PURE__ */ h("ul", { style: R.errList, children: a.map((l, u) => /* @__PURE__ */ w("li", { style: R.errItem, children: [
        "⚠ ",
        l.message
      ] }, u)) })
    ] }),
    /* @__PURE__ */ h("button", { style: R.deleteBtn, onClick: () => s == null ? void 0 : s(e.id), children: "🗑 Delete Shape" })
  ] });
}
const U = {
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
function Vr(e, t) {
  const n = [], r = e.filter((s) => s.type === "Start"), o = e.filter((s) => s.type === "End");
  return r.length === 0 && n.push({ shapeId: null, message: "Flow must have exactly 1 Start shape" }), r.length > 1 && r.forEach((s) => n.push({ shapeId: s.id, message: "Only 1 Start shape allowed" })), o.length === 0 && n.push({ shapeId: null, message: "Flow must have at least 1 End shape" }), e.forEach((s) => {
    s.type !== "Start" && s.type !== "Annotation" && !t.some((i) => i.toShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no incoming connector` }), s.type !== "End" && s.type !== "Annotation" && s.type !== "Swimlane" && !t.some((i) => i.fromShapeId === s.id) && n.push({ shapeId: s.id, message: `${s.name || s.type} has no outgoing connector` });
  }), n;
}
function Kr(e, t, n) {
  const r = /* @__PURE__ */ new Set(["id", "type", "name", "x", "y", "icon", "color", "label"]);
  return {
    ruleType: "Rule-Obj-Flow",
    name: e,
    shapes: t.map((o) => {
      const s = { id: o.id, type: o.type, name: o.name, x: o.x, y: o.y };
      return Object.keys(o).forEach((i) => {
        !r.has(i) && o[i] !== void 0 && o[i] !== "" && (s[i] = o[i]);
      }), s;
    }),
    connectors: n.map((o) => ({
      id: o.id,
      fromShapeId: o.fromShapeId,
      toShapeId: o.toShapeId,
      ...o.label ? { label: o.label } : {},
      ...o.condition ? { condition: o.condition } : {},
      ...o.isDefault ? { isDefault: !0 } : {}
    }))
  };
}
function Gr() {
  const { id: e } = Qt(), t = wt(), n = e === "new", r = typeof URLSearchParams < "u" ? new URLSearchParams(typeof window < "u" ? window.location.search : "") : null, o = (r == null ? void 0 : r.get("processName")) || "", [s, i] = _(n ? o || "New Flow" : ""), [a, f] = _([]), [l, u] = _([]), [m, E] = _(null), [A, p] = _(1), [b, y] = _(!n), [v, D] = _(null), [C, P] = _(!1), [N, z] = _([]);
  ye(() => {
    const d = typeof window < "u" && window.__BPM_SHELL__;
    return d == null || d.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows", path: "/studio/flows" },
      { label: s || (n ? "New Flow" : e) }
    ]), () => d == null ? void 0 : d.clearBreadcrumb();
  }, [s, e, n]), ye(() => {
    n || be.get(e).then((d) => {
      var x;
      const g = ((x = d.data) == null ? void 0 : x.content) || d.data;
      i((g == null ? void 0 : g.name) || e), f((g == null ? void 0 : g.shapes) || []), u((g == null ? void 0 : g.connectors) || []);
    }).catch((d) => D(d.message)).finally(() => y(!1));
  }, [e, n]), ye(() => {
    a.length > 0 ? z(Vr(a, l)) : z([]);
  }, [a, l]);
  const B = ne((d) => f((g) => [...g, d]), []), Y = ne((d, g) => {
    f((x) => x.map((T) => T.id === d ? { ...T, ...g } : T));
  }, []), Q = ne((d) => f(d), []), ae = ne((d, g) => {
    u((x) => x.map((T) => T.id === d ? { ...T, ...g } : T));
  }, []), re = ne((d) => {
    if (d != null && d.startsWith("conn_")) {
      u((g) => g.filter((x) => x.id !== d)), m === d && E(null);
      return;
    }
    f((g) => g.filter((x) => x.id !== d)), u((g) => g.filter((x) => x.fromShapeId !== d && x.toShapeId !== d)), m === d && E(null);
  }, [m]), Z = ne((d) => u((g) => [...g, d]), []), V = async () => {
    var g;
    const d = Kr(s, a, l);
    try {
      if (n) {
        const x = await be.create(d);
        P(!0), setTimeout(() => P(!1), 2e3);
        const T = (g = x.data) == null ? void 0 : g.id;
        T && t(`/studio/flows/${T}`, { replace: !0 });
      } else
        await be.update(e, d), P(!0), setTimeout(() => P(!1), 2e3);
    } catch (x) {
      D(x.message);
    }
  }, W = a.find((d) => d.id === m), le = l.find((d) => d.id === m), k = N.length;
  return b ? /* @__PURE__ */ h("div", { style: U.loading, children: "Đang tải Flow..." }) : v && !a.length ? /* @__PURE__ */ w("div", { style: U.err, children: [
    "Lỗi: ",
    v
  ] }) : /* @__PURE__ */ w("div", { style: U.page, children: [
    /* @__PURE__ */ w("div", { style: U.header, children: [
      /* @__PURE__ */ w("div", { style: U.titleArea, children: [
        /* @__PURE__ */ h("span", { style: { fontSize: "1.2rem" }, children: "🔀" }),
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ h(
            "input",
            {
              style: { ...U.title, background: "transparent", border: "none", outline: "none", width: 200 },
              value: s,
              onChange: (d) => i(d.target.value)
            }
          ),
          /* @__PURE__ */ w("div", { style: U.meta, children: [
            a.length,
            " shapes · ",
            l.length,
            " connectors",
            k > 0 && /* @__PURE__ */ w("span", { style: U.errCount, children: [
              " · ",
              k,
              " errors"
            ] })
          ] })
        ] }),
        C && /* @__PURE__ */ h("span", { style: U.saved, children: "✓ Saved" })
      ] }),
      /* @__PURE__ */ w("div", { style: U.actions, children: [
        /* @__PURE__ */ h("button", { style: { ...U.btn, ...U.backBtn }, onClick: () => t("/studio/flows"), children: "← Back" }),
        /* @__PURE__ */ h("button", { style: { ...U.btn, ...U.saveBtn }, onClick: V, children: "💾 Save" })
      ] })
    ] }),
    /* @__PURE__ */ w("div", { style: U.body, children: [
      /* @__PURE__ */ h(Mr, {}),
      /* @__PURE__ */ h(
        Hr,
        {
          shapes: a,
          connectors: l,
          validationErrors: N,
          selectedId: m,
          onSelectShape: E,
          onUpdateShape: Y,
          onUpdateShapes: Q,
          onAddShape: B,
          onAddConnector: Z,
          onDeleteShape: re,
          zoom: A,
          onZoomChange: p
        }
      ),
      /* @__PURE__ */ h(
        Jr,
        {
          shape: W,
          connector: le,
          validationErrors: N,
          onUpdateShape: Y,
          onUpdateConnector: ae,
          onDeleteShape: re
        }
      )
    ] })
  ] });
}
const Xr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Gr
}, Symbol.toStringTag, { value: "Module" })), bt = () => typeof window < "u" && window.__BPM_SHELL__, gt = { RUNNING: "#22c55e", COMPLETED: "#6366f1", FAILED: "#ef4444", SUSPENDED: "#f59e0b" }, ee = {
  page: { padding: "2rem", minHeight: "100%" },
  title: { color: "var(--text-primary, #f1f5f9)", fontWeight: 800, fontSize: "1.5rem", margin: "0 0 1.5rem" },
  card: { background: "var(--bg-surface, #1e293b)", border: "1px solid var(--border-light, #334155)", borderRadius: "0.75rem", padding: "1rem 1.25rem", display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.75rem" },
  name: { color: "var(--text-primary, #f1f5f9)", fontWeight: 600 },
  meta: { color: "var(--text-muted, #64748b)", fontSize: "0.8rem", marginTop: "0.2rem" },
  muted: { color: "var(--text-muted, #64748b)" },
  err: { color: "var(--error, #f87171)" }
};
function Yr() {
  const [e, t] = _([]), [n, r] = _(!0), [o, s] = _(null);
  return ye(() => {
    var i;
    return (i = bt()) == null || i.setBreadcrumb([
      { label: "Studio", path: "/studio" },
      { label: "Flows", path: "/studio/flows" },
      { label: "Instances" }
    ]), be.listInstances().then((a) => {
      var f;
      return t(((f = a.data) == null ? void 0 : f.content) || a.data || []);
    }).catch((a) => s(a.message)).finally(() => r(!1)), () => {
      var a;
      return (a = bt()) == null ? void 0 : a.clearBreadcrumb();
    };
  }, []), /* @__PURE__ */ w("div", { style: ee.page, children: [
    /* @__PURE__ */ h("h1", { style: ee.title, children: "🔄 Flow Instances" }),
    n && /* @__PURE__ */ h("p", { style: ee.muted, children: "Đang tải..." }),
    o && /* @__PURE__ */ w("p", { style: ee.err, children: [
      "Lỗi: ",
      o
    ] }),
    /* @__PURE__ */ w("div", { children: [
      e.map((i) => /* @__PURE__ */ w("div", { style: ee.card, children: [
        /* @__PURE__ */ w("div", { children: [
          /* @__PURE__ */ h("div", { style: ee.name, children: i.id }),
          /* @__PURE__ */ w("div", { style: ee.meta, children: [
            i.flowId || i.flowName,
            " · ",
            i.currentStep || "N/A"
          ] })
        ] }),
        /* @__PURE__ */ h("span", { style: { padding: "0.25rem 0.75rem", borderRadius: "9999px", fontSize: "0.75rem", fontWeight: 700, background: `${gt[i.status] || "#64748b"}20`, color: gt[i.status] || "#64748b" }, children: i.status })
      ] }, i.id)),
      !n && e.length === 0 && /* @__PURE__ */ h("p", { style: ee.muted, children: "Chưa có instance nào." })
    ] })
  ] });
}
const Qr = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: Yr
}, Symbol.toStringTag, { value: "Module" }));
export {
  ro as default,
  no as navItems,
  nn as routes
};
