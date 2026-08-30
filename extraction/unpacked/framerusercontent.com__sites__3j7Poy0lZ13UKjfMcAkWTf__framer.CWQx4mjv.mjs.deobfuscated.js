import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import { A as t, C as n, D as r, E as i, F as a, I as o, L as s, M as c, N as l, O as u, P as d, R as f, S as p, _ as m, a as h, b as g, c as _, d as v, f as y, g as b, h as x, i as S, j as C, k as w, l as T, m as E, o as D, s as O, u as k, v as A, w as j, x as M, y as ee } from "./react.D20wc1Tc.mjs";
import { $ as te, A as N, B as ne, C as P, D as re, E as ie, F as ae, G as oe, H as se, I as ce, J as le, K as ue, L as de, M as fe, N as pe, O as me, P as he, Q as ge, R as F, S as _e, T as ve, U as ye, V as be, W as xe, X as I, Y as Se, Z as L, _ as Ce, a as we, at as Te, b as Ee, c as De, ct as Oe, d as ke, et as Ae, f as je, g as Me, h as Ne, i as Pe, it as Fe, j as Ie, k as Le, l as Re, lt as ze, m as Be, n as Ve, nt as He, o as Ue, ot as We, p as Ge, q as Ke, r as qe, rt as Je, s as Ye, st as Xe, tt as Ze, u as Qe, v as $e, w as et, x as tt, y as nt, z as rt } from "./motion.BKNsybgV.mjs";
function it(e) {
  return typeof e == `function`;
}
function at(e) {
  return typeof e == `boolean`;
}
function R(e) {
  return typeof e == `string`;
}
function z(e) {
  return Number.isFinite(e);
}
function ot(e) {
  return Array.isArray(e);
}
function B(e) {
  return typeof e == `object` && !!e && !ot(e);
}
function st(e) {
  for (let t in e) {
    return false;
  }
  return true;
}
function ct(e) {
  return e === undefined;
}
function lt(e) {
  return e === null;
}
function ut(e) {
  return e == null;
}
function dt(e) {
  return e instanceof Date && !Number.isNaN(e.getTime());
}
function ft(e) {
  return B(e) && it(e.return);
}
function pt(e) {
  return B(e) && it(e.then);
}
function mt(e) {
  return e instanceof Promise;
}
function ht(e) {
  return `url('${gt(e)}')`;
}
function gt(e) {
  return `data:image/svg+xml,${e.replaceAll(`#`, `%23`).replaceAll(`'`, `%27`).replaceAll(`"`, `%22`)}`;
}
function _t(e, t) {
  let n = t instanceof Error ? t.stack ?? t.message : t;
  return `${e ? `${e}
` : ``}In case the issue persists, report this to the Framer team via https://www.framer.com/contact/${n ? `:
${n}` : `.`}`;
}
function vt(e, t, n) {
  if (L_.has(e)) {
    return;
  }
  let r = Promise.resolve().then(t).then(t => {
    L_.set(e, t);
    return t;
  }).catch(t => {
    L_.delete(e);
    console.warn(`Failed to preload lazy module from ${n}`, t);
    throw t;
  });
  r.catch(k_);
  L_.set(e, r);
}
function yt(e, t) {
  if (A_) {
    R_.set(e, t);
    if (z_.has(e)) {
      vt(e, t, `registered loader ${e}`);
    }
  }
}
function bt() {
  if (!A_) {
    return;
  }
  let e = document.querySelectorAll(`[rel="modulepreload"][data-framer-lazy]`);
  for (let t of e) {
    let e = t.getAttribute(`data-framer-lazy`);
    let n = t.getAttribute(`href`);
    if (!e || !n) {
      continue;
    }
    let r = e.startsWith(B_);
    let i = r ? e.slice(B_.length) : e;
    if (!i) {
      continue;
    }
    z_.add(i);
    let a = R_.get(i);
    if (a) {
      vt(i, a, `registered loader ${i}`);
    } else if (r) {
      vt(i, () => import(n), n);
    }
  }
}
function xt(e) {
  return typeof e == `object` && !!e && !y(e) && H_ in e;
}
function St(e, t) {
  if (t in e) {
    return e[t];
  }
  throw Error(`Module does not contain export '${t}'`);
}
function Ct(e, t = `default`, n) {
  if (n) {
    yt(n, e);
  }
  let r;
  let i;
  let a;
  let o = () => {
    if (i || !n || !L_.has(n)) {
      return;
    }
    let e = L_.get(n);
    if (mt(e)) {
      s(() => e);
    } else {
      i = St(e, t);
    }
  };
  let s = e => i ? Promise.resolve(i) : (r ||= e().then(e => {
    let n = St(e, t);
    i = n;
    return n;
  }).catch(e => {
    a = e;
  }), r);
  let l = false;
  let u = b(function (t, r) {
    c(() => {
      l = true;
    }, []);
    if (a) {
      throw a;
    }
    o();
    if (n !== undefined && V_ !== undefined) {
      V_.add(n);
    }
    if (!i) {
      throw s(e);
    }
    return _(i, {
      ref: r,
      ...t
    });
  });
  u.preload = () => {
    o();
    return s(e);
  };
  u.getStatus = () => ({
    hasLoaded: i !== undefined,
    hasRendered: l
  });
  return u;
}
function wt(e, t) {
  return Object.prototype.hasOwnProperty.call(e, t);
}
function Tt(e) {
  if (e === null || !(W_ in e)) {
    return false;
  } else {
    return typeof e.equals == `function`;
  }
}
function Et(e, t) {
  return e === t || e !== e && t !== t;
}
function Dt(e, t) {
  let n = e.length;
  if (n !== t.length) {
    return false;
  }
  for (let r = n; r-- !== 0;) {
    if (!Et(e[r], t[r])) {
      return false;
    }
  }
  return true;
}
function Ot(e, t) {
  let n = e.length;
  if (n !== t.length) {
    return false;
  }
  for (let r = n; r-- !== 0;) {
    if (!Pt(e[r], t[r], true)) {
      return false;
    }
  }
  return true;
}
function kt(e, t) {
  if (e.size !== t.size) {
    return false;
  }
  for (let [n, r] of e.entries()) {
    if (!Et(r, t.get(n))) {
      return false;
    }
  }
  return true;
}
function At(e, t) {
  if (e.size !== t.size) {
    return false;
  }
  for (let [n, r] of e.entries()) {
    if (!Pt(r, t.get(n), true)) {
      return false;
    }
  }
  return true;
}
function jt(e, t) {
  if (e.size !== t.size) {
    return false;
  }
  for (let n of e.keys()) {
    if (!t.has(n)) {
      return false;
    }
  }
  return true;
}
function Mt(e, t) {
  let n = U_(e);
  if (n.length !== U_(t).length) {
    return false;
  }
  for (let r of n) {
    if (!wt(t, r) || (r !== `_owner` || !wt(e, `$$typeof`) || !e.$$typeof) && !Et(e[r], t[r])) {
      return false;
    }
  }
  return true;
}
function Nt(e, t) {
  let n = U_(e);
  if (n.length !== U_(t).length) {
    return false;
  }
  for (let r of n) {
    if (!wt(t, r) || (r !== `_owner` || !wt(e, `$$typeof`) || !e.$$typeof) && !Pt(e[r], t[r], true)) {
      return false;
    }
  }
  return true;
}
function Pt(e, t, n) {
  if (e === t) {
    return true;
  }
  if (!e || !t) {
    return e !== e && t !== t;
  }
  let r = typeof e;
  if (r !== typeof t || r !== `object`) {
    return false;
  }
  let i = Array.isArray(e);
  let a = Array.isArray(t);
  if (i && a) {
    if (n) {
      return Ot(e, t);
    } else {
      return Dt(e, t);
    }
  }
  if (i !== a) {
    return false;
  }
  let o = e instanceof Map;
  let s = t instanceof Map;
  if (o && s) {
    if (n) {
      return At(e, t);
    } else {
      return kt(e, t);
    }
  }
  if (o !== s) {
    return false;
  }
  let c = e instanceof Set;
  let l = t instanceof Set;
  if (c && l) {
    return jt(e, t);
  }
  if (c !== l) {
    return false;
  }
  let u = e instanceof Date;
  let d = t instanceof Date;
  if (u && d) {
    return e.getTime() === t.getTime();
  }
  if (u !== d) {
    return false;
  }
  let f = e instanceof RegExp;
  let p = t instanceof RegExp;
  if (f && p) {
    return e.toString() === t.toString();
  } else if (f === p) {
    if (Tt(e) && Tt(t)) {
      return e.equals(t);
    } else if (n) {
      return Nt(e, t);
    } else {
      return Mt(e, t);
    }
  } else {
    return false;
  }
}
function Ft(e, t, n = true) {
  try {
    return Pt(e, t, n);
  } catch (e) {
    if (e instanceof Error && /stack|recursion/iu.exec(e.message)) {
      console.warn(`Warning: isEqual does not handle circular references.`, e.name, e.message);
      return false;
    }
    throw e;
  }
}
function It(e) {
  return g.useCallback(t => e[t], [e]);
}
function Lt({
  api: e,
  children: t
}) {
  return _(G_.Provider, {
    value: e,
    children: t
  });
}
function Rt() {
  return g.useContext(G_);
}
function zt({
  routes: e,
  children: n
}) {
  let r = It(e);
  let i = t(() => ({
    getRoute: r
  }), [r]);
  return _(G_.Provider, {
    value: i,
    children: n
  });
}
function Bt() {
  let e = Rt();
  let n = w(K_);
  let r = n?.routeId ?? e.currentRouteId;
  let i = n?.routeId ? n.pathVariables : e.currentPathVariables;
  let a = r ? e.getRoute?.(r) : undefined;
  return t(() => {
    if (!!r && !!a) {
      return {
        ...a,
        id: r,
        pathVariables: i
      };
    }
  }, [r, i, a]);
}
function Vt() {
  let e = Bt();
  if (e) {
    return `${e.id}-${JSON.stringify(e.pathVariables)}`;
  }
}
function Ht(e) {
  let t = Bt();
  let n = g.useRef(t);
  if (!Ft(n.current, t) && !!t) {
    n.current = t;
    e(t);
  }
}
function Ut(e) {
  let t = Rt();
  if (e) {
    return t.getRoute?.(e);
  }
}
function Wt(e, t) {
  if (t && e) {
    if (e.elements && t in e.elements) {
      return e.elements[t];
    } else {
      return t;
    }
  }
}
function Gt(e) {
  let t = [`pointerdown`, `pointerup`, `keydown`, `keyup`];
  let n = e => {
    let n = e.type;
    if (t.includes(n)) {
      performance.mark(`framer-navigation-input`, {
        detail: {
          type: n
        }
      });
    }
  };
  for (let r = 0; r < t.length; r++) {
    document.addEventListener(t[r], n, {
      signal: e
    });
  }
  return () => {
    for (let e = 0; e < t.length; e++) {
      document.removeEventListener(t[e], n);
    }
  };
}
function Kt(e, t) {
  let n = Bt();
  let r = Ut(t) ?? n;
  return g.useMemo(() => r ? Wt(r, e) : e, [e, r]);
}
function qt() {
  return Bt()?.pathVariables;
}
function V(e, t) {
  if (e) {
    return;
  }
  if (typeof t == `function`) {
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  }
  if (typeof t == `string` && t.length > 2048) {
    t = `${t.slice(0, 2048)}…`;
  }
  let n = Error(t ? `Assertion Error: ${t}` : `Assertion Error`);
  if (n.stack) {
    try {
      let e = n.stack.split(`
`);
      if (e[1]?.includes(`assert`)) {
        e.splice(1, 1);
        n.stack = e.join(`
`);
      } else if (e[0]?.includes(`assert`)) {
        e.splice(0, 1);
        n.stack = e.join(`
`);
      }
    } catch {}
  }
  throw n;
}
function H(e, t) {
  throw t instanceof Error ? t : Error(t === undefined ? e ? `Unexpected value: ${e}` : `Application entered invalid state` : String(t));
}
function Jt(e) {
  return e === null || typeof e != `object` && typeof e != `function`;
}
function Yt(e) {
  let t = Object.getPrototypeOf(e);
  return t === Object.prototype || t === null || Object.getPrototypeOf(t) === null || Object.getOwnPropertyNames(t).sort().join(`\0`) === sv;
}
function Xt(e) {
  return Object.prototype.toString.call(e).slice(8, -1);
}
function Zt(e) {
  switch (e) {
    case `"`:
      return `\\"`;
    case `<`:
      return `\\u003C`;
    case `\\`:
      return `\\\\`;
    case `
`:
      return `\\n`;
    case `\r`:
      return `\\r`;
    case `	`:
      return `\\t`;
    case `\b`:
      return `\\b`;
    case `\f`:
      return `\\f`;
    case `\u2028`:
      return `\\u2028`;
    case `\u2029`:
      return `\\u2029`;
    default:
      if (e < ` `) {
        return `\\u${e.charCodeAt(0).toString(16).padStart(4, `0`)}`;
      } else {
        return ``;
      }
  }
}
function Qt(e) {
  let t = ``;
  let n = 0;
  let r = e.length;
  for (let i = 0; i < r; i += 1) {
    let r = e[i];
    let a = Zt(r);
    if (a) {
      t += e.slice(n, i) + a;
      n = i + 1;
    }
  }
  return `"${n === 0 ? e : t + e.slice(n)}"`;
}
function $t(e) {
  return Object.getOwnPropertySymbols(e).filter(t => Object.getOwnPropertyDescriptor(e, t).enumerable);
}
function en(e) {
  if (cv.test(e)) {
    return `.${e}`;
  } else {
    return `[${JSON.stringify(e)}]`;
  }
}
function tn(e) {
  return !!Number.isInteger(e) && !(e < 0) && !(e > av);
}
function nn(e) {
  return !!Number.isInteger(e) && !(e < 0) && !(e > iv);
}
function rn(e) {
  if (e.length === 0 || e.length > 1 && e.charCodeAt(0) === 48) {
    return false;
  }
  for (let t = 0; t < e.length; t++) {
    let n = e.charCodeAt(t);
    if (n < 48 || n > 57) {
      return false;
    }
  }
  return tn(+e);
}
function an(e) {
  let t = Object.keys(e);
  for (var n = t.length - 1; n >= 0 && !rn(t[n]); n--);
  t.length = n + 1;
  return t;
}
function on(e) {
  return new Uint8Array(e).toBase64();
}
function sn(e) {
  return Uint8Array.fromBase64(e).buffer;
}
function cn(e) {
  return Buffer.from(e).toString(`base64`);
}
function ln(e) {
  return Uint8Array.from(Buffer.from(e, `base64`)).buffer;
}
function un(e) {
  let t = new Uint8Array(e);
  let n = ``;
  let r = 32768;
  for (let e = 0; e < t.length; e += r) {
    let i = t.subarray(e, e + r);
    n += String.fromCharCode.apply(null, i);
  }
  return btoa(n);
}
function dn(e) {
  let t = atob(e);
  let n = t.length;
  let r = new Uint8Array(n);
  for (let e = 0; e < n; e++) {
    r[e] = t.charCodeAt(e);
  }
  return r.buffer;
}
function fn(e, t) {
  return pn(JSON.parse(e), t);
}
function pn(e, t) {
  if (typeof e == `number`) {
    return a(e, true);
  }
  if (!Array.isArray(e) || e.length === 0) {
    throw Error(`Invalid input`);
  }
  let n = e;
  let r = Array(n.length);
  let i = null;
  function a(e, o = false) {
    if (e === Z_) {
      return;
    }
    if (e === $_) {
      return NaN;
    }
    if (e === ev) {
      return Infinity;
    }
    if (e === tv) {
      return -Infinity;
    }
    if (e === nv) {
      return -0;
    }
    if (o || typeof e != `number`) {
      throw Error(`Invalid input`);
    }
    if (e in r) {
      return r[e];
    }
    let s = n[e];
    if (!s || typeof s != `object`) {
      r[e] = s;
    } else if (Array.isArray(s)) {
      if (typeof s[0] == `string`) {
        let o = s[0];
        let c = t && Object.hasOwn(t, o) ? t[o] : undefined;
        if (c) {
          let t = s[1];
          if (typeof t != `number`) {
            t = n.push(s[1]) - 1;
          }
          i ??= new Set();
          if (i.has(t)) {
            throw Error(`Invalid circular reference`);
          }
          i.add(t);
          r[e] = c(a(t));
          i.delete(t);
          return r[e];
        }
        switch (o) {
          case `Date`:
            r[e] = new Date(s[1]);
            break;
          case `Set`:
            let t = new Set();
            r[e] = t;
            for (let e = 1; e < s.length; e += 1) {
              t.add(a(s[e]));
            }
            break;
          case `Map`:
            let i = new Map();
            r[e] = i;
            for (let e = 1; e < s.length; e += 2) {
              i.set(a(s[e]), a(s[e + 1]));
            }
            break;
          case `RegExp`:
            r[e] = new RegExp(s[1], s[2]);
            break;
          case `Object`:
            {
              let t = s[1];
              if (typeof n[t] == `object` && n[t][0] !== `BigInt`) {
                throw Error(`Invalid input`);
              }
              r[e] = Object(a(t));
              break;
            }
          case `BigInt`:
            r[e] = BigInt(s[1]);
            break;
          case `null`:
            let c = Object.create(null);
            r[e] = c;
            for (let e = 1; e < s.length; e += 2) {
              if (s[e] === `__proto__`) {
                throw Error("Cannot parse an object with a `__proto__` property");
              }
              c[s[e]] = a(s[e + 1]);
            }
            break;
          case `Int8Array`:
          case `Uint8Array`:
          case `Uint8ClampedArray`:
          case `Int16Array`:
          case `Uint16Array`:
          case `Float16Array`:
          case `Int32Array`:
          case `Uint32Array`:
          case `Float32Array`:
          case `Float64Array`:
          case `BigInt64Array`:
          case `BigUint64Array`:
          case `DataView`:
            {
              if (n[s[1]][0] !== `ArrayBuffer`) {
                throw Error(`Invalid data`);
              }
              let t = globalThis[o];
              let i = a(s[1]);
              r[e] = s[2] === undefined ? new t(i) : new t(i, s[2], s[3]);
              break;
            }
          case `ArrayBuffer`:
            {
              let t = s[1];
              if (typeof t != `string`) {
                throw Error(`Invalid ArrayBuffer encoding`);
              }
              let n = fv(t);
              r[e] = n;
              break;
            }
          case `Temporal.Duration`:
          case `Temporal.Instant`:
          case `Temporal.PlainDate`:
          case `Temporal.PlainTime`:
          case `Temporal.PlainDateTime`:
          case `Temporal.PlainMonthDay`:
          case `Temporal.PlainYearMonth`:
          case `Temporal.ZonedDateTime`:
            {
              let t = o.slice(9);
              r[e] = Temporal[t].from(s[1]);
              break;
            }
          case `URL`:
            {
              let t = new URL(s[1]);
              r[e] = t;
              break;
            }
          case `URLSearchParams`:
            {
              let t = new URLSearchParams(s[1]);
              r[e] = t;
              break;
            }
          default:
            throw Error(`Unknown type ${o}`);
        }
      } else if (s[0] === rv) {
        let t = s[1];
        if (!nn(t)) {
          throw Error(`Invalid input`);
        }
        let n = [];
        r[e] = n;
        n[av] = undefined;
        delete n[av];
        for (let e = 2; e < s.length; e += 2) {
          let r = s[e];
          if (!tn(r) || r >= t) {
            throw Error(`Invalid input`);
          }
          n[r] = a(s[e + 1]);
        }
        n.length = t;
      } else {
        let t = Array(s.length);
        r[e] = t;
        for (let e = 0; e < s.length; e += 1) {
          let n = s[e];
          if (n !== Q_) {
            t[e] = a(n);
          }
        }
      }
    } else {
      let t = {};
      r[e] = t;
      for (let e of Object.keys(s)) {
        if (e === `__proto__`) {
          throw Error("Cannot parse an object with a `__proto__` property");
        }
        let n = s[e];
        t[e] = a(n);
      }
    }
    return r[e];
  }
  return a(0);
}
function mn(e, t) {
  let n = hn(false, e, t);
  if (typeof n == `string`) {
    return n;
  } else {
    return `[${n.join(`,`)}]`;
  }
}
function hn(e, t, n) {
  let r = [];
  let i = new Map();
  let a = [];
  if (n) {
    for (let e of Object.getOwnPropertyNames(n)) {
      a.push({
        key: e,
        fn: n[e]
      });
    }
  }
  let o = [];
  let s = 0;
  function c(n, l) {
    if (n === undefined) {
      return Z_;
    }
    if (Number.isNaN(n)) {
      return $_;
    }
    if (n === Infinity) {
      return ev;
    }
    if (n === -Infinity) {
      return tv;
    }
    if (n === 0 && 1 / n < 0) {
      return nv;
    }
    if (i.has(n)) {
      return i.get(n);
    }
    l ??= s++;
    i.set(n, l);
    for (let {
      key: e,
      fn: t
    } of a) {
      let i = t(n);
      if (i) {
        r[l] = `["${e}",${c(i)}]`;
        return l;
      }
    }
    if (typeof n == `function`) {
      throw new ov(`Cannot stringify a function`, o, n, t);
    }
    if (typeof n == `symbol`) {
      throw new ov(`Cannot stringify a Symbol primitive`, o, n, t);
    }
    let u = ``;
    if (Jt(n)) {
      u = gn(n);
    } else if (typeof n.then == `function`) {
      if (!e) {
        throw new ov(`Cannot stringify a Promise or thenable — use stringifyAsync instead`, o, n, t);
      }
      u = Promise.resolve(n).then(e => {
        let t = c(e, l);
        if (t < 0) {
          r[l] = t;
        }
      });
    } else {
      let e = Xt(n);
      switch (e) {
        case `Number`:
        case `String`:
        case `Boolean`:
        case `BigInt`:
          u = `["Object",${c(n.valueOf())}]`;
          break;
        case `Date`:
          u = `["Date","${isNaN(n.getDate()) ? `` : n.toISOString()}"]`;
          break;
        case `URL`:
          u = `["URL",${Qt(n.toString())}]`;
          break;
        case `URLSearchParams`:
          u = `["URLSearchParams",${Qt(n.toString())}]`;
          break;
        case `RegExp`:
          let {
            source: r,
            flags: i
          } = n;
          u = i ? `["RegExp",${Qt(r)},"${i}"]` : `["RegExp",${Qt(r)}]`;
          break;
        case `Array`:
          {
            let e = false;
            u = `[`;
            for (let t = 0; t < n.length; t += 1) {
              if (t > 0) {
                u += `,`;
              }
              if (Object.hasOwn(n, t)) {
                o.push(`[${t}]`);
                u += c(n[t]);
                o.pop();
              } else if (e) {
                u += Q_;
              } else {
                let t = an(n);
                let r = t.length;
                let i = String(n.length).length;
                if ((n.length - r) * 3 > 4 + i + r * (i + 1)) {
                  u = `[${rv},${n.length}`;
                  for (let e = 0; e < t.length; e++) {
                    let r = t[e];
                    o.push(`[${r}]`);
                    u += `,${r},${c(n[r])}`;
                    o.pop();
                  }
                  break;
                } else {
                  e = true;
                  u += Q_;
                }
              }
            }
            u += `]`;
            break;
          }
        case `Set`:
          u = `["Set"`;
          for (let e of n) {
            u += `,${c(e)}`;
          }
          u += `]`;
          break;
        case `Map`:
          u = `["Map"`;
          for (let [e, t] of n) {
            o.push(`.get(${Jt(e) ? gn(e) : `...`})`);
            u += `,${c(e)},${c(t)}`;
            o.pop();
          }
          u += `]`;
          break;
        case `Int8Array`:
        case `Uint8Array`:
        case `Uint8ClampedArray`:
        case `Int16Array`:
        case `Uint16Array`:
        case `Float16Array`:
        case `Int32Array`:
        case `Uint32Array`:
        case `Float32Array`:
        case `Float64Array`:
        case `BigInt64Array`:
        case `BigUint64Array`:
        case `DataView`:
          {
            let t = n;
            u = `["${e}",${c(t.buffer)}`;
            if (t.byteLength !== t.buffer.byteLength) {
              u += `,${t.byteOffset},${t.length}`;
            }
            u += `]`;
            break;
          }
        case `ArrayBuffer`:
          u = `["ArrayBuffer","${dv(n)}"]`;
          break;
        case `Temporal.Duration`:
        case `Temporal.Instant`:
        case `Temporal.PlainDate`:
        case `Temporal.PlainTime`:
        case `Temporal.PlainDateTime`:
        case `Temporal.PlainMonthDay`:
        case `Temporal.PlainYearMonth`:
        case `Temporal.ZonedDateTime`:
          u = `["${e}",${Qt(n.toString())}]`;
          break;
        default:
          if (!Yt(n)) {
            throw new ov(`Cannot stringify arbitrary non-POJOs`, o, n, t);
          }
          if ($t(n).length > 0) {
            throw new ov(`Cannot stringify POJOs with symbolic keys`, o, n, t);
          }
          if (Object.getPrototypeOf(n) === null) {
            u = `["null"`;
            for (let e of Object.keys(n)) {
              if (e === `__proto__`) {
                throw new ov(`Cannot stringify objects with __proto__ keys`, o, n, t);
              }
              o.push(en(e));
              u += `,${Qt(e)},${c(n[e])}`;
              o.pop();
            }
            u += `]`;
          } else {
            u = `{`;
            let e = false;
            for (let r of Object.keys(n)) {
              if (r === `__proto__`) {
                throw new ov(`Cannot stringify objects with __proto__ keys`, o, n, t);
              }
              if (e) {
                u += `,`;
              }
              e = true;
              o.push(en(r));
              u += `${Qt(r)}:${c(n[r])}`;
              o.pop();
            }
            u += `}`;
          }
      }
    }
    r[l] = u;
    return l;
  }
  let l = c(t);
  if (l < 0) {
    return `${l}`;
  } else {
    return r;
  }
}
function gn(e) {
  let t = typeof e;
  if (t === `string`) {
    return Qt(e);
  } else if (e === undefined) {
    return Z_.toString();
  } else if (e === 0 && 1 / e < 0) {
    return nv.toString();
  } else if (t === `bigint`) {
    return `["BigInt","${e}"]`;
  } else {
    return String(e);
  }
}
function _n(e, t, n = `lazy`) {
  K.__framer_events?.push([e, t, n]);
  switch (e) {
    case `published_site_click`:
      {
        let {
          trackingId: e,
          href: n
        } = t;
        if (e) {
          document.dispatchEvent(new CustomEvent(`framer:click`, {
            detail: {
              trackingId: e,
              href: n
            }
          }));
        }
        break;
      }
    case `published_site_form_submit`:
      {
        let {
          trackingId: e
        } = t;
        if (e) {
          document.dispatchEvent(new CustomEvent(`framer:formsubmit`, {
            detail: {
              trackingId: e
            }
          }));
        }
        break;
      }
    case `published_site_pageview`:
      {
        let {
          framerLocale: e
        } = t;
        document.dispatchEvent(new CustomEvent(`framer:pageview`, {
          detail: {
            framerLocale: e
          }
        }));
        break;
      }
    case `published_site_trigger_invoke`:
      {
        let {
          trackingId: e
        } = t;
        if (e) {
          document.dispatchEvent(new CustomEvent(`framer:triggerinvoke`, {
            detail: {
              trackingId: e
            }
          }));
        }
        break;
      }
  }
}
function vn(e) {
  return R(e) && (e === `` || mv.test(e));
}
function yn() {
  return {
    [hv.QueryCache]: new Map(),
    [hv.CollectionUtilsCache]: new Map()
  };
}
function bn() {
  if (!A_) {
    return;
  }
  if (gv !== undefined) {
    return gv;
  }
  let e = document.getElementById(`__framer__handoverData`);
  if (e) {
    try {
      gv = fn(e.text) ?? yn();
    } catch (e) {
      gv = yn();
      console.warn(`Failed to parse handover data. Falling back to network.`, e);
    }
    N_(() => {
      e?.remove();
      e = null;
    });
    return gv;
  }
}
function xn(e, t) {
  console.warn(_t(`Failed to resolve raw query result from DOM during hydration for: ${t}. This might make the page load slightly slower.`));
  if (Math.random() < 0.01) {
    let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
    _n(`published_site_load_error`, {
      message: String(e),
      stack: t
    });
  }
}
function Sn(e, t) {
  let n = bn();
  if (n) {
    return n[e].has(t);
  } else {
    return false;
  }
}
function Cn(e, t) {
  let n = bn();
  if (!n) {
    return;
  }
  let r = n[e];
  if (!r.has(t)) {
    return;
  }
  let i = r.get(t);
  r.delete(t);
  return i;
}
function wn(e) {
  return e?.id ?? J_;
}
function Tn(e, t, n, r) {
  return `${e}|${t}|${n}|${r}`;
}
function En(e) {
  return t => {
    if (!e) {
      return;
    }
    let n = e[t];
    if (!n) {
      return;
    }
    if (bv.has(n)) {
      return bv.get(n);
    }
    let r = new Sv(n, t);
    bv.set(n, r);
    return r;
  };
}
function Dn({
  children: e,
  collectionUtils: n
}) {
  let r = t(() => ({
    get: En(n)
  }), [n]);
  return _(xv.Provider, {
    value: r,
    children: e
  });
}
function On() {
  return w(xv);
}
function kn(e) {
  return new Promise(t => {
    setTimeout(t, e);
  });
}
function An() {
  if (s === undefined) {
    return undefined;
  } else {
    return s;
  }
}
function jn() {
  let e = An();
  if (e) {
    return Cv.test(e.platform);
  } else {
    return false;
  }
}
function Mn() {
  let e = An();
  if (e) {
    if (wv.test(e.platform)) {
      return true;
    } else {
      return Tv.test(e.platform) && e.maxTouchPoints != null && e.maxTouchPoints > 2;
    }
  } else {
    return false;
  }
}
function Nn() {
  return jn() || Mn();
}
function Pn() {
  let e = An();
  if (e) {
    return Ev.test(e.userAgent);
  } else {
    return false;
  }
}
function Fn() {
  let e = An();
  if (e) {
    return Dv.test(e.userAgent) && Ov.test(e.vendor) && !Pn();
  } else {
    return false;
  }
}
function In() {
  let e = An();
  if (e) {
    return kv.test(e.userAgent) && Av.test(e.vendor);
  } else {
    return false;
  }
}
function Ln() {
  let e = An();
  if (e) {
    return jv.test(e.userAgent);
  } else {
    return false;
  }
}
function Rn() {
  return typeof document == `object`;
}
function zn() {
  let e = An();
  if (!e) {
    return -1;
  }
  let t = Mv.exec(e.userAgent);
  if (t?.[1]) {
    return parseFloat(t[1]);
  } else {
    return -1;
  }
}
function Bn() {
  let e = An();
  if (e) {
    return Nv.test(e.userAgent);
  } else {
    return false;
  }
}
function Vn() {
  return false;
}
function Hn() {
  let e = An();
  if (e && Pv.test(e.userAgent)) {
    return `tablet`;
  } else if (e && Fv.test(e.userAgent)) {
    return `phone`;
  } else {
    return `desktop`;
  }
}
function Un() {
  return Hn() === `desktop`;
}
function Wn(e) {
  if (Nn()) {
    return e.metaKey;
  } else {
    return e.ctrlKey;
  }
}
function Gn() {}
function Kn(e) {
  if (typeof e == `function`) {
    return e();
  } else {
    return e;
  }
}
function qn(e, t) {
  return zv[e] > zv[t];
}
function Jn() {
  if (!(typeof scheduler > `u`)) {
    return scheduler;
  }
}
function Yn(e, t) {
  let n = e?.priority;
  let r = Jn();
  if (n === `background`) {
    return t?.() ?? kn(1);
  } else if (r?.yield) {
    return r.yield(e).catch(Gn);
  } else if (r?.postTask) {
    return r.postTask(Gn, e).catch(Gn);
  } else if (t) {
    return t();
  } else if (n === `user-blocking`) {
    return Bv;
  } else {
    return kn(0);
  }
}
function Xn(e, t, n) {
  let r = -Infinity;
  let i;
  let a = new Set();
  function o() {
    for (let e of a) {
      e();
    }
    a.clear();
  }
  function s() {
    if (document.hidden) {
      o();
      return true;
    } else {
      return false;
    }
  }
  function c() {
    if (Rn()) {
      document.addEventListener(`visibilitychange`, s);
      f.addEventListener(`pagehide`, o);
    }
  }
  function l(n) {
    return new Promise(r => {
      setTimeout(r, Vv);
      e(() => {
        Yn(n, t).then(r);
      });
    });
  }
  function u(e) {
    if (Rn()) {
      return new Promise(t => {
        let n = true;
        let r = () => {
          if (n) {
            n = false;
            a.delete(r);
            t();
          }
        };
        a.add(r);
        if (!s()) {
          c();
        }
        e.then(r, r);
      });
    } else {
      return e;
    }
  }
  function d(e, n) {
    let {
      continueAfter: r,
      ensureContinueBeforeUnload: i,
      ...a
    } = e;
    let o = n ?? r === `paint` ? l(a) : Yn(a, t);
    if (i) {
      return u(o);
    } else {
      return o;
    }
  }
  function p(e, t, n) {
    if (n) {
      e.pendingPaintYieldCount++;
    }
    let a = d(t, n);
    let o = t.signal;
    let s = true;
    let c = t => {
      if (s) {
        s = false;
        o?.removeEventListener(`abort`, l);
        if (t) {
          r = performance.now();
        }
        if (n) {
          e.pendingPaintYieldCount--;
        }
        if (i === e && e.pendingPaintYieldCount === 0) {
          i = undefined;
        }
      }
    };
    let l = () => c(false);
    if (o?.aborted) {
      l();
    } else {
      o?.addEventListener(`abort`, l, {
        once: true
      });
    }
    a.then(() => c(true), () => c(true));
    return a;
  }
  function m(e, t) {
    let a = i;
    if (!a) {
      let n = performance.now();
      let o = t ?? (e.priority === `user-blocking` ? Iv : Lv);
      let s = Rn() && document.hidden ? Rv : o;
      if (n - r < s) {
        return;
      }
      a = {
        pendingPaintYieldCount: 0
      };
      i = a;
    }
    let o = e.continueAfter === `paint` && (a.pendingPaintYieldCount > 0 || n?.() !== false);
    return p(a, e, o);
  }
  function h(e) {
    let {
      batch: n,
      batchDuration: r,
      ...i
    } = e ?? {};
    if (!Rn() && !t) {
      if (n) {
        return undefined;
      } else {
        return Bv;
      }
    } else if (n) {
      return m(i, r);
    } else {
      return d(i);
    }
  }
  return h;
}
function Zn() {
  let e = On();
  let {
    getRoute: t
  } = Rt();
  return C((n, r, i = true, a = true) => {
    if (!n || !t) {
      return;
    }
    let o = t(n);
    let {
      pathVariables: s,
      locale: c
    } = r;
    return $n(o, {
      routeId: n,
      pathVariables: s,
      locale: c,
      collectionUtils: e
    }, i, a);
  }, [t, e]);
}
function Qn(e, t = true) {
  let n = Zn();
  c(() => {
    if (!!t && !!Wv) {
      for (let t of e) {
        n(t, {});
      }
    }
  }, [e, t, n]);
}
async function $n(e, t, n = true, r = true) {
  if (!Wv || !e) {
    return;
  }
  let i = e.page;
  if (!!i && !!xt(i)) {
    if (n) {
      await Uv();
    }
    try {
      let e = await i.preload();
      if (r && t && e) {
        await er(e, t);
      }
    } catch {}
  }
}
async function er(e, t) {
  let n = e.loader;
  if (!n?.load) {
    return;
  }
  let r = {
    signal: t.signal ?? new AbortController().signal,
    pathVariables: t.pathVariables ?? {},
    routeId: t.routeId,
    locale: t.locale,
    collectionUtils: t.collectionUtils
  };
  try {
    await n.load({}, r);
  } catch {}
}
function tr(e, t) {
  return e.replace(Jv, (e, n) => {
    let r = t[n];
    if (typeof r != `string` || r.length === 0) {
      return e;
    } else {
      return encodeURIComponent(r);
    }
  });
}
function nr(e, t = false) {
  let n = ``;
  if (f !== undefined) {
    if (t) {
      n = f.location.search;
    } else {
      let e = f.history?.state?.queryParamBackAnchorSearch;
      n = e === undefined ? f.location.search : e === `` ? `` : `?${e}`;
    }
  }
  if (n) {
    return rr(n, e);
  } else {
    return e;
  }
}
function rr(e, t) {
  let n = t.indexOf(`#`);
  let r = n === -1 ? t : t.substring(0, n);
  let i = n === -1 ? `` : t.substring(n);
  let a = r.indexOf(`?`);
  let o = a === -1 ? r : r.substring(0, a);
  let s = a === -1 ? `` : r.substring(a);
  let c = new URLSearchParams(s);
  let l = new URLSearchParams(e);
  for (let [e, t] of l) {
    if (!c.has(e)) {
      if (e !== Yv) {
        c.append(e, t);
      }
    }
  }
  let u = c.toString();
  if (u === ``) {
    return r + i;
  } else {
    return `${o}?${u}${i}`;
  }
}
async function ir(e, t, n, r, i, a, o) {
  let s = e;
  let c = false;
  let l = {
    ...a
  };
  let u = Array.from(s.matchAll(Jv));
  let d = await Promise.all(u.map(async e => {
    let s = e?.[0];
    let u = e?.[1];
    if (!s || !u) {
      throw Error(`Failed to replace path variables: unexpected regex match group`);
    }
    let d = a[u];
    if (!d || !R(d)) {
      throw Error(`No slug found for path variable ${u}`);
    }
    let f = o?.get(i);
    if (!f || !t) {
      return d;
    }
    let p = f.getRecordIdBySlug(d, t);
    let m = mt(p) ? await p : p;
    if (!m) {
      return d;
    }
    let h = f.getSlugByRecordId(m, n);
    let g = mt(h) ? await h : h;
    if (!g) {
      c = true;
      let e = f.getSlugByRecordId(m, r);
      let t = mt(e) ? await e : e;
      if (t) {
        l[u] = t;
      }
      return t ?? d;
    }
    l[u] = g;
    return g;
  }));
  let f = 0;
  let p = ``;
  let m = false;
  for (let e = 0; e < u.length; e++) {
    let t = u[e];
    let n = d[e];
    if (!!t && !!n) {
      p += s.substring(f, t.index);
      f = (t.index ?? 0) + (t[0]?.length ?? 0);
      p += d[e];
      m = true;
    }
  }
  if (m) {
    p += s.substring(f);
    s = p;
  }
  return {
    path: s,
    pathVariables: l,
    isMissingInLocale: c
  };
}
function ar(e, t) {
  if (t) {
    return `/${t}${e}`;
  } else {
    return e;
  }
}
async function or({
  currentLocale: e,
  nextLocale: t,
  defaultLocale: n,
  route: r,
  pathVariables: i,
  collectionUtils: a,
  preserveQueryParams: o
}) {
  let {
    path: s,
    pathLocalized: c
  } = r;
  let l = c?.[t.id] ?? s;
  let u = {
    path: l,
    pathVariables: i,
    isMissingInLocale: false
  };
  if (!l) {
    return u;
  }
  if (i && r.collectionId) {
    try {
      u = await ir(l, e, t, n, r.collectionId, i, a);
    } catch {}
  }
  if (u.path !== undefined) {
    u.path = ar(u.path, t.slug);
  }
  if (o && u.path) {
    u.path = nr(u.path, true);
  }
  return u;
}
function sr() {
  if (Xv) {
    return;
  }
  Xv = true;
  let e = false;
  let t = () => {
    e = true;
  };
  f.addEventListener(`popstate`, t, {
    once: true
  });
  queueMicrotask(() => {
    f.removeEventListener(`popstate`, t);
    if (e) {
      let e = `Popstate called synchronously during pushState(). Please report this to the Framer team.`;
      console.error(e);
      _n(`published_site_load_recoverable_error`, {
        message: e
      });
    }
  });
}
function cr({
  children: e,
  value: t
}) {
  return _(Zv.Provider, {
    value: t,
    children: e
  });
}
function lr() {
  return g.useContext(Zv);
}
function ur(e, t, {
  global: n,
  routes: r
}) {
  return r[e]?.[t] || n;
}
function dr(e) {
  let t = Qv;
  let n = e.next(0);
  let r = [n.value];
  while (!n.done && t < $v) {
    n = e.next(t);
    r.push(n.value);
    t += Qv;
  }
  if (r.length === 1) {
    r.push(n.value);
  }
  return {
    easing: `linear(${r.join(`,`)})`,
    duration: t - Qv
  };
}
function fr(e) {
  return [parseFloat(e), e.endsWith(`px`) ? `px` : `%`];
}
function pr(e) {
  let {
    innerWidth: t,
    innerHeight: n
  } = f;
  let [r, i] = fr(e.x);
  let [a, o] = fr(e.y);
  return {
    x: i === `px` ? r : r / 100 * t,
    y: o === `px` ? a : a / 100 * n
  };
}
function mr(e) {
  let [t, n] = fr(e);
  if (n === `px`) {
    return `calc(100% - ${t}px)`;
  } else {
    return `${100 - t}%`;
  }
}
function hr(e) {
  let {
    x: t,
    y: n
  } = pr(e);
  return Math.hypot(Math.max(t, f.innerWidth - t), Math.max(n, f.innerHeight - n));
}
function gr(e, t, n, r) {
  let i = `
      opacity: ${e.opacity};
      transform: translate(${e.x}, ${e.y}) scale(${e.scale}) rotateX(${e.rotateX}deg) rotateY(${e.rotateY}deg) rotateZ(${e.rotate}deg);
    `;
  if (e.mask) {
    i += r?.makeKeyframe?.(e.mask, t, n) || ``;
  }
  return i;
}
function _r(e) {
  if (e) {
    return ny[e];
  } else {
    return undefined;
  }
}
function vr(e, {
  transition: t,
  ...n
}) {
  let r = `view-transition-${e}`;
  let i = {
    duration: `0s`,
    easing: `linear`
  };
  if (t.type === `tween`) {
    i.duration = `${t.duration}s`;
    i.easing = `cubic-bezier(${t.ease.join(`,`)})`;
  } else if (yr(t)) {
    let {
      easing: e,
      duration: n
    } = dr(N({
      keyframes: [0, 1],
      ...br(t),
      restDelta: 0.001,
      restSpeed: 0.0001
    }));
    i.duration = `${n}ms`;
    i.easing = e;
  }
  let a = _r(n?.mask?.type);
  let o = gr(n, `start`, e, a);
  let s = gr({
    ...ry,
    mask: n.mask
  }, `end`, e, a);
  if (e === `exit`) {
    [o, s] = [s, o];
  }
  return `
        ${n.mask && a?.makePropertyRules ? a.makePropertyRules(n.mask) : ``}

        @keyframes ${r} {
            0% {
                ${o}
            }

            100% {
                ${s}
            }
        }

        ::view-transition-${e === `enter` ? `new` : `old`}(root) {
            animation-name: ${r};
            animation-duration: ${i.duration};
            animation-delay: ${t.delay}s;
            animation-timing-function: ${i.easing};
            animation-fill-mode: both;
            ${n.mask && a?.makeStyles ? a.makeStyles(n.mask, e) : ``}
        }
    `;
}
function yr(e) {
  return e.type === `spring`;
}
function br(e) {
  if (e.durationBasedSpring) {
    return {
      duration: e.duration * 1000,
      bounce: e.bounce
    };
  } else {
    return {
      stiffness: e.stiffness,
      damping: e.damping,
      mass: e.mass
    };
  }
}
function xr({
  exit: e = ay,
  enter: t
}) {
  let n = document.createElement(`style`);
  n.id = iy;
  let r = `
        @media (prefers-reduced-motion) {
            ::view-transition-group(*),
            ::view-transition-old(*),
            ::view-transition-new(*) {
                animation: none !important;
            }
        }
    `;
  if (e.mask || t.mask || e.opacity || t.opacity || e.transition.delay || t.transition.delay) {
    r += `
            ::view-transition-old(*),
            ::view-transition-new(*) {
                mix-blend-mode: normal;
            }
        `;
  }
  r += `
        ::view-transition-old(*),
        ::view-transition-new(*) {
            backface-visibility: hidden;
        }
    `;
  r += vr(`exit`, e);
  r += vr(`enter`, t);
  n.textContent = r;
  document.head.appendChild(n);
}
function Sr() {
  N_(() => {
    Me.render(() => {
      performance.mark(`framer-vt-remove`);
      let e = document.getElementById(iy);
      if (e) {
        document.head.removeChild(e);
      }
    });
  });
}
function Cr() {
  return !!document.startViewTransition;
}
function wr(e) {
  return new Promise(t => {
    Me.render(() => {
      performance.mark(`framer-vt-style`);
      xr(e);
      t();
    });
  });
}
async function Tr(e, t, n) {
  if (!Cr()) {
    e();
    return;
  }
  await wr(t);
  if (n?.aborted) {
    return;
  }
  performance.mark(`framer-vt`);
  let r = document.startViewTransition(async () => {
    performance.mark(`framer-vt-freeze`);
    if (!n?.aborted) {
      n?.addEventListener(`abort`, () => r.skipTransition());
      await e();
    }
  });
  r.updateCallbackDone.then(() => {
    performance.mark(`framer-vt-unfreeze`);
  }).catch(oy);
  Promise.all([r.ready, r.finished]).then(() => {
    performance.mark(`framer-vt-finished`);
    Sr();
  }).catch(oy);
  return r;
}
function Er() {
  let e = lr();
  let t = r(undefined);
  c(() => {
    t.current &&= (t.current(), undefined);
  });
  return C((n, r, i, a) => {
    let o = ur(n, r, e);
    if (o) {
      let e = new Promise(e => {
        t.current = e;
      });
      return Tr(async () => {
        i();
        await e;
      }, o, a);
    }
    i();
  }, [e]);
}
function Dr(e, t) {
  N_(() => {
    let n = document.querySelector(`link[rel='canonical']`);
    if (!n) {
      return;
    }
    let r = new URL(e, t);
    r.search = ``;
    n.setAttribute(`href`, r.toString());
  });
}
function Or(e, t, n, r = M) {
  r(() => {
    let t = async e => {
      await Uv({
        ...n,
        continueAfter: `paint`
      });
      return e();
    };
    let r = t(e);
    return () => {
      (async () => {
        let e = await r;
        if (e) {
          t(e);
        }
      })();
    };
  }, t);
}
function kr(e) {
  let t = r(new Set());
  Or(() => {
    for (let e of t.current) {
      e();
    }
    t.current.clear();
  }, undefined, {
    priority: `user-blocking`
  });
  return C(n => {
    let r;
    let i = new Promise(e => {
      r = e;
      t.current.add(e);
    });
    if (!e) {
      return {
        promise: i,
        measureDetail: n,
        ignore: null
      };
    }
    let a = `${e}-start`;
    let o = `${e}-end`;
    let s = false;
    performance.mark(a);
    i.finally(() => {
      if (!s) {
        performance.mark(o);
        performance.measure(e, {
          start: a,
          end: o,
          detail: n
        });
      }
    }).catch(e => {
      console.error(e);
    });
    return {
      promise: i,
      measureDetail: n,
      ignore: () => {
        s = true;
        if (r) {
          t.current.delete(r);
          r();
        }
      }
    };
  }, [e]);
}
function Ar(e) {
  return B(e) && `routeId` in e;
}
function jr(e = f.history.state) {
  if (Ar(e)) {
    return e;
  } else {
    return undefined;
  }
}
function Mr(e) {
  return e?.entryId;
}
function Nr(e) {
  ly = e;
}
function Pr() {
  return ly;
}
function Fr() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
}
function Ir(e, t) {
  return Lr(e, Mr(e) ?? Mr(t));
}
function Lr(e, t = Fr()) {
  return {
    ...e,
    entryId: t
  };
}
function Rr(e, t, n = false) {
  performance.mark(`framer-history-replace`);
  Nr(Ir(e, jr()));
  if (t) {
    Dr(t, f.location.href);
  }
  let r;
  r = Kv().privateRouterReplaceState ? !t || t === f.location.href ? f.History.prototype.replaceState : f.history.replaceState : n ? f.History.prototype.replaceState : f.history.replaceState;
  try {
    r.call(f.history, ly, ``, t);
  } catch {}
}
function zr(e) {
  performance.mark(`framer-history-replace`);
  Nr(Lr(e));
  History.prototype.replaceState.call(f.history, ly, ``, undefined);
}
function Br(e, t) {
  performance.mark(`framer-history-push`);
  Nr(Lr(e));
  Dr(t, f.location.href);
  sr();
  try {
    f.history.pushState(ly, ``, t);
  } catch {}
}
function Vr({
  disabled: e,
  routeId: t,
  initialPathVariables: n,
  initialLocaleId: r
}) {
  M(() => {
    if (e) {
      return;
    }
    performance.mark(`framer-history-set-initial-state`);
    let i = f.location.hash ? f.location.hash.slice(1) : undefined;
    Rr({
      ...jr(),
      routeId: t,
      hash: i,
      pathVariables: n,
      localeId: r
    }, undefined, true);
  }, []);
}
function Hr(e, t, n) {
  let i = Er();
  let a = kr(`framer-route-change`);
  let {
    onHistoryTraversal: o,
    usesCustomScrollRestoration: s
  } = e;
  let l = s ? `manual` : `after-transition`;
  let u = r(undefined);
  let d = C(() => {
    u.current?.resolve();
    u.current = undefined;
  }, []);
  let p = C(async ({
    state: e
  }) => {
    if (!Ar(e)) {
      return;
    }
    let r = a({
      popstate: true
    });
    let s = Gt();
    r.promise.finally(s);
    if (Mr(Pr()) !== (Mr(e) ?? Mr(jr()))) {
      o();
    }
    Nr(e);
    let {
      routeId: c,
      hash: u,
      pathVariables: p,
      localeId: m
    } = e;
    let h = R(u) ? u : f.location.hash ? f.location.hash.slice(1) : undefined;
    let g = false;
    let _ = () => {
      g ||= (n(c, R(m) ? m : undefined, h, f.location.pathname + f.location.search + f.location.hash, B(p) ? p : undefined, true, r, false), true);
    };
    let v = l === `after-transition`;
    await Promise.resolve(i(t.current, c, _)).then(e => e?.updateCallbackDone).catch(_).finally(() => {
      if (!v) {
        d();
      }
    });
    await r.promise;
    if (v) {
      d();
    }
    await f.navigation?.transition?.finished.catch(k_);
    cy();
    Dr(f.location.href);
  }, [t, a, o, d, n, i, l]);
  let m = C(e => {
    if (e.navigationType !== `traverse` || !e.canIntercept) {
      return;
    }
    let t = e.destination?.getState();
    if (Ar(t)) {
      e.intercept({
        async handler() {
          await new Promise((e, t) => {
            u.current = {
              resolve: e,
              reject: t
            };
          });
          u.current = undefined;
        },
        scroll: l
      });
    }
  }, [l]);
  c(() => {
    f.addEventListener(`popstate`, p);
    if (uy) {
      f.navigation.addEventListener(`navigate`, m);
    }
    return () => {
      f.removeEventListener(`popstate`, p);
      if (uy) {
        f.navigation.removeEventListener(`navigate`, m);
      }
    };
  }, [p, m]);
}
async function Ur(e, t, n) {
  if (!e.path || !t) {
    return false;
  }
  let r = ar(tr(e.path, t), n.slug);
  if ((await fetch(r, {
    method: `HEAD`,
    redirect: `manual`
  })).type === `opaqueredirect`) {
    f.location.href = f.location.origin + r;
    return true;
  } else {
    return false;
  }
}
function Wr() {
  let e = On();
  return C(t => Gr({
    ...t,
    collectionUtils: e
  }), [e]);
}
async function Gr(e) {
  let t = await or(e);
  if (t) {
    try {
      localStorage.preferredLocale = e.nextLocale.code;
    } catch {}
    try {
      if (!R(t.path)) {
        throw Error(`Expected result.path to be a string`);
      }
      if (t.isMissingInLocale && (await Ur(e.route, t.pathVariables, e.nextLocale))) {
        return;
      }
    } catch {}
    return t;
  }
}
function Kr(e) {
  let t = r(Promise.resolve());
  let n = r();
  let i = C(r => {
    if (r.navigationType === `traverse` || !r.canIntercept) {
      return;
    }
    let i = n.current;
    i?.signal.addEventListener(`abort`, () => {
      i.abort(`user aborted`);
    });
    r.intercept({
      handler: () => t.current,
      scroll: e ? `manual` : `after-transition`
    });
  }, [e]);
  return C((e, r, a) => {
    if (!uy) {
      a?.();
      return;
    }
    t.current = e;
    n.current = r;
    f.navigation.addEventListener(`navigate`, i);
    a?.();
    e.finally(() => {
      if (t.current === e) {
        n.current = undefined;
        f.navigation.removeEventListener(`navigate`, i);
      }
    });
  }, [i]);
}
function qr(e) {
  let t = 0;
  let n = e.length;
  while (t < n && e[t] === `-`) {
    t++;
  }
  while (n > t && e[n - 1] === `-`) {
    n--;
  }
  return e.slice(t, n);
}
function Jr(e) {
  return qr(e.trim().toLowerCase().replace(dy, `-`));
}
function Yr({
  children: e,
  value: t
}) {
  return _(py.Provider, {
    value: t,
    children: e
  });
}
function Xr() {
  return w(py);
}
function Zr(e, t) {
  let n = d(() => ({
    inputs: t,
    result: e()
  }))[0];
  let i = r(true);
  let a = r(n);
  let o = i.current || t && a.current.inputs && Ft(t, a.current.inputs, false) ? a.current : {
    inputs: t,
    result: e()
  };
  c(() => {
    i.current = false;
    a.current = o;
  }, [o]);
  return o.result;
}
function Qr(e, t) {
  return Zr(() => e, t);
}
function $r() {
  return g.useContext(_y);
}
function ei() {
  return g.useContext(vy);
}
function ti() {
  return f.location.search;
}
function ni() {
  return ``;
}
function ri(e) {
  yy.add(e);
  f.addEventListener(`popstate`, e);
  return () => {
    yy.delete(e);
    f.removeEventListener(`popstate`, e);
  };
}
function ii() {
  for (let e of yy) {
    e();
  }
}
function ai({
  children: e,
  routerRenderKey: t,
  isNavigationCommitPending: n
}) {
  let a = Xr() === `preview`;
  let [o, s] = d(``);
  let c = r(t);
  my(() => {
    c.current = t;
  }, [t]);
  let l = ee(ri, ti, ni);
  let u = i(l);
  let p = t !== i(t);
  let h = a ? o : p ? l : u;
  let g = C(async e => {
    if (a) {
      m(() => {
        s(t => e(new URLSearchParams(t)).toString());
      });
      return;
    }
    let r = n();
    let i = t;
    await Uv({
      continueAfter: `paint`
    });
    if (r || n() || c.current !== i) {
      return;
    }
    let o = jr();
    if (!o) {
      return;
    }
    let l = new URL(f.location.href);
    let u = e(l.searchParams).toString();
    l.search = u;
    let d = o.queryParamBackAnchorSearch;
    let p = f.location.search.slice(1);
    let h = d === undefined && u !== p;
    let g = d !== undefined && u === d;
    let _ = {
      ...o,
      queryParamBackAnchorSearch: g ? undefined : d ?? (h ? p : undefined)
    };
    let v = l.toString();
    if (h || g) {
      Br(_, v);
    } else {
      Rr(_, v);
    }
    ii();
  }, [n, a, t]);
  let v = Zr(() => ({
    urlSearchParams: new URLSearchParams(h),
    replaceSearchParams: g
  }), [h, g]);
  return _(by.Provider, {
    value: v,
    children: e
  });
}
function oi(e, t) {
  if (!e.startsWith(`/`) || !t.startsWith(`/`)) {
    throw Error(`from/to paths are expected to be absolute`);
  }
  let [n] = si(e);
  let [r, i] = si(t);
  let a = ci(n, r);
  if (a === ``) {
    a = `.`;
  }
  if (!a.startsWith(`.`) && !a.startsWith(`/`)) {
    a = `./${a}`;
  }
  return `${a}/${i}`;
}
function si(e) {
  let t = e.lastIndexOf(`/`);
  return [e.substring(0, t + 1), e.substring(t + 1)];
}
function ci(e, t) {
  if (e === t || (e = `/${li(e)}`, t = `/${li(t)}`, e === t)) {
    return ``;
  }
  let n = e.length;
  let r = n - 1;
  let i = t.length - 1;
  let a = r < i ? r : i;
  let o = -1;
  let s = 0;
  for (; s < a; s++) {
    let n = Cy(e, 1 + s);
    if (n !== Cy(t, 1 + s)) {
      break;
    }
    if (n === Sy) {
      o = s;
    }
  }
  if (s === a) {
    if (i > a) {
      if (Cy(t, 1 + s) === Sy) {
        return Ty(t, 1 + s + 1);
      }
      if (s === 0) {
        return Ty(t, 1 + s);
      }
    } else if (r > a) {
      if (Cy(e, 1 + s) === Sy) {
        o = s;
      } else if (s === 0) {
        o = 0;
      }
    }
  }
  let c = ``;
  for (s = 1 + o + 1; s <= n; ++s) {
    if (s === n || Cy(e, s) === Sy) {
      c += c.length === 0 ? `..` : `/..`;
    }
  }
  return `${c}${Ty(t, 1 + o)}`;
}
function li(e) {
  let t = ``;
  let n = 0;
  let r = -1;
  let i = 0;
  let a = 0;
  for (let o = 0; o <= e.length; ++o) {
    if (o < e.length) {
      a = Cy(e, o);
    } else if (Oy(a)) {
      break;
    } else {
      a = Sy;
    }
    if (Oy(a)) {
      if (r !== o - 1 && i !== 1) {
        if (i === 2) {
          if (t.length < 2 || n !== 2 || Cy(t, t.length - 1) !== xy || Cy(t, t.length - 2) !== xy) {
            if (t.length > 2) {
              let e = wy(t, Dy);
              if (e === -1) {
                t = ``;
                n = 0;
              } else {
                t = Ty(t, 0, e);
                n = t.length - 1 - wy(t, Dy);
              }
              r = o;
              i = 0;
              continue;
            } else if (t.length !== 0) {
              t = ``;
              n = 0;
              r = o;
              i = 0;
              continue;
            }
          }
          if (Ey) {
            t += t.length > 0 ? `${Dy}..` : `..`;
            n = 2;
          }
        } else {
          if (t.length > 0) {
            t += `${Dy}${Ty(e, r + 1, o)}`;
          } else {
            t = Ty(e, r + 1, o);
          }
          n = o - r - 1;
        }
      }
      r = o;
      i = 0;
    } else if (a === xy && i !== -1) {
      ++i;
    } else {
      i = -1;
    }
  }
  return t;
}
function ui(e) {
  if (!e) {
    return ``;
  }
  let t;
  try {
    t = new URL(e);
  } catch {
    return ``;
  }
  if (t.pathname === `/` || f.location.origin !== t.origin) {
    return ``;
  } else if (t.pathname.endsWith(`/`)) {
    return t.pathname.slice(0, -1);
  } else {
    return t.pathname;
  }
}
function di(e, t, n) {
  let r = Wt(t, e);
  if (!r) {
    return;
  }
  let i = Object.assign({}, t?.elements, n);
  return r.replace(Jv, (e, t) => i[t] ?? e);
}
function fi(e, {
  currentRoutePath: t,
  currentRoutePathLocalized: n,
  currentPathVariables: r,
  hash: i,
  pathVariables: a,
  hashVariables: o,
  relative: s = true,
  preserveQueryParams: c,
  onlyHash: l = false,
  siteCanonicalURL: u,
  localeId: d,
  localeSlug: p
}) {
  let m = di(i, e, o);
  if (l) {
    return m ?? ``;
  }
  let h = t ?? `/`;
  if (n && d) {
    h = n[d] ?? h;
  }
  if (r) {
    h = h.replace(Jv, (e, t) => String(r[t] || e));
  }
  let g = (d ? e?.pathLocalized?.[d] : undefined) ?? e?.path ?? `/`;
  if (a) {
    g = g.replace(Jv, (e, t) => String(a[t] || e));
  }
  let _ = h === g && !!m;
  let v = !_ && a !== undefined && t !== undefined && e?.path !== undefined && t === e.path && h !== g;
  if (s) {
    if (ky.has(h) && f !== undefined) {
      let e = ui(u);
      g = oi(f.location.pathname, e + g);
    } else {
      g = oi(h, g);
    }
  } else {
    g = ar(g, p);
  }
  let y = _ || v;
  if (c || y) {
    g = nr(g, y);
  }
  if (m) {
    g = `${g}#${m}`;
  }
  return g;
}
function pi() {
  let e = new Event(`change`, {
    bubbles: true
  });
  e[Ay] = 1;
  return e;
}
function mi() {
  let e = new MouseEvent(`click`, {
    bubbles: true
  });
  e[Ay] = 1;
  return e;
}
function hi(e) {
  if (e instanceof HTMLInputElement && (e.type === `checkbox` || e.type === `radio`)) {
    return `checked`;
  } else {
    return `value`;
  }
}
function gi(e) {
  return Ay in e && e[Ay] === 1;
}
function _i(e) {
  return jy in e.nativeEvent && e.nativeEvent[jy] === 1;
}
function vi(e) {
  let t = r(false);
  let n = r(null);
  let i = ee(P_, I_, My);
  c(() => {
    if (!i) {
      return;
    }
    let r = n.current;
    if (t.current || !r) {
      return;
    }
    t.current = true;
    let a = hi(r);
    let o = r[a];
    if (o === e) {
      return;
    }
    if (r.type === `radio` && o === true) {
      r.checked = false;
      r.dispatchEvent(mi());
      return;
    }
    if (a === `checked`) {
      let e = mi();
      e[jy] = 1;
      r.dispatchEvent(e);
      r.dispatchEvent(mi());
      return;
    }
    if (r.nodeName === `SELECT`) {
      r.dispatchEvent(pi());
      return;
    }
    let s = Object.getOwnPropertyDescriptor(Object.getPrototypeOf(r), a)?.set;
    if (!s) {
      return;
    }
    s.call(r, ``);
    let c = pi();
    c[jy] = 1;
    r.dispatchEvent(c);
    queueMicrotask(() => {
      s.call(r, o);
      r.dispatchEvent(pi());
    });
  }, [i]);
  return n;
}
function yi() {
  if (!Ny) {
    return;
  }
  Fy = true;
  performance.mark(`framer-react-event-handling-start`);
  let e = {
    capture: true
  };
  let t = document.body;
  Ny.forEach(n => t.addEventListener(n, Py, e));
}
function bi() {
  c(() => {
    if (!Fy || !Ny) {
      return;
    }
    let e = {
      capture: true
    };
    let t = document.body;
    Ny.forEach(n => t.removeEventListener(n, Py, e));
    Ny = undefined;
    performance.mark(`framer-react-event-handling-end`);
  }, []);
  return null;
}
function xi(e) {
  let t = false;
  return function (...n) {
    if (!t) {
      t = true;
      return e.apply(this, n);
    }
  };
}
function Si(e, t, n) {
  try {
    performance.measure(e, t, n);
  } catch (t) {
    console.warn(`Could not measure ${e}`, t);
  }
}
function Ci() {
  tb = new eb();
  tb.render.markStart();
}
function wi() {
  p(() => {
    tb?.useInsertionEffects.markRouterStart();
  }, []);
  M(() => {
    tb?.useLayoutEffects.markRouterStart();
  }, []);
  c(() => {
    tb?.useEffects.markRouterStart();
  }, []);
}
function Ti() {
  p(() => {
    tb?.render.markEnd();
    tb?.useInsertionEffects.markStart();
  }, []);
  M(() => {
    tb?.useLayoutEffects.markStart();
    if (document.visibilityState !== `visible`) {
      nb = true;
      return;
    }
    Me.read(() => {
      tb?.browserRendering.requestAnimationFrame.markStart();
      tb?.unattributedHydrationOverhead.measure();
    });
  }, []);
  c(() => {
    tb?.useEffects.markStart();
    if (!tb?.browserRendering.hasStarted) {
      tb?.mutationEffects.measure();
      tb?.useEffects.markAreSynchronous();
    }
  }, []);
}
function Ei() {
  p(() => {
    tb?.useInsertionEffects.markEnd();
  }, []);
  M(() => {
    tb?.useLayoutEffects.markEnd();
    if (!nb && document.visibilityState === `visible`) {
      Me.read(() => {
        tb?.browserRendering.requestAnimationFrame.markEnd();
        Uv().then(() => {
          tb?.browserRendering.layoutStylePaint.markEnd();
        });
      });
    }
  }, []);
  c(() => {
    tb?.useEffects.markEnd();
  }, []);
}
function Di() {
  Ti();
  return null;
}
function Oi() {
  Ei();
  return null;
}
function ki(e, t) {
  let n = {
    style: t,
    "data-framer-root": ``
  };
  if (g.isValidElement(e)) {
    return g.cloneElement(e, n);
  } else {
    return _(e, {
      ...n
    });
  }
}
function Ai() {
  return ob;
}
function ji(e) {
  if (sb?.lastRoutes !== e) {
    let t = {};
    let n = {};
    let r = [];
    let i = {};
    let a = e;
    for (let r in e) {
      let i = e[r];
      V(i, `route must be defined`);
      let {
        path: a,
        pathLocalized: o
      } = i;
      if (a && (t[a] = {
        path: a,
        depth: Pi(a),
        routeId: r
      }, o)) {
        for (let e in o) {
          let t = o[e];
          V(t, `localizedPath must be defined`);
          let i = Pi(t);
          let a = n[e] ||= {};
          a[t] = {
            path: t,
            depth: i,
            routeId: r
          };
        }
      }
    }
    r = Object.values(t);
    r.sort(({
      depth: e
    }, {
      depth: t
    }) => t - e);
    for (let e in n) {
      let t = n[e];
      if (!t) {
        continue;
      }
      let r = Object.values(t);
      r.sort(({
        depth: e
      }, {
        depth: t
      }) => t - e);
      i[e] = r;
    }
    sb = {
      pathRoutes: t,
      pathRoutesLocalized: n,
      paths: r,
      pathsLocalized: i,
      lastRoutes: a
    };
  }
  return {
    pathRoutes: sb.pathRoutes,
    paths: sb.paths,
    pathRoutesLocalized: sb.pathRoutesLocalized,
    pathsLocalized: sb.pathsLocalized
  };
}
function Mi(e, t, n = true, r = Ai()) {
  return Ni(e, t, r, n);
}
function Ni(e, t, n, r = true) {
  let {
    pathRoutes: i,
    paths: a,
    pathRoutesLocalized: o,
    pathsLocalized: s
  } = ji(e);
  let c;
  let l;
  let u = false;
  if (n.length > 0) {
    let e = t.split(`/`).find(Boolean);
    if (e) {
      c = n.find(({
        slug: t
      }) => t === e);
      if (c) {
        l = c.id;
        t = t.substring(c.slug.length + 1);
        u = true;
      }
    }
    if (!l) {
      let e = n.find(({
        slug: e
      }) => e === ``);
      if (e) {
        l = e.id;
      }
    }
  }
  if (l && u) {
    let e = o[l];
    let n = e ? e[t] : undefined;
    if (n) {
      let e = Fi(t, n.path);
      if (e.isMatch) {
        return {
          routeId: n.routeId,
          localeId: l,
          pathVariables: e.pathVariables
        };
      }
    }
  }
  let d = i[t];
  if (d) {
    let e = Fi(t, d.path);
    if (e.isMatch) {
      return {
        routeId: d.routeId,
        localeId: l,
        pathVariables: e.pathVariables
      };
    }
  }
  if (l && u) {
    let e = s[l];
    if (e) {
      for (let {
        path: n,
        routeId: r
      } of e) {
        let e = Fi(t, n);
        if (e.isMatch) {
          return {
            routeId: r,
            localeId: l,
            pathVariables: e.pathVariables
          };
        }
      }
    }
  }
  for (let {
    path: e,
    routeId: n
  } of a) {
    let r = Fi(t, e);
    if (r.isMatch) {
      return {
        routeId: n,
        localeId: l,
        pathVariables: r.pathVariables
      };
    }
  }
  if (!r) {
    throw Error(`No exact match found for path`);
  }
  let f = i[`/`];
  if (f) {
    return {
      routeId: f.routeId,
      localeId: l
    };
  }
  let p = Object.keys(e)[0];
  if (!p) {
    throw Error(`Router should not have undefined routes`);
  }
  return {
    routeId: p,
    localeId: l
  };
}
function Pi(e) {
  let t = e.replace(/^\/|\/$/gu, ``);
  if (t === ``) {
    return 0;
  } else {
    return t.split(`/`).length;
  }
}
function Fi(e, t) {
  let n = [];
  let r = Ii(t).replace(Jv, (e, t) => {
    n.push(t);
    return `([^/]+)`;
  });
  let i = RegExp(`${r}$`);
  let a = e.match(i);
  if (!a) {
    return {
      isMatch: false
    };
  }
  if (a.length === 1) {
    return {
      isMatch: true
    };
  }
  let o = {};
  let s = a.slice(1);
  for (let e = 0; e < n.length; ++e) {
    let t = n[e];
    if (t === undefined) {
      continue;
    }
    let r = s[e];
    let i = o[t];
    if (i) {
      if (i !== r) {
        return {
          isMatch: false
        };
      }
      continue;
    }
    if (r === undefined) {
      throw Error(`Path variable values cannot be undefined`);
    }
    o[t] = r;
  }
  return {
    isMatch: true,
    pathVariables: o
  };
}
function Ii(e) {
  return e.replace(/[|\\{}()[\]^$+*?.]/gu, `\\$&`).replace(/-/gu, `\\x2d`);
}
function Li() {
  if (`PerformanceServerTiming` in f) {
    let e = performance.getEntriesByType(`navigation`)[0]?.serverTiming;
    if (!e || e.length === 0) {
      return new URLSearchParams();
    }
    let t = e.find(e => e.name === `abtests`);
    if (t) {
      return new URLSearchParams(t.description);
    } else {
      return new URLSearchParams();
    }
  }
  return new URLSearchParams();
}
function Ri(e, t, n) {
  let r = e[n];
  if (!r) {
    return;
  }
  let i = r.abTestingParentId ?? n;
  let a = e[i];
  if (!a) {
    return;
  }
  let {
    abTestingParentId: o,
    ...s
  } = r;
  let c = a.elements || r.elements ? {
    ...a.elements,
    ...r.elements
  } : undefined;
  e[i] = {
    ...s,
    includedLocales: a.includedLocales,
    elements: c,
    abTestingVariantId: n,
    abTestId: t
  };
}
function zi(e, t) {
  for (let [n, r] of t) {
    Ri(e, n, r);
  }
}
function Bi(e) {
  for (let t in e) {
    if (e[t]?.abTestingParentId) {
      delete e[t];
    }
  }
}
function Vi(e, t) {
  if (!e[t] || !e[t].abTestingParentId) {
    return;
  }
  let n = e[t].abTestingParentId;
  let r = e[n];
  let {
    abTestingParentId: i,
    ...a
  } = e[t];
  let o = r?.elements || a.elements ? {
    ...r?.elements,
    ...a.elements
  } : undefined;
  e[n] = {
    ...a,
    includedLocales: r?.includedLocales,
    elements: o,
    abTestingVariantId: t
  };
}
function Hi(e, t) {
  if (f === undefined) {
    return t;
  }
  let n = t;
  if (t) {
    Vi(e, t);
    let r = e[t]?.abTestingParentId;
    if (r) {
      n = r;
    }
  }
  zi(e, Li());
  Bi(e);
  return n;
}
function Ui(e) {
  c(() => {
    if (e.robots) {
      let t = document.querySelector(`meta[name="robots"]`);
      if (t) {
        t.setAttribute(`content`, e.robots);
      } else {
        t = document.createElement(`meta`);
        t.setAttribute(`name`, `robots`);
        t.setAttribute(`content`, e.robots);
        document.head.appendChild(t);
      }
    }
  }, [e.robots]);
  p(() => {
    document.title = e.title || ``;
    if (e.viewport) {
      document.querySelector(`meta[name="viewport"]`)?.setAttribute(`content`, e.viewport);
    }
  }, [e.title, e.viewport]);
}
function Wi(e, ...t) {
  if (!cb.has(e)) {
    cb.add(e);
    console.warn(e, ...t);
  }
}
function Gi(e, t, n) {
  Wi(`Deprecation warning: ${e} will be removed in version ${t}${n ? `, use ${n} instead` : ``}.`);
}
function Ki(e) {
  return typeof e == `object` && !!e && db in e && e[db] instanceof Function && fb in e && e[fb] instanceof Function;
}
function qi(e, t) {
  return {
    interpolate(e, n) {
      let r = e.get();
      let i = n.get();
      let a = ub(r);
      return e => {
        let n = t.interpolate(r, i)(e);
        a.set(n);
        return a;
      };
    },
    difference(e, n) {
      let r = e.get();
      return t.difference(r, n.get());
    }
  };
}
function Ji(e, t) {
  let n = 10 ** Math.round(Math.abs(t));
  return Math.round(e * n) / n;
}
function Yi(e, t) {
  if (t === 0) {
    return Math.round(e);
  } else {
    t -= t | 0;
    if (t < 0) {
      t = 1 - t;
    }
    return Math.round(e - t) + t;
  }
}
function Xi(e) {
  return Math.round(e * 2) / 2;
}
function Zi(e, t) {
  return {
    x: e,
    y: t
  };
}
function Qi(e, t, n, r = false) {
  let [i, a] = t;
  let [o, s] = n;
  let c = a - i;
  if (c === 0) {
    return (s + o) / 2;
  }
  let l = s - o;
  if (l === 0) {
    return o;
  }
  let u = o + (e - i) / c * l;
  if (r === true) {
    if (o < s) {
      if (u < o) {
        return o;
      }
      if (u > s) {
        return s;
      }
    } else {
      if (u > o) {
        return o;
      }
      if (u < s) {
        return s;
      }
    }
  }
  return u;
}
function $i(e) {
  return !Number.isNaN(e) && Number.isFinite(e);
}
function ea(e) {
  let t = ta(e);
  if (t === undefined) {
    return 0;
  } else if (e.includes(`%`)) {
    return t / 100;
  } else {
    return t;
  }
}
function ta(e) {
  let t = /\d?\.?\d+/u.exec(e);
  if (t) {
    return Number(t[0]);
  } else {
    return undefined;
  }
}
function na(e, t, n) {
  hb.rgb_r = e / 255;
  hb.rgb_g = t / 255;
  hb.rgb_b = n / 255;
  hb.rgbToHsluv();
  return {
    h: hb.hsluv_h,
    s: hb.hsluv_s,
    l: hb.hsluv_l
  };
}
function ra(e, t, n, r = 1) {
  hb.hsluv_h = e;
  hb.hsluv_s = t;
  hb.hsluv_l = n;
  hb.hsluvToRgb();
  return {
    r: hb.rgb_r * 255,
    g: hb.rgb_g * 255,
    b: hb.rgb_b * 255,
    a: r
  };
}
function ia(e, t, n, r) {
  let i = Math.round(e);
  let a = Math.round(t * 100);
  let o = Math.round(n * 100);
  if (r === undefined || r === 1) {
    return `hsv(${i}, ${a}%, ${o}%)`;
  } else {
    return `hsva(${i}, ${a}%, ${o}%, ${r})`;
  }
}
function aa(e, t, n) {
  return {
    r: $i(e) ? fa(e, 255) * 255 : 0,
    g: $i(t) ? fa(t, 255) * 255 : 0,
    b: $i(n) ? fa(n, 255) * 255 : 0
  };
}
function oa(e, t, n, r) {
  let i = [ha(Math.round(e).toString(16)), ha(Math.round(t).toString(16)), ha(Math.round(n).toString(16))];
  if (r && i[0].charAt(0) === i[0].charAt(1) && i[1].charAt(0) === i[1].charAt(1) && i[2].charAt(0) === i[2].charAt(1)) {
    return i[0].charAt(0) + i[1].charAt(0) + i[2].charAt(0);
  } else {
    return i.join(``);
  }
}
function sa(e, t, n) {
  let r;
  let i;
  let a = fa(e, 255);
  let o = fa(t, 255);
  let s = fa(n, 255);
  let c = Math.max(a, o, s);
  let l = Math.min(a, o, s);
  let u = i = r = (c + l) / 2;
  if (c === l) {
    u = i = 0;
  } else {
    let e = c - l;
    i = r > 0.5 ? e / (2 - c - l) : e / (c + l);
    switch (c) {
      case a:
        u = (o - s) / e + (o < s ? 6 : 0);
        break;
      case o:
        u = (s - a) / e + 2;
        break;
      case s:
        u = (a - o) / e + 4;
        break;
    }
    u /= 6;
  }
  return {
    h: u * 360,
    s: i,
    l: r
  };
}
function ca(e, t, n) {
  if (n < 0) {
    n += 1;
  }
  if (n > 1) {
    --n;
  }
  if (n < 1 / 6) {
    return e + (t - e) * 6 * n;
  } else if (n < 1 / 2) {
    return t;
  } else if (n < 2 / 3) {
    return e + (t - e) * (2 / 3 - n) * 6;
  } else {
    return e;
  }
}
function la(e, t, n) {
  let r;
  let i;
  let a;
  e = fa(e, 360);
  t = fa(t * 100, 100);
  n = fa(n * 100, 100);
  if (t === 0) {
    r = i = a = n;
  } else {
    let o = n < 0.5 ? n * (1 + t) : n + t - n * t;
    let s = n * 2 - o;
    r = ca(s, o, e + 1 / 3);
    i = ca(s, o, e);
    a = ca(s, o, e - 1 / 3);
  }
  return {
    r: r * 255,
    g: i * 255,
    b: a * 255
  };
}
function ua(e, t, n) {
  e = fa(e, 255);
  t = fa(t, 255);
  n = fa(n, 255);
  let r = Math.max(e, t, n);
  let i = Math.min(e, t, n);
  let a = r - i;
  let o = 0;
  let s = r === 0 ? 0 : a / r;
  let c = r;
  if (r === i) {
    o = 0;
  } else {
    switch (r) {
      case e:
        o = (t - n) / a + (t < n ? 6 : 0);
        break;
      case t:
        o = (n - e) / a + 2;
        break;
      case n:
        o = (e - t) / a + 4;
        break;
    }
    o /= 6;
  }
  return {
    h: o,
    s,
    v: c
  };
}
function da(e, t, n) {
  e = fa(e, 360) * 6;
  t = fa(t * 100, 100);
  n = fa(n * 100, 100);
  let r = Math.floor(e);
  let i = e - r;
  let a = n * (1 - t);
  let o = n * (1 - i * t);
  let s = n * (1 - (1 - i) * t);
  let c = r % 6;
  let l = [n, o, a, a, s, n][c];
  let u = [s, n, n, o, a, a][c];
  let d = [a, a, s, n, n, o][c];
  return {
    r: l * 255,
    g: u * 255,
    b: d * 255
  };
}
function fa(e, t) {
  let n;
  let r;
  n = typeof t == `string` ? parseFloat(t) : t;
  if (typeof e == `string`) {
    if (pa(e)) {
      e = `100%`;
    }
    let t = ma(e);
    r = Math.min(n, Math.max(0, parseFloat(e)));
    if (t) {
      r = Math.floor(r * n) / 100;
    }
  } else {
    r = e;
  }
  if (Math.abs(r - n) < 0.000001) {
    return 1;
  } else {
    return r % n / n;
  }
}
function pa(e) {
  return typeof e == `string` && e.includes(`.`) && parseFloat(e) === 1;
}
function ma(e) {
  return typeof e == `string` && e.includes(`%`);
}
function ha(e) {
  if (e.length === 1) {
    return `0${e}`;
  } else {
    return `${e}`;
  }
}
function ga(e) {
  if (e.includes(`gradient(`) || e.includes(`var(`)) {
    return false;
  }
  let t = e.replace(/^[\s,#]+/u, ``).trimEnd().toLowerCase();
  let n = mb[t];
  if (n) {
    t = n;
  }
  if (t === `transparent`) {
    return {
      r: 0,
      g: 0,
      b: 0,
      a: 0,
      format: `name`
    };
  }
  let r;
  if (r = gb.rgb.exec(t)) {
    return {
      r: parseInt(r[1] ?? ``),
      g: parseInt(r[2] ?? ``),
      b: parseInt(r[3] ?? ``),
      a: 1,
      format: `rgb`
    };
  } else if (r = gb.rgba.exec(t)) {
    return {
      r: parseInt(r[1] ?? ``),
      g: parseInt(r[2] ?? ``),
      b: parseInt(r[3] ?? ``),
      a: parseFloat(r[4] ?? ``),
      format: `rgb`
    };
  } else if (r = gb.hsl.exec(t)) {
    return {
      h: parseInt(r[1] ?? ``),
      s: ea(r[2] ?? ``),
      l: ea(r[3] ?? ``),
      a: 1,
      format: `hsl`
    };
  } else if (r = gb.hsla.exec(t)) {
    return {
      h: parseInt(r[1] ?? ``),
      s: ea(r[2] ?? ``),
      l: ea(r[3] ?? ``),
      a: parseFloat(r[4] ?? ``),
      format: `hsl`
    };
  } else if (r = gb.hsv.exec(t)) {
    return {
      h: parseInt(r[1] ?? ``),
      s: ea(r[2] ?? ``),
      v: ea(r[3] ?? ``),
      a: 1,
      format: `hsv`
    };
  } else if (r = gb.hsva.exec(t)) {
    return {
      h: parseInt(r[1] ?? ``),
      s: ea(r[2] ?? ``),
      v: ea(r[3] ?? ``),
      a: parseFloat(r[4] ?? ``),
      format: `hsv`
    };
  } else if (r = gb.hex8.exec(t)) {
    return {
      r: _a(r[1] ?? ``),
      g: _a(r[2] ?? ``),
      b: _a(r[3] ?? ``),
      a: va(r[4] ?? ``),
      format: n ? `name` : `hex`
    };
  } else if (r = gb.hex6.exec(t)) {
    return {
      r: _a(r[1] ?? ``),
      g: _a(r[2] ?? ``),
      b: _a(r[3] ?? ``),
      a: 1,
      format: n ? `name` : `hex`
    };
  } else if (r = gb.hex4.exec(t)) {
    return {
      r: _a(`${r[1]}${r[1]}`),
      g: _a(`${r[2]}${r[2]}`),
      b: _a(`${r[3]}${r[3]}`),
      a: va(`${r[4]}${r[4]}`),
      format: n ? `name` : `hex`
    };
  } else if (r = gb.hex3.exec(t)) {
    return {
      r: _a(`${r[1]}${r[1]}`),
      g: _a(`${r[2]}${r[2]}`),
      b: _a(`${r[3]}${r[3]}`),
      a: 1,
      format: n ? `name` : `hex`
    };
  } else {
    return false;
  }
}
function _a(e) {
  return parseInt(e, 16);
}
function va(e) {
  return _a(e) / 255;
}
function ya(e) {
  let t = _b.exec(e);
  if (!t) {
    return null;
  }
  let {
    r: n = `0`,
    g: r = `0`,
    b: i = `0`,
    a
  } = t.groups ?? {};
  return {
    r: parseFloat(n),
    g: parseFloat(r),
    b: parseFloat(i),
    a: a ? parseFloat(a) : 1
  };
}
function ba(e = 0) {
  let t = Math.abs(e);
  if (t <= 0.04045) {
    return e / 12.92;
  } else {
    return (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
  }
}
function xa({
  r: e,
  g: t,
  b: n,
  a: r
}) {
  return {
    r: ba(e),
    g: ba(t),
    b: ba(n),
    a: r
  };
}
function Sa(e = 0) {
  let t = Math.abs(e);
  if (t > 0.0031308) {
    return (Math.sign(e) || 1) * (t ** (1 / 2.4) * 1.055 - 0.055);
  } else {
    return e * 12.92;
  }
}
function Ca({
  r: e,
  g: t,
  b: n,
  a: r
}) {
  return {
    r: Sa(e),
    g: Sa(t),
    b: Sa(n),
    a: r
  };
}
function wa({
  r: e,
  g: t,
  b: n,
  a: r
}) {
  let i = Math.max(e, t, n);
  let a = Math.min(e, t, n);
  let o = {
    h: 0,
    s: i === 0 ? 0 : 1 - a / i,
    v: i,
    a: r
  };
  if (i - a !== 0) {
    o.h = (i === e ? (t - n) / (i - a) + (t < n ? 6 : 0) : i === t ? (n - e) / (i - a) + 2 : (e - t) / (i - a) + 4) * 60;
  }
  return o;
}
function Ta(e) {
  if ((e %= 360) < 0) {
    return e + 360;
  } else {
    return e;
  }
}
function Ea({
  h: e = 0,
  s: t = 0,
  v: n = 0,
  a: r = 1
}) {
  let i = Ta(e);
  let a = Math.abs(i / 60 % 2 - 1);
  switch (Math.floor(i / 60)) {
    case 0:
      return {
        r: n,
        g: n * (1 - t * a),
        b: n * (1 - t),
        a: r
      };
    case 1:
      return {
        r: n * (1 - t * a),
        g: n,
        b: n * (1 - t),
        a: r
      };
    case 2:
      return {
        r: n * (1 - t),
        g: n,
        b: n * (1 - t * a),
        a: r
      };
    case 3:
      return {
        r: n * (1 - t),
        g: n * (1 - t * a),
        b: n,
        a: r
      };
    case 4:
      return {
        r: n * (1 - t * a),
        g: n * (1 - t),
        b: n,
        a: r
      };
    case 5:
      return {
        r: n,
        g: n * (1 - t),
        b: n * (1 - t * a),
        a: r
      };
    default:
      return {
        r: n * (1 - t),
        g: n * (1 - t),
        b: n * (1 - t),
        a: r
      };
  }
}
function Da(e) {
  return xb(bb(e));
}
function Oa(e) {
  return yb(vb(e));
}
function ka(e, t, n, r = 1) {
  let i;
  if (typeof e == `number` && !Number.isNaN(e) && typeof t == `number` && !Number.isNaN(t) && typeof n == `number` && !Number.isNaN(n)) {
    i = Ma({
      r: e,
      g: t,
      b: n,
      a: r
    });
  } else if (typeof e == `string`) {
    i = Aa(e);
  } else if (typeof e == `object`) {
    i = e.hasOwnProperty(`r`) && e.hasOwnProperty(`g`) && e.hasOwnProperty(`b`) ? Ma(e) : Na(e);
  }
  return i;
}
function Aa(e) {
  let t = ga(e);
  if (t) {
    if (t.format === `hsl`) {
      return Na(t);
    } else if (t.format === `hsv`) {
      return ja(t);
    } else {
      return Ma(t);
    }
  }
}
function ja(e) {
  let t = da(e.h, e.s, e.v);
  return {
    ...sa(t.r, t.g, t.b),
    ...t,
    format: `rgb`,
    a: e.a === undefined ? 1 : Pa(e.a)
  };
}
function Ma(e) {
  let t = aa(e.r, e.g, e.b);
  return {
    ...sa(t.r, t.g, t.b),
    ...t,
    format: `rgb`,
    a: e.a === undefined ? 1 : Pa(e.a)
  };
}
function Na(e) {
  let t;
  let n;
  let r;
  let i = {
    r: 0,
    g: 0,
    b: 0
  };
  let a = {
    h: 0,
    s: 0,
    l: 0
  };
  t = $i(e.h) ? e.h : 0;
  t = (t + 360) % 360;
  n = $i(e.s) ? e.s : 1;
  if (typeof e.s == `string`) {
    n = ta(e.s);
  }
  r = $i(e.l) ? e.l : 0.5;
  if (typeof e.l == `string`) {
    r = ta(e.l);
  }
  i = la(t, n, r);
  a = {
    h: t,
    s: n,
    l: r
  };
  return {
    ...i,
    ...a,
    a: e.a === undefined ? 1 : e.a,
    format: `hsl`
  };
}
function Pa(e) {
  e = parseFloat(e);
  if (e < 0) {
    e = 0;
  }
  if (Number.isNaN(e) || e > 1) {
    e = 1;
  }
  return e;
}
function Fa() {
  return K.location.origin === `https://screenshot.framer.invalid`;
}
function Ia({
  children: e
}) {
  if (w(Fb).top) {
    return _(O, {
      children: e
    });
  }
  let t = r({
    byId: {},
    byName: {},
    byLastId: {},
    byPossibleId: {},
    byLastName: {},
    byLayoutId: {},
    count: {
      byId: {},
      byName: {}
    }
  });
  let n = r({
    byId: {},
    byName: {},
    byLastId: {},
    byPossibleId: {},
    byLastName: {},
    byLayoutId: {}
  });
  let i = r(new Set()).current;
  let a = r({
    getLayoutId: C(({
      id: e,
      name: r,
      duplicatedFrom: a
    }) => {
      if (!e) {
        return null;
      }
      let o = r ? `byName` : `byId`;
      let s = t.current[o][e];
      if (s) {
        return s;
      }
      let c = r || e;
      if (!a && !i.has(c) && (!t.current.byLayoutId[c] || t.current.byLayoutId[c] === c)) {
        if (t.current.count[o][c] === undefined) {
          t.current.count[o][c] = 0;
          t.current.byLayoutId[c] = c;
          n.current[o][e] = c;
        }
        i.add(c);
        return c;
      }
      let l;
      if (a?.length) {
        for (let s = a.length - 1; s >= 0; s--) {
          let c = a[s];
          V(!!c, `duplicatedId must be defined`);
          let u = t.current[o][c];
          let d = t.current.byLastId[c];
          if (d && !l) {
            let e = t.current.byLayoutId[d];
            let n = !e || e === r;
            if (d && !i.has(d) && (!r || n)) {
              l = [d, c];
            }
          }
          let f = u ? t.current.byLayoutId[u] : undefined;
          let p = !f || f === r;
          if (u && !i.has(u) && (!r || p)) {
            n.current[o][e] = u;
            n.current.byLastId[c] = u;
            i.add(u);
            return u;
          }
        }
      }
      let u = t.current.byLastId[e];
      if (u && !i.has(u)) {
        i.add(u);
        n.current.byId[e] = u;
        return u;
      }
      if (l) {
        let [t, r] = l;
        n.current[o][e] = t;
        n.current.byLastId[r] = t;
        i.add(t);
        return t;
      }
      let d = t.current.byPossibleId[e];
      if (d && !i.has(d)) {
        i.add(d);
        n.current.byId[e] = d;
        return d;
      }
      let f = a?.[0];
      let p = r || f || e;
      let {
        layoutId: m,
        value: h
      } = La(p, (t.current.count[o][p] ?? -1) + 1, i);
      t.current.count[o][p] = h;
      n.current[o][e] = m;
      if (a?.length && !r) {
        let e = a[a.length - 1];
        if (e) {
          n.current.byLastId[e] = m;
        }
        if (a.length > 1) {
          for (let e = 0; e < a.length - 1; e++) {
            let t = a[e];
            if (t !== undefined) {
              n.current.byPossibleId[t] ||= m;
            }
          }
        }
      }
      n.current.byLayoutId[m] = c;
      i.add(m);
      return m;
    }, []),
    persistLayoutIdCache: C(() => {
      t.current = {
        byId: {
          ...t.current.byId,
          ...n.current.byId
        },
        byLastId: {
          ...t.current.byLastId,
          ...n.current.byLastId
        },
        byPossibleId: {
          ...t.current.byPossibleId,
          ...n.current.byPossibleId
        },
        byName: {
          ...t.current.byName,
          ...n.current.byName
        },
        byLastName: {
          ...t.current.byLastName,
          ...n.current.byLastName
        },
        byLayoutId: {
          ...t.current.byLayoutId,
          ...n.current.byLayoutId
        },
        count: {
          ...t.current.count,
          byName: {}
        }
      };
      n.current = {
        byId: {},
        byName: {},
        byLastId: {},
        byPossibleId: {},
        byLastName: {},
        byLayoutId: {}
      };
      i.clear();
    }, []),
    top: true,
    enabled: true
  }).current;
  return _(Fb.Provider, {
    value: a,
    children: e
  });
}
function La(e, t, n) {
  let r = t;
  let i = r ? `${e}-${r}` : e;
  while (n.has(i)) {
    r++;
    i = `${e}-${r}`;
  }
  return {
    layoutId: i,
    value: r
  };
}
function Ra({
  enabled: e = true,
  ...n
}) {
  let r = w(Fb);
  let i = t(() => ({
    ...r,
    enabled: e
  }), [e]);
  return _(Fb.Provider, {
    ...n,
    value: i
  });
}
function za(e) {
  let t = r(null);
  if (t.current === null) {
    t.current = e();
  }
  return t.current;
}
function Ba(e) {
  let {
    error: t,
    file: n
  } = e;
  let r = n ? `Error in ${Va(n)}` : `Error`;
  let i = t instanceof Error ? t.message : `${t}`;
  return T(`div`, {
    style: Lb,
    children: [_(`div`, {
      className: `text`,
      style: zb,
      children: r
    }), i && _(`div`, {
      className: `text`,
      style: Bb,
      children: i
    })]
  });
}
function Va(e) {
  if (e.startsWith(`./`)) {
    return e.replace(`./`, ``);
  } else {
    return e;
  }
}
function U(e) {
  return Number.isFinite(e);
}
function Ha(e) {
  return !e || !Object.keys(e).length && e.constructor === Object;
}
function Ua(e) {
  return typeof e != `string` && typeof e != `number`;
}
function Wa(e) {
  return e != null && typeof e != `boolean` && !Ha(e);
}
function Ga(e) {
  return Math.PI / 180 * e;
}
function Ka(e) {
  if (ct(e)) {
    return false;
  } else {
    return e === 2 || e === 5;
  }
}
function qa(e) {
  if (typeof e == `string`) {
    let t = e.trim();
    if (t === `auto`) {
      return 2;
    }
    if (t.endsWith(`fr`)) {
      return 3;
    }
    if (t.endsWith(`%`)) {
      return 1;
    }
    if (t.endsWith(`vw`) || t.endsWith(`vh`)) {
      return 4;
    }
  }
  return 0;
}
function Ja(e, t, n, r) {
  if (typeof t == `string`) {
    if (t.endsWith(`%`) && n) {
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return parseFloat(t) / 100 * n.width;
        case `maxHeight`:
        case `minHeight`:
          return parseFloat(t) / 100 * n.height;
        default:
          break;
      }
    }
    if (t.endsWith(`vh`)) {
      if (!r) {
        return Ya(e);
      }
      switch (e) {
        case `maxWidth`:
        case `minWidth`:
          return parseFloat(t) / 100 * r.width;
        case `maxHeight`:
        case `minHeight`:
          return parseFloat(t) / 100 * r.height;
        default:
          break;
      }
    }
    return parseFloat(t);
  }
  return t;
}
function Ya(e) {
  switch (e) {
    case `minWidth`:
    case `minHeight`:
      return -Infinity;
    case `maxWidth`:
    case `maxHeight`:
      return Infinity;
    default:
      H(e, `unknown constraint key`);
  }
}
function Xa(e, t, n, r) {
  if (t.minHeight) {
    e = Math.max(Ja(`minHeight`, t.minHeight, n, r), e);
  }
  if (t.maxHeight) {
    e = Math.min(Ja(`maxHeight`, t.maxHeight, n, r), e);
  }
  return e;
}
function Za(e, t, n, r) {
  if (t.minWidth) {
    e = Math.max(Ja(`minWidth`, t.minWidth, n, r), e);
  }
  if (t.maxWidth) {
    e = Math.min(Ja(`maxWidth`, t.maxWidth, n, r), e);
  }
  return e;
}
function Qa(e, t, n, r, i) {
  let a = Za(U(e) ? e : Gb, n, r, i);
  let o = Xa(U(t) ? t : Kb, n, r, i);
  if (U(n.aspectRatio) && n.aspectRatio > 0) {
    if (U(n.left) && U(n.right)) {
      o = a / n.aspectRatio;
    } else if (U(n.top) && U(n.bottom) || n.widthType === 0) {
      a = o * n.aspectRatio;
    } else {
      o = a / n.aspectRatio;
    }
  }
  return {
    width: a,
    height: o
  };
}
function $a(e, t) {
  if (!U(e) || !U(t)) {
    return null;
  } else {
    return e + t;
  }
}
function eo(e) {
  return typeof e.right == `string` || typeof e.bottom == `string` || typeof e.left == `string` && (!e.center || e.center === `y`) || typeof e.top == `string` && (!e.center || e.center === `x`);
}
function to(e) {
  if (!e._constraints || eo(e)) {
    return false;
  } else {
    return e._constraints.enabled;
  }
}
function no(e) {
  let {
    size: t
  } = e;
  let {
    width: n,
    height: r
  } = e;
  if (U(t)) {
    if (n === undefined) {
      n = t;
    }
    if (r === undefined) {
      r = t;
    }
  }
  if (U(n) && U(r)) {
    return {
      width: n,
      height: r
    };
  } else {
    return null;
  }
}
function ro(e) {
  let t = no(e);
  if (t === null) {
    return null;
  }
  let {
    left: n,
    top: r
  } = e;
  if (U(n) && U(r)) {
    return {
      x: n,
      y: r,
      ...t
    };
  } else {
    return null;
  }
}
function io(e, t, n = true) {
  if (e.positionFixed || e.positionAbsolute) {
    return null;
  }
  let r = t === 1 || t === 2;
  if (!to(e) || r) {
    return ro(e);
  }
  let i = ao(e);
  let a = oo(t);
  let o = a ? {
    sizing: a,
    positioning: a,
    viewport: null
  } : null;
  return Wb.toRect(i, o, null, n, null);
}
function ao(e) {
  let {
    left: t,
    right: n,
    top: r,
    bottom: i,
    center: a,
    _constraints: o,
    size: s
  } = e;
  let {
    width: c,
    height: l
  } = e;
  if (c === undefined) {
    c = s;
  }
  if (l === undefined) {
    l = s;
  }
  let {
    aspectRatio: u,
    autoSize: d
  } = o;
  let f = Ub.quickfix({
    left: U(t),
    right: U(n),
    top: U(r),
    bottom: U(i),
    widthType: qa(c),
    heightType: qa(l),
    aspectRatio: u || null,
    fixedSize: d === true
  });
  let p = null;
  let m = null;
  let h = 0;
  let g = 0;
  if (f.widthType !== 0 && typeof c == `string`) {
    let e = parseFloat(c);
    if (c.endsWith(`fr`)) {
      h = 3;
      p = e;
    } else if (c === `auto`) {
      h = 2;
    } else {
      h = 1;
      p = e / 100;
    }
  } else if (c !== undefined && typeof c != `string`) {
    p = c;
  }
  if (f.heightType !== 0 && typeof l == `string`) {
    let e = parseFloat(l);
    if (l.endsWith(`fr`)) {
      g = 3;
      m = e;
    } else if (l === `auto`) {
      g = 2;
    } else {
      g = 1;
      m = parseFloat(l) / 100;
    }
  } else if (l !== undefined && typeof l != `string`) {
    m = l;
  }
  let _ = 0.5;
  let v = 0.5;
  if (a === true || a === `x`) {
    f.left = false;
    if (typeof t == `string`) {
      _ = parseFloat(t) / 100;
    }
  }
  if (a === true || a === `y`) {
    f.top = false;
    if (typeof r == `string`) {
      v = parseFloat(r) / 100;
    }
  }
  return {
    left: f.left ? t : null,
    right: f.right ? n : null,
    top: f.top ? r : null,
    bottom: f.bottom ? i : null,
    widthType: h,
    heightType: g,
    width: p,
    height: m,
    aspectRatio: f.aspectRatio || null,
    centerAnchorX: _,
    centerAnchorY: v,
    minHeight: e.minHeight,
    maxHeight: e.maxHeight,
    minWidth: e.minWidth,
    maxWidth: e.maxWidth
  };
}
function oo(e) {
  if (e === 0 || e === 1 || e === 2) {
    return null;
  } else {
    return e;
  }
}
function so() {
  return g.useContext(qb).parentSize;
}
function co(e) {
  return typeof e == `object`;
}
function lo(e) {
  if (co(e)) {
    return e.width;
  } else {
    return e;
  }
}
function uo(e) {
  if (co(e)) {
    return e.height;
  } else {
    return e;
  }
}
function fo(e, t) {
  return _(Jb, {
    parentSize: t,
    children: e
  });
}
function po(e) {
  return io(e, so(), true);
}
function mo({
  width: e,
  height: t
}) {
  return e === `auto` || e === `min-content` || t === `auto` || t === `min-content`;
}
function ho(e) {
  let t = false;
  let n;
  return {
    get value() {
      t ||= (n = e(), true);
      return n;
    }
  };
}
function go(e, t, n = Zb) {
  if (!!e && !n.has(e) && !(typeof document > `u`)) {
    n.add(e);
    if (!t) {
      if (!Qb) {
        let e = document.createElement(`style`);
        e.setAttribute(`type`, `text/css`);
        e.setAttribute(`data-framer-css`, `true`);
        if (!document.head) {
          console.warn(`not injecting CSS: the document is missing a <head> element`);
          return;
        }
        document.head.appendChild(e);
        if (e.sheet) {
          Qb = e.sheet;
        } else {
          console.warn(`not injecting CSS: injected <style> element does not have a sheet`, e);
          return;
        }
      }
      t = Qb;
    }
    try {
      t.insertRule(e, t.cssRules.length);
    } catch {}
  }
}
function _o() {
  if (Fa()) {
    return J.preview;
  } else {
    return J.current();
  }
}
function vo(e) {
  if (typeof e == `number`) {
    return e;
  } else if (e.startsWith(`--`)) {
    return Z.variable(e);
  } else if (e === ``) {
    return `""`;
  } else {
    return e;
  }
}
function yo(e) {
  return e !== hx && e !== gx;
}
function bo(e) {
  for (let t in e) {
    if (yo(t) && e?.[t] === true) {
      return true;
    }
  }
  return false;
}
function xo(e, t, n, r, i) {
  let a = g.useRef(null);
  let o = g.useCallback(e => {
    if (t && a.current !== false) {
      a.current = false;
      e.currentTarget.setCustomValidity(` `);
      e.currentTarget.reportValidity();
      t(e);
    }
  }, [t]);
  let s = g.useCallback(r => {
    n?.(r);
    if (!t && !e) {
      return;
    }
    let i = r.target.validity;
    if (a.current === false && !bo(i)) {
      r.currentTarget.setCustomValidity(``);
      r.target.reportValidity();
      a.current = true;
      e?.();
    }
  }, [t, e, n]);
  let c = g.useCallback(e => {
    if (!t) {
      r?.(e);
      return;
    }
    if (a.current === false) {
      return;
    }
    let n = e.currentTarget.validity;
    if (bo(n)) {
      o(e);
      return;
    }
    r?.(e);
  }, [o, r, t]);
  return g.useMemo(() => ({
    onInvalid: o,
    onChange: s,
    onBlur: c,
    onFocus: i
  }), [o, s, c, i]);
}
function So(e, t, n) {
  let r = e + Math.max(t, 1) - 1;
  switch (n) {
    case `decimal`:
      return Co(r);
    case `lower-alpha`:
    case `upper-alpha`:
    case `lower-latin`:
    case `upper-latin`:
      return wo(r);
    case `lower-roman`:
    case `upper-roman`:
      return Eo(r);
    default:
      return Co(r);
  }
}
function Co(e) {
  return String(e).length;
}
function wo(e) {
  let t = 1;
  while (To(t) < e) {
    t++;
  }
  return t;
}
function To(e) {
  let t = 0;
  for (let n = 0; n < e; n++) {
    t += 26 ** (n + 1);
  }
  return t;
}
function Eo(e) {
  let t = 0;
  for (let n of wx) {
    if (e < n) {
      return t;
    }
    t++;
  }
  let n = Math.floor((e - 888) / 1000);
  if (n >= 1) {
    return Math.max(t, n + 12);
  } else {
    return t;
  }
}
function Do(e, t) {
  return Z.variable(...e.flatMap(e => [`${e}-rgb`, e]), t);
}
function Oo(e, t) {
  return `${e} > ${t}, ${e} > .ssr-variant > ${t}`;
}
function ko() {
  if (J.current() === J.preview) {
    return Ux.value;
  } else {
    return Hx.value;
  }
}
function Ao(e) {
  return nx(e, ko, `framer-lib-combinedCSSRules`);
}
function jo(e) {
  return B(e) || it(e);
}
function Mo(e) {
  return !!e && Wx in e && e[Wx] === true;
}
function No(e) {
  try {
    switch (e.type) {
      case `string`:
      case `collectionreference`:
      case `color`:
      case `date`:
      case `link`:
      case `boxshadow`:
      case `padding`:
      case `borderradius`:
      case `gap`:
        if (R(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `boolean`:
        if (at(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `enum`:
        if (ct(e.defaultValue)) {
          return undefined;
        } else if (e.options.includes(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `fusednumber`:
      case `number`:
        if (z(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `transition`:
        if (B(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `border`:
        if (B(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `font`:
      case `location`:
        if (B(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `linkrelvalues`:
        if (ot(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `multicollectionreference`:
        if (ot(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `object`:
        {
          let t = B(e.defaultValue) ? e.defaultValue : {};
          if (B(e.controls)) {
            Po(t, e.controls);
          }
          return t;
        }
      case `array`:
        if (ot(e.defaultValue)) {
          return e.defaultValue;
        } else {
          return undefined;
        }
      case `file`:
      case `image`:
      case `richtext`:
      case `pagescope`:
      case `eventhandler`:
      case `changehandler`:
      case `segmentedenum`:
      case `responsiveimage`:
      case `componentinstance`:
      case `slot`:
      case `scrollsectionref`:
      case `customcursor`:
      case `cursor`:
      case `trackingid`:
      case `vectorsetitem`:
        return;
      default:
        return;
    }
  } catch {
    return;
  }
}
function Po(e, t) {
  for (let n in t) {
    let r = t[n];
    if (!r) {
      continue;
    }
    let i = e[n];
    if (!ct(i) || Mo(r)) {
      continue;
    }
    let a = No(r);
    if (!ct(a)) {
      e[n] = a;
    }
  }
}
function Fo(e) {
  if (B(e.defaultProps)) {
    return e.defaultProps;
  }
  let t = {};
  e.defaultProps = t;
  return t;
}
function Io(e, t) {
  if (jo(e)) {
    Po(Fo(e), t);
  }
}
function Lo(e, t) {
  Object.assign(e, {
    propertyControls: t
  });
  Io(e, t);
}
function Ro(e) {
  return e.propertyControls;
}
function zo() {
  let e = J.current();
  return e === J.canvas || e === J.export;
}
function Bo() {
  let [e] = d(() => zo());
  return e;
}
function Vo(e) {
  let t = Object.create(Object.prototype);
  return n => {
    if (t[n] === undefined) {
      t[n] = e(n);
    }
    return t[n];
  };
}
function Ho(e, t) {
  if (e === undefined || t === undefined) {
    return;
  }
  let n = e;
  let r = t;
  let i = 0;
  if (t > e) {
    n = t;
    r = e;
    i = 1;
  }
  let a = n / r;
  let o = [];
  for (let e of tS) {
    if (n <= e) {
      return o;
    }
    o.push({
      maxSideSize: e,
      width: i === 0 ? e : Math.trunc(e / a)
    });
  }
  return o;
}
function Uo(e, t) {
  try {
    let n = new URL(e);
    if (t) {
      n.searchParams.set(`scale-down-to`, `${t}`);
    } else {
      n.searchParams.delete(`scale-down-to`);
    }
    return n.toString();
  } catch {
    return e;
  }
}
function Wo(e, t, n) {
  if (!n || n.length === 0 || !t.pixelWidth) {
    return;
  }
  let r = [];
  for (let t of n) {
    if (t.width < nS) {
      continue;
    }
    let n = Uo(e, t.maxSideSize);
    r.push(`${n} ${t.width}w`);
  }
  r.push(`${Uo(e, null)} ${t.pixelWidth}w`);
  return r.join(`, `) || undefined;
}
function Go(e, t, n) {
  if (!t.pixelWidth || !t.pixelHeight || !n?.width || !n?.height) {
    return;
  }
  let r = [];
  let i = Math.max(t.pixelWidth, t.pixelHeight);
  let a = Math.max(n.width / t.pixelWidth, n.height / t.pixelHeight);
  for (let t of eS) {
    let n = Uo(e, Math.round(i * t * a));
    r.push({
      src: n,
      scale: t
    });
  }
  return r;
}
function Ko(e, t, n) {
  if (![`auto`, `lossless`].includes(t.preferredSize ?? ``)) {
    return {
      src: n,
      srcSet: undefined
    };
  }
  if (e) {
    let r = Go(n, t, e);
    if (!r?.length) {
      return {
        src: n,
        srcSet: undefined
      };
    }
    let [i, ...a] = r;
    return {
      src: i?.src,
      srcSet: a.map(({
        src: e,
        scale: t
      }) => `${e} ${t}x`).join(`, `)
    };
  } else {
    return {
      src: n,
      srcSet: Wo(n, t, Ho(t.pixelWidth, t.pixelHeight))
    };
  }
}
function qo() {
  return {
    backgroundRepeat: `repeat`,
    backgroundPosition: `left top`,
    backgroundSize: `64px auto`,
    backgroundImage: ht(Qx.imagePlaceholderSvg)
  };
}
function Jo(e) {
  switch (e) {
    case `fit`:
      return `contain`;
    case `stretch`:
      return `fill`;
    default:
      return `cover`;
  }
}
function Yo(e, t) {
  let n = e ?? `center`;
  let r = t ?? `center`;
  if (n === `center` && r === `center`) {
    return `center`;
  } else {
    return `${n} ${r}`;
  }
}
function Xo(e) {
  return {
    display: `block`,
    width: `100%`,
    height: `100%`,
    ...$x,
    objectPosition: Yo(e.positionX, e.positionY),
    objectFit: Jo(e.fit)
  };
}
function Zo(e) {
  let t = g.useRef(e ? `auto` : `async`);
  let n = C(e => {
    t.current = `auto`;
    e.decoding = `auto`;
  }, []);
  let r = C(e => {
    n(e.currentTarget);
  }, [n]);
  let i = C(e => {
    if (e?.complete) {
      n(e);
    }
  }, [n]);
  return {
    decoding: t.current,
    onImageLoad: r,
    onImageMount: i
  };
}
function Qo({
  image: e,
  containerSize: t,
  nodeId: n,
  alt: r,
  draggable: i,
  avoidAsyncDecoding: a
}) {
  let o = Qx.useImageSource(e, t, n);
  let s = Xo(e);
  let {
    decoding: c,
    onImageLoad: l,
    onImageMount: u
  } = Zo(a);
  let {
    srcSet: d,
    src: f
  } = `srcSet` in e ? {
    src: o,
    srcSet: e.srcSet
  } : Ko(e.nodeFixedSize, e, o);
  return _(`img`, {
    suppressHydrationWarning: true,
    ref: u,
    decoding: c,
    fetchpriority: e.fetchPriority,
    loading: e.loading,
    width: e.pixelWidth,
    height: e.pixelHeight,
    sizes: d ? e.sizes : undefined,
    srcSet: d,
    src: f,
    onLoad: l,
    alt: r ?? e.alt ?? ``,
    style: s,
    draggable: i
  });
}
function $o({
  image: e,
  containerSize: t,
  nodeId: n
}) {
  let r = g.useRef(null);
  let i = Qx.useImageElement(e, t, n);
  let a = Xo(e);
  g.useLayoutEffect(() => {
    let e = r.current;
    if (e !== null) {
      e.appendChild(i);
      return () => {
        e.removeChild(i);
      };
    }
  }, [i]);
  Object.assign(i.style, a);
  return _(`div`, {
    ref: r,
    style: {
      display: `contents`,
      ...$x
    }
  });
}
function es({
  nodeId: e,
  image: t,
  containerSize: n
}) {
  let r = g.useRef(null);
  let i = Qx.useImageSource(t, n, e);
  g.useLayoutEffect(() => {
    let n = r.current;
    if (n === null) {
      return;
    }
    let a = Xo(t);
    Qx.renderOptimizedCanvasImage(n, i, a, e);
  }, [e, t, i]);
  return _(`div`, {
    ref: r,
    style: {
      display: `contents`,
      ...$x
    }
  });
}
function ts({
  layoutId: e,
  image: t,
  ...n
}) {
  if (e) {
    e += `-background`;
  }
  let r = null;
  let i = !!e;
  let a = null;
  if (R(t.src)) {
    if (t.fit === `tile` && t.pixelWidth && t.pixelHeight) {
      let e = z(t.backgroundSize) ? t.backgroundSize : 1;
      let n = {
        width: Math.round(e * t.pixelWidth),
        height: Math.round(e * t.pixelHeight)
      };
      let o = Xi(e * (t.pixelWidth / 2));
      let s = Qx.useImageSource(t, n);
      r = {
        ...rS,
        backgroundImage: `url(${s})`,
        backgroundRepeat: `repeat`,
        backgroundPosition: Yo(t.positionX, t.positionY),
        opacity: undefined,
        border: 0,
        backgroundSize: `${o}px auto`
      };
      a = null;
      i = true;
    } else {
      a = J.current() === J.canvas ? Qx.canRenderOptimizedCanvasImage(Qx.useImageSource(t)) ? _(es, {
        image: t,
        ...n
      }) : _($o, {
        image: t,
        ...n
      }) : _(Qo, {
        image: t,
        avoidAsyncDecoding: J.current() === J.export,
        ...n
      });
    }
  }
  let o = a ? rS : r ?? {
    ...rS,
    ...qo()
  };
  if (i) {
    return _(P.div, {
      layoutId: e,
      style: o,
      "data-framer-background-image-wrapper": true,
      children: a
    });
  } else {
    return _(`div`, {
      style: o,
      "data-framer-background-image-wrapper": true,
      children: a
    });
  }
}
function ns(e, t, n = true) {
  let {
    borderWidth: r,
    borderStyle: i,
    borderColor: a
  } = e;
  if (!r) {
    return;
  }
  let o;
  let s;
  let c;
  let l;
  if (typeof r == `number`) {
    o = s = c = l = r;
  } else {
    o = r.top || 0;
    s = r.bottom || 0;
    c = r.left || 0;
    l = r.right || 0;
  }
  if (o !== 0 || s !== 0 || c !== 0 || l !== 0) {
    if (n && o === s && o === c && o === l) {
      t.border = `${o}px ${i} ${a}`;
      return;
    }
    t.borderStyle = e.borderStyle;
    t.borderColor = e.borderColor;
    t.borderTopWidth = `${o}px`;
    t.borderBottomWidth = `${s}px`;
    t.borderLeftWidth = `${c}px`;
    t.borderRightWidth = `${l}px`;
  }
}
function rs(e) {
  let t = e.layoutId ? `${e.layoutId}-border` : undefined;
  if (!e.borderWidth) {
    return null;
  }
  let n = {
    position: `absolute`,
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
    ...$x,
    pointerEvents: `none`
  };
  if (e.border) {
    n.border = e.border;
    return _(P.div, {
      style: n
    });
  } else {
    ns(e, n, false);
    return _(P.div, {
      "data-frame-border": true,
      style: n,
      layoutId: t
    });
  }
}
function is(e, t) {
  let {
    _forwardedOverrideId: n,
    _forwardedOverrides: r,
    id: i
  } = t;
  let a = n ?? i;
  let o = r && a ? r[a] : undefined;
  if (o && typeof o == `string`) {
    e = {
      ...e,
      src: o
    };
  }
  return e;
}
function as(e) {
  let {
    background: t,
    image: n
  } = e;
  if (n !== undefined && t && !aS.isImageObject(t)) {
    return;
  }
  let r = null;
  r = R(n) ? {
    alt: ``,
    src: n
  } : ub.get(t, null);
  if (aS.isImageObject(r)) {
    return is(r, e);
  }
}
function os(e) {
  if (e) {
    if (e.pixelHeight && e.pixelWidth) {
      return {
        width: e.pixelWidth,
        height: e.pixelHeight
      };
    }
    if (e.src === undefined) {
      return {
        width: 1,
        height: 1
      };
    }
  }
}
function ss(e) {
  if (e && e !== `search` && e !== `slot` && e !== `template`) {
    return P[e];
  } else {
    return P.div;
  }
}
function cs(e, t) {
  e[`data-framer-layout-hint-center-x`] = t === true || t === `x` || undefined;
  e[`data-framer-layout-hint-center-y`] = t === true || t === `y` || undefined;
}
function ls(e) {
  let t = {};
  if (!!e && !!oS && J.current() === J.canvas) {
    cs(t, e);
  }
  return t;
}
function us(e) {
  return e.replace(/^id_/u, ``).replace(/\\/gu, ``);
}
function ds(e, t) {
  if (!t && (t = e.children, !t)) {
    return {
      props: e,
      children: t
    };
  }
  let n = e._forwardedOverrides;
  if (n) {
    t = g.Children.map(t, e => g.isValidElement(e) ? g.cloneElement(e, {
      _forwardedOverrides: n
    }) : e);
  }
  return {
    props: e,
    children: t
  };
}
function fs(e) {
  return (t, n) => e === true ? `translate(-50%, -50%) ${n}` : e === `x` ? `translateX(-50%) ${n}` : e === `y` ? `translateY(-50%) ${n}` : n || `none`;
}
function ps(e, {
  specificLayoutId: n,
  postfix: r
} = {}) {
  let {
    name: i,
    layoutIdKey: a,
    duplicatedFrom: o,
    __fromCodeComponentNode: s = false,
    drag: c
  } = e;
  let {
    getLayoutId: l,
    enabled: u
  } = w(Fb);
  return t(() => {
    if (!u) {
      return e.layoutId;
    }
    let t = n || e.layoutId;
    if (!t && (c || !a || s)) {
      return;
    }
    let d = t || l({
      id: a,
      name: i,
      duplicatedFrom: o
    });
    if (d) {
      if (r) {
        return `${d}-${r}`;
      } else {
        return d;
      }
    }
  }, [u]);
}
function ms() {
  let [e, t] = g.useState(0);
  return g.useCallback(() => t(e => e + 1), []);
}
function hs(e) {
  let t = ms();
  c(() => {
    let n = e?.current;
    if (n) {
      lS?.observeElementWithCallback(e.current, t);
      return () => {
        lS?.unobserve(n);
      };
    }
  }, [e, t]);
}
function gs(e) {
  return [...(e.firstElementChild && e.firstElementChild.hasAttribute(uS) ? e.firstElementChild.children : e.children)].filter(_s).map(vs);
}
function _s(e) {
  if (e instanceof HTMLBaseElement || e instanceof HTMLHeadElement || e instanceof HTMLLinkElement || e instanceof HTMLMetaElement || e instanceof HTMLScriptElement || e instanceof HTMLStyleElement || e instanceof HTMLTitleElement) {
    return false;
  } else {
    return e instanceof HTMLElement || e instanceof SVGElement;
  }
}
function vs(e) {
  if (!(e instanceof HTMLElement) || e.children.length === 0 || e.style.display !== `contents`) {
    return e;
  }
  let t = [...e.children].find(_s);
  if (t) {
    return vs(t);
  } else {
    return e;
  }
}
function ys(e, t, n = () => [], r = {}) {
  let {
    id: i,
    visible: a,
    _needsMeasure: o
  } = e;
  let {
    skipHook: s = false
  } = r;
  let c = w(sS);
  let l = J.current() === J.canvas;
  my(() => {
    if (!!l && !c && !s) {
      if (t.current && i && a && o) {
        Qx.queueMeasureRequest(us(i), t.current, n(t.current));
      }
    }
  });
}
function bs(e) {
  let t = e.closest(`[data-framer-component-container]`);
  if (t) {
    Qx.queueMeasureRequest(us(t.id), t, gs(t));
  }
}
function xs(e) {
  e.willChange = `transform`;
  let t = J.current() === J.canvas;
  if (pS && t) {
    e.translateZ = dS;
  }
}
function Ss(e) {
  e.willChange = `transform`;
  Cs(e, true);
}
function Cs(e, t) {
  let n = J.current() === J.canvas;
  if (!pS || !n) {
    return;
  }
  let r = R(e.transform) && e.transform || ``;
  if (t) {
    if (!r.includes(fS)) {
      e.transform = r + fS;
    }
  } else {
    e.transform = r.replace(fS, ``);
  }
}
function ws(e, t, n, r = true) {
  if (!e) {
    return;
  }
  let i = Gx(e.style);
  let a = n || i[t];
  let o = () => {
    if (Ts(a)) {
      i[t] = a;
    }
  };
  i[t] = null;
  if (r) {
    Promise.resolve().then(o);
  } else {
    setTimeout(o, 0);
  }
}
function Ts(e) {
  return R(e) || z(e) || lt(e);
}
function Es(e, t) {
  if (e.size < t) {
    return;
  }
  let n = Math.round(Math.random());
  for (let t of e.keys()) {
    if ((++n & 1) != 1) {
      e.delete(t);
    }
  }
}
function Ds(e, t, n, r) {
  let i = t.get(n);
  if (i) {
    return i;
  }
  Es(t, e);
  let a = r(n);
  t.set(n, a);
  return a;
}
function Os(e, t) {
  let n = [e, t];
  if (_S.test(e)) {
    return e;
  } else {
    return Ds(1000, vS, n, () => gS.multiplyAlpha(e, t));
  }
}
function ks(e, t = 1) {
  let n;
  n = `stops` in e ? e.stops : [{
    value: e.start,
    position: 0
  }, {
    value: e.end,
    position: 1
  }];
  if (t === 1) {
    return n;
  } else {
    return n.map(e => ({
      ...e,
      value: Os(e.value, t)
    }));
  }
}
function As(e, t) {
  let n = 0;
  ks(e, t).forEach(e => {
    n ^= hS(e.value) ^ e.position;
  });
  return n;
}
function js(e) {
  return e && yS.every(t => t in e);
}
function Ms(e) {
  return e && bS.every(t => t in e);
}
function Ns({
  background: e,
  backgroundColor: t
}, n) {
  if (t) {
    if (typeof t == `string` || wb(t)) {
      n.backgroundColor = t;
    } else if (q.isColorObject(e)) {
      n.backgroundColor = e.initialValue || q.toRgbString(e);
    }
  } else if (e) {
    e = ub.get(e, null);
    if (typeof e == `string` || wb(e)) {
      n.background = e;
    } else if (SS.isLinearGradient(e)) {
      n.background = SS.toCSS(e);
    } else if (wS.isRadialGradient(e)) {
      n.background = wS.toCSS(e);
    } else if (q.isColorObject(e)) {
      n.backgroundColor = e.initialValue || q.toRgbString(e);
    }
  }
}
function W(e, t, n, r = t) {
  if (e[t] !== undefined) {
    n[r] = e[t];
    return;
  }
}
function Ps(e) {
  if (e) {
    return e.left !== undefined && e.right !== undefined;
  } else {
    return false;
  }
}
function Fs(e) {
  if (e) {
    return e.top !== undefined && e.bottom !== undefined;
  } else {
    return false;
  }
}
function Is(e) {
  if (!e) {
    return {};
  }
  let t = {};
  if (e.preserve3d === true) {
    t.transformStyle = `preserve-3d`;
  } else if (e.preserve3d === false) {
    t.transformStyle = `flat`;
  }
  if (e.backfaceVisible === true) {
    t.backfaceVisibility = `visible`;
  } else if (e.backfaceVisible === false) {
    t.backfaceVisibility = `hidden`;
  }
  if (t.backfaceVisibility) {
    t.WebkitBackfaceVisibility = t.backfaceVisibility;
  }
  if (e.perspective !== undefined) {
    t.perspective = t.WebkitPerspective = e.perspective;
  }
  if (!e.__fromCanvasComponent) {
    if (e.center === true) {
      t.left = `50%`;
      t.top = `50%`;
    } else if (e.center === `x`) {
      t.left = `50%`;
    } else if (e.center === `y`) {
      t.top = `50%`;
    }
  }
  let {
    cornerShape: n
  } = e;
  if (tt(n)) {
    t.cornerShape = pe(() => `superellipse(${n.get()})`);
  } else if (n !== undefined) {
    t.cornerShape = `superellipse(${n})`;
  }
  W(e, `size`, t);
  W(e, `width`, t);
  W(e, `height`, t);
  W(e, `minWidth`, t);
  W(e, `minHeight`, t);
  W(e, `top`, t);
  W(e, `right`, t);
  W(e, `bottom`, t);
  W(e, `left`, t);
  W(e, `position`, t);
  W(e, `overflow`, t);
  W(e, `opacity`, t);
  if (!e._border || !e._border.borderWidth) {
    W(e, `border`, t);
  }
  W(e, `borderRadius`, t);
  W(e, `radius`, t, `borderRadius`);
  W(e, `color`, t);
  W(e, `shadow`, t, `boxShadow`);
  W(e, `x`, t);
  W(e, `y`, t);
  W(e, `z`, t);
  W(e, `rotate`, t);
  W(e, `rotateX`, t);
  W(e, `rotateY`, t);
  W(e, `rotateZ`, t);
  W(e, `scale`, t);
  W(e, `scaleX`, t);
  W(e, `scaleY`, t);
  W(e, `skew`, t);
  W(e, `skewX`, t);
  W(e, `skewY`, t);
  W(e, `originX`, t);
  W(e, `originY`, t);
  W(e, `originZ`, t);
  Ns(e, t);
  return t;
}
function Ls(e) {
  for (let t in e) {
    if (t === `drag` || t.startsWith(`while`) || typeof Gx(e)[t] == `function` && t.startsWith(`on`) && !t.includes(`Animation`)) {
      return true;
    }
  }
  return false;
}
function Rs(e) {
  if (e.drag) {
    return `grab`;
  }
  for (let t in e) {
    if (ES.has(t)) {
      return `pointer`;
    }
  }
}
function zs(e) {
  if (Bs(e)) {
    return true;
  } else if (e.style) {
    return !!Bs(e.style);
  } else {
    return false;
  }
}
function Bs(e) {
  return DS in e && (e[DS] === `scroll` || e[DS] === `auto`);
}
function Vs(e) {
  let {
    left: t,
    top: n,
    bottom: r,
    right: i,
    width: a,
    height: o,
    center: s,
    _constraints: c,
    size: l,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p
  } = e;
  let m = me(e.minWidth);
  let h = me(e.minHeight);
  let g = me(e.maxWidth);
  let _ = me(e.maxHeight);
  return {
    top: me(n),
    left: me(t),
    bottom: me(r),
    right: me(i),
    width: me(a),
    height: me(o),
    size: me(l),
    center: s,
    _constraints: c,
    widthType: u,
    heightType: d,
    positionFixed: f,
    positionAbsolute: p,
    minWidth: m,
    minHeight: h,
    maxWidth: g,
    maxHeight: _
  };
}
function Hs(e) {
  let t = w(sS);
  let {
    style: n,
    _initialStyle: r,
    __fromCanvasComponent: i,
    size: a
  } = e;
  let o = Vs(e);
  let s = po(o);
  let c = {
    display: `block`,
    flex: n?.flex ?? `0 0 auto`,
    userSelect: J.current() === J.preview ? undefined : `none`
  };
  if (!e.__fromCanvasComponent) {
    c.backgroundColor = e.background === undefined ? `rgba(0, 170, 255, 0.3)` : undefined;
  }
  let l = !Ls(e) && !e.__fromCanvasComponent && !zs(e);
  let u = !e.style || !(`pointerEvents` in e.style);
  if (l && u) {
    c.pointerEvents = `none`;
  }
  let d = g.Children.count(e.children) > 0 && g.Children.toArray(e.children).every(e => typeof e == `string` || typeof e == `number`) && {
    display: `flex`,
    alignItems: `center`,
    justifyContent: `center`,
    textAlign: `center`
  };
  let f = Is(e);
  if (a === undefined && !i) {
    if (!Ps(f)) {
      c.width = OS.width;
    }
    if (!Fs(f)) {
      c.height = OS.height;
    }
  }
  if (o.minWidth !== undefined) {
    c.minWidth = o.minWidth;
  }
  if (o.minHeight !== undefined) {
    c.minHeight = o.minHeight;
  }
  let p = {};
  if (to(o) && s && !mo(e)) {
    p = {
      left: s.x,
      top: s.y,
      width: s.width,
      height: s.height,
      right: undefined,
      bottom: undefined
    };
  }
  Object.assign(c, d, r, f, p, n);
  Object.assign(c, {
    overflowX: c.overflowX ?? c.overflow,
    overflowY: c.overflowY ?? c.overflow,
    overflow: undefined
  });
  mS.applyWillChange(e, c, true);
  let m = c;
  if (!c.transform) {
    m = {
      x: 0,
      y: 0,
      ...c
    };
  }
  let h = zo();
  if (e.positionSticky) {
    if (!h || Qx.isOnPageCanvas || t) {
      m.position = `sticky`;
      m.willChange = `transform`;
      m.top = e.positionStickyTop;
      m.right = e.positionStickyRight;
      m.bottom = e.positionStickyBottom;
      m.left = e.positionStickyLeft;
    }
  } else if (h) {
    if (e.positionFixed) {
      m.position = Qx.isOnPageCanvas ? `fixed` : `absolute`;
    } else if (e.positionAbsolute) {
      m.position = `absolute`;
    }
  }
  if (`rotate` in m && m.rotate === undefined) {
    delete m.rotate;
  }
  return [m, s];
}
function Us(e) {
  let t = {};
  for (let n in e) {
    if ((_e(n) || qx(n)) && !kS.has(n)) {
      t[n] = Gx(e)[n];
    } else if (n === `positionTransition` || n === `layoutTransition`) {
      t.layout = true;
      if (typeof Gx(e)[n] != `boolean` && !e.transition) {
        t.transition = Gx(e)[n];
      }
    }
  }
  return t;
}
function Ws(e) {
  return `data-framer-name` in e;
}
function Gs(e, t, n, r) {
  if (r) {
    if (n) {
      return {
        width: n.width,
        height: n.height
      };
    } else {
      return 1;
    }
  }
  let {
    _usesDOMRect: i
  } = e;
  let {
    widthType: a = 0,
    heightType: o = 0,
    width: s,
    height: c
  } = t;
  if (n && !i) {
    return n;
  } else if (a === 0 && o === 0 && typeof s == `number` && typeof c == `number`) {
    return {
      width: s,
      height: c
    };
  } else if (i || e.positionFixed || e.positionAbsolute) {
    return 2;
  } else {
    return 0;
  }
}
function Ks(e) {
  return _(P.div, {
    layoutId: MS,
    style: FS,
    children: e.children
  });
}
function qs(e, t) {
  if (it(e)) {
    e(t);
  } else if (Js(e)) {
    e.current = t;
  }
}
function Js(e) {
  return B(e) && `current` in e;
}
function Ys() {
  let e = za(() => new Set());
  let t = za(() => new Map());
  return za(() => (n, r) => ({
    get current() {
      return n.current;
    },
    set current(i) {
      if (i !== n.current) {
        n.current = i;
        if (r) {
          r(i);
        }
        t.forEach((e, t) => {
          if (e) {
            e();
          } else {
            t(null);
          }
        });
        if (i === null) {
          t.clear();
          e.clear();
          return;
        }
        e.forEach(e => {
          let n = e(i);
          t.set(e, n);
        });
      }
    },
    observe(r) {
      e.add(r);
      let i = n.current;
      if (i) {
        let e = r(i);
        t.set(r, e);
      }
    },
    unobserve(n) {
      if (!n || (e.delete(n), !t.has(n))) {
        return;
      }
      let r = t.get(n);
      if (r) {
        r();
      } else {
        n(null);
      }
      t.delete(n);
    }
  }));
}
function Xs(e) {
  let t = r(null);
  let n = Ys();
  return za(() => Js(e) ? n(e) : it(e) ? n(t, e) : n(t));
}
function Zs(e, t, n) {
  let i = r();
  let a = r();
  Zr(() => {
    if (a.current !== undefined) {
      a.current = true;
    }
  }, n ?? [{}]);
  if (e && a.current !== false) {
    a.current = false;
    e.unobserve(i.current);
    e.observe(t);
    i.current = t;
  }
}
function Qs(e, t, n, r, i, a, o) {
  let s = e.get(t);
  if (!s || s.root !== r?.current) {
    s = new IS({
      root: r?.current,
      rootMargin: a,
      threshold: o
    });
    e.set(t, s);
  }
  s.observeElementWithCallback(n, i);
  return () => {
    s.unobserve(n);
  };
}
function $s(e, t, n) {
  let r = za(() => `${n.rootMargin}`);
  let i = w(LS);
  let {
    enabled: a,
    root: o,
    rootMargin: s,
    threshold: c
  } = n;
  Zs(e, e => {
    if (a && e !== null) {
      return Qs(i, r, e, o, t, s, c);
    }
  }, [a, t, o, s, c]);
}
function ec(e, t, n) {
  let r = g.useRef({
    isInView: false,
    hasAnimatedOnce: false
  });
  let {
    enabled: i,
    animateOnce: a,
    threshold: o,
    rootMargin: s = `0px 0px 0px 0px`
  } = n;
  RS(e, g.useCallback(e => {
    let {
      isInView: n,
      hasAnimatedOnce: i
    } = r.current;
    let s = nc(e, o?.y ?? 0);
    if (s && !n) {
      if (a && i) {
        return;
      }
      r.current.hasAnimatedOnce = true;
      r.current.isInView = true;
      t(true);
      return;
    }
    if (!s && n) {
      r.current.isInView = false;
      if (a) {
        return;
      }
      t(false);
      return;
    }
  }, [a, o?.y, t]), {
    threshold: zS,
    rootMargin: s,
    enabled: i ?? true
  });
}
function tc(e, t) {
  if (t.height === 0) {
    return 0;
  } else {
    return e.height / Math.min(t.height, K.innerHeight);
  }
}
function nc({
  boundingClientRect: e,
  intersectionRect: t,
  isIntersecting: n
}, r) {
  if (e.height === 0) {
    return n;
  } else {
    return n && tc(t, e) >= r;
  }
}
function rc() {
  return w(US);
}
function ic() {
  return new Map();
}
function ac() {
  return za(ic);
}
function oc(e, t = []) {
  let {
    register: n,
    deregister: r
  } = w(WS);
  c(() => {
    if (e) {
      n(e);
      return () => r(e);
    }
  }, [n, r, ...t]);
}
function sc(e, t) {
  return t.isCurrent !== undefined && e.isCurrent === t.isCurrent && e.isPrevious === t.isPrevious && (!t.isCurrent || e.isOverlayed === t.isOverlayed);
}
function cc(e, t, n) {
  let r = {
    ...e
  };
  if (t) {
    if (U(t.originX)) {
      r.originX = t.originX;
    }
    if (U(t.originY)) {
      r.originY = t.originY;
    }
    if (U(t.originZ)) {
      r.originZ = t.originZ;
    }
  }
  if (n) {
    if (U(n.originX)) {
      r.originX = n.originX;
    }
    if (U(n.originY)) {
      r.originY = n.originY;
    }
    if (U(n.originZ)) {
      r.originZ = n.originZ;
    }
  }
  return r;
}
function lc(e) {
  if (!e || !(`rotateX` in e) && !(`rotateY` in e) && !(`z` in e)) {
    return false;
  }
  let t = e.rotateX !== 0 || e.rotateY !== 0 || e.z !== 0;
  let n = e?.transition?.rotateX.from !== 0 || e?.transition?.rotateY.from !== 0 || e?.transition?.z.from !== 0;
  return t || n;
}
function uc(e) {
  switch (e && e.appearsFrom ? e.appearsFrom : `right`) {
    case `right`:
      return XS.PushLeft;
    case `left`:
      return XS.PushRight;
    case `bottom`:
      return XS.PushUp;
    case `top`:
      return XS.PushDown;
  }
}
function dc(e) {
  switch (e && e.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return XS.OverlayLeft;
    case `left`:
      return XS.OverlayRight;
    case `bottom`:
      return XS.OverlayUp;
    case `top`:
      return XS.OverlayDown;
  }
}
function fc(e) {
  switch (e && e.appearsFrom ? e.appearsFrom : `bottom`) {
    case `right`:
      return XS.FlipLeft;
    case `left`:
      return XS.FlipRight;
    case `bottom`:
      return XS.FlipUp;
    case `top`:
      return XS.FlipDown;
  }
}
function pc(e, t) {
  switch (t.type) {
    case `addOverlay`:
      return hc(e, t.transition, t.component);
    case `removeOverlay`:
      return gc(e);
    case `add`:
      return _c(e, t.key, t.transition, t.component);
    case `remove`:
      return bc(e);
    case `update`:
      return mc(e, t.key, t.component);
    case `back`:
      return vc(e);
    case `forward`:
      return yc(e);
    default:
      return;
  }
}
function mc(e, t, n) {
  return {
    ...e,
    containers: {
      ...e.containers,
      [t]: n
    }
  };
}
function hc(e, t, n) {
  let r = e.overlayStack[e.currentOverlay];
  if (r && r.component === n) {
    return;
  }
  let i = e.overlayItemId + 1;
  let a = [...e.overlayStack, {
    key: `stack-${i}`,
    component: n,
    transition: t
  }];
  return {
    ...e,
    overlayStack: a,
    overlayItemId: i,
    currentOverlay: Math.max(0, Math.min(e.currentOverlay + 1, a.length - 1)),
    previousOverlay: e.currentOverlay
  };
}
function gc(e) {
  return {
    ...e,
    overlayStack: [],
    currentOverlay: -1,
    previousOverlay: e.currentOverlay
  };
}
function _c(e, t, n, r) {
  e.containers[t] ||= r;
  e.history = e.history.slice(0, e.current + 1);
  e.visualIndex = Math.max(e.history.length, 0);
  let i = e.history[e.history.length - 1];
  let a = i && i.key === t;
  e.overlayStack = [];
  if (a && e.currentOverlay > -1) {
    return {
      ...e,
      currentOverlay: -1,
      previousOverlay: e.currentOverlay
    };
  }
  if (a) {
    return;
  }
  let o = e.containerVisualIndex[t];
  let s = e.containerIsRemoved[t];
  let c = i?.key && n.withMagicMotion ? Tc(t, o, s, e.history) : true;
  e.history.push({
    key: t,
    transition: n,
    visualIndex: c ? Math.max(e.visualIndex, 0) : e.containerVisualIndex[t]
  });
  let l = e.current + 1;
  let u = e.current;
  for (let t in e.containerIndex) {
    if (e.containerIndex[t] === l) {
      e.containerIndex[t] = Cc(t, e.history);
    }
  }
  e.containerIndex[t] = l;
  let {
    containerVisualIndex: d,
    containerIsRemoved: f
  } = xc(e, t, c);
  let p = wc(l, u, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: l,
    previous: u,
    containerVisualIndex: d,
    containerIsRemoved: f,
    transitionForContainer: p,
    previousTransition: null,
    currentOverlay: -1,
    historyItemId: e.historyItemId + 1,
    previousOverlay: e.currentOverlay
  };
}
function vc(e) {
  let t = {
    ...e.containers
  };
  let n = bc(e);
  if (n) {
    n.containers = t;
    return n;
  }
}
function yc(e) {
  let t = e.history[e.current + 1];
  if (!t) {
    return;
  }
  let {
    key: n,
    transition: r,
    component: i
  } = t;
  let a = [...e.history];
  let o = _c(e, n, r, i);
  if (o) {
    o.history = a;
    return o;
  }
}
function bc(e) {
  let t = [...e.history.slice(0, e.current + 1)];
  if (t.length === 1) {
    return;
  }
  let n = t.pop();
  if (!n) {
    return;
  }
  let r = t[t.length - 1];
  V(r, `The navigation history must have at least one component`);
  e.containerIndex[r.key] = t.length - 1;
  if (t.every(e => e.key !== n.key)) {
    delete e.containers[n.key];
  }
  let i = e.current - 1;
  let a = e.current;
  let {
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l
  } = Sc(e, r, n);
  let u = wc(i, a, e.history, e.containerIndex, e.transitionForContainer);
  return {
    ...e,
    current: i,
    previous: a,
    containerIsRemoved: o,
    containerVisualIndex: s,
    previousTransition: c,
    visualIndex: l,
    transitionForContainer: u
  };
}
function xc(e, t, n) {
  let r = {
    containerVisualIndex: {
      ...e.containerVisualIndex
    },
    containerIsRemoved: {
      ...e.containerIsRemoved
    }
  };
  if (n) {
    r.containerVisualIndex[t] = e.history.length - 1;
    r.containerIsRemoved[t] = false;
  } else {
    let n = e.containerVisualIndex[t];
    for (let [t, i] of Object.entries(e.containerVisualIndex)) {
      if (n !== undefined && i > n) {
        r.containerIsRemoved[t] = true;
      }
    }
  }
  return r;
}
function Sc(e, t, n) {
  let r = [t.key, n.key];
  let i = e.history[e.history.length - 2];
  let a = e.previousTransition === null ? null : {
    ...e.previousTransition
  };
  let o = {
    containerIsRemoved: {
      ...e.containerIsRemoved
    },
    containerVisualIndex: {
      ...e.containerVisualIndex
    },
    previousTransition: a,
    visualIndex: e.visualIndex
  };
  if (i) {
    r.push(i.key);
  }
  let s = e.containerVisualIndex[t.key];
  let c = e.containerVisualIndex[n.key];
  let l = s !== undefined && c !== undefined && s <= c || t.visualIndex !== undefined && t.visualIndex < e.history.length - 1;
  let u = t.visualIndex;
  if (l) {
    o.containerIsRemoved[n.key] = true;
    o.containerVisualIndex[t.key] = u === undefined ? e.history.length - 1 : u;
  } else {
    o.visualIndex = e.visualIndex + 1;
    o.containerVisualIndex[t.key] = e.visualIndex + 1;
  }
  if (n.transition.withMagicMotion) {
    o.previousTransition = n.transition || null;
  }
  e.containerIsRemoved[t.key] = false;
  return o;
}
function Cc(e, t) {
  for (let n = t.length; n > t.length; n--) {
    if (t[n]?.key === e) {
      return n;
    }
  }
  return -1;
}
function wc(e, t, n, r, i) {
  let a = {
    ...i
  };
  for (let [i, o] of Object.entries(r)) {
    let r = Ec(o, {
      current: e,
      previous: t,
      history: n
    });
    if (r) {
      a[i] = r;
    }
  }
  return a;
}
function Tc(e, t, n, r) {
  if (n || t === undefined) {
    return true;
  } else if (t === 0) {
    return false;
  } else {
    return r.slice(t, r.length).findIndex(t => t.key === e) > -1 || !(r.slice(0, t - 1).findIndex(t => t.key === e) > -1);
  }
}
function Ec(e, t) {
  let {
    current: n,
    previous: r,
    history: i
  } = t;
  if (e === n || e === r) {
    if (e === n && n > r) {
      let t = i[e];
      return Dc(`enter`, t?.transition.enter, t?.transition.animation);
    }
    if (e === r && n > r) {
      let t = i[e + 1];
      return Dc(`exit`, t?.transition.exit, t?.transition.animation);
    }
    if (e === n && n < r) {
      let t = i[e + 1];
      return Dc(`enter`, t?.transition.exit, t?.transition.animation);
    }
    if (e === r && n < r) {
      let t = i[e];
      return Dc(`exit`, t?.transition.enter, t?.transition.animation);
    }
  }
}
function Dc(e, t, n) {
  let r = {};
  let i = {};
  QS.forEach(e => {
    r[e] = qS[e];
    i[e] = {
      ...n,
      from: qS[e]
    };
  });
  if (t) {
    Object.keys(t).forEach(a => {
      if (t[a] === undefined) {
        return;
      }
      let o = t[a];
      let s = typeof t[a] == `string` ? `${Gx(qS)[a]}%` : Gx(qS)[a];
      Gx(r)[a] = e === `enter` ? s : o;
      i[a] = {
        ...n,
        from: e === `enter` ? o : s,
        velocity: 0
      };
    });
  }
  return {
    ...r,
    transition: {
      ...i
    }
  };
}
function Oc(e) {
  let t;
  let n;
  if (e.current === -1) {
    n = e.history[e.previous];
  } else {
    t = e.history[e.current];
  }
  return {
    currentOverlayItem: t,
    previousOverlayItem: n
  };
}
function kc({
  currentOverlayItem: e
}) {
  return e && e.transition.exit;
}
function Ac({
  currentOverlayItem: e,
  previousOverlayItem: t
}) {
  if (e && e.transition.animation) {
    return e.transition.animation;
  } else if (t && t.transition.animation) {
    return t.transition.animation;
  } else {
    return nC;
  }
}
function jc({
  currentOverlayItem: e,
  previousOverlayItem: t
}) {
  if (e) {
    return e.transition.backfaceVisible;
  } else {
    return t && t.transition.backfaceVisible;
  }
}
function Mc(e) {
  if (e.backdropColor) {
    return e.backdropColor;
  }
  if (e.overCurrentContext) {
    return `rgba(4,4,15,.4)`;
  }
}
function Nc(e, t) {
  let {
    current: n,
    history: r
  } = t;
  if (e === n) {
    let t = r[e];
    if (t && t.transition) {
      return t.transition.backfaceVisible;
    } else {
      return true;
    }
  } else if (e < n) {
    let t = r[e + 1];
    if (t && t.transition) {
      return t.transition.backfaceVisible;
    } else {
      return true;
    }
  } else {
    let t = r[e];
    if (t && t.transition) {
      return t.transition.backfaceVisible;
    } else {
      return true;
    }
  }
}
function Pc(e, t) {
  let n = t.history[e];
  if (n) {
    return n.transition.enter;
  }
}
function Fc(e, t) {
  let {
    current: n,
    previous: r,
    history: i
  } = t;
  if (e === r && n > r || e === n && n < r) {
    return i[e + 1]?.transition?.backfaceVisible;
  } else {
    return i[e]?.transition?.backfaceVisible;
  }
}
function Ic(e, t) {
  let {
    current: n,
    history: r
  } = t;
  if (e !== n) {
    if (e < n) {
      let t = r[e + 1];
      if (t && t.transition) {
        return t.transition.exit;
      }
    } else {
      let t = r[e];
      if (t && t.transition) {
        return t.transition.enter;
      }
    }
  }
}
function Lc(e, t) {
  let {
    current: n,
    previous: r,
    history: i
  } = t;
  let a = r > n ? r : n;
  if (e < a) {
    let t = i[e + 1];
    if (t && t.transition.animation) {
      return t.transition.animation;
    }
  } else if (e !== a) {
    let t = i[e];
    if (t && t.transition.animation) {
      return t.transition.animation;
    }
  } else {
    let t = i[e];
    if (t?.transition.animation) {
      return t.transition.animation;
    }
  }
  return nC;
}
function Rc(e, t, n) {
  let {
    current: r,
    previous: i,
    history: a
  } = t;
  return !!n && !!(a.length > 1) || e !== i && e !== r || r === i;
}
function zc(e, t) {
  let {
    current: n,
    previous: r
  } = t;
  if (e > n && e > r) {
    return false;
  } else {
    return e === n;
  }
}
function Bc(e) {
  return g.Children.map(e.component, t => {
    if (!Wa(t) || !Ua(t) || !t.props) {
      return t;
    }
    let n = {
      style: t.props.style ?? {}
    };
    let r = e?.transition?.position;
    let i = !r || r.left !== undefined && r.right !== undefined;
    let a = !r || r.top !== undefined && r.bottom !== undefined;
    let o = `style` in t.props ? B(t.props.style) : true;
    if (i) {
      if (`width` in t.props) {
        n.width = `100%`;
      }
      if (o) {
        n.style.width = `100%`;
      }
    }
    if (a) {
      if (`height` in t.props) {
        n.height = `100%`;
      }
      if (o) {
        n.style.height = `100%`;
      }
    }
    return g.cloneElement(t, n);
  });
}
function Vc(e, t) {
  if (e.goBackOnTapOutside !== false) {
    return t;
  }
}
function Hc(e, t) {
  let n = le();
  let r = rt();
  return _(tC, {
    ref: e => {
      if (t) {
        if (typeof t == `function`) {
          t(e);
          return;
        }
        t.current = e;
      }
    },
    ...e,
    resetProjection: n,
    skipLayoutAnimation: r,
    children: e.children
  });
}
function Uc(e) {
  return lC in e;
}
function Wc(e, t) {
  if (!Uc(e)) {
    return;
  }
  let n = ub.getNumber(e.opacity);
  if (n !== 1) {
    t.opacity = n;
  }
}
function Gc(e) {
  let t = [];
  if (e && e.length) {
    let n = e.map(e => `drop-shadow(${e.x}px ${e.y}px ${e.blur}px ${e.color})`);
    t.push(...n);
  }
  return t;
}
function Kc(e, t) {
  if (!e.shadows || e.shadows.length === 0) {
    return;
  }
  let n = e.shadows.map(e => `${e.x}px ${e.y}px ${e.blur}px ${e.color}`).join(`, `);
  if (n) {
    t.textShadow = n;
  }
}
function qc(e, t) {
  let n = [];
  if (U(e.brightness)) {
    n.push(`brightness(${e.brightness / 100})`);
  }
  if (U(e.contrast)) {
    n.push(`contrast(${e.contrast / 100})`);
  }
  if (U(e.grayscale)) {
    n.push(`grayscale(${e.grayscale / 100})`);
  }
  if (U(e.hueRotate)) {
    n.push(`hue-rotate(${e.hueRotate}deg)`);
  }
  if (U(e.invert)) {
    n.push(`invert(${e.invert / 100})`);
  }
  if (U(e.saturate)) {
    n.push(`saturate(${e.saturate / 100})`);
  }
  if (U(e.sepia)) {
    n.push(`sepia(${e.sepia / 100})`);
  }
  if (U(e.blur)) {
    n.push(`blur(${e.blur}px)`);
  }
  if (e.dropShadows) {
    n.push(...Gc(e.dropShadows));
  }
  if (n.length !== 0) {
    t.filter = t.WebkitFilter = n.join(` `);
  }
}
function Jc(e, t) {
  if (U(e.backgroundBlur)) {
    t.backdropFilter = t.WebkitBackdropFilter = `blur(${e.backgroundBlur}px)`;
  }
}
function Yc(e, t) {
  Jc(e, t);
  qc(e, t);
}
function Xc(e, t) {
  let n;
  let r = (...r) => {
    K.clearTimeout(n);
    n = K.setTimeout(e, t, ...r);
  };
  r.cancel = () => {
    K.clearTimeout(n);
  };
  return r;
}
function Zc(...e) {
  return e.filter(Boolean).join(` `);
}
function Qc(e) {
  if (e.startsWith(mC)) {
    return e.substr(hC);
  }
}
function $c(e, t, n) {
  let r = j.map(e, e => y(e) ? u(e, t) : e);
  if (n) {
    return r;
  } else {
    return _(O, {
      children: r
    });
  }
}
function el(e) {
  let t = za(() => tl(e));
  t.useSetup(e);
  return t.cloneAsElement;
}
function tl(e) {
  let t = {
    forwardedRef: e,
    childRef: null,
    ref: null
  };
  t.ref = nl(t);
  let n = (e, n) => {
    if (!t.forwardedRef && t.forwardedRef === e) {
      t.ref = n;
      return;
    }
    let r = false;
    if (t.childRef !== n) {
      t.childRef = n;
      r = true;
    }
    if (t.forwardedRef !== e) {
      t.forwardedRef = e;
      r = true;
    }
    if (r) {
      t.ref = nl(t);
    }
  };
  let r = false;
  function i(i, a) {
    if (r) {
      throw ReferenceError(`useCloneChildrenWithPropsAndRef: You should not call cloneChildrenWithPropsAndRef more than once during the render cycle.`);
    }
    r = true;
    if (j.count(i) > 1 && e) {
      t.forwardedRef = undefined;
      t.ref = t.childRef;
    }
    return j.map(i, e => {
      if (y(e)) {
        let r = `ref` in e ? e.ref : undefined;
        n(t.forwardedRef, r);
        let i = it(a) ? a(e.props) : a;
        return u(e, t.ref === r ? i : {
          ...i,
          ref: t.ref
        });
      }
      return e;
    });
  }
  let a = function (e, t) {
    return _(O, {
      children: i(e, t)
    });
  };
  a.cloneAsArray = i;
  return {
    useSetup: e => {
      r = false;
      n(e, t.childRef);
    },
    cloneAsElement: a
  };
}
function nl(e) {
  if (!e.forwardedRef) {
    return e.childRef;
  }
  let {
    forwardedRef: t,
    childRef: n
  } = e;
  return e => {
    qs(n, e);
    qs(t, e);
  };
}
function rl(e, t, n, r, i, a, o, s) {
  let c = g.Children.toArray(t);
  let l = c[0];
  if (c.length !== 1 || !g.isValidElement(l)) {
    console.warn(`PropertyOverrides: expected exactly one React element for a child`, t);
    return o(t, n);
  }
  let u = [];
  let d = [];
  for (let [t] of Object.entries(r)) {
    if (t === i) {
      continue;
    }
    let n = e[t];
    if (!n || !sl(l.props, n)) {
      d.push(t);
      continue;
    }
    let r = ol([t], a);
    if (r.length) {
      u.push({
        variants: r,
        propOverrides: n
      });
    }
  }
  if (u.length === 0) {
    return o(l, n);
  }
  let f = ol([i, ...d], a);
  if (f.length) {
    u.unshift({
      variants: f
    });
  }
  let p = [];
  for (let {
    variants: e,
    propOverrides: t
  } of u) {
    if (s && !e.includes(s)) {
      continue;
    }
    let c = s ? `active-branch` : e.join(`+`);
    let d = _(_C.Provider, {
      value: {
        primaryVariantId: i,
        variants: new Set(e)
      },
      children: o(l, t ? {
        ...n,
        ...t
      } : n)
    }, c);
    let f = al(e, a, r);
    if (f.length) {
      V(u.length > 1, `Must branch out when there are hiddenClassNames`);
      d = _(`div`, {
        className: `${vC} ${f.join(` `)}`,
        suppressHydrationWarning: true,
        children: d
      }, c);
    } else {
      V(u.length === 1, `Cannot branch out when hiddenClassNames is empty`);
    }
    p.push(d);
  }
  V(!s || p.length === 1, `Must render exactly one branch when activeVariantId is given`);
  if (s) {
    return p;
  } else {
    return [...p, _(`div`, {
      className: yC
    }, `property-overrides-separator`)];
  }
}
function il(e) {
  return e.split(`-`)[2];
}
function al(e, t, n) {
  let r = [];
  for (let [i, a] of Object.entries(n)) {
    let n = t && !t.has(i);
    if (!e.includes(i) && !n) {
      r.push(`hidden-${il(a)}`);
    }
  }
  return r;
}
function ol(e, t) {
  if (t) {
    return e.filter(e => t.has(e));
  } else {
    return e;
  }
}
function sl(e, t) {
  for (let n of Object.keys(t)) {
    if (!Ft(e[n], t[n], true)) {
      return true;
    }
  }
  return false;
}
function cl(e, t, n) {
  if (!n || !e) {
    return t;
  } else {
    return {
      ...t,
      ...n[e]
    };
  }
}
function ll(e) {
  return g.forwardRef(({
    optimized: t,
    ...n
  }, r) => {
    let i = g.useContext(gC);
    let a = g.useContext(_C)?.variants;
    let o = n[DC];
    if (o && !Rn()) {
      TC.setAll(o, a, t ? n : null, i);
    }
    let s = kC(n);
    return _(e, {
      ref: r,
      ...n,
      ...s
    });
  });
}
function ul(e) {
  return R(e) || Array.isArray(e);
}
function dl(e) {
  return e in MC;
}
function fl(e, t) {
  let n = za(() => ({
    values: jC(t ? e : undefined)
  }));
  g.useEffect(() => {
    if (!t) {
      for (let e of AC) {
        let t = MC[e];
        if (!ct(t)) {
          n.values[e].set(t);
        }
      }
    }
  }, [t]);
  return n;
}
function pl({
  loopEffectEnabled: e,
  loopRepeatDelay: n,
  loopTransition: i,
  loopRepeatType: a,
  loop: o,
  loopPauseOffscreen: s
}, l) {
  let u = Ke();
  let f = za(jC);
  let p = r(false);
  let h = IC();
  let g = r(null);
  let _ = C(async () => {
    if (!o) {
      return;
    }
    let e = i || undefined;
    let t = p.current && a === `mirror`;
    let n = t ? MC : o;
    let r = t ? o : MC;
    p.current = !p.current;
    g.current = Promise.all(AC.map(t => {
      if (!u || t === `opacity`) {
        f[t].jump(r[t] ?? MC[t]);
        return new Promise(i => {
          let a = {
            ...e,
            onComplete: () => i()
          };
          let o = n[t] ?? r[t];
          if (typeof o == `number`) {
            je(f[t], o, a);
          }
        });
      }
    }));
    return g.current;
  }, [o, a, i, u]);
  let [v, y] = d(false);
  let b = r(false);
  let x = C(async () => {
    if (!!e && !!b.current) {
      await _();
      await h(n ?? 0);
      x();
    }
  }, [_, h, e, n]);
  let S = C(() => {
    if (!b.current) {
      b.current = true;
      m(() => y(true));
      x();
    }
  }, [x]);
  let w = C((e = true) => {
    AC.forEach(e => {
      f[e].stop();
    });
    AC.forEach(e => {
      f[e].set(MC[e]);
    });
    p.current = false;
    if (e) {
      b.current = false;
      m(() => y(false));
    }
  }, []);
  let T = e && o;
  let E = C(() => {
    if (document.hidden) {
      w(false);
    } else if (b.current) {
      b.current = false;
      S();
    }
  }, [S, w]);
  c(() => {
    if (T) {
      document.addEventListener(`visibilitychange`, E);
      return () => {
        document.removeEventListener(`visibilitychange`, E);
      };
    }
  }, [T, E]);
  c(() => {
    if (!T || !s) {
      if (T) {
        S();
      } else {
        w();
      }
    }
  }, [S, w, s, T]);
  c(() => () => w(), [w]);
  let D = r(false);
  let O = C(async () => {
    if (g.current) {
      await g.current;
      if (!D.current) {
        w();
      }
    }
  }, [w]);
  RS(l, C(e => {
    if (e.isIntersecting) {
      D.current = true;
      S();
    } else {
      D.current = false;
      O();
    }
  }, [S, O]), {
    enabled: T && s
  });
  let k = v || !s;
  return t(() => ({
    values: f,
    style: T && k ? NC : PC
  }), [T, k]);
}
function ml(e, t, n, r, i) {
  let a = n / 100 - 1;
  return (i ? (t - r) * a : 0) + -e * a;
}
function hl(e, t, n) {
  let {
    speed: r = 100,
    offset: i = 0,
    adjustPosition: a = false,
    parallaxTransformEnabled: o
  } = e;
  let s = g.useRef(null);
  let c = Ke();
  let l = g.useCallback(e => s.current === null || r === 100 ? 0 : ml(e, s.current, r, i, a), [r, i, a]);
  let {
    scrollY: u
  } = Se();
  let d = L(u, l);
  let f = se(a && s.current === null ? `hidden` : n);
  let p = se(0);
  let m = w(LS);
  Zs(t, e => {
    if (e === null || !o) {
      return;
    }
    let t = Qs(m, `undefined`, e, null, e => {
      s.current = e.boundingClientRect.top;
      Me.update(() => {
        d.set(l(u.get()));
        if (a) {
          f.set(n ?? `initial`);
        }
      });
      t();
    });
    return t;
  }, [a, o]);
  Ht(() => {
    if (o) {
      d.set(0);
    }
  });
  return {
    values: {
      y: c || !o ? p : d
    },
    style: o ? {
      ...NC,
      visibility: f
    } : PC
  };
}
function gl(e) {
  return typeof e == `object` && !!e;
}
function _l(e) {
  if (gl(e)) {
    return e?.transition;
  }
}
function vl(e, t, n, r, i, a) {
  let o = _l(e);
  return Promise.all(AC.map(s => new Promise(c => {
    if (n && s !== `opacity`) {
      return c();
    }
    let l = t.values[s];
    l.stop();
    let u = gl(e) ? e?.[s] ?? MC[s] : MC[s];
    if (tt(u)) {
      u = u.get();
    }
    if (!z(u)) {
      return c();
    }
    let d = ge.get(r.current);
    if (d) {
      d.setBaseTarget(s, u);
    }
    let f;
    if (R(i) && !l?.hasAnimated && K.MotionHandoffAnimation) {
      let e = K.MotionHandoffAnimation(i, s, Me);
      if (e) {
        f = e;
      }
    }
    if (a) {
      l.set(u);
    } else {
      je(l, u, {
        ...o,
        velocity: 0,
        startTime: f,
        onComplete: () => c()
      });
    }
  })));
}
function yl({
  initial: e,
  animate: n,
  exit: i,
  presenceInitial: a,
  presenceAnimate: o,
  presenceExit: s
}, c, l, u, d) {
  let f = a ?? e;
  let p = o ?? n;
  let m = s ?? i;
  let [h, g] = oe();
  let _ = r({
    lastPresence: false,
    lastAnimate: p,
    hasMounted: false,
    running: false
  });
  let v = za(() => {
    let e = f ?? u;
    if (!B(e)) {
      return {
        values: jC()
      };
    }
    let t = {};
    for (let n in e) {
      let r = B(e) ? e[n] : undefined;
      if (z(r)) {
        t[n] = r;
      }
    }
    return {
      values: jC(t)
    };
  });
  Zs(c, e => {
    let {
      hasMounted: t
    } = _.current;
    if (t && p) {
      return;
    }
    let n = ge.get(e);
    if (n) {
      Object.assign(_.current, {
        hasMounted: true
      });
      for (let e in v.values) {
        if (!dl(e)) {
          continue;
        }
        let t = u?.[e];
        n.setBaseTarget(e, z(t) ? t : MC[e]);
      }
    }
  }, [p]);
  let y = Ke();
  Zs(c, e => {
    if (!l) {
      g?.();
      return;
    }
    if (e === null) {
      return;
    }
    if (h !== _.current.lastPresence) {
      Object.assign(_.current, {
        lastPresence: h
      });
      if (h) {
        if (f && p) {
          Object.assign(_.current, {
            running: true
          });
          vl(p, v, y, c, d).then(() => Object.assign(_.current, {
            running: false
          }));
        }
      } else if (m) {
        Object.assign(_.current, {
          running: true
        });
        vl(m, v, y, c, d).then(() => Object.assign(_.current, {
          running: false
        })).then(() => g());
      } else {
        g();
      }
      return;
    }
    let {
      lastAnimate: t,
      running: n
    } = _.current;
    if (!Ft(p, t) && !!p) {
      Object.assign(_.current, {
        lastAnimate: p
      });
      vl(p, v, y, c, d, !n).then(() => Object.assign(_.current, {
        running: false
      }));
    }
  });
  let b = l && p;
  return t(() => ({
    values: v.values,
    style: b ? NC : PC
  }), [b]);
}
function bl(e, t) {
  let n = 0;
  let r = e;
  while (r && r !== t && r instanceof HTMLElement) {
    n += r.offsetTop;
    r = r.offsetParent;
  }
  return n;
}
function xl(e, t = 0, n) {
  let r = [];
  let i = [];
  for (let a = e.length; a >= 0; a--) {
    let {
      ref: o,
      offset: s
    } = e[a] ?? {};
    if (!o || !o.current) {
      continue;
    }
    let c = bl(o.current, document.documentElement) - zC - (s ?? 0) - t;
    let l = o.current?.clientHeight ?? 0;
    let u = r[r.length - 1];
    let d = Math.max(c + l, 0);
    r.push(c);
    i.unshift(Math.max(c, 0), u === undefined ? d : Math.min(d, Math.max(u - 1, 0)));
    n?.(a);
  }
  return i;
}
function Sl(e, t = 0) {
  if (e < t) {
    return `up`;
  } else {
    return `down`;
  }
}
function Cl(e, t, n = {}) {
  let {
    direction: r,
    target: i
  } = e ?? {};
  let {
    repeat: a = true,
    enabled: o = true
  } = n;
  let s = Vt();
  g.useEffect(() => {
    if (!r || !o) {
      return;
    }
    let e;
    let n = 0;
    let s;
    let c;
    return Le((o, {
      y: l
    }) => {
      if (!a && c === i || l.current > l.scrollLength || l.current < 0) {
        return;
      }
      let u = Sl(l.current, e);
      e = l.current;
      let d = u !== s;
      s = u;
      if (d) {
        n = l.current;
      } else {
        if (Math.abs(l.current - n) < BC) {
          return;
        }
        let e = u === r ? i : undefined;
        if (e !== c) {
          t(e);
        }
        c = e;
      }
    });
  }, [s, r, a, i, o, t]);
}
function wl(e, t, n) {
  let r = xl(e, t);
  let i = [...HC];
  let a = r[0];
  if (!z(a)) {
    return UC;
  }
  if (a > 1) {
    r.unshift(0, a - 1);
    i.unshift(`initial`, `initial`);
  }
  if (n) {
    let e = r[r.length - 1];
    if (!z(e)) {
      return UC;
    }
    r.push(e + 1);
    i.push(`exit`);
  }
  return {
    inputRange: r,
    outputRange: i
  };
}
function Tl(e) {
  return {
    x: e?.x ?? MC.x,
    y: e?.y ?? MC.y,
    scale: e?.scale ?? MC.scale,
    opacity: e?.opacity ?? MC.opacity,
    transformPerspective: e?.transformPerspective ?? MC.transformPerspective,
    rotate: e?.rotate ?? MC.rotate,
    rotateX: e?.rotateX ?? MC.rotateX,
    rotateY: e?.rotateY ?? MC.rotateY,
    skewX: e?.skewX ?? MC.skewX,
    skewY: e?.skewY ?? MC.skewY,
    transition: e?.transition ?? undefined
  };
}
function El({
  opacity: e,
  targetOpacity: t,
  perspective: n,
  enter: r,
  exit: i,
  animate: a,
  ...o
}) {
  return g.useMemo(() => ({
    initial: r ?? Tl({
      ...o,
      opacity: e ?? t ?? 1,
      transformPerspective: n
    }),
    animate: a ?? Tl({
      opacity: t
    }),
    exit: i ?? Tl()
  }), [a, o, r, i, e, t, n]);
}
function Dl(e, n) {
  let r = Ke();
  let i = El(e);
  let a = e.styleAppearEffectEnabled;
  let o = fl(a ? i.initial : i.animate, a);
  let s = g.useRef({
    isPlaying: false,
    scheduledAppearState: undefined,
    lastAppearState: !e.styleAppearEffectEnabled
  });
  let c = Vt();
  let l = g.useRef();
  let u = g.useCallback(async ({
    transition: t,
    ...a
  }, s) => {
    let c = t ?? i.animate.transition ?? e.transition;
    await l.current;
    let u = ge.get(n.current);
    l.current = Promise.all(AC.map(e => {
      if (s) {
        o.values[e].set(i.initial[e] ?? MC[e]);
      }
      let t = a[e] ?? MC[e];
      if (u && typeof t != `object`) {
        u.setBaseTarget(e, t);
      }
      return new Promise(n => {
        if (r && e !== `opacity`) {
          if (z(t)) {
            o.values[e].set(t);
          }
          n();
        } else {
          let r = {
            restDelta: e === `scale` ? 0.001 : undefined,
            ...c,
            onComplete: () => n()
          };
          if (typeof t == `number`) {
            je(o.values[e], t, r);
          }
        }
      });
    }));
  }, []);
  let d = e.animateOnce && s.current.lastAppearState === true;
  ec(n, e => {
    let {
      isPlaying: t,
      lastAppearState: n
    } = s.current;
    if (t) {
      s.current.scheduledAppearState = e;
      return;
    }
    s.current.scheduledAppearState = undefined;
    s.current.lastAppearState = e;
    if (n !== e) {
      u(e ? i.animate : i.exit, e);
    }
  }, {
    enabled: !e.targets && e.styleAppearEffectEnabled && !e.scrollDirection && !d,
    animateOnce: !!e.animateOnce,
    threshold: {
      y: e.threshold
    }
  });
  let f = e.targets && a && !e.scrollDirection;
  g.useEffect(() => {
    if (!f) {
      return;
    }
    let t = {
      initial: true
    };
    let n = `initial`;
    return Le((r, {
      y: a
    }) => {
      let {
        targets: o
      } = e;
      if (!o || !o[0] || o[0].ref && !o[0].ref.current) {
        return;
      }
      let {
        inputRange: s,
        outputRange: c
      } = wl(o, (e.threshold ?? 0) * a.containerLength, !!e.exit);
      if (s.length === 0 || s.length !== c.length) {
        return;
      }
      let l = fe(a.current, s, c);
      if (e.animateOnce && t[l] || (t[l] = true, n === l)) {
        return;
      }
      n = l;
      let d = Gx(i)[l];
      if (d) {
        u(d);
      }
    });
  }, [c, f]);
  Cl(e.scrollDirection, e => void u(e ?? i.animate), {
    enabled: a,
    repeat: !e.animateOnce
  });
  Ht(() => {
    if (a && (!!e.targets || !!e.scrollDirection)) {
      for (let e of AC) {
        o.values[e].set(i.initial?.[e] ?? MC[e]);
      }
    }
  });
  return t(() => ({
    values: o.values,
    style: a ? NC : PC
  }), [a]);
}
function Ol(e, t) {
  let n = g.useRef({});
  g.useEffect(() => {
    if (t !== undefined) {
      for (let r of U_(e)) {
        let i = function () {
          let e = n.current[r];
          if (e) {
            e.stop();
          }
          n.current[r] = Ge({
            keyframes: [a.get(), s],
            velocity: a.getVelocity(),
            ...t,
            restDelta: 0.001,
            onUpdate: o
          });
        };
        let a = e[r];
        let o;
        let s;
        a.attach((e, t) => {
          s = e;
          o = t;
          Me.postRender(i);
          return a.get();
        });
      }
    }
  }, [JSON.stringify(t)]);
}
function kl(e, t) {
  let n = KC();
  return {
    inputRange: xl(e, t, t => {
      let r = e[t - 1]?.target;
      let i = e[t]?.target;
      for (let e of AC) {
        n[e]?.unshift(r?.[e] ?? 0, i?.[e] ?? 0);
      }
    }),
    effectKeyOutputRange: n
  };
}
function Al(e) {
  let t = KC();
  for (let {
    target: n
  } of e) {
    for (let e of AC) {
      t[e]?.push(n[e]);
    }
  }
  return t;
}
function jl({
  transformTrigger: e,
  styleTransformEffectEnabled: t,
  transformTargets: n,
  spring: r,
  transformViewportThreshold: i = 0
}, a) {
  let o = Ke();
  let s = fl(GC(n, o), t);
  let c = !t || !n;
  let l = e === `onScrollTarget`;
  let u = Vt();
  M(() => {
    if (!c && !!l) {
      return Le((e, {
        y: t
      }) => {
        if (!n[0] || n[0].ref && !n[0].ref.current) {
          return;
        }
        let {
          inputRange: r,
          effectKeyOutputRange: a
        } = kl(n, i * t.containerLength);
        if (r.length !== 0) {
          for (let e of AC) {
            if (!o || e === `opacity`) {
              if (r.length === a[e].length && a[e][0] !== undefined) {
                s.values[e].set(fe(t.current, r, a[e]));
              }
            }
          }
        }
      });
    }
  }, [o, l, i, n, c]);
  Zs(a, t => {
    if (c || l || t === null) {
      return;
    }
    let r = Al(n);
    return Le((e, {
      y: t
    }) => {
      for (let e of AC) {
        if (!o || e === `opacity`) {
          if (qC.length === r[e].length && r[e][0] !== undefined) {
            s.values[e].set(fe(t.progress, qC, r[e]));
          }
        }
      }
    }, e === `onInView` ? {
      target: t ?? undefined,
      offset: [`start end`, `end end`]
    } : undefined);
  }, [u, o, e, l, n, c]);
  Ol(s.values, r);
  Ht(() => {
    if (c) {
      return;
    }
    let e = GC(n, o);
    for (let t of AC) {
      s.values[t].set(e?.[t] ?? MC[t]);
    }
  });
  return g.useMemo(() => ({
    values: s.values,
    style: t ? NC : PC
  }), [t]);
}
function Ml(e, t, n) {
  return !(e in n) && t in n || n[e] === true;
}
function Nl(e) {
  let t = {
    parallax: {},
    styleAppear: {},
    styleTransform: {},
    presence: {
      animate: e.animate,
      initial: e.initial,
      exit: e.exit
    },
    loop: {},
    forwardedProps: {},
    targetOpacityValue: e.__targetOpacity,
    withPerspective: e.__perspectiveFX,
    inSmartComponent: e.__smartComponentFX
  };
  for (let n in e) {
    if (n === `__targetOpacity` || n === `__perspectiveFX` || n === `__smartComponentFX`) {
      continue;
    }
    let r = Qc(n);
    if (r) {
      for (let i of YC) {
        if (JC[i]?.has(r)) {
          t[i][r] = Gx(e)[n];
          break;
        }
      }
    } else {
      t.forwardedProps[n] = Gx(e)[n];
    }
  }
  t.parallax.parallaxTransformEnabled = Ml(`parallaxTransformEnabled`, `speed`, t.parallax);
  t.styleAppear.styleAppearEffectEnabled = Ml(`styleAppearEffectEnabled`, `animateOnce`, t.styleAppear);
  return t;
}
function Pl(e) {
  return B(e) && QC in e;
}
function Fl(e, t) {
  if (!e || !B(e)) {
    return t;
  }
  for (let n in e) {
    let r = e[n];
    if (!!tt(r) && !!dl(n)) {
      if (z(r.get())) {
        t[n].push(r);
      }
    }
  }
}
function Il(e) {
  return R(e) || Array.isArray(e);
}
function Ll({
  componentIdentifier: e,
  children: t
}) {
  return t(w(ew)[e] ?? {});
}
function Rl() {
  return g.useContext(tw);
}
function zl(e) {
  return e instanceof Error && (e.message.includes(`A component suspended while responding to synchronous input.`) || e.message.includes(`Minified React error #426`));
}
function Bl() {
  if (f === undefined || iw) {
    return _(`div`, {
      hidden: true,
      dangerouslySetInnerHTML: {
        __html: `<!-- SuspenseThatPreservesDOM fallback rendered -->`
      }
    });
  }
  throw ow;
}
function Vl({
  children: e
}) {
  if (w(cw)) {
    return _(O, {
      children: e
    });
  } else {
    return _(E, {
      fallback: sw,
      children: e
    });
  }
}
function Hl() {
  return _(`div`, {
    hidden: true,
    dangerouslySetInnerHTML: {
      __html: `<!-- Code boundary fallback rendered -->`
    }
  });
}
function Ul(e, t) {
  if (!A_ || Math.random() > 0.01) {
    return;
  }
  let n = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
  let r = t?.componentStack;
  _n(`published_site_load_recoverable_error`, {
    message: String(e),
    stack: n,
    componentStack: n ? undefined : r
  });
}
function Wl(...e) {
  console.error(...e);
}
function Gl() {
  return J.current() !== J.canvas;
}
function Kl({
  getErrorMessage: e,
  fallback: t,
  children: n
}) {
  if (Gl()) {
    return _(ql, {
      fallback: t,
      children: _(uw, {
        fallback: t,
        getErrorMessage: e,
        children: n
      })
    });
  } else {
    return n;
  }
}
function ql({
  children: e,
  fallback: t = lw
}) {
  if (f === undefined) {
    return _(E, {
      fallback: t,
      children: e
    });
  } else {
    return _(Vl, {
      children: e
    });
  }
}
function Jl() {
  return g.useContext(fw);
}
function Yl() {
  let e = Jl();
  return g.useMemo(() => {
    if (!e) {
      return;
    }
    let t = e;
    while (t.parent && t.parent.level > 0) {
      t = t.parent;
    }
    return t;
  }, [e]);
}
function Xl({
  children: e,
  scopeId: t,
  nodeId: n
}) {
  let r = Jl();
  let i = g.useMemo(() => ({
    level: (r?.level ?? 0) + 1,
    scopeId: t,
    nodeId: n,
    parent: r
  }), [t, n, r]);
  return _(fw.Provider, {
    value: i,
    children: e
  });
}
function Zl(e, t) {
  return `${pw}${e}:${t}`;
}
function Ql(e, t) {
  return eu(`component`, e, t);
}
function $l(e, t) {
  return eu(`override`, e, t);
}
function eu(e, t, n) {
  return `A code ${e} crashed while rendering due to the error above. To find and fix it, open the project in the editor \u2192 open Quick Actions (press Cmd+K or Ctrl+K) \u2192 paste this: ${Zl(t, n)} \u2192 click \u201CShow Layer\u201D.`;
}
function tu(e, t, n, r, i, a) {
  let o = ru(e, t, n, a);
  return o && !i && r || o && i;
}
function nu(e, t, n, r) {
  return ru(e, t, n, r);
}
function ru(e, t, n, r) {
  return !!ct(n) || n === 1 && !!r && e === t;
}
function iu(e, t, n, r, i, a) {
  let o = Jl();
  if (ct(t) || ct(n)) {
    return _(dw, {
      children: e
    });
  }
  let {
    disableCustomCode: s
  } = Kv();
  if (s && r) {
    return _(`div`, {
      style: {
        padding: `12px 16px`,
        borderWidth: 1,
        borderRadius: 6,
        borderStyle: `solid`,
        borderColor: `rgba(149, 149, 149, 0.15)`,
        backgroundColor: `rgba(149, 149, 149, 0.1)`,
        fontSize: 12,
        color: `#a5a5a5`
      },
      children: `Code component disabled`
    });
  } else {
    if (tu(t, o?.scopeId, o?.level, r ?? false, i ?? false, a ?? false)) {
      e = _(Kl, {
        getErrorMessage: Ql.bind(null, t, n),
        fallback: null,
        children: e
      });
    }
    if (i) {
      e = _(Xl, {
        scopeId: t,
        nodeId: n,
        children: e
      });
    }
    return e;
  }
}
function au(e, t, n) {
  let r = {};
  for (let [, i] of e) {
    for (let e of i) {
      let i = r[e] ?? t[e] ?? n[e];
      if (i) {
        r[e] = i;
      }
    }
  }
  return r;
}
function ou(e) {
  return !!e && !e.placement && !e.alignment;
}
function su(e) {
  switch (e) {
    case `start`:
      return `0%`;
    case `center`:
      return `-50%`;
    case `end`:
      return `-100%`;
    default:
      H(e);
  }
}
function cu(e, t = `center`) {
  switch (e) {
    case `top`:
      return `${su(t)}, -100%`;
    case `right`:
      return `0%, ${su(t)}`;
    case `bottom`:
      return `${su(t)}, 0%`;
    case `left`:
      return `-100%, ${su(t)}`;
    default:
      return `-50%, -50%`;
  }
}
function lu(e, t) {
  let n = document.elementFromPoint(e, t);
  while (n) {
    if (n === document.body) {
      return;
    }
    let e = n.getAttribute(`data-framer-cursor`);
    if (e) {
      return e;
    }
    if (n.hasAttribute(Sw)) {
      let e = n.getAttribute(Sw);
      n = n.parentElement;
      if (e) {
        n = document.getElementById(e) ?? n;
      }
    } else {
      n = n.parentElement;
    }
  }
}
function uu(e) {
  let {
    registerCursors: t
  } = w(gw);
  let n = za(() => e);
  let r = A();
  M(() => t(n, r), [t, r]);
}
function du(e) {
  return !!e && typeof e == `object` && !!(ww in e);
}
function fu(e) {
  return `${e.scopeId}:${e.nodeId}:${e.furthestExternalComponent?.scopeId}:${e.furthestExternalComponent?.nodeId}`;
}
function pu() {
  return J.current() === J.canvas;
}
function mu(e) {
  return e !== undefined && (!!e.startsWith(`#`) || !!e.startsWith(`/`) || !!e.startsWith(`.`));
}
function hu(e, t) {
  try {
    return !!new URL(e).protocol;
  } catch {}
  return t;
}
function gu(e, t, n, r) {
  if (R(e)) {
    let i = mu(e);
    if (!t.routes || !t.getRoute || !n || !i) {
      return;
    }
    let [a] = e.split(`#`, 2);
    if (a === undefined) {
      return;
    }
    let [o] = a.split(`?`, 2);
    if (o === undefined) {
      return;
    }
    let {
      routeId: s
    } = Mi(t.routes, o, undefined, r);
    return t.getRoute(s);
  }
  let {
    webPageId: i
  } = e;
  return t.getRoute?.(i);
}
function _u(e) {
  return R(e) && e.startsWith(`data:${jw}`);
}
function vu(e) {
  if (_u(e)) {
    try {
      let t = new URL(e);
      let n = t.pathname.substring(jw.length);
      let r = t.searchParams;
      let i = r.has(Dw) ? r.get(Dw) : undefined;
      let a;
      let o = r.get(Ow);
      let s = r.get(kw);
      let c = r.get(Aw);
      if (o && s && c) {
        a = {
          collection: o,
          collectionItemId: s,
          pathVariables: Object.fromEntries(new URLSearchParams(c).entries())
        };
      }
      return {
        target: n === `none` ? null : n,
        element: i === `none` ? undefined : i,
        collectionItem: a
      };
    } catch {
      return;
    }
  }
}
function yu(e, t, n) {
  let r = t.getAttribute(`data-framer-page-link-target`);
  let i;
  let a;
  if (r) {
    i = t.getAttribute(`data-framer-page-link-element`) ?? undefined;
    let e = t.getAttribute(`data-framer-page-link-path-variables`);
    if (e) {
      a = Object.fromEntries(new URLSearchParams(e).entries());
    }
  } else {
    let e = t.getAttribute(`href`);
    if (!e) {
      return false;
    }
    let n = vu(e);
    if (!n || !n.target) {
      return false;
    }
    r = n.target;
    i = n.element ?? undefined;
    a = n.collectionItem?.pathVariables;
  }
  let o = i ? t.dataset.framerSmoothScroll !== undefined : undefined;
  e(r, i, Object.assign({}, n, a), o);
  return true;
}
function bu(e) {
  if (!_u(e)) {
    return e;
  }
  let t = vu(e);
  if (!t) {
    return;
  }
  let {
    target: n,
    element: r,
    collectionItem: i
  } = t;
  if (n) {
    return {
      webPageId: n,
      hash: r ?? undefined,
      pathVariables: xu(i)
    };
  }
}
function xu(e) {
  if (!e) {
    return;
  }
  let t = {};
  for (let n in e.pathVariables) {
    let r = e.pathVariables[n];
    if (r) {
      t[n] = r;
    }
  }
  return t;
}
function Su({
  children: e
}) {
  return _(Mw.Provider, {
    value: undefined,
    children: e
  });
}
function Cu(e, n, r, i, a, o) {
  let s = w(Mw);
  let c = Yl();
  let l = t(() => ({
    scopeId: n,
    nodeId: r,
    furthestExternalComponent: c
  }), [n, r, c]);
  let u = Rt();
  let d = Bt();
  let {
    locales: f
  } = $r();
  let p = t(() => {
    let e = du(i) ? i : bu(i);
    if (e) {
      return gu(e, u, d, f);
    }
  }, [d, i, u, f]);
  let m = !pu() && !!s?.nodeId && !!l.nodeId;
  let h = C(e => {
    if (a.href) {
      e.preventDefault();
      e.stopPropagation();
      if (Wn(e)) {
        Eu(a.href, ``, `_blank`);
        return;
      }
      if (p) {
        a.navigate?.();
      } else {
        Eu(a.href, a.rel, a.target);
      }
    }
  }, [a, p]);
  let g = C(e => {
    if (a.href) {
      e.preventDefault();
      e.stopPropagation();
      Eu(a.href, ``, `_blank`);
    }
  }, [a]);
  let v = C(e => {
    if (a.href && e.key === `Enter`) {
      e.preventDefault();
      e.stopPropagation();
      if (p) {
        a.navigate?.();
      } else {
        Eu(a.href, a.rel, a.target);
      }
    }
  }, [a, p]);
  Zs(o, e => {
    if (e !== null && m) {
      e.dataset.hydrated = `true`;
    }
  }, [m]);
  let y = e;
  if (m) {
    j.forEach(e, e => {
      if (Tu(e)) {
        V(wu(s), "outerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above");
        V(wu(l), "innerLink must have nodeId defined at this point; this was verified with `shouldReplaceLink` above");
        Ew.collectNestedLink(s, l);
      }
    });
    y = j.map(e, e => {
      if (!Tu(e)) {
        return e;
      }
      let t = Du(e.type);
      let {
        children: n,
        ...r
      } = e.props;
      let i = {
        ...r,
        "data-nested-link": true,
        role: `link`,
        tabIndex: 0,
        onClick: h,
        onAuxClick: g,
        onKeyDown: v,
        as: r.as && Du(r.as)
      };
      let a = `ref` in e ? e.ref : undefined;
      return k(t, {
        ...i,
        ref: a
      }, n);
    });
  }
  return _(Mw.Provider, {
    value: l,
    children: y
  });
}
function wu(e) {
  return !ct(e?.nodeId);
}
function Tu(e) {
  return y(e) && (Du(e.type) !== e.type || Du(e.props.as) !== e.props.as);
}
function Eu(e, t, n) {
  let r = document.createElement(`a`);
  r.href = e;
  if (t) {
    r.rel = t;
  }
  if (n) {
    r.target = n;
  }
  document.body.appendChild(r);
  r.click();
  r.remove();
}
function Du(e) {
  if (e === `a`) {
    return `span`;
  } else if (Ee(e) && he(e) === `a`) {
    return P.span;
  } else {
    return e;
  }
}
function Ou(e) {
  if (e) {
    Me.read(() => {
      let t = document.getElementById(e);
      if (!t) {
        return;
      }
      let n = getComputedStyle(t);
      let r = n.getPropertyValue(`--selection-color`).trim();
      let i = n.getPropertyValue(`--selection-background-color`).trim();
      Me.render(() => {
        let t = document.querySelectorAll(`[data-framer-portal-id="${e}"]`);
        if (t.length !== 0) {
          if (r) {
            t.forEach(e => e.style.setProperty(Nw, r));
          }
          if (i) {
            t.forEach(e => e.style.setProperty(Pw, i));
          }
        }
      });
    });
  }
}
function ku(e) {
  return [`[data-framer-portal-id="${e}"] * ::selection {
    color: var(${Nw});
    background-color: var(${Pw});
}`];
}
function Au({
  triggerId: e,
  children: t
}) {
  g.useLayoutEffect(() => {
    if (e) {
      Ou(e);
    }
  }, [e]);
  return t;
}
function ju({
  component: e,
  props: t
}) {
  let n = w(gC);
  let r = k(e, t);
  if (`variant` in t && t.variant != null || !n) {
    return r;
  }
  let {
    activeVariantId: i,
    humanReadableVariantMap: a
  } = n;
  if (!i || !a) {
    return r;
  }
  let o = {};
  for (let [e, t] of Object.entries(a)) {
    o[t] = {
      variant: e
    };
  }
  return _(xC, {
    overrides: o,
    breakpoint: i,
    children: r
  });
}
function Mu(e, t) {
  if (e instanceof HTMLAnchorElement) {
    return e;
  } else if (e instanceof Element) {
    if (e === t) {
      return null;
    } else {
      return Mu(e.parentElement, t);
    }
  } else {
    return null;
  }
}
function Nu({
  children: e
}) {
  return _(Vl, {
    children: e
  });
}
function Pu(e) {
  return b(function (t, n) {
    return _(Nu, {
      children: _(e, {
        ...t,
        ref: n
      })
    });
  });
}
function Fu(e, t, n, r, i, a) {
  let {
    webPageId: o,
    hash: s,
    pathVariables: c,
    hashVariables: l
  } = n;
  return Lu(e, t, o, s, a, c, l, i, r);
}
function Iu(e, t, n, r) {
  if (!!e.routes && !!e.getRoute && mu(t)) {
    try {
      let [i, a] = t.split(`#`, 2);
      V(i !== undefined, `A href must have a defined pathname.`);
      let [o] = i.split(`?`, 2);
      V(o !== undefined, `A href must have a defined pathname.`);
      let {
        routeId: s,
        pathVariables: c,
        localeId: l
      } = Mi(e.routes, o, undefined, r);
      let u = e.getRoute(s);
      if (u) {
        return {
          routeId: s,
          route: u,
          href: t,
          elementId: a,
          pathVariables: Object.assign({}, n, c),
          locale: l ? r?.find(({
            id: e
          }) => e === l) : undefined
        };
      }
    } catch {}
  }
}
function Lu(e, t, n, r, i, a, o, s, c) {
  let l = {
    ...i,
    ...a,
    ...s?.path
  };
  let u = {
    ...i,
    ...o,
    ...s?.hash
  };
  let d = e.getRoute?.(n);
  let f = fi(d, {
    currentRoutePath: t?.path,
    currentRoutePathLocalized: t?.pathLocalized,
    currentPathVariables: t?.pathVariables,
    hash: r,
    pathVariables: l,
    hashVariables: u,
    preserveQueryParams: e.preserveQueryParams,
    siteCanonicalURL: e.siteCanonicalURL,
    localeId: c?.id
  });
  return {
    routeId: n,
    route: d,
    href: f,
    elementId: f.split(`#`, 2)[1],
    pathVariables: l,
    locale: c ?? undefined
  };
}
function Ru() {
  let e = w(Vw);
  let t = Bt()?.pathVariables;
  return e || t;
}
function zu(e, {
  webPageId: t,
  hash: n,
  pathVariables: r
}, i) {
  if (t !== e.id || n) {
    return false;
  }
  if (e.path && e.pathVariables) {
    let t = Object.assign({}, i, r);
    for (let [, n] of e.path.matchAll(Bw)) {
      if (!n || e.pathVariables[n] !== t[n]) {
        return false;
      }
    }
  }
  return true;
}
function Bu() {
  let e = s.connection || s.mozConnection || s.webkitConnection || {};
  let t = s.deviceMemory && s.deviceMemory > Ww;
  let n;
  let r;
  let i;
  function a() {
    n = e.effectiveType || ``;
    r = e.saveData || n.includes(`2g`);
    i = n === `3g` || t ? Gw : Kw;
  }
  e.addEventListener?.(`change`, a);
  a();
  let o = new IntersectionObserver(u, {
    threshold: Uw
  });
  let c = 0;
  async function l(e, t) {
    if (r) {
      return;
    }
    let {
      id: n,
      preload: i
    } = e;
    let a = Yw.get(n);
    if (!a?.size || Jw.has(n)) {
      return;
    }
    ++c;
    Jw.add(n);
    let s = i()?.catch(() => {});
    o.unobserve(t);
    qw.delete(t);
    for (let e of a) {
      o.unobserve(e);
      qw.delete(e);
    }
    a.clear();
    Yw.delete(n);
    await s;
    --c;
  }
  function u(e) {
    for (let t of e) {
      let e = t.target;
      let n = qw.get(e);
      if (!n || Jw.has(n.id)) {
        o.unobserve(e);
        qw.delete(e);
        continue;
      }
      let r = n.id;
      let a = Yw.get(r);
      let s = Yw.get(r)?.size ?? 0;
      if (t.isIntersecting) {
        if (c >= i) {
          continue;
        }
        if (a) {
          a.add(e);
        } else {
          Yw.set(r, new Set([e]));
        }
        setTimeout(l, Hw, n, e);
      } else {
        if (a) {
          a.delete(e);
        }
        if (s <= 1) {
          Yw.delete(r);
        }
      }
    }
  }
  return (e, t, n) => {
    if (!Jw.has(n)) {
      qw.set(e, {
        id: n,
        preload: t
      });
      o.observe(e);
      return () => {
        qw.delete(e);
        o.unobserve(e);
      };
    }
  };
}
function Vu(e, t) {
  let n = mu(e);
  let r = {
    href: e === `` || hu(e, n) ? e : `https://${e}`,
    target: Hu(t?.openInNewTab, n),
    rel: n ? undefined : t?.rel
  };
  if (t?.preserveParams) {
    r.href = nr(r.href ?? e);
    r[`data-framer-preserve-params`] = true;
  }
  if (t?.trackLinkClick) {
    r.onClick = () => {
      t.trackLinkClick(e);
    };
  }
  return r;
}
function Hu(e, t) {
  if (e === undefined) {
    if (t) {
      return undefined;
    } else {
      return `_blank`;
    }
  } else if (e) {
    return `_blank`;
  } else {
    return undefined;
  }
}
function Uu(e, t) {
  console.warn(_t(`Failed to resolve slug: ${e instanceof Error ? e.message : t ?? `Unknown error`}`));
}
function Wu(e, t, n) {
  try {
    let r = t?.get(e.collectionId);
    if (!r) {
      return Uu(undefined, `Couldn't find collection utils for collection id: "${e.collectionId}"`);
    }
    let i = r.getSlugByRecordId(e.collectionItemId, n ?? undefined);
    if (mt(i)) {
      return i.catch(Uu);
    } else {
      return i;
    }
  } catch (e) {
    Uu(e);
  }
}
async function Gu(e, t, n, r) {
  async function i(e) {
    if (!e) {
      return {};
    }
    let t = {};
    for (let i in e) {
      let a = e[i];
      V(a, `unresolvedSlug should be defined`);
      let o = Wu(a, r, n);
      let s = mt(o) ? await o : o;
      if (s) {
        t[i] = s;
      }
    }
    return t;
  }
  let [a, o] = await Promise.allSettled([i(e), i(t)]);
  return {
    path: a.status === `fulfilled` ? a.value : undefined,
    hash: o.status === `fulfilled` ? o.value : undefined
  };
}
function Ku(e, t, n, r, i = []) {
  function a(e) {
    if (!e) {
      return;
    }
    let t = {};
    for (let a in e) {
      let o = e[a];
      if (!o) {
        continue;
      }
      let s = Wu(o, r, n);
      if (mt(s)) {
        i.push(s);
      } else if (s) {
        t[a] = s;
      }
    }
    return t;
  }
  let o = {
    path: a(e),
    hash: a(t)
  };
  if (i.length > 0) {
    return Promise.allSettled(i);
  } else {
    return o;
  }
}
function qu() {
  let e = On();
  return C((t, n, r, i = []) => Ku(t, n, r, e, i), [e]);
}
function Ju({
  nodeId: e,
  clickTrackingId: t,
  router: n,
  href: r,
  activeLocale: i
}) {
  let a = On();
  return C(async o => {
    if (!n.pageviewEventData?.current) {
      return;
    }
    let s = n.pageviewEventData.current instanceof Promise ? await n.pageviewEventData.current : n.pageviewEventData.current;
    let c = du(r) ? r : bu(r);
    if (!du(c)) {
      return _n(`published_site_click`, {
        ...s,
        href: o ? Yu(o) : null,
        nodeId: e ?? null,
        trackingId: t || null,
        targetRoutePath: null,
        targetWebPageId: null,
        targetCollectionItemId: null
      }, `eager`);
    }
    let l = c.webPageId;
    let u = n?.getRoute?.(l);
    let d = u?.path ?? null;
    let f = null;
    if (u?.collectionId && c.pathVariables) {
      let e = a?.get(u.collectionId);
      if (!e) {
        return;
      }
      let [t] = Object.values(c.pathVariables);
      if (R(t)) {
        let n = e.getRecordIdBySlug(t, i || undefined);
        f = (mt(n) ? await n : n) ?? null;
      }
    }
    return _n(`published_site_click`, {
      ...s,
      href: o ? Yu(o) : null,
      nodeId: e ?? null,
      trackingId: t ?? null,
      targetRoutePath: d,
      targetWebPageId: l,
      targetCollectionItemId: f
    }, `eager`);
  }, [e, t, n, r, i, a]);
}
function Yu(e) {
  try {
    let t = new URL(e, K.document.baseURI);
    if (t.origin === K.location.origin) {
      return t.pathname + t.search + t.hash;
    } else {
      return t.href;
    }
  } catch {
    return e;
  }
}
function Xu(e, t, n, r, i, a, o) {
  n();
  e.navigate?.(t, r, i, a, o);
}
function Zu(e, t, n) {
  return async r => {
    let i = Wn(r);
    let a = Mu(r.target);
    let o = !a || a.getAttribute(`target`) === `_blank`;
    let s = !i && !o;
    let c = () => void t(e);
    if (!s) {
      await Uv({
        priority: `user-blocking`,
        ensureContinueBeforeUnload: true,
        continueAfter: `paint`
      });
      c();
      return;
    }
    r.preventDefault();
    n(c);
  };
}
function Qu(e, t, n, r, i, a, o, s) {
  if (!n) {
    return Vu(e, r);
  }
  let c = Iu(t, e, s, o);
  if (!c) {
    return Vu(e, r);
  }
  let {
    routeId: l,
    route: u,
    elementId: d,
    pathVariables: f,
    locale: p
  } = c;
  if (!u) {
    return Vu(e, r);
  }
  let m = fi(u, {
    currentRoutePath: n.path,
    currentRoutePathLocalized: n.pathLocalized,
    currentPathVariables: n.pathVariables,
    hash: d,
    pathVariables: f,
    preserveQueryParams: t.preserveQueryParams && !j_,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: a
  });
  let h = Hu(r.openInNewTab, true);
  let g = h === `_blank`;
  let _ = {
    pathVariables: f,
    locale: p
  };
  let v = e => Xu(t, l, () => i(l, _, false, !g), d, f, r.smoothScroll, e);
  return {
    href: m,
    target: h,
    onClick: Zu(m, r.trackLinkClick, v),
    navigate: v,
    "data-framer-page-link-current": n && zu(n, {
      webPageId: l,
      hash: d,
      pathVariables: f
    }, s) || undefined,
    preload: () => i(l, _, true, !g),
    _routeId: l,
    _pathVariables: f,
    _locale: p
  };
}
function $u(e, t, n) {
  let r = ed(e.style, t.style);
  let i = {
    ...e,
    ...t,
    ...(r && {
      style: r
    }),
    ref: n
  };
  let {
    onTap: a,
    onClick: o
  } = t;
  if (!a && !o) {
    return i;
  }
  let {
    onClick: s,
    onTap: c
  } = e;
  return {
    ...i,
    onClick: o || s ? e => {
      if (it(s)) {
        s?.(e);
      }
      o?.(e);
    } : undefined,
    onTap: a || c ? (e, t) => {
      if (it(c)) {
        c?.(e, t);
      }
      a?.(e, t);
    } : undefined
  };
}
function ed(e, t) {
  let n = B(e) ? e : undefined;
  let r = n && !st(n);
  let i = t && !st(t);
  if (!!r || !!i) {
    return {
      ...n,
      ...t
    };
  }
}
function td(e, t, n) {
  if (!t || !Mn()) {
    return e;
  }
  let {
    onClick: r,
    ...i
  } = e;
  if (r) {
    if (n) {
      return {
        ...i,
        onTap: r,
        onClick: nd
      };
    } else {
      return {
        ...i,
        onTap: r
      };
    }
  } else {
    return e;
  }
}
function nd(e) {
  let t = Mu(e.target);
  if (!!t && t.getAttribute(`target`) !== `_blank`) {
    e.preventDefault();
  }
}
function rd(e, t, n, r, i, a) {
  let o = du(e) ? e : bu(e);
  if (!du(o)) {
    if (R(e)) {
      return Vu(e).href;
    } else {
      return undefined;
    }
  }
  if (!t.getRoute || !t.currentRouteId) {
    return;
  }
  let s = t.getRoute(t.currentRouteId);
  let {
    webPageId: c,
    hash: l,
    pathVariables: u,
    hashVariables: d,
    unresolvedHashSlugs: f,
    unresolvedPathSlugs: p
  } = o;
  let m = t.getRoute(c);
  let h = p || f ? a?.(p, f) : undefined;
  if (mt(h)) {
    return;
  }
  let g = Object.assign({}, t.currentPathVariables, n, u, h?.path);
  let _ = Object.assign({}, t.currentPathVariables, n, d, h?.hash);
  return fi(m, {
    currentRoutePath: s?.path,
    currentRoutePathLocalized: s?.pathLocalized,
    currentPathVariables: t.currentPathVariables,
    hash: l,
    pathVariables: g,
    hashVariables: _,
    relative: false,
    preserveQueryParams: t.preserveQueryParams,
    onlyHash: r,
    siteCanonicalURL: t.siteCanonicalURL,
    localeId: i?.id,
    localeSlug: i?.slug
  });
}
function id() {
  return function () {
    async function e(e) {
      let t = new TextEncoder().encode(e);
      let n = await crypto.subtle.digest(`SHA-256`, t);
      return Array.from(new Uint8Array(n)).map(e => e.toString(16).padStart(2, `0`)).join(``);
    }
    function t(e) {
      let t = ``;
      for (let n = 0; n < e; n++) {
        t += `ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789`.charAt(Math.floor(Math.random() * 62));
      }
      return t;
    }
    addEventListener(`message`, async n => {
      let {
        salt: r,
        difficulty: i,
        tokenLength: a,
        maxTime: o
      } = n.data;
      let s = `0`.repeat(i);
      let c = performance.now();
      let l = true;
      while (l) {
        if (performance.now() - c > o) {
          l = false;
          postMessage({
            success: false
          });
          return;
        }
        let n = t(a);
        let i = `${Date.now()}:${n}`;
        let u = await e(r + i);
        if (u.startsWith(s)) {
          postMessage({
            success: true,
            secret: i,
            hash: u
          });
          return;
        }
      }
    });
  }.toString();
}
async function ad() {
  return new Promise((e, t) => {
    let n = URL.createObjectURL(new Blob([`(`, id(), `)()`], {
      type: `application/javascript`
    }));
    let r = new Worker(n);
    r.onmessage = t => {
      r.terminate();
      URL.revokeObjectURL(n);
      if (t.data.success) {
        e({
          secret: t.data.secret,
          hash: t.data.hash
        });
      } else {
        e(undefined);
      }
    };
    r.onerror = e => {
      r.terminate();
      URL.revokeObjectURL(n);
      t(e);
    };
    r.postMessage({
      salt: Qw,
      difficulty: $w,
      tokenLength: eT,
      maxTime: tT
    });
  });
}
function od(e) {
  let t = new Set();
  for (let n of e.elements) {
    if (!!sd(n) && !n.disabled && !!n.name && !n.name.startsWith(nT)) {
      t.add(n.name);
    }
  }
  return Array.from(t);
}
function sd(e) {
  return e instanceof HTMLSelectElement || e instanceof HTMLTextAreaElement || e instanceof HTMLInputElement && ![`file`, `submit`, `reset`, `button`, `image`].includes(e.type);
}
function cd(e, t) {
  let n = Array.from(t.keys()).filter(t => !e.includes(t));
  return [...e, ...n].map(encodeURIComponent).join(`,`);
}
function ld(e, t) {
  try {
    let n = t.cookie.match(`(^|;) ?framerFormsUTMTags=([^;]*)(;|$)`);
    if (n !== null && n[2]) {
      let t = JSON.parse(decodeURIComponent(n[2]));
      if (!t || typeof t != `object`) {
        return;
      }
      [`utm_source`, `utm_medium`, `utm_campaign`, `utm_term`, `utm_content`, `gclid`].forEach(n => {
        if (typeof t[n] == `string`) {
          e.append(n, t[n]);
        }
      });
    }
  } catch {}
}
function ud() {
  let e = g.useContext(hT);
  let t = g.useMemo(() => iT.map(e => ({
    inputRef: g.createRef(),
    originalName: e,
    methodsUsed: {
      setAttribute: false,
      valueProperty: false
    }
  })), []);
  return {
    states: t,
    convertHoneypotFieldsForSubmission: g.useCallback(() => {
      t.forEach(e => {
        let t = e.inputRef.current;
        if (t) {
          t.name = `${nT}_${e.originalName}`;
        }
      });
    }, [t]),
    replaceHoneypotWithMetadata: g.useCallback(n => {
      let r = t.length;
      let i = 0;
      let a = [];
      t.forEach(e => {
        let t = e.inputRef.current;
        if (t) {
          let r = t.name;
          let o = t.value;
          if (o) {
            i++;
            let t = {
              [oT.name]: e.originalName,
              [oT.value]: o,
              [oT.setAttribute]: e.methodsUsed.setAttribute,
              [oT.valueProperty]: e.methodsUsed.valueProperty,
              [oT.isInputEventTrusted]: e.methodsUsed.isInputEventTrusted,
              [oT.inputChangeTimeSinceModuleLoad]: e.methodsUsed.inputChangeTimeSinceModuleLoad,
              [oT.wasFilledBeforeHydration]: e.methodsUsed.wasFilledBeforeHydration
            };
            a.push(JSON.stringify(t));
          }
          n.delete(r);
          t.name = e.originalName;
        }
      });
      n.append(`${nT}_${sT.fieldData}`, `[${a.join(`,`)}]`);
      n.append(`${nT}_${sT.fieldCount}`, r.toString());
      n.append(`${nT}_${sT.fieldFilledCount}`, i.toString());
      n.append(`${nT}_${sT.hpVersion}`, rT);
      n.append(`${nT}_${sT.siteId}`, e || ``);
      n.append(`${nT}_${sT.timeToSubmissionSinceModuleLoad}`, cT());
    }, [t, e])
  };
}
function dd({
  states: e
}) {
  return _(O, {
    children: e.map(e => _(lT, {
      inputStateRef: e
    }, `hp_${e.originalName}`))
  });
}
function fd({
  router: e,
  nodeId: t,
  submitTrackingId: n
}) {
  if (e?.pageviewEventData?.current) {
    if (e.pageviewEventData.current instanceof Promise) {
      e.pageviewEventData.current.then(e => {
        pd(e, t, n);
      });
    } else {
      pd(e.pageviewEventData.current, t, n);
    }
  }
}
function pd(e, t, n) {
  return _n(`published_site_form_submit`, {
    ...e,
    nodeId: t ?? null,
    trackingId: n || null
  }, `eager`);
}
function md({
  state: e
}, {
  type: t
}) {
  switch (t) {
    case `complete`:
      if (e === `error`) {
        return mT;
      } else {
        return pT;
      }
    case `incomplete`:
      if (e === `error`) {
        return mT;
      } else {
        return fT;
      }
    case `submit`:
      return uT;
    case `success`:
      return dT;
    case `error`:
      return mT;
    default:
      H(t);
  }
}
function hd({
  state: e
}) {
  return e === `incomplete` || e === `complete`;
}
function gd(e) {
  e.preventDefault();
}
function _d(e, t) {
  let n = hu(e, false) ? e : `https://${e}`;
  let r = document.createElement(`a`);
  r.href = n;
  r.target = `_self`;
  r.style.display = `none`;
  if (`current` in t && t.current) {
    t.current.appendChild(r);
    r.click();
    r.remove();
  }
}
function vd(e) {
  if (e.children.length === 0) {
    return false;
  }
  for (let t of e.children) {
    if (t instanceof HTMLInputElement || t instanceof HTMLTextAreaElement || t instanceof HTMLSelectElement) {
      if (t.required && t.value === ``) {
        return true;
      }
    } else if (vd(t)) {
      return true;
    }
  }
  return false;
}
async function yd(e, t, n, r) {
  let i = await ad();
  if (!i) {
    throw Error(`Failed to calculate proof of work`);
  }
  let a = {
    "Framer-Site-Id": r,
    "Framer-POW": i.secret,
    "Framer-Form-Fields": cd(n, t)
  };
  let o = await fetch(e, {
    body: t,
    method: `POST`,
    headers: a
  });
  if (o.ok) {
    return o;
  }
  {
    let e = await o.json();
    let t = `Failed to submit form`;
    throw bd(e) ? Error(`${t} - ${e.error.message}`) : Error(t);
  }
}
function bd(e) {
  return typeof e == `object` && !!e && `error` in e && B(e.error) && `message` in e.error && typeof e.error.message == `string`;
}
function xd({
  EditorBar: e,
  fast: n = false
}) {
  let r = w(hT);
  let i = ee(P_, n ? yT : bT, I_);
  let a = Kv();
  let o = t(() => {
    let e = {};
    let t;
    for (t in a) {
      if (a.hasOwnProperty(t) && (t.startsWith(`editorBar`) || t.startsWith(`onPage`))) {
        e[t] = a[t];
      }
    }
    return e;
  }, [a]);
  if (!e || !r || !i) {
    return null;
  } else {
    return _(vT, {
      children: _(E, {
        children: _(e, {
          framerSiteId: r,
          features: o
        })
      })
    });
  }
}
function Sd({
  currentRoutePath: e,
  routerAPI: t,
  children: n
}) {
  let i = r();
  let a = r();
  let o = r(t);
  let s = r(null);
  o.current = t;
  c(() => {
    if (e) {
      i.current ??= new Set();
      i.current.add(e);
      a.current?.(e);
    }
  }, [e]);
  let [l] = d(() => ({
    getInitialState: () => ({
      visitedPages: i.current ?? new Set(),
      getCurrentRoutePath: () => o.current ? wd(o.current, o.current.currentRouteId, o.current.currentPathVariables) : ``,
      resolveRoute: e => o.current ? wd(o.current, e.webPageId, e.pathVariables) : ``,
      setRouteChangeHandler: e => {
        a.current = e;
      },
      sendTrackingEvent: async e => {
        if (o.current) {
          Cd(o.current.pageviewEventData.current, e);
        }
      }
    }),
    triggerStateRef: s
  }));
  return _(xT.Provider, {
    value: l,
    children: n
  });
}
async function Cd(e, t) {
  if (!vn(t.trackingId)) {
    return;
  }
  let n = e instanceof Promise ? await e : e;
  if (n) {
    _n(`published_site_trigger_invoke`, {
      ...n,
      ...t,
      trackingId: t.trackingId || null
    }, `lazy`);
  }
}
function wd(e, t, n) {
  let r = e.getRoute(t);
  if (!r || !r.path) {
    return ``;
  } else if (n) {
    return tr(r.path, n);
  } else {
    return r.path;
  }
}
function Td({
  children: e,
  loadSnippetsModule: t
}) {
  return _(MT.Provider, {
    value: t,
    children: e
  });
}
function Ed() {
  return g.useContext(MT);
}
function Dd(e) {
  return {
    start: `<!-- Snippet: ${e} -->`,
    end: `<!-- SnippetEnd: ${e} -->`
  };
}
async function Od(e, t, n = `beforeend`) {
  let r;
  let i;
  switch (n) {
    case `beforebegin`:
      V(t.parentNode, `Can't use 'beforebegin' with a referenceNode at the top level`);
      r = t.parentNode;
      i = t;
      break;
    case `afterend`:
      V(t.parentNode, `Can't use 'afterend' with a referenceNode at the top level`);
      r = t.parentNode;
      i = t.nextSibling;
      break;
    case `afterbegin`:
      r = t;
      i = t.firstChild;
      break;
    case `beforeend`:
      r = t;
      i = null;
      break;
    default:
      H(n);
  }
  let a = document.createRange();
  a.selectNodeContents(r);
  await kd(a.createContextualFragment(e), r, i);
}
async function kd(e, t, n) {
  for (let r = e.firstChild; r; r = r.nextSibling) {
    if (r instanceof HTMLScriptElement) {
      let e = Ad(r, t, n);
      if (e !== undefined) {
        await e;
      }
      continue;
    }
    let e = r.cloneNode(false);
    t.insertBefore(e, n);
    if (r.firstChild) {
      await kd(r, e, null);
    }
  }
}
function Ad(e, t, n) {
  let r = e.cloneNode(true);
  if (!e.hasAttribute(`src`) || e.hasAttribute(`async`) || e.hasAttribute(`defer`) || e.getAttribute(`type`)?.toLowerCase() === `module`) {
    t.insertBefore(r, n);
  } else {
    return jd(r, t, n);
  }
}
function jd(e, t, n) {
  return new Promise(r => {
    e.onload = e.onerror = r;
    t.insertBefore(e, n);
  });
}
function Md(e) {
  let t;
  let n;
  switch (e) {
    case `bodyStart`:
      t = OT;
      n = kT;
      break;
    case `bodyEnd`:
      t = AT;
      n = jT;
      break;
    case `headStart`:
      t = wT;
      n = TT;
      break;
    case `headEnd`:
      t = ET;
      n = DT;
      break;
  }
  let r = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  let i = null;
  let a = null;
  for (let e of r.childNodes) {
    if (e.nodeType !== Node.COMMENT_NODE) {
      continue;
    }
    let r = `<!--${e.nodeValue}-->`;
    if (r === t) {
      i = e;
    } else if (r === n) {
      a = e;
    }
  }
  return {
    start: i,
    end: a
  };
}
function Nd(e, t, n) {
  if (!t || !n) {
    return {
      start: null,
      end: null
    };
  }
  let r = null;
  let i = null;
  let {
    start: a,
    end: o
  } = Dd(e);
  let s = t.nextSibling;
  while (s && s !== n) {
    if (s.nodeType !== Node.COMMENT_NODE) {
      s = s.nextSibling;
      continue;
    }
    let e = `<!--${s.nodeValue}-->`;
    if (e === a) {
      r = s;
    } else if (e === o) {
      i = s;
      break;
    }
    s = s.nextSibling;
  }
  return {
    start: r,
    end: i
  };
}
async function Pd(e, t, n) {
  if (t.length === 0) {
    return;
  }
  let {
    start: r,
    end: i
  } = Md(e);
  let a = e === `bodyStart` || e === `bodyEnd` ? document.body : document.head;
  for (let e of t) {
    let {
      start: t,
      end: o
    } = Nd(e.id, r, i);
    let s = t && o;
    if (s && e.loadMode === `once`) {
      continue;
    }
    Fd(t, o);
    if (s) {
      await Od(e.code, o, `beforebegin`);
      continue;
    }
    let {
      start: c,
      end: l
    } = Dd(e.id);
    let u = `${c}
${e.code}
${l}`;
    let d = Ld(e.id, n, r, i);
    if (d) {
      await Od(u, d, `afterend`);
    } else {
      await Od(u, r ?? a, r ? `afterend` : `beforeend`);
    }
  }
}
function Fd(e, t) {
  if (!e || !t) {
    return;
  }
  let n = e.nextSibling;
  while (n && n !== t) {
    let e = n.nextSibling;
    if (Id(n)) {
      n.remove();
    }
    n = e;
  }
}
function Id(e) {
  if (e.nodeType !== Node.ELEMENT_NODE) {
    return true;
  }
  if (e.nodeName === `SCRIPT`) {
    let t = e.type;
    if (!t || t === `text/javascript` || t === `module`) {
      return false;
    }
  }
  return true;
}
function Ld(e, t, n, r) {
  let i = t.indexOf(e) - 1;
  if (i < 0) {
    return null;
  }
  for (let e = i; e >= 0; e--) {
    let i = t[e];
    if (!i) {
      continue;
    }
    let a = Nd(i, n, r).end;
    if (a) {
      return a;
    }
  }
  return null;
}
function Rd() {
  let e = Ed();
  return C(async (t, n, r, i) => {
    if (!e) {
      return;
    }
    let a = document.getElementById(ST);
    let o = a && a.dataset[CT] !== undefined;
    if (i && o) {
      return;
    }
    let {
      getSnippets: s,
      snippetsSorting: c
    } = await e.readMaybeAsync();
    let l = await s(t, n, r);
    for (let e in l) {
      let t = e;
      let n = l[t];
      let r = c[t];
      await Pd(t, n, r);
    }
  }, [e]);
}
function zd(e, t) {
  if (e.routeId !== t.routeId) {
    return false;
  }
  if (e.pathVariables === t.pathVariables) {
    return true;
  }
  let n = e.pathVariables || {};
  let r = t.pathVariables || {};
  return n.length === r.length && Object.keys(n).every(e => n[e] === r[e]);
}
function Bd() {
  let e = Intl.DateTimeFormat().resolvedOptions();
  NT = e.timeZone;
  PT = e.locale;
}
function Vd({
  routeId: e,
  url: t,
  pathVariables: n,
  localeId: r
}) {
  Br({
    routeId: e,
    pathVariables: n,
    localeId: r,
    paginationInfo: jr()?.paginationInfo
  }, t);
}
function Hd(e, t, n) {
  let {
    path: r
  } = t;
  if (!r) {
    return;
  }
  let {
    historyPath: i,
    hash: a,
    pathVariables: o,
    localeId: s,
    currentRoutePath: c
  } = n;
  let l = c !== undefined && c === r;
  let u = jr();
  Br({
    routeId: e,
    hash: a,
    pathVariables: o,
    localeId: s,
    queryParamBackAnchorSearch: l ? u?.queryParamBackAnchorSearch : undefined
  }, i);
}
function Ud(e, t, n, r) {
  let i = jr();
  if (!!t.path && i?.hash !== n.hash) {
    r?.();
    Br({
      routeId: e,
      hash: n.hash,
      pathVariables: n.pathVariables,
      localeId: n.localeId,
      queryParamBackAnchorSearch: i?.queryParamBackAnchorSearch,
      paginationInfo: i?.paginationInfo
    }, fi(t, n));
  }
}
function Wd() {
  if (zn() >= 17) {
    return RT;
  } else {
    return LT;
  }
}
function Gd(e = Zd) {
  let t = e => {
    if (e.persisted) {
      ef();
    }
  };
  if (In()) {
    f.addEventListener(`pageshow`, t);
    IT = Date.now() - Wd();
  }
  let n = Kd();
  let r = Qd(e);
  return function () {
    f.removeEventListener(`pageshow`, t);
    n();
    r();
  };
}
function Kd() {
  let e = f.history.scrollRestoration;
  f.history.scrollRestoration = `manual`;
  return function () {
    f.history.scrollRestoration = e;
  };
}
function qd(e) {
  return B(e) && typeof e.x == `number` && typeof e.y == `number`;
}
function Jd() {
  return {
    x: f.scrollX,
    y: f.scrollY
  };
}
function Yd() {
  let e = jr();
  if (!e) {
    return;
  }
  let {
    scrollPosition: t
  } = e;
  if (qd(t)) {
    return t;
  }
}
function Xd(e) {
  let t = jr();
  if (t) {
    Rr({
      ...t,
      scrollPosition: e
    }, undefined, true);
    if (In()) {
      IT = Date.now();
    }
  }
}
function Zd(e, t = false) {
  let n = Yd();
  if (!n || n.x !== e.x || n.y !== e.y) {
    if (In() && !t) {
      let e = Wd();
      if (Date.now() - IT < e) {
        return;
      }
    }
    Xd(e);
  }
}
function Qd(e) {
  let t = () => {
    e(Jd());
  };
  let n = () => {
    e(Jd(), true);
  };
  let r = () => {
    if (document.visibilityState === `hidden`) {
      n();
    }
  };
  document.addEventListener(`visibilitychange`, r);
  f.addEventListener(`pagehide`, n);
  let i = () => {
    document.removeEventListener(`visibilitychange`, r);
    f.removeEventListener(`pagehide`, n);
  };
  if (!(`onscrollend` in f)) {
    let e = $d(t);
    return function () {
      i();
      e();
    };
  }
  f.addEventListener(`scrollend`, t);
  return function () {
    i();
    f.removeEventListener(`scrollend`, t);
  };
}
function $d(e) {
  let t;
  let n;
  function r() {
    clearTimeout(t);
    t = undefined;
    n = undefined;
  }
  let i = () => {
    let t = n;
    r();
    if (t !== undefined && Mr(jr()) === t) {
      e();
    }
  };
  let a = () => {
    let e = Mr(jr());
    if (e === undefined) {
      r();
      return;
    }
    clearTimeout(t);
    n = e;
    let a = In() ? Wd() : 100;
    t = f.setTimeout(i, a);
  };
  f.addEventListener(`scroll`, a);
  return function () {
    f.removeEventListener(`scroll`, a);
    r();
  };
}
function ef() {
  let e = Yd();
  if (e) {
    f.scrollTo(e.x, e.y);
    return true;
  } else {
    return false;
  }
}
function tf(e, t) {
  let n = t ? {
    behavior: `smooth`,
    block: `start`,
    inline: `nearest`
  } : undefined;
  e.scrollIntoView(n);
}
function nf(e, t) {
  let n = e && document.getElementById(e);
  if (n) {
    tf(n, t);
    return true;
  }
}
function rf(e, t, n) {
  if (n !== `preserve-scroll-position`) {
    Me.render(() => {
      if ((n !== `restore-scroll-position` || !ef()) && !nf(e, t)) {
        f.scrollTo(0, 0);
      }
    }, false, true);
  }
}
function af(e, t) {
  Me.read(() => {
    if (f.scrollY === 0 && f.scrollX === 0) {
      Me.render(() => {
        if (!ef()) {
          nf(e, t);
        }
      }, false, true);
    }
  });
}
function of(e) {
  let t = Kv().scrollRestoration;
  let n = r(undefined);
  let i = r(false);
  let a = !!t && !e;
  let o = C(e => {
    n.current = e;
    if (a) {
      i.current = true;
    }
  }, [a]);
  let s = C((e, t = false) => {
    if (!i.current) {
      Zd(e, t);
    }
  }, []);
  let c = C(() => {
    if (a) {
      i.current = true;
    }
  }, [a]);
  let l = C(() => n.current !== undefined || i.current, []);
  let u = C((e, t) => {
    let r = n.current;
    if (!!r && r.routeId === e && r.remountKey === t) {
      n.current = undefined;
      i.current = false;
      rf(r.hash, r.shouldSmoothScroll, r.behavior);
    }
  }, []);
  M(() => {
    if (a) {
      return Gd(s);
    }
  }, [a, s]);
  return {
    usesCustomScrollRestoration: a,
    isNavigationCommitPending: l,
    onHistoryTraversal: c,
    scheduleScroll: o,
    commitNavigationScroll: u
  };
}
function sf({
  currentRouteId: e,
  remountKey: t,
  scrollRestoration: n
}) {
  let {
    commitNavigationScroll: r,
    usesCustomScrollRestoration: i
  } = n;
  M(() => {
    r(e, t);
  });
  c(() => {
    if (i) {
      af(f.location.hash.slice(1) || undefined, false);
    }
  }, []);
  return null;
}
function cf() {
  let [e, t] = g.useState(0);
  return [e, g.useCallback(() => t(e => e + 1), [])];
}
function lf(e) {
  if (!e) {
    return k_;
  }
  let t = false;
  return () => {
    if (!t) {
      t = true;
      e?.();
    }
  };
}
function uf(e) {
  let t = Kr(e);
  let n = r(undefined);
  let i = C(() => {
    n.current?.abort();
    n.current = undefined;
  }, []);
  return {
    startNavigation: C(async (e, r, a, o = true) => {
      i();
      let s = o ? new AbortController() : undefined;
      n.current = s;
      let c = s?.signal;
      let l = Gt(c);
      r.promise.finally(l);
      if (a === undefined) {
        e(c);
        return r.promise;
      }
      let u;
      let d = new Promise((e, t) => {
        u = e;
        c?.addEventListener(`abort`, t);
      }).catch(k_);
      t(d, s, a);
      e(c);
      await r.promise;
      if (c?.aborted) {
        return;
      }
      let p = f.navigation?.transition;
      u();
      try {
        await p?.finished;
      } catch (e) {
        console.error(`Navigation transition failed`, e);
      }
      if (!c?.aborted) {
        cy();
      }
    }, [i, t]),
    cancelPendingNavigation: i
  };
}
function df({
  defaultPageStyle: e,
  disableHistory: n,
  initialPathVariables: i,
  initialRoute: a,
  notFoundPage: o,
  collectionUtils: s,
  routes: u,
  initialLocaleId: d,
  initialCollectionItemId: p,
  locales: h = q_,
  preserveQueryParams: g = false,
  LayoutTemplate: v,
  EditorBar: y,
  siteCanonicalURL: b,
  adaptLayoutToTextDirection: x
}) {
  wi();
  Vr({
    disabled: n,
    routeId: a,
    initialPathVariables: i,
    initialLocaleId: d
  });
  let S = Er();
  let [w, E] = cf();
  let D = kr(`framer-route-change`);
  let O = t(() => !Kv().synchronousNavigationOnDesktop || !Un() ? m : e => e(), []);
  let k = Rd();
  let A = r(true);
  let j = r();
  let ee = r(a);
  let te = r(i);
  let N = r(d);
  let ne = of(n);
  let {
    isNavigationCommitPending: P,
    usesCustomScrollRestoration: re
  } = ne;
  let {
    startNavigation: ie,
    cancelPendingNavigation: ae
  } = uf(re);
  let oe = ne.scheduleScroll;
  let se = N.current;
  let ce = t(() => h.find(({
    id: e
  }) => se ? e === se : e === J_) ?? null, [se, h]);
  let le = ce?.textDirection ?? `ltr`;
  let ue = x ? le : `ltr`;
  M(() => {
    if (x) {
      document.documentElement.setAttribute(`dir`, le);
    }
  }, [le, x]);
  let de = Wr();
  let fe = t(() => ({
    activeLocale: ce,
    locales: h,
    setLocale: async e => {
      let t = D({
        localized: true
      });
      await Uv({
        priority: `user-blocking`,
        continueAfter: `paint`
      });
      let r;
      if (R(e)) {
        r = e;
      } else if (B(e)) {
        r = e.id;
      }
      let i = h.find(({
        id: e
      }) => e === J_);
      let a = h.find(({
        id: e
      }) => e === r);
      if (!a) {
        return;
      }
      let o = ee.current;
      let s = u[o];
      if (s) {
        try {
          let e = await de({
            currentLocale: ce,
            nextLocale: a,
            route: s,
            routeId: o,
            defaultLocale: i,
            pathVariables: te.current,
            preserveQueryParams: g
          });
          if (!e) {
            return;
          }
          let r = e.path;
          A.current = false;
          te.current = e.pathVariables;
          N.current = a.id;
          j.current = r;
          let c = s.path && e.pathVariables ? tr(s.path, e.pathVariables) : s.path;
          oe({
            routeId: o,
            remountKey: `${a.id}${c}`,
            hash: undefined,
            shouldSmoothScroll: false,
            behavior: `preserve-scroll-position`
          });
          ie(() => {
            S(o, o, () => O(E));
          }, t, n ? undefined : r ? () => {
            Vd({
              routeId: o,
              url: r,
              pathVariables: e.pathVariables,
              localeId: a.id
            });
          } : undefined, false);
        } catch {}
      }
    }
  }), [ce, n, E, h, g, u, oe, ie, S, D, O, de]);
  let pe = C((e, t, n, r, i, a, o, s, c) => {
    A.current = false;
    let l = ee.current;
    let d = u[e];
    let f = Wt(d, n);
    let p = d?.path && i ? tr(d.path, i) : d?.path;
    ee.current = e;
    te.current = i;
    N.current = t;
    j.current = r;
    oe({
      routeId: e,
      remountKey: `${t}${p}`,
      hash: f,
      shouldSmoothScroll: s ?? false,
      behavior: a ? re ? `restore-scroll-position` : `preserve-scroll-position` : `scroll-to-hash-or-top`
    });
    if (a) {
      ae();
      O(E);
      return;
    }
    ie(t => {
      S(l, e, () => O(E), t);
    }, o, c, true);
  }, [E, u, re, oe, ie, S, O, ae]);
  Hr(ne, ee, pe);
  c(() => {
    if (n) {
      return;
    }
    let e = () => {
      let e = jr();
      let t = f.location.hash === `` ? undefined : f.location.hash.slice(1);
      if (!e || Wt(u[e.routeId], e.hash) !== t) {
        zr({
          ...(e || (Pr() ?? {
            routeId: ee.current,
            pathVariables: te.current,
            localeId: N.current
          })),
          hash: t,
          scrollPosition: undefined
        });
      }
    };
    f.addEventListener(`hashchange`, e);
    return () => f.removeEventListener(`hashchange`, e);
  }, [n, u]);
  let me = C(async (e, t, r, i, a) => {
    let o = u[e];
    let s = xt(o?.page) ? o.page.getStatus() : undefined;
    let c = s?.hasRendered;
    let l = D({
      cached: c,
      preloaded: c ? undefined : s?.hasLoaded
    });
    let d = lf(a);
    Uv({
      priority: `background`,
      ensureContinueBeforeUnload: true,
      continueAfter: `paint`
    }).then(d);
    await Uv({
      priority: `user-blocking`,
      continueAfter: `paint`
    });
    if (r) {
      let e = new Set();
      let t = o?.path ?? `/`;
      for (let n of t.matchAll(Jv)) {
        let t = n[1];
        if (t === undefined) {
          throw Error(`A matching path variable should not be undefined`);
        }
        e.add(t);
      }
      r = Object.fromEntries(Object.entries(r).filter(([t]) => e.has(t)));
    }
    let f = Wt(o, t);
    let p = te.current;
    let m = N.current;
    if (zd({
      routeId: ee.current,
      pathVariables: p
    }, {
      routeId: e,
      pathVariables: r
    })) {
      let a = P();
      if (a) {
        let t = o?.path && r ? tr(o.path, r) : o?.path;
        oe({
          routeId: e,
          remountKey: `${m}${t}`,
          hash: f,
          shouldSmoothScroll: i ?? false,
          behavior: `scroll-to-hash-or-top`
        });
      } else {
        ae();
      }
      l.ignore?.();
      if (!a && re) {
        rf(f, i, `scroll-to-hash-or-top`);
      }
      let s = u[e];
      if (!n && s) {
        Ud(e, s, {
          currentRoutePath: s.path,
          currentRoutePathLocalized: s.pathLocalized,
          currentPathVariables: p,
          pathVariables: r,
          hash: t,
          localeId: m,
          preserveQueryParams: g,
          siteCanonicalURL: b
        }, d);
      }
      if (!a && !re) {
        rf(f, i, `scroll-to-hash-or-top`);
      }
      return;
    }
    if (!o) {
      return;
    }
    let _ = u[ee.current];
    let v = ui(b) + fi(o, {
      currentRoutePath: _?.path,
      currentRoutePathLocalized: _?.pathLocalized,
      currentPathVariables: p,
      hash: t,
      pathVariables: r,
      localeId: m,
      localeSlug: h.find(({
        id: e
      }) => e === m)?.slug,
      preserveQueryParams: g,
      relative: false,
      siteCanonicalURL: b
    });
    pe(e, m, t, v, r, false, l, i, n ? undefined : () => {
      d();
      Hd(e, o, {
        historyPath: v,
        currentRoutePath: _?.path,
        hash: t,
        pathVariables: r,
        localeId: m
      });
    });
  }, [ae, u, h, pe, n, g, b, D, re, P, oe]);
  let he = It(u);
  let ge = ee.current;
  let F = j.current;
  let _e = te.current;
  let ve = u[ge];
  let ye = ve?.path;
  let be = FT(ve, ge, F, _e, ce, p);
  let xe = A.current;
  c(() => {
    k(ge, _e ?? {}, fe.activeLocale, xe);
  }, [k, ge, _e, fe, xe]);
  let I = t(() => ({
    navigate: me,
    getRoute: he,
    currentRouteId: ge,
    currentPathVariables: _e,
    routes: u,
    collectionUtils: s,
    preserveQueryParams: g,
    pageviewEventData: be,
    siteCanonicalURL: b,
    isInitialNavigation: xe
  }), [me, he, ge, _e, u, s, g, b, be, xe]);
  if (!ve) {
    throw Error(`Router cannot find route for ${ge}`);
  }
  let Se = !ce || !ve.includedLocales || ve.includedLocales.includes(ce.id);
  let L = ye && _e ? tr(ye, _e) : ye;
  let Ce = `${se}${L}`;
  let we = za(() => ({
    ...e,
    display: `contents`
  }));
  return _(Lt, {
    api: I,
    children: _(_y.Provider, {
      value: fe,
      children: _(vy.Provider, {
        value: ue,
        children: _(bw, {
          children: _(ai, {
            routerRenderKey: w,
            isNavigationCommitPending: ne.isNavigationCommitPending,
            children: T(Sd, {
              currentRoutePath: L,
              routerAPI: I,
              children: [y && _(xd, {
                EditorBar: y,
                fast: true
              }), _(aw, {
                children: T(Vl, {
                  children: [_(rb.Start, {}), _(sf, {
                    currentRouteId: ge,
                    remountKey: Ce,
                    scrollRestoration: ne
                  }), _(ab, {
                    notFoundPage: o,
                    defaultPageStyle: e,
                    routerRenderKey: w,
                    children: _(ff, {
                      LayoutTemplate: v,
                      webPageId: ve?.abTestingVariantId ?? ge,
                      style: e,
                      children: t => _(l, {
                        children: Se ? ki(ve.page, t ? we : e) : o && ki(o, e)
                      }, Ce)
                    })
                  }), y && _(xd, {
                    EditorBar: y
                  }), _(bi, {}), _(rb.End, {})]
                })
              })]
            })
          })
        })
      })
    })
  });
}
function ff({
  LayoutTemplate: e,
  webPageId: t,
  style: n,
  children: r
}) {
  if (e) {
    return _(e, {
      webPageId: t,
      style: n,
      children: r
    });
  } else {
    return r(false);
  }
}
function pf(e) {
  return new Promise((t, n) => {
    try {
      new URL(e);
      let r = new Image();
      r.onload = () => t();
      r.onerror = n;
      r.src = e;
    } catch (e) {
      n(e);
    }
  });
}
function mf(e) {
  return typeof e == `object` && !!e;
}
function hf(e, t) {
  if (t === ``) {
    return e;
  }
  let n = t.split(/[.[\]]+/u).filter(e => e.length > 0);
  let r = e;
  for (let e of n) {
    if (!mf(r)) {
      return;
    }
    r = r[e];
  }
  return r;
}
function gf(e) {
  return `${e.credentials}:${e.url}`;
}
function _f(e) {
  return R(e) && !Number.isNaN(Number(e));
}
function vf(e, t) {
  switch (e) {
    case `string`:
      return R(t) || z(t);
    case `color`:
      return R(t);
    case `boolean`:
      return at(t);
    case `number`:
      return z(t) || _f(t);
    case `link`:
    case `image`:
      return R(t) && hu(t, false);
    default:
      return false;
  }
}
function yf(e, t) {
  if (e.status === `loading`) {
    return t.fallbackValue;
  }
  if (e.status === `error`) {
    throw e.error;
  }
  let n = hf(e.data, t.resultKeyPath);
  if (ct(n)) {
    throw Error(`Key '${t.resultKeyPath}' not found in response`);
  }
  if (!vf(t.resultOutputType, n)) {
    throw Error(`Resolved value '${n}' is not valid for type '${t.resultOutputType}'`);
  }
  return n;
}
function bf(e, t) {
  if (J.current() === J.canvas) {
    return false;
  }
  let n = Math.max(t * 1000, BT);
  return Date.now() >= e + n;
}
function xf(e) {
  let {
    RootComponent: t,
    isWebsite: n,
    environment: r,
    routeId: i,
    framerSiteId: a,
    pathVariables: o,
    routes: s,
    collectionUtils: c,
    notFoundPage: l,
    isReducedMotion: u = false,
    skipAnimations: d = false,
    includeDataObserver: f = false,
    localeId: p,
    locales: m,
    preserveQueryParams: h,
    EditorBar: v,
    defaultPageStyle: y,
    disableHistory: b,
    LayoutTemplate: x,
    siteCanonicalURL: S,
    adaptLayoutToTextDirection: C,
    loadSnippetsModule: w,
    initialCollectionItemId: T
  } = e;
  g.useEffect(() => {
    if (!n) {
      Mb.start();
    }
  }, []);
  if (n) {
    return _(Yr, {
      value: r ?? `preview`,
      children: _(Pe, {
        reducedMotion: d ? `always` : u ? `user` : `never`,
        skipAnimations: d,
        children: _(Dn, {
          collectionUtils: c,
          children: _(GT, {
            children: _(hT.Provider, {
              value: a,
              children: _(Td, {
                loadSnippetsModule: w,
                children: _(df, {
                  initialRoute: i,
                  initialPathVariables: o,
                  initialLocaleId: p,
                  initialCollectionItemId: T,
                  routes: s,
                  collectionUtils: c,
                  notFoundPage: l,
                  locales: m,
                  defaultPageStyle: y ?? {
                    minHeight: `100vh`,
                    width: `auto`
                  },
                  preserveQueryParams: h,
                  EditorBar: v,
                  disableHistory: b,
                  LayoutTemplate: x,
                  siteCanonicalURL: S,
                  adaptLayoutToTextDirection: C
                })
              })
            })
          })
        })
      })
    });
  } else {
    return _(f ? pC : g.Fragment, {
      children: _(zt, {
        routes: s,
        children: _(rC, {
          children: g.isValidElement(t) ? t : g.createElement(t, {
            key: i
          })
        })
      })
    });
  }
}
function Sf(e, t) {
  let n = Rt();
  let {
    activeLocale: r
  } = $r();
  let i = qu();
  return Zr(() => {
    let t = [];
    let a = e => {
      if (e) {
        if (R(e) || du(e)) {
          return rd(e, n, undefined, undefined, r, o);
        } else {
          return rd(e.href, n, e.implicitPathVariables, e.refKey, r, o);
        }
      }
    };
    function o(e, n) {
      return i(e, n, r, t);
    }
    let s = e(a);
    if (t.length > 0) {
      throw Promise.allSettled(t);
    }
    return s;
  }, [n, r, i, ...t]);
}
function Cf(e) {
  return {
    trace(...t) {
      return Qx.getLogger(e)?.trace(...t);
    },
    debug(...t) {
      return Qx.getLogger(e)?.debug(...t);
    },
    info(...t) {
      return Qx.getLogger(e)?.info(...t);
    },
    warn(...t) {
      return Qx.getLogger(e)?.warn(...t);
    },
    error(...t) {
      return Qx.getLogger(e)?.error(...t);
    },
    get enabled() {
      return Qx.getLogger(e) !== undefined;
    }
  };
}
function wf() {
  if (!Symbol.dispose) {
    Object.defineProperty(Symbol, "dispose", {
      value: Symbol.for(`Symbol.dispose`),
      writable: false,
      enumerable: false,
      configurable: false
    });
  }
  return Symbol.dispose;
}
function Tf() {
  return qT.priority;
}
function Ef(e) {
  let t = qT;
  qT = e;
  return {
    [wf()]() {
      qT = t;
    }
  };
}
function Df(e = qT.priority, t = qT.canYield) {
  if (!!t && e !== undefined) {
    return Uv({
      batch: true,
      priority: Kn(e)
    });
  }
}
function Of(e) {
  var t = [];
  try {
    Oe(t, Ef({
      priority: qT.priority,
      canYield: false
    }));
    let n = e.next();
    V(n.done, `Generator must not yield`);
    return n.value;
  } catch (e) {
    var n = e;
    var r = true;
  } finally {
    Ae(t, n, r);
  }
}
async function kf(e, t, n = qT.priority, r = qT.canYield) {
  let i = {
    priority: n,
    canYield: r
  };
  let a = t;
  if (a === undefined) {
    var o = [];
    try {
      Oe(o, Ef(i));
      a = e.next();
    } catch (e) {
      var s = e;
      var c = true;
    } finally {
      Ae(o, s, c);
    }
  }
  while (!a.done) {
    var l = [];
    try {
      let t = await a.value;
      let o = Df(n, r);
      if (o) {
        await o;
      }
      Oe(l, Ef(i));
      a = e.next(t);
    } catch (e) {
      var u = e;
      var d = true;
    } finally {
      Ae(l, u, d);
    }
  }
  return a.value;
}
function Af(e, t = qT.priority, n = qT.canYield) {
  var r = [];
  try {
    Oe(r, Ef({
      priority: t,
      canYield: n
    }));
    let i = e.next();
    if (i.done) {
      return i.value;
    } else {
      return kf(e, i, t, n);
    }
  } catch (e) {
    var i = e;
    var a = true;
  } finally {
    Ae(r, i, a);
  }
}
function* jf(e, t = qT.priority) {
  let n = {};
  let r = Object.keys(e);
  let i = [];
  for (let a of r) {
    let r = e[a];
    if (ft(r)) {
      let e = r.next();
      if (e.done) {
        n[a] = e.value;
      } else {
        i.push(kf(r, e, t).then(e => {
          n[a] = e;
        }));
      }
    } else {
      n[a] = r;
    }
  }
  if (i.length > 0) {
    yield Promise.all(i);
  }
  return n;
}
function* Mf(e, t = qT.priority) {
  let n = [];
  let r = e.keys();
  let i = [];
  for (let a of r) {
    let r = Df(t);
    if (r) {
      yield r;
    }
    let o = e[a];
    if (ft(o)) {
      let e = o.next();
      if (e.done) {
        n[a] = e.value;
      } else {
        i.push(kf(o, e, t).then(e => {
          n[a] = e;
        }));
      }
    } else {
      n[a] = o;
    }
  }
  if (i.length > 0) {
    yield Promise.all(i);
  }
  return n;
}
function Nf(e) {
  return If(e) || zf(e);
}
function Pf(e) {
  return ot(e) && e.every(B);
}
function Ff(e) {
  return B(e) && it(e.read) && it(e.preload);
}
function If(e) {
  return Pf(e) || Ff(e);
}
function Lf(e) {
  return B(e) && B(e.schema);
}
function Rf(e) {
  return B(e) && B(e.collectionByLocaleId);
}
function zf(e) {
  return Lf(e) || Rf(e);
}
function Bf(e, t, n) {
  let r = e.value.length;
  let i = t.value.length;
  if (r < i) {
    return -1;
  }
  if (r > i) {
    return 1;
  }
  for (let i = 0; i < r; i++) {
    let r = e.value[i];
    let a = t.value[i];
    let o = hp(r, a, n);
    if (o !== 0) {
      return o;
    }
  }
  return 0;
}
function Vf(e, t) {
  switch (e?.type) {
    case `array`:
      return {
        type: `array`,
        value: e.value.map(e => JT.cast(e, t.definition))
      };
  }
  return null;
}
function Hf(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function Uf(e) {
  switch (e?.type) {
    case `boolean`:
      return e;
    case `number`:
    case `string`:
      return {
        type: `boolean`,
        value: !!e.value
      };
  }
  return null;
}
function Wf(e) {
  return Uf(e)?.value ?? false;
}
function Gf(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function Kf(e) {
  switch (e?.type) {
    case `color`:
      return e;
  }
  return null;
}
function qf(e, t) {
  let n = new Date(e.value);
  let r = new Date(t.value);
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function Jf(e) {
  switch (e?.type) {
    case `date`:
      return e;
    case `number`:
    case `string`:
      {
        let t = new Date(e.value);
        if (dt(t)) {
          return {
            type: `date`,
            value: t.toISOString()
          };
        } else {
          return null;
        }
      }
  }
  return null;
}
function Yf(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function Xf(e) {
  switch (e?.type) {
    case `enum`:
      return e;
    case `string`:
      return {
        type: `enum`,
        value: e.value
      };
  }
  return null;
}
function Zf(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function Qf(e) {
  switch (e?.type) {
    case `file`:
      return e;
  }
  return null;
}
function $f(e, t) {
  let n = JSON.stringify(e.value);
  let r = JSON.stringify(t.value);
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function ep(e) {
  switch (e?.type) {
    case `link`:
      return e;
    case `string`:
      try {
        let {
          protocol: t
        } = new URL(e.value);
        if (t === `http:` || t === `https:`) {
          return {
            type: `link`,
            value: e.value
          };
        } else {
          return null;
        }
      } catch {
        return null;
      }
  }
  return null;
}
function tp(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function np(e) {
  switch (e?.type) {
    case `number`:
    case `string`:
      {
        let t = Number(e.value);
        if (Number.isFinite(t)) {
          return {
            type: `number`,
            value: t
          };
        } else {
          return null;
        }
      }
  }
  return null;
}
function rp(e) {
  return np(e)?.value ?? null;
}
function ip(e, t, n) {
  let r = Object.keys(e.value).sort();
  let i = Object.keys(t.value).sort();
  if (r.length < i.length) {
    return -1;
  }
  if (r.length > i.length) {
    return 1;
  }
  for (let a = 0; a < r.length; a++) {
    let o = r[a];
    let s = i[a];
    if (o < s) {
      return -1;
    }
    if (o > s) {
      return 1;
    }
    let c = hp(e.value[o] ?? null, t.value[s] ?? null, n);
    if (c !== 0) {
      return c;
    }
  }
  return 0;
}
function ap(e, t) {
  switch (e?.type) {
    case `object`:
      {
        let n = {};
        let r = Object.entries(t.definitions);
        for (let [t, i] of r) {
          let r = e.value[t] ?? null;
          n[t] = JT.cast(r, i);
        }
        return {
          type: `object`,
          value: n
        };
      }
  }
  return null;
}
function op(e, t) {
  let n = JSON.stringify(e.value);
  let r = JSON.stringify(t.value);
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function sp(e) {
  switch (e?.type) {
    case `responsiveimage`:
      return e;
  }
  return null;
}
function cp(e, t) {
  let n = e.value;
  let r = t.value;
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function lp(e) {
  switch (e?.type) {
    case `richtext`:
      return e;
  }
  return null;
}
function up(e, t) {
  let n = e.value;
  let r = t.value;
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function dp(e) {
  switch (e?.type) {
    case `vectorsetitem`:
      return e;
  }
  return null;
}
function fp(e, t, n) {
  let r = e.value;
  let i = t.value;
  if (n.type === 0) {
    r = e.value.toLowerCase();
    i = t.value.toLowerCase();
  }
  if (r < i) {
    return -1;
  } else {
    return +(r > i);
  }
}
function pp(e) {
  switch (e?.type) {
    case `string`:
      return e;
    case `number`:
      return {
        type: `string`,
        value: String(e.value)
      };
  }
  return null;
}
function mp(e) {
  return pp(e)?.value ?? null;
}
function hp(e, t, n) {
  if (lt(e) || lt(t)) {
    V(e === t);
    return 0;
  }
  switch (e.type) {
    case `array`:
      V(e.type === t.type);
      return Bf(e, t, n);
    case `boolean`:
      V(e.type === t.type);
      return Hf(e, t);
    case `color`:
      V(e.type === t.type);
      return Gf(e, t);
    case `date`:
      V(e.type === t.type);
      return qf(e, t);
    case `enum`:
      V(e.type === t.type);
      return Yf(e, t);
    case `file`:
      V(e.type === t.type);
      return Zf(e, t);
    case `link`:
      V(e.type === t.type);
      return $f(e, t);
    case `number`:
      V(e.type === t.type);
      return tp(e, t);
    case `object`:
      V(e.type === t.type);
      return ip(e, t, n);
    case `responsiveimage`:
      V(e.type === t.type);
      return op(e, t);
    case `richtext`:
      V(e.type === t.type);
      return cp(e, t);
    case `vectorsetitem`:
      V(e.type === t.type);
      return up(e, t);
    case `string`:
      V(e.type === t.type);
      return fp(e, t, n);
    default:
      H(e);
  }
}
async function gp(e, t) {
  if (Ff(e)) {
    await e.preload(t);
    return e.read(t);
  } else {
    return e;
  }
}
function _p(e) {
  return e.includes($T);
}
function vp(e) {
  if (!zf(e) || !e.id) {
    return;
  }
  let t = ZT.get(e.id);
  if (!t) {
    ZT.set(e.id, new WeakRef(e));
    return e.id;
  }
  if (t.deref() === e) {
    return e.id;
  }
}
function yp(e) {
  let t = vp(e);
  if (t) {
    return t;
  }
  let n = QT.get(e);
  if (n) {
    return n;
  }
  let r = `${$T}${Math.random().toString(16).slice(2)}`;
  QT.set(e, r);
  return r;
}
function bp(e, t) {
  if (If(e)) {
    let n = yp(e) + (t?.id ?? J_);
    let r = eE.get(n);
    if (r) {
      return r;
    }
    let i = new XT(e, t);
    eE.set(n, i);
    return i;
  }
  if (Lf(e)) {
    return e;
  }
  if (Rf(e)) {
    while (t) {
      let n = e.collectionByLocaleId[t.id];
      if (n) {
        return n;
      }
      t = t.fallback;
    }
    return e.collectionByLocaleId.default;
  }
  H(e, `Unsupported collection type`);
}
function xp(e) {
  return e;
}
function Sp(e) {
  return it(e.getHash);
}
function G(e, ...t) {
  let n = `${e}(`;
  for (let e = 0; e < t.length; e++) {
    if (e > 0) {
      n += `, `;
    }
    let r = t[e];
    if (B(r) && Sp(r)) {
      n += r.getHash();
      continue;
    }
    n += JSON.stringify(r) ?? ``;
  }
  return xp(`${n})`);
}
function Cp(e) {
  if (e === undefined) {
    return;
  }
  if (typeof e != `function`) {
    return e;
  }
  let t = e();
  return () => e() ?? t;
}
function wp(e) {
  if (e !== undefined) {
    return Kn(e);
  }
}
function Tp(e, t) {
  return {
    collectionId: yp(e),
    pointer: t
  };
}
function Ep(e) {
  return B(e) && R(e.collectionId);
}
function Dp(e, t) {
  return {
    collectionId: yp(e),
    pointer: t
  };
}
function Op(e) {
  return B(e) && R(e.collectionId);
}
function kp(e, t) {
  let n = new Map();
  function r(e) {
    if (B(e)) {
      if (e.type === `Collection` && Nf(e.data)) {
        let r = bp(e.data, t);
        let i = yp(r);
        n.set(i, r);
      } else {
        for (let t in e) {
          let n = e[t];
          r(n);
        }
      }
    } else if (ot(e)) {
      for (let t of e) {
        r(t);
      }
    }
  }
  r(e);
  return n;
}
function Ap(e) {
  return e;
}
function jp(e) {
  return e;
}
function Mp(e) {
  return e;
}
function Np() {
  return 25;
}
function Pp() {
  return 12500;
}
function Fp(e) {
  return Array(e).fill({
    type: `All`
  });
}
function Ip(e) {
  return e;
}
function Lp(e, t) {
  if (e) {
    return;
  }
  if (typeof t == `function`) {
    try {
      t = t();
    } catch {
      t = `(assert message threw)`;
    }
  }
  if (typeof t == `string` && t.length > 2048) {
    t = `${t.slice(0, 2048)}…`;
  }
  let n = new sD(t ? `Assertion Error: ${t}` : `Assertion Error`);
  if (n.stack) {
    try {
      let e = n.stack.split(`
`);
      if (e[1]?.includes(`assert`)) {
        e.splice(1, 1);
        n.stack = e.join(`
`);
      } else if (e[0]?.includes(`assert`)) {
        e.splice(0, 1);
        n.stack = e.join(`
`);
      }
    } catch {}
  }
  throw n;
}
function Rp(e) {
  let t = new Set();
  if (!e) {
    return t;
  }
  Lp(e.type === `array`, () => `ScalarIntersection expects an array, got: ${e.type}`);
  for (let n of e.value) {
    if (n) {
      Lp(n.type === `string`, () => `ScalarIntersection expects an array of strings, got an array with: ${n.type}`);
      t.add(n.value);
    }
  }
  return t;
}
function zp(e, t) {
  switch (e?.type) {
    case `array`:
      for (let n of e.value) {
        zp(n, t);
      }
      return;
    case `object`:
      for (let n in e.value) {
        zp(e.value[n], t);
      }
      return;
    case `richtext`:
      t.preloadRichTextValue(e);
      return;
    case `vectorsetitem`:
      t.preloadVectorSetItemValue(e);
      return;
  }
}
function Bp(e) {
  if (e.collection) {
    return `"${e.collection}"."${e.name}"`;
  } else {
    return `"${e.name}"`;
  }
}
function Vp(e) {
  if (typeof e.value == `string`) {
    return `'${e.value}'`;
  } else {
    return e.value;
  }
}
function Hp(e) {
  return `${e.functionName}(${e.arguments.map(e => qp(e)).join(`, `)})`;
}
function Up(e) {
  let t = `CASE`;
  if (e.value) {
    t += ` ${qp(e.value)}`;
  }
  for (let n of e.conditions) {
    t += ` WHEN ${qp(n.when)} THEN ${qp(n.then)}`;
  }
  if (e.else) {
    t += ` ELSE ${qp(e.else)}`;
  }
  t += ` END`;
  return t;
}
function Wp(e) {
  let t = qp(e.value);
  return `${e.operator.toUpperCase()} ${t}`;
}
function Gp(e) {
  let t = qp(e.left);
  let n = qp(e.right);
  return `${t} ${e.operator.toUpperCase()} ${n}`;
}
function Kp(e) {
  return `CAST(${qp(e.value)} as ${e.dataType})`;
}
function qp(e) {
  switch (e.type) {
    case `Identifier`:
      return Bp(e);
    case `LiteralValue`:
      return Vp(e);
    case `FunctionCall`:
      return Hp(e);
    case `Case`:
      return Up(e);
    case `UnaryOperation`:
      return Wp(e);
    case `BinaryOperation`:
      return Gp(e);
    case `TypeCast`:
      return Kp(e);
    case `Select`:
      return `${Qp(e)}`;
    default:
      H(e);
  }
}
function Jp(e) {
  if (Lf(e.data)) {
    return `Collection`;
  } else if (e.alias) {
    return `"${e.data.displayName}" AS "${e.alias}"`;
  } else {
    return `"${e.data.displayName}"`;
  }
}
function Yp(e) {
  let t = `${Xp(e.left)} LEFT JOIN ${Xp(e.right)}`;
  if (e.constraint) {
    t += ` ON ${qp(e.constraint)}`;
  }
  return t;
}
function Xp(e) {
  switch (e.type) {
    case `Collection`:
      return Jp(e);
    case `LeftJoin`:
      return Yp(e);
    default:
      H(e);
  }
}
function Zp(e) {
  let t = ``;
  e.split(/\s+/u).forEach(e => {
    if (e !== ``) {
      if ([`SELECT`, `FROM`, `WHERE`, `ORDER`, `LIMIT`, `OFFSET`].includes(e)) {
        t += `
${e}`;
      } else if ([`AND`, `OR`].includes(e)) {
        t += `
	${e}`;
      } else {
        t += ` ${e}`;
      }
    }
  });
  return t.trim();
}
function Qp(e) {
  let t = ``;
  t += `SELECT ${e.select.map(e => {
    let t = qp(e);
    if (e.alias) {
      return `${t} AS "${e.alias}"`;
    } else {
      return t;
    }
  }).join(`, `)}`;
  t += ` FROM ${Xp(e.from)}`;
  if (e.where) {
    t += ` WHERE ${qp(e.where)}`;
  }
  if (e.orderBy) {
    t += ` ORDER BY ${e.orderBy.map(e => `${qp(e)} ${e.direction ?? `asc`}`).join(`, `)}`;
  }
  if (e.limit) {
    t += ` LIMIT ${qp(e.limit)}`;
  }
  if (e.offset) {
    t += ` OFFSET ${qp(e.offset)}`;
  }
  return Zp(t);
}
function $p(e) {
  return B(e) && e.type === `Collection`;
}
function em(e, t) {
  if ($p(t) && Nf(t.data)) {
    return yp(t.data);
  } else {
    return t;
  }
}
function tm(e, t) {
  let n = t?.id ?? `default`;
  return JSON.stringify(e, em) + n;
}
function nm(e) {
  let {
    activeLocale: t
  } = $r();
  return wD.get(e, t).use();
}
function rm(e, t) {
  let n = Object.entries(e ?? {}).filter(([, e]) => !ct(e) && !B(e)).map(([e, n]) => ({
    type: `BinaryOperation`,
    operator: `==`,
    left: {
      type: `TypeCast`,
      value: {
        type: `Identifier`,
        name: e,
        collection: t
      },
      dataType: `STRING`
    },
    right: {
      type: `LiteralValue`,
      value: String(n)
    }
  }));
  if (n.length === 0) {
    return {
      type: `LiteralValue`,
      value: false
    };
  } else {
    return n.reduce((e, t) => ({
      type: `BinaryOperation`,
      operator: `and`,
      left: e,
      right: t
    }));
  }
}
function im(e) {
  let t = r(e);
  p(() => {
    t.current = e;
  }, [e]);
  return Qr((...e) => {
    let n = t.current;
    return n(...e);
  }, []);
}
function am(e, t) {
  e.forEach(e => clearTimeout(e));
  e.clear();
  t.forEach(e => e?.(`Callback cancelled by variant change`));
  t.clear();
}
function om() {
  return new Set();
}
function sm(e) {
  let t = za(om);
  let n = za(om);
  oc(() => () => am(n, t));
  c(() => () => am(n, t), []);
  c(() => {
    am(n, t);
  }, [e]);
  return r({
    activeVariantCallback: e => async (...n) => new Promise((r, i) => {
      t.add(i);
      e(...n).then(r);
    }).catch(() => {}),
    delay: async (e, t) => {
      await new Promise(e => {
        n.add(globalThis.setTimeout(() => e(true), t));
      });
      e();
    }
  }).current;
}
function cm(e, t, n) {
  return g.useCallback(r => !n || !e ? {} : t ? Object.assign({}, n[e]?.[r], n[t]?.[r]) : n[e]?.[r] || {}, [e, t, n]);
}
function lm(e) {
  for (let [t, n] of Object.entries(e)) {
    if (K.matchMedia(n).matches) {
      return t;
    }
  }
}
function um(e) {
  let t = [];
  for (let {
    hash: n,
    mediaQuery: r
  } of e) {
    if (r && K.matchMedia(r).matches) {
      t.push(n);
    }
  }
  if (t.length > 0) {
    return t;
  }
  let n = e[0]?.hash;
  if (n) {
    return [n];
  }
}
function dm(e, t, n = true) {
  let i = w(eC);
  let a = Bo();
  let o = Fa();
  let s = Rn() && (!a || o);
  let l = r(s ? lm(t) ?? e : e);
  let u = r(n && i ? e : l.current);
  let d = ms();
  let f = ne();
  let p = C(e => {
    if (e !== l.current || e !== u.current) {
      let t = function () {
        l.current = u.current = e;
        m(() => {
          d();
        });
      };
      if (a) {
        t();
      } else {
        f(() => {
          t();
        });
      }
    }
  }, [f, d, a]);
  my(() => {
    if (a) {
      if (o) {
        p(lm(t) ?? e);
        return;
      }
      p(e);
    }
  }, [e, o, a, t, p]);
  my(() => {
    if (!!n && i === true) {
      p(l.current);
    }
  }, []);
  c(() => {
    if (!s || o) {
      return;
    }
    let e = [];
    for (let [n, r] of Object.entries(t)) {
      let t = K.matchMedia(r);
      let i = e => {
        if (e.matches) {
          p(n);
        }
      };
      fm(t, i);
      e.push([t, i]);
    }
    return () => e.forEach(([e, t]) => pm(e, t));
  }, [o, t, p, s]);
  return [l.current, u.current];
}
function fm(e, t) {
  if (e.addEventListener) {
    e.addEventListener(`change`, t);
  } else {
    e.addListener(t);
  }
}
function pm(e, t) {
  if (e.removeEventListener) {
    e.removeEventListener(`change`, t);
  } else {
    e.removeListener(t);
  }
}
function mm(e) {
  setTimeout(e, 1);
}
function hm(e) {
  let t = new Set();
  let n = um(e);
  if (n) {
    for (let e of n) {
      for (let n of document.querySelectorAll(`.hidden-${e}`)) {
        if (gm(n.previousSibling)) {
          t.add(n.previousSibling);
        }
        n.parentNode?.removeChild(n);
      }
    }
  }
  (M_ ? K.requestIdleCallback : mm)(() => {
    document.querySelector(TD)?.remove();
  });
  for (let e of document.querySelectorAll(`.ssr-variant:empty`)) {
    if (gm(e.previousSibling)) {
      t.add(e.previousSibling);
    }
    e.parentNode?.removeChild(e);
  }
  for (let e of t) {
    if (_m(e.nextSibling)) {
      e.parentNode?.removeChild(e.nextSibling);
      e.parentNode?.removeChild(e);
    }
  }
}
function gm(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `$`;
}
function _m(e) {
  return e?.nodeType === Node.COMMENT_NODE && e.textContent === `/$`;
}
function vm(e, t) {
  if (e !== false) {
    Me.render(() => {
      let e = document.documentElement.style;
      if (t) {
        e.setProperty(`overflow`, `hidden`);
      } else {
        e.removeProperty(`overflow`);
      }
    });
  }
}
function ym({
  blockDocumentScrolling: e = true,
  dismissWithEsc: t = false
} = {}) {
  let [n, r] = g.useState(false);
  let i = g.useCallback(async t => {
    await Uv({
      priority: `user-blocking`,
      continueAfter: `paint`
    });
    m(() => r(t));
    vm(e, t);
  }, [e]);
  g.useEffect(() => () => {
    Uv({
      priority: `user-blocking`,
      continueAfter: `paint`
    }).then(() => {
      vm(e, false);
    });
  }, [e]);
  g.useEffect(() => {
    if (!t) {
      return;
    }
    let e = e => {
      if (e.key === `Escape`) {
        e.preventDefault();
        e.stopPropagation();
        i(false);
      }
    };
    K.addEventListener(`keydown`, e);
    return () => K.removeEventListener(`keydown`, e);
  }, [t, i]);
  return [n, i];
}
function bm(e) {
  return B(e) && ED in e && e.page !== undefined;
}
function xm(e, t) {
  return `${e}-${t}`;
}
function Sm(e, t) {
  let n = e.indexOf(t) + 1;
  if (n >= e.length) {
    n = 0;
  }
  let r = e[n];
  V(r !== undefined, `nextVariant should be defined`);
  return r;
}
function Cm(e, t) {
  if (e) {
    if (t) {
      let n = e[t];
      if (n) {
        return n;
      }
    }
    return e.default;
  }
}
function wm(e, t, n, r, i) {
  let {
    hover: a,
    pressed: o,
    loading: s,
    error: c
  } = e || {};
  if (c && i) {
    return `error`;
  }
  if (s && r) {
    return `loading`;
  }
  if (o && n) {
    return `pressed`;
  }
  if (a && t) {
    return `hover`;
  }
}
function Tm(e, t) {
  return t[e] || `framer-v-${e}`;
}
function Em(e, t, n) {
  if (e && n.has(e)) {
    return e;
  } else {
    return t;
  }
}
function Dm() {
  let e = r();
  let t = r();
  let n = C(() => {
    if (e.current) {
      document.removeEventListener(`visibilitychange`, e.current);
      e.current = undefined;
      t.current = undefined;
    }
  }, []);
  c(() => () => {
    n();
  }, [n]);
  return C(r => {
    if (!document.hidden) {
      r();
      n();
      return;
    }
    t.current = r;
    if (e.current) {
      return;
    }
    let i = () => {
      if (!document.hidden) {
        t.current?.();
        n();
      }
    };
    e.current = i;
    document.addEventListener(`visibilitychange`, i);
  }, [n]);
}
function Om() {
  let e = r();
  let t = r(false);
  let n = r();
  let i = w(LS);
  c(() => () => {
    e.current?.();
    n.current = undefined;
    e.current = undefined;
  }, []);
  return C((r, a) => {
    if (!a?.current || t.current) {
      r();
      return;
    }
    n.current = r;
    if (e.current) {
      return;
    }
    let o = false;
    e.current = Qs(i, `undefined`, a.current, null, e => {
      t.current = e.isIntersecting;
      if (!o) {
        o = true;
        queueMicrotask(() => {
          o = false;
          if (t.current) {
            n.current?.();
          }
        });
      }
    });
  }, [i]);
}
function km(e) {
  let t = Dm();
  let n = Om();
  return C((r, i = false) => {
    if (j_) {
      r();
      return;
    }
    t(i && e ? () => n(r, e) : r);
  }, [t, n, e]);
}
async function Am() {
  return new Promise(e => {
    let t = e;
    setTimeout(() => {
      if (t) {
        performance.mark(`wait-for-click-fallback`);
        t();
      }
    }, 150);
    kD = () => {
      e();
      t = undefined;
    };
  });
}
function jm(e) {
  if (e.button === 0) {
    performance.mark(`pointerdown-listener`);
    OD = Am();
  }
}
function Mm() {
  performance.mark(`click-received-listener`);
  OD = undefined;
  kD?.();
  kD = undefined;
}
function Nm(e = false) {
  c(() => {
    if (e) {
      document.addEventListener(`pointerup`, jm, true);
      document.__proto__.addEventListener.call(document, `click`, Mm, true);
    }
  }, [e]);
}
function Pm({
  variant: e,
  defaultVariant: n,
  transitions: i,
  enabledGestures: a,
  cycleOrder: o = [],
  variantProps: s = {},
  variantClassNames: c = {},
  ref: l
}) {
  let u = ms();
  let d = pu();
  let f = za(() => new Set(o));
  Nm(Kv().yieldOnTap);
  let p = km(l);
  let h = r({
    isHovered: false,
    isHoveredHasUpdated: false,
    isPressed: false,
    isPressedHasUpdated: false,
    isError: false,
    hasPressedVariants: true,
    baseVariant: Em(e, n, f),
    lastVariant: e,
    gestureVariant: undefined,
    loadedBaseVariant: {},
    defaultVariant: n,
    enabledGestures: a,
    cycleOrder: o,
    transitions: i
  });
  let g = C(e => {
    let {
      isHovered: t,
      isPressed: n,
      isError: r,
      enabledGestures: i,
      defaultVariant: a
    } = h.current;
    let o = Em(e, a, f);
    let s = wm(i?.[o], t, n, false, r);
    return [o, s ? xm(o, s) : undefined];
  }, []);
  let _ = C(async (e, t, n, r, i = false, a = false) => {
    let [o, s] = g(r);
    if (o === e && s === t) {
      return;
    }
    if (a) {
      h.current.isError = false;
    }
    h.current.baseVariant = o || n;
    h.current.gestureVariant = s;
    let c = Kv().yieldOnTap && h.current.isPressedHasUpdated;
    if (c && OD) {
      performance.mark(`wait-for-tap-start`);
      await OD;
      performance.measure(`wait-for-tap`, `wait-for-tap-start`);
    }
    if (c) {
      performance.mark(`yield-on-tap-start`);
      await Uv({
        priority: `user-blocking`,
        continueAfter: `paint`
      });
      performance.measure(`yield-on-tap`, `yield-on-tap-start`);
    }
    let {
      isHovered: l,
      isPressed: d,
      isHoveredHasUpdated: f,
      isPressedHasUpdated: _
    } = h.current;
    if (l || f || d || _) {
      m(u);
      return;
    }
    p(() => m(u), i);
  }, [g, u, p]);
  let v = C(({
    isHovered: e,
    isPressed: t,
    isError: n
  }) => {
    let r = t !== h.current.isPressed;
    let i = e !== h.current.isHovered;
    if (e !== undefined) {
      h.current.isHovered = e;
    }
    if (t !== undefined) {
      h.current.isPressed = t;
    }
    if (n !== undefined) {
      h.current.isError = n;
    }
    let {
      baseVariant: a,
      gestureVariant: o,
      defaultVariant: s
    } = h.current;
    h.current.isPressedHasUpdated = r;
    h.current.isHoveredHasUpdated = i;
    _(a, o, s, a, false);
  }, [_]);
  let y = C((e, t = false) => {
    let {
      defaultVariant: n,
      cycleOrder: r,
      baseVariant: i,
      gestureVariant: a
    } = h.current;
    let o = e === DD ? Sm(r || [], i || n) : e;
    _(i, a, n, o, t, true);
  }, [_]);
  let b = C(() => {
    let {
      baseVariant: e
    } = h.current;
    h.current.loadedBaseVariant[e] = true;
    p(() => m(u), true);
  }, [u, p]);
  if (e !== h.current.lastVariant) {
    let [t, n] = g(e);
    h.current.lastVariant = t;
    if (t !== h.current.baseVariant || n !== h.current.gestureVariant) {
      h.current.baseVariant = t;
      h.current.gestureVariant = n;
    }
  }
  let {
    baseVariant: x,
    gestureVariant: S,
    defaultVariant: w,
    enabledGestures: T,
    isHovered: E,
    isPressed: D,
    isError: O,
    loadedBaseVariant: k
  } = h.current;
  let A = cm(h.current.baseVariant, h.current.gestureVariant, s);
  return t(() => {
    let e = [];
    if (x !== w) {
      e.push(x);
    }
    let t = T?.[x]?.loading;
    let n = !O && !d && !!t && !k[x];
    let r = n ? xm(x, `loading`) : S;
    if (r) {
      e.push(r);
    }
    let i = T?.[x];
    let a = {
      onMouseEnter: () => v({
        isHovered: true
      }),
      onMouseLeave: () => v({
        isHovered: false
      })
    };
    if (i?.pressed) {
      Object.assign(a, {
        onTapStart: () => v({
          isPressed: true
        }),
        onTapCancel: () => v({
          isPressed: false
        }),
        onTap: () => v({
          isPressed: false
        })
      });
    }
    return {
      variants: e,
      baseVariant: x,
      gestureVariant: r,
      isLoading: n,
      transition: Cm(h.current.transitions, x),
      setVariant: y,
      setGestureState: v,
      clearLoadingGesture: b,
      addVariantProps: A,
      gestureHandlers: a,
      classNames: Zc(Tm(x, c), wm(i, E, D, n, O))
    };
  }, [x, S, E, D, k, A, y, w, T, v, b, c]);
}
function Fm(e, {
  scopeId: t,
  nodeId: n,
  override: r,
  inComponentSlot: i
}) {
  if (!Gl()) {
    return r(e);
  }
  let a = Im(e, r);
  let o = false;
  function s(r, s) {
    let c = Jl();
    let {
      disableCustomCode: l
    } = Kv();
    if (l) {
      return _(e, {
        ...r,
        ref: s
      });
    }
    if (nu(t, c?.scopeId, c?.level, i ?? false)) {
      if (a.status === `success`) {
        return _(fy.Provider, {
          value: n,
          children: _(Kl, {
            getErrorMessage: $l.bind(null, t, n),
            fallback: _(e, {
              ...r,
              ref: s
            }),
            children: _(a.Component, {
              ...r,
              ref: s
            })
          })
        });
      } else {
        o ||= (Wl(a.error), Wl($l(t, n)), Ul(a.error), true);
        return _(e, {
          ...r,
          ref: s
        });
      }
    }
    if (a.status === `success`) {
      return _(fy.Provider, {
        value: n,
        children: _(a.Component, {
          ...r,
          ref: s
        })
      });
    }
    throw a.error;
  }
  return g.forwardRef(s);
}
function Im(e, t) {
  try {
    return {
      status: `success`,
      Component: t(e)
    };
  } catch (e) {
    return {
      status: `error`,
      error: e
    };
  }
}
function Lm(e) {
  let t = [];
  j.forEach(e, e => {
    if (y(e) && e.type === l) {
      t.push(...Lm(e.props.children));
    } else if (e) {
      t.push(e);
    }
  });
  return t;
}
function Rm(e, t, n) {
  let r = Math.floor(e / n);
  let i = r * n;
  let a = 0;
  for (let n = 0; n < t.length; n++) {
    let {
      end: r
    } = t[n];
    a = n;
    if (r + i > e) {
      break;
    }
  }
  return a + r * t.length;
}
function zm(e, t, n, r) {
  if (t.length === 0) {
    return 0;
  }
  let i = t[t.length - 1].end + n;
  let a = r ?? e + (t[0]?.end ?? 0);
  let o = Rm(e, t, i) + 1;
  let s = 0;
  let c = false;
  while (!c) {
    let {
      start: e,
      end: n
    } = t[te(0, t.length, o)];
    let r = Math.floor(o / t.length) * i;
    s = e + r;
    if (n + r > a) {
      c = true;
    } else {
      o++;
    }
  }
  return s;
}
function Bm(e, t, n, r, i) {
  if (t.length === 0) {
    return 0;
  }
  let a = t[t.length - 1].end + n;
  let o = r ?? e - (i ?? 0);
  let s = Rm(e, t, a);
  let c = e;
  let l = false;
  while (!l) {
    let {
      start: r,
      end: u
    } = t[te(0, t.length, s)];
    let d = u - r;
    let f = r + Math.floor(s / t.length) * a;
    if (o <= f + n || f >= e) {
      c = f;
      s--;
    } else if (o <= f) {
      c = f;
      l = true;
    } else {
      if (i && d > i || c === e && o >= f) {
        c = f;
      }
      l = true;
    }
  }
  return c;
}
function Vm() {
  let e = w(AD);
  th(!!e, `useTicker must be used within a Ticker component`);
  return e;
}
function Hm() {
  let e = w(jD);
  th(!!e, `useTickerItem must be used within a TickerItem`);
  return e;
}
function Um(e, t) {
  return (t?.offsetWidth ?? f.innerWidth) - (e.offsetLeft + e.offsetWidth);
}
function Wm(e, t) {
  if (e === `y`) {
    return PD;
  } else if (t === `ltr`) {
    return ND;
  } else {
    return FD;
  }
}
function Gm({
  children: e,
  offset: t,
  axis: n,
  listSize: r = 0,
  numItems: i = 0,
  itemIndex: a,
  cloneIndex: o,
  bounds: s,
  alignItems: c,
  reproject: l = true,
  size: u = `auto`,
  safeMargin: d
}) {
  let {
    start: f,
    end: p
  } = s;
  let {
    visibleLength: m,
    direction: h,
    inset: g
  } = Vm();
  let {
    sign: v
  } = Wm(n, h);
  let y = L(() => {
    if (!l) {
      return 0;
    }
    let e = t.get();
    if (!f && !p || !r) {
      return 0;
    }
    if (e * v + s.end <= -g - d) {
      return r * v;
    }
    if (d > 0) {
      let t = m - d - g;
      if (e * v + s.start >= t) {
        return -r * v;
      }
    }
    return 0;
  });
  let b = L(() => {
    let e = t.get();
    let n = y.get();
    if (!f && !p || !r) {
      return 0;
    } else {
      return e * v + f + n * v;
    }
  });
  let x = o === undefined ? {
    "aria-hidden": false,
    "aria-posinset": a + 1,
    "aria-setsize": i
  } : {
    "aria-hidden": true
  };
  let S = u === `fill`;
  let C = c === `stretch` ? `100%` : `fit-content`;
  let w = {
    className: o === undefined ? `ticker-item` : `clone-item`,
    style: {
      flexGrow: 0,
      flexShrink: 0,
      position: `relative`,
      flexBasis: u === `fill` ? `100%` : undefined,
      display: S ? `grid` : undefined,
      gridTemplateColumns: S ? `1fr` : undefined,
      gridTemplateRows: S ? `1fr` : undefined,
      minWidth: S ? 0 : undefined,
      minHeight: S ? 0 : undefined,
      height: n === `x` ? C : undefined,
      width: n === `y` ? C : undefined,
      x: n === `x` ? y : 0,
      y: n === `y` ? y : 0
    },
    ...x
  };
  return _(jD.Provider, {
    value: {
      start: f,
      end: p,
      offset: b,
      projection: y,
      itemIndex: a,
      cloneIndex: o,
      props: w
    },
    children: u === `manual` ? e : _(Km, {
      children: e
    })
  });
}
function Km({
  children: e
}) {
  let {
    props: t
  } = Hm();
  return _(P.li, {
    ...t,
    children: e
  });
}
function qm(e, t, n, i, a) {
  let o = r(false);
  c(() => {
    let r = e.current;
    if (!r) {
      return;
    }
    let s = false;
    let c = new AbortController();
    let l = {
      signal: c.signal
    };
    let u = {
      ...l,
      capture: true
    };
    let d = t === `x` ? `scrollLeft` : `scrollTop`;
    let p = t === `x` ? `offsetLeft` : `offsetTop`;
    let m = t === `x` ? `ArrowLeft` : `ArrowUp`;
    let h = t === `x` ? `ArrowRight` : `ArrowDown`;
    let g = [];
    let _ = 0;
    let v = () => {
      let e = g[_];
      if (e) {
        e.focus({
          preventScroll: true
        });
        n.set(-e[p]);
        r[d] = 0;
        Me.render(() => {
          r[d] = 0;
        });
      }
    };
    let y = e => {
      if (e.key === `Tab`) {
        e.preventDefault();
        S();
        let t = Array.from(document.querySelectorAll(`a, button, input, textarea, select, [tabindex]:not([tabindex="-1"]), [contenteditable="true"]`)).filter(Ym);
        t.sort(Jm);
        let n = t[e.shiftKey ? 0 : t.length - 1];
        let i = e.shiftKey ? t.length - 1 : 0;
        if (r.contains(n)) {
          t[i].focus();
          return;
        } else {
          let n = t.indexOf(g[_]);
          let i = e.shiftKey ? -1 : 1;
          for (let e = n; e < t.length && e >= 0; e += i) {
            let n = t[e];
            if (!r.contains(n)) {
              n.focus();
              return;
            }
          }
        }
        return;
      } else if (e.key === m) {
        _--;
      } else if (e.key === h) {
        _++;
      }
      _ = te(0, g.length, _);
      v();
    };
    let b = () => {
      if (!o.current) {
        g = Array.from(r.querySelectorAll(`.ticker-item a, .ticker-item button, .ticker-item input, .ticker-item textarea, .ticker-item select, .ticker-item [tabindex]:not([tabindex="-1"]), .ticker-item [contenteditable="true"]`)).filter(Ym);
        _ = 0;
        if (g.length) {
          a(true);
          o.current = true;
          v();
          f.addEventListener(`focus`, x, u);
          f.addEventListener(`blur`, x, u);
          r.addEventListener(`keydown`, y, l);
        }
      }
    };
    let x = e => {
      if (!e.target || !(e.target instanceof HTMLElement) || !r.contains(e.target)) {
        S();
      }
    };
    let S = () => {
      if (o.current) {
        o.current = false;
        a(false);
        i.set(n.get());
        f.removeEventListener(`focus`, x);
        f.removeEventListener(`blur`, x);
        r.removeEventListener(`keydown`, y);
      }
    };
    let C = e => {
      let {
        target: t
      } = e;
      if (Ym(t)) {
        if (!o.current) {
          b();
        }
      }
    };
    let w = () => {
      if (!s) {
        s = true;
        r.addEventListener(`focus`, C, u);
        f.addEventListener(`pointermove`, T, l);
      }
    };
    let T = () => {
      if (s) {
        s = false;
        r.removeEventListener(`focus`, C, true);
        f.removeEventListener(`pointermove`, T, l);
      }
    };
    f.addEventListener(`keydown`, w, l);
    r.addEventListener(`pointerdown`, e => {
      let t = e.target.closest(`[aria-hidden="true"]`);
      if (t) {
        t.removeAttribute(`aria-hidden`);
      }
    }, l);
    r.addEventListener(`scroll`, () => {
      r.scrollLeft = 0;
      r.scrollTop = 0;
    }, l);
    return () => {
      c.abort();
      S();
    };
  }, []);
}
function Jm(e, t) {
  if (e.tabIndex >= 1 && t.tabIndex >= 1) {
    return e.tabIndex - t.tabIndex;
  } else if (e.tabIndex >= 1 && t.tabIndex <= 0) {
    return -1;
  } else {
    return +(t.tabIndex >= 1 && e.tabIndex <= 0);
  }
}
function Ym(e) {
  return e instanceof HTMLElement;
}
function Xm(e) {
  return e.end - e.start;
}
function Zm(e) {
  return e[e.length - 1].end - e[0].start;
}
function Qm(e, t, n) {
  let r = Zm(t);
  let i = Math.max(...t.map(Xm));
  let a = 0;
  let o = 0;
  while (o < e) {
    o = (r + n) * (a + 1) - i;
    a++;
  }
  return Math.max(a - 1, 0);
}
function $m({
  items: e,
  velocity: n = 50,
  hoverFactor: i = 1,
  gap: a = 10,
  axis: o = `x`,
  align: s = `center`,
  offset: c,
  isStatic: l = false,
  itemSize: u = `auto`,
  overflow: p = false,
  loop: m = true,
  children: h,
  as: g = `div`,
  snap: v,
  safeMargin: y = 0,
  fade: b = 0,
  fadeTransition: x,
  pageTransition: S,
  ...w
}, T) {
  let E = r(null);
  let D = de(T, E);
  let O = r(null);
  let [k, A] = d({
    direction: `ltr`,
    visibleLength: 0,
    inset: 0,
    totalItemLength: 0,
    containerLength: 0,
    itemPositions: [],
    isMeasured: false,
    maxInset: null
  });
  let j = ID[s] || s;
  let {
    sign: M
  } = Wm(o, k.direction);
  if (l) {
    let t = se(0);
    return _(AD.Provider, {
      value: {
        ...k,
        gap: a,
        clampOffset: ve,
        offset: t,
        renderedOffset: t
      },
      children: _(eh, {
        containerProps: w,
        containerRef: D,
        children: h,
        gap: a,
        axis: o,
        alignItems: j,
        offset: t,
        renderedOffset: t,
        items: e,
        itemSize: u,
        state: k,
        overflow: p,
        safeMargin: y,
        isStatic: true,
        as: g,
        fade: b,
        sign: M
      })
    });
  }
  let [ee, N] = d(false);
  let ne = se(1);
  let P = se(0);
  c ??= P;
  let ie = L(() => k.direction === `rtl` && o === `x` ? te(k.totalItemLength + a + k.inset, k.inset, c.get()) : te(-k.totalItemLength - a - k.inset, -k.inset, c.get()));
  let ae = se(0);
  let oe = ee ? ae : m ? ie : c;
  let le = F(E, {
    margin: `100px`
  });
  let fe = xe();
  let pe = le && fe;
  let me = ue();
  let he = () => {
    if (!E.current || !O.current) {
      return;
    }
    let e = f.getComputedStyle(E.current).direction;
    let {
      measureItem: t,
      lengthProp: n,
      viewportLengthProp: r,
      getCumulativeInset: i
    } = Wm(o, e);
    let a = o === `x` ? `paddingLeft` : `paddingTop`;
    let s = o === `x` ? `paddingRight` : `paddingBottom`;
    let c = E.current;
    let l = O.current.querySelectorAll(`.ticker-item`);
    if (!l.length) {
      return;
    }
    let u = false;
    let d = [];
    for (let e = 0; e < l.length; e++) {
      let n = t(l[e], c);
      d.push(n);
      let r = k.itemPositions[e];
      if (!r || n.start !== r.start || n.end !== r.end) {
        u = true;
      }
    }
    let h = Math.min(c[n], f[r]);
    let g = p ? f[r] : h;
    if (y > 0) {
      g += y * 2;
    }
    let _ = Zm(d);
    let v = f.getComputedStyle(c);
    let b = parseInt(v[a] ?? 0);
    let x = parseInt(v[s] ?? 0);
    let S = p ? i(l[0]) : b;
    let C = m === false ? Math.max(0, _ - h + b + x) : null;
    if (g !== k.visibleLength || _ !== k.totalItemLength || S !== k.inset || k.itemPositions.length !== d.length || u) {
      A({
        direction: e,
        visibleLength: g,
        itemPositions: d,
        totalItemLength: _,
        inset: S,
        containerLength: h,
        maxInset: C,
        isMeasured: true
      });
    }
  };
  be(() => {
    if (!pe || !E.current) {
      return;
    }
    he();
    let e = p ? re(he) : undefined;
    let t = re(E.current, he);
    return () => {
      e?.();
      t();
    };
  }, [e, pe, p]);
  let ge = k.totalItemLength > 0;
  ce(ge && pe && c === P && !me ? (e, t) => {
    let r = t / 1000 * (n * M * ne.get());
    c.set(c.get() - r);
  } : ve);
  let _e = t(() => !ge || !k.visibleLength ? 0 : Qm(k.visibleLength, k.itemPositions, a), [ge, k]);
  let ye = k.totalItemLength === 0 ? 0 : (k.totalItemLength + a) * (_e + 1);
  let I = [];
  if (m) {
    for (let t = 0; t < _e; t++) {
      let n = [];
      e.forEach((r, i) => {
        let s = k.itemPositions[i];
        let c = (k.totalItemLength + a) * (t + 1);
        let l = s ? {
          start: s.start + c,
          end: s.end + c
        } : RD;
        n.push(_(Gm, {
          offset: oe,
          axis: o,
          listSize: ye,
          itemIndex: i,
          cloneIndex: i,
          bounds: l,
          alignItems: j,
          size: u,
          safeMargin: y,
          numItems: e.length,
          children: r
        }, `clone-${t}-${i}`));
      });
      let r = `ticker-group-${t}`;
      I.push(_(qe, {
        id: r,
        children: n
      }, r));
    }
  }
  qm(E, o, ae, c, N);
  let Se = C(e => k.maxInset === null ? e : Ne(-k.maxInset, 0, e), [k.maxInset]);
  return _(AD.Provider, {
    value: {
      ...k,
      gap: a,
      clampOffset: Se,
      offset: c,
      renderedOffset: oe
    },
    children: _(eh, {
      containerProps: w,
      children: h,
      containerRef: D,
      listRef: O,
      gap: a,
      axis: o,
      alignItems: j,
      isMeasured: ge,
      isInView: pe,
      offset: c,
      renderedOffset: oe,
      items: e,
      itemSize: u,
      clonedItems: I,
      clampOffset: Se,
      snap: v,
      safeMargin: y,
      onPointerEnter: () => {
        je(ne, i);
      },
      onPointerLeave: () => {
        je(ne, 1);
      },
      totalListSize: ye,
      state: k,
      overflow: p,
      loop: m,
      as: g,
      fade: b,
      sign: M,
      fadeTransition: x,
      pageTransition: S
    })
  });
}
function eh({
  children: e,
  containerProps: n,
  containerRef: i,
  listRef: a,
  gap: o,
  axis: s,
  alignItems: c,
  isMeasured: l,
  isInView: u,
  isStatic: d,
  items: f,
  offset: p,
  clonedItems: m,
  clampOffset: h,
  renderedOffset: g,
  onPointerEnter: v,
  onPointerLeave: y,
  totalListSize: b,
  itemSize: x,
  overflow: S,
  state: C,
  safeMargin: w,
  snap: E,
  loop: D,
  as: k,
  fade: A,
  sign: j,
  fadeTransition: M = VD,
  pageTransition: ee
}) {
  let te = t(() => P.create(k), [k]);
  let N = {};
  let {
    maxInset: ne
  } = C;
  if (ne !== null) {
    N = s === `x` ? j > 0 ? {
      left: ne * -1,
      right: 0
    } : {
      right: ne,
      left: 0
    } : {
      top: ne * -1,
      bottom: 0
    };
  }
  let {
    drag: re,
    _dragX: ie,
    _dragY: ae,
    dragMomentum: oe = false,
    onDragEnd: ce,
    onPointerDown: le,
    ...ue
  } = n;
  let de = s === `x` ? ie : ae;
  let fe = r(null);
  let pe = () => {
    fe.current &&= (fe.current.stop(), null);
  };
  if (!ce && re && de) {
    le = () => {
      de.jump(p.get());
      pe();
    };
    ce = (e, {
      velocity: t
    }) => {
      let n = p.get();
      pe();
      Me.postRender(() => {
        let e = n + t[s] * (E ? 0.3 : 0.8);
        if (E) {
          if (t[s] < 0) {
            e = -zm(-n, C.itemPositions, o, -e);
          } else if (t[s] > 0) {
            e = -Bm(-n, C.itemPositions, o, -e, C.containerLength);
          } else {
            let t = -zm(-n, C.itemPositions, o, -n);
            let r = -Bm(-n, C.itemPositions, o, -n, C.containerLength);
            e = Math.abs(n - t) < Math.abs(n - r) ? t : r;
          }
        }
        let r = D ? {} : j > 0 ? {
          max: 0,
          min: N[s === `x` ? `left` : `top`]
        } : {
          min: 0,
          max: N.right
        };
        fe.current = je(de, h(e * j) * j, E ? ee : {
          type: `inertia`,
          velocity: t[s],
          modifyTarget: () => e,
          bounceDamping: 40,
          bounceStiffness: 400,
          ...r
        });
      });
    };
  }
  let me = se(+!D);
  let he = se(0);
  let ge = Wm(s, C.direction);
  let F = typeof A == `number` ? `px` : ``;
  let _e = L(() => `linear-gradient(to ${ge.direction}, rgba(0,0,0,${me.get()}) 0px, black ${A}${F}, black calc(100% - ${A}${F}), rgba(0,0,0,${he.get()}) 100%)`);
  let ve = A ? {
    maskImage: _e,
    WebkitMaskImage: _e
  } : {};
  let be = r({
    start: true,
    end: false
  });
  ye(g, `change`, e => {
    if (ne === null) {
      return;
    }
    let t = ne * -1;
    e *= j;
    if (e < 0) {
      if (be.current.start) {
        je(me, 0, M);
        be.current.start = false;
      }
    } else if (!be.current.start) {
      je(me, 1, M);
      be.current.start = true;
    }
    if (e > t) {
      if (be.current.end) {
        je(he, 0, M);
        be.current.end = false;
      }
    } else if (!be.current.end) {
      je(he, 1, M);
      be.current.end = true;
    }
  });
  return T(O, {
    children: [_(te, {
      ...ue,
      ref: i,
      style: {
        overflowX: !S && s === `x` ? `clip` : undefined,
        overflowY: !S && s === `y` ? `clip` : undefined,
        ...zD,
        ...n.style,
        ...ve
      },
      onPointerEnter: v,
      onPointerLeave: y,
      drag: re,
      _dragX: ie,
      _dragY: ae,
      dragConstraints: N,
      dragMomentum: oe,
      onPointerDown: le,
      onDragEnd: ce,
      children: T(P.ul, {
        ref: a,
        style: {
          ...BD,
          flexDirection: s === `x` ? `row` : `column`,
          gap: `${o}px`,
          x: s === `x` ? g : 0,
          y: s === `y` ? g : 0,
          opacity: l || d ? 1 : 0,
          alignItems: c,
          willChange: l && u ? `transform` : undefined,
          width: `100%`,
          height: `100%`,
          maxHeight: `100%`,
          maxWidth: `100%`
        },
        children: [f.map((e, t) => _(Gm, {
          axis: s,
          offset: g,
          listSize: b,
          itemIndex: t,
          bounds: C.itemPositions[t] ?? RD,
          alignItems: c,
          size: x,
          reproject: D,
          safeMargin: w,
          numItems: f.length,
          children: e
        }, `original-${t}`)), m || null]
      })
    }), ` `, e]
  });
}
function th(e, t) {
  if (!e) {
    throw Error(t);
  }
}
function nh(e, t) {
  if (U(e)) {
    return e;
  }
  if (!R(e)) {
    return;
  }
  let n = e.split(` `);
  let r = n[0];
  let i = n[1] ?? n[0];
  if (t === `x` && i) {
    return rh(parseInt(i));
  }
  if (t === `y` && r) {
    return rh(parseInt(r));
  }
}
function rh(e) {
  if (Number.isNaN(e)) {
    return undefined;
  } else {
    return e;
  }
}
function ih(e) {
  return e.weight !== undefined && e.style !== undefined;
}
function ah(e, t) {
  let n = t === `normal` ? `Regular` : `Italic`;
  if (e === 400) {
    return n;
  } else if (t === `normal`) {
    return `${tO[e]}`;
  } else {
    return `${tO[e]} ${n}`;
  }
}
function oh() {
  if (f === undefined) {
    return rO ?? {};
  } else {
    return rO || (rO = sh(), rO);
  }
}
function sh() {
  let e = f.location;
  let t = f?.bootstrap?.services;
  if (t) {
    return t;
  }
  let n;
  try {
    n = f.top.location.origin;
    t = f.top?.bootstrap?.services;
    if (t) {
      return t;
    }
  } catch {}
  if (n && n !== e.origin) {
    throw Error(`Unexpectedly embedded by ${n} (expected ${e.origin})`);
  }
  if (e.origin.endsWith(`framer.com`) || e.origin.endsWith(`framer.dev`)) {
    throw Error(`ServiceMap data was not provided in document`);
  }
  try {
    let n = new URLSearchParams(e.search).get(`services`) || new URLSearchParams(e.hash.substring(1)).get(`services`);
    if (n) {
      t = JSON.parse(n);
    }
  } catch {}
  if (t && typeof t == `object` && t.api) {
    return t;
  }
  throw Error(`ServiceMap requested but not available`);
}
function ch(e) {
  return e.key + e.extension;
}
function lh(e) {
  return `${oh().userContent}/assets/${e}`;
}
function uh(e) {
  return lh(ch(e));
}
function dh(e, t) {
  if (t) {
    return `${e} ${iO}`;
  } else {
    return e;
  }
}
function fh(e, t) {
  switch (t) {
    case `custom`:
      throw Error(`Custom fonts are not supported`);
    default:
      return dh(e.name, e.isVariable);
  }
}
function ph(e) {
  return !!e && !!Array.isArray(e);
}
function mh(e) {
  if (!e || !Array.isArray(e)) {
    return;
  }
  let t = [];
  for (let n of e) {
    if (gh(n)) {
      t.push({
        tag: n.tag,
        name: n.name,
        minValue: n.minValue,
        maxValue: n.maxValue,
        defaultValue: n.defaultValue
      });
    }
  }
  return t;
}
function hh(e) {
  return typeof e == `object` && !!e && !!(`tag` in e) && typeof e.tag == `string` && (!(`coverage` in e) || e.coverage === undefined || !!Array.isArray(e.coverage));
}
function gh(e) {
  return typeof e == `object` && !!e && !!(`tag` in e) && typeof e.tag == `string` && (!(`name` in e) || typeof e.name == `string`) && !!(`minValue` in e) && typeof e.minValue == `number` && !!(`maxValue` in e) && typeof e.maxValue == `number` && !!(`defaultValue` in e) && typeof e.defaultValue == `number`;
}
function _h(e) {
  return sO[yh(e)];
}
function vh(e, t) {
  let n = e?.find(e => e.tag === `wght`)?.defaultValue;
  if (n !== undefined && n >= 1 && n <= 1000) {
    return n;
  } else {
    return t ?? _h(`variable`) ?? 500;
  }
}
function yh(e) {
  return e.toLowerCase().replace(/\s+/gu, `-`);
}
function bh(e) {
  e = e.toLowerCase();
  if (e.includes(`italic`) || e.includes(`oblique`) || e.includes(`slanted`)) {
    return `italic`;
  } else {
    return `normal`;
  }
}
function xh(e, t) {
  return {
    ...Sh(e, t),
    ...Ch(e, t)
  };
}
function Sh(e, t) {
  if (t.length === 0) {
    return {
      variantBold: undefined,
      variantBoldItalic: undefined,
      variantItalic: undefined
    };
  }
  let {
    weight: n,
    style: r
  } = e;
  let i = new Map();
  let a = new Map();
  for (let r of t) {
    if (r.isVariable === e.isVariable) {
      i.set(`${r.weight}-${r.style}`, r);
      if (!(r.weight <= n)) {
        if (!a.has(r.style)) {
          a.set(r.style, r);
        }
      }
    }
  }
  let o = a.get(r);
  let s = a.get(`italic`);
  let c = e.weight;
  if (c <= 300) {
    o = i.get(`400-${r}`) ?? o;
    s = i.get(`400-italic`) ?? s;
  } else if (c <= 500) {
    o = i.get(`700-${r}`) ?? o;
    s = i.get(`700-italic`) ?? s;
  } else {
    o = i.get(`900-${r}`) ?? o;
    s = i.get(`900-italic`) ?? s;
  }
  let l = i.get(`${n}-italic`);
  return {
    variantBold: o,
    variantItalic: l,
    variantBoldItalic: s
  };
}
function Ch(e, t) {
  if (t.length === 0) {
    return {
      variantVariable: undefined,
      variantVariableItalic: undefined
    };
  }
  let n;
  let r;
  let i;
  let a;
  for (let o of t) {
    if (!o.isVariable) {
      continue;
    }
    let t = o.weight === e.weight;
    let s = o.weight === 400;
    if (o.style === `normal`) {
      if (t) {
        n = o;
      } else if (s) {
        i = o;
      } else {
        i ||= o;
      }
    } else if (o.style === `italic`) {
      if (t) {
        r = o;
      } else if (s) {
        a = o;
      } else {
        a ||= o;
      }
    }
  }
  return {
    variantVariable: n ?? i,
    variantVariableItalic: r ?? a
  };
}
function wh(e) {
  return !!e.variationAxes;
}
function Th(e) {
  return Eh(e) || Dh(e);
}
function Eh(e) {
  return e.startsWith(uO);
}
function Dh(e) {
  return e.startsWith(lO);
}
function Oh(e, t) {
  for (let n = 0; n < e.length; n++) {
    let r = e[n];
    if (r) {
      if (r.owner !== t.owner && r.file === t.file) {
        return {
          existingFont: r,
          index: n,
          projectDuplicate: true
        };
      }
      if (r && r.selector === t.selector) {
        return {
          existingFont: r,
          index: n,
          projectDuplicate: false
        };
      }
    }
  }
}
function kh(e) {
  let {
    font: t
  } = e;
  let n = t.fontFamily;
  let r = Array.isArray(t.variationAxes);
  if (r && n.toLowerCase().includes(`variable`)) {
    return n;
  }
  let i = r ? iO : t.fontSubFamily.trim();
  if (i === ``) {
    return n;
  } else {
    return `${n} ${i}`;
  }
}
function Ah({
  fontFamily: e,
  fontSubFamily: t,
  variationAxes: n,
  faceDescriptors: r
}) {
  let i = t.trim() || `Regular`;
  let a = i.toLocaleLowerCase().includes(`variable`);
  let o = mh(n) && !a ? `Variable ${i}` : i;
  let s = `normal`;
  let c = 400;
  if (r) {
    c = r.weight;
    s = r.italic || r.oblique ? `italic` : `normal`;
  }
  return {
    family: e,
    variant: o,
    weight: c,
    style: s
  };
}
function jh(e) {
  if (!!e.weight && !!e.style) {
    return {
      weight: e.weight,
      style: e.style,
      isVariable: wh(e),
      selector: e.selector
    };
  }
}
function Mh(e) {
  let t = e.fonts.map(e => jh(e)).filter(e => e !== undefined);
  for (let n of e.fonts) {
    let e = jh(n);
    if (!e) {
      continue;
    }
    let r = xh(e, t);
    n.selectorVariable = r.variantVariable?.selector;
    n.selectorVariableItalic = r.variantVariableItalic?.selector;
    n.selectorBold = r.variantBold?.selector;
    n.selectorBoldItalic = r.variantBoldItalic?.selector;
    n.selectorItalic = r.variantItalic?.selector;
  }
}
function Nh(e) {
  if (e.ownerTypes.includes(`team`)) {
    return `team`;
  } else {
    return `project`;
  }
}
function Ph(e, t, n) {
  let r = e.get(t);
  if (!r) {
    r = new Map();
    e.set(t, r);
  }
  let i = r.get(n);
  if (!i) {
    i = {
      fonts: []
    };
    r.set(n, i);
  }
  return i;
}
function Fh(e, t) {
  return Array.from(e.entries()).sort(([e], [t]) => e.localeCompare(t)).map(([e, n]) => ({
    family: e,
    variants: Array.from(n.entries()).sort(([e], [t]) => e.localeCompare(t)).map(([, e]) => ({
      fonts: e.fonts.map(e => ({
        ...e,
        selected: e.font.assetKey && e.font.owner ? t.has(`${e.font.assetKey}:${e.font.owner}`) : false
      }))
    }))
  }));
}
async function Ih(e) {
  switch (e) {
    case `google`:
      return (await import(`./google-YSYBFRE6.BZ57zP5h.mjs`)).default;
    case `fontshare`:
      return (await import(`./fontshare-TIA7QUPT.CjCmvCKY.mjs`)).default;
    default:
      throw Error(`Unknown font source: ${e}`);
  }
}
async function Lh(e) {
  switch (e) {
    case `google`:
      return (await import(`./google-H6SFY4F5.5HW9yzMR.mjs`)).default;
    case `fontshare`:
      return (await import(`./fontshare-PZLWRK4B.CuFl42Lb.mjs`)).default;
    case `framer`:
      return (await import(`./framer-font-RD2SUPQH.BV4yRwNx.mjs`)).default;
    default:
      throw Error(`Unknown font source: ${e}`);
  }
}
function Rh(e) {
  return e.split(`,`).map(e => e.trim().toLowerCase()).filter(zh);
}
function zh(e) {
  return fO.includes(e);
}
function Bh(e) {
  let t = {
    serif: `serif`,
    sans: `sans-serif`,
    slab: `slab`,
    display: `display`,
    handwritten: `handwriting`,
    script: `handwriting`
  };
  let n = Rh(e)[0];
  return n && t[n];
}
function Vh(e) {
  let t = {
    serif: `serif`,
    "sans-serif": `sans-serif`,
    display: `display`,
    handwriting: `handwriting`,
    monospace: `monospace`
  };
  if (e) {
    return t[e];
  }
}
function Hh(e, t) {
  return e.reduce((e, n) => {
    e[t(n)] = n;
    return e;
  }, {});
}
function Uh(e, t, n, r) {
  return `${e}-${t}-${n}-${r}`;
}
function Wh(e, t, n) {
  return `${e}-${t}-${n}`;
}
async function Gh(e, t, n = 0) {
  let {
    family: r,
    url: i,
    stretch: a,
    unicodeRange: o
  } = e;
  let s = e.weight;
  let c = e.style || `normal`;
  let l = Uh(r, c, s, i);
  if (!OO.has(l) || n > 0) {
    let u = new FontFace(r, `url(${i})`, {
      weight: R(s) ? s : s?.toString(),
      style: c,
      stretch: a,
      unicodeRange: o
    });
    let d = u.load().then(() => {
      t.fonts.add(u);
      AO.set(l, {
        fontFace: u,
        doc: t
      });
      return Kh(r, c, s);
    }).catch(l => {
      if (l.name !== `NetworkError`) {
        throw l;
      }
      if (n < EO) {
        return Gh(e, t, n + 1);
      }
      throw new DO(`Font loading failed after ${n} retries due to network error: ${JSON.stringify({
        family: r,
        style: c,
        weight: s,
        url: i,
        stretch: a,
        unicodeRange: o
      })}`);
    });
    OO.set(l, d);
  }
  await OO.get(l);
}
async function Kh(e, t, n) {
  let r = Wh(e, t, n);
  if (!kO.has(r)) {
    let i = new wO.default(e, {
      style: t,
      weight: n
    }).load(null, TO);
    kO.set(r, i);
  }
  try {
    await kO.get(r);
  } catch {
    throw new DO(`Failed to check if font is ready (${TO}ms timeout exceeded): ${JSON.stringify({
      family: e,
      style: t,
      weight: n
    })}`);
  }
}
function qh(e) {
  let t = e.style || `normal`;
  let {
    family: n,
    url: r,
    weight: i
  } = e;
  let a = Uh(n, t, i, r);
  let o = AO.get(a);
  if (o) {
    o.doc.fonts.delete(o.fontFace);
    AO.delete(a);
  }
  OO.delete(a);
  kO.delete(Wh(n, t, i));
}
function Jh(e) {
  try {
    if (e === `framer`) {
      if (Yh(MO)) {
        return MO;
      } else {
        return undefined;
      }
    }
    {
      let t = (async () => {
        switch (e) {
          case `google`:
            return (await import(`./google-EGNT223R.4Zga1324.mjs`)).default;
          case `fontshare`:
            return (await import(`./fontshare-SXU5BGFE.DwUZJPwH.mjs`)).default;
          default:
            H(e);
        }
      })();
      if (Yh(t)) {
        return t;
      } else {
        return undefined;
      }
    }
  } catch (e) {
    console.error(e);
    return;
  }
}
function Yh(e) {
  return B(e) && Object.values(e).every(Zh);
}
function Xh(e) {
  return B(e) && R(e.tag);
}
function Zh(e) {
  return Array.isArray(e) && e.every(Xh);
}
function Qh(e, t, n, r = FO) {
  let [i, a] = g.useState(e);
  let [o, s] = g.useState(e);
  if (t && e !== o) {
    s(e);
    a(e);
  }
  return [i, a, g.useCallback(e => {
    if (!_i(e)) {
      if (t) {
        a(r(e));
      }
      if (n) {
        g.startTransition(() => {
          n(e);
        });
      }
    }
  }, [r, n, t])];
}
function $h(e, t) {
  if (!e || t !== `date`) {
    return e;
  } else if (e.includes(`T`)) {
    return e.split(`T`)[0];
  } else {
    return e;
  }
}
function eg() {
  return _(`svg`, {
    xmlns: `http://www.w3.org/2000/svg`,
    width: `8`,
    height: `8`,
    viewBox: `0 0 8 8`,
    "aria-hidden": `true`,
    children: _(`path`, {
      d: `m1.5 6.5 5-5M6.5 6.5l-5-5`,
      fill: `none`,
      stroke: `currentColor`,
      strokeWidth: `1.5`,
      strokeLinecap: `round`
    })
  });
}
function tg(e) {
  if (e === undefined) {
    return `__undefined__`;
  } else if (z(e)) {
    return String(e);
  } else if (e === ``) {
    return `__empty__`;
  } else {
    return e;
  }
}
function ng(e, t) {
  c(() => {
    function n(n) {
      if (n.key === `Escape` && e) {
        n.preventDefault();
        n.stopPropagation();
        t();
      }
    }
    f.addEventListener(`keyup`, n);
    return () => f.removeEventListener(`keyup`, n);
  }, [e, t]);
}
function rg(e, t, n, r) {
  let i = f.innerHeight - r;
  let a = Math.min(f.innerWidth - n, t);
  let o = i / e;
  return Math.min(a, o);
}
function ig(e, {
  width: t,
  height: n
}) {
  if (!e.src || !e.srcSet) {
    return;
  }
  let r = new f.Image();
  r.src = e.src;
  r.srcset = e.srcSet;
  r.sizes = e.sizes || ``;
  r.width = t;
  r.height = n;
  return r.decode();
}
function ag() {
  return document.getElementById(Lw) ?? document.getElementById(Iw) ?? document.body;
}
function og(e, t) {
  if (z(e)) {
    return e;
  } else {
    return t ?? 0;
  }
}
function sg(e) {
  return og(e?.paddingTop, e?.padding) + og(e?.paddingBottom, e?.padding);
}
function cg(e) {
  return og(e?.paddingLeft, e?.padding) + og(e?.paddingRight, e?.padding);
}
function lg(e, t) {
  if (!e || !t || !t.src) {
    return t;
  }
  let n = new URL(t.src);
  n.searchParams.delete(`scale-down-to`);
  n.searchParams.delete(`lossless`);
  return {
    ...t,
    sizes: `min(100vw, ${e.maxWidth - cg(e)}px)`,
    srcSet: Ko(t.nodeFixedSize, t, t.src).srcSet
  };
}
function ug(e) {
  if (!e) {
    return false;
  }
  for (let t in e) {
    if (!(t in QO)) {
      continue;
    }
    let n = QO[t];
    let r = e[t];
    if (!!z(n) && !!z(r) && n !== r) {
      return true;
    }
  }
  return false;
}
function dg(e) {
  let t = ge.get(e.current);
  if (!t) {
    return false;
  }
  if (ug(t.projection?.latestValues)) {
    return true;
  }
  let n = t.projection?.path;
  if (!n || n.length === 0) {
    return false;
  }
  for (let e of n) {
    if (ug(e.latestValues)) {
      return true;
    }
  }
  return false;
}
function fg(e) {
  return b(function ({
    lightbox: n,
    lightboxClassName: i,
    onClick: a,
    ...o
  }, s) {
    let u = w(we);
    let f = w(WD);
    let p = !!f;
    let h = r(null);
    let g = s ?? h;
    let v = r();
    let y = t(() => lg(n, o.background), [n, o.background]);
    let [b, x] = d(false);
    let [E, D] = d();
    let k = C(() => {
      if (n) {
        if (b) {
          m(() => {
            x(true);
          });
          return;
        }
        Me.read(() => {
          if (!g.current) {
            return;
          }
          let e = getComputedStyle(g.current);
          let t = g.current.getAttribute(`data-border`) === `true` ? getComputedStyle(g.current, `::after`) : undefined;
          let r = g.current.offsetWidth ?? 1;
          let i = g.current.offsetHeight ?? 1;
          let a = dg(g) || p ? {
            duration: 0
          } : n.transition;
          m(() => {
            D({
              borderRadius: e.borderRadius,
              aspectRatio: r / (i || 1),
              borderTop: t?.borderTopWidth,
              borderRight: t?.borderRightWidth,
              borderBottom: t?.borderBottomWidth,
              borderLeft: t?.borderLeftWidth,
              borderStyle: t?.borderStyle,
              borderColor: t?.borderColor,
              transition: a,
              imageRendering: e.imageRendering,
              filter: e.filter
            });
            x(true);
            f?.stop();
          });
        });
      }
    }, [n, b, g, f?.stop, p]);
    let j = E?.aspectRatio ?? 1;
    let M = im(() => {
      if (!n || !y || !y.src) {
        return;
      }
      let e = v.current?.[y.src];
      if (e) {
        return e;
      }
      let t = rg(j, n.maxWidth, cg(n), sg(n));
      let r = ig(y, {
        width: t,
        height: t * j
      });
      v.current = {
        [y.src]: r
      };
      return r;
    });
    let ee = C(async e => {
      a?.(e);
      if (!b && !!n && !!y) {
        await M();
        k();
      }
    }, [a, k, b, y, n, M]);
    let te = C(e => {
      e?.stopPropagation();
      m(() => {
        x(false);
      });
    }, []);
    ng(b, te);
    c(() => {
      if (!n) {
        return;
      }
      let e;
      function t() {
        e = setTimeout(() => {
          M();
        }, 50);
      }
      function r() {
        clearTimeout(e);
      }
      let i = g.current;
      i?.addEventListener(`mouseenter`, t);
      i?.addEventListener(`mouseleave`, r);
      i?.addEventListener(`pointerdown`, M);
      return () => {
        r();
        i?.removeEventListener(`mouseenter`, t);
        i?.removeEventListener(`mouseleave`, r);
        i?.removeEventListener(`pointerdown`, M);
      };
    }, [M, g, n]);
    let N = A();
    let ne = E?.transition ?? o.transition ?? u.transition;
    let re = E?.borderRadius;
    let ie = E?.imageRendering;
    let ae = E?.filter;
    let oe = E?.borderTop;
    let se = E?.borderRight;
    let ce = E?.borderBottom;
    let le = E?.borderLeft;
    let ue = E?.borderStyle;
    let de = E?.borderColor;
    let fe = !!oe || !!se || !!ce || !!le || !!ue || !!de;
    let pe = fe ? {
      "--border-top-width": oe,
      "--border-right-width": se,
      "--border-bottom-width": ce,
      "--border-left-width": le,
      "--border-style": ue,
      "--border-color": de
    } : undefined;
    let me = {
      [Sw]: o.id
    };
    let he = og(n?.paddingTop, n?.padding);
    let ge = og(n?.paddingBottom, n?.padding);
    let F = og(n?.paddingLeft, n?.padding);
    let _e = og(n?.paddingRight, n?.padding);
    let ve = E?.borderRadius ? {
      ...o.style,
      borderRadius: E.borderRadius
    } : o.style;
    let ye = b ? o.layoutDependency ? `${o.layoutDependency}-open` : `open` : o.layoutDependency;
    let be = p && b ? undefined : o.layoutId ?? (n ? N : undefined);
    return T(O, {
      children: [_(e, {
        ...o,
        style: ve,
        onClick: ee,
        layoutId: be,
        ref: g,
        layoutDependency: ye,
        transition: ne
      }), _(Ve, {
        onExitComplete: () => {
          m(() => {
            D(undefined);
            f?.start();
          });
        },
        children: b && n && y && _(l, {
          children: S(T(O, {
            children: [_(P.div, {
              ...me,
              className: i,
              onClick: te,
              style: {
                position: `fixed`,
                inset: 0,
                zIndex: n.zIndex,
                backgroundColor: n.backdrop ?? `transparent`
              },
              transition: ne,
              initial: $O,
              animate: ek,
              exit: $O
            }), _(P.div, {
              ...me,
              className: i,
              style: {
                alignItems: `center`,
                display: `flex`,
                inset: `${he}px ${_e}px ${ge}px ${F}px`,
                justifyContent: `center`,
                pointerEvents: `none`,
                position: `fixed`,
                zIndex: n.zIndex
              },
              children: _(`div`, {
                style: {
                  alignItems: `center`,
                  aspectRatio: j,
                  display: `flex`,
                  justifyContent: `center`,
                  maxHeight: `100%`,
                  position: `relative`,
                  width: `100%`,
                  maxWidth: n.maxWidth
                },
                children: _(P.div, {
                  layoutId: be,
                  transition: ne,
                  onClick: k,
                  className: `framer-lightbox-container`,
                  "data-border": fe,
                  style: {
                    aspectRatio: j,
                    borderRadius: re,
                    bottom: 0,
                    position: `absolute`,
                    top: 0,
                    userSelect: `none`,
                    imageRendering: ie,
                    filter: ae,
                    ...pe
                  },
                  children: _(ts, {
                    image: y,
                    alt: y.alt,
                    draggable: o.draggable
                  })
                })
              })
            })]
          }), ag())
        }, `backdrop`)
      })]
    });
  });
}
function pg(e, t) {
  if (rk && !t) {
    return Document.parseHTMLUnsafe(e);
  } else {
    nk ??= new DOMParser();
    return nk.parseFromString(e, t ?? `text/html`);
  }
}
function mg(e) {
  return e.replaceAll(`&`, `&amp;`).replaceAll(`<`, `&lt;`).replaceAll(`>`, `&gt;`).replaceAll(`"`, `&quot;`).replaceAll(`'`, `&#39;`);
}
function hg(e, t, n, r) {
  return e.replace(ik, (e, i, a, o, s, c, l) => {
    if (a.toLowerCase() !== `a`) {
      return e;
    }
    let u = s || c;
    let d = vu(u.replace(/&amp;/gu, `&`));
    if (!d || !d.target) {
      return e;
    }
    let f = t(d.target);
    if (!bm(f) || !bm(n)) {
      return e;
    }
    let p = f.path;
    let m = n.path;
    if (!p || !m) {
      return e;
    }
    let h = ` data-framer-page-link-target="${d.target}"`;
    let g = Wt(f, d.element ?? undefined);
    if (g) {
      h += ` data-framer-page-link-element="${d.element}"`;
    }
    let _ = bu(u);
    if (!_ || R(_)) {
      return e;
    }
    if (zu(n, _, r)) {
      h += ` data-framer-page-link-current`;
    }
    let v = p;
    let y = Object.assign({}, r, d.collectionItem?.pathVariables);
    if (Object.keys(y).length > 0) {
      v = v.replace(Bw, (e, t) => `${y[t]}`);
    }
    if (d.collectionItem?.pathVariables) {
      let e = new URLSearchParams(d.collectionItem.pathVariables);
      h += ` data-framer-page-link-path-variables="${e}"`;
    }
    v = oi(m, v);
    return `${i + o}"${mg(v + (g ? `#${g}` : ``))}"${h}${l}`;
  });
}
function gg(e, t) {
  return e.length === t.length && e.every((e, n) => e === t[n]);
}
function _g(e) {
  switch (e) {
    case `top`:
      return `flex-start`;
    case `center`:
      return `center`;
    case `bottom`:
      return `flex-end`;
  }
}
function vg(e, t, n) {
  let i = r([]);
  if (!gg(i.current, e)) {
    i.current = e;
    PO.loadFonts(e).then(({
      newlyLoadedFontCount: e
    }) => {
      if (!!t && !!n.current && J.current() === J.canvas) {
        if (e > 0) {
          bs(n.current);
        }
      }
    });
  }
}
function yg() {
  return {
    current: null
  };
}
async function bg(e, t) {
  let n = e.current;
  if (n) {
    return n;
  }
  let r;
  let i = new Promise((e, n) => {
    r = e;
    t.signal.addEventListener(`abort`, () => n());
  });
  Object.defineProperty(e, "current", {
    get() {
      return n;
    },
    set(e) {
      n = e;
      if (e === null) {
        t.abort();
        return;
      }
      r(e);
    },
    configurable: true
  });
  return i;
}
function xg(e) {
  return e in ck;
}
function Sg(e, t) {
  let n = {};
  for (let r in e) {
    if (!xg(r)) {
      continue;
    }
    let i = e[r];
    let a = ck[r];
    if (!ct(i) && !ct(a) && (!t || r === `opacity`)) {
      n[r] = [i, a];
    }
  }
  return n;
}
function Cg(e, t = `character`, n, r, i) {
  if (r) {
    let t = yg();
    n.add(t);
    return _(`span`, {
      ref: t,
      style: i,
      children: e
    });
  }
  switch (t) {
    case `character`:
    case `line`:
      {
        let t = e.split(` `);
        let r = t.length - 1;
        return t.map((e, t) => {
          let a = t === r;
          return T(l, {
            children: [_(`span`, {
              style: {
                whiteSpace: e.length <= 12 ? `nowrap` : `unset`
              },
              children: e.match(lk)?.map((e, t) => {
                let r = yg();
                n.add(r);
                return _(`span`, {
                  ref: r,
                  style: i,
                  children: e
                }, e + t);
              })
            }), a ? null : ` `]
          }, e + t + a);
        });
      }
    case `word`:
      {
        let t = e.split(` `);
        let r = t.length - 1;
        return t.map((e, t) => {
          let a = t === r;
          let o = yg();
          n.add(o);
          return T(l, {
            children: [_(`span`, {
              ref: o,
              style: i,
              children: e
            }), a ? null : ` `]
          }, e + t + a);
        });
      }
    default:
      return e;
  }
}
function wg(e) {
  let t = e.type;
  switch (t) {
    case `appear`:
      return e.tokenization ?? `character`;
    default:
      H(t);
  }
}
function Tg(e) {
  let t = [];
  if (z(e.x)) {
    t.push(`translateX(${e.x}px)`);
  }
  if (z(e.y)) {
    t.push(`translateY(${e.y}px)`);
  }
  if (z(e.scale)) {
    t.push(`scale(${e.scale})`);
  }
  if (z(e.rotate)) {
    t.push(`rotate(${e.rotate}deg)`);
  }
  if (z(e.rotateX)) {
    t.push(`rotateX(${e.rotateX}deg)`);
  }
  if (z(e.rotateY)) {
    t.push(`rotateY(${e.rotateY}deg)`);
  }
  if (z(e.skewX)) {
    t.push(`skewX(${e.skewX}deg)`);
  }
  if (z(e.skewY)) {
    t.push(`skewY(${e.skewY}deg)`);
  }
  return t.join(` `);
}
function Eg(e, t, n, r) {
  if (!n || !n.effect) {
    return;
  }
  let i = n.type;
  switch (i) {
    case `appear`:
      switch (n.tokenization) {
        case `element`:
          if (!e || !t) {
            return undefined;
          } else {
            return {
              opacity: n.effect.opacity,
              filter: r ? undefined : n.effect.filter,
              transform: r ? undefined : Tg(n.effect)
            };
          }
        default:
          if (!e || !t) {
            return {
              display: `inline-block`
            };
          } else {
            return {
              display: `inline-block`,
              opacity: n.effect.opacity,
              filter: r ? undefined : n.effect.filter,
              transform: r ? undefined : Tg(n.effect)
            };
          }
      }
    default:
      H(i);
  }
}
function Dg(e, n, i) {
  let a = za(() => new Set());
  let o = zo();
  let s = i || !o;
  let l = Ke();
  let u = r({
    hasMounted: false,
    hasAnimatedOnce: false,
    isAnimating: false,
    effect: e
  });
  u.current.effect = e;
  let d = e?.trigger ?? `onMount`;
  let f = e?.target;
  let p = e?.threshold;
  c(() => {
    if (!s || i) {
      return;
    }
    u.current.hasMounted = true;
    function e() {
      let {
        effect: e
      } = u.current;
      if (!s || !e || e?.repeat !== true && u.current.hasAnimatedOnce || e?.type === `appear` && u.current.isAnimating) {
        return;
      }
      Object.assign(u.current, {
        hasAnimatedOnce: true,
        isAnimating: true
      });
      let t = e.type;
      switch (t) {
        case `appear`:
          {
            let {
              transition: t,
              startDelay: n,
              repeat: r,
              tokenization: i
            } = e;
            let o = {
              current: undefined
            };
            kg(i, e.effect, a, t, n, r, l, () => {
              Object.assign(u.current, {
                isAnimating: false
              });
            }, o);
            return () => o.current?.();
          }
        default:
          H(t);
      }
    }
    switch (d) {
      case `onMount`:
        e();
        return;
      case `onInView`:
        {
          let t = n?.current;
          if (t) {
            return Ce(t, e, {
              amount: p ?? 0
            });
          } else {
            return undefined;
          }
        }
      case `onScrollTarget`:
        {
          let t = f?.ref?.current;
          if (t) {
            return Ce(t, e, {
              amount: p ?? 0,
              root: document,
              margin: f?.offset ? `${f.offset}px 0px 0px 0px` : undefined
            });
          } else {
            return undefined;
          }
        }
      default:
        H(d);
    }
  }, [s, a, i, n, f, p, d]);
  let m = !!e;
  let h = e ? wg(e) : undefined;
  return t(() => ({
    getTokenizer: () => {
      a.clear();
      if (!m) {
        return;
      }
      let {
        hasMounted: e,
        hasAnimatedOnce: t,
        effect: n
      } = u.current;
      let r = Eg(s, i || Og(e, t, n), u.current.effect, l);
      return {
        text: e => Cg(e, h, a, l, r),
        props: e => {
          if (n?.tokenization !== `element`) {
            return;
          }
          let t = yg();
          a.add(t);
          return {
            ref: t,
            style: {
              ...e,
              ...r
            }
          };
        }
      };
    },
    play: () => {
      let {
        effect: e
      } = u.current;
      if (!e) {
        return;
      }
      let t = e.type;
      switch (t) {
        case `appear`:
          {
            let {
              transition: t,
              startDelay: n
            } = e;
            kg(h, e.effect, a, t, n, false, l);
            break;
          }
        default:
          H(t);
      }
    }
  }), [s, m, a, i, h]);
}
function Og(e, t, n) {
  return (!e || n?.trigger !== `onMount`) && (!t || !!n?.repeat || n?.trigger !== `onInView` && n?.trigger !== `onScrollTarget`);
}
async function kg(e = `character`, t, n, r, i = 0, a = false, o, s, c) {
  let l = Sg(t, o);
  let u = new AbortController();
  if (c) {
    c.current = () => u.abort();
  }
  switch (e) {
    case `character`:
    case `element`:
    case `word`:
      {
        let e = await Ag(n, u);
        if (e === null || (je(e, l, {
          ...r,
          restDelta: 0.001,
          delay: Ie(r?.delay ?? 0, {
            startDelay: i
          })
        }).then(() => s?.()), !a || !c)) {
          return;
        }
        c.current = () => {
          let n = o ? {
            opacity: t.opacity
          } : t;
          je(e, n, {
            ...r,
            restDelta: 0.001,
            delay: Ie(r?.delay ?? 0, {
              startDelay: i
            })
          });
        };
        return;
      }
    case `line`:
      {
        try {
          for (let e of n) {
            await bg(e, u);
          }
        } catch {
          return;
        }
        let e;
        Me.read(() => {
          e = jg(n);
          if (e.length !== 0) {
            Me.update(() => {
              let t = e.map((e, t) => je(e, l, {
                ...r,
                restDelta: 0.001,
                delay: i + t * (r?.delay ?? 0)
              }));
              Promise.all(t).then(() => s?.());
            });
          }
        });
        if (!a || !c) {
          return;
        }
        c.current = () => {
          if (e.length === 0) {
            return;
          }
          let n = o ? {
            opacity: t.opacity
          } : t;
          e.forEach((e, t) => {
            je(e, n, {
              ...r,
              restDelta: 0.001,
              delay: i + t * (r?.delay ?? 0)
            });
          });
        };
        return;
      }
    default:
      H(e);
  }
}
async function Ag(e, t) {
  if (e.size === 0) {
    return null;
  }
  let n = [];
  for (let r of e) {
    try {
      let e = await bg(r, t);
      if (e) {
        n.push(e);
      }
    } catch {
      return null;
    }
  }
  return n;
}
function jg(e) {
  let t = [];
  let n = [];
  let r = null;
  for (let i of e) {
    if (!i.current) {
      continue;
    }
    let e = i.current.offsetTop;
    let a = i.current.offsetHeight;
    if (!a || r === null || e === r) {
      n.push(i.current);
    } else {
      t.push(n);
      n = [i.current];
    }
    if (a) {
      r = e;
    }
  }
  t.push(n);
  return t;
}
function Mg(e) {
  let t = {};
  for (let n in e) {
    if (_e(n) || qx(n)) {
      t[n] = e[n];
    }
  }
  return t;
}
function Ng(e) {
  return e.type === l;
}
function Pg(e) {
  return e.type === `br`;
}
function Fg(e, t, n, r, i = {}, a, o = Ng(e) ? -1 : 0) {
  let s = j.toArray(e.props.children);
  if (!ct(n)) {
    s = s.slice(0, 1);
  }
  let c = true;
  s = s.map(e => {
    if (!y(e) || !Pg(e)) {
      c = false;
    }
    if (y(e)) {
      return Fg(e, t, n, r, i, a, o + 1);
    }
    let s = ct(n) ? e : n;
    if (R(s) && a) {
      return a.text(s);
    } else {
      return s;
    }
  });
  let {
    "data-preset-tag": l,
    ...d
  } = e.props;
  if (R(e.type) || Ee(e.type)) {
    let n = he(e.type) || e.type;
    let u = l || n;
    let f = R(u) ? t?.[u] : undefined;
    d.className = Zc(`framer-text`, d.className, f);
    if (a && o === 0 && !c) {
      Object.assign(d, a.props(d.style));
    }
    let p = n === `h1` || n === `h2` || n === `h3` || n === `h4` || n === `h5` || n === `h6`;
    let m = t?.anchor;
    if (p && m) {
      let e = Ig(s, i);
      d.id = e;
      let t = Zc(`framer-text`, m);
      let n = _(`a`, {
        href: `#${e}`,
        className: t,
        children: s
      });
      d.style = {
        ...(d.style ?? {}),
        scrollMarginTop: r
      };
      s = [n];
    }
    if (u === `ol`) {
      d.style = {
        ...(d.style ?? {}),
        [Cx]: Rg(d.start ?? 1, j.count(d.children), d.style?.[Sx] ?? ``)
      };
    }
  }
  return u(e, d, ...s);
}
function Ig(e, t) {
  let n = Jr(e.map(Lg).join(``));
  let r = t[n] ?? 0;
  if (r > 0) {
    n += `-${r}`;
  }
  t[n] = r + 1;
  return n;
}
function Lg(e) {
  if (R(e) || z(e)) {
    return e.toString();
  } else if (y(e)) {
    return Lg(e.props.children);
  } else if (Array.isArray(e)) {
    return e.map(Lg).join(``);
  } else {
    return ``;
  }
}
function Rg(e, t, n) {
  return So(Number(e) || 1, t, n);
}
function zg(e) {
  let t = e * Math.PI / 180;
  let n = {
    x: -Math.sin(t) * 100,
    y: Math.cos(t) * 100
  };
  let r = Zi(n.x, n.y);
  let i = Vb(Zi(0.5, 0.5), r);
  let a = Y.points({
    x: 0,
    y: 0,
    width: 1,
    height: 1
  });
  let o = a.map(e => ({
    point: e,
    distance: Zi.distance(r, e)
  })).sort((e, t) => e.distance - t.distance);
  let s = o[0]?.point;
  let c = o[1]?.point;
  V(s && c, `linearGradientLine: Must have 2 closest points.`);
  let [l, u] = a.filter(e => !Zi.isEqual(e, s) && !Zi.isEqual(e, c));
  V(l && u, `linearGradientLine: Must have 2 opposing points.`);
  let d = Vb.intersection(i, Vb(s, c));
  let f = Vb.intersection(i, Vb(l, u));
  V(d && f, `linearGradientLine: Must have a start and end point.`);
  return Vb(d, f);
}
function Bg(e, t) {
  let n = zg(e.angle);
  let r = ks(e);
  let i = r[0]?.position ?? 0;
  let a = r[r.length - 1]?.position ?? 1;
  let o = Vb.pointAtPercentDistance(n, i);
  let s = Vb.pointAtPercentDistance(n, a);
  let c = nt([i, a], [0, 1]);
  return {
    id: `id${t}g${SS.hash(e)}`,
    x1: o.x,
    y1: o.y,
    x2: s.x,
    y2: s.y,
    stops: r.map(t => ({
      color: t.value,
      alpha: gS.getAlpha(t.value) * e.alpha,
      position: c(t.position)
    }))
  };
}
function Vg(e, t) {
  return {
    id: `id${t}g${wS.hash(e)}`,
    widthFactor: e.widthFactor,
    heightFactor: e.heightFactor,
    centerAnchorX: e.centerAnchorX,
    centerAnchorY: e.centerAnchorY,
    stops: ks(e).map(t => ({
      color: t.value,
      alpha: gS.getAlpha(t.value) * e.alpha,
      position: t.position
    }))
  };
}
function Hg(e) {
  if (!R(e) || e.charAt(e.length - 1) !== `%`) {
    return false;
  }
  let t = e.slice(0, -1);
  return z(parseFloat(t));
}
function Ug(e) {
  let t = e.slice(0, -1);
  let n = parseFloat(t);
  if (z(n)) {
    return n;
  } else {
    return 50;
  }
}
function Wg(e) {
  if (Hg(e)) {
    return Ug(e) / 100;
  } else if (e === `left`) {
    return 0;
  } else if (e === `right`) {
    return 1;
  } else {
    return 0.5;
  }
}
function Gg(e) {
  if (Hg(e)) {
    return Ug(e) / 100;
  } else if (e === `top`) {
    return 0;
  } else if (e === `bottom`) {
    return 1;
  } else {
    return 0.5;
  }
}
function Kg(e, t, n, r) {
  e = ub.get(e, `#09F`);
  if (!aS.isImageObject(e) || !e.pixelWidth || !e.pixelHeight) {
    return;
  }
  let i = e.pixelWidth;
  let a = e.pixelHeight;
  let o;
  let {
    fit: s
  } = e;
  let c = 1;
  let l = 1;
  let u = 0;
  let d = 0;
  if (s === `fill` || s === `fit` || s === `tile` || !s) {
    let n = 1;
    let f = 1;
    let p = i / a;
    let m = t.height * p;
    let h = t.width / p;
    let g = m / t.width;
    let _ = h / t.height;
    if (s === `tile`) {
      e.backgroundSize ??= 1;
      c = Math.round(e.backgroundSize * (i / 2));
      l = Math.round(e.backgroundSize * (a / 2));
      let n = t.x ?? 0;
      let s = t.y ?? 0;
      let f = 0;
      let p = 0;
      if (r) {
        f = n;
        p = s;
      }
      u = (t.width - c) * Wg(e.positionX) + f;
      d = (t.height - l) * Gg(e.positionY) + p;
      o = `translate(${u + n}, ${d + s})`;
    } else {
      if (s === `fill` || !s ? _ > g : _ < g) {
        f = _;
        d = (1 - _) * Gg(e.positionY);
      } else {
        n = g;
        u = (1 - g) * Wg(e.positionX);
      }
      o = `translate(${u}, ${d}) scale(${n}, ${f})`;
    }
  }
  return {
    id: `id${n}g-fillImage`,
    path: e.src ?? ``,
    transform: o,
    width: c,
    height: l,
    offsetX: u,
    offsetY: d
  };
}
function qg(e) {
  return e.startsWith(`data:${_k}`);
}
function Jg(e, t) {
  if (/^\w+:/u.test(e) && !qg(e)) {
    return e;
  }
  t = typeof t == `number` ? t <= 512 ? 512 : t <= 1024 ? 1024 : t <= 2048 ? 2048 : 4096 : undefined;
  let n = J.current() === J.export;
  return Qx.assetResolver(e, {
    pixelSize: t,
    isExport: n
  }) ?? ``;
}
function Yg(e, t) {
  c(() => Ck.subscribeToTemplate(e), [e]);
  return Ck.template(e, t);
}
function Xg(e) {
  try {
    let t = pg(e).getElementsByTagName(`svg`)[0];
    if (!t) {
      throw Error(`no svg element found`);
    }
    return t;
  } catch {
    return;
  }
}
function Zg(e, t) {
  $g(e, Qg(t));
}
function Qg(e) {
  return e.replace(/[^\w\-:.]|^[^a-z]+/gi, ``);
}
function $g(e, t) {
  e_(e, t);
  Array.from(e.children).forEach(e => {
    $g(e, t);
  });
}
function e_(e, t) {
  e.getAttributeNames().forEach(n => {
    let r = e.getAttribute(n);
    if (!r) {
      return;
    }
    if (n === `id`) {
      e.setAttribute(n, `${t}_${r}`);
    }
    if (n === `href` || n === `xlink:href`) {
      let [i, a] = r.split(`#`);
      if (i) {
        return;
      }
      e.setAttribute(n, `#${t}_${a}`);
      return;
    }
    let i = `url(#`;
    if (r.includes(i)) {
      let a = r.replace(i, `${i}${t}_`);
      e.setAttribute(n, a);
    }
  });
}
function t_(e) {
  if (!e) {
    return;
  }
  let t = /(-?[\d.]+)([a-z%]*)/u.exec(e);
  if (t?.[1] !== undefined && t?.[2] !== undefined && !t[2]?.startsWith(`%`)) {
    return Math.round(parseFloat(t[1]) * (wk[t[2]] || 1));
  }
}
function n_(e) {
  let t = t_(e.getAttribute(`width`));
  let n = t_(e.getAttribute(`height`));
  if (typeof t == `number` && typeof n == `number` && !(t <= 0) && !(n <= 0)) {
    return {
      width: t,
      height: n
    };
  }
}
function r_(e) {
  return e.indexOf(`image`) >= 0;
}
function i_(e) {
  return e.indexOf(`var(--`) >= 0;
}
function a_(e) {
  return !!e.borderRadius || !!e.borderBottomLeftRadius || !!e.borderBottomRightRadius || !!e.borderTopLeftRadius || !!e.borderTopRightRadius;
}
function o_(e, t) {
  let n = e.current;
  if (!n) {
    return;
  }
  let r = t.providedWindow ?? K;
  let i = n.firstElementChild;
  if (!i || !(i instanceof r.SVGSVGElement)) {
    return;
  }
  if (!i.getAttribute(`viewBox`)) {
    let e = Ck.getViewBox(t.svg);
    if (e) {
      i.setAttribute(`viewBox`, e);
    }
  }
  let {
    withExternalLayout: a,
    parentSize: o
  } = t;
  if (!a && to(t) && o !== 1 && o !== 2) {
    return;
  }
  let {
    intrinsicWidth: s,
    intrinsicHeight: c,
    _constraints: l
  } = t;
  if (i.viewBox?.baseVal?.width === 0 && i.viewBox?.baseVal?.height === 0 && U(s) && U(c)) {
    i.setAttribute(`viewBox`, `0 0 ${s} ${c}`);
  }
  if (l && l.aspectRatio) {
    i.setAttribute(`preserveAspectRatio`, ``);
  } else {
    i.setAttribute(`preserveAspectRatio`, `none`);
  }
  i.setAttribute(`width`, `100%`);
  i.setAttribute(`height`, `100%`);
}
function s_({
  height: e,
  width: t,
  children: n
}) {
  let r = c_();
  if (!r || !n) {
    return n;
  }
  let {
    props: i
  } = r;
  return _(P.li, {
    ...i,
    style: {
      ...i.style,
      width: t ?? `fit-content`,
      height: e ?? `fit-content`
    },
    children: n
  });
}
function c_() {
  try {
    return Hm();
  } catch {
    return;
  }
}
function l_(e) {
  if (e > kk) {
    return `lazy`;
  } else {
    return undefined;
  }
}
function u_(e, t, n) {
  let r = p_(t);
  if (!n?.supportsExplicitInterCodegen && !r.some(e => e.explicitInter === false)) {
    r.push({
      explicitInter: false,
      fonts: []
    });
  }
  Object.assign(e, {
    fonts: r
  });
}
function d_(e) {
  if (e) {
    return e.fonts ?? Ai();
  } else {
    return Ai();
  }
}
function f_(e) {
  if (e.length === 0) {
    return [{
      explicitInter: false,
      fonts: []
    }];
  } else {
    return p_(e);
  }
}
function p_(e) {
  let t = {
    explicitInter: false,
    fonts: []
  };
  let n = [];
  for (let r of e) {
    if (m_(r)) {
      n.push({
        explicitInter: r.explicitInter,
        fonts: r.fonts.map(h_)
      });
    } else {
      t.fonts.push(h_(r));
    }
  }
  if (t.fonts.length > 0) {
    n.push(t);
  }
  return n;
}
function m_(e) {
  return Ak in e;
}
function h_(e) {
  let t = g_(e) || __(e) ? e : v_(e);
  if (__(t)) {
    return t;
  } else {
    return y_(t);
  }
}
function g_(e) {
  return `source` in e;
}
function __(e) {
  return `cssFamilyName` in e;
}
function v_(e) {
  let t;
  t = e.url.startsWith(`https://fonts.gstatic.com/s/`) ? `google` : e.url.startsWith(`https://framerusercontent.com/third-party-assets/fontshare/`) ? `fontshare` : `custom`;
  return {
    ...e,
    source: t
  };
}
function y_(e) {
  let {
    family: t,
    ...n
  } = e;
  let r = e.variationAxes && e.source !== `custom` ? `${t} ${iO}` : t;
  return {
    ...n,
    uiFamilyName: t,
    cssFamilyName: r
  };
}
function b_(e, t) {
  let n = `${e}-start`;
  performance.mark(n);
  t();
  let r = `${e}-end`;
  performance.mark(r);
  performance.measure(e, n, r);
}
function x_(e) {
  return e.loader;
}
function S_(e, t, n) {
  let r = x_(e);
  if (r) {
    return r.load(t, n);
  } else {
    return Promise.resolve(undefined);
  }
}
var C_;
var w_;
var T_;
var E_;
var D_;
var O_;
var k_;
var A_;
var j_;
var M_;
var N_;
var P_;
var F_;
var I_;
var L_;
var R_;
var z_;
var B_;
var V_;
var H_;
var U_;
var W_;
var G_;
var K_;
var q_;
var J_;
var Y_;
var X_;
var Z_;
var Q_;
var $_;
var ev;
var tv;
var nv;
var rv;
var iv;
var av;
var ov;
var sv;
var cv;
var lv;
var uv;
var dv;
var fv;
var K;
var pv;
var mv;
var hv;
var gv;
var _v;
var vv;
var yv;
var bv;
var xv;
var Sv;
var Cv;
var wv;
var Tv;
var Ev;
var Dv;
var Ov;
var kv;
var Av;
var jv;
var Mv;
var Nv;
var Pv;
var Fv;
var Iv;
var Lv;
var Rv;
var zv;
var Bv;
var Vv;
var Hv;
var Uv;
var Wv;
var Gv;
var Kv;
var qv;
var Jv;
var Yv;
var Xv;
var Zv;
var Qv;
var $v;
var ey;
var ty;
var ny;
var ry;
var iy;
var ay;
var oy;
var sy;
var cy;
var ly;
var uy;
var dy;
var fy;
var py;
var my;
var hy;
var gy;
var _y;
var vy;
var yy;
var by;
var xy;
var Sy;
var Cy;
var wy;
var Ty;
var Ey;
var Dy;
var Oy;
var ky;
var Ay;
var jy;
var My;
var Ny;
var Py;
var Fy;
var Iy;
var Ly;
var Ry;
var zy;
var By;
var Vy;
var Hy;
var Uy;
var Wy;
var Gy;
var Ky;
var qy;
var Jy;
var Yy;
var Xy;
var Zy;
var Qy;
var $y;
var eb;
var tb;
var nb;
var rb;
var ib;
var ab;
var ob;
var sb;
var cb;
var lb;
var ub;
var db;
var fb;
var pb;
var mb;
var hb;
var gb;
var _b;
var vb;
var yb;
var bb;
var xb;
var Sb;
var Cb;
var q;
var wb;
var Tb;
var Eb;
var Db;
var Ob;
var kb;
var Ab;
var jb;
var Mb;
var Nb;
var J;
var Pb;
var Fb;
var Ib;
var Lb;
var Rb;
var zb;
var Bb;
var Vb;
var Y;
var Hb;
var Ub;
var Wb;
var Gb;
var Kb;
var qb;
var Jb;
var Yb;
var Xb;
var Zb;
var Qb;
var $b;
var ex;
var tx;
var nx;
var rx;
var ix;
var ax;
var ox;
var X;
var sx;
var cx;
var lx;
var ux;
var Z;
var dx;
var fx;
var px;
var mx;
var hx;
var gx;
var _x;
var vx;
var yx;
var bx;
var xx;
var Sx;
var Cx;
var wx;
var Tx;
var Ex;
var Dx;
var Ox;
var kx;
var Ax;
var jx;
var Mx;
var Nx;
var Px;
var Fx;
var Ix;
var Lx;
var Rx;
var zx;
var Bx;
var Vx;
var Hx;
var Ux;
var Wx;
var Gx;
var Kx;
var qx;
var Jx;
var Yx;
var Xx;
var Zx;
var Qx;
var $x;
var eS;
var tS;
var nS;
var rS;
var iS;
var aS;
var oS;
var sS;
var cS;
var lS;
var uS;
var dS;
var fS;
var pS;
var mS;
var hS;
var gS;
var _S;
var vS;
var yS;
var bS;
var xS;
var SS;
var CS;
var wS;
var TS;
var ES;
var DS;
var OS;
var kS;
var AS;
var jS;
var MS;
var NS;
var PS;
var FS;
var IS;
var LS;
var RS;
var zS;
var BS;
var VS;
var HS;
var US;
var WS;
var GS;
var KS;
var qS;
var JS;
var YS;
var XS;
var ZS;
var QS;
var $S;
var eC;
var tC;
var nC;
var rC;
var iC;
var aC;
var oC;
var sC;
var cC;
var lC;
var uC;
var dC;
var fC;
var pC;
var mC;
var hC;
var gC;
var _C;
var vC;
var yC;
var bC;
var xC;
var SC;
var CC;
var wC;
var TC;
var EC;
var DC;
var OC;
var kC;
var AC;
var jC;
var MC;
var NC;
var PC;
var FC;
var IC;
var LC;
var RC;
var zC;
var BC;
var VC;
var HC;
var UC;
var WC;
var GC;
var KC;
var qC;
var JC;
var YC;
var XC;
var ZC;
var QC;
var $C;
var ew;
var tw;
var nw;
var rw;
var iw;
var aw;
var ow;
var sw;
var cw;
var lw;
var uw;
var dw;
var fw;
var pw;
var mw;
var hw;
var gw;
var _w;
var vw;
var yw;
var bw;
var xw;
var Sw;
var Cw;
var ww;
var Tw;
var Ew;
var Dw;
var Ow;
var kw;
var Aw;
var jw;
var Mw;
var Nw;
var Pw;
var Fw;
var Iw;
var Lw;
var Rw;
var zw;
var Bw;
var Vw;
var Hw;
var Uw;
var Ww;
var Gw;
var Kw;
var qw;
var Jw;
var Yw;
var Xw;
var Zw;
var Qw;
var $w;
var eT;
var tT;
var nT;
var rT;
var iT;
var aT;
var oT;
var sT;
var cT;
var lT;
var uT;
var dT;
var fT;
var pT;
var mT;
var hT;
var gT;
var _T;
var vT;
var yT;
var bT;
var xT;
var ST;
var CT;
var wT;
var TT;
var ET;
var DT;
var OT;
var kT;
var AT;
var jT;
var MT;
var NT;
var PT;
var FT;
var IT;
var LT;
var RT;
var zT;
var BT;
var VT;
var HT;
var UT;
var WT;
var GT;
var KT;
var qT;
var JT;
var YT;
var XT;
var ZT;
var QT;
var $T;
var eE;
var tE;
var nE;
var rE;
var iE;
var aE;
var oE;
var sE;
var Q;
var cE;
var lE;
var uE;
var dE;
var fE;
var $;
var pE;
var mE;
var hE;
var gE;
var _E;
var vE;
var yE;
var bE;
var xE;
var SE;
var CE;
var wE;
var TE;
var EE;
var DE;
var OE;
var kE;
var AE;
var jE;
var ME;
var NE;
var PE;
var FE;
var IE;
var LE;
var RE;
var zE;
var BE;
var VE;
var HE;
var UE;
var WE;
var GE;
var KE;
var qE;
var JE;
var YE;
var XE;
var ZE;
var QE;
var $E;
var eD;
var tD;
var nD;
var rD;
var iD;
var aD;
var oD;
var sD;
var cD;
var lD;
var uD;
var dD;
var fD;
var pD;
var mD;
var hD;
var gD;
var _D;
var vD;
var yD;
var bD;
var xD;
var SD;
var CD;
var wD;
var TD;
var ED;
var DD;
var OD;
var kD;
var AD;
var jD;
var MD;
var ND;
var PD;
var FD;
var ID;
var LD;
var RD;
var zD;
var BD;
var VD;
var HD;
var UD;
var WD;
var GD;
var KD;
var qD;
var JD;
var YD;
var XD;
var ZD;
var QD;
var $D;
var eO;
var tO;
var nO;
var rO;
var iO;
var aO;
var oO;
var sO;
var cO;
var lO;
var uO;
var dO;
var fO;
var pO;
var mO;
var hO;
var gO;
var _O;
var vO;
var yO;
var bO;
var xO;
var SO;
var CO;
var wO;
var TO;
var EO;
var DO;
var OO;
var kO;
var AO;
var jO;
var MO;
var NO;
var PO;
var FO;
var IO;
var LO;
var RO;
var zO;
var BO;
var VO;
var HO;
var UO;
var WO;
var GO;
var KO;
var qO;
var JO;
var YO;
var XO;
var ZO;
var QO;
var $O;
var ek;
var tk;
var nk;
var rk;
var ik;
var ak;
var ok;
var sk;
var ck;
var lk;
var uk;
var dk;
var fk;
var pk;
var mk;
var hk;
var gk;
var _k;
var vk;
var yk;
var bk;
var xk;
var Sk;
var Ck;
var wk;
var Tk;
var Ek;
var Dk;
var Ok;
var kk;
var Ak;
var jk = e(() => {
  o();
  $e();
  ze();
  n();
  D();
  h();
  C_ = Ze({
    "../../../node_modules/hsluv/dist/hsluv.cjs"(e) {
      Object.defineProperty(e, "__esModule", {
        value: true
      });
      e.Hsluv = undefined;
      var t = class e {
        constructor() {
          this.hex = `#000000`;
          this.rgb_r = 0;
          this.rgb_g = 0;
          this.rgb_b = 0;
          this.xyz_x = 0;
          this.xyz_y = 0;
          this.xyz_z = 0;
          this.luv_l = 0;
          this.luv_u = 0;
          this.luv_v = 0;
          this.lch_l = 0;
          this.lch_c = 0;
          this.lch_h = 0;
          this.hsluv_h = 0;
          this.hsluv_s = 0;
          this.hsluv_l = 0;
          this.hpluv_h = 0;
          this.hpluv_p = 0;
          this.hpluv_l = 0;
          this.r0s = 0;
          this.r0i = 0;
          this.r1s = 0;
          this.r1i = 0;
          this.g0s = 0;
          this.g0i = 0;
          this.g1s = 0;
          this.g1i = 0;
          this.b0s = 0;
          this.b0i = 0;
          this.b1s = 0;
          this.b1i = 0;
        }
        static fromLinear(e) {
          if (e <= 0.0031308) {
            return e * 12.92;
          } else {
            return e ** (1 / 2.4) * 1.055 - 0.055;
          }
        }
        static toLinear(e) {
          if (e > 0.04045) {
            return ((e + 0.055) / 1.055) ** 2.4;
          } else {
            return e / 12.92;
          }
        }
        static yToL(t) {
          if (t <= e.epsilon) {
            return t / e.refY * e.kappa;
          } else {
            return (t / e.refY) ** (1 / 3) * 116 - 16;
          }
        }
        static lToY(t) {
          if (t <= 8) {
            return e.refY * t / e.kappa;
          } else {
            return e.refY * ((t + 16) / 116) ** 3;
          }
        }
        static rgbChannelToHex(t) {
          let n = Math.round(t * 255);
          let r = n % 16;
          let i = (n - r) / 16 | 0;
          return e.hexChars.charAt(i) + e.hexChars.charAt(r);
        }
        static hexToRgbChannel(t, n) {
          let r = e.hexChars.indexOf(t.charAt(n));
          let i = e.hexChars.indexOf(t.charAt(n + 1));
          return (r * 16 + i) / 255;
        }
        static distanceFromOriginAngle(e, t, n) {
          let r = t / (Math.sin(n) - e * Math.cos(n));
          if (r < 0) {
            return Infinity;
          } else {
            return r;
          }
        }
        static distanceFromOrigin(e, t) {
          return Math.abs(t) / Math.sqrt(e ** 2 + 1);
        }
        static min6(e, t, n, r, i, a) {
          return Math.min(e, Math.min(t, Math.min(n, Math.min(r, Math.min(i, a)))));
        }
        rgbToHex() {
          this.hex = `#`;
          this.hex += e.rgbChannelToHex(this.rgb_r);
          this.hex += e.rgbChannelToHex(this.rgb_g);
          this.hex += e.rgbChannelToHex(this.rgb_b);
        }
        hexToRgb() {
          this.hex = this.hex.toLowerCase();
          this.rgb_r = e.hexToRgbChannel(this.hex, 1);
          this.rgb_g = e.hexToRgbChannel(this.hex, 3);
          this.rgb_b = e.hexToRgbChannel(this.hex, 5);
        }
        xyzToRgb() {
          this.rgb_r = e.fromLinear(e.m_r0 * this.xyz_x + e.m_r1 * this.xyz_y + e.m_r2 * this.xyz_z);
          this.rgb_g = e.fromLinear(e.m_g0 * this.xyz_x + e.m_g1 * this.xyz_y + e.m_g2 * this.xyz_z);
          this.rgb_b = e.fromLinear(e.m_b0 * this.xyz_x + e.m_b1 * this.xyz_y + e.m_b2 * this.xyz_z);
        }
        rgbToXyz() {
          let t = e.toLinear(this.rgb_r);
          let n = e.toLinear(this.rgb_g);
          let r = e.toLinear(this.rgb_b);
          this.xyz_x = t * 0.41239079926595 + n * 0.35758433938387 + r * 0.18048078840183;
          this.xyz_y = t * 0.21263900587151 + n * 0.71516867876775 + r * 0.072192315360733;
          this.xyz_z = t * 0.019330818715591 + n * 0.11919477979462 + r * 0.95053215224966;
        }
        xyzToLuv() {
          let t = this.xyz_x + this.xyz_y * 15 + this.xyz_z * 3;
          let n = this.xyz_x * 4;
          let r = this.xyz_y * 9;
          if (t === 0) {
            n = NaN;
            r = NaN;
          } else {
            n /= t;
            r /= t;
          }
          this.luv_l = e.yToL(this.xyz_y);
          if (this.luv_l === 0) {
            this.luv_u = 0;
            this.luv_v = 0;
          } else {
            this.luv_u = this.luv_l * 13 * (n - e.refU);
            this.luv_v = this.luv_l * 13 * (r - e.refV);
          }
        }
        luvToXyz() {
          if (this.luv_l === 0) {
            this.xyz_x = 0;
            this.xyz_y = 0;
            this.xyz_z = 0;
            return;
          }
          let t = this.luv_u / (this.luv_l * 13) + e.refU;
          let n = this.luv_v / (this.luv_l * 13) + e.refV;
          this.xyz_y = e.lToY(this.luv_l);
          this.xyz_x = 0 - this.xyz_y * 9 * t / ((t - 4) * n - t * n);
          this.xyz_z = (this.xyz_y * 9 - n * 15 * this.xyz_y - n * this.xyz_x) / (n * 3);
        }
        luvToLch() {
          this.lch_l = this.luv_l;
          this.lch_c = Math.sqrt(this.luv_u * this.luv_u + this.luv_v * this.luv_v);
          if (this.lch_c < 1e-8) {
            this.lch_h = 0;
          } else {
            let e = Math.atan2(this.luv_v, this.luv_u);
            this.lch_h = e * 180 / Math.PI;
            if (this.lch_h < 0) {
              this.lch_h = 360 + this.lch_h;
            }
          }
        }
        lchToLuv() {
          let e = this.lch_h / 180 * Math.PI;
          this.luv_l = this.lch_l;
          this.luv_u = Math.cos(e) * this.lch_c;
          this.luv_v = Math.sin(e) * this.lch_c;
        }
        calculateBoundingLines(t) {
          let n = (t + 16) ** 3 / 1560896;
          let r = n > e.epsilon ? n : t / e.kappa;
          let i = r * (e.m_r0 * 284517 - e.m_r2 * 94839);
          let a = r * (e.m_r2 * 838422 + e.m_r1 * 769860 + e.m_r0 * 731718);
          let o = r * (e.m_r2 * 632260 - e.m_r1 * 126452);
          let s = r * (e.m_g0 * 284517 - e.m_g2 * 94839);
          let c = r * (e.m_g2 * 838422 + e.m_g1 * 769860 + e.m_g0 * 731718);
          let l = r * (e.m_g2 * 632260 - e.m_g1 * 126452);
          let u = r * (e.m_b0 * 284517 - e.m_b2 * 94839);
          let d = r * (e.m_b2 * 838422 + e.m_b1 * 769860 + e.m_b0 * 731718);
          let f = r * (e.m_b2 * 632260 - e.m_b1 * 126452);
          this.r0s = i / o;
          this.r0i = a * t / o;
          this.r1s = i / (o + 126452);
          this.r1i = (a - 769860) * t / (o + 126452);
          this.g0s = s / l;
          this.g0i = c * t / l;
          this.g1s = s / (l + 126452);
          this.g1i = (c - 769860) * t / (l + 126452);
          this.b0s = u / f;
          this.b0i = d * t / f;
          this.b1s = u / (f + 126452);
          this.b1i = (d - 769860) * t / (f + 126452);
        }
        calcMaxChromaHpluv() {
          let t = e.distanceFromOrigin(this.r0s, this.r0i);
          let n = e.distanceFromOrigin(this.r1s, this.r1i);
          let r = e.distanceFromOrigin(this.g0s, this.g0i);
          let i = e.distanceFromOrigin(this.g1s, this.g1i);
          let a = e.distanceFromOrigin(this.b0s, this.b0i);
          let o = e.distanceFromOrigin(this.b1s, this.b1i);
          return e.min6(t, n, r, i, a, o);
        }
        calcMaxChromaHsluv(t) {
          let n = t / 360 * Math.PI * 2;
          let r = e.distanceFromOriginAngle(this.r0s, this.r0i, n);
          let i = e.distanceFromOriginAngle(this.r1s, this.r1i, n);
          let a = e.distanceFromOriginAngle(this.g0s, this.g0i, n);
          let o = e.distanceFromOriginAngle(this.g1s, this.g1i, n);
          let s = e.distanceFromOriginAngle(this.b0s, this.b0i, n);
          let c = e.distanceFromOriginAngle(this.b1s, this.b1i, n);
          return e.min6(r, i, a, o, s, c);
        }
        hsluvToLch() {
          if (this.hsluv_l > 99.9999999) {
            this.lch_l = 100;
            this.lch_c = 0;
          } else if (this.hsluv_l < 1e-8) {
            this.lch_l = 0;
            this.lch_c = 0;
          } else {
            this.lch_l = this.hsluv_l;
            this.calculateBoundingLines(this.hsluv_l);
            let e = this.calcMaxChromaHsluv(this.hsluv_h);
            this.lch_c = e / 100 * this.hsluv_s;
          }
          this.lch_h = this.hsluv_h;
        }
        lchToHsluv() {
          if (this.lch_l > 99.9999999) {
            this.hsluv_s = 0;
            this.hsluv_l = 100;
          } else if (this.lch_l < 1e-8) {
            this.hsluv_s = 0;
            this.hsluv_l = 0;
          } else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHsluv(this.lch_h);
            this.hsluv_s = this.lch_c / e * 100;
            this.hsluv_l = this.lch_l;
          }
          this.hsluv_h = this.lch_h;
        }
        hpluvToLch() {
          if (this.hpluv_l > 99.9999999) {
            this.lch_l = 100;
            this.lch_c = 0;
          } else if (this.hpluv_l < 1e-8) {
            this.lch_l = 0;
            this.lch_c = 0;
          } else {
            this.lch_l = this.hpluv_l;
            this.calculateBoundingLines(this.hpluv_l);
            let e = this.calcMaxChromaHpluv();
            this.lch_c = e / 100 * this.hpluv_p;
          }
          this.lch_h = this.hpluv_h;
        }
        lchToHpluv() {
          if (this.lch_l > 99.9999999) {
            this.hpluv_p = 0;
            this.hpluv_l = 100;
          } else if (this.lch_l < 1e-8) {
            this.hpluv_p = 0;
            this.hpluv_l = 0;
          } else {
            this.calculateBoundingLines(this.lch_l);
            let e = this.calcMaxChromaHpluv();
            this.hpluv_p = this.lch_c / e * 100;
            this.hpluv_l = this.lch_l;
          }
          this.hpluv_h = this.lch_h;
        }
        hsluvToRgb() {
          this.hsluvToLch();
          this.lchToLuv();
          this.luvToXyz();
          this.xyzToRgb();
        }
        hpluvToRgb() {
          this.hpluvToLch();
          this.lchToLuv();
          this.luvToXyz();
          this.xyzToRgb();
        }
        hsluvToHex() {
          this.hsluvToRgb();
          this.rgbToHex();
        }
        hpluvToHex() {
          this.hpluvToRgb();
          this.rgbToHex();
        }
        rgbToHsluv() {
          this.rgbToXyz();
          this.xyzToLuv();
          this.luvToLch();
          this.lchToHpluv();
          this.lchToHsluv();
        }
        rgbToHpluv() {
          this.rgbToXyz();
          this.xyzToLuv();
          this.luvToLch();
          this.lchToHpluv();
          this.lchToHpluv();
        }
        hexToHsluv() {
          this.hexToRgb();
          this.rgbToHsluv();
        }
        hexToHpluv() {
          this.hexToRgb();
          this.rgbToHpluv();
        }
      };
      e.Hsluv = t;
      t.hexChars = `0123456789abcdef`;
      t.refY = 1;
      t.refU = 0.19783000664283;
      t.refV = 0.46831999493879;
      t.kappa = 903.2962962;
      t.epsilon = 0.0088564516;
      t.m_r0 = 3.240969941904521;
      t.m_r1 = -1.537383177570093;
      t.m_r2 = -0.498610760293;
      t.m_g0 = -0.96924363628087;
      t.m_g1 = 1.87596750150772;
      t.m_g2 = 0.041555057407175;
      t.m_b0 = 0.055630079696993;
      t.m_b1 = -0.20397695888897;
      t.m_b2 = 1.056971514242878;
    }
  });
  w_ = Ze({
    "../../../node_modules/eventemitter3/index.js"(e, t) {
      var n = Object.prototype.hasOwnProperty;
      var r = `~`;
      function i() {}
      if (Object.create) {
        i.prototype = Object.create(null);
        if (!new i().__proto__) {
          r = false;
        }
      }
      function a(e, t, n) {
        this.fn = e;
        this.context = t;
        this.once = n || false;
      }
      function o(e, t, n, i, o) {
        if (typeof n != `function`) {
          throw TypeError(`The listener must be a function`);
        }
        var s = new a(n, i || e, o);
        var c = r ? r + t : t;
        if (e._events[c]) {
          if (e._events[c].fn) {
            e._events[c] = [e._events[c], s];
          } else {
            e._events[c].push(s);
          }
        } else {
          e._events[c] = s;
          e._eventsCount++;
        }
        return e;
      }
      function s(e, t) {
        if (--e._eventsCount === 0) {
          e._events = new i();
        } else {
          delete e._events[t];
        }
      }
      function c() {
        this._events = new i();
        this._eventsCount = 0;
      }
      c.prototype.eventNames = function () {
        var e = [];
        var t;
        var i;
        if (this._eventsCount === 0) {
          return e;
        }
        for (i in t = this._events) {
          if (n.call(t, i)) {
            e.push(r ? i.slice(1) : i);
          }
        }
        if (Object.getOwnPropertySymbols) {
          return e.concat(Object.getOwnPropertySymbols(t));
        } else {
          return e;
        }
      };
      c.prototype.listeners = function (e) {
        var t = r ? r + e : e;
        var n = this._events[t];
        if (!n) {
          return [];
        }
        if (n.fn) {
          return [n.fn];
        }
        for (var i = 0, a = n.length, o = Array(a); i < a; i++) {
          o[i] = n[i].fn;
        }
        return o;
      };
      c.prototype.listenerCount = function (e) {
        var t = r ? r + e : e;
        var n = this._events[t];
        if (n) {
          if (n.fn) {
            return 1;
          } else {
            return n.length;
          }
        } else {
          return 0;
        }
      };
      c.prototype.emit = function (e, t, n, i, a, o) {
        var s = r ? r + e : e;
        if (!this._events[s]) {
          return false;
        }
        var c = this._events[s];
        var l = arguments.length;
        var u;
        var d;
        if (c.fn) {
          if (c.once) {
            this.removeListener(e, c.fn, undefined, true);
          }
          switch (l) {
            case 1:
              c.fn.call(c.context);
              return true;
            case 2:
              c.fn.call(c.context, t);
              return true;
            case 3:
              c.fn.call(c.context, t, n);
              return true;
            case 4:
              c.fn.call(c.context, t, n, i);
              return true;
            case 5:
              c.fn.call(c.context, t, n, i, a);
              return true;
            case 6:
              c.fn.call(c.context, t, n, i, a, o);
              return true;
          }
          d = 1;
          u = Array(l - 1);
          for (; d < l; d++) {
            u[d - 1] = arguments[d];
          }
          c.fn.apply(c.context, u);
        } else {
          var f = c.length;
          var p;
          for (d = 0; d < f; d++) {
            if (c[d].once) {
              this.removeListener(e, c[d].fn, undefined, true);
            }
            switch (l) {
              case 1:
                c[d].fn.call(c[d].context);
                break;
              case 2:
                c[d].fn.call(c[d].context, t);
                break;
              case 3:
                c[d].fn.call(c[d].context, t, n);
                break;
              case 4:
                c[d].fn.call(c[d].context, t, n, i);
                break;
              default:
                if (!u) {
                  p = 1;
                  u = Array(l - 1);
                  for (; p < l; p++) {
                    u[p - 1] = arguments[p];
                  }
                }
                c[d].fn.apply(c[d].context, u);
            }
          }
        }
        return true;
      };
      c.prototype.on = function (e, t, n) {
        return o(this, e, t, n, false);
      };
      c.prototype.once = function (e, t, n) {
        return o(this, e, t, n, true);
      };
      c.prototype.removeListener = function (e, t, n, i) {
        var a = r ? r + e : e;
        if (!this._events[a]) {
          return this;
        }
        if (!t) {
          s(this, a);
          return this;
        }
        var o = this._events[a];
        if (o.fn) {
          if (o.fn === t && (!i || o.once) && (!n || o.context === n)) {
            s(this, a);
          }
        } else {
          for (var c = 0, l = [], u = o.length; c < u; c++) {
            if (o[c].fn !== t || i && !o[c].once || n && o[c].context !== n) {
              l.push(o[c]);
            }
          }
          if (l.length) {
            this._events[a] = l.length === 1 ? l[0] : l;
          } else {
            s(this, a);
          }
        }
        return this;
      };
      c.prototype.removeAllListeners = function (e) {
        var t;
        if (e) {
          t = r ? r + e : e;
          if (this._events[t]) {
            s(this, t);
          }
        } else {
          this._events = new i();
          this._eventsCount = 0;
        }
        return this;
      };
      c.prototype.off = c.prototype.removeListener;
      c.prototype.addListener = c.prototype.on;
      c.prefixed = r;
      c.EventEmitter = c;
      if (t !== undefined) {
        t.exports = c;
      }
    }
  });
  T_ = Ze({
    "../../../node_modules/hoist-non-react-statics/node_modules/react-is/cjs/react-is.production.min.js"(e) {
      var t = typeof Symbol == `function` && Symbol.for;
      var n = t ? Symbol.for(`react.element`) : 60103;
      var r = t ? Symbol.for(`react.portal`) : 60106;
      var i = t ? Symbol.for(`react.fragment`) : 60107;
      var a = t ? Symbol.for(`react.strict_mode`) : 60108;
      var o = t ? Symbol.for(`react.profiler`) : 60114;
      var s = t ? Symbol.for(`react.provider`) : 60109;
      var c = t ? Symbol.for(`react.context`) : 60110;
      var l = t ? Symbol.for(`react.async_mode`) : 60111;
      var u = t ? Symbol.for(`react.concurrent_mode`) : 60111;
      var d = t ? Symbol.for(`react.forward_ref`) : 60112;
      var f = t ? Symbol.for(`react.suspense`) : 60113;
      var p = t ? Symbol.for(`react.suspense_list`) : 60120;
      var m = t ? Symbol.for(`react.memo`) : 60115;
      var h = t ? Symbol.for(`react.lazy`) : 60116;
      var g = t ? Symbol.for(`react.block`) : 60121;
      var _ = t ? Symbol.for(`react.fundamental`) : 60117;
      var v = t ? Symbol.for(`react.responder`) : 60118;
      var y = t ? Symbol.for(`react.scope`) : 60119;
      function b(e) {
        if (typeof e == `object` && e) {
          var t = e.$$typeof;
          switch (t) {
            case n:
              e = e.type;
              switch (e) {
                case l:
                case u:
                case i:
                case o:
                case a:
                case f:
                  return e;
                default:
                  e &&= e.$$typeof;
                  switch (e) {
                    case c:
                    case d:
                    case h:
                    case m:
                    case s:
                      return e;
                    default:
                      return t;
                  }
              }
            case r:
              return t;
          }
        }
      }
      function x(e) {
        return b(e) === u;
      }
      e.AsyncMode = l;
      e.ConcurrentMode = u;
      e.ContextConsumer = c;
      e.ContextProvider = s;
      e.Element = n;
      e.ForwardRef = d;
      e.Fragment = i;
      e.Lazy = h;
      e.Memo = m;
      e.Portal = r;
      e.Profiler = o;
      e.StrictMode = a;
      e.Suspense = f;
      e.isAsyncMode = function (e) {
        return x(e) || b(e) === l;
      };
      e.isConcurrentMode = x;
      e.isContextConsumer = function (e) {
        return b(e) === c;
      };
      e.isContextProvider = function (e) {
        return b(e) === s;
      };
      e.isElement = function (e) {
        return typeof e == `object` && !!e && e.$$typeof === n;
      };
      e.isForwardRef = function (e) {
        return b(e) === d;
      };
      e.isFragment = function (e) {
        return b(e) === i;
      };
      e.isLazy = function (e) {
        return b(e) === h;
      };
      e.isMemo = function (e) {
        return b(e) === m;
      };
      e.isPortal = function (e) {
        return b(e) === r;
      };
      e.isProfiler = function (e) {
        return b(e) === o;
      };
      e.isStrictMode = function (e) {
        return b(e) === a;
      };
      e.isSuspense = function (e) {
        return b(e) === f;
      };
      e.isValidElementType = function (e) {
        return typeof e == `string` || typeof e == `function` || e === i || e === u || e === o || e === a || e === f || e === p || typeof e == `object` && !!e && (e.$$typeof === h || e.$$typeof === m || e.$$typeof === s || e.$$typeof === c || e.$$typeof === d || e.$$typeof === _ || e.$$typeof === v || e.$$typeof === y || e.$$typeof === g);
      };
      e.typeOf = b;
    }
  });
  E_ = Ze({
    "../../../node_modules/hoist-non-react-statics/node_modules/react-is/index.js"(e, t) {
      t.exports = T_();
    }
  });
  D_ = Ze({
    "../../../node_modules/hoist-non-react-statics/dist/hoist-non-react-statics.cjs.js"(e, t) {
      var n = E_();
      var r = {
        childContextTypes: true,
        contextType: true,
        contextTypes: true,
        defaultProps: true,
        displayName: true,
        getDefaultProps: true,
        getDerivedStateFromError: true,
        getDerivedStateFromProps: true,
        mixins: true,
        propTypes: true,
        type: true
      };
      var i = {
        name: true,
        length: true,
        prototype: true,
        caller: true,
        callee: true,
        arguments: true,
        arity: true
      };
      var a = {
        $$typeof: true,
        render: true,
        defaultProps: true,
        displayName: true,
        propTypes: true
      };
      var o = {
        $$typeof: true,
        compare: true,
        defaultProps: true,
        displayName: true,
        propTypes: true,
        type: true
      };
      var s = {
        [n.ForwardRef]: a,
        [n.Memo]: o
      };
      function c(e) {
        if (n.isMemo(e)) {
          return o;
        } else {
          return s[e.$$typeof] || r;
        }
      }
      var l = Object.defineProperty;
      var u = Object.getOwnPropertyNames;
      var d = Object.getOwnPropertySymbols;
      var f = Object.getOwnPropertyDescriptor;
      var p = Object.getPrototypeOf;
      var m = Object.prototype;
      function h(e, t, n) {
        if (typeof t != `string`) {
          if (m) {
            var r = p(t);
            if (r && r !== m) {
              h(e, r, n);
            }
          }
          var a = u(t);
          if (d) {
            a = a.concat(d(t));
          }
          var o = c(e);
          var s = c(t);
          for (var g = 0; g < a.length; ++g) {
            var _ = a[g];
            if (!i[_] && (!n || !n[_]) && (!s || !s[_]) && (!o || !o[_])) {
              var v = f(t, _);
              try {
                l(e, _, v);
              } catch {}
            }
          }
        }
        return e;
      }
      t.exports = h;
    }
  });
  O_ = Ze({
    "../../../node_modules/fontfaceobserver/fontfaceobserver.standalone.js"(e, t) {
      (function () {
        function e(e, t) {
          if (document.addEventListener) {
            e.addEventListener(`scroll`, t, false);
          } else {
            e.attachEvent(`scroll`, t);
          }
        }
        function n(e) {
          if (document.body) {
            e();
          } else if (document.addEventListener) {
            document.addEventListener(`DOMContentLoaded`, function t() {
              document.removeEventListener(`DOMContentLoaded`, t);
              e();
            });
          } else {
            document.attachEvent(`onreadystatechange`, function t() {
              if (document.readyState == `interactive` || document.readyState == `complete`) {
                document.detachEvent(`onreadystatechange`, t);
                e();
              }
            });
          }
        }
        function r(e) {
          this.g = document.createElement(`div`);
          this.g.setAttribute(`aria-hidden`, `true`);
          this.g.appendChild(document.createTextNode(e));
          this.h = document.createElement(`span`);
          this.i = document.createElement(`span`);
          this.m = document.createElement(`span`);
          this.j = document.createElement(`span`);
          this.l = -1;
          this.h.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`;
          this.i.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`;
          this.j.style.cssText = `max-width:none;display:inline-block;position:absolute;height:100%;width:100%;overflow:scroll;font-size:16px;`;
          this.m.style.cssText = `display:inline-block;width:200%;height:200%;font-size:16px;max-width:none;`;
          this.h.appendChild(this.m);
          this.i.appendChild(this.j);
          this.g.appendChild(this.h);
          this.g.appendChild(this.i);
        }
        function i(e, t) {
          e.g.style.cssText = `max-width:none;min-width:20px;min-height:20px;display:inline-block;overflow:hidden;position:absolute;width:auto;margin:0;padding:0;top:-999px;white-space:nowrap;font-synthesis:none;font:${t};`;
        }
        function a(e) {
          var t = e.g.offsetWidth;
          var n = t + 100;
          e.j.style.width = `${n}px`;
          e.i.scrollLeft = n;
          e.h.scrollLeft = e.h.scrollWidth + 100;
          if (e.l === t) {
            return false;
          } else {
            e.l = t;
            return true;
          }
        }
        function o(t, n) {
          function r() {
            var e = i;
            if (a(e) && e.g.parentNode !== null) {
              n(e.l);
            }
          }
          var i = t;
          e(t.h, r);
          e(t.i, r);
          a(t);
        }
        function s(e, t, n) {
          t ||= {};
          n ||= f;
          this.family = e;
          this.style = t.style || `normal`;
          this.weight = t.weight || `normal`;
          this.stretch = t.stretch || `normal`;
          this.context = n;
        }
        var c = null;
        var l = null;
        var u = null;
        var d = null;
        function p(e) {
          if (l === null) {
            if (m(e) && /Apple/.test(f.navigator.vendor)) {
              e = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))(?:\.([0-9]+))/.exec(f.navigator.userAgent);
              l = !!e && parseInt(e[1], 10) < 603;
            } else {
              l = false;
            }
          }
          return l;
        }
        function m(e) {
          if (d === null) {
            d = !!e.document.fonts;
          }
          return d;
        }
        function h(e, t) {
          var n = e.style;
          var r = e.weight;
          if (u === null) {
            var i = document.createElement(`div`);
            try {
              i.style.font = `condensed 100px sans-serif`;
            } catch {}
            u = i.style.font !== ``;
          }
          return [n, r, u ? e.stretch : ``, `100px`, t].join(` `);
        }
        s.prototype.load = function (e, t) {
          var a = this;
          var s = e || `BESbswy`;
          var l = 0;
          var u = t || 3000;
          var d = new Date().getTime();
          return new Promise(function (e, t) {
            if (m(a.context) && !p(a.context)) {
              var g = new Promise(function (e, t) {
                function n() {
                  if (new Date().getTime() - d >= u) {
                    t(Error(`${u}ms timeout exceeded`));
                  } else {
                    a.context.document.fonts.load(h(a, `"${a.family}"`), s).then(function (t) {
                      if (t.length >= 1) {
                        e();
                      } else {
                        setTimeout(n, 25);
                      }
                    }, t);
                  }
                }
                n();
              });
              var _ = new Promise(function (e, t) {
                l = setTimeout(function () {
                  t(Error(`${u}ms timeout exceeded`));
                }, u);
              });
              Promise.race([_, g]).then(function () {
                clearTimeout(l);
                e(a);
              }, t);
            } else {
              n(function () {
                function n() {
                  var t;
                  if (t = v != -1 && y != -1 || v != -1 && b != -1 || y != -1 && b != -1) {
                    if (!(t = v != y && v != b && y != b)) {
                      if (c === null) {
                        t = /AppleWebKit\/([0-9]+)(?:\.([0-9]+))/.exec(f.navigator.userAgent);
                        c = !!t && (parseInt(t[1], 10) < 536 || parseInt(t[1], 10) === 536 && parseInt(t[2], 10) <= 11);
                      }
                      t = c && (v == x && y == x && b == x || v == S && y == S && b == S || v == C && y == C && b == C);
                    }
                    t = !t;
                  }
                  if (t) {
                    if (w.parentNode !== null) {
                      w.parentNode.removeChild(w);
                    }
                    clearTimeout(l);
                    e(a);
                  }
                }
                function p() {
                  if (new Date().getTime() - d >= u) {
                    if (w.parentNode !== null) {
                      w.parentNode.removeChild(w);
                    }
                    t(Error(`${u}ms timeout exceeded`));
                  } else {
                    var e = a.context.document.hidden;
                    if (e === true || e === undefined) {
                      v = m.g.offsetWidth;
                      y = g.g.offsetWidth;
                      b = _.g.offsetWidth;
                      n();
                    }
                    l = setTimeout(p, 50);
                  }
                }
                var m = new r(s);
                var g = new r(s);
                var _ = new r(s);
                var v = -1;
                var y = -1;
                var b = -1;
                var x = -1;
                var S = -1;
                var C = -1;
                var w = document.createElement(`div`);
                w.dir = `ltr`;
                i(m, h(a, `sans-serif`));
                i(g, h(a, `serif`));
                i(_, h(a, `monospace`));
                w.appendChild(m.g);
                w.appendChild(g.g);
                w.appendChild(_.g);
                a.context.document.body.appendChild(w);
                x = m.g.offsetWidth;
                S = g.g.offsetWidth;
                C = _.g.offsetWidth;
                p();
                o(m, function (e) {
                  v = e;
                  n();
                });
                i(m, h(a, `"${a.family}",sans-serif`));
                o(g, function (e) {
                  y = e;
                  n();
                });
                i(g, h(a, `"${a.family}",serif`));
                o(_, function (e) {
                  b = e;
                  n();
                });
                i(_, h(a, `"${a.family}",monospace`));
              });
            }
          });
        };
        if (typeof t == `object`) {
          t.exports = s;
        } else {
          f.FontFaceObserver = s;
          f.FontFaceObserver.prototype.load = s.prototype.load;
        }
      })();
    }
  });
  k_ = () => {};
  A_ = f !== undefined;
  j_ = A_ && (s.webdriver || /bot|-google|google-|yandex|ia_archiver|crawl|spider/iu.test(s.userAgent));
  M_ = A_ && typeof f.requestIdleCallback == `function`;
  N_ = M_ ? f.requestIdleCallback : setTimeout;
  P_ = () => k_;
  F_ = () => true;
  I_ = () => false;
  L_ = new Map();
  R_ = new Map();
  z_ = new Set();
  B_ = `:`;
  V_ = A_ ? undefined : new Set();
  H_ = `preload`;
  U_ = Object.keys;
  W_ = `equals`;
  G_ = g.createContext({});
  K_ = g.createContext({});
  q_ = [];
  J_ = `default`;
  Y_ = {
    Pending: `pending`,
    Fulfilled: `fulfilled`,
    Rejected: `rejected`
  };
  X_ = class e {
    constructor(e, t) {
      this.resolver = e;
      this.cacheHash = t;
      if (t !== undefined) {
        yt(t, e);
      }
    }
    resolver;
    cacheHash;
    static is(t) {
      return t instanceof e;
    }
    promiseState = Y_.Pending;
    preloadPromise;
    value;
    reason;
    get status() {
      this.preload();
      return this.state;
    }
    get state() {
      return this.promiseState;
    }
    then(e, t) {
      if (this.promiseState === Y_.Fulfilled) {
        return Promise.resolve(this.value).then(e, t);
      } else if (this.promiseState === Y_.Rejected) {
        return Promise.reject(this.reason).then(e, t);
      } else {
        return this.readAsync().then(e, t);
      }
    }
    preload() {
      if (this.promiseState !== Y_.Pending) {
        return;
      }
      if (this.preloadPromise) {
        return this.preloadPromise;
      }
      if (this.cacheHash !== undefined && V_ !== undefined) {
        V_.add(this.cacheHash);
      }
      let e = e => {
        this.promiseState = Y_.Fulfilled;
        this.value = e;
      };
      let t = e => {
        this.promiseState = Y_.Rejected;
        this.reason = e;
      };
      let n;
      try {
        n = this.cacheHash && L_.has(this.cacheHash) ? L_.get(this.cacheHash) : this.resolver();
      } catch (e) {
        t(e);
        return;
      }
      if (!mt(n)) {
        e(n);
        return;
      }
      let r = n.then(e, t);
      this.preloadPromise = r;
      return r;
    }
    read = () => {
      if (this.promiseState === Y_.Fulfilled) {
        return this.value;
      }
      throw this.promiseState === Y_.Rejected ? this.reason : Error(`Need to call preload() before read()`);
    };
    async readAsync() {
      return this.readMaybeAsync();
    }
    readMaybeAsync() {
      let e = this.preload();
      if (e) {
        return e.then(this.read);
      } else {
        return this.read();
      }
    }
    use() {
      let e = this.preload();
      if (e) {
        throw e;
      }
      return this.read();
    }
  };
  Z_ = -1;
  Q_ = -2;
  $_ = -3;
  ev = -4;
  tv = -5;
  nv = -6;
  rv = -7;
  iv = 4294967295;
  av = iv - 1;
  ov = class extends Error {
    constructor(e, t, n, r) {
      super(e);
      this.name = `DevalueError`;
      this.path = t.join(``);
      this.value = n;
      this.root = r;
    }
  };
  sv = Object.getOwnPropertyNames(Object.prototype).sort().join(`\0`);
  cv = /^[a-zA-Z_$][a-zA-Z_$0-9]*$/;
  lv = typeof Uint8Array.fromBase64 == `function`;
  uv = typeof process == `object` && process.versions?.node !== undefined;
  dv = lv ? on : uv ? cn : un;
  fv = lv ? sn : uv ? ln : dn;
  K = A_ ? f : {
    addEventListener: () => {},
    removeEventListener: () => {},
    dispatchEvent: () => false,
    ResizeObserver: undefined,
    onpointerdown: false,
    onpointermove: false,
    onpointerup: false,
    ontouchstart: false,
    ontouchmove: false,
    ontouchend: false,
    onmousedown: false,
    onmousemove: false,
    onmouseup: false,
    devicePixelRatio: 1,
    scrollX: 0,
    scrollY: 0,
    location: {
      hash: ``,
      hostname: ``,
      href: ``,
      origin: ``,
      pathname: ``,
      search: ``
    },
    document: {
      baseURI: ``,
      cookie: ``,
      referrer: null
    },
    setTimeout: () => 0,
    clearTimeout: () => {},
    setInterval: () => 0,
    clearInterval: () => {},
    requestAnimationFrame: () => 0,
    cancelAnimationFrame: () => {},
    requestIdleCallback: () => 0,
    getSelection: () => null,
    matchMedia: e => ({
      matches: false,
      media: e,
      onchange: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      addListener: () => {},
      removeListener: () => {},
      dispatchEvent: () => false
    }),
    innerHeight: 0,
    innerWidth: 0,
    SVGSVGElement: {},
    open: function (e, t, n) {},
    __framer_events: []
  };
  pv = 2;
  mv = /^[a-z0-9]+(?:-[a-z0-9]+)*$/u;
  hv = {
    QueryCache: 0,
    CollectionUtilsCache: 1
  };
  _v = class {
    payload = yn();
    isEmpty = true;
    set(e, t, n) {
      this.payload[e].set(t, n);
      this.isEmpty = false;
    }
    has(e, t) {
      return this.payload[e].has(t);
    }
    get(e, t) {
      return this.payload[e].get(t);
    }
    toString() {
      if (!this.isEmpty) {
        try {
          return mn(this.payload);
        } catch (e) {
          console.error(`Failed to serialize handover data.`, e);
          return;
        }
      }
    }
    clear() {
      for (let e of Object.values(this.payload)) {
        e.clear();
      }
      this.isEmpty = true;
    }
  };
  vv = A_ ? undefined : new _v();
  yv = hv.CollectionUtilsCache;
  bv = new WeakMap();
  xv = a(undefined);
  Sv = class {
    constructor(e, t) {
      this.collectionId = t;
      this.module = new X_(async () => {
        try {
          let t = await e();
          V(t, `Couldn't find CollectionUtils`);
          return t;
        } catch (e) {
          console.error(_t(`Failed to import collection module.`, e));
          return;
        }
      });
    }
    collectionId;
    module;
    cacheMap = new Map();
    callUtilsMethod(e, t, n) {
      let r = wn(n);
      let i = Tn(e, this.collectionId, r, t);
      if (this.cacheMap.has(i)) {
        let e = this.cacheMap.get(i)?.readMaybeAsync();
        if (vv !== undefined) {
          if (mt(e)) {
            return e.then(e => {
              vv.set(yv, i, e);
              return e;
            });
          }
          vv.set(yv, i, e);
        }
        return e;
      }
      if (Sn(yv, i)) {
        let e = Cn(yv, i);
        this.cacheMap.set(i, new X_(() => e));
        return e;
      }
      let a = this.module.readMaybeAsync();
      let o = mt(a);
      let s;
      try {
        s = o ? a.then(r => r?.[e](t, n)) : a?.[e](t, n);
      } catch (e) {
        console.error(_t(`Failed to call CollectionUtils method.`, e));
        s = undefined;
      }
      if (s === undefined) {
        if (vv !== undefined) {
          vv.set(yv, i, s);
        }
        this.cacheMap.set(i, s);
        return;
      }
      let c = new X_(() => s.then(e => {
        if (vv !== undefined) {
          vv.set(yv, i, e);
        }
        return e;
      }).catch(e => {
        console.error(_t(`Failed to call CollectionUtils method.`, e));
      }));
      this.cacheMap.set(i, c);
      return c.readMaybeAsync();
    }
    getSlugByRecordId(e, t) {
      return this.callUtilsMethod(`getSlugByRecordId`, e, t);
    }
    getRecordIdBySlug(e, t) {
      return this.callUtilsMethod(`getRecordIdBySlug`, e, t);
    }
  };
  Cv = /Mac/u;
  wv = /iPhone|iPod|iPad/iu;
  Tv = /MacIntel/iu;
  Ev = /Edg\//u;
  Dv = /Chrome/u;
  Ov = /Google Inc/u;
  kv = /Safari/u;
  Av = /Apple Computer/u;
  jv = /Firefox\/\d+\.\d+$/u;
  Mv = /Version\/([\d.]+)/u;
  Nv = /FramerX/u;
  Pv = /tablet|iPad|Nexus 9/iu;
  Fv = /mobi/iu;
  Iv = 1000 / 60;
  Lv = 40;
  Rv = 500;
  zv = {
    background: 0,
    "user-visible": 1,
    "user-blocking": 2
  };
  Bv = Promise.resolve();
  Vv = 100;
  Hv = e => {
    Me.read(e, false, true);
  };
  Uv = Xn(Hv);
  Wv = !j_;
  Gv = {};
  Kv = () => Gv;
  qv = e => {
    Gv = e;
  };
  Jv = RegExp(`:([a-z]\\w*)`, `gi`);
  Yv = `framer_variant`;
  Xv = false;
  Zv = g.createContext({
    global: undefined,
    routes: {}
  });
  Qv = 10;
  $v = 10000;
  ey = e => `--view-transition-${e}`;
  ty = {
    makeKeyframe: (e, t, n) => {
      let r = 0;
      if (n === `exit` && e.angularDirection === `clockwise` && t === `start` || n === `exit` && e.angularDirection === `counter-clockwise` && t === `end` || n === `enter` && e.angularDirection === `counter-clockwise` && t === `start` || n === `enter` && e.angularDirection === `clockwise` && t === `end`) {
        r = e.sweepAngle / 360 * 100;
      }
      return `${ey(`conic-offset`)}: ${r}%;`;
    },
    makeStyles: (e, t) => {
      let n = `var(${ey(`conic-offset`)})`;
      let r = t === `exit` && e.angularDirection === `clockwise` || t === `enter` && e.angularDirection === `counter-clockwise`;
      let i = r ? `transparent` : `black`;
      let a = r ? `black` : `transparent`;
      let o = `conic-gradient(from `;
      o += `${e.angle}deg at ${e.x} ${e.y}, `;
      o += `${i} 0%, ${i} ${n}, `;
      o += `${a} ${n}, ${a} 100%)`;
      return `mask-image: ${o}; -webkit-mask-image: ${o};`;
    },
    makePropertyRules: () => `
        @property ${ey(`conic-offset`)} {
            syntax: '<percentage>';
            initial-value: 0%;
            inherits: false;
        }
    `
  };
  ny = {
    circle: {
      makeKeyframe: (e, t) => `${ey(`circle-progress`)}: ${t === `start` ? 0 : 1};`,
      makeStyles: e => {
        let t = `calc(100% * ${`var(${ey(`circle-progress`)})`})`;
        let n = `radial-gradient(circle ${hr(e)}px at ${e.x} ${e.y}, black ${t}, transparent ${t})`;
        return `mask-image: ${n}; -webkit-mask-image: ${n};`;
      },
      makePropertyRules: () => `
        @property ${ey(`circle-progress`)} {
            syntax: '<number>';
            initial-value: 0;
            inherits: false;
        }
    `
    },
    conic: ty,
    inset: {
      makeKeyframe: (e, t) => t === `start` ? `clip-path: inset(${e.y} ${mr(e.x)} ${mr(e.y)} ${e.x} round ${e.round}px);` : `clip-path: inset(0 round 0);`
    },
    blinds: {
      makeKeyframe: (e, t, n) => {
        let [, r] = fr(e.width);
        let i = `0${r}`;
        if (t === `start` && n === `exit` || t === `end` && n === `enter`) {
          i = e.width;
        }
        return `${ey(`blinds-width`)}: ${i};`;
      },
      makeStyles: (e, t) => {
        let n = `var(${ey(`blinds-width`)})`;
        let r = t === `exit` ? `transparent` : `black`;
        let i = t === `exit` ? `black` : `transparent`;
        let a = `repeating-linear-gradient(`;
        a += `${e.angle + 90}deg, `;
        a += `${r} 0px, ${r} ${n}, `;
        a += `${i} ${n}, ${i} ${e.width})`;
        return `mask-image: ${a}; -webkit-mask-image: ${a};`;
      },
      makePropertyRules: () => `
            @property ${ey(`blinds-width`)} {
                syntax: '<length-percentage>';
                initial-value: 0px;
                inherits: false;
            }
        `
    },
    wipe: {
      makeKeyframe: (e, t, n) => {
        let r = +(t === `start` && n === `exit` || t === `end` && n === `enter`);
        return `${ey(`wipe-offset`)}: ${r};`;
      },
      makeStyles: (e, t) => {
        let n = `var(${ey(`wipe-offset`)})`;
        let r = t === `exit` ? `transparent` : `black`;
        let i = t === `exit` ? `black` : `transparent`;
        let a = `linear-gradient(`;
        a += `${e.angle + 90}deg, `;
        a += `${r} calc(calc(0% - ${e.width}) + calc(calc(100% + ${e.width}) * ${n})), `;
        a += `${i} calc(calc(100% + ${e.width}) * ${n}))`;
        return `mask-image: ${a}; -webkit-mask-image: ${a};`;
      },
      makePropertyRules: () => `
            @property ${ey(`wipe-offset`)} {
                syntax: '<number>';
                initial-value: 0;
                inherits: false;
            }
        `
    }
  };
  ry = {
    opacity: 1,
    x: `0px`,
    y: `0px`,
    scale: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    mask: undefined
  };
  iy = `view-transition-styles`;
  ay = {
    x: `0px`,
    y: `0px`,
    scale: 1,
    opacity: 1,
    rotate3d: false,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    mask: undefined,
    transition: {
      type: `tween`,
      delay: 0,
      duration: 0.2,
      ease: [0.27, 0, 0.51, 1],
      stiffness: 400,
      damping: 30,
      mass: 1
    }
  };
  oy = () => {};
  cy = () => {
    if (!sy) {
      sy = document.createElement(`div`);
      sy.setAttribute(`aria-live`, `assertive`);
      sy.setAttribute(`aria-atomic`, `true`);
      sy.style.position = `absolute`;
      sy.style.transform = `scale(0)`;
      document.body.append(sy);
    }
    setTimeout(() => {
      sy.textContent = document.title;
    }, 60);
  };
  uy = A_ && typeof f.navigation?.back == `function` && !(() => {
    if (s === undefined) {
      return false;
    }
    let e = s.userAgent;
    let t = e.indexOf(`Chrome/`);
    let n = +e.slice(t + 7, e.indexOf(`.`, t));
    return n > 101 && n < 128;
  })() && !In();
  dy = /[\s?#[\]@!$&'*+,;:="<>%{}|\\^`/]+/gu;
  fy = g.createContext(null);
  py = (() => {
    let e = a(`preview`);
    e.displayName = `RenderTargetEnvironmentContext`;
    return e;
  })();
  my = typeof document < `u` ? M : c;
  hy = async () => {};
  gy = {
    activeLocale: null,
    locales: [],
    setLocale: hy
  };
  _y = (() => {
    let e = g.createContext(gy);
    e.displayName = `LocaleInfoContext`;
    return e;
  })();
  vy = (() => {
    let e = g.createContext(`ltr`);
    e.displayName = `LayoutDirectionContext`;
    return e;
  })();
  yy = new Set();
  by = (() => {
    let e = a({
      urlSearchParams: new URLSearchParams(),
      replaceSearchParams: async () => {}
    });
    e.displayName = `URLSearchParamsContext`;
    return e;
  })();
  xy = 46;
  Sy = 47;
  Cy = (e, t) => e.charCodeAt(t);
  wy = (e, t) => e.lastIndexOf(t);
  Ty = (e, t, n) => e.slice(t, n);
  Ey = false;
  Dy = `/`;
  Oy = e => e === Sy;
  ky = new Set([`/404.html`, `/404`, `/404/`]);
  Ay = `__f_replay`;
  jy = `__f_replay_ignore`;
  My = () => A_;
  Ny = `mousedown.mouseup.touchcancel.touchend.touchstart.auxclick.dblclick.pointercancel.pointerdown.pointerup.dragend.dragstart.drop.compositionend.compositionstart.keydown.keypress.keyup.input.textInput.copy.cut.paste.click.change.contextmenu.reset`.split(`.`);
  Py = e => {
    if (e.target?.closest?.(`#main`)) {
      if (!gi(e)) {
        e.stopPropagation();
        performance.mark(`framer-react-event-handling-prevented`);
      }
    }
  };
  Fy = false;
  Qy = [xi];
  Zy = [xi];
  Xy = [xi];
  Yy = [xi];
  Jy = [xi];
  qy = [xi];
  Ky = [xi];
  Gy = [xi];
  Wy = [xi];
  Uy = [xi];
  Hy = [xi];
  Vy = [xi];
  By = [xi];
  zy = [xi];
  Ry = [xi];
  Ly = [xi];
  Iy = [xi];
  eb = class {
    constructor() {
      We($y, 5, this);
      Te(this, `render`, {
        markStart: () => this.markRenderStart(),
        markEnd: () => this.markRenderEnd()
      });
      Te(this, `mutationEffects`, {
        measure: () => this.measureMutationEffects()
      });
      Te(this, `useInsertionEffects`, {
        markStart: () => this.markUseInsertionEffectsStart(),
        markRouterStart: () => this.markUseInsertionEffectRouterStart(),
        markEnd: () => this.markUseInsertionEffectsEnd()
      });
      Te(this, `useLayoutEffects`, {
        markStart: () => this.markUseLayoutEffectsStart(),
        markRouterStart: () => this.markRouterUseLayoutEffectStart(),
        markEnd: () => this.markUseLayoutEffectsEnd()
      });
      Te(this, `useEffects`, {
        markStart: () => this.markUseEffectsStart(),
        markRouterStart: () => this.markUseEffectsRouterStart(),
        markEnd: () => this.markUseEffectsEnd(),
        markAreSynchronous: () => this.markUseEffectsAreSynchronous()
      });
      Te(this, `browserRendering`, {
        hasStarted: false,
        requestAnimationFrame: {
          markStart: () => this.markRafStart(),
          markEnd: () => this.markRafEnd()
        },
        layoutStylePaint: {
          markEnd: () => this.markLayoutStylePaintEnd()
        }
      });
      Te(this, `unattributedHydrationOverhead`, {
        measure: () => this.measureUnattributedHydrationOverhead()
      });
    }
    markRenderStart() {
      performance.mark(`framer-hydration-start`);
    }
    markRenderEnd() {
      performance.mark(`framer-hydration-render-end`);
      Si(`framer-hydration-render`, `framer-hydration-start`, `framer-hydration-render-end`);
    }
    markUseInsertionEffectsStart() {
      performance.mark(`framer-hydration-insertion-effects-start`);
    }
    markUseInsertionEffectRouterStart() {
      performance.mark(`framer-hydration-router-insertion-effect`);
    }
    markUseInsertionEffectsEnd() {
      performance.mark(`framer-hydration-insertion-effects-end`);
      Si(`framer-hydration-insertion-effects`, `framer-hydration-insertion-effects-start`, `framer-hydration-insertion-effects-end`);
    }
    markUseLayoutEffectsStart() {
      performance.mark(`framer-hydration-layout-effects-start`);
    }
    markRouterUseLayoutEffectStart() {
      performance.mark(`framer-hydration-router-layout-effect`);
    }
    markUseLayoutEffectsEnd() {
      performance.mark(`framer-hydration-layout-effects-end`);
      Si(`framer-hydration-layout-effects`, `framer-hydration-layout-effects-start`, `framer-hydration-layout-effects-end`);
    }
    markUseEffectsStart() {
      performance.mark(`framer-hydration-effects-start`);
    }
    markUseEffectsRouterStart() {
      performance.mark(`framer-hydration-router-effect`);
    }
    markUseEffectsAreSynchronous() {
      performance.mark(`framer-hydration-effects-sync`);
    }
    markUseEffectsEnd() {
      performance.mark(`framer-hydration-effects-end`);
      Si(`framer-hydration-effects`, performance.getEntriesByName(`framer-hydration-first-paint`)[0]?.name ?? performance.getEntriesByName(`framer-hydration-effects-start`)[0]?.name, `framer-hydration-effects-end`);
    }
    markRafStart() {
      this.browserRendering.hasStarted = true;
      performance.mark(`framer-hydration-browser-render-start`);
    }
    markRafEnd() {
      performance.mark(`framer-hydration-browser-raf-end`);
      Si(`framer-hydration-raf`, `framer-hydration-browser-render-start`, `framer-hydration-browser-raf-end`);
    }
    markLayoutStylePaintEnd() {
      performance.mark(`framer-hydration-first-paint`);
      Si(`framer-hydration-time-to-first-paint`, `framer-hydration-start`, `framer-hydration-first-paint`);
      Si(`framer-hydration-browser-render`, `framer-hydration-browser-raf-end`, `framer-hydration-first-paint`);
    }
    measureMutationEffects() {
      Si(`framer-hydration-commit`, `framer-hydration-layout-effects-end`, `framer-hydration-effects-start`);
    }
    measureUnattributedHydrationOverhead() {
      Si(`framer-hydration-uho`, performance.getEntriesByName(`framer-hydration-effects-end`)[0]?.name ?? performance.getEntriesByName(`framer-hydration-layout-effects-end`)[0]?.name, `framer-hydration-browser-render-start`);
    }
  };
  $y = Fe(null);
  He($y, 1, `markRenderStart`, Qy, eb);
  He($y, 1, `markRenderEnd`, Zy, eb);
  He($y, 1, `markUseInsertionEffectsStart`, Xy, eb);
  He($y, 1, `markUseInsertionEffectRouterStart`, Yy, eb);
  He($y, 1, `markUseInsertionEffectsEnd`, Jy, eb);
  He($y, 1, `markUseLayoutEffectsStart`, qy, eb);
  He($y, 1, `markRouterUseLayoutEffectStart`, Ky, eb);
  He($y, 1, `markUseLayoutEffectsEnd`, Gy, eb);
  He($y, 1, `markUseEffectsStart`, Wy, eb);
  He($y, 1, `markUseEffectsRouterStart`, Uy, eb);
  He($y, 1, `markUseEffectsAreSynchronous`, Hy, eb);
  He($y, 1, `markUseEffectsEnd`, Vy, eb);
  He($y, 1, `markRafStart`, By, eb);
  He($y, 1, `markRafEnd`, zy, eb);
  He($y, 1, `markLayoutStylePaintEnd`, Ry, eb);
  He($y, 1, `measureMutationEffects`, Ly, eb);
  He($y, 1, `measureUnattributedHydrationOverhead`, Iy, eb);
  Je($y, eb);
  nb = false;
  rb = {
    Start: Di,
    End: Oi
  };
  ib = class extends Error {};
  ab = class extends v {
    constructor(e) {
      super(e);
      this.state = {
        error: undefined,
        routerRenderKey: e.routerRenderKey
      };
    }
    static getDerivedStateFromError(e) {
      return {
        error: e
      };
    }
    static getDerivedStateFromProps(e, t) {
      if (e.routerRenderKey !== t.routerRenderKey) {
        let n = {
          routerRenderKey: e.routerRenderKey
        };
        if (t.error) {
          n.error = undefined;
        }
        return n;
      }
      return null;
    }
    render() {
      if (this.state.error === undefined) {
        return this.props.children;
      }
      if (!(this.state.error instanceof ib)) {
        throw this.state.error;
      }
      let {
        notFoundPage: e,
        defaultPageStyle: t
      } = this.props;
      if (!e) {
        throw this.state.error;
      }
      return ki(e, t);
    }
  };
  ob = Object.freeze([]);
  cb = new Set();
  lb = class {
    observers = new Set();
    transactions = {};
    add(e) {
      this.observers.add(e);
      let t = false;
      return () => {
        if (!t) {
          t = true;
          this.remove(e);
        }
      };
    }
    remove(e) {
      this.observers.delete(e);
    }
    notify(e, t) {
      if (t) {
        let n = this.transactions[t] || e;
        n.value = e.value;
        this.transactions[t] = n;
      } else {
        this.callObservers(e);
      }
    }
    finishTransaction(e) {
      let t = this.transactions[e];
      delete this.transactions[e];
      return this.callObservers(t, e);
    }
    callObservers(e, t) {
      let n = [];
      new Set(this.observers).forEach(r => {
        if (typeof r == `function`) {
          r(e, t);
        } else {
          r.update(e, t);
          n.push(r.finish);
        }
      });
      return n;
    }
  };
  ub = (() => {
    function e(e) {
      Gi(`Animatable()`, `2.0.0`, `the new animation API (https://www.framer.com/api/animation/)`);
      if (Ki(e)) {
        return e;
      } else {
        return new pb(e);
      }
    }
    e.transaction = e => {
      let t = Math.random();
      let n = new Set();
      e((e, r) => {
        e.set(r, t);
        n.add(e);
      }, t);
      let r = [];
      n.forEach(e => {
        r.push(...e.finishTransaction(t));
      });
      r.forEach(e => {
        e(t);
      });
    };
    e.getNumber = (t, n = 0) => e.get(t, n);
    e.get = (e, t) => e == null ? t : Ki(e) ? e.get() : e;
    e.objectToValues = e => {
      if (!e) {
        return e;
      }
      let t = {};
      for (let n in e) {
        let r = e[n];
        if (Ki(r)) {
          t[n] = r.get();
        } else {
          t[n] = r;
        }
      }
      return t;
    };
    return e;
  })();
  db = `onUpdate`;
  fb = `finishTransaction`;
  pb = class {
    constructor(e) {
      this.value = e;
    }
    value;
    observers = new lb();
    static interpolationFor(e, t) {
      if (Ki(e)) {
        return qi(e, t);
      }
    }
    get() {
      return this.value;
    }
    set(e, t) {
      let n = this.value;
      if (Ki(e)) {
        e = e.get();
      }
      this.value = e;
      let r = {
        value: e,
        oldValue: n
      };
      this.observers.notify(r, t);
    }
    finishTransaction(e) {
      return this.observers.finishTransaction(e);
    }
    onUpdate(e) {
      return this.observers.add(e);
    }
  };
  (e => {
    e.isQuadrilateralPoints = e => e?.length === 4;
    e.add = (...e) => e.reduce((e, t) => ({
      x: e.x + t.x,
      y: e.y + t.y
    }), {
      x: 0,
      y: 0
    });
    e.subtract = (e, t) => ({
      x: e.x - t.x,
      y: e.y - t.y
    });
    e.multiply = (e, t) => ({
      x: e.x * t,
      y: e.y * t
    });
    e.divide = (e, t) => ({
      x: e.x / t,
      y: e.y / t
    });
    e.absolute = e => ({
      x: Math.abs(e.x),
      y: Math.abs(e.y)
    });
    e.reverse = e => ({
      x: e.x * -1,
      y: e.y * -1
    });
    e.pixelAligned = (e, t = {
      x: 0,
      y: 0
    }) => ({
      x: Yi(e.x, t.x),
      y: Yi(e.y, t.y)
    });
    e.distance = (e, t) => {
      let n = Math.abs(e.x - t.x);
      let r = Math.abs(e.y - t.y);
      return Math.sqrt(n * n + r * r);
    };
    e.angle = (e, t) => Math.atan2(t.y - e.y, t.x - e.x) * 180 / Math.PI - 90;
    e.angleFromX = (e, t) => Math.atan2(t.y - e.y, t.x - e.x) * 180 / Math.PI;
    e.isEqual = (e, t) => e.x === t.x && e.y === t.y;
    e.rotationNormalizer = () => {
      let e;
      return t => {
        if (typeof e != `number`) {
          e = t;
        }
        let n = e - t;
        let r = Math.abs(n) + 180;
        let i = Math.floor(r / 360);
        if (n < 180) {
          t -= i * 360;
        }
        if (n > 180) {
          t += i * 360;
        }
        e = t;
        return t;
      };
    };
    function t(e, t) {
      return {
        x: (e.x + t.x) / 2,
        y: (e.y + t.y) / 2
      };
    }
    e.center = t;
    function n(e) {
      let t = 0;
      let n = 0;
      e.forEach(e => {
        t += e.x;
        n += e.y;
      });
      return {
        x: t / e.length,
        y: n / e.length
      };
    }
    e.centroid = n;
    function r(t) {
      let n = e.centroid(t);
      let r = new Map();
      for (let e = 0; e < t.length; e++) {
        let i = t[e];
        if (i) {
          r.set(i, Math.atan2(i.y - n.y, i.x - n.x));
        }
      }
      return t.sort((e, t) => (r.get(e) ?? 0) - (r.get(t) ?? 0));
    }
    e.sortClockwise = r;
  })(Zi ||= {});
  mb = {
    aliceblue: `f0f8ff`,
    antiquewhite: `faebd7`,
    aqua: `0ff`,
    aquamarine: `7fffd4`,
    azure: `f0ffff`,
    beige: `f5f5dc`,
    bisque: `ffe4c4`,
    black: `000`,
    blanchedalmond: `ffebcd`,
    blue: `00f`,
    blueviolet: `8a2be2`,
    brown: `a52a2a`,
    burlywood: `deb887`,
    burntsienna: `ea7e5d`,
    cadetblue: `5f9ea0`,
    chartreuse: `7fff00`,
    chocolate: `d2691e`,
    coral: `ff7f50`,
    cornflowerblue: `6495ed`,
    cornsilk: `fff8dc`,
    crimson: `dc143c`,
    cyan: `0ff`,
    darkblue: `00008b`,
    darkcyan: `008b8b`,
    darkgoldenrod: `b8860b`,
    darkgray: `a9a9a9`,
    darkgreen: `006400`,
    darkgrey: `a9a9a9`,
    darkkhaki: `bdb76b`,
    darkmagenta: `8b008b`,
    darkolivegreen: `556b2f`,
    darkorange: `ff8c00`,
    darkorchid: `9932cc`,
    darkred: `8b0000`,
    darksalmon: `e9967a`,
    darkseagreen: `8fbc8f`,
    darkslateblue: `483d8b`,
    darkslategray: `2f4f4f`,
    darkslategrey: `2f4f4f`,
    darkturquoise: `00ced1`,
    darkviolet: `9400d3`,
    deeppink: `ff1493`,
    deepskyblue: `00bfff`,
    dimgray: `696969`,
    dimgrey: `696969`,
    dodgerblue: `1e90ff`,
    firebrick: `b22222`,
    floralwhite: `fffaf0`,
    forestgreen: `228b22`,
    fuchsia: `f0f`,
    gainsboro: `dcdcdc`,
    ghostwhite: `f8f8ff`,
    gold: `ffd700`,
    goldenrod: `daa520`,
    gray: `808080`,
    green: `008000`,
    greenyellow: `adff2f`,
    grey: `808080`,
    honeydew: `f0fff0`,
    hotpink: `ff69b4`,
    indianred: `cd5c5c`,
    indigo: `4b0082`,
    ivory: `fffff0`,
    khaki: `f0e68c`,
    lavender: `e6e6fa`,
    lavenderblush: `fff0f5`,
    lawngreen: `7cfc00`,
    lemonchiffon: `fffacd`,
    lightblue: `add8e6`,
    lightcoral: `f08080`,
    lightcyan: `e0ffff`,
    lightgoldenrodyellow: `fafad2`,
    lightgray: `d3d3d3`,
    lightgreen: `90ee90`,
    lightgrey: `d3d3d3`,
    lightpink: `ffb6c1`,
    lightsalmon: `ffa07a`,
    lightseagreen: `20b2aa`,
    lightskyblue: `87cefa`,
    lightslategray: `789`,
    lightslategrey: `789`,
    lightsteelblue: `b0c4de`,
    lightyellow: `ffffe0`,
    lime: `0f0`,
    limegreen: `32cd32`,
    linen: `faf0e6`,
    magenta: `f0f`,
    maroon: `800000`,
    mediumaquamarine: `66cdaa`,
    mediumblue: `0000cd`,
    mediumorchid: `ba55d3`,
    mediumpurple: `9370db`,
    mediumseagreen: `3cb371`,
    mediumslateblue: `7b68ee`,
    mediumspringgreen: `00fa9a`,
    mediumturquoise: `48d1cc`,
    mediumvioletred: `c71585`,
    midnightblue: `191970`,
    mintcream: `f5fffa`,
    mistyrose: `ffe4e1`,
    moccasin: `ffe4b5`,
    navajowhite: `ffdead`,
    navy: `000080`,
    oldlace: `fdf5e6`,
    olive: `808000`,
    olivedrab: `6b8e23`,
    orange: `ffa500`,
    orangered: `ff4500`,
    orchid: `da70d6`,
    palegoldenrod: `eee8aa`,
    palegreen: `98fb98`,
    paleturquoise: `afeeee`,
    palevioletred: `db7093`,
    papayawhip: `ffefd5`,
    peachpuff: `ffdab9`,
    peru: `cd853f`,
    pink: `ffc0cb`,
    plum: `dda0dd`,
    powderblue: `b0e0e6`,
    purple: `800080`,
    rebeccapurple: `663399`,
    red: `f00`,
    rosybrown: `bc8f8f`,
    royalblue: `4169e1`,
    saddlebrown: `8b4513`,
    salmon: `fa8072`,
    sandybrown: `f4a460`,
    seagreen: `2e8b57`,
    seashell: `fff5ee`,
    sienna: `a0522d`,
    silver: `c0c0c0`,
    skyblue: `87ceeb`,
    slateblue: `6a5acd`,
    slategray: `708090`,
    slategrey: `708090`,
    snow: `fffafa`,
    springgreen: `00ff7f`,
    steelblue: `4682b4`,
    tan: `d2b48c`,
    teal: `008080`,
    thistle: `d8bfd8`,
    tomato: `ff6347`,
    turquoise: `40e0d0`,
    violet: `ee82ee`,
    wheat: `f5deb3`,
    white: `fff`,
    whitesmoke: `f5f5f5`,
    yellow: `ff0`,
    yellowgreen: `9acd32`
  };
  hb = new (C_().Hsluv)();
  gb = {
    rgb: RegExp(`rgb[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`),
    rgba: RegExp(`rgba[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`),
    hsl: RegExp(`hsl[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`),
    hsla: RegExp(`hsla[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`),
    hsv: RegExp(`hsv[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`),
    hsva: RegExp(`hsva[\\s|\\(]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))[,|\\s]+((?:[-\\+]?\\d*\\.\\d+%?)|(?:[-\\+]?\\d+%?))\\s*\\)?`),
    hex3: /^([\da-f])([\da-f])([\da-f])$/iu,
    hex6: /^([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu,
    hex4: /^#?([\da-f])([\da-f])([\da-f])([\da-f])$/iu,
    hex8: /^#?([\da-f]{2})([\da-f]{2})([\da-f]{2})([\da-f]{2})$/iu
  };
  _b = /^color\(display-p3\s+(?<r>\d+\.\d+|\d+|\.\d+)\s+(?<g>\d+\.\d+|\d+|\.\d+)\s+(?<b>\d+\.\d+|\d+|\.\d+)(?:\s*\/\s*(?<a>\d+\.\d+|\d+|\.\d+))?\)$/u;
  vb = e => {
    let {
      r: t,
      g: n,
      b: r,
      a: i
    } = xa(e);
    return {
      x: t * 0.486570948648216 + n * 0.265667693169093 + r * 0.1982172852343625,
      y: t * 0.2289745640697487 + n * 0.6917385218365062 + r * 0.079286914093745,
      z: t * 0 + n * 0.0451133818589026 + r * 1.043944368900976,
      a: i
    };
  };
  yb = ({
    x: e = 0,
    y: t = 0,
    z: n = 0,
    a: r = 1
  }) => Ca({
    r: e * 3.2409699419045226 - t * 1.537383177570094 - n * 0.4986107602930034,
    g: e * -0.9692436362808796 + t * 1.8759675015077204 + n * 0.0415550574071756,
    b: e * 0.0556300796969936 - t * 0.2039769588889765 + n * 1.0569715142428784,
    a: r
  });
  bb = e => {
    let {
      r: t,
      g: n,
      b: r,
      a: i
    } = xa(e);
    return {
      x: t * 0.4123907992659593 + n * 0.357584339383878 + r * 0.1804807884018343,
      y: t * 0.2126390058715102 + n * 0.715168678767756 + r * 0.0721923153607337,
      z: t * 0.0193308187155918 + n * 0.119194779794626 + r * 0.9505321522496607,
      a: i
    };
  };
  xb = ({
    x: e = 0,
    y: t = 0,
    z: n = 0,
    a: r = 1
  }) => Ca({
    r: e * 2.4934969119414263 - t * 0.9313836179191242 - n * 0.402710784450717,
    g: e * -0.8294889695615749 + t * 1.7626640603183465 + n * 0.0236246858419436,
    b: e * 0.0358458302437845 - t * 0.0761723892680418 + n * 0.9568845240076871,
    a: r
  });
  Sb = class e {
    format = `p3`;
    r;
    g;
    b;
    a;
    constructor(e) {
      this.r = e.r ?? 0;
      this.g = e.g ?? 0;
      this.b = e.b ?? 0;
      this.a = e.a ?? 1;
    }
    hsv() {
      return wa(this);
    }
    rgb() {
      return Oa(this);
    }
    hsl() {
      return sa(this.r, this.g, this.b);
    }
    toString(e = `p3`, t) {
      switch (e) {
        case `p3`:
          {
            let e = t?.r ?? this.r;
            let n = t?.g ?? this.g;
            let r = t?.b ?? this.b;
            let i = t?.a ?? this.a;
            if (i === 1) {
              return `color(display-p3 ${e} ${n} ${r})`;
            } else {
              return `color(display-p3 ${e} ${n} ${r} / ${i})`;
            }
          }
        case `srgb`:
          {
            let e = this.rgb();
            let n = Math.round(Math.max(0, Math.min(e.r, 1)) * 100) / 100;
            let r = Math.round(Math.max(0, Math.min(e.g, 1)) * 100) / 100;
            let i = Math.round(Math.max(0, Math.min(e.b, 1)) * 100) / 100;
            let a = t?.r ?? n * 255;
            let o = t?.g ?? r * 255;
            let s = t?.b ?? i * 255;
            let c = t?.a ?? e.a ?? 1;
            if (c === 1) {
              return `rgb(${a}, ${o}, ${s})`;
            } else {
              return `rgba(${a}, ${o}, ${s}, ${c})`;
            }
          }
      }
    }
    static isP3String(e) {
      return e.startsWith(`color(display-p3`);
    }
    static fromHSV(t, n = `p3`) {
      switch (n) {
        case `p3`:
          return new e(Ea(t));
        case `srgb`:
          return new e(Da(Ea(t)));
      }
    }
    static fromRGB(t) {
      return new e(Da({
        r: Math.round(t.r / 255 * 10000) / 10000,
        g: Math.round(t.g / 255 * 10000) / 10000,
        b: Math.round(t.b / 255 * 10000) / 10000,
        a: t.a ?? 1
      }));
    }
    static fromRGBString(t) {
      let n = q(t);
      if (n) {
        return e.fromRGB(n);
      }
    }
    static fromString(t) {
      if (!e.isP3String(t)) {
        return;
      }
      let n = ya(t);
      if (n) {
        return new e({
          r: n.r,
          g: n.g,
          b: n.b,
          a: n.a
        });
      }
    }
    static srgbFromValue(t) {
      if (!R(t) || !q.isP3String(t)) {
        return t;
      }
      let n = e.fromString(t);
      if (n) {
        return n.toString(`srgb`);
      } else {
        return t;
      }
    }
    static multiplyAlpha(t, n) {
      return new e({
        r: t.r,
        g: t.g,
        b: t.b,
        a: t.a * n
      });
    }
  };
  Cb = new Map();
  q = (() => {
    function e(n, r, i, a) {
      if (typeof n == `string`) {
        let r = Cb.get(n);
        return r || (r = t(n), r === undefined ? {
          ...e(`black`),
          isValid: false
        } : (Cb.set(n, r), r));
      }
      let o = t(n, r, i, a);
      if (o === undefined) {
        return {
          ...e(`black`),
          isValid: false
        };
      } else {
        return o;
      }
    }
    function t(t, n, r, i) {
      if (t === ``) {
        return;
      }
      let a = ka(t, n, r, i);
      if (a) {
        let n = {
          r: a.r,
          g: a.g,
          b: a.b,
          a: a.a,
          h: a.h,
          s: a.s,
          l: a.l,
          initialValue: typeof t == `string` && a.format !== `hsv` ? t : undefined,
          roundA: Math.round(a.a * 100) / 100,
          format: a.format,
          mix: e.mix,
          toValue: () => e.toRgbString(n)
        };
        return n;
      } else {
        return;
      }
    }
    let n = {
      isRGB(e) {
        return e === `rgb` || e === `rgba`;
      },
      isHSL(e) {
        return e === `hsl` || e === `hsla`;
      }
    };
    e.inspect = (e, t) => e.format === `hsl` ? `<${e.constructor.name} h:${e.h} s:${e.s} l:${e.l} a:${e.a}>` : e.format === `hex` || e.format === `name` ? `<${e.constructor.name} "${t}">` : `<${e.constructor.name} r:${e.r} g:${e.g} b:${e.b} a:${e.a}>`;
    e.isColor = t => typeof t == `string` ? e.isColorString(t) : e.isColorObject(t);
    e.isColorString = e => typeof e == `string` && ga(e) !== false;
    e.isColorObject = e => B(e) && typeof e.r == `number` && typeof e.g == `number` && typeof e.b == `number` && typeof e.h == `number` && typeof e.s == `number` && typeof e.l == `number` && typeof e.a == `number` && typeof e.roundA == `number` && typeof e.format == `string`;
    e.toString = t => e.toRgbString(t);
    e.toHex = (e, t = false) => oa(e.r, e.g, e.b, t);
    e.toHexString = (t, n = false) => `#${e.toHex(t, n)}`;
    e.isP3String = e => typeof e == `string` && Sb.isP3String(e);
    e.toRgbString = e => e.a === 1 ? `rgb(${Math.round(e.r)}, ${Math.round(e.g)}, ${Math.round(e.b)})` : `rgba(${Math.round(e.r)}, ${Math.round(e.g)}, ${Math.round(e.b)}, ${e.roundA})`;
    e.toHusl = e => ({
      ...na(e.r, e.g, e.b),
      a: e.roundA
    });
    e.toHslString = t => {
      let n = e.toHsl(t);
      let r = Math.round(n.h);
      let i = Math.round(n.s * 100);
      let a = Math.round(n.l * 100);
      if (t.a === 1) {
        return `hsl(${r}, ${i}%, ${a}%)`;
      } else {
        return `hsla(${r}, ${i}%, ${a}%, ${t.roundA})`;
      }
    };
    e.toHsv = e => {
      let t = ua(e.r, e.g, e.b);
      return {
        h: t.h * 360,
        s: t.s,
        v: t.v,
        a: e.a
      };
    };
    e.toHsvString = e => {
      let t = ua(e.r, e.g, e.b);
      let n = Math.round(t.h * 360);
      let r = Math.round(t.s * 100);
      let i = Math.round(t.v * 100);
      if (e.a === 1) {
        return `hsv(${n}, ${r}%, ${i}%)`;
      } else {
        return `hsva(${n}, ${r}%, ${i}%, ${e.roundA})`;
      }
    };
    e.toName = e => {
      if (e.a === 0) {
        return `transparent`;
      }
      if (e.a < 1) {
        return false;
      }
      let t = oa(e.r, e.g, e.b, true);
      for (let e of Object.keys(mb)) {
        if (mb[e] === t) {
          return e;
        }
      }
      return false;
    };
    e.toHsl = e => ({
      h: Math.round(e.h),
      s: e.s,
      l: e.l,
      a: e.a
    });
    e.toRgb = e => ({
      r: Math.round(e.r),
      g: Math.round(e.g),
      b: Math.round(e.b),
      a: e.a
    });
    e.brighten = (t, n = 10) => {
      let r = e.toRgb(t);
      r.r = Math.max(0, Math.min(255, r.r - Math.round(-(n / 100) * 255)));
      r.g = Math.max(0, Math.min(255, r.g - Math.round(-(n / 100) * 255)));
      r.b = Math.max(0, Math.min(255, r.b - Math.round(-(n / 100) * 255)));
      return e(r);
    };
    e.lighten = (t, n = 10) => {
      let r = e.toHsl(t);
      r.l += n / 100;
      r.l = Math.min(1, Math.max(0, r.l));
      return e(r);
    };
    e.darken = (t, n = 10) => {
      let r = e.toHsl(t);
      r.l -= n / 100;
      r.l = Math.min(1, Math.max(0, r.l));
      return e(r);
    };
    e.saturate = (t, n = 10) => {
      let r = e.toHsl(t);
      r.s += n / 100;
      r.s = Math.min(1, Math.max(0, r.s));
      return e(r);
    };
    e.desaturate = (t, n = 10) => {
      let r = e.toHsl(t);
      r.s -= n / 100;
      r.s = Math.min(1, Math.max(0, r.s));
      return e(r);
    };
    e.grayscale = t => e.desaturate(t, 100);
    e.hueRotate = (t, n) => {
      let r = e.toHsl(t);
      r.h += n;
      r.h = r.h > 360 ? r.h - 360 : r.h;
      return e(r);
    };
    e.alpha = (t, n = 1) => e({
      r: t.r,
      g: t.g,
      b: t.b,
      a: n
    });
    e.transparent = t => e.alpha(t, 0);
    e.multiplyAlpha = (t, n = 1) => e({
      r: t.r,
      g: t.g,
      b: t.b,
      a: t.a * n
    });
    e.alphaComposite = (t, n) => {
      if (t.a === 1) {
        return t;
      }
      if (n.a < 1) {
        throw Error("Bottom color must be fully opaque for alpha blending, you should check and determine your own strategy for resolving alpha bottom layers, ie. `Color.alphaComposite(bottom, Color('white'))`");
      }
      if (t.a === 0) {
        return n;
      } else {
        return e({
          r: Math.round(t.r * t.a + n.r * (1 - t.a)),
          g: Math.round(t.g * t.a + n.g * (1 - t.a)),
          b: Math.round(t.b * t.a + n.b * (1 - t.a)),
          a: 1
        });
      }
    };
    e.interpolate = (t, n, r = `rgb`) => {
      if (!e.isColorObject(t) || !e.isColorObject(n)) {
        throw TypeError(`Both arguments for Color.interpolate must be Color objects`);
      }
      return i => e.mixAsColor(t, n, i, false, r);
    };
    e.mix = (t, n, {
      model: r = `rgb`
    } = {}) => {
      let i = typeof t == `string` ? e(t) : t;
      let a = e.interpolate(i, n, r);
      return t => e.toRgbString(a(t));
    };
    e.mixAsColor = (t, r, i = 0.5, a = false, o = `rgb`) => {
      let s = null;
      if (n.isRGB(o)) {
        s = e({
          r: Qi(i, [0, 1], [t.r, r.r], a),
          g: Qi(i, [0, 1], [t.g, r.g], a),
          b: Qi(i, [0, 1], [t.b, r.b], a),
          a: Qi(i, [0, 1], [t.a, r.a], a)
        });
      } else {
        let c;
        let l;
        if (n.isHSL(o)) {
          c = e.toHsl(t);
          l = e.toHsl(r);
        } else {
          c = e.toHusl(t);
          l = e.toHusl(r);
        }
        if (c.s === 0) {
          c.h = l.h;
        } else if (l.s === 0) {
          l.h = c.h;
        }
        let u = c.h;
        let d = l.h;
        let f = d - u;
        if (f > 180) {
          f = d - 360 - u;
        } else if (f < -180) {
          f = d + 360 - u;
        }
        let p = {
          h: Qi(i, [0, 1], [u, u + f], a),
          s: Qi(i, [0, 1], [c.s, l.s], a),
          l: Qi(i, [0, 1], [c.l, l.l], a),
          a: Qi(i, [0, 1], [t.a, r.a], a)
        };
        s = n.isHSL(o) ? e(p) : e(ra(p.h, p.s, p.l, p.a));
      }
      return s;
    };
    e.random = (t = 1) => {
      function n() {
        return Math.floor(Math.random() * 255);
      }
      return e(`rgba(${n()}, ${n()}, ${n()}, ${t})`);
    };
    e.grey = (t = 0.5, n = 1) => {
      t = Math.floor(t * 255);
      return e(`rgba(${t}, ${t}, ${t}, ${n})`);
    };
    e.gray = e.grey;
    e.rgbToHsl = (e, t, n) => sa(e, t, n);
    e.isValidColorProperty = (t, n) => (t.toLowerCase().slice(-5) === `color` || t === `fill` || t === `stroke`) && typeof n == `string` && !!e.isColorString(n);
    e.difference = (e, t) => {
      let n = (e.r + t.r) / 2;
      let r = e.r - t.r;
      let i = e.g - t.g;
      let a = e.b - t.b;
      let o = r ** 2;
      let s = i ** 2;
      let c = a ** 2;
      return Math.sqrt(o * 2 + s * 4 + c * 3 + n * (o - c) / 256);
    };
    e.equal = (e, t, n = 0.1) => !(Math.abs(e.r - t.r) >= n) && !(Math.abs(e.g - t.g) >= n) && !(Math.abs(e.b - t.b) >= n) && !(Math.abs(e.a - t.a) * 256 >= n);
    function r(e) {
      e /= 255;
      let t = Math.abs(e);
      if (t < 0.04045) {
        return e / 12.92;
      } else {
        return (Math.sign(e) || 1) * ((t + 0.055) / 1.055) ** 2.4;
      }
    }
    e.luminance = t => {
      let {
        r: n,
        g: i,
        b: a
      } = e.toRgb(t);
      return r(n) * 0.2126 + r(i) * 0.7152 + r(a) * 0.0722;
    };
    e.contrast = (t, n) => {
      let r = e.luminance(t);
      let i = e.luminance(n);
      return (Math.max(r, i) + 0.05) / (Math.min(r, i) + 0.05);
    };
    return e;
  })();
  wb = e => e instanceof Ye;
  Tb = w_().EventEmitter;
  Eb = class {
    _emitter = new Tb();
    eventNames() {
      return this._emitter.eventNames();
    }
    eventListeners() {
      let e = {};
      for (let t of this._emitter.eventNames()) {
        e[t] = this._emitter.listeners(t);
      }
      return e;
    }
    on(e, t) {
      this.addEventListener(e, t, false, false, this);
    }
    off(e, t) {
      this.removeEventListeners(e, t);
    }
    once(e, t) {
      this.addEventListener(e, t, true, false, this);
    }
    unique(e, t) {
      this.addEventListener(e, t, false, true, this);
    }
    addEventListener(e, t, n, r, i) {
      if (r) {
        for (let e of this._emitter.eventNames()) {
          if (t === this._emitter.listeners(e)) {
            return;
          }
        }
      }
      if (n === true) {
        this._emitter.once(e, t, i);
      } else {
        this._emitter.addListener(e, t, i);
      }
    }
    removeEventListeners(e, t) {
      if (e) {
        this._emitter.removeListener(e, t);
      } else {
        this.removeAllEventListeners();
      }
    }
    removeAllEventListeners() {
      this._emitter.removeAllListeners();
    }
    countEventListeners(e) {
      if (e) {
        return this._emitter.listeners(e).length;
      }
      {
        let e = 0;
        for (let t of this._emitter.eventNames()) {
          e += this._emitter.listeners(t).length;
        }
        return e;
      }
    }
    emit(e, ...t) {
      this._emitter.emit(e, ...t);
    }
  };
  Db = e => {
    setTimeout(e, 1 / 60);
  };
  Ob = K.requestAnimationFrame || Db;
  kb = e => Ob(e);
  Ab = 1 / 60;
  jb = class extends Eb {
    _started = false;
    _frame = 0;
    _frameTasks = [];
    addFrameTask(e) {
      this._frameTasks.push(e);
    }
    _processFrameTasks() {
      let e = this._frameTasks;
      let t = e.length;
      if (t !== 0) {
        for (let n = 0; n < t; n++) {
          e[n]?.();
        }
        e.length = 0;
      }
    }
    static set TimeStep(e) {
      Ab = e;
    }
    static get TimeStep() {
      return Ab;
    }
    constructor(e = false) {
      super();
      if (e) {
        this.start();
      }
    }
    start() {
      if (this._started) {
        return this;
      } else {
        this._frame = 0;
        this._started = true;
        kb(this.tick);
        return this;
      }
    }
    stop() {
      this._started = false;
      return this;
    }
    get frame() {
      return this._frame;
    }
    get time() {
      return this._frame * Ab;
    }
    tick = () => {
      if (this._started) {
        kb(this.tick);
        this.emit(`update`, this._frame, Ab);
        this.emit(`render`, this._frame, Ab);
        this._processFrameTasks();
        this._frame++;
      }
    };
  };
  Mb = new jb();
  Nb = {
    target: Fa() ? `EXPORT` : `PREVIEW`,
    zoom: 1
  };
  J = {
    canvas: `CANVAS`,
    export: `EXPORT`,
    thumbnail: `THUMBNAIL`,
    preview: `PREVIEW`,
    current: () => Nb.target,
    hasRestrictions: () => {
      let e = Nb.target;
      return e === `CANVAS` || e === `EXPORT`;
    }
  };
  Pb = e => ({
    correct: (t, {
      projectionDelta: n,
      treeScale: r
    }) => {
      if (typeof t == `string`) {
        t = parseFloat(t);
      }
      if (t === 0) {
        return `0px`;
      }
      let i = t;
      if (n && r) {
        i = Math.round(t / n[e].scale / r[e]);
        i = Math.max(i, 1);
      }
      return `${i}px`;
    }
  });
  ke({
    borderTopWidth: Pb(`y`),
    borderLeftWidth: Pb(`x`),
    borderRightWidth: Pb(`x`),
    borderBottomWidth: Pb(`y`)
  });
  Fb = g.createContext({
    getLayoutId: e => null,
    persistLayoutIdCache: () => {},
    top: false,
    enabled: true
  });
  Ib = {
    background: undefined,
    display: `flex`,
    flexDirection: `column`,
    justifyContent: `center`,
    alignItems: `center`,
    lineHeight: `1.4em`,
    textOverflow: `ellipsis`,
    overflow: `hidden`,
    minHeight: 0,
    width: `100%`,
    height: `100%`
  };
  Lb = {
    ...Ib,
    border: `1px solid rgba(149, 149, 149, 0.15)`,
    borderRadius: 6,
    fontSize: `12px`,
    backgroundColor: `rgba(149, 149, 149, 0.1)`,
    color: `#a5a5a5`
  };
  Rb = {
    overflow: `hidden`,
    whiteSpace: `nowrap`,
    textOverflow: `ellipsis`,
    maxWidth: `100%`,
    flexShrink: 0,
    padding: `0 10px`
  };
  zb = {
    ...Rb,
    fontWeight: 500
  };
  Bb = {
    ...Rb,
    whiteSpace: `pre`,
    maxHeight: `calc(50% - calc(20px * var(--framerInternalCanvas-canvasPlaceholderContentScaleFactor, 1)))`,
    WebkitMaskImage: `linear-gradient(to bottom, black 80%, transparent 100%)`
  };
  Vb = (() => {
    function e(e, t) {
      return {
        a: e,
        b: t
      };
    }
    e.offset = (t, n) => {
      let r = Ga(Zi.angleFromX(t.a, t.b));
      let i = n * Math.sin(r);
      let a = n * Math.cos(r);
      return e({
        x: t.a.x + i,
        y: t.a.y - a
      }, {
        x: t.b.x + i,
        y: t.b.y - a
      });
    };
    e.intersection = (e, t, n) => {
      let r = e.a.x;
      let i = e.a.y;
      let a = e.b.x;
      let o = e.b.y;
      let s = t.a.x;
      let c = t.a.y;
      let l = t.b.x;
      let u = t.b.y;
      let d = (l - s) * (c - i) - (u - c) * (s - r);
      let f = (l - s) * (o - i) - (u - c) * (a - r);
      let p = (a - r) * (c - i) - (o - i) * (s - r);
      if (d === 0 && f === 0 || f === 0) {
        return null;
      }
      let m = d / f;
      let h = p / f;
      if (n && (m < 0 || m > 1 || h < 0 || h > 1)) {
        return null;
      } else {
        return {
          x: r + m * (a - r),
          y: i + m * (o - i)
        };
      }
    };
    e.intersectionAngle = (e, t) => {
      let n = e.b.x - e.a.x;
      let r = e.b.y - e.a.y;
      let i = t.b.x - t.a.x;
      let a = t.b.y - t.a.y;
      return Math.atan2(n * a - r * i, n * i + r * a) * (180 / Math.PI);
    };
    e.isOrthogonal = e => e.a.x === e.b.x || e.a.y === e.b.y;
    e.perpendicular = (t, n) => {
      let r = t.a.x - t.b.x;
      let i = t.a.y - t.b.y;
      return e(Zi(n.x - i, n.y + r), n);
    };
    e.projectPoint = (t, n) => {
      let r = e.perpendicular(t, n);
      return e.intersection(t, r);
    };
    e.pointAtPercentDistance = (t, n) => {
      let r = e.distance(t);
      let i = n * r / r;
      return {
        x: i * t.b.x + (1 - i) * t.a.x,
        y: i * t.b.y + (1 - i) * t.a.y
      };
    };
    e.distance = e => Zi.distance(e.a, e.b);
    return e;
  })();
  Y = {
    equals: function (e, t) {
      if (e === t) {
        return true;
      } else if (!e || !t) {
        return false;
      } else {
        return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
      }
    },
    from: e => ({
      x: e.x,
      y: e.y,
      width: e.width,
      height: e.height
    }),
    atOrigin: e => ({
      x: 0,
      y: 0,
      width: e.width,
      height: e.height
    }),
    fromTwoPoints: (e, t) => ({
      x: Math.min(e.x, t.x),
      y: Math.min(e.y, t.y),
      width: Math.abs(e.x - t.x),
      height: Math.abs(e.y - t.y)
    }),
    fromRect: e => ({
      x: e.left,
      y: e.top,
      width: e.right - e.left,
      height: e.bottom - e.top
    }),
    multiply: (e, t) => ({
      x: e.x * t,
      y: e.y * t,
      width: e.width * t,
      height: e.height * t
    }),
    divide: (e, t) => Y.multiply(e, 1 / t),
    offset: (e, t) => {
      let n = typeof t.x == `number` ? t.x : 0;
      let r = typeof t.y == `number` ? t.y : 0;
      return {
        ...e,
        x: e.x + n,
        y: e.y + r
      };
    },
    inflate: (e, t) => {
      if (t === 0) {
        return e;
      }
      let n = t * 2;
      return {
        x: e.x - t,
        y: e.y - t,
        width: e.width + n,
        height: e.height + n
      };
    },
    pixelAligned: e => {
      let t = Math.round(e.x);
      let n = Math.round(e.y);
      let r = Math.round(e.x + e.width);
      let i = Math.round(e.y + e.height);
      return {
        x: t,
        y: n,
        width: Math.max(r - t, 0),
        height: Math.max(i - n, 0)
      };
    },
    halfPixelAligned: e => {
      let t = Math.round(e.x * 2) / 2;
      let n = Math.round(e.y * 2) / 2;
      let r = Math.round((e.x + e.width) * 2) / 2;
      let i = Math.round((e.y + e.height) * 2) / 2;
      return {
        x: t,
        y: n,
        width: Math.max(r - t, 1),
        height: Math.max(i - n, 1)
      };
    },
    round: (e, t = 0) => ({
      x: Ji(e.x, t),
      y: Ji(e.y, t),
      width: Ji(e.width, t),
      height: Ji(e.height, t)
    }),
    roundToOutside: e => {
      let t = Math.floor(e.x);
      let n = Math.floor(e.y);
      let r = Math.ceil(e.x + e.width);
      let i = Math.ceil(e.y + e.height);
      return {
        x: t,
        y: n,
        width: Math.max(r - t, 0),
        height: Math.max(i - n, 0)
      };
    },
    minX: e => e.x,
    maxX: e => e.x + e.width,
    minY: e => e.y,
    maxY: e => e.y + e.height,
    positions: e => ({
      minX: e.x,
      midX: e.x + e.width / 2,
      maxX: Y.maxX(e),
      minY: e.y,
      midY: e.y + e.height / 2,
      maxY: Y.maxY(e)
    }),
    center: e => ({
      x: e.x + e.width / 2,
      y: e.y + e.height / 2
    }),
    boundingRectFromPoints: e => {
      let t = Infinity;
      let n = -Infinity;
      let r = Infinity;
      let i = -Infinity;
      for (let a = 0; a < e.length; a++) {
        let o = e[a];
        t = Math.min(t, o.x);
        n = Math.max(n, o.x);
        r = Math.min(r, o.y);
        i = Math.max(i, o.y);
      }
      return {
        x: t,
        y: r,
        width: n - t,
        height: i - r
      };
    },
    fromPoints: e => {
      let [t, n, r, i] = e;
      let {
        x: a,
        y: o
      } = t;
      return {
        x: a,
        y: o,
        width: Zi.distance(t, n),
        height: Zi.distance(t, i)
      };
    },
    merge: (...e) => {
      let t = {
        x: Math.min(...e.map(Y.minX)),
        y: Math.min(...e.map(Y.minY))
      };
      let n = {
        x: Math.max(...e.map(Y.maxX)),
        y: Math.max(...e.map(Y.maxY))
      };
      return Y.fromTwoPoints(t, n);
    },
    intersection: (e, t) => {
      let n = Math.max(e.x, t.x);
      let r = Math.min(e.x + e.width, t.x + t.width);
      let i = Math.max(e.y, t.y);
      let a = Math.min(e.y + e.height, t.y + t.height);
      return {
        x: n,
        y: i,
        width: r - n,
        height: a - i
      };
    },
    points: e => [{
      x: Y.minX(e),
      y: Y.minY(e)
    }, {
      x: Y.minX(e),
      y: Y.maxY(e)
    }, {
      x: Y.maxX(e),
      y: Y.minY(e)
    }, {
      x: Y.maxX(e),
      y: Y.maxY(e)
    }],
    pointsAtOrigin: e => [{
      x: 0,
      y: 0
    }, {
      x: e.width,
      y: 0
    }, {
      x: e.width,
      y: e.height
    }, {
      x: 0,
      y: e.height
    }],
    transform: (e, t) => {
      let {
        x: n,
        y: r
      } = t.transformPoint({
        x: e.x,
        y: e.y
      });
      let {
        x: i,
        y: a
      } = t.transformPoint({
        x: e.x + e.width,
        y: e.y
      });
      let {
        x: o,
        y: s
      } = t.transformPoint({
        x: e.x + e.width,
        y: e.y + e.height
      });
      let {
        x: c,
        y: l
      } = t.transformPoint({
        x: e.x,
        y: e.y + e.height
      });
      let u = Math.min(n, i, o, c);
      let d = Math.max(n, i, o, c) - u;
      let f = Math.min(r, a, s, l);
      return {
        x: u,
        y: f,
        width: d,
        height: Math.max(r, a, s, l) - f
      };
    },
    containsPoint: (e, t) => !(t.x < Y.minX(e)) && !(t.x > Y.maxX(e)) && !(t.y < Y.minY(e)) && !(t.y > Y.maxY(e)) && !Number.isNaN(e.x) && !Number.isNaN(e.y),
    containsRect: (e, t) => {
      for (let n of Y.points(t)) {
        if (!Y.containsPoint(e, n)) {
          return false;
        }
      }
      return true;
    },
    toCSS: e => ({
      display: `block`,
      transform: `translate(${e.x}px, ${e.y}px)`,
      width: `${e.width}px`,
      height: `${e.height}px`
    }),
    inset: (e, t) => ({
      x: e.x + t,
      y: e.y + t,
      width: Math.max(0, e.width - t * 2),
      height: Math.max(0, e.height - t * 2)
    }),
    intersects: (e, t) => !(t.x >= Y.maxX(e)) && !(Y.maxX(t) <= e.x) && !(t.y >= Y.maxY(e)) && !(Y.maxY(t) <= e.y),
    overlapHorizontally: (e, t) => {
      let n = Y.maxX(e);
      let r = Y.maxX(t);
      return n > t.x && r > e.x;
    },
    overlapVertically: (e, t) => {
      let n = Y.maxY(e);
      let r = Y.maxY(t);
      return n > t.y && r > e.y;
    },
    doesNotIntersect: (e, t) => t.find(t => Y.intersects(t, e)) === undefined,
    isEqual: (e, t) => Y.equals(e, t),
    cornerPoints: e => {
      let t = e.x;
      let n = e.x + e.width;
      let r = e.y;
      let i = e.y + e.height;
      return [{
        x: t,
        y: r
      }, {
        x: n,
        y: r
      }, {
        x: n,
        y: i
      }, {
        x: t,
        y: i
      }];
    },
    midPoints: e => {
      let t = e.x;
      let n = e.x + e.width / 2;
      let r = e.x + e.width;
      let i = e.y;
      let a = e.y + e.height / 2;
      let o = e.y + e.height;
      return [{
        x: n,
        y: i
      }, {
        x: r,
        y: a
      }, {
        x: n,
        y: o
      }, {
        x: t,
        y: a
      }];
    },
    pointDistance: (e, t) => {
      let n = 0;
      let r = 0;
      if (t.x < e.x) {
        n = e.x - t.x;
      } else if (t.x > Y.maxX(e)) {
        n = t.x - Y.maxX(e);
      }
      if (t.y < e.y) {
        r = e.y - t.y;
      } else if (t.y > Y.maxY(e)) {
        r = t.y - Y.maxY(e);
      }
      return Zi.distance({
        x: n,
        y: r
      }, {
        x: 0,
        y: 0
      });
    },
    delta: (e, t) => {
      let n = {
        x: Y.minX(e),
        y: Y.minY(e)
      };
      let r = {
        x: Y.minX(t),
        y: Y.minY(t)
      };
      return {
        x: n.x - r.x,
        y: n.y - r.y
      };
    },
    withMinSize: (e, t) => {
      let {
        width: n,
        height: r
      } = t;
      let i = e.width - n;
      let a = e.height - r;
      return {
        width: Math.max(e.width, n),
        height: Math.max(e.height, r),
        x: e.width < n ? e.x + i / 2 : e.x,
        y: e.height < r ? e.y + a / 2 : e.y
      };
    },
    anyPointsOutsideRect: (e, t) => {
      let n = Y.minX(e);
      let r = Y.minY(e);
      let i = Y.maxX(e);
      let a = Y.maxY(e);
      for (let e of t) {
        if (e.x < n || e.x > i || e.y < r || e.y > a) {
          return true;
        }
      }
      return false;
    },
    edges: e => {
      let [t, n, r, i] = Y.cornerPoints(e);
      return [Vb(t, n), Vb(n, r), Vb(r, i), Vb(i, t)];
    },
    rebaseRectOnto: (e, t, n, r) => {
      let i = {
        ...e
      };
      switch (n) {
        case `bottom`:
        case `top`:
          switch (r) {
            case `start`:
              i.x = t.x;
              break;
            case `center`:
              i.x = t.x + t.width / 2 - e.width / 2;
              break;
            case `end`:
              i.x = t.x + t.width - e.width;
              break;
            default:
              H(r);
          }
          break;
        case `left`:
          i.x = t.x - e.width;
          break;
        case `right`:
          i.x = t.x + t.width;
          break;
        default:
          H(n);
      }
      switch (n) {
        case `left`:
        case `right`:
          switch (r) {
            case `start`:
              i.y = t.y;
              break;
            case `center`:
              i.y = t.y + t.height / 2 - e.height / 2;
              break;
            case `end`:
              i.y = t.y + t.height - e.height;
              break;
            default:
              H(r);
          }
          break;
        case `top`:
          i.y = t.y - e.height;
          break;
        case `bottom`:
          i.y = t.y + t.height;
          break;
        default:
          H(n);
      }
      return i;
    },
    constrain: (e, t) => {
      if (!t) {
        return e;
      }
      let n = Math.max(e.y, t.y);
      n = Math.min(n, t.y + t.height - e.height);
      let r = Math.max(e.x, t.x);
      r = Math.min(r, t.x + t.width - e.width);
      return {
        x: r,
        y: n,
        width: e.width,
        height: e.height
      };
    },
    closestEdge: (e, t) => {
      let n = Vb(t, Y.center(e));
      let r = Y.edges(e);
      for (let e = 0; e < r.length; e++) {
        let t = r[e];
        if (t && Vb.intersection(n, t, true)) {
          let n = Hb[e];
          V(n, () => `Invalid edge name: ${JSON.stringify(Hb)}`);
          return {
            edge: t,
            name: n
          };
        }
      }
    },
    closestRect: (e, t) => {
      let n = 0;
      let r = e[0];
      V(r, `Rect array is empty`);
      let i = Y.pointDistance(r, t);
      for (let a = 1; a < e.length; a += 1) {
        let o = e[a];
        V(o);
        let s = Y.pointDistance(o, t);
        if (s < i) {
          n = a;
          r = o;
          i = s;
        }
        if (i === 0) {
          break;
        }
      }
      return {
        rect: r,
        index: n
      };
    }
  };
  Hb = [`top`, `right`, `bottom`, `left`];
  Ub = {
    quickfix: e => {
      if (Ka(e.widthType) || Ka(e.heightType)) {
        e.aspectRatio = null;
      }
      if (U(e.aspectRatio)) {
        if (e.left && e.right) {
          e.widthType = 0;
        }
        if (e.top && e.bottom) {
          e.heightType = 0;
        }
        if (e.left && e.right && e.top && e.bottom) {
          e.bottom = false;
        }
        if (e.widthType !== 0 && e.heightType !== 0) {
          e.heightType = 0;
        }
      }
      if (e.left && e.right) {
        if (e.fixedSize || Ka(e.widthType) || U(e.maxWidth)) {
          e.right = false;
        }
        e.widthType = 0;
      }
      if (e.top && e.bottom) {
        if (e.fixedSize || Ka(e.heightType) || U(e.maxHeight)) {
          e.bottom = false;
        }
        e.heightType = 0;
      }
      return e;
    }
  };
  Wb = {
    fromProperties: e => {
      let {
        left: t,
        right: n,
        top: r,
        bottom: i,
        width: a,
        height: o,
        centerX: s,
        centerY: c,
        aspectRatio: l,
        autoSize: u
      } = e;
      let d = Ub.quickfix({
        left: U(t) || Ki(t),
        right: U(n) || Ki(n),
        top: U(r) || Ki(r),
        bottom: U(i) || Ki(i),
        widthType: qa(a),
        heightType: qa(o),
        aspectRatio: l || null,
        fixedSize: u === true
      });
      let f = null;
      let p = null;
      let m = 0;
      let h = 0;
      if (d.widthType !== 0 && typeof a == `string`) {
        let e = parseFloat(a);
        if (a.endsWith(`fr`)) {
          m = 3;
          f = e;
        } else if (a === `auto`) {
          m = 2;
        } else {
          m = 1;
          f = e / 100;
        }
      } else if (a !== undefined && typeof a != `string`) {
        f = ub.getNumber(a);
      }
      if (d.heightType !== 0 && typeof o == `string`) {
        let e = parseFloat(o);
        if (o.endsWith(`fr`)) {
          h = 3;
          p = e;
        } else if (o === `auto`) {
          h = 2;
        } else {
          h = 1;
          p = parseFloat(o) / 100;
        }
      } else if (o !== undefined && typeof o != `string`) {
        p = ub.getNumber(o);
      }
      let g = 0.5;
      let _ = 0.5;
      if (s) {
        g = parseFloat(s) / 100;
      }
      if (c) {
        _ = parseFloat(c) / 100;
      }
      return {
        left: d.left ? ub.getNumber(t) : null,
        right: d.right ? ub.getNumber(n) : null,
        top: d.top ? ub.getNumber(r) : null,
        bottom: d.bottom ? ub.getNumber(i) : null,
        widthType: m,
        heightType: h,
        width: f,
        height: p,
        aspectRatio: d.aspectRatio || null,
        centerAnchorX: g,
        centerAnchorY: _
      };
    },
    toSize: (e, t, n, r) => {
      let i = null;
      let a = null;
      let o = t?.sizing ? ub.getNumber(t?.sizing.width) : null;
      let s = t?.sizing ? ub.getNumber(t?.sizing.height) : null;
      let c = $a(e.left, e.right);
      if (o && U(c)) {
        i = o - c;
      } else if (n && Ka(e.widthType)) {
        i = n.width;
      } else if (U(e.width)) {
        switch (e.widthType) {
          case 0:
            i = e.width;
            break;
          case 3:
            i = r ? r.freeSpaceInParent.width / r.freeSpaceUnitDivisor.width * e.width : null;
            break;
          case 1:
          case 4:
            if (o) {
              i = o * e.width;
            }
            break;
          case 2:
          case 5:
            break;
          default:
            H(e.widthType);
        }
      }
      let l = $a(e.top, e.bottom);
      if (s && U(l)) {
        a = s - l;
      } else if (n && Ka(e.heightType)) {
        a = n.height;
      } else if (U(e.height)) {
        switch (e.heightType) {
          case 0:
            a = e.height;
            break;
          case 3:
            a = r ? r.freeSpaceInParent.height / r.freeSpaceUnitDivisor.height * e.height : null;
            break;
          case 1:
          case 4:
            if (s) {
              a = s * e.height;
            }
            break;
          case 2:
          case 5:
            break;
          default:
            H(e.heightType);
        }
      }
      return Qa(i, a, e, {
        height: s ?? 0,
        width: o ?? 0
      }, t?.viewport);
    },
    toRect: (e, t = null, n = null, r = false, i = null) => {
      let a = e.left || 0;
      let o = e.top || 0;
      let {
        width: s,
        height: c
      } = Wb.toSize(e, t, n, i);
      let l = t?.positioning ?? null;
      let u = l ? ub.getNumber(l.width) : null;
      let d = l ? ub.getNumber(l.height) : null;
      if (e.left === null) {
        if (u && e.right !== null) {
          a = u - e.right - s;
        } else if (u) {
          a = e.centerAnchorX * u - s / 2;
        }
      } else {
        a = e.left;
      }
      if (e.top === null) {
        if (d && e.bottom !== null) {
          o = d - e.bottom - c;
        } else if (d) {
          o = e.centerAnchorY * d - c / 2;
        }
      } else {
        o = e.top;
      }
      let f = {
        x: a,
        y: o,
        width: s,
        height: c
      };
      if (r) {
        return Y.pixelAligned(f);
      } else {
        return f;
      }
    }
  };
  Gb = 200;
  Kb = 200;
  qb = g.createContext({
    parentSize: 0
  });
  Jb = e => {
    let t = so();
    let {
      parentSize: n,
      children: r
    } = e;
    let i = g.useMemo(() => ({
      parentSize: n
    }), [lo(n), uo(n)]);
    if (t === 1) {
      if (r) {
        return _(O, {
          children: r
        });
      } else {
        return null;
      }
    } else {
      return _(qb.Provider, {
        value: i,
        children: r
      });
    }
  };
  Yb = (e => {
    e.Boolean = `boolean`;
    e.Number = `number`;
    e.String = `string`;
    e.RichText = `richtext`;
    e.FusedNumber = `fusednumber`;
    e.Enum = `enum`;
    e.SegmentedEnum = `segmentedenum`;
    e.Color = `color`;
    e.Image = `image`;
    e.ResponsiveImage = `responsiveimage`;
    e.File = `file`;
    e.ComponentInstance = `componentinstance`;
    e.Slot = `slot`;
    e.Array = `array`;
    e.EventHandler = `eventhandler`;
    e.ChangeHandler = `changehandler`;
    e.Transition = `transition`;
    e.BoxShadow = `boxshadow`;
    e.Link = `link`;
    e.Date = `date`;
    e.Object = `object`;
    e.Font = `font`;
    e.PageScope = `pagescope`;
    e.ScrollSectionRef = `scrollsectionref`;
    e.CustomCursor = `customcursor`;
    e.Border = `border`;
    e.Cursor = `cursor`;
    e.Padding = `padding`;
    e.BorderRadius = `borderradius`;
    e.Gap = `gap`;
    e.CollectionReference = `collectionreference`;
    e.MultiCollectionReference = `multicollectionreference`;
    e.TrackingId = `trackingid`;
    e.VectorSetItem = `vectorsetitem`;
    e.LinkRelValues = `linkrelvalues`;
    e.Location = `location`;
    return e;
  })(Yb || {});
  Xb = g.createContext(undefined);
  Zb = new Set();
  $b = `style[data-framer-css-ssr-minified]`;
  ex = (() => {
    if (!Rn()) {
      return new Set();
    }
    let e = document.querySelector($b)?.getAttribute(`data-framer-components`);
    if (e) {
      return new Set(e.split(` `));
    } else {
      return new Set();
    }
  })();
  tx = `data-framer-css-ssr`;
  nx = (e, t, n) => g.forwardRef((r, i) => {
    let {
      sheet: a,
      cache: o
    } = g.useContext(Xb) ?? {};
    let s = n;
    if (!Rn()) {
      if (it(t)) {
        t = t(_o(), r);
      }
      let e = Array.isArray(t) ? t.join(`
`) : t;
      ix.add(e, s);
    }
    p(() => {
      if (!s || !ex.has(s)) {
        (it(t) ? t(_o(), r) : Array.isArray(t) ? t : t.split(`
`)).forEach(e => e && go(e, a, o));
      }
    }, []);
    return _(e, {
      ...r,
      ref: i
    });
  });
  rx = class {
    styles = new Set();
    componentIds = new Set();
    add(e, t) {
      this.styles.add(e);
      if (t) {
        this.componentIds.add(t);
      }
    }
    getStyles() {
      return this.styles;
    }
    getComponentIds() {
      return this.componentIds;
    }
    clear() {
      this.styles.clear();
      this.componentIds.clear();
    }
  };
  ix = new rx();
  ax = [`[data-framer-component-type="DeprecatedRichText"] { cursor: inherit; }`, `
[data-framer-component-type="DeprecatedRichText"] .text-styles-preset-reset {
    --framer-font-family: Inter, Inter Placeholder, sans-serif;
    --framer-font-style: normal;
    --framer-font-weight: 500;
    --framer-text-color: #000;
    --framer-font-size: 16px;
    --framer-letter-spacing: 0;
    --framer-text-transform: none;
    --framer-text-decoration: none;
    --framer-line-height: 1.2em;
    --framer-text-alignment: start;
    --framer-font-open-type-features: normal;
    --font-variation-settings: normal;
}
`, `
[data-framer-component-type="DeprecatedRichText"] p,
[data-framer-component-type="DeprecatedRichText"] div,
[data-framer-component-type="DeprecatedRichText"] h1,
[data-framer-component-type="DeprecatedRichText"] h2,
[data-framer-component-type="DeprecatedRichText"] h3,
[data-framer-component-type="DeprecatedRichText"] h4,
[data-framer-component-type="DeprecatedRichText"] h5,
[data-framer-component-type="DeprecatedRichText"] h6 {
    margin: 0;
    padding: 0;
}
`, `
[data-framer-component-type="DeprecatedRichText"] p,
[data-framer-component-type="DeprecatedRichText"] div,
[data-framer-component-type="DeprecatedRichText"] h1,
[data-framer-component-type="DeprecatedRichText"] h2,
[data-framer-component-type="DeprecatedRichText"] h3,
[data-framer-component-type="DeprecatedRichText"] h4,
[data-framer-component-type="DeprecatedRichText"] h5,
[data-framer-component-type="DeprecatedRichText"] h6,
[data-framer-component-type="DeprecatedRichText"] li,
[data-framer-component-type="DeprecatedRichText"] ol,
[data-framer-component-type="DeprecatedRichText"] ul,
[data-framer-component-type="DeprecatedRichText"] span:not([data-text-fill]) {
    font-family: var(--framer-font-family, Inter, Inter Placeholder, sans-serif);
    font-style: var(--framer-font-style, normal);
    font-weight: var(--framer-font-weight, 400);
    color: var(--framer-text-color, #000);
    font-size: var(--framer-font-size, 16px);
    letter-spacing: var(--framer-letter-spacing, 0);
    text-transform: var(--framer-text-transform, none);
    text-decoration: var(--framer-text-decoration, none);
    line-height: var(--framer-line-height, 1.2em);
    text-align: var(--framer-text-alignment, start);
}
`, `
[data-framer-component-type="DeprecatedRichText"] p:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] div:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h1:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h2:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h3:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h4:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h5:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] h6:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] ol:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] ul:not(:first-child),
[data-framer-component-type="DeprecatedRichText"] .framer-image:not(:first-child) {
    margin-top: var(--framer-paragraph-spacing, 0);
}
`, `
[data-framer-component-type="DeprecatedRichText"] span[data-text-fill] {
    display: inline-block;
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
}
`, `
[data-framer-component-type="DeprecatedRichText"] a,
[data-framer-component-type="DeprecatedRichText"] a span:not([data-text-fill]) {
    font-family: var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
    font-style: var(--framer-link-font-style, var(--framer-font-style, normal));
    font-weight: var(--framer-link-font-weight, var(--framer-font-weight, 400));
    color: var(--framer-link-text-color, var(--framer-text-color, #000));
    font-size: var(--framer-link-font-size, var(--framer-font-size, 16px));
    text-transform: var(--framer-link-text-transform, var(--framer-text-transform, none));
    text-decoration: var(--framer-link-text-decoration, var(--framer-text-decoration, none));
}
`, `
[data-framer-component-type="DeprecatedRichText"] a:hover,
[data-framer-component-type="DeprecatedRichText"] a:hover span:not([data-text-fill]) {
    font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));
    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));
    color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
    font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));
    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));
}
`, `
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current],
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current] span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
    font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)));
    font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)));
    color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
    font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)));
    text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
    text-decoration: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none)));
}
`, `
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover,
[data-framer-component-type="DeprecatedRichText"] a[data-framer-page-link-current]:hover span:not([data-text-fill]):not([data-nested-link]) {
    font-family: var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
    font-style: var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
    font-weight: var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
    color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
    font-size: var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))));
    text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
    text-decoration: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))));
}
`, `
[data-framer-component-type="DeprecatedRichText"] strong {
    font-weight: bolder;
}
`, `
[data-framer-component-type="DeprecatedRichText"] em {
    font-style: italic;
}
`, `
[data-framer-component-type="DeprecatedRichText"] .framer-image {
    display: block;
    max-width: 100%;
    height: auto;
}
`, `
[data-framer-component-type="DeprecatedRichText"] ul,
[data-framer-component-type="DeprecatedRichText"] ol {
    display: table;
    width: 100%;
    padding-left: 0;
    margin: 0;
}
`, `
[data-framer-component-type="DeprecatedRichText"] li {
    display: table-row;
    counter-increment: list-item;
    list-style: none;
}
`, `
[data-framer-component-type="DeprecatedRichText"] ol > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: counter(list-item) ".";
    white-space: nowrap;
}
`, `
[data-framer-component-type="DeprecatedRichText"] ul > li::before {
    display: table-cell;
    width: 2.25ch;
    box-sizing: border-box;
    padding-right: 0.75ch;
    content: "•";
}
`];
  ox = (e => {
    e.Padding = `--framer-input-padding`;
    e.BorderRadiusTopLeft = `--framer-input-border-radius-top-left`;
    e.BorderRadiusTopRight = `--framer-input-border-radius-top-right`;
    e.BorderRadiusBottomRight = `--framer-input-border-radius-bottom-right`;
    e.BorderRadiusBottomLeft = `--framer-input-border-radius-bottom-left`;
    e.CornerShape = `--framer-input-corner-shape`;
    e.BorderColor = `--framer-input-border-color`;
    e.BorderTopWidth = `--framer-input-border-top-width`;
    e.BorderRightWidth = `--framer-input-border-right-width`;
    e.BorderBottomWidth = `--framer-input-border-bottom-width`;
    e.BorderLeftWidth = `--framer-input-border-left-width`;
    e.BorderStyle = `--framer-input-border-style`;
    e.Background = `--framer-input-background`;
    e.FontFamily = `--framer-input-font-family`;
    e.FontWeight = `--framer-input-font-weight`;
    e.FontSize = `--framer-input-font-size`;
    e.FontColor = `--framer-input-font-color`;
    e.FontStyle = `--framer-input-font-style`;
    e.FontLetterSpacing = `--framer-input-font-letter-spacing`;
    e.FontTextAlignment = `--framer-input-font-text-alignment`;
    e.FontLineHeight = `--framer-input-font-line-height`;
    e.FontOpenType = `--framer-input-font-open-type-features`;
    e.FontVariationAxes = `--framer-input-font-variation-axes`;
    e.PlaceholderColor = `--framer-input-placeholder-color`;
    e.BoxShadow = `--framer-input-box-shadow`;
    e.FocusedBorderColor = `--framer-input-focused-border-color`;
    e.FocusedBorderWidth = `--framer-input-focused-border-width`;
    e.FocusedBorderStyle = `--framer-input-focused-border-style`;
    e.FocusedBackground = `--framer-input-focused-background`;
    e.FocusedBoxShadow = `--framer-input-focused-box-shadow`;
    e.FocusedTransition = `--framer-input-focused-transition`;
    e.BooleanCheckedBackground = `--framer-input-boolean-checked-background`;
    e.BooleanCheckedBorderColor = `--framer-input-boolean-checked-border-color`;
    e.BooleanCheckedBorderWidth = `--framer-input-boolean-checked-border-width`;
    e.BooleanCheckedBorderStyle = `--framer-input-boolean-checked-border-style`;
    e.BooleanCheckedBoxShadow = `--framer-input-boolean-checked-box-shadow`;
    e.BooleanCheckedTransition = `--framer-input-boolean-checked-transition`;
    e.InvalidTextColor = `--framer-input-invalid-text-color`;
    e.IconBackgroundImage = `--framer-input-icon-image`;
    e.IconMaskImage = `--framer-input-icon-mask-image`;
    e.IconColor = `--framer-input-icon-color`;
    e.IconContent = `--framer-input-icon-content`;
    e.WrapperHeight = `--framer-input-wrapper-height`;
    return e;
  })(ox || {});
  X = ox;
  sx = `framer-form-input`;
  cx = `framer-form-input-wrapper`;
  lx = `framer-form-input-empty`;
  ux = `framer-form-input-forced-focus`;
  Z = (() => {
    function e(e, t) {
      let n = ` `;
      for (let e in t) {
        let r = t[e];
        V(r !== undefined, "Encountered `undefined` in CSSDeclaration");
        n += `${e.replace(/([A-Z])/gu, `-$1`).toLowerCase()}: ${vo(r)}; `;
      }
      return `${e} {${n}}`;
    }
    e.variable = (...e) => {
      let t = e[e.length - 1];
      V(t !== undefined, "Zero variables passed to `css.variable`");
      let n = t.startsWith(`--`) ? `var(${t})` : t;
      for (let t = e.length - 2; t >= 0; t--) {
        n = `var(${e[t]}, ${n})`;
      }
      return n;
    };
    return e;
  })();
  dx = [Z(`.${sx}`, {
    padding: Z.variable(X.Padding),
    background: `transparent`,
    fontFamily: Z.variable(X.FontFamily),
    fontWeight: Z.variable(X.FontWeight),
    fontSize: Z.variable(X.FontSize),
    fontStyle: Z.variable(X.FontStyle),
    color: Z.variable(X.FontColor),
    fontFeatureSettings: Z.variable(X.FontOpenType),
    fontVariationSettings: Z.variable(X.FontVariationAxes),
    border: `none`,
    textOverflow: `ellipsis`,
    whiteSpace: `nowrap`,
    overflow: `hidden`,
    width: `100%`,
    height: Z.variable(X.WrapperHeight, `100%`),
    letterSpacing: Z.variable(X.FontLetterSpacing),
    textAlign: Z.variable(X.FontTextAlignment),
    lineHeight: Z.variable(X.FontLineHeight)
  }), Z(`.${sx}:focus-visible`, {
    outline: `none`
  })];
  fx = [Z(`.${cx}`, {
    overflow: `hidden`
  })];
  px = `var(${X.BorderTopWidth}) var(${X.BorderRightWidth}) var(${X.BorderBottomWidth}) var(${X.BorderLeftWidth})`;
  mx = [`.${cx}:after {
        content: "";
        pointer-events: none;
        box-sizing: border-box;
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        border-top-left-radius: var(${X.BorderRadiusTopLeft});
        border-top-right-radius: var(${X.BorderRadiusTopRight});
        border-bottom-right-radius: var(${X.BorderRadiusBottomRight});
        border-bottom-left-radius: var(${X.BorderRadiusBottomLeft});
        corner-shape: var(${X.CornerShape});
        border-color: var(${X.BorderColor});
        border-top-width: var(${X.BorderTopWidth});
        border-right-width: var(${X.BorderRightWidth});
        border-bottom-width: var(${X.BorderBottomWidth});
        border-left-width: var(${X.BorderLeftWidth});
        border-style: var(${X.BorderStyle});
        transition: var(${X.FocusedTransition});
        transition-property: border-color, border-width, border-style, border-top-left-radius, border-top-right-radius, border-bottom-right-radius, border-bottom-left-radius, corner-shape;
    }`];
  hx = `customError`;
  gx = `valid`;
  _x = 10;
  vx = 8;
  yx = 16;
  bx = {
    backgroundRepeat: `no-repeat`,
    backgroundSize: `${yx}px`,
    maskRepeat: `no-repeat`,
    maskSize: `${yx}px`,
    backgroundColor: Z.variable(X.IconColor)
  };
  xx = {
    content: ``,
    display: `block`,
    position: `absolute`,
    right: 0,
    top: 0,
    bottom: 0,
    width: `${yx}px`,
    boxSizing: `content-box`,
    padding: Z.variable(X.Padding),
    border: `none`,
    pointerEvents: `none`,
    ...bx
  };
  Sx = `--list-style-type`;
  Cx = `--max-list-digits`;
  wx = [1, 2, 3, 8, 18, 28, 38, 88, 188, 288, 388, 888];
  Tx = {
    display: `flex`,
    flexDirection: `column`,
    justifyContent: `flex-start`
  };
  Ex = {
    display: `inline-block`
  };
  Dx = {
    display: `block`
  };
  Ox = [`
        [data-framer-component-type="RichTextContainer"] {
            display: ${Tx.display};
            flex-direction: ${Tx.flexDirection};
            justify-content: ${Tx.justifyContent};
            outline: none;
            flex-shrink: 0;
        }
    `, `
        p.framer-text,
        div.framer-text,
        figure.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        ol.framer-text,
        ul.framer-text {
            margin: 0;
            padding: 0;
        }
    `, `
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text,
        mark.framer-text,
        span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)));
            font-style: var(--framer-font-style-preview, var(--framer-blockquote-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-font-weight-preview, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-text-color, #000));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            text-transform: var(--framer-blockquote-text-transform, var(--framer-text-transform, none));
            text-decoration-line: var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial));
            text-decoration-style: var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial));
            text-decoration-color: var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial));
            text-decoration-thickness: var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial));
            text-decoration-skip-ink: var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial));
            text-underline-offset: var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
            text-align: var(--framer-blockquote-text-alignment, var(--framer-text-alignment, start));
            -webkit-text-stroke-width: var(--framer-text-stroke-width, initial);
            -webkit-text-stroke-color: var(--framer-text-stroke-color, initial);
            -moz-font-feature-settings: var(--framer-font-open-type-features, initial);
            -webkit-font-feature-settings: var(--framer-font-open-type-features, initial);
            font-feature-settings: var(--framer-font-open-type-features, initial);
            font-variation-settings: var(--framer-font-variation-axes-preview, var(--framer-font-variation-axes, normal));
            text-wrap: var(--framer-text-wrap-override, var(--framer-text-wrap));
        }
    `, `
        mark.framer-text,
        p.framer-text,
        div.framer-text,
        h1.framer-text,
        h2.framer-text,
        h3.framer-text,
        h4.framer-text,
        h5.framer-text,
        h6.framer-text,
        li.framer-text,
        ol.framer-text,
        ul.framer-text {
            background-color: var(--framer-blockquote-text-background-color, var(--framer-text-background-color, initial));
            border-radius: var(--framer-blockquote-text-background-radius, var(--framer-text-background-radius, initial));
            corner-shape: var(--framer-blockquote-text-background-corner-shape, var(--framer-text-background-corner-shape, initial));
            padding: var(--framer-blockquote-text-background-padding, var(--framer-text-background-padding, initial));
        }
    `, `
        @supports not (color: color(display-p3 1 1 1)) {
            p.framer-text,
            div.framer-text,
            h1.framer-text,
            h2.framer-text,
            h3.framer-text,
            h4.framer-text,
            h5.framer-text,
            h6.framer-text,
            li.framer-text,
            ol.framer-text,
            ul.framer-text,
            span.framer-text:not([data-text-fill]) {
                color: ${Do([`--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                -webkit-text-stroke-color: ${Do([`--framer-text-stroke-color`], `initial`)};
            }

            mark.framer-text {
                background-color: ${Do([`--framer-blockquote-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `, `
        .framer-fit-text .framer-text {
            white-space: nowrap;
            white-space-collapse: preserve;
        }
    `, `
        strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold, var(--framer-font-family-bold));
            font-style: var(--framer-blockquote-font-style-bold, var(--framer-font-style-bold));
            font-weight: var(--framer-blockquote-font-weight-bold, var(--framer-font-weight-bold, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold, var(--framer-font-variation-axes-bold));
        }
    `, `
        em.framer-text {
            font-family: var(--framer-blockquote-font-family-italic, var(--framer-font-family-italic));
            font-style: var(--framer-blockquote-font-style-italic, var(--framer-font-style-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-italic, var(--framer-font-weight-italic));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-italic, var(--framer-font-variation-axes-italic));
        }
    `, `
        em.framer-text > strong.framer-text {
            font-family: var(--framer-blockquote-font-family-bold-italic, var(--framer-font-family-bold-italic));
            font-style: var(--framer-blockquote-font-style-bold-italic, var(--framer-font-style-bold-italic, italic));
            font-weight: var(--framer-blockquote-font-weight-bold-italic, var(--framer-font-weight-bold-italic, bolder));
            font-variation-settings: var(--framer-blockquote-font-variation-axes-bold-italic, var(--framer-font-variation-axes-bold-italic));
        }
    `, `
        p.framer-text:not(:first-child),
        div.framer-text:not(:first-child),
        h1.framer-text:not(:first-child),
        h2.framer-text:not(:first-child),
        h3.framer-text:not(:first-child),
        h4.framer-text:not(:first-child),
        h5.framer-text:not(:first-child),
        h6.framer-text:not(:first-child),
        ol.framer-text:not(:first-child),
        ul.framer-text:not(:first-child),
        blockquote.framer-text:not(:first-child),
        table.framer-text:not(:first-child),
        figure.framer-text:not(:first-child),
        .framer-image.framer-text:not(:first-child) {
            margin-top: var(--framer-blockquote-paragraph-spacing, var(--framer-paragraph-spacing, 0));
        }
    `, `
        li.framer-text > ul.framer-text:nth-child(2),
        li.framer-text > ol.framer-text:nth-child(2) {
            margin-top: 0;
        }
    `, `
        .framer-text[data-text-fill] {
            display: ${Ex.display};
            background-clip: text;
            -webkit-background-clip: text;
            /* make this a transparent color if you want to visualise the clipping  */
            -webkit-text-fill-color: transparent;
            padding: max(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / 2));
            margin: min(0em, calc(calc(1.3em - var(--framer-blockquote-line-height, var(--framer-line-height, 1.3em))) / -2));
        }
    `, `
        code.framer-text,
        code.framer-text span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
            font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
            color: var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            letter-spacing: var(--framer-blockquote-letter-spacing, var(--framer-letter-spacing, 0));
            line-height: var(--framer-blockquote-line-height, var(--framer-line-height, 1.2em));
        }
    `, `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text,
            code.framer-text span.framer-text:not([data-text-fill]) {
                color: ${Do([`--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
            }
        }
    `, `
        blockquote.framer-text {
            margin-block-start: initial;
            margin-block-end: initial;
            margin-inline-start: initial;
            margin-inline-end: initial;
            unicode-bidi: initial;
        }
    `, `
        a.framer-text,
        a.framer-text span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link],
        span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            /* Ensure the color is inherited from the link style rather than the parent text for nested spans */
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none)));
            /* Cursor inherit to overwrite the user agent stylesheet on rich text links. */
            cursor: var(--framer-custom-cursors, pointer);
            /* Don't inherit background styles from any parent text style. */
            background-color: initial;
            border-radius: var(--framer-link-text-background-radius, initial);
            corner-shape: var(--framer-link-text-background-corner-shape, initial);
            padding: var(--framer-link-text-background-padding, initial);
        }
    `, `
        a.framer-text,
        span.framer-text[data-nested-link] {
            color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            /* Don't inherit background styles from any parent text style. */
            background-color: var(--framer-link-text-background-color, initial);
        }
    `, `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text,
            span.framer-text[data-nested-link] {
                color: ${Do([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Do([`--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${Do([`--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `, `
    code.framer-text a.framer-text,
    code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
    code.framer-text span.framer-text[data-nested-link],
    code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
        font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
        font-style: var(--framer-blockquote-font-style, var(--framer-code-font-style, var(--framer-font-style, normal)));
        font-weight: var(--framer-blockquote-font-weight, var(--framer-code-font-weight, var(--framer-font-weight, 400)));
        color: inherit;
        font-size: calc(var(--framer-blockquote-font-size, var(--framer-font-size, 16px)) * var(--framer-font-size-scale, 1));
    }
`, `
    code.framer-text a.framer-text,
    code.framer-text span.framer-text[data-nested-link] {
        color: var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
    }
`, `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text,
        code.framer-text a.framer-text span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-nested-link],
        code.framer-text span.framer-text[data-nested-link] span.framer-text:not([data-text-fill]) {
            color: ${Do([`--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
`, `
        a.framer-text:hover,
        a.framer-text:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-nested-link]:hover,
        span.framer-text[data-nested-link]:hover span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-blockquote-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-blockquote-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-blockquote-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-blockquote-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-blockquote-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-text-background-radius, var(--framer-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-text-background-corner-shape, var(--framer-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-text-background-padding, var(--framer-text-background-padding, initial)));
        }
    `, `
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-blockquote-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-blockquote-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-blockquote-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-blockquote-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-blockquote-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-blockquote-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `, `
    @supports not (color: color(display-p3 1 1 1)) {
        a.framer-text:hover,
        span.framer-text[data-nested-link]:hover {
            color: ${Do([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-text-color`], `#000`)};
            background-color: ${Do([`--framer-link-hover-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            text-decoration-color: ${Do([`--framer-link-hover-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
        }
    }
    `, `
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-blockquote-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `, `
    @supports not (color: color(display-p3 1 1 1)) {
        code.framer-text a.framer-text:hover,
        code.framer-text span.framer-text[data-nested-link]:hover {
            color: ${Do([`--framer-link-hover-text-color`, `--framer-link-text-color`, `--framer-blockquote-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
        }
    }
   `, `
        a.framer-text[data-framer-page-link-current],
        a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-font-family-preview, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif))));
            font-style: var(--framer-font-style-preview, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400))));
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none)));
            border-radius: var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial));
            corner-shape: var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial));
            padding: var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial));
        }
    `, `
        a.framer-text[data-framer-page-link-current],
        span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000)));
            text-decoration-line: var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial)));
            text-decoration-style: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial)));
            text-decoration-color: var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial)));
            text-decoration-thickness: var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial)));
            text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial)));
            text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial)));
            background-color: var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, var(--framer-text-background-color, initial)));
        }
    `, `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current],
            span.framer-text[data-framer-page-link-current]{
                color: ${Do([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Do([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
                text-decoration-color: ${Do([`--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `, `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
        code.framer-text span.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
            font-family: var(--framer-code-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif));
            font-style: var(--framer-code-font-style, var(--framer-font-style, normal));
            font-weight: var(--framer-code-font-weight, var(--framer-font-weight, 400));
            color: inherit;
            font-size: calc(var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px))) * var(--framer-font-size-scale, 1));
        }
    `, `
        code.framer-text a.framer-text[data-framer-page-link-current],
        code.framer-text span.framer-text[data-framer-page-link-current] {
            color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000))));
        }
    `, `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current],
            code.framer-text a.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current],
            code.framer-text span.framer-text[data-framer-page-link-current] span.framer-text:not([data-text-fill]) {
                color: ${Do([`--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Do([`--framer-link-current-text-background-color`, `--framer-link-text-background-color`, `--framer-text-background-color`], `initial`)};
            }
        }
    `, `
        a.framer-text[data-framer-page-link-current]:hover,
        a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
        span.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
            color: inherit;
            font-family: var(--framer-font-family-preview, var(--framer-link-hover-font-family, var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family, Inter, Inter Placeholder, sans-serif)))));
            font-style: var(--framer-font-style-preview, var(--framer-link-hover-font-style, var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style, normal)))));
            font-weight: var(--framer-font-weight-preview, var(--framer-link-hover-font-weight, var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight, 400)))));
            font-size: calc(var(--framer-link-hover-font-size, var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size, 16px)))) * var(--framer-font-size-scale, 1));
            text-transform: var(--framer-link-hover-text-transform, var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform, none))));
            border-radius: var(--framer-link-hover-text-background-radius, var(--framer-link-current-text-background-radius, var(--framer-link-text-background-radius, initial)));
            corner-shape: var(--framer-link-hover-text-background-corner-shape, var(--framer-link-current-text-background-corner-shape, var(--framer-link-text-background-corner-shape, initial)));
            padding: var(--framer-link-hover-text-background-padding, var(--framer-link-current-text-background-padding, var(--framer-link-text-background-padding, initial)));
        }
    `, `
        a.framer-text[data-framer-page-link-current]:hover,
        span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color, #000))));
            text-decoration-line: var(--framer-link-hover-text-decoration, var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, initial))));
            text-decoration-style: var(--framer-link-hover-text-decoration-style, var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, initial))));
            text-decoration-color: var(--framer-link-hover-text-decoration-color, var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, initial))));
            text-decoration-thickness: var(--framer-link-hover-text-decoration-thickness, var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, initial))));
            text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink, initial))));
            text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset, initial))));
            background-color: var(--framer-link-hover-text-background-color, var(--framer-link-current-text-background-color, var(--framer-link-text-background-color, initial)));
        }
    `, `
        @supports not (color: color(display-p3 1 1 1)) {
            a.framer-text[data-framer-page-link-current]:hover,
            span.framer-text[data-framer-page-link-current]:hover {
                color: ${Do([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Do([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
                text-decoration-color: ${Do([`--framer-link-hover-text-decoration-color`, `--framer-link-current-text-decoration-color`, `--framer-link-text-decoration-color`, `--framer-text-decoration-color`], `currentcolor`)};
            }
        }
    `, `
        code.framer-text a.framer-text[data-framer-page-link-current]:hover,
        code.framer-text span.framer-text[data-framer-page-link-current]:hover {
            color: var(--framer-link-hover-text-color, var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-code-text-color, var(--framer-text-color, #000)))));
        }
    `, `
        @supports not (color: color(display-p3 1 1 1)) {
            code.framer-text a.framer-text[data-framer-page-link-current]:hover,
            code.framer-text a.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]),
            code.framer-text span.framer-text[data-framer-page-link-current]:hover,
            code.framer-text span.framer-text[data-framer-page-link-current]:hover span.framer-text:not([data-text-fill]) {
                color: ${Do([`--framer-link-hover-text-color`, `--framer-link-current-text-color`, `--framer-link-text-color`, `--framer-code-text-color`, `--framer-text-color`], `#000`)};
                background-color: ${Do([`--framer-link-hover-text-background-color`, `--framer-link-current-text-background-color`, `--framer-link-text-background-color`], `initial`)};
            }
        }
    `, `
        .framer-image.framer-text {
            display: ${Dx.display};
            max-width: 100%;
            height: auto;
        }
    `, `
        .text-styles-preset-reset.framer-text {
            --framer-font-family: Inter, Inter Placeholder, sans-serif;
            --framer-font-style: normal;
            --framer-font-weight: 500;
            --framer-text-color: #000;
            --framer-font-size: 16px;
            --framer-letter-spacing: 0;
            --framer-text-transform: none;
            --framer-text-decoration: none;
            --framer-text-decoration-style: none;
            --framer-text-decoration-color: none;
            --framer-text-decoration-thickness: none;
            --framer-text-decoration-skip-ink: none;
            --framer-text-decoration-offset: none;
            --framer-line-height: 1.2em;
            --framer-text-alignment: start;
            --framer-font-open-type-features: normal;
            --framer-text-background-color: initial;
            --framer-text-background-radius: initial;
            --framer-text-background-corner-shape: initial;
            --framer-text-background-padding: initial;
        }
    `, `
        ol.framer-text {
            --list-style-type: decimal;
        }
    `, `
        ul.framer-text,
        ol.framer-text {
            padding-inline-start: 0;
            position: relative;
        }
    `, `
        li.framer-text {
            counter-increment: list-item;
            list-style: none;
            padding-inline-start: 2ch;
        }
    `, `
        ol.framer-text > li.framer-text {
            padding-inline-start: calc(calc(var(${Cx}, 1) + 1) * 1ch);
        }
    `, `
        ol.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: counter(list-item, var(--list-style-type)) ".";
            font-variant-numeric: tabular-nums;
        }
    `, `
        ul.framer-text > li.framer-text::before {
            position: absolute;
            inset-inline-start: 0;
            content: "•";
        }
    `, `
        .framer-table-wrapper {
            overflow-x: auto;
        }
    `, `
        table.framer-text,
        .framer-table-wrapper table.framer-text {
            border-collapse: separate;
            border-spacing: 0;
            table-layout: auto;
            word-break: normal;
            width: 100%;
        }
    `, `
        td.framer-text,
        th.framer-text {
            min-width: 16ch;
            overflow-wrap: anywhere;
            vertical-align: top;
        }
    `, `
        ${Oo(`.framer-text-module[data-width="fill"]`, `:first-child`)} {
            width: 100% !important;
        }
    `];
  kx = `--text-truncation-display-inline-for-safari-16`;
  Ax = `--text-truncation-display-none-for-safari-16`;
  jx = `--text-truncation-line-break-for-safari-16`;
  Mx = [`div.framer-text`, `p.framer-text`, `h1.framer-text`, `h2.framer-text`, `h3.framer-text`, `h4.framer-text`, `h5.framer-text`, `h6.framer-text`, `ol.framer-text`, `ul.framer-text`, `li.framer-text`, `blockquote.framer-text`, `.framer-text.framer-image`];
  Nx = `(background: -webkit-named-image(i))`;
  Px = `(contain-intrinsic-size: inherit)`;
  Fx = [`@supports ${Nx} and (not ${Px}) {
        /* Render block-like elements inline when text is truncated, otherwise default to user agent (revert)  */
        ${Mx.join(`, `)} { display: var(${kx}, revert) }

        /* Add a line break after each block-like element that we render inline, to resemble the block-like behavior */
        ${Mx.map(e => `${e}::after`).join(`, `)} { content: var(${jx}); white-space: pre; }

        /* Don't render modules (e.g. videos, code-blocks), or tables when text is truncated, because often these can't be truncated and their children might be block elements */
        .framer-text.framer-text-module,
        .framer-text.framer-table-wrapper { display: var(${Ax}, revert) }

        /* Render text-fill elements inline when text is truncated, otherwise default to their default value (e.g. inline-block) */
        p.framer-text[data-text-fill] { display: var(${kx}, ${Ex.display}) }
    }`];
  Ix = `--framer-will-change-override`;
  Lx = `--framer-will-change-effect-override`;
  Rx = `--framer-will-change-filter-override`;
  zx = `--overflow-clip-fallback`;
  Bx = `--one-if-corner-shape-supported`;
  Vx = e => {
    let t = [`[data-framer-component-type="Text"] { cursor: inherit; }`, `[data-framer-component-text-autosized] * { white-space: pre; }`, `
[data-framer-component-type="Text"] > * {
    text-align: var(--framer-text-alignment, start);
}`, `
[data-framer-component-type="Text"] span span,
[data-framer-component-type="Text"] p span,
[data-framer-component-type="Text"] h1 span,
[data-framer-component-type="Text"] h2 span,
[data-framer-component-type="Text"] h3 span,
[data-framer-component-type="Text"] h4 span,
[data-framer-component-type="Text"] h5 span,
[data-framer-component-type="Text"] h6 span {
    display: block;
}`, `
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span {
    display: unset;
}`, `
[data-framer-component-type="Text"] div div span,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span,
[data-framer-component-type="Text"] a {
    font-family: var(--font-family);
    font-style: var(--font-style);
    font-weight: min(calc(var(--framer-font-weight-increase, 0) + var(--font-weight, 400)), 900);
    color: var(--text-color);
    letter-spacing: var(--letter-spacing);
    font-size: var(--font-size);
    text-transform: var(--text-transform);
    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);
    --text-underline-offset: var(--framer-text-decoration-offset);
    line-height: var(--line-height);
}`, `
[data-framer-component-type="Text"] div div span,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] span span span,
[data-framer-component-type="Text"] p span span,
[data-framer-component-type="Text"] h1 span span,
[data-framer-component-type="Text"] h2 span span,
[data-framer-component-type="Text"] h3 span span,
[data-framer-component-type="Text"] h4 span span,
[data-framer-component-type="Text"] h5 span span,
[data-framer-component-type="Text"] h6 span span,
[data-framer-component-type="Text"] a {
    --font-family: var(--framer-font-family);
    --font-style: var(--framer-font-style);
    --font-weight: var(--framer-font-weight);
    --text-color: var(--framer-text-color);
    --letter-spacing: var(--framer-letter-spacing);
    --font-size: var(--framer-font-size);
    --text-transform: var(--framer-text-transform);
    --text-decoration: var(--framer-text-decoration-style, solid) var(--framer-text-decoration, none) var(--framer-text-decoration-color, currentcolor) var(--framer-text-decoration-thickness, auto);
    --text-decoration-skip-ink: var(--framer-text-decoration-skip-ink);
    --text-underline-offset: var(--framer-text-decoration-offset);
    --line-height: var(--framer-line-height);
}`, `
[data-framer-component-type="Text"] a,
[data-framer-component-type="Text"] a div span,
[data-framer-component-type="Text"] a span span span,
[data-framer-component-type="Text"] a p span span,
[data-framer-component-type="Text"] a h1 span span,
[data-framer-component-type="Text"] a h2 span span,
[data-framer-component-type="Text"] a h3 span span,
[data-framer-component-type="Text"] a h4 span span,
[data-framer-component-type="Text"] a h5 span span,
[data-framer-component-type="Text"] a h6 span span {
    --font-family: var(--framer-link-font-family, var(--framer-font-family));
    --font-style: var(--framer-link-font-style, var(--framer-font-style));
    --font-weight: var(--framer-link-font-weight, var(--framer-font-weight));
    --text-color: var(--framer-link-text-color, var(--framer-text-color));
    --font-size: var(--framer-link-font-size, var(--framer-font-size));
    --text-transform: var(--framer-link-text-transform, var(--framer-text-transform));
    --text-decoration: var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid)) var(--framer-link-text-decoration, var(--framer-text-decoration, none)) var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor)) var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto));
    --text-decoration-skip-ink: var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink));
    --text-underline-offset: var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset));
}`, `
[data-framer-component-type="Text"] a:hover,
[data-framer-component-type="Text"] a div span:hover,
[data-framer-component-type="Text"] a span span span:hover,
[data-framer-component-type="Text"] a p span span:hover,
[data-framer-component-type="Text"] a h1 span span:hover,
[data-framer-component-type="Text"] a h2 span span:hover,
[data-framer-component-type="Text"] a h3 span span:hover,
[data-framer-component-type="Text"] a h4 span span:hover,
[data-framer-component-type="Text"] a h5 span span:hover,
[data-framer-component-type="Text"] a h6 span span:hover {
    --font-family: var(--framer-link-hover-font-family, var(--framer-link-font-family, var(--framer-font-family)));
    --font-style: var(--framer-link-hover-font-style, var(--framer-link-font-style, var(--framer-font-style)));
    --font-weight: var(--framer-link-hover-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));
    --text-color: var(--framer-link-hover-text-color, var(--framer-link-text-color, var(--framer-text-color)));
    --font-size: var(--framer-link-hover-font-size, var(--framer-link-font-size, var(--framer-font-size)));
    --text-transform: var(--framer-link-hover-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));
    --text-decoration: var(--framer-link-hover-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-hover-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-hover-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-hover-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--framer-link-hover-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));
    --text-underline-offset: var(--framer-link-hover-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));
}`, `
[data-framer-component-type="Text"].isCurrent a,
[data-framer-component-type="Text"].isCurrent a div span,
[data-framer-component-type="Text"].isCurrent a span span span,
[data-framer-component-type="Text"].isCurrent a p span span,
[data-framer-component-type="Text"].isCurrent a h1 span span,
[data-framer-component-type="Text"].isCurrent a h2 span span,
[data-framer-component-type="Text"].isCurrent a h3 span span,
[data-framer-component-type="Text"].isCurrent a h4 span span,
[data-framer-component-type="Text"].isCurrent a h5 span span,
[data-framer-component-type="Text"].isCurrent a h6 span span {
    --font-family: var(--framer-link-current-font-family, var(--framer-link-font-family, var(--framer-font-family)));
    --font-style: var(--framer-link-current-font-style, var(--framer-link-font-style, var(--framer-font-style)));
    --font-weight: var(--framer-link-current-font-weight, var(--framer-link-font-weight, var(--framer-font-weight)));
    --text-color: var(--framer-link-current-text-color, var(--framer-link-text-color, var(--framer-text-color)));
    --font-size: var(--framer-link-current-font-size, var(--framer-link-font-size, var(--framer-font-size)));
    --text-transform: var(--framer-link-current-text-transform, var(--framer-link-text-transform, var(--framer-text-transform)));
    --text-decoration: var(--framer-link-current-text-decoration-style, var(--framer-link-text-decoration-style, var(--framer-text-decoration-style, solid))) var(--framer-link-current-text-decoration, var(--framer-link-text-decoration, var(--framer-text-decoration, none))) var(--framer-link-current-text-decoration-color, var(--framer-link-text-decoration-color, var(--framer-text-decoration-color, currentcolor))) var(--framer-link-current-text-decoration-thickness, var(--framer-link-text-decoration-thickness, var(--framer-text-decoration-thickness, auto)));
    --text-decoration-skip-ink: var(--framer-link-current-text-decoration-skip-ink, var(--framer-link-text-decoration-skip-ink, var(--framer-text-decoration-skip-ink)));
    --text-underline-offset: var(--framer-link-current-text-decoration-offset, var(--framer-link-text-decoration-offset, var(--framer-text-decoration-offset)));
}`];
    let n = [`[data-framer-component-type="Scroll"]::-webkit-scrollbar { display: none; }`, `[data-framer-component-type="ScrollContentWrapper"] > * { position: relative; }`];
    let r = [`[data-framer-component-type="NativeScroll"] { -webkit-overflow-scrolling: touch; }`, `[data-framer-component-type="NativeScroll"] > * { position: relative; }`, `[data-framer-component-type="NativeScroll"].direction-both { overflow-x: auto; overflow-y: auto; }`, `[data-framer-component-type="NativeScroll"].direction-vertical { overflow-x: hidden; overflow-y: auto; }`, `[data-framer-component-type="NativeScroll"].direction-horizontal { overflow-x: auto; overflow-y: hidden; }`, `[data-framer-component-type="NativeScroll"].direction-vertical > * { width: 100% !important; }`, `[data-framer-component-type="NativeScroll"].direction-horizontal > * { height: 100% !important; }`, `[data-framer-component-type="NativeScroll"].scrollbar-hidden::-webkit-scrollbar { display: none; }`];
    let i = [`[data-framer-cursor="pointer"] { cursor: pointer; }`, `[data-framer-cursor="grab"] { cursor: grab; }`, `[data-framer-cursor="grab"]:active { cursor: grabbing; }`];
    let a = [`[data-framer-component-type="Frame"] *, [data-framer-component-type="Stack"] * { pointer-events: auto; }`, `[data-framer-generated] * { pointer-events: unset }`];
    let o = [`[data-hide-scrollbars="true"]::-webkit-scrollbar { width: 0px; height: 0px; }`, `[data-hide-scrollbars="true"]::-webkit-scrollbar-thumb { background: transparent; }`, `[data-hide-scrollbars="true"] { scrollbar-width: none; }`];
    let s = `(background: -webkit-named-image(i))`;
    let c = e => e ? [`body { ${Ix}: none; }`, `@supports ${s} and (not (grid-template-rows: subgrid)) { body { ${Ix}: transform; } }`] : [`body { ${Ix}: none; ${Lx}: none; }`];
    let l = e => e ? [`body { ${Rx}: none; }`, `@supports ${s} and (not (position-area: top right)) { body { ${Rx}: filter; } }`] : [`body { ${Rx}: none; }`];
    let u = e => e ? a : [];
    let d = `@supports (not (overflow: clip)) {
        :root { ${zx}: hidden; }
    }`;
    let f = `@supports (corner-shape: superellipse(2)) { :root { ${Bx}: 1 } }`;
    return [...c(e), ...l(e), `[data-framer-component-type] { position: absolute; }`, ...t, ...Ox, ...ax, `
[data-framer-component-type="Stack"]:not([data-framer-generated]) > *,
[data-framer-component-type="Stack"]:not([data-framer-generated]) > [data-framer-component-type] {
    position: relative;
}`, `
NavigationContainer
[data-framer-component-type="NavigationContainer"] > *,
[data-framer-component-type="NavigationContainer"] > [data-framer-component-type] {
    position: relative;
}`, ...n, ...r, `[data-framer-component-type="PageContentWrapper"] > *, [data-framer-component-type="PageContentWrapper"] > [data-framer-component-type] { position: relative; }`, `[data-framer-component-type="DeviceComponent"].no-device > * { width: 100% !important; height: 100% !important; }`, `[data-is-present="false"], [data-is-present="false"] * { pointer-events: none !important; }`, ...i, ...u(e), `.svgContainer svg { display: block; }`, `[data-reset="button"] {
        border-width: 0;
        padding: 0;
        background: none;
}`, ...o, d, `.framer-lightbox-container { opacity: 1 !important; pointer-events: auto !important; }`, ...Fx, f];
  };
  Hx = ho(() => Vx(false));
  Ux = ho(() => Vx(true));
  Wx = `optional`;
  Gx = e => e;
  Kx = /^(?:children|dangerouslySetInnerHTML|key|ref|autoFocus|defaultValue|defaultChecked|innerHTML|suppressContentEditableWarning|suppressHydrationWarning|valueLink|abbr|accept|acceptCharset|accessKey|action|allow|allowUserMedia|allowPaymentRequest|allowFullScreen|allowTransparency|alt|async|autoComplete|autoPlay|capture|cellPadding|cellSpacing|challenge|charSet|checked|cite|classID|className|cols|colSpan|content|contentEditable|contextMenu|controls|controlsList|coords|crossOrigin|data|dateTime|decoding|default|defer|dir|disabled|disablePictureInPicture|download|draggable|encType|enterKeyHint|form|formAction|formEncType|formMethod|formNoValidate|formTarget|frameBorder|headers|height|hidden|high|href|hrefLang|htmlFor|httpEquiv|id|inputMode|integrity|is|keyParams|keyType|kind|label|lang|list|loading|loop|low|marginHeight|marginWidth|max|maxLength|media|mediaGroup|method|min|minLength|multiple|muted|name|nonce|noValidate|open|optimum|pattern|placeholder|playsInline|poster|preload|profile|radioGroup|readOnly|referrerPolicy|rel|required|reversed|role|rows|rowSpan|sandbox|scope|scoped|scrolling|seamless|selected|shape|size|sizes|slot|span|spellCheck|src|srcDoc|srcLang|srcSet|start|step|style|summary|tabIndex|target|title|translate|type|useMap|value|width|wmode|wrap|about|datatype|inlist|prefix|property|resource|typeof|vocab|autoCapitalize|autoCorrect|autoSave|color|incremental|fallback|inert|itemProp|itemScope|itemType|itemID|itemRef|on|option|results|security|unselectable|accentHeight|accumulate|additive|alignmentBaseline|allowReorder|alphabetic|amplitude|arabicForm|ascent|attributeName|attributeType|autoReverse|azimuth|baseFrequency|baselineShift|baseProfile|bbox|begin|bias|by|calcMode|capHeight|clip|clipPathUnits|clipPath|clipRule|colorInterpolation|colorInterpolationFilters|colorProfile|colorRendering|contentScriptType|contentStyleType|cursor|cx|cy|[dkrxyz]|decelerate|descent|diffuseConstant|direction|display|divisor|dominantBaseline|dur|dx|dy|edgeMode|elevation|enableBackground|end|exponent|externalResourcesRequired|fill|fillOpacity|fillRule|filter|filterRes|filterUnits|floodColor|floodOpacity|focusable|fontFamily|fontSize|fontSizeAdjust|fontStretch|fontStyle|fontVariant|fontWeight|format|from|fr|fx|fy|g1|g2|glyphName|glyphOrientationHorizontal|glyphOrientationVertical|glyphRef|gradientTransform|gradientUnits|hanging|horizAdvX|horizOriginX|ideographic|imageRendering|in|in2|intercept|k1|k2|k3|k4|kernelMatrix|kernelUnitLength|kerning|keyPoints|keySplines|keyTimes|lengthAdjust|letterSpacing|lightingColor|limitingConeAngle|local|markerEnd|markerMid|markerStart|markerHeight|markerUnits|markerWidth|mask|maskContentUnits|maskUnits|mathematical|mode|numOctaves|offset|opacity|operator|order|orient|orientation|origin|overflow|overlinePosition|overlineThickness|panose1|paintOrder|pathLength|patternContentUnits|patternTransform|patternUnits|pointerEvents|points|pointsAtX|pointsAtY|pointsAtZ|preserveAlpha|preserveAspectRatio|primitiveUnits|radius|refX|refY|renderingIntent|repeatCount|repeatDur|requiredExtensions|requiredFeatures|restart|result|rotate|rx|ry|scale|seed|shapeRendering|slope|spacing|specularConstant|specularExponent|speed|spreadMethod|startOffset|stdDeviation|stemh|stemv|stitchTiles|stopColor|stopOpacity|strikethroughPosition|strikethroughThickness|string|stroke|strokeDasharray|strokeDashoffset|strokeLinecap|strokeLinejoin|strokeMiterlimit|strokeOpacity|strokeWidth|surfaceScale|systemLanguage|tableValues|targetX|targetY|textAnchor|textDecoration|textRendering|textLength|to|transform|u1|u2|underlinePosition|underlineThickness|unicode|unicodeBidi|unicodeRange|unitsPerEm|vAlphabetic|vHanging|vIdeographic|vMathematical|values|vectorEffect|version|vertAdvY|vertOriginX|vertOriginY|viewBox|viewTarget|visibility|widths|wordSpacing|writingMode|xHeight|x1|x2|xChannelSelector|xlinkActuate|xlinkArcrole|xlinkHref|xlinkRole|xlinkShow|xlinkTitle|xlinkType|xmlBase|xmlns|xmlnsXlink|xmlLang|xmlSpace|y1|y2|yChannelSelector|zoomAndPan|for|class|autofocus|(?:[Dd][Aa][Tt][Aa]|[Aa][Rr][Ii][Aa]|x)-.*)$/u;
  qx = Vo(e => Kx.test(e) || e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) < 91);
  Jx = e => () => {
    Wi(e);
  };
  Yx = () => () => {};
  Xx = {
    imagePlaceholderSvg: `<svg xmlns="http://www.w3.org/2000/svg" width="126" height="126"><path id="a" d="M126 0v21.584L21.584 126H0v-17.585L108.415 0H126Zm0 108.414V126h-17.586L126 108.414Zm0-84v39.171L63.585 126H24.414L126 24.414Zm0 42v39.17L105.584 126h-39.17L126 66.414ZM105.586 0 0 105.586V66.415L66.415 0h39.171Zm-42 0L0 63.586V24.415L24.415 0h39.171Zm-42 0L0 21.586V0h21.586Z" fill="rgb(136, 136, 136, 0.2)" fill-rule="evenodd"/></svg>`,
    useImageSource(e) {
      return e.src ?? ``;
    },
    useImageElement(e, n, r) {
      let i = Qx.useImageSource(e, n, r);
      return t(() => {
        let t = new Image();
        t.src = i;
        if (e.srcSet) {
          t.srcset = e.srcSet;
        }
        return t;
      }, [i, e.srcSet]);
    },
    canRenderOptimizedCanvasImage() {
      return false;
    },
    isOnPageCanvas: false
  };
  Zx = false;
  Qx = new Proxy(Xx, {
    get(e, t, n) {
      if (Reflect.has(e, t)) {
        return Reflect.get(e, t, n);
      } else if ([`getLogger`].includes(String(t))) {
        return Yx();
      } else {
        return Jx(Zx ? `${String(t)} is not available in this version of Framer.` : `${String(t)} is only available inside of Framer. https://www.framer.com/`);
      }
    }
  });
  $x = {
    borderRadius: `inherit`,
    cornerShape: `inherit`
  };
  eS = [1, 2, 2.2];
  tS = [512, 1024, 2048, 4096];
  nS = 512;
  rS = {
    position: `absolute`,
    ...$x,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
  iS = `src`;
  aS = {
    isImageObject: function (e) {
      if (!e || typeof e == `string`) {
        return false;
      } else {
        return typeof e == `object` && iS in e;
      }
    }
  };
  oS = Fn();
  sS = g.createContext(false);
  cS = class {
    sharedResizeObserver;
    callbacks = new WeakMap();
    constructor() {
      this.sharedResizeObserver = new ResizeObserver(this.updateResizedElements.bind(this));
    }
    updateResizedElements(e) {
      for (let t of e) {
        let e = this.callbacks.get(t.target);
        if (e) {
          e(t.contentRect);
        }
      }
    }
    observeElementWithCallback(e, t) {
      this.sharedResizeObserver.observe(e);
      this.callbacks.set(e, t);
    }
    unobserve(e) {
      this.sharedResizeObserver.unobserve(e);
      this.callbacks.delete(e);
    }
  };
  lS = Rn() ? new cS() : undefined;
  uS = `data-framer-size-compatibility-wrapper`;
  dS = `0.000001px`;
  fS = ` translateZ(${dS})`;
  pS = Bn() || In() || Vn();
  mS = (() => {
    class e extends v {
      static defaultProps = {};
      static applyWillChange(e, t, n) {
        if (e.willChangeTransform) {
          if (n) {
            xs(t);
          } else {
            Ss(t);
          }
        }
      }
      layerElement = null;
      setLayerElement = e => {
        this.layerElement = e;
      };
      shouldComponentUpdate(e, t) {
        return e._needsMeasure || this.state !== t || !Ft(this.props, e);
      }
      componentDidUpdate(e) {
        if (Gx(this.props).clip && Gx(this.props).radius === 0 && Gx(e).radius !== 0) {
          ws(this.layerElement, `overflow`, `hidden`, false);
        }
      }
    }
    return e;
  })();
  hS = e => {
    let t = 0;
    let n;
    let r;
    if (e.length === 0) {
      return t;
    }
    for (n = 0; n < e.length; n++) {
      r = e.charCodeAt(n);
      t = (t << 5) - t + r;
      t |= 0;
    }
    return t;
  };
  gS = {
    hueRotate: (e, t) => q.toHslString(q.hueRotate(q(e), t)),
    setAlpha: (e, t) => q.toRgbString(q.alpha(q(e), t)),
    getAlpha: e => {
      let t = ga(e);
      if (t) {
        return t.a;
      } else {
        return 1;
      }
    },
    multiplyAlpha: (e, t) => q.toRgbString(q.multiplyAlpha(q(e), t)),
    toHexValue: e => q.toHex(q(e)).toUpperCase(),
    toHex: e => q.toHexString(q(e)).toUpperCase(),
    toRgb: e => q.toRgb(q(e)),
    toRgbString: e => q.toRgbString(q(e)),
    toHSV: e => q.toHsv(q(e)),
    toHSL: e => q.toHsl(q(e)),
    toHslString: e => q.toHslString(q(e)),
    toHsvString: e => q.toHsvString(q(e)),
    hsvToHSLString: e => q.toHslString(q(ia(e.h, e.s, e.v, e.a))),
    hsvToHexValue: e => q.toHex(q(ia(e.h, e.s, e.v, e.a))).toUpperCase(),
    hsvToHex: e => q.toHexString(q(ia(e.h, e.s, e.v, e.a))).toUpperCase(),
    hsvToRgbString: e => q.toRgbString(q(ia(e.h, e.s, e.v, e.a))),
    hsvToString: e => ia(e.h, e.s, e.v),
    rgbaToString: e => q.toRgbString(q(e)),
    rgbToHexValue: e => q.toHex(q(e)),
    rgbToHexString: e => q.toHexString(q(e)),
    hslToString: e => q.toHslString(q(e)),
    hslToRgbString: e => q.toRgbString(q(e)),
    toColorPickerSquare: e => q.toRgbString(q({
      h: e,
      s: 1,
      l: 0.5,
      a: 1
    })),
    isValid: e => q(e).isValid !== false,
    equals: (e, t) => q.isP3String(e) || q.isP3String(t) ? e === t : (typeof e == `string` && (e = q(e)), typeof t == `string` && (t = q(t)), q.equal(e, t)),
    toHexOrRgbaString: e => {
      let t = q(e);
      if (t.a === 1) {
        return q.toHexString(t);
      } else {
        return q.toRgbString(t);
      }
    },
    toFormatString: e => q.isP3String(e) ? e : q.toRgbString(q(e))
  };
  _S = /var\(.+\)/u;
  vS = new Map();
  yS = [`stops`];
  bS = [`start`, `end`];
  xS = [`angle`, `alpha`];
  SS = {
    isLinearGradient: e => B(e) && xS.every(t => t in e) && (Ms(e) || js(e)),
    hash: e => e.angle ^ As(e, e.alpha),
    toCSS: (e, t, n) => {
      let r = ks(e, e.alpha);
      let i = t === undefined ? e.angle : t;
      return `linear-gradient(${Math.round(i)}deg, ${r.map(e => `${n?.(e.value) ?? e.value} ${e.position * 100}%`).join(`, `)})`;
    }
  };
  CS = [`widthFactor`, `heightFactor`, `centerAnchorX`, `centerAnchorY`, `alpha`];
  wS = {
    isRadialGradient: e => B(e) && CS.every(t => t in e) && (Ms(e) || js(e)),
    hash: e => e.centerAnchorX ^ e.centerAnchorY ^ e.widthFactor ^ e.heightFactor ^ As(e, e.alpha),
    toCSS: (e, t) => {
      let {
        alpha: n,
        widthFactor: r,
        heightFactor: i,
        centerAnchorX: a,
        centerAnchorY: o
      } = e;
      let s = ks(e, n);
      let c = s.map((e, n) => {
        let r = s[n + 1];
        let i = e.position === 1 && r?.position === 1 ? e.position - 0.0001 : e.position;
        return `${t?.(e.value) ?? e.value} ${i * 100}%`;
      });
      return `radial-gradient(${r * 100}% ${i * 100}% at ${a * 100}% ${o * 100}%, ${c.join(`, `)})`;
    }
  };
  TS = [`onClick`, `onDoubleClick`, `onMouse`, `onMouseDown`, `onMouseUp`, `onTapDown`, `onTap`, `onTapUp`, `onPointer`, `onPointerDown`, `onPointerUp`, `onTouch`, `onTouchDown`, `onTouchUp`];
  ES = new Set([...TS, ...TS.map(e => `${e}Capture`)]);
  DS = `overflow`;
  OS = {
    x: 0,
    y: 0,
    width: 200,
    height: 200
  };
  kS = new Set([`width`, `height`, `opacity`, `overflow`, `radius`, `background`, `color`, `x`, `y`, `z`, `rotate`, `rotateX`, `rotateY`, `rotateZ`, `scale`, `scaleX`, `scaleY`, `skew`, `skewX`, `skewY`, `originX`, `originY`, `originZ`]);
  AS = b(function (e, t) {
    let {
      name: n,
      center: i,
      border: a,
      _border: o,
      __portal: s
    } = e;
    let {
      props: c,
      children: l
    } = ds(e);
    let u = Us(c);
    let d = ps(e);
    let f = Rs(e);
    let p = r(null);
    let m = t ?? p;
    let h = {
      "data-framer-component-type": e.componentType ?? `Frame`,
      "data-framer-cursor": f,
      "data-framer-highlight": f === `pointer` || undefined,
      "data-layoutid": d,
      "data-framer-offset-parent-id": Gx(e)[`data-framer-offset-parent-id`]
    };
    if (!Ws(e) && n) {
      Gx(h)[`data-framer-name`] = n;
    }
    let [g, v] = Hs(c);
    let y = Vs(c);
    let b = mo(y);
    if (i && (!v || !!b || !to(y))) {
      u.transformTemplate ||= fs(i);
      Object.assign(h, ls(i));
    } else {
      u.transformTemplate ||= undefined;
    }
    ys(e, m);
    let x = as(e);
    let S = Gs(c, y, v, w(sS));
    let C = fo(T(O, {
      children: [x ? _(ts, {
        alt: e.alt ?? ``,
        image: x,
        containerSize: v ?? undefined,
        nodeId: e.id && us(e.id),
        layoutId: d
      }) : null, l, _(rs, {
        ...o,
        border: a,
        layoutId: d
      })]
    }), S);
    let E = ss(e.as);
    let D = os(x);
    if (e.fitImageDimension && D) {
      g[e.fitImageDimension] = `auto`;
      g.aspectRatio = D.width / D.height;
    }
    return T(E, {
      ...h,
      ...u,
      layoutId: d,
      style: g,
      ref: m,
      children: [C, s]
    });
  });
  jS = Ao(b(function (e, t) {
    let {
      visible: n = true
    } = e;
    if (n) {
      return _(AS, {
        ...e,
        ref: t
      });
    } else {
      return null;
    }
  }));
  MS = `__LAYOUT_TREE_ROOT`;
  NS = g.createContext({
    schedulePromoteTree: () => {},
    scheduleProjectionDidUpdate: () => {},
    initLead: () => {}
  });
  PS = class extends v {
    shouldAnimate = false;
    transition;
    lead;
    follow;
    scheduledPromotion = false;
    scheduledDidUpdate = false;
    getSnapshotBeforeUpdate() {
      if (!this.scheduledPromotion || !this.lead || !this.follow) {
        return null;
      }
      let e = this.lead?.layoutMaybeMutated && !this.shouldAnimate;
      this.lead.projectionNodes.forEach(t => {
        t?.promote({
          needsReset: e,
          transition: this.shouldAnimate ? this.transition : undefined,
          preserveFollowOpacity: t.options.layoutId === MS && !this.follow?.isExiting
        });
      });
      if (this.shouldAnimate) {
        this.follow.layoutMaybeMutated = true;
      } else {
        this.scheduleProjectionDidUpdate();
      }
      this.lead.layoutMaybeMutated = false;
      this.transition = undefined;
      this.scheduledPromotion = false;
      return null;
    }
    componentDidUpdate() {
      if (!this.lead) {
        return null;
      }
      this.scheduledDidUpdate &&= (this.lead.rootProjectionNode?.root?.didUpdate(), false);
    }
    scheduleProjectionDidUpdate = () => {
      this.scheduledDidUpdate = true;
    };
    schedulePromoteTree = (e, t, n) => {
      this.follow = this.lead;
      this.shouldAnimate = n;
      this.lead = e;
      this.transition = t;
      this.scheduledPromotion = true;
    };
    initLead = (e, t) => {
      this.follow = this.lead;
      this.lead = e;
      if (this.follow && t) {
        this.follow.layoutMaybeMutated = true;
      }
    };
    sharedLayoutContext = {
      schedulePromoteTree: this.schedulePromoteTree,
      scheduleProjectionDidUpdate: this.scheduleProjectionDidUpdate,
      initLead: this.initLead
    };
    render() {
      return _(NS.Provider, {
        value: this.sharedLayoutContext,
        children: this.props.children
      });
    }
  };
  FS = {
    width: `100%`,
    height: `100%`,
    backgroundColor: `none`
  };
  IS = class {
    sharedIntersectionObserver;
    callbacks = new WeakMap();
    constructor(e) {
      this.sharedIntersectionObserver = new IntersectionObserver(this.intersectionObserverCallback.bind(this), e);
    }
    intersectionObserverCallback(e, t) {
      for (let n of e) {
        let e = this.callbacks.get(n.target);
        if (e) {
          e(n, t);
        }
      }
    }
    observeElementWithCallback(e, t) {
      if (this.sharedIntersectionObserver) {
        this.sharedIntersectionObserver.observe(e);
        this.callbacks.set(e, t);
      }
    }
    unobserve(e) {
      if (this.sharedIntersectionObserver) {
        this.sharedIntersectionObserver.unobserve(e);
        this.callbacks.delete(e);
      }
    }
    get root() {
      return this.sharedIntersectionObserver?.root;
    }
  };
  LS = a(new Map());
  RS = typeof IntersectionObserver > `u` ? k_ : $s;
  zS = Array(100).fill(undefined).map((e, t) => t * 0.01);
  BS = g.createContext(null);
  VS = class extends v {
    layoutMaybeMutated = false;
    projectionNodes = new Map();
    rootProjectionNode;
    isExiting;
    componentDidMount() {
      if (this.props.isLead) {
        this.props.sharedLayoutContext.initLead(this, !!this.props.animatesLayout);
      }
    }
    shouldComponentUpdate(e) {
      let {
        isLead: t,
        isExiting: n,
        isOverlayed: r,
        animatesLayout: i,
        transition: a,
        sharedLayoutContext: o
      } = e;
      this.isExiting = n;
      if (t === undefined) {
        return true;
      }
      let s = !this.props.isLead && t;
      let c = this.props.isExiting && !n;
      let l = s || c;
      let u = !!this.props.isLead && !t;
      let d = this.props.isOverlayed !== r;
      if (l || u) {
        this.projectionNodes.forEach(e => e?.willUpdate());
      }
      if (l) {
        o.schedulePromoteTree(this, a, !!i);
      } else if (d) {
        o.scheduleProjectionDidUpdate();
      }
      return !!l && !!i;
    }
    shouldPreserveFollowOpacity = e => e.options.layoutId === MS && !this.props.isExiting;
    switchLayoutGroupContext = {
      register: e => this.addChild(e),
      deregister: e => this.removeChild(e),
      transition: this.props.isLead !== undefined && this.props.animatesLayout ? this.props.transition : undefined,
      shouldPreserveFollowOpacity: this.shouldPreserveFollowOpacity
    };
    addChild(e) {
      let t = e.options.layoutId;
      if (t) {
        this.projectionNodes.set(t, e);
        this.setRootChild(e);
      }
    }
    setRootChild(e) {
      if (!this.rootProjectionNode) {
        return this.rootProjectionNode = e;
      }
      this.rootProjectionNode = this.rootProjectionNode.depth < e.depth ? this.rootProjectionNode : e;
    }
    removeChild(e) {
      let t = e.options.layoutId;
      if (t) {
        this.projectionNodes.delete(t);
      }
    }
    render() {
      return _(Re.Provider, {
        value: this.switchLayoutGroupContext,
        children: this.props.children
      });
    }
  };
  HS = e => {
    let t = g.useContext(NS);
    return _(VS, {
      ...e,
      sharedLayoutContext: t
    });
  };
  US = g.createContext(true);
  WS = a({
    register: () => {},
    deregister: () => {}
  });
  GS = ({
    isCurrent: e,
    isOverlayed: t,
    children: n
  }) => {
    let i = ac();
    let a = r({
      register: C(e => {
        if (i.has(e)) {
          console.warn(`NavigationTargetWrapper: already registered`);
          return;
        }
        i.set(e, undefined);
      }, [i]),
      deregister: C(e => {
        i.get(e)?.();
        i.delete(e);
      }, [i])
    }).current;
    c(() => {
      i.forEach((n, r) => {
        let a = r(e, t);
        i.set(r, it(a) ? a : undefined);
      });
      return () => {
        i.forEach((e, t) => {
          if (e) {
            e();
            i.set(t, undefined);
          }
        });
      };
    }, [e, t, i]);
    return _(WS.Provider, {
      value: a,
      children: n
    });
  };
  KS = g.memo(function ({
    isLayeredContainer: e,
    isCurrent: t,
    isPrevious: n,
    isOverlayed: i = false,
    visible: a,
    transitionProps: o,
    children: s,
    backdropColor: l,
    onTapBackdrop: u,
    backfaceVisible: d,
    exitBackfaceVisible: f,
    animation: p,
    exitAnimation: m,
    instant: h,
    initialProps: g,
    exitProps: v,
    position: y = {
      top: 0,
      right: 0,
      bottom: 0,
      left: 0
    },
    withMagicMotion: b,
    index: x,
    areMagicMotionLayersPresent: S,
    id: C,
    isInitial: E
  }) {
    let D = ae();
    let O = w(De);
    let {
      persistLayoutIdCache: k
    } = w(Fb);
    let A = r({
      wasCurrent: undefined,
      wasPrevious: false,
      wasBeingRemoved: false,
      wasReset: true,
      origins: cc({}, g, o)
    });
    let j = r(null);
    let M = O !== null && !O.isPresent;
    if (t && A.current.wasCurrent === undefined) {
      k();
    }
    c(() => {
      if (e || !D) {
        return;
      }
      if (M) {
        A.current = {
          ...A.current,
          wasBeingRemoved: M
        };
        return;
      }
      let {
        wasPrevious: r,
        wasCurrent: i
      } = A.current;
      let a = t && !i || !M && A.current.wasBeingRemoved && t;
      let s = n && !r;
      let c = cc(A.current.origins, g, o);
      let l = A.current.wasReset;
      if (a || s) {
        D.stop();
        D.start({
          zIndex: x,
          ...c,
          ...o
        });
        l = false;
      } else if (l === false) {
        D.stop();
        D.set({
          zIndex: x,
          ...qS,
          opacity: 0
        });
        l = true;
      }
      A.current = {
        wasCurrent: !!t,
        wasPrevious: !!n,
        wasBeingRemoved: false,
        wasReset: l,
        origins: c
      };
    }, [t, n, M]);
    let ee = h ? {
      type: false
    } : `velocity` in p ? {
      ...p,
      velocity: 0
    } : p;
    let te = h ? {
      type: false
    } : m || p;
    let N = {
      ...y
    };
    if (N.left === undefined || N.right === undefined) {
      N.width = `auto`;
    }
    if (N.top === undefined || N.bottom === undefined) {
      N.height = `auto`;
    }
    let ne = (lc(o) || lc(g)) && (e || t || n) ? 1200 : undefined;
    let P = {
      ...qS,
      ...A.current.origins
    };
    let re = e ? {
      initial: {
        ...P,
        ...g
      },
      animate: {
        ...P,
        ...o,
        transition: ee
      },
      exit: {
        ...P,
        ...v,
        transition: p
      }
    } : {
      animate: D,
      exit: {
        ...P,
        ...v,
        transition: te
      }
    };
    let ie = !M && S !== false;
    let oe = !!t && ie;
    let se = t && E;
    return T(jS, {
      "data-framer-component-type": `NavigationContainerWrapper`,
      width: `100%`,
      height: `100%`,
      style: {
        position: `absolute`,
        transformStyle: `flat`,
        backgroundColor: `transparent`,
        overflow: `hidden`,
        zIndex: e || M || t && b ? x : undefined,
        pointerEvents: undefined,
        visibility: a ? `visible` : `hidden`,
        perspective: ne
      },
      children: [e && _(jS, {
        width: `100%`,
        height: `100%`,
        "data-framer-component-type": `NavigationContainerBackdrop`,
        transition: p,
        initial: {
          opacity: h && a ? 1 : 0
        },
        animate: {
          opacity: 1
        },
        exit: {
          opacity: 0
        },
        backgroundColor: l || `transparent`,
        onTap: M ? undefined : u
      }), _(jS, {
        ...N,
        ...re,
        transition: {
          default: ee,
          originX: {
            type: false
          },
          originY: {
            type: false
          },
          originZ: {
            type: false
          }
        },
        backgroundColor: `transparent`,
        backfaceVisible: M ? f : d,
        "data-framer-component-type": `NavigationContainer`,
        "data-framer-is-current-navigation-target": !!t,
        style: {
          pointerEvents: undefined,
          opacity: se || e || t && b ? 1 : 0
        },
        "data-is-present": ie ? undefined : false,
        ref: j,
        children: _(BS.Provider, {
          value: j,
          children: _(US.Provider, {
            value: oe,
            children: _(GS, {
              isCurrent: oe,
              isOverlayed: i,
              children: _(HS, {
                isLead: t,
                animatesLayout: !!b,
                transition: ee,
                isExiting: !ie,
                isOverlayed: i,
                id: C,
                children: s
              })
            })
          })
        })
      })]
    });
  }, sc);
  qS = {
    x: 0,
    y: 0,
    z: 0,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    rotateZ: 0,
    scale: 1,
    scaleX: 1,
    scaleY: 1,
    scaleZ: 1,
    skew: 0,
    skewX: 0,
    skewY: 0,
    originX: 0.5,
    originY: 0.5,
    originZ: 0,
    opacity: 1
  };
  JS = class {
    warning = () => {
      Wi(`The Navigator API is only available inside of Framer: https://www.framer.com/`);
    };
    goBack = () => this.warning();
    instant = () => this.warning();
    fade = () => this.warning();
    push = () => this.warning();
    modal = () => this.warning();
    overlay = () => this.warning();
    flip = () => this.warning();
    customTransition = () => this.warning();
    magicMotion = () => this.warning();
  };
  YS = a(new JS());
  XS = {
    Fade: {
      exit: {
        opacity: 0
      },
      enter: {
        opacity: 0
      }
    },
    PushLeft: {
      exit: {
        x: `-30%`
      },
      enter: {
        x: `100%`
      }
    },
    PushRight: {
      exit: {
        x: `30%`
      },
      enter: {
        x: `-100%`
      }
    },
    PushUp: {
      exit: {
        y: `-30%`
      },
      enter: {
        y: `100%`
      }
    },
    PushDown: {
      exit: {
        y: `30%`
      },
      enter: {
        y: `-100%`
      }
    },
    Instant: {
      animation: {
        type: false
      },
      enter: {
        opacity: 0
      }
    },
    Modal: {
      overCurrentContext: true,
      goBackOnTapOutside: true,
      position: {
        center: true
      },
      enter: {
        opacity: 0,
        scale: 1.2
      }
    },
    OverlayLeft: {
      overCurrentContext: true,
      goBackOnTapOutside: true,
      position: {
        right: 0,
        top: 0,
        bottom: 0
      },
      enter: {
        x: `100%`
      }
    },
    OverlayRight: {
      overCurrentContext: true,
      goBackOnTapOutside: true,
      position: {
        left: 0,
        top: 0,
        bottom: 0
      },
      enter: {
        x: `-100%`
      }
    },
    OverlayUp: {
      overCurrentContext: true,
      goBackOnTapOutside: true,
      position: {
        bottom: 0,
        left: 0,
        right: 0
      },
      enter: {
        y: `100%`
      }
    },
    OverlayDown: {
      overCurrentContext: true,
      goBackOnTapOutside: true,
      position: {
        top: 0,
        left: 0,
        right: 0
      },
      enter: {
        y: `-100%`
      }
    },
    FlipLeft: {
      backfaceVisible: false,
      exit: {
        rotateY: -180
      },
      enter: {
        rotateY: 180
      }
    },
    FlipRight: {
      backfaceVisible: false,
      exit: {
        rotateY: 180
      },
      enter: {
        rotateY: -180
      }
    },
    FlipUp: {
      backfaceVisible: false,
      exit: {
        rotateX: 180
      },
      enter: {
        rotateX: -180
      }
    },
    FlipDown: {
      backfaceVisible: false,
      exit: {
        rotateX: -180
      },
      enter: {
        rotateX: 180
      }
    },
    MagicMotion: {
      withMagicMotion: true
    }
  };
  ZS = () => ({
    current: -1,
    previous: -1,
    currentOverlay: -1,
    previousOverlay: -1,
    visualIndex: 0,
    overlayItemId: 0,
    historyItemId: 0,
    history: [],
    overlayStack: [],
    containers: {},
    containerIndex: {},
    containerVisualIndex: {},
    containerIsRemoved: {},
    transitionForContainer: {},
    previousTransition: null
  });
  QS = U_(qS);
  $S = g.createContext(undefined);
  eC = g.createContext(undefined);
  tC = (() => {
    class e extends v {
      #e = null;
      state = ZS();
      static defaultProps = {
        enabled: true
      };
      static contextType = $S;
      constructor(e) {
        super(e);
        let t = this.props.children;
        if (!t || !Wa(t) || !Ua(t)) {
          return;
        }
        let n = {
          ...XS.Instant
        };
        let r = {
          type: `add`,
          key: t.key?.toString() || `stack-${this.state.historyItemId + 1}`,
          transition: n,
          component: t
        };
        let i = pc(this.state, r);
        if (i) {
          this.state = i;
        }
      }
      componentDidMount() {
        let e = this.state.history[this.state.current];
        if (e) {
          this.context?.(e.key);
        }
      }
      UNSAFE_componentWillReceiveProps(e) {
        let t = e.children;
        if (!Wa(t) || !Ua(t)) {
          return;
        }
        let n = t.key?.toString();
        if (n) {
          if (this.state.history.length === 0) {
            this.#i(t, XS.Instant);
          } else {
            this.#r({
              type: `update`,
              key: n,
              component: t
            });
          }
        }
      }
      componentWillUnmount() {
        this.props.resetProjection?.();
      }
      #t(e) {
        let {
          current: t,
          previous: n,
          currentOverlay: r,
          previousOverlay: i
        } = this.state;
        if (e.overCurrentContext) {
          return {
            current: r,
            previous: i,
            history: this.state.overlayStack
          };
        } else {
          return {
            current: t,
            previous: n,
            history: this.state.history
          };
        }
      }
      #n() {
        if (globalThis.event) {
          return this.#e === globalThis.event.timeStamp;
        } else {
          return false;
        }
      }
      #r = e => {
        if (!this.props.enabled && this.state.history.length > 0) {
          return;
        }
        let t = pc(this.state, e);
        if (!t) {
          return;
        }
        let {
          skipLayoutAnimation: n
        } = this.props;
        let r = t.history[t.current];
        let i = e.type === `add` && e.transition.withMagicMotion || e.type === `forward` && r?.transition.withMagicMotion || e.type === `remove` && !!t.previousTransition;
        let a = () => {
          this.setState(t);
          if (r?.key) {
            this.context?.(r.key);
          }
        };
        if (n && !i) {
          n(a);
        } else {
          a();
        }
      };
      #i(e, t, n) {
        if (this.#n() || (this.#e = globalThis.event?.timeStamp || null, !e || !Wa(e) || !Ua(e))) {
          return;
        }
        let r = {
          ...t,
          ...n
        };
        if (r.overCurrentContext) {
          return this.#r({
            type: `addOverlay`,
            transition: r,
            component: e
          });
        }
        let i = e.key?.toString() || `stack-${this.state.historyItemId + 1}`;
        this.#r({
          type: `add`,
          key: i,
          transition: r,
          component: e
        });
      }
      goBack = () => {
        if (!this.#n()) {
          this.#e = globalThis.event?.timeStamp || null;
          if (this.state.currentOverlay === -1) {
            return this.#r({
              type: `remove`
            });
          } else {
            return this.#r({
              type: `removeOverlay`
            });
          }
        }
      };
      instant(e) {
        this.#i(e, XS.Instant, undefined);
      }
      fade(e, t) {
        this.#i(e, XS.Fade, t);
      }
      push(e, t) {
        this.#i(e, uc(t), t);
      }
      modal(e, t) {
        this.#i(e, XS.Modal, t);
      }
      overlay(e, t) {
        this.#i(e, dc(t), t);
      }
      flip(e, t) {
        this.#i(e, fc(t), t);
      }
      magicMotion(e, t) {
        this.#i(e, XS.MagicMotion, t);
      }
      customTransition(e, t) {
        this.#i(e, t);
      }
      render() {
        let e = this.#t({
          overCurrentContext: false
        });
        let t = this.#t({
          overCurrentContext: true
        });
        let n = Oc(t);
        let r = t.current > -1;
        let i = this.state.history.length === 1;
        let a = [];
        for (let [t, n] of Object.entries(this.state.containers)) {
          let o = this.state.containerIndex[t];
          V(o !== undefined, `Container's index must be registered`);
          let s = this.state.containerVisualIndex[t];
          V(s !== undefined, `Container's visual index must be registered`);
          let c = this.state.containerIsRemoved[t];
          let l = this.state.history[o];
          let u = this.state.transitionForContainer[t];
          let d = o === this.state.current;
          let f = o === this.state.previous;
          let p = !d && c;
          let m = l?.transition?.withMagicMotion || d && !!this.state.previousTransition;
          a.push(_(KS, {
            id: t,
            index: s,
            isInitial: i,
            isCurrent: d,
            isPrevious: f,
            isOverlayed: r,
            visible: d || f,
            position: l?.transition?.position,
            instant: Rc(o, e),
            transitionProps: u,
            animation: Lc(o, e),
            backfaceVisible: Fc(o, e),
            exitAnimation: l?.transition?.animation,
            exitBackfaceVisible: l?.transition?.backfaceVisible,
            exitProps: l?.transition?.enter,
            withMagicMotion: m,
            areMagicMotionLayersPresent: !p && undefined,
            children: _(Ks, {
              children: Bc({
                component: n,
                transition: l?.transition
              })
            })
          }, t));
        }
        let o = this.state.overlayStack.map((e, n) => _(KS, {
          isLayeredContainer: true,
          isCurrent: n === this.state.currentOverlay,
          position: e.transition.position,
          initialProps: Pc(n, t),
          transitionProps: Ic(n, t),
          instant: Rc(n, t, true),
          animation: Lc(n, t),
          exitProps: e.transition.enter,
          visible: zc(n, t),
          backdropColor: Mc(e.transition),
          backfaceVisible: Nc(n, t),
          onTapBackdrop: Vc(e.transition, this.goBack),
          index: this.state.current + 1 + n,
          children: Bc({
            component: e.component,
            transition: e.transition
          })
        }, e.key));
        return _(jS, {
          "data-framer-component-type": `NavigationRoot`,
          top: 0,
          left: 0,
          width: `100%`,
          height: `100%`,
          position: `relative`,
          style: {
            overflow: `hidden`,
            backgroundColor: `unset`,
            pointerEvents: undefined,
            ...this.props.style
          },
          children: _(YS.Provider, {
            value: this,
            children: T(eC.Provider, {
              value: i,
              children: [_(KS, {
                isLayeredContainer: true,
                position: undefined,
                initialProps: {},
                instant: false,
                transitionProps: kc(n),
                animation: Ac(n),
                backfaceVisible: jc(n),
                visible: true,
                backdropColor: undefined,
                onTapBackdrop: undefined,
                index: 0,
                children: _(Ia, {
                  children: _(PS, {
                    children: _(Ve, {
                      presenceAffectsLayout: false,
                      children: a
                    })
                  })
                })
              }), _(Ve, {
                children: o
              })]
            })
          })
        });
      }
    }
    return e;
  })();
  nC = {
    stiffness: 500,
    damping: 50,
    restDelta: 1,
    type: `spring`
  };
  rC = Ao(g.forwardRef(Hc));
  Xe(D_(), 1);
  Xe(D_(), 1);
  Xe(D_(), 1);
  iC = (e, t) => Object.prototype.hasOwnProperty.call(e, t);
  aC = Symbol(`private`);
  oC = (() => {
    function e(e = {}, t = false, n = true) {
      let r = {
        [aC]: {
          makeAnimatables: t,
          observeAnimatables: n,
          observers: new lb(),
          reset() {
            for (let t in i) {
              if (iC(i, t)) {
                let n = iC(e, t) ? Gx(e)[t] : undefined;
                if (n === undefined) {
                  delete i[t];
                } else {
                  i[t] = n;
                }
              }
            }
          },
          transactions: new Set()
        }
      };
      let i = new Proxy(r, cC);
      Object.assign(i, e);
      return i;
    }
    e.resetObject = e => e[aC].reset();
    e.addObserver = (e, t) => e[aC].observers.add(t);
    return e;
  })();
  sC = class {
    set = (e, t, n, r) => {
      if (t === aC) {
        return false;
      }
      let i = e[aC];
      let a;
      let o;
      if (Ki(n)) {
        a = n;
        o = a.get();
      } else {
        o = n;
      }
      if (i.makeAnimatables && typeof n != `function` && typeof n != `object` && !a) {
        a = ub(n);
      }
      if (i.observeAnimatables && a) {
        let e = i.transactions;
        a.onUpdate({
          update: (t, n) => {
            if (n) {
              e.add(n);
            }
            i.observers.notify({
              value: r
            }, n);
          },
          finish: t => {
            if (e.delete(t)) {
              i.observers.finishTransaction(t);
            }
          }
        });
      }
      let s = false;
      let c = true;
      let l = Gx(e)[t];
      if (l !== undefined) {
        if (Ki(l)) {
          c = l.get() !== o;
          l.set(o);
        } else {
          c = l !== o;
          Gx(e)[t] = o;
        }
        let n = typeof o == `object` && !!o;
        if (Array.isArray(o) || n) {
          c = true;
        }
        s = true;
      } else {
        if (a) {
          n = a;
        }
        s = Reflect.set(e, t, n);
      }
      if (c) {
        i.observers.notify({
          value: r
        });
      }
      return s;
    };
    get = (e, t, n) => {
      if (t === aC) {
        return Gx(e)[t];
      }
      let r = Reflect.get(e, t, n);
      if (typeof r == `function`) {
        return r.bind(n);
      } else {
        return r;
      }
    };
    deleteProperty(e, t) {
      let n = Reflect.deleteProperty(e, t);
      e[aC].observers.notify({
        value: e
      });
      return n;
    }
    ownKeys(e) {
      let t = Reflect.ownKeys(e);
      let n = t.indexOf(aC);
      if (n !== -1) {
        t.splice(n, 1);
      }
      return t;
    }
    getOwnPropertyDescriptor(e, t) {
      if (t !== aC) {
        return Reflect.getOwnPropertyDescriptor(e, t);
      }
    }
  };
  cC = new sC();
  lC = `opacity`;
  uC = (() => {
    function e(t = {}) {
      let n = oC(t, false, false);
      e.addData(n);
      return n;
    }
    e._stores = [];
    e.addData = t => {
      e._stores.push(t);
    };
    e.reset = () => {
      e._stores.forEach(e => oC.resetObject(e));
    };
    e.addObserver = (e, t) => oC.addObserver(e, t);
    return e;
  })();
  dC = {
    update: 0
  };
  fC = g.createContext({
    update: NaN
  });
  pC = class extends v {
    observers = [];
    state = dC;
    taskAdded = false;
    frameTask = () => {
      this.setState({
        update: this.state.update + 1
      });
      this.taskAdded = false;
    };
    observer = () => {
      if (!this.taskAdded) {
        this.taskAdded = true;
        Mb.addFrameTask(this.frameTask);
      }
    };
    componentWillUnmount() {
      this.observers.map(e => e());
      uC.reset();
    }
    render() {
      let {
        children: e
      } = this.props;
      this.observers.map(e => e());
      this.observers = [];
      uC._stores.forEach(e => {
        let t = uC.addObserver(e, this.observer);
        this.observers.push(t);
      });
      return _(fC.Provider, {
        value: {
          ...this.state
        },
        children: e
      });
    }
  };
  Xe(D_(), 1);
  mC = `__framer__`;
  hC = mC.length;
  gC = g.createContext(undefined);
  _C = g.createContext(undefined);
  vC = `ssr-variant`;
  yC = `ssr-variant-group-separator`;
  bC = g.forwardRef(function (e, t) {
    let n = el(t);
    let r = g.useContext(_C);
    let i = g.useSyncExternalStore(P_, I_, F_);
    let a = za(() => i ? Rn() ? 1 : 2 : 0);
    let o = g.useContext(gC);
    return Zr(() => {
      let {
        breakpoint: t,
        overrides: i,
        children: s,
        ...c
      } = e;
      if (!o) {
        console.warn(`PropertyOverrides is missing GeneratedComponentContext`);
        return n(s, c);
      }
      let {
        primaryVariantId: l,
        variantClassNames: u
      } = o;
      let d = r?.primaryVariantId === l ? r?.variants : undefined;
      switch (a) {
        case 0:
          return n(s, cl(t, c, i));
        case 1:
          return rl(i, s, c, u, l, d, n, t);
        case 2:
          return rl(i, s, c, u, l, d, $c, undefined);
        default:
          H(a);
      }
    }, [o, r, n, e]);
  });
  xC = nx(bC, `.${vC} { display: contents }`, `PropertyOverrides`);
  SC = `default`;
  CC = new Set([SC]);
  wC = class {
    entries = new Map();
    set(e, t, n, r) {
      switch (t) {
        case `transformTemplate`:
          V(typeof n == `string`, `transformTemplate must be a string, received: ${n}`);
          this.setHash(e, r, {
            transformTemplate: n,
            legacy: true
          });
          break;
        case `initial`:
        case `animate`:
          V(typeof n == `object`, `${t} must be a valid object, received: ${n}`);
          this.setHash(e, r, {
            [t]: n,
            legacy: true
          });
          break;
        default:
          break;
      }
    }
    setHash(e, t = SC, n) {
      let r = this.entries.get(e) ?? {};
      let i = r[t] ?? {};
      r[t] = n === null ? null : {
        ...i,
        ...n
      };
      this.entries.set(e, r);
    }
    #e = {};
    variantHash(e, t) {
      if (e === t?.primaryVariantId) {
        return SC;
      }
      let n = this.#e[e];
      if (n) {
        return n;
      }
      let r = t?.variantClassNames[e];
      if (r) {
        return this.#e[e] = il(r);
      } else {
        return SC;
      }
    }
    setAll(e, t = CC, n, r) {
      if (n === null) {
        for (let n of t) {
          this.setHash(e, this.variantHash(n, r), null);
        }
        return;
      }
      let i = it(n.transformTemplate) ? n.transformTemplate?.({}, EC) : undefined;
      let a = n.__framer__presenceInitial ?? n.initial;
      let o = n.__framer__presenceAnimate ?? n.animate;
      let s = {
        initial: B(a) ? a : undefined,
        animate: B(o) ? o : undefined,
        transformTemplate: R(i) ? i : undefined
      };
      for (let n of t) {
        this.setHash(e, this.variantHash(n, r), s);
      }
    }
    clear() {
      this.entries.clear();
    }
    toObject() {
      return Object.fromEntries(this.entries);
    }
  };
  TC = new wC();
  EC = `__Appear_Animation_Transform__`;
  DC = `data-framer-appear-id`;
  OC = `data-framer-appear-animation`;
  kC = e => {
    if (zo()) {
      return {
        animate: ul(e.animate) ? e.animate : undefined,
        initial: ul(e.initial) ? e.initial : undefined,
        exit: undefined
      };
    }
  };
  AC = [`opacity`, `x`, `y`, `scale`, `rotate`, `rotateX`, `rotateY`, `skewX`, `skewY`, `transformPerspective`];
  jC = e => ({
    x: et(e?.x ?? 0),
    y: et(e?.y ?? 0),
    opacity: et(e?.opacity ?? 1),
    scale: et(e?.scale ?? 1),
    rotate: et(e?.rotate ?? 0),
    rotateX: et(e?.rotateX ?? 0),
    rotateY: et(e?.rotateY ?? 0),
    skewX: et(e?.skewX ?? 0),
    skewY: et(e?.skewY ?? 0),
    transformPerspective: et(e?.transformPerspective ?? 0)
  });
  MC = {
    x: 0,
    y: 0,
    scale: 1,
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    skewX: 0,
    skewY: 0,
    transformPerspective: 0
  };
  NC = {
    willChange: `transform`
  };
  Object.freeze(NC);
  PC = {};
  Object.freeze(PC);
  FC = new Set([`loopEffectEnabled`, `loopTransition`, `loop`, `loopRepeatType`, `loopRepeatDelay`, `loopPauseOffscreen`]);
  IC = () => {
    let e = r();
    c(() => () => {
      clearTimeout(e.current);
    }, []);
    return async t => new Promise(n => {
      e.current = setTimeout(() => {
        n(true);
      }, t * 1000);
    });
  };
  LC = new Set([`speed`, `adjustPosition`, `offset`, `parallaxTransformEnabled`]);
  RC = new Set([`presenceInitial`, `presenceAnimate`, `presenceExit`]);
  zC = 1;
  BC = 4;
  VC = new Set([`threshold`, `animateOnce`, `opacity`, `targetOpacity`, `x`, `y`, `scale`, `transition`, `rotate`, `rotateX`, `rotateY`, `perspective`, `enter`, `exit`, `animate`, `styleAppearEffectEnabled`, `targets`, `scrollDirection`]);
  HC = [`animate`, `animate`];
  UC = {
    inputRange: [],
    outputRange: []
  };
  WC = new Set([`transformViewportThreshold`, `styleTransformEffectEnabled`, `transformTargets`, `spring`, `transformTrigger`]);
  GC = (e, t) => {
    let n = e?.[0]?.target;
    if (t) {
      return {
        opacity: n?.opacity ?? 1
      };
    } else {
      return n;
    }
  };
  KC = () => ({
    opacity: [],
    x: [],
    y: [],
    scale: [],
    rotate: [],
    rotateX: [],
    rotateY: [],
    skewX: [],
    skewY: [],
    transformPerspective: []
  });
  qC = [0, 1];
  JC = {
    parallax: LC,
    styleAppear: VC,
    styleTransform: WC,
    loop: FC,
    presence: RC
  };
  YC = U_(JC);
  XC = e => e.reduce((e, t) => e += t, 0);
  ZC = e => e.reduce((e, t) => e *= t, 1);
  QC = `current`;
  $C = e => g.forwardRef((t, n) => {
    if (t.__withFX) {
      return _(e, {
        ...t,
        animate: undefined,
        initial: undefined,
        exit: undefined,
        ref: n
      });
    }
    let r = kC(t);
    if (r) {
      return _(e, {
        ...t,
        ...r,
        ref: n
      });
    }
    let {
      parallax: i = {},
      styleAppear: a = {},
      styleTransform: o = {},
      presence: s = {},
      loop: c = {},
      forwardedProps: l,
      targetOpacityValue: u,
      withPerspective: d,
      inSmartComponent: f = false
    } = Nl(t);
    let p = Xs(n);
    let {
      values: m,
      style: h
    } = yl(s, p, f, t.style, t[ie]);
    let {
      values: v,
      style: y
    } = hl(i, p, t.style?.visibility);
    let {
      values: b,
      style: x
    } = jl(o, p);
    let {
      values: S,
      style: C
    } = Dl(a, p);
    let {
      values: w,
      style: T
    } = pl(c, p);
    let E = g.useMemo(() => {
      let e = new Ye(u ?? 1);
      return {
        scale: [S.scale, w.scale, m.scale, b.scale],
        opacity: [S.opacity, w.opacity, m.opacity, e, b.opacity],
        x: [S.x, w.x, m.x, b.x],
        y: [S.y, w.y, v.y, m.y, b.y],
        rotate: [S.rotate, w.rotate, m.rotate, b.rotate],
        rotateX: [S.rotateX, w.rotateX, m.rotateX, b.rotateX],
        rotateY: [S.rotateY, w.rotateY, m.rotateY, b.rotateY],
        skewX: [S.skewX, w.skewX, m.skewX, b.skewX],
        skewY: [S.skewY, w.skewY, m.skewY, b.skewY],
        transformPerspective: [b.transformPerspective, S.transformPerspective]
      };
    }, [u, b, v, S, w, m]);
    Fl(t.style, E);
    let D = L(E.scale, ZC);
    let O = L(E.opacity, ZC);
    let k = L(E.x, XC);
    let A = L(E.y, XC);
    let j = L(E.rotate, XC);
    let M = L(E.rotateX, XC);
    let ee = L(E.rotateY, XC);
    let te = L(E.skewX, XC);
    let N = L(E.skewY, XC);
    let ne = L(E.transformPerspective, XC);
    let {
      drag: P,
      dragConstraints: re
    } = l;
    hs(P && Pl(re) ? re : undefined);
    let ae = {
      opacity: O,
      scale: D,
      x: k,
      y: A,
      rotate: j,
      rotateX: M,
      rotateY: ee,
      skewX: te,
      skewY: N
    };
    if (ct(d)) {
      ae.transformPerspective = ne;
    }
    let oe = Il(t.animate) ? t.animate : undefined;
    let se = Il(t.initial) ? t.initial : undefined;
    let ce = Il(t.exit) ? t.exit : undefined;
    let le = f && !s.presenceInitial ? {
      initial: se,
      animate: oe,
      exit: ce
    } : {};
    return _(e, {
      ...l,
      ...le,
      __withFX: true,
      style: {
        ...t.style,
        ...y,
        ...x,
        ...T,
        ...ae,
        ...C,
        ...h
      },
      values: m,
      ref: p
    });
  });
  ew = a({});
  tw = g.createContext({});
  nw = g.forwardRef(function ({
    width: e,
    height: t,
    y: n,
    children: r,
    ...i
  }, a) {
    let o = g.useMemo(() => ({
      width: e,
      height: t,
      y: n
    }), [e, t, n]);
    let s = el(a);
    return _(tw.Provider, {
      value: o,
      children: s(r, i)
    });
  });
  rw = e => g.forwardRef((t, n) => _(e, {
    layoutId: ps(t),
    ...t,
    layoutIdKey: undefined,
    duplicatedFrom: undefined,
    ref: n
  }));
  iw = false;
  aw = class extends v {
    state = {
      error: undefined
    };
    static getDerivedStateFromError(e) {
      return {
        error: e
      };
    }
    componentDidCatch(e, t) {
      if (!zl(e)) {
        return;
      }
      let n = t?.componentStack;
      console.error(`Caught an error in SynchronousSuspenseErrorBoundary:

`, e, `

Component stack:
`, n, `

This error indicates a state update wasn’t wrapped with \`startTransition\`. Some of the UI might flash as a result. ${_t(`If you are the author of this website, update external components and check recently added custom code or code overrides.`)}`);
      let r = e instanceof Error && typeof e.stack == `string` ? e.stack : undefined;
      _n(`published_site_load_recoverable_error`, {
        message: String(e),
        stack: r,
        componentStack: r ? undefined : n
      });
    }
    render() {
      let e = this.state.error;
      if (e === undefined) {
        return this.props.children;
      }
      if (!zl(e)) {
        throw e;
      }
      iw = true;
      return this.props.children;
    }
  };
  ow = f === undefined ? null : new Promise(() => {});
  sw = _(Bl, {});
  cw = a(false);
  cw.displayName = `DisableSuspenseSuspenseThatPreservesDomContext`;
  lw = _(Hl, {});
  uw = class extends v {
    state = {
      hasError: false
    };
    static getDerivedStateFromError() {
      return {
        hasError: true
      };
    }
    componentDidCatch(e, t) {
      Wl(this.props.getErrorMessage(), t?.componentStack);
      Ul(e, t);
    }
    render() {
      let {
        children: e,
        fallback: t = lw
      } = this.props;
      let {
        hasError: n
      } = this.state;
      if (n) {
        return t;
      } else {
        return e;
      }
    }
  };
  dw = class extends v {
    state = {
      hasError: false
    };
    componentDidCatch(e, t) {
      let n = t?.componentStack;
      console.error(`Error in component (see previous log). This component has been hidden. Please check any custom code or code overrides to fix.`, n);
      this.setState({
        hasError: true
      });
      Ul(e, t);
    }
    render() {
      let {
        children: e
      } = this.props;
      let {
        hasError: t
      } = this.state;
      if (t) {
        return null;
      } else {
        return e;
      }
    }
  };
  fw = g.createContext(undefined);
  pw = `code-crash:`;
  mw = rw(g.forwardRef(function ({
    children: e,
    layoutId: t,
    as: n,
    scopeId: r,
    nodeId: i,
    isAuthoredByUser: a,
    isModuleExternal: o,
    inComponentSlot: s,
    ...c
  }, l) {
    let u = za(() => t ? `${t}-container` : undefined);
    let d = ss(n);
    let f = iu(g.Children.map(e, e => g.isValidElement(e) ? g.cloneElement(e, {
      layoutId: t
    }) : e), r, i, a, o, s);
    return _(d, {
      layoutId: u,
      ...c,
      ref: l,
      children: _(sS.Provider, {
        value: true,
        children: _(fy.Provider, {
          value: i ?? null,
          children: _(Ra, {
            enabled: false,
            children: _(qe, {
              id: t ?? ``,
              inherit: c.layout ? true : `id`,
              children: f
            })
          })
        })
      })
    });
  }));
  hw = g.forwardRef(function (e, t) {
    let {
      as: n,
      children: r,
      scopeId: i,
      nodeId: a,
      isAuthoredByUser: o,
      rendersWithMotion: s,
      isModuleExternal: c,
      inComponentSlot: l,
      ...u
    } = e;
    let d = iu(r, i, a, o, c, l);
    let f = e.as ?? `div`;
    if (e.rendersWithMotion) {
      let n = ss(f);
      return _(fy.Provider, {
        value: a ?? null,
        children: _(n, {
          ...u,
          ref: t,
          style: e.style,
          children: d
        })
      });
    } else {
      let n = f;
      let {
        layoutId: r,
        layoutDependency: i,
        ...o
      } = u;
      return _(fy.Provider, {
        value: a ?? null,
        children: _(n, {
          ...o,
          ref: t,
          style: e.style,
          children: d
        })
      });
    }
  });
  gw = a({
    onRegisterCursors: () => () => {},
    registerCursors: () => {}
  });
  _w = `framer-cursor-none`;
  vw = `framer-pointer-events-none`;
  yw = x(function ({
    children: e
  }) {
    let t = za(() => {
      let e = new Set();
      let t = {};
      let n = new Map();
      return {
        onRegisterCursors: n => {
          n(t);
          e.add(n);
          return () => e.delete(n);
        },
        registerCursors: (r, i) => {
          n.set(i, Object.keys(r));
          t = au(n, t, r);
          for (let n of e) {
            n(t);
          }
          return () => {
            n.delete(i);
          };
        }
      };
    });
    let n = Ke();
    return T(gw.Provider, {
      value: t,
      children: [e, !n && _(Cw, {})]
    });
  });
  bw = nx(yw, [`.${_w}, .${_w} * { cursor: none !important; }`, `.${vw}, .${vw} * { pointer-events: none !important; }`], `framer-lib-cursors-host`);
  xw = {
    position: `fixed`,
    top: 0,
    left: 0,
    zIndex: 13,
    pointerEvents: `none`
  };
  Sw = `data-framer-portal-id`;
  Cw = x(function () {
    let {
      onRegisterCursors: e
    } = w(gw);
    let [t, n] = d(false);
    let i = se(0);
    let a = se(0);
    let o = se(0);
    let s = r(null);
    let l = r({
      cursors: {},
      cursorHash: undefined
    });
    let u = ms();
    M(() => {
      let e = K.matchMedia(`(any-hover: none)`);
      function t(e) {
        if (e.matches) {
          m(() => n(false));
        } else {
          n(true);
        }
      }
      e.addEventListener(`change`, t);
      if (!e.matches) {
        n(true);
      }
      return () => {
        e.removeEventListener(`change`, t);
      };
    }, []);
    c(() => {
      if (!t) {
        return;
      }
      let e = 0;
      let n = 0;
      function r() {
        i.set(e);
        a.set(n);
        je(o, 1, {
          type: `tween`,
          duration: 0.2
        });
      }
      let c = () => {
        if (st(l.current.cursors)) {
          return;
        }
        let t = lu(e, n);
        if (t !== l.current.cursorHash) {
          l.current.cursorHash = t;
          Me.update(() => u());
        }
      };
      function d(t) {
        if (t.pointerType === `touch`) {
          Be(c);
          return;
        }
        Me.read(c, true);
        e = t.clientX;
        n = t.clientY;
        Me.update(r);
      }
      function f(e) {
        if (e.target === s.current || !s.current) {
          return;
        }
        let t = new PointerEvent(e.type, {
          bubbles: true,
          cancelable: e.cancelable,
          pointerType: e.pointerType,
          pointerId: e.pointerId,
          composed: e.composed,
          isPrimary: e.isPrimary,
          buttons: e.buttons,
          button: e.button
        });
        Me.update(() => {
          s.current?.dispatchEvent(t);
        });
      }
      K.addEventListener(`pointermove`, d);
      document.addEventListener(`pointerdown`, f);
      document.addEventListener(`pointerup`, f);
      Me.read(c, true);
      return () => {
        K.removeEventListener(`pointermove`, d);
        document.removeEventListener(`pointerdown`, f);
        document.removeEventListener(`pointerup`, f);
        Be(c);
      };
    }, [o, i, a, u, t]);
    c(() => {
      if (!t) {
        return;
      }
      function e() {
        je(o, 0, {
          type: `tween`,
          duration: 0.2
        });
      }
      document.addEventListener(`mouseleave`, e);
      K.addEventListener(`blur`, e);
      return () => {
        document.removeEventListener(`mouseleave`, e);
        K.removeEventListener(`blur`, e);
      };
    }, [o, t]);
    M(() => {
      function t(e) {
        l.current.cursors = e;
        l.current.cursorHash = st(e) ? null : lu(i.get(), a.get());
        u();
      }
      let n = e(t);
      return () => {
        n();
        document.body.classList.toggle(_w, false);
      };
    }, [i, a, e, u]);
    let {
      cursors: f,
      cursorHash: p
    } = l.current;
    let h = p ? f[p] : null;
    let g = ou(h);
    M(() => {
      if (t) {
        document.body.classList.toggle(_w, g);
      }
    }, [g, t]);
    let v = h?.component;
    let y = h?.transition ?? {
      duration: 0
    };
    let b = y.duration === undefined ? y : {
      ...y,
      duration: y.duration * 1000
    };
    let x = I(i, b);
    let S = I(a, b);
    let T = L(() => x.get() + (h?.offset?.x ?? 0));
    let D = L(() => S.get() + (h?.offset?.y ?? 0));
    let O = h?.alignment;
    let k = h?.placement;
    let A = C((e, t) => `translate(${cu(k, O)}) ${t}`, [O, k]);
    if (!t || !h || !v) {
      return null;
    } else {
      return _(E, {
        children: _(v, {
          transformTemplate: A,
          style: {
            ...xw,
            x: T,
            y: D,
            opacity: o
          },
          globalTapTarget: true,
          variant: h?.variant,
          ref: s,
          className: vw
        })
      });
    }
  });
  ww = `webPageId`;
  Tw = class {
    collectedLinks = new Map();
    nestingInfo = new Map();
    clear() {
      this.collectedLinks.clear();
      this.nestingInfo.clear();
    }
    getLinks() {
      let e = new Map();
      for (let [t, n] of this.nestingInfo) {
        let r = this.collectedLinks.get(t);
        V(r, `Outer link not found: ${t}`);
        let i = Array.from(n).map(e => {
          let t = this.collectedLinks.get(e);
          V(t, `Inner link not found: ${e}`);
          return t;
        });
        e.set(r, i);
      }
      return e;
    }
    collectNestedLink(e, t) {
      if (A_ && !Vn() || !e.nodeId || !t.nodeId) {
        return;
      }
      this.collectedLinks.set(fu(e), e);
      this.collectedLinks.set(fu(t), t);
      let n = this.nestingInfo.get(fu(e)) ?? new Set();
      n.add(fu(t));
      this.nestingInfo.set(fu(e), n);
    }
  };
  Ew = new Tw();
  Dw = `element`;
  Ow = `collection`;
  kw = `collectionItemId`;
  Aw = `pathVariables`;
  jw = `framer/page-link,`;
  Mw = a(undefined);
  Nw = `--text-selection-color`;
  Pw = `--text-selection-background-color`;
  Fw = nx(Au, (e, t) => ku(t?.triggerId), `InjectSelectionStyle`);
  Iw = `overlay`;
  Lw = `template-overlay`;
  Rw = g.forwardRef(function ({
    Component: e,
    ...t
  }, n) {
    if (e) {
      return _(e, {
        ...t,
        ref: n
      });
    } else {
      return null;
    }
  });
  zw = class extends v {
    state = {
      error: undefined
    };
    message = `Made UI non-interactive due to an error.`;
    messageFatal = `Fatal error.`;
    static getDerivedStateFromError(e) {
      return {
        error: e
      };
    }
    componentDidCatch(e) {
      f.__framer_hadFatalError = true;
      if (`cause` in e) {
        e = e.cause;
      }
      console.error(_t(j_ ? this.message : this.messageFatal, e));
      if (Math.random() > 0.5) {
        return;
      }
      let t = e instanceof Error && typeof e.stack == `string` ? e.stack : null;
      _n(`published_site_load_error`, {
        message: String(e),
        stack: t
      });
    }
    render() {
      let e = this.state.error;
      if (!e) {
        return this.props.children;
      }
      let t = `cause` in e ? e.cause : e;
      let n = /-->/gu;
      let r = j_ && document.getElementById(`main`)?.innerHTML || ``;
      return _(`div`, {
        style: {
          display: `contents`
        },
        suppressHydrationWarning: true,
        dangerouslySetInnerHTML: {
          __html: `<!-- DOM replaced by GracefullyDegradingErrorBoundary due to "${t.message.replace(n, `--!>`)}". ${_t()}: --><!-- Stack: ${e.stack?.replace(n, `--!>`)} -->${r}`
        }
      });
    }
  };
  Bw = /:([a-z]\w*)/gi;
  Vw = a(undefined);
  Hw = 500;
  Uw = 0.9;
  Ww = 1.7;
  Gw = 4;
  Kw = Infinity;
  qw = new WeakMap();
  Jw = new Set();
  Yw = new Map();
  Xw = !Wv || typeof IntersectionObserver > `u` ? null : Bu();
  Zw = Pu(b(function ({
    children: e,
    href: n,
    openInNewTab: r,
    smoothScroll: i,
    clickTrackingId: a,
    relValues: o,
    preserveParams: s,
    nodeId: c,
    scopeId: l,
    motionChild: u,
    ...d
  }, f) {
    let p = Rt();
    let m = Bt();
    let h = Ru();
    let {
      activeLocale: g,
      locales: _
    } = $r();
    let v = qu();
    let b = Zn();
    let x = pu();
    let S = Ju({
      nodeId: c,
      clickTrackingId: a,
      router: p,
      href: n,
      activeLocale: g
    });
    let C = t(() => {
      if (!n) {
        return {};
      }
      let e = du(n) ? n : bu(n);
      if (!e) {
        return {};
      }
      if (R(e)) {
        return Qu(e, p, m, {
          openInNewTab: r,
          trackLinkClick: S,
          rel: o?.join(` `),
          preserveParams: s,
          smoothScroll: i
        }, b, g?.id, _, h);
      }
      let {
        unresolvedPathSlugs: t,
        unresolvedHashSlugs: a
      } = e;
      let c = v(t, a, g);
      if (mt(c)) {
        throw c;
      }
      let {
        routeId: l,
        href: u,
        elementId: d,
        pathVariables: f,
        locale: y
      } = Fu(p, m, e, g, c, h);
      let x = Hu(r, true);
      let C = x === `_blank`;
      let w = {
        pathVariables: f,
        locale: y
      };
      let T = e => Xu(p, l, () => b(l, w, false, !C), d, f, i, e);
      return {
        href: u,
        target: x,
        onClick: Zu(u, S, T),
        "data-framer-page-link-current": m && zu(m, e, h) || undefined,
        navigate: T,
        preload: () => b(l, w, true, !C),
        _routeId: l,
        _pathVariables: f,
        _locale: y
      };
    }, [n, p, g, h, r, m, i, S, o, _, s, v, b]);
    let w = Xs(y(e) && `ref` in e ? e.ref : undefined);
    let {
      navigate: T,
      preload: E,
      _routeId: D,
      _pathVariables: O,
      _locale: k,
      ...A
    } = C;
    Zs(w, e => {
      if (e !== null && !!D && !!E && !x) {
        return Xw?.(e, E, `${D}:${k?.id}:${JSON.stringify(O)}`);
      }
    }, [E, D, O, k, x]);
    let j = !!T;
    return Cu(el(f).cloneAsArray(e, e => $u(e, {
      ...d,
      ...td(A, u, j)
    }, w)), l, c, n, C, w);
  }));
  Qw = `framer`;
  $w = 3;
  eT = 30;
  tT = 10000;
  nT = `__framer`;
  rT = `3`;
  iT = [`website`, `company`, `message`, `subject`, `title`, `description`, `feedback`, `notes`, `details`, `remarks`, `comments`];
  aT = Date.now();
  oT = {
    name: 0,
    value: 1,
    setAttribute: 2,
    valueProperty: 3,
    isInputEventTrusted: 4,
    inputChangeTimeSinceModuleLoad: 5,
    wasFilledBeforeHydration: 6
  };
  sT = {
    fieldData: 0,
    fieldCount: 1,
    fieldFilledCount: 2,
    hpVersion: 3,
    siteId: 4,
    timeToSubmissionSinceModuleLoad: 5
  };
  cT = () => ((Date.now() - aT) / 1000).toFixed(2);
  lT = ({
    inputStateRef: e
  }) => {
    let {
      inputRef: t,
      originalName: n
    } = e;
    g.useLayoutEffect(() => {
      let n = t.current;
      if (!n) {
        return;
      }
      let r = e.methodsUsed;
      if (n.value) {
        r.wasFilledBeforeHydration = true;
      }
    }, [t, e]);
    g.useEffect(() => {
      let n = t.current;
      if (!n) {
        return;
      }
      let r = e.methodsUsed;
      let i = Element.prototype.setAttribute;
      let a = i.bind(n);
      n.setAttribute = function (e, t) {
        if (e === `value`) {
          r.setAttribute = true;
          r.inputChangeTimeSinceModuleLoad = cT();
        }
        a(e, t);
      };
      let o = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, `value`);
      if (o) {
        Object.defineProperty(n, "value", {
          configurable: true,
          enumerable: true,
          get: function () {
            return o.get?.call(this) ?? ``;
          },
          set: function (e) {
            r.valueProperty = true;
            r.inputChangeTimeSinceModuleLoad = cT();
            o.set?.call(this, e);
          }
        });
      }
      let s = e => {
        r.isInputEventTrusted = e.isTrusted;
        r.inputChangeTimeSinceModuleLoad = cT();
      };
      n.addEventListener(`input`, s);
      return () => {
        n.setAttribute = i.bind(n);
        if (o) {
          Object.defineProperty(n, "value", o);
        }
        n.removeEventListener(`input`, s);
      };
    }, [t, e]);
    return _(`input`, {
      ref: t,
      type: `text`,
      name: n,
      suppressHydrationWarning: true,
      tabIndex: -1,
      autoComplete: `one-time-code`,
      "aria-hidden": `true`,
      style: {
        position: `absolute`,
        transform: `scale(0)`
      },
      defaultValue: ``,
      "data-1p-ignore": true,
      "data-lpignore": `true`,
      "data-form-type": `other`,
      "data-bwignore": true
    });
  };
  uT = {
    state: `pending`
  };
  dT = {
    state: `success`
  };
  fT = {
    state: `incomplete`
  };
  pT = {
    state: `complete`
  };
  mT = {
    state: `error`
  };
  hT = g.createContext(undefined);
  gT = g.forwardRef(function ({
    action: e,
    children: t,
    redirectUrl: n,
    onSuccess: r,
    onError: i,
    onLoading: a,
    submitTrackingId: o,
    nodeId: s,
    ...c
  }, l) {
    let u = g.useRef(null);
    let d = l ?? u;
    let {
      states: f,
      convertHoneypotFieldsForSubmission: p,
      replaceHoneypotWithMetadata: h
    } = ud();
    let v = Rt();
    let y = Bt();
    let b = Ru();
    let x = On();
    let [S, C] = g.useReducer(md, fT);
    let {
      activeLocale: E,
      locales: D
    } = $r();
    let O = w(hT);
    let k = g.useRef({
      onSuccess: r,
      onError: i,
      onLoading: a
    });
    k.current = {
      onSuccess: r,
      onError: i,
      onLoading: a
    };
    let A = g.useRef(false);
    async function j(e) {
      if (R(e)) {
        let t = Iu(v, e, b, D);
        if (!t) {
          _d(e, d);
          return;
        }
        let {
          routeId: n,
          elementId: r,
          pathVariables: i
        } = t;
        v.navigate?.(n, r, i);
        return;
      }
      V(du(e), () => `Expected link to be either a LinkToWebPage or a string: ${JSON.stringify(e)}`);
      let t = await Gu(e.unresolvedPathSlugs, e.unresolvedHashSlugs, E, x);
      let {
        routeId: n,
        elementId: r,
        pathVariables: i
      } = Fu(v, y, e, E, t, b);
      v.navigate?.(n, r, i);
    }
    let M = async t => {
      t.preventDefault();
      if (!e || !O || A.current) {
        return;
      }
      A.current = true;
      p();
      let r = new FormData(t.currentTarget);
      let i = od(t.currentTarget);
      await Uv({
        priority: `user-visible`,
        continueAfter: `paint`
      });
      h(r);
      m(() => C({
        type: `submit`
      }));
      ld(r, K.document);
      for (let [e, t] of r) {
        if (t instanceof File) {
          r.delete(e);
        }
      }
      try {
        k.current.onLoading?.();
        fd({
          router: v,
          nodeId: s,
          submitTrackingId: o,
          activeLocale: E
        });
        await yd(e, r, i, O);
        m(() => C({
          type: `success`
        }));
        k.current.onSuccess?.();
        if (n) {
          await j(n);
        }
      } catch (e) {
        m(() => C({
          type: `error`
        }));
        k.current.onError?.();
        console.error(e);
      }
      A.current = false;
    };
    let ee = e => {
      let {
        target: t,
        currentTarget: n,
        key: r
      } = e;
      if (!(t instanceof HTMLTextAreaElement)) {
        if (r === `Enter` && n.checkValidity()) {
          e.preventDefault();
          M(e);
        }
      }
    };
    let te = async e => {
      let t = e.currentTarget;
      await Uv({
        priority: `background`,
        continueAfter: `paint`
      });
      m(() => C({
        type: vd(t) ? `incomplete` : `complete`
      }));
    };
    return T(P.form, {
      ...c,
      onSubmit: hd(S) ? M : gd,
      onKeyDown: ee,
      onChange: te,
      ref: d,
      children: [t(S), _(dd, {
        states: f
      })]
    });
  });
  _T = `__framer_force_showing_editorbar_since`;
  vT = class extends v {
    state = {
      error: undefined
    };
    static getDerivedStateFromError(e) {
      return {
        error: e
      };
    }
    render() {
      if (this.state.error) {
        return null;
      } else {
        return this.props.children;
      }
    }
  };
  yT = () => {
    try {
      return !!localStorage[_T];
    } catch {
      return false;
    }
  };
  bT = () => !yT();
  xT = (() => {
    let e = a(undefined);
    e.displayName = `TriggerStateContext`;
    return e;
  })();
  ST = `main`;
  CT = `framerGeneratedPage`;
  wT = `<!-- Start of headStart -->`;
  TT = `<!-- End of headStart -->`;
  ET = `<!-- Start of headEnd -->`;
  DT = `<!-- End of headEnd -->`;
  OT = `<!-- Start of bodyStart -->`;
  kT = `<!-- End of bodyStart -->`;
  AT = `<!-- Start of bodyEnd -->`;
  jT = `<!-- End of bodyEnd -->`;
  MT = g.createContext(undefined);
  NT = null;
  PT = null;
  N_(Bd);
  FT = (e, t, n, i, a, o) => {
    let s = w(hT);
    let l = r();
    let u = On();
    let d = r(true);
    c(() => {
      function r() {
        if (!NT || !PT) {
          Bd();
        }
        let r = n ? new URL(n, K.location.href) : K.location;
        let c = {
          version: pv,
          abTestId: e?.abTestId,
          framerSiteId: s ?? null,
          webPageId: e?.abTestingVariantId ?? t,
          routePath: e?.path || `/`,
          collectionItemId: null,
          framerLocale: a?.code || null,
          referrer: null,
          url: r.href,
          hostname: r.hostname,
          pathname: r.pathname,
          search: r.search || null,
          hash: r.hash || null,
          timezone: NT,
          locale: PT
        };
        let l = d.current && o !== undefined ? o : undefined;
        if (e?.collectionId && i) {
          return (async () => {
            let t = l ?? null;
            if (l === undefined) {
              let n = e.collectionId && u?.get(e.collectionId);
              let [r] = Object.values(i);
              if (n && R(r)) {
                let e = n.getRecordIdBySlug(r, a || undefined);
                t = (mt(e) ? await e : e) ?? null;
              }
            }
            return {
              ...c,
              collectionItemId: t
            };
          })();
        } else {
          return c;
        }
      }
      (async () => {
        let e = l.current = r();
        let t = e instanceof Promise ? await e : e;
        l.current = t;
        if (d.current) {
          d.current = false;
        } else {
          _n(`published_site_pageview`, t, `eager`);
        }
      })();
      let c = async e => {
        if (e.persisted) {
          let e = l.current = r();
          let t = e instanceof Promise ? await e : e;
          l.current = t;
          _n(`published_site_pageview`, t, `eager`);
        }
      };
      f.addEventListener(`pageshow`, c);
      return () => {
        f.removeEventListener(`pageshow`, c);
      };
    }, [e, t, n, i, a, s, u, o]);
    return l;
  };
  IT = 0;
  LT = 500;
  RT = 200;
  zT = {
    status: `loading`,
    data: undefined
  };
  BT = 5000;
  VT = () => {};
  HT = class e {
    static cacheKey = `framer-fetch-client-cache`;
    responseValues = new Map();
    #e = new Map();
    #t = new Set();
    #n = new Map();
    #r = new Map();
    #i = new Map();
    #a = new Map();
    unmount() {
      for (let [e, t] of this.#a) {
        clearInterval(t);
        this.#a.delete(e);
      }
    }
    stopQueryRefetching(e) {
      let t = gf(e);
      let n = this.#a.get(t);
      if (n) {
        clearInterval(n);
        this.#a.delete(t);
      }
    }
    startQueryRefetching(e) {
      let t = gf(e);
      let n = this.#a.get(t);
      let r = this.#n.get(t);
      if (n || !r) {
        return;
      }
      let i = K.setInterval(() => {
        if (document.visibilityState === `hidden`) {
          return;
        }
        let n = this.#r.get(t);
        if (!!r && !!n) {
          this.fetchWithCache({
            ...e,
            cacheDuration: r
          });
        }
      }, r);
      this.#a.set(t, i);
    }
    hydrateCache() {
      try {
        let t = localStorage.getItem(e.cacheKey);
        if (!t) {
          return;
        }
        let n = JSON.parse(t);
        if (typeof n != `object`) {
          throw Error(`Invalid cache data`);
        }
        for (let e in n) {
          let t = n[e];
          if (!Array.isArray(t) || t.length !== 3) {
            throw Error(`Invalid cache data`);
          }
          let [r, i, a] = t;
          if (!bf(r, i)) {
            this.#r.set(e, r);
            this.#n.set(e, i);
            this.responseValues.set(e, {
              status: `success`,
              data: a
            });
          }
        }
      } catch {
        try {
          localStorage.removeItem(e.cacheKey);
        } catch {}
      }
    }
    setResponseValue(e, t) {
      this.responseValues.set(e, t);
      this.persistCache();
      let n = this.#e.get(e);
      if (n) {
        for (let e of n) {
          e();
        }
      }
    }
    persistCache = Xc(() => {
      let t = {};
      for (let [e, n] of this.responseValues) {
        if (!n || n.status !== `success`) {
          continue;
        }
        let r = this.#n.get(e);
        if (!r || r === 0) {
          continue;
        }
        let i = this.#r.get(e);
        if (i) {
          if (!i || !bf(i, r)) {
            t[e] = [i, r, n.data];
          }
        }
      }
      try {
        localStorage.setItem(e.cacheKey, JSON.stringify(t));
      } catch {}
    }, 500);
    async prefetch(e) {
      if (!Rn() || !hu(e.url, false)) {
        return;
      }
      let t = gf(e);
      this.#t.add(t);
      await this.fetchWithCache(e);
      let n = this.getValue(t);
      if (!n || n.status === `loading`) {
        throw Error(`Unexpected result status for prefetch`);
      }
      let r = this.#e.get(t);
      for (let e of r ?? []) {
        e();
      }
      let i = yf(n, e);
      if (e.resultOutputType === `image` && R(i)) {
        await pf(i).catch(VT);
      }
      return i;
    }
    async fetchWithCache(e) {
      if (!Rn()) {
        return;
      }
      let t = gf(e);
      let n = this.#i.get(t);
      if (n) {
        return n;
      }
      let r = this.#r.get(t);
      let i = r && bf(r, e.cacheDuration);
      if (this.responseValues.has(t) && !i) {
        return;
      }
      if (!this.responseValues.get(t)) {
        this.setResponseValue(t, zT);
      }
      let a = (async () => {
        try {
          let n = await fetch(e.url, {
            method: `GET`,
            credentials: e.credentials
          });
          if (!n.ok) {
            this.setResponseValue(t, {
              status: `error`,
              error: Error(`Invalid Response Status`),
              data: undefined
            });
            return;
          }
          let r = await n.json();
          this.setResponseValue(t, {
            status: `success`,
            data: r
          });
          this.#r.set(t, Date.now());
        } catch (e) {
          this.setResponseValue(t, {
            status: `error`,
            error: e,
            data: undefined
          });
        }
      })();
      this.#i.set(t, a);
      a.finally(() => {
        this.#i.delete(t);
      });
      return a;
    }
    getValue(e, t = false) {
      if (!t || !!this.#t.has(e)) {
        return this.responseValues.get(e);
      }
    }
    subscribe(e, t, n = false) {
      let {
        url: r,
        cacheDuration: i
      } = e;
      if (!hu(r, false)) {
        return VT;
      }
      let a = gf(e);
      let o = this.#n.get(a);
      if (!o || i < o) {
        this.#n.set(a, i);
      }
      if (!n) {
        this.startQueryRefetching(e);
        this.fetchWithCache(e);
      }
      let s = this.#e.get(a) ?? new Set();
      s.add(t);
      this.#e.set(a, s);
      return () => {
        let n = this.#e.get(a);
        if (n) {
          n.delete(t);
          if (n.size === 0) {
            this.#e.delete(a);
          }
          if (this.#e.size === 0) {
            this.stopQueryRefetching(e);
          }
        }
      };
    }
  };
  UT = a(undefined);
  WT = a(true);
  GT = ({
    children: e,
    client: t
  }) => {
    let [n] = d(() => t ?? new HT());
    let [r, i] = d(true);
    c(() => {
      n.hydrateCache();
      m(() => {
        i(false);
      });
      return () => n.unmount();
    }, [n]);
    return _(WT.Provider, {
      value: r,
      children: _(UT.Provider, {
        value: n,
        children: e
      })
    });
  };
  Ue.WillChange = Qe;
  KT = Pu(b(function ({
    links: e,
    children: t,
    ...n
  }, r) {
    return el(r)(t(Sf(t => e.map(t), [e])), n);
  }));
  qT = {
    priority: undefined,
    canYield: true
  };
  JT = {
    cast(e, t) {
      switch (t.type) {
        case `array`:
          return Vf(e, t);
        case `boolean`:
          return Uf(e);
        case `color`:
          return Kf(e);
        case `date`:
          return Jf(e);
        case `enum`:
          return Xf(e);
        case `file`:
          return Qf(e);
        case `link`:
          return ep(e);
        case `number`:
          return np(e);
        case `object`:
          return ap(e, t);
        case `responsiveimage`:
          return sp(e);
        case `richtext`:
          return lp(e);
        case `string`:
          return pp(e);
        case `vectorsetitem`:
          return dp(e);
        case `unknown`:
          return e;
        default:
          H(t, `Unsupported cast`);
      }
    },
    parse(e) {
      if (at(e)) {
        return {
          type: `boolean`,
          value: e
        };
      } else if (dt(e)) {
        return {
          type: `date`,
          value: e.toISOString()
        };
      } else if (z(e)) {
        return {
          type: `number`,
          value: e
        };
      } else if (R(e)) {
        return {
          type: `string`,
          value: e
        };
      } else if (ot(e)) {
        return {
          type: `array`,
          value: e.map(JT.parse)
        };
      } else {
        return null;
      }
    },
    equal(e, t, n) {
      return e?.type === t?.type && hp(e, t, n) === 0;
    },
    lessThan(e, t, n) {
      return e?.type === t?.type && hp(e, t, n) < 0;
    },
    lessThanOrEqual(e, t, n) {
      return e?.type === t?.type && hp(e, t, n) <= 0;
    },
    greaterThan(e, t, n) {
      return e?.type === t?.type && hp(e, t, n) > 0;
    },
    greaterThanOrEqual(e, t, n) {
      return e?.type === t?.type && hp(e, t, n) >= 0;
    },
    in(e, t, n) {
      return t?.type === `array` && t.value.some(t => JT.equal(t, e, n));
    },
    indexOf(e, t, n) {
      if (e?.type === `array`) {
        return e.value.findIndex(e => JT.equal(e, t, n));
      } else {
        return -1;
      }
    },
    contains(e, t, n) {
      let r = mp(e);
      let i = mp(t);
      if (lt(r) || lt(i)) {
        return false;
      } else {
        if (n.type === 0) {
          r = r.toLowerCase();
          i = i.toLowerCase();
        }
        return r.includes(i);
      }
    },
    startsWith(e, t, n) {
      let r = mp(e);
      let i = mp(t);
      if (lt(r) || lt(i)) {
        return false;
      } else {
        if (n.type === 0) {
          r = r.toLowerCase();
          i = i.toLowerCase();
        }
        return r.startsWith(i);
      }
    },
    endsWith(e, t, n) {
      let r = mp(e);
      let i = mp(t);
      if (lt(r) || lt(i)) {
        return false;
      } else {
        if (n.type === 0) {
          r = r.toLowerCase();
          i = i.toLowerCase();
        }
        return r.endsWith(i);
      }
    },
    length(e) {
      switch (e?.type) {
        case `array`:
          return e.value.length;
      }
      return 0;
    },
    stringify(e) {
      if (e === null) {
        return `null`;
      }
      switch (e.type) {
        case `array`:
          return `[${e.value.map(JT.stringify).join(`, `)}]`;
        case `boolean`:
        case `number`:
          return String(e.value);
        case `string`:
          return `'${e.value}'`;
        case `enum`:
          return `'${e.value}' /* Enum */`;
        case `color`:
          return `'${e.value}' /* Color */`;
        case `date`:
          return `'${e.value}' /* Date */`;
        case `richtext`:
          return `RichText`;
        case `vectorsetitem`:
          return `VectorSetItem`;
        case `responsiveimage`:
          return `ResponsiveImage`;
        case `file`:
          return `File`;
        case `link`:
          if (R(e.value)) {
            return `'${e.value}' /* Link */`;
          } else {
            return `Link`;
          }
        case `object`:
          return `Object`;
        default:
          H(e);
      }
    }
  };
  YT = {
    type: `unknown`,
    isNullable: true
  };
  XT = class {
    constructor(e, t) {
      this.collection = e;
      this.locale = t;
      let n = Ro(e);
      V(n, `Collection does not have properties`);
      let r = {
        id: {
          type: `string`,
          isNullable: false
        }
      };
      let i = Object.entries(n);
      for (let [e, t] of i) {
        if (!t) {
          continue;
        }
        let n = t.type;
        V(n !== `array`, `Array properties are not supported`);
        V(n !== `object`, `Object properties are not supported`);
        r[e] = {
          type: n,
          isNullable: true
        };
      }
      this.schema = r;
    }
    collection;
    locale;
    schema;
    indexes = [];
    getDatabaseItem(e, t) {
      let n = {};
      let r = Number(t);
      for (let t in this.schema) {
        let i = e[t];
        if (ut(i)) {
          continue;
        }
        let a = this.schema[t];
        if (!ct(a)) {
          V(a.type !== `unknown`, `Invalid definition type`);
          if (a.type === `richtext`) {
            n[t] = {
              type: a.type,
              value: {
                itemIndex: r,
                key: t
              }
            };
            continue;
          }
          n[t] = {
            type: a.type,
            value: i
          };
        }
      }
      return {
        pointer: t,
        data: n
      };
    }
    async resolveRichText(e) {
      let {
        itemIndex: t,
        key: n
      } = e;
      let r = (await gp(this.collection, this.locale))[t]?.[n];
      if (X_.is(r)) {
        return r.readMaybeAsync();
      } else {
        return r;
      }
    }
    async scanItems(e) {
      let t = await gp(this.collection, this.locale);
      let n = [];
      for (let r = 0; r < t.length; r++) {
        let i = Df(e);
        if (i) {
          await i;
        }
        let a = t[r];
        V(a, `Can't find collection item`);
        let o = String(r);
        n.push(this.getDatabaseItem(a, o));
      }
      return n;
    }
    async resolveItems(e, t) {
      let n = await gp(this.collection, this.locale);
      let r = [];
      for (let i of e) {
        let e = Df(t);
        if (e) {
          await e;
        }
        let a = n[Number(i)];
        V(a, `Can't find collection item`);
        r.push(this.getDatabaseItem(a, i));
      }
      return r;
    }
    compareItems(e, t) {
      return Number(e.pointer) - Number(t.pointer);
    }
  };
  ZT = new Map();
  QT = new WeakMap();
  $T = `$r_`;
  eE = new Map();
  tE = class {
    collections;
    priority;
    constructor(e, t, n) {
      this.collections = kp(e, t);
      this.priority = Cp(n);
    }
    *resolveArrayValue(e) {
      return yield* Mf(e.value.map(e => this.resolveValue(e)));
    }
    *resolveObjectValue(e) {
      let t = {};
      for (let n in e.value) {
        let r = e.value[n];
        t[n] = this.resolveValue(r);
      }
      return yield* jf(t);
    }
    richTextCache = new WeakMap();
    loadRichTextValue(e) {
      let t = e.value;
      V(Ep(t), `Rich text pointer must be wrapped`);
      let n = this.collections.get(t.collectionId);
      V(n, `Can't find collection for rich text pointer`);
      let r = this.richTextCache.get(n) ?? new Map();
      this.richTextCache.set(n, r);
      let i = r.get(t.pointer);
      if (i) {
        return i;
      }
      let a = n.resolveRichText(t.pointer);
      r.set(t.pointer, a);
      return a;
    }
    preloadRichTextValue(e) {
      this.loadRichTextValue(e);
    }
    *resolveRichTextValue(e) {
      let t = this.loadRichTextValue(e);
      if (pt(t)) {
        return yield t;
      } else {
        return t;
      }
    }
    vectorSetItemCache = new WeakMap();
    loadVectorSetItemValue(e) {
      let t = e.value;
      V(Op(t), `Vector set item pointer must be wrapped`);
      let n = this.collections.get(t.collectionId);
      V(n, `Can't find collection for vector set item pointer`);
      V(n.resolveVectorSetItem, `Can't resolve vector set item pointer`);
      let r = this.vectorSetItemCache.get(n) ?? new Map();
      this.vectorSetItemCache.set(n, r);
      let i = r.get(t.pointer);
      if (i) {
        return i;
      }
      let a = n.resolveVectorSetItem(t.pointer);
      r.set(t.pointer, a);
      return a;
    }
    preloadVectorSetItemValue(e) {
      this.loadVectorSetItemValue(e);
    }
    *resolveVectorSetItemValue(e) {
      let t = this.loadVectorSetItemValue(e);
      if (pt(t)) {
        return yield t;
      } else {
        return t;
      }
    }
    *resolveValue(e) {
      switch (e?.type) {
        case `array`:
          return yield* this.resolveArrayValue(e);
        case `object`:
          return yield* this.resolveObjectValue(e);
        case `richtext`:
          return yield* this.resolveRichTextValue(e);
        case `vectorsetitem`:
          return yield* this.resolveVectorSetItemValue(e);
      }
      return e?.value ?? null;
    }
  };
  nE = `index`;
  rE = class extends Set {
    merge(e) {
      for (let t of e) {
        this.add(t);
      }
    }
    equals(e) {
      if (this === e) {
        return true;
      }
      if (this.size !== e.size) {
        return false;
      }
      for (let t of this) {
        if (!e.has(t)) {
          return false;
        }
      }
      return true;
    }
    subsetOf(e) {
      if (this === e) {
        return true;
      }
      if (this.size > e.size) {
        return false;
      }
      for (let t of this) {
        if (!e.has(t)) {
          return false;
        }
      }
      return true;
    }
    getHash() {
      let e = [];
      for (let t of this) {
        e.push(t.id);
      }
      e.sort((e, t) => e - t);
      return G(this.name, ...e);
    }
  };
  iE = class {
    constructor(e, t, n) {
      this.id = e;
      this.name = t;
      this.data = n;
    }
    id;
    name;
    data;
    indexes = new oE();
    fields = new Q();
    fieldByName = new Map();
    addNamedField(e, t) {
      this.fields.add(t);
      this.fieldByName.set(e, t);
    }
    getFieldByName(e) {
      return this.fieldByName.get(e);
    }
  };
  aE = class {
    constructor(e, t, n, r, i, a) {
      this.id = e;
      this.data = t;
      this.collection = n;
      this.lookupNodes = r;
      this.constraint = i;
      this.ordering = a;
      for (let e in t.schema) {
        let t = n.getFieldByName(e);
        if (t) {
          this.resolvedFields.add(t);
        }
      }
    }
    id;
    data;
    collection;
    lookupNodes;
    constraint;
    ordering;
    resolvedFields = new Q();
  };
  oE = class extends rE {
    name = `Indexes`;
  };
  sE = class {
    constructor(e, t, n, r) {
      this.id = e;
      this.name = t;
      this.definition = n;
      this.collection = r;
    }
    id;
    name;
    definition;
    collection;
    getValue(e) {
      V(this.name, `Can only get value of field with a name`);
      let t = e.data[this.name];
      if (t) {
        return this.wrapPointers(t);
      } else {
        return null;
      }
    }
    wrapPointers(e) {
      switch (e?.type) {
        case `array`:
          return {
            type: `array`,
            value: e.value.map(e => this.wrapPointers(e))
          };
        case `object`:
          {
            let t = {};
            for (let n in e.value) {
              t[n] = this.wrapPointers(e.value[n]);
            }
            return {
              type: `object`,
              value: t
            };
          }
        case `richtext`:
          V(this.collection, `Rich text field must have a collection`);
          return {
            type: `richtext`,
            value: Tp(this.collection.data, e.value)
          };
        case `vectorsetitem`:
          V(this.collection, `Vector set item field must have a collection`);
          return {
            type: `vectorsetitem`,
            value: Dp(this.collection.data, e.value)
          };
      }
      return e;
    }
  };
  Q = class extends rE {
    name = `Fields`;
  };
  cE = class {
    constructor(e, t = `asc`) {
      this.field = e;
      this.direction = t;
    }
    field;
    direction;
    getHash() {
      return G(`OrderingField`, this.field.id, this.direction);
    }
  };
  lE = class {
    fields = [];
    constructor(e) {
      if (e) {
        this.merge(e);
      }
    }
    get length() {
      return this.fields.length;
    }
    getHash() {
      return G(`Ordering`, ...this.fields);
    }
    push(e) {
      this.fields.push(e);
    }
    merge(e) {
      this.fields.push(...e.fields);
    }
    equals(e) {
      return this === e || this.length === e.length && this.getHash() === e.getHash();
    }
    providedByFields(e) {
      for (let {
        field: t
      } of this.fields) {
        if (!e.has(t) && t.name !== nE) {
          return false;
        }
      }
      return true;
    }
  };
  uE = class {
    constructor(e, t) {
      this.ordering = e;
      this.resolvedFields = t;
    }
    ordering;
    resolvedFields;
    getHash() {
      return G(`RequiredProps`, this.ordering, this.resolvedFields);
    }
    get isMinimal() {
      return this.ordering.length === 0 && this.resolvedFields.size === 0;
    }
    canProvide(e) {
      return this.canProvideOrdering(e) && this.canProvideResolvedFields(e);
    }
    canProvideOrdering(e) {
      return this.ordering.length === 0 || e.canProvideOrdering(this.ordering);
    }
    canProvideResolvedFields(e) {
      return this.resolvedFields.size === 0 || e.canProvideResolvedFields(this.resolvedFields);
    }
  };
  dE = class e {
    constructor(e) {
      this.parent = e;
    }
    parent;
    node;
    takeNode() {
      let e = this.node;
      V(e, `Node is missing`);
      this.node = undefined;
      return e;
    }
    setNode(e) {
      V(!this.node, `Node already set`);
      this.node = e;
    }
    ordering;
    setOrdering(e) {
      this.ordering = e;
    }
    fields = [];
    fieldsByName = new Map();
    push() {
      return new e(this);
    }
    replace() {
      return new e(this.parent);
    }
    addField(e) {
      this.fields.push(e);
      let t = this.fieldsByName.get(e.name);
      if (t) {
        t.push(e);
      } else {
        this.fieldsByName.set(e.name, [e]);
      }
    }
    addFieldsFromScope(e) {
      for (let t of e.fields) {
        this.fields.push(t);
      }
      for (let [t, n] of e.fieldsByName) {
        let e = this.fieldsByName.get(t);
        if (e) {
          e.push(...n);
        } else {
          this.fieldsByName.set(t, n.slice());
        }
      }
    }
    resolveField(e, t) {
      let n = this.fieldsByName.get(e);
      if (n) {
        let e;
        for (let r of n) {
          if (!t || r.collectionName === t) {
            if (e) {
              throw Error(`Ambiguous fields`);
            }
            e = r;
          }
        }
        if (e) {
          return e;
        }
      }
      return this.parent?.resolveField(e, t);
    }
    has(e) {
      if (this.fieldsByName.get(e.name)?.includes(e)) {
        return true;
      } else {
        return this.parent?.has(e) ?? false;
      }
    }
    getRequiredOrdering() {
      return this.ordering ?? new lE();
    }
    getRequiredResolvedFields() {
      let e = new Q();
      for (let {
        field: t
      } of this.fields) {
        if (t.collection) {
          e.add(t);
        }
      }
      return e;
    }
    getRequiredProps() {
      return new uE(this.getRequiredOrdering(), this.getRequiredResolvedFields());
    }
    getNamedFields() {
      let e = {};
      for (let {
        name: t,
        field: n
      } of this.fields) {
        e[t] = n;
      }
      return e;
    }
    getSingleField() {
      V(this.fields.length === 1, `Scope must contain exactly one field`);
      let e = this.fields[0];
      V(e, `Field must exist`);
      return e.field;
    }
  };
  fE = 1000;
  $ = class e {
    constructor(e) {
      this.network = e;
    }
    network;
    static estimate(t, n) {
      let r = Np();
      let i = Pp();
      let a = t * r + n / i;
      return new e(a);
    }
    static max(t, n) {
      let r = Math.max(t.network, n.network);
      return new e(r);
    }
    static compare(e, t) {
      if (e.network < t.network) {
        return -1;
      } else {
        return +(e.network > t.network);
      }
    }
    add(e) {
      this.network += e.network;
      return this;
    }
    toString() {
      return `${this.network}ms`;
    }
  };
  pE = class {
    pointers = new Map();
    values = new Map();
    getKey() {
      let e = [];
      for (let [t, n] of this.pointers) {
        e.push(`${t.id}-${n}`);
      }
      return e.sort().join(`-`);
    }
    addValue(e, t) {
      this.values.set(e, t);
    }
    getValue(e) {
      return this.values.get(e) ?? null;
    }
    mergeValues(e) {
      for (let [t, n] of e.values) {
        this.addValue(t, n);
      }
    }
    addPointer(e, t) {
      this.pointers.set(e, t);
    }
    getPointer(e) {
      return this.pointers.get(e);
    }
    mergePointers(e) {
      for (let [t, n] of e.pointers) {
        this.addPointer(t, n);
      }
    }
    merge(e) {
      this.mergeValues(e);
      this.mergePointers(e);
    }
  };
  mE = class e {
    constructor(e, t = []) {
      this.fields = e;
      this.tuples = t;
    }
    fields;
    tuples;
    push(e) {
      this.tuples.push(e);
    }
    filter(t) {
      let n = this.tuples.filter(t);
      return new e(this.fields, n);
    }
    map(t, n) {
      let r = this.tuples.map(n);
      return new e(t, r);
    }
    sort(t) {
      let n = Array.from(this.tuples).sort(t);
      return new e(this.fields, n);
    }
    slice(t, n) {
      let r = this.tuples.slice(t, n);
      return new e(this.fields, r);
    }
    union(t) {
      let n = new Q();
      for (let e of this.fields) {
        if (t.fields.has(e)) {
          n.add(e);
        }
      }
      let r = new Set();
      let i = new e(n);
      for (let e of this.tuples) {
        let t = e.getKey();
        r.add(t);
        i.push(e);
      }
      for (let e of t.tuples) {
        let t = e.getKey();
        if (!r.has(t)) {
          i.push(e);
        }
      }
      return i;
    }
    intersection(t) {
      let n = new Q();
      for (let e of this.fields) {
        if (t.fields.has(e)) {
          n.add(e);
        }
      }
      let r = new Set();
      let i = new e(n);
      for (let e of this.tuples) {
        let t = e.getKey();
        r.add(t);
      }
      for (let e of t.tuples) {
        let t = e.getKey();
        if (r.has(t)) {
          i.push(e);
        }
      }
      return i;
    }
  };
  hE = class {
    constructor(e) {
      this.isSynchronous = e;
    }
    isSynchronous;
  };
  gE = class extends hE {
    group;
    getGroup() {
      V(this.group, `Node must be in a group`);
      return this.group;
    }
    setGroup(e) {
      V(!this.group, `Node is already in a group`);
      this.group = e;
    }
    evaluateSync() {
      return Of(this.evaluate(undefined));
    }
    evaluateAsync(e) {
      return kf(this.evaluate(undefined), undefined, e);
    }
  };
  _E = class {
    constructor(e, t) {
      this.input = e;
      this.field = t;
    }
    input;
    field;
    getHash() {
      return G(`ProjectionField`, this.input, this.field.id);
    }
  };
  vE = class e extends gE {
    constructor(e, t, n) {
      let r = e.isSynchronous;
      for (let e of t) {
        r &&= e.input.isSynchronous;
      }
      super(r);
      this.input = e;
      this.projections = t;
      this.passthrough = n;
      this.inputGroup = e.getGroup();
    }
    input;
    projections;
    passthrough;
    inputGroup;
    getHash() {
      return G(`RelationalProject`, this.inputGroup.id, ...this.projections, this.passthrough);
    }
    getOutputFields() {
      let e = new Q();
      e.merge(this.passthrough);
      for (let t of this.projections) {
        e.add(t.field);
      }
      return e;
    }
    canProvideOrdering(e) {
      let t = new Q();
      for (let e of this.projections) {
        t.add(e.field);
      }
      for (let {
        field: n
      } of e.fields) {
        if (t.has(n)) {
          return false;
        }
      }
      return true;
    }
    canProvideResolvedFields() {
      return true;
    }
    getInputRequiredProps(e) {
      let t = new Q(e.resolvedFields);
      for (let e of this.projections) {
        t.merge(e.input.referencedFields);
        t.delete(e.field);
      }
      return new uE(e.ordering, t);
    }
    optimize(e, t) {
      let n = this.getInputRequiredProps(t);
      let r = e.optimizeGroup(this.inputGroup, n);
      let i = new $(0);
      for (let t of this.projections) {
        let n = t.input.optimize(e);
        i = $.max(i, n);
      }
      return new $(0).add($.max(r, i));
    }
    getOptimized(t) {
      let n = this.getInputRequiredProps(t);
      let r = this.inputGroup.getOptimized(n);
      let i = this.projections.map(e => new _E(e.input.getOptimized(), e.field));
      return new e(r, i, this.passthrough);
    }
    *evaluate(e) {
      let t = this.getOutputFields();
      let n = yield* this.input.evaluate(e);
      let r = yield* Mf(n.tuples.map(t => Mf(this.projections.map(n => jf({
        field: n.field,
        value: n.input.evaluate(e, t)
      })))));
      return n.map(t, (e, t) => {
        let n = new pE();
        n.mergePointers(e);
        for (let t of this.passthrough) {
          let r = e.getValue(t);
          n.addValue(t, r);
        }
        let i = r[t];
        V(i, `Projections must exist`);
        for (let {
          field: e,
          value: t
        } of i) {
          n.addValue(e, t);
        }
        return n;
      });
    }
  };
  yE = {
    type: 0
  };
  bE = class extends hE {
    constructor(e, t, n) {
      super(n);
      this.referencedFields = e;
      this.referencedOuterFields = t;
      this.isSynchronous = n;
    }
    referencedFields;
    referencedOuterFields;
    isSynchronous;
    evaluateSync() {
      return Of(this.evaluate(undefined, undefined));
    }
    evaluateAsync() {
      return kf(this.evaluate(undefined, undefined));
    }
  };
  xE = {
    type: 0
  };
  SE = class {
    constructor(e, t) {
      this.when = e;
      this.then = t;
    }
    when;
    then;
    getHash() {
      return G(`CaseCondition`, this.when, this.then);
    }
  };
  CE = class e extends bE {
    constructor(e, t, n) {
      let r = new Q();
      let i = new Q();
      let a = true;
      if (e) {
        r.merge(e.referencedFields);
        i.merge(e.referencedOuterFields);
        a &&= e.isSynchronous;
      }
      for (let {
        when: e,
        then: n
      } of t) {
        r.merge(e.referencedFields);
        i.merge(e.referencedOuterFields);
        a &&= e.isSynchronous;
        r.merge(n.referencedFields);
        i.merge(n.referencedOuterFields);
        a &&= n.isSynchronous;
      }
      if (n) {
        r.merge(n.referencedFields);
        i.merge(n.referencedOuterFields);
        a &&= n.isSynchronous;
      }
      super(r, i, a);
      this.input = e;
      this.conditions = t;
      this.otherwise = n;
    }
    input;
    conditions;
    otherwise;
    definition = {
      type: `unknown`,
      isNullable: true
    };
    getHash() {
      return G(`ScalarCase`, this.input, ...this.conditions, this.otherwise);
    }
    optimize(e) {
      this.input?.optimize(e);
      for (let t of this.conditions) {
        t.when.optimize(e);
        t.then.optimize(e);
      }
      this.otherwise?.optimize(e);
      return new $(0);
    }
    getOptimized() {
      let t = this.input?.getOptimized();
      let n = this.conditions.map(e => new SE(e.when.getOptimized(), e.then.getOptimized()));
      let r = this.otherwise?.getOptimized();
      return new e(t, n, r);
    }
    *evaluate(e, t) {
      let {
        input: n,
        conditions: r,
        otherwise: i
      } = yield* jf({
        input: this.input?.evaluate(e, t) ?? null,
        conditions: Mf(this.conditions.map(n => jf({
          when: n.when.evaluate(e, t),
          then: n.then.evaluate(e, t)
        }))),
        otherwise: this.otherwise?.evaluate(e, t) ?? null
      });
      if (this.input) {
        for (let {
          when: e,
          then: t
        } of r) {
          if (JT.equal(n, e, xE)) {
            return t;
          }
        }
      } else {
        for (let {
          when: e,
          then: t
        } of r) {
          if (Wf(e)) {
            return t;
          }
        }
      }
      return i;
    }
  };
  wE = class {
    constructor(e, t, n) {
      this.normalizer = e;
      this.query = t;
      this.locale = n;
    }
    normalizer;
    query;
    locale;
    collectionId = 0;
    indexId = 0;
    fieldId = 0;
    subqueries = [];
    build() {
      let e = new dE();
      return this.buildQuery(e, this.query);
    }
    buildQuery(e, t) {
      let n = {
        type: `Select`,
        ...t
      };
      return this.buildSelect(e, n);
    }
    buildSelect(e, t) {
      let n = this.buildFrom(e, t.from);
      let r = n.getRequiredOrdering();
      if (t.where) {
        let e = n.takeNode();
        let r = this.buildExpression(n, t.where);
        let i = this.normalizer.newRelationalFilter(e, r);
        n.setNode(i);
      }
      let i = [];
      let a = new Q();
      let o;
      if (t.orderBy) {
        o = new lE();
        for (let e of t.orderBy) {
          if (e.type === `Identifier`) {
            let t = n.resolveField(e.name, e.collection);
            if (ct(t)) {
              continue;
            }
            a.add(t.field);
            let r = new cE(t.field, e.direction);
            o.push(r);
          } else {
            let t = this.buildExpression(n, e);
            let r = new sE(Mp(this.fieldId++), undefined, t.definition, undefined);
            let a = new _E(t, r);
            i.push(a);
            let s = new cE(r, e.direction);
            o.push(s);
          }
        }
        o.merge(r);
      } else {
        o = r;
      }
      let s = this.buildSelectList(n, t.select, a, i);
      s.setOrdering(o);
      if (t.offset) {
        let n = s.takeNode();
        let r = this.buildExpression(e, t.offset);
        let i = this.normalizer.newRelationalOffset(n, r, o);
        s.setNode(i);
      }
      if (t.limit) {
        let n = s.takeNode();
        let r = this.buildExpression(e, t.limit);
        let i = this.normalizer.newRelationalLimit(n, r, o);
        s.setNode(i);
      }
      return s;
    }
    buildSelectList(e, t, n, r) {
      let i = e.push();
      let a = new Q(n);
      let o = [...r];
      for (let n of t) {
        if (n.type === `Identifier`) {
          let t = e.resolveField(n.name, n.collection);
          if (ct(t)) {
            continue;
          }
          a.add(t.field);
          i.addField({
            ...t,
            name: n.alias ?? t.name
          });
        } else {
          let t = this.buildExpression(e, n);
          V(n.alias, `Subqueries should have an alias`);
          let r = Mp(this.fieldId++);
          let a = n.alias;
          let s = new sE(r, a, t.definition, undefined);
          let c = new _E(t, s);
          o.push(c);
          i.addField({
            field: s,
            name: a
          });
        }
      }
      let s = e.takeNode();
      let c = this.normalizer.newRelationalProject(s, o, a);
      i.setNode(c);
      return i;
    }
    buildFrom(e, t) {
      switch (t.type) {
        case `Collection`:
          return this.buildCollection(e, t);
        case `LeftJoin`:
          return this.buildJoin(e, t);
        default:
          H(t, `Unsupported from type`);
      }
    }
    buildCollection(e, t) {
      let n = e.push();
      let r = bp(t.data, this.locale);
      let i = t.alias;
      let a = new iE(Ap(this.collectionId++), i, r);
      for (let [e, t] of Object.entries(r.schema)) {
        let r = new sE(Mp(this.fieldId++), e, t, a);
        n.addField({
          field: r,
          name: e,
          collectionName: i
        });
        a.addNamedField(e, r);
      }
      {
        let e = new sE(Mp(this.fieldId++), nE, {
          type: `number`,
          isNullable: false
        }, a);
        n.addField({
          field: e,
          name: nE,
          collectionName: i
        });
        let t = new lE();
        let r = new cE(e);
        t.push(r);
        n.setOrdering(t);
      }
      for (let e of r.indexes) {
        let t = [];
        for (let r of e.fields) {
          let e = this.buildExpression(n, r);
          t.push(e);
        }
        let r;
        if (e.where) {
          r = this.buildExpression(n, e.where);
        }
        let i = new lE();
        let o = new aE(jp(this.indexId++), e, a, t, r, i);
        a.indexes.add(o);
      }
      let o = this.normalizer.newRelationalScan(a);
      n.setNode(o);
      return n;
    }
    buildJoin(e, t) {
      let n = this.buildFrom(e, t.left);
      let r = this.buildFrom(e, t.right);
      let i = new lE();
      let a = n.getRequiredOrdering();
      i.merge(a);
      let o = r.getRequiredOrdering();
      i.merge(o);
      let s = e.push();
      s.addFieldsFromScope(n);
      s.addFieldsFromScope(r);
      s.setOrdering(i);
      let c = this.buildExpression(s, t.constraint);
      let l = n.takeNode();
      let u = r.takeNode();
      let d;
      switch (t.type) {
        case `LeftJoin`:
          d = this.normalizer.newRelationalLeftJoin(l, u, c);
          break;
        default:
          H(t.type, `Unsupported join type`);
      }
      s.setNode(d);
      return s;
    }
    buildExpression(e, t) {
      switch (t.type) {
        case `Identifier`:
          return this.buildIdentifier(e, t);
        case `LiteralValue`:
          return this.buildLiteralValue(t);
        case `FunctionCall`:
          return this.buildFunctionCall(e, t);
        case `Case`:
          return this.buildCase(e, t);
        case `UnaryOperation`:
          return this.buildUnaryOperation(e, t);
        case `BinaryOperation`:
          return this.buildBinaryOperation(e, t);
        case `TypeCast`:
          return this.buildTypeCast(e, t);
        case `Select`:
          throw Error(`Subqueries are only supported inside subquery function calls`);
        default:
          H(t, `Unsupported expression`);
      }
    }
    buildIdentifier(e, t) {
      let n = e.resolveField(t.name, t.collection);
      if (n) {
        let e = false;
        for (let t of this.subqueries) {
          if (e) {
            t.referencedOuterFields.add(n.field);
          } else {
            e = t.inScope.has(n);
            if (e) {
              t.referencedFields.add(n.field);
            }
          }
        }
        return this.normalizer.newScalarVariable(n.field, e);
      }
      return this.normalizer.newScalarConstant(YT, null);
    }
    buildLiteralValue(e) {
      let t = JT.parse(e.value);
      return this.normalizer.newScalarConstant(YT, t);
    }
    buildFunctionCall(e, t) {
      let n = n => {
        let r = t.arguments[n];
        V(r, `Missing argument`);
        return this.buildExpression(e, r);
      };
      let r = t.functionName;
      switch (r) {
        case `CONTAINS`:
          {
            let e = n(0);
            let t = n(1);
            return this.normalizer.newScalarContains(e, t);
          }
        case `STARTS_WITH`:
          {
            let e = n(0);
            let t = n(1);
            return this.normalizer.newScalarStartsWith(e, t);
          }
        case `ENDS_WITH`:
          {
            let e = n(0);
            let t = n(1);
            return this.normalizer.newScalarEndsWith(e, t);
          }
        case `LENGTH`:
          {
            let e = n(0);
            return this.normalizer.newScalarLength(e);
          }
        case `INDEX_OF`:
          {
            let e = n(0);
            let t = n(1);
            return this.normalizer.newScalarIndexOf(e, t);
          }
        case `ARRAY`:
          {
            let n = t.arguments[0];
            V(n, `Missing argument`);
            V(n.type === `Select`, `Subqueries require a select expression`);
            return this.buildSubqueryArray(e, n);
          }
        case `FLAT_ARRAY`:
          {
            let n = t.arguments[0];
            V(n, `Missing argument`);
            V(n.type === `Select`, `Subqueries require a select expression`);
            return this.buildSubqueryFlatArray(e, n);
          }
        case `INTERSECT`:
          {
            let e = n(0);
            let t = n(1);
            return this.normalizer.newScalarIntersection(e, t);
          }
        default:
          H(r, `Unsupported function name`);
      }
    }
    buildSubqueryArray(e, t) {
      try {
        let n = new TE(e);
        this.subqueries.push(n);
        let r = this.buildSelect(e, t);
        let i = r.takeNode();
        let a = r.getNamedFields();
        let o = r.getRequiredOrdering();
        let s = n.referencedFields;
        let c = n.referencedOuterFields;
        return this.normalizer.newScalarArray(i, a, o, s, c);
      } finally {
        this.subqueries.pop();
      }
    }
    buildSubqueryFlatArray(e, t) {
      try {
        let n = new TE(e);
        this.subqueries.push(n);
        let r = this.buildSelect(e, t);
        let i = r.takeNode();
        let a = r.getSingleField();
        let o = r.getRequiredOrdering();
        let s = n.referencedFields;
        let c = n.referencedOuterFields;
        return this.normalizer.newScalarFlatArray(i, a, o, s, c);
      } finally {
        this.subqueries.pop();
      }
    }
    buildCase(e, t) {
      let n;
      if (t.value) {
        n = this.buildExpression(e, t.value);
      }
      let r = t.conditions.map(t => new SE(this.buildExpression(e, t.when), this.buildExpression(e, t.then)));
      let i;
      if (t.else) {
        i = this.buildExpression(e, t.else);
      }
      return this.normalizer.newScalarCase(n, r, i);
    }
    buildUnaryOperation(e, t) {
      let n = this.buildExpression(e, t.value);
      switch (t.operator) {
        case `not`:
          return this.normalizer.newScalarNot(n);
        default:
          H(t.operator, `Unsupported unary operator`);
      }
    }
    buildBinaryOperation(e, t) {
      let n = this.buildExpression(e, t.left);
      let r = this.buildExpression(e, t.right);
      switch (t.operator) {
        case `and`:
          return this.normalizer.newScalarAnd(n, r);
        case `or`:
          return this.normalizer.newScalarOr(n, r);
        case `==`:
          return this.normalizer.newScalarEquals(n, r);
        case `!=`:
          return this.normalizer.newScalarNotEquals(n, r);
        case `<`:
          return this.normalizer.newScalarLessThan(n, r);
        case `<=`:
          return this.normalizer.newScalarLessThanOrEqual(n, r);
        case `>`:
          return this.normalizer.newScalarGreaterThan(n, r);
        case `>=`:
          return this.normalizer.newScalarGreaterThanOrEqual(n, r);
        case `in`:
          return this.normalizer.newScalarIn(n, r);
        default:
          H(t.operator, `Unsupported binary operator`);
      }
    }
    buildTypeCast(e, t) {
      let n = this.buildExpression(e, t.value);
      switch (t.dataType) {
        case `BOOLEAN`:
          return this.normalizer.newScalarCast(n, {
            type: `boolean`,
            isNullable: true
          });
        case `DATE`:
          return this.normalizer.newScalarCast(n, {
            type: `date`,
            isNullable: true
          });
        case `NUMBER`:
          return this.normalizer.newScalarCast(n, {
            type: `number`,
            isNullable: true
          });
        case `STRING`:
          return this.normalizer.newScalarCast(n, {
            type: `string`,
            isNullable: true
          });
        default:
          throw Error(`Unsupported data type`);
      }
    }
  };
  TE = class {
    constructor(e) {
      this.inScope = e;
    }
    inScope;
    referencedFields = new Q();
    referencedOuterFields = new Q();
  };
  EE = class e extends gE {
    constructor(e, t) {
      super(e.isSynchronous && t.isSynchronous);
      this.input = e;
      this.predicate = t;
      this.inputGroup = e.getGroup();
    }
    input;
    predicate;
    inputGroup;
    getHash() {
      return G(`RelationalFilter`, this.inputGroup.id, this.predicate);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering() {
      return true;
    }
    canProvideResolvedFields() {
      return true;
    }
    getInputRequiredProps(e) {
      let t = new Q(e.resolvedFields);
      t.merge(this.predicate.referencedFields);
      return new uE(e.ordering, t);
    }
    optimize(e, t) {
      let n = this.getInputRequiredProps(t);
      let r = e.optimizeGroup(this.inputGroup, n);
      let i = this.predicate.optimize(e);
      return new $(0).add($.max(r, i));
    }
    getOptimized(t) {
      let n = this.getInputRequiredProps(t);
      let r = this.inputGroup.getOptimized(n);
      let i = this.predicate.getOptimized();
      return new e(r, i);
    }
    *evaluate(e) {
      let t = yield* this.input.evaluate(e);
      let n = yield* Mf(t.tuples.map(t => this.predicate.evaluate(e, t)));
      return t.filter((e, t) => Wf(n[t] ?? null));
    }
  };
  DE = class e extends gE {
    constructor(e, t) {
      super(false);
      this.index = e;
      this.query = t;
    }
    index;
    query;
    getHash() {
      return G(`RelationalIndexLookup`, this.index.id, ...this.query);
    }
    getOutputFields() {
      return this.index.collection.fields;
    }
    canProvideOrdering(e) {
      return e.equals(this.index.ordering);
    }
    canProvideResolvedFields(e) {
      return e.subsetOf(this.index.resolvedFields);
    }
    optimize() {
      let e = this.query.every(e => e.type === `All`);
      return $.estimate(1, e ? fE * 100 : fE * 50);
    }
    getOptimized() {
      return new e(this.index, this.query);
    }
    *evaluate() {
      let e = this.index;
      let t = e.collection;
      let n = this.getOutputFields();
      let r = yield e.data.lookupItems(this.query, Tf());
      let i = Tf();
      let a = [];
      for (let n of r) {
        let r = Df(i);
        if (r) {
          yield r;
        }
        let o = new pE();
        for (let r of e.resolvedFields) {
          let e = r.getValue(n);
          o.addPointer(t, n.pointer);
          o.addValue(r, e);
        }
        a.push(o);
      }
      return new mE(n, a);
    }
  };
  OE = class e extends gE {
    constructor(e, t) {
      super(e.isSynchronous && t.isSynchronous);
      this.left = e;
      this.right = t;
      this.leftGroup = e.getGroup();
      this.rightGroup = t.getGroup();
    }
    left;
    right;
    leftGroup;
    rightGroup;
    getHash() {
      return G(`RelationalIntersection`, this.leftGroup.id, this.rightGroup.id);
    }
    getOutputFields() {
      let e = new Q();
      let t = this.leftGroup.relational.outputFields;
      let n = this.rightGroup.relational.outputFields;
      for (let r of t) {
        if (n.has(r)) {
          e.add(r);
        }
      }
      return e;
    }
    canProvideOrdering() {
      return false;
    }
    canProvideResolvedFields() {
      return true;
    }
    getChildRequiredProps(e) {
      return new uE(new lE(), e.resolvedFields);
    }
    optimize(e, t) {
      let n = this.getChildRequiredProps(t);
      let r = e.optimizeGroup(this.leftGroup, n);
      let i = this.getChildRequiredProps(t);
      let a = e.optimizeGroup(this.rightGroup, i);
      return $.max(r, a);
    }
    getOptimized(t) {
      let n = this.getChildRequiredProps(t);
      let r = this.leftGroup.getOptimized(n);
      let i = this.getChildRequiredProps(t);
      let a = this.rightGroup.getOptimized(i);
      return new e(r, a);
    }
    *evaluate(e) {
      let {
        left: t,
        right: n
      } = yield* jf({
        left: this.left.evaluate(e),
        right: this.right.evaluate(e)
      });
      return t.intersection(n);
    }
  };
  kE = class e extends gE {
    constructor(e) {
      super(false);
      this.collection = e;
    }
    collection;
    getHash() {
      return G(`RelationalScan`, this.collection.id);
    }
    getOutputFields() {
      return this.collection.fields;
    }
    canProvideOrdering() {
      return false;
    }
    canProvideResolvedFields(e) {
      return e.subsetOf(this.collection.fields);
    }
    optimize() {
      return $.estimate(1, fE * 200);
    }
    getOptimized() {
      return new e(this.collection);
    }
    *evaluate() {
      let e = this.collection;
      let t = this.getOutputFields();
      let n = yield e.data.scanItems(Tf());
      let r = Tf();
      let i = [];
      for (let a of n) {
        let n = Df(r);
        if (n) {
          yield n;
        }
        let o = new pE();
        for (let n of t) {
          let t = n.getValue(a);
          o.addPointer(e, a.pointer);
          o.addValue(n, t);
        }
        i.push(o);
      }
      return new mE(t, i);
    }
  };
  AE = class e extends gE {
    constructor(e, t) {
      super(e.isSynchronous && t.isSynchronous);
      this.left = e;
      this.right = t;
      this.leftGroup = e.getGroup();
      this.rightGroup = t.getGroup();
    }
    left;
    right;
    leftGroup;
    rightGroup;
    getHash() {
      return G(`RelationalUnion`, this.leftGroup.id, this.rightGroup.id);
    }
    getOutputFields() {
      let e = new Q();
      let t = this.leftGroup.relational.outputFields;
      let n = this.rightGroup.relational.outputFields;
      for (let r of t) {
        if (n.has(r)) {
          e.add(r);
        }
      }
      return e;
    }
    canProvideOrdering() {
      return false;
    }
    canProvideResolvedFields() {
      return true;
    }
    getChildRequiredProps(e) {
      return new uE(new lE(), e.resolvedFields);
    }
    optimize(e, t) {
      let n = this.getChildRequiredProps(t);
      let r = e.optimizeGroup(this.leftGroup, n);
      let i = this.getChildRequiredProps(t);
      let a = e.optimizeGroup(this.rightGroup, i);
      return $.max(r, a);
    }
    getOptimized(t) {
      let n = this.getChildRequiredProps(t);
      let r = this.leftGroup.getOptimized(n);
      let i = this.getChildRequiredProps(t);
      let a = this.rightGroup.getOptimized(i);
      return new e(r, a);
    }
    *evaluate(e) {
      let {
        left: t,
        right: n
      } = yield* jf({
        left: this.left.evaluate(e),
        right: this.right.evaluate(e)
      });
      return t.union(n);
    }
  };
  jE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarAnd`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: Wf(n) && Wf(r)
      };
    }
  };
  ME = class extends bE {
    constructor(e, t) {
      let n = new Q();
      let r = new Q();
      super(n, r, true);
      this.definition = e;
      this.value = t;
    }
    definition;
    value;
    getHash() {
      return G(`ScalarConstant`, this.definition, this.value);
    }
    optimize() {
      return new $(0);
    }
    getOptimized() {
      return this;
    }
    *evaluate() {
      return this.value;
    }
  };
  NE = {
    type: 0
  };
  PE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.source = e;
      this.target = t;
    }
    source;
    target;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarContains`, this.source, this.target);
    }
    optimize(e) {
      let t = this.source.optimize(e);
      let n = this.target.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.source.getOptimized();
      let n = this.target.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        source: n,
        target: r
      } = yield* jf({
        source: this.source.evaluate(e, t),
        target: this.target.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.contains(n, r, NE)
      };
    }
  };
  FE = {
    type: 0
  };
  IE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.source = e;
      this.target = t;
    }
    source;
    target;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarEndsWith`, this.source, this.target);
    }
    optimize(e) {
      let t = this.source.optimize(e);
      let n = this.target.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.source.getOptimized();
      let n = this.target.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        source: n,
        target: r
      } = yield* jf({
        source: this.source.evaluate(e, t),
        target: this.target.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.endsWith(n, r, FE)
      };
    }
  };
  LE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarEquals`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.equal(n, r, yE)
      };
    }
  };
  RE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarGreaterThan`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.greaterThan(n, r, yE)
      };
    }
  };
  zE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarGreaterThanOrEqual`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.greaterThanOrEqual(n, r, yE)
      };
    }
  };
  BE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarLessThan`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.lessThan(n, r, yE)
      };
    }
  };
  VE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarLessThanOrEqual`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.lessThanOrEqual(n, r, yE)
      };
    }
  };
  HE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarNotEquals`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: !JT.equal(n, r, yE)
      };
    }
  };
  UE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarOr`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: Wf(n) || Wf(r)
      };
    }
  };
  WE = {
    type: 0
  };
  GE = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.source = e;
      this.target = t;
    }
    source;
    target;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarStartsWith`, this.source, this.target);
    }
    optimize(e) {
      let t = this.source.optimize(e);
      let n = this.target.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.source.getOptimized();
      let n = this.target.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        source: n,
        target: r
      } = yield* jf({
        source: this.source.evaluate(e, t),
        target: this.target.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.startsWith(n, r, WE)
      };
    }
  };
  KE = class {
    constructor(e) {
      this.normalizer = e;
      this.memo = e.memo;
    }
    normalizer;
    memo;
    explore(e) {
      let t = e.getGroup();
      if (e instanceof EE) {
        if (e.predicate instanceof jE) {
          let n = new OE(this.normalizer.newRelationalFilter(e.input, e.predicate.left), this.normalizer.newRelationalFilter(e.input, e.predicate.right));
          this.memo.addRelational(n, t);
        }
        if (e.predicate instanceof UE) {
          let n = new AE(this.normalizer.newRelationalFilter(e.input, e.predicate.left), this.normalizer.newRelationalFilter(e.input, e.predicate.right));
          this.memo.addRelational(n, t);
        }
      }
      if (e instanceof kE) {
        for (let n of e.collection.indexes) {
          if (n.constraint) {
            continue;
          }
          let e = new DE(n, Fp(n.lookupNodes.length));
          this.memo.addRelational(e, t);
        }
      }
      if (e instanceof EE) {
        for (let n of e.inputGroup.nodes) {
          if (n instanceof kE) {
            for (let r of n.collection.indexes) {
              if (e.predicate instanceof LE && e.predicate.left === r.lookupNodes[0] && e.predicate.right instanceof ME && r.data.supportedLookupTypes.includes(`Equals`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `Equals`,
                  value: e.predicate.right.value
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof HE && e.predicate.left === r.lookupNodes[0] && e.predicate.right instanceof ME && r.data.supportedLookupTypes.includes(`NotEquals`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `NotEquals`,
                  value: e.predicate.right.value
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof BE && e.predicate.left === r.lookupNodes[0] && e.predicate.right instanceof ME && r.data.supportedLookupTypes.includes(`LessThan`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `LessThan`,
                  value: e.predicate.right.value,
                  inclusive: false
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof VE && e.predicate.left === r.lookupNodes[0] && e.predicate.right instanceof ME && r.data.supportedLookupTypes.includes(`LessThan`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `LessThan`,
                  value: e.predicate.right.value,
                  inclusive: true
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof RE && e.predicate.left === r.lookupNodes[0] && e.predicate.right instanceof ME && r.data.supportedLookupTypes.includes(`GreaterThan`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `GreaterThan`,
                  value: e.predicate.right.value,
                  inclusive: false
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof zE && e.predicate.left === r.lookupNodes[0] && e.predicate.right instanceof ME && r.data.supportedLookupTypes.includes(`GreaterThan`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `GreaterThan`,
                  value: e.predicate.right.value,
                  inclusive: true
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof PE && e.predicate.source === r.lookupNodes[0] && e.predicate.target instanceof ME && r.data.supportedLookupTypes.includes(`Contains`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `Contains`,
                  value: e.predicate.target.value
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof GE && e.predicate.source === r.lookupNodes[0] && e.predicate.target instanceof ME && r.data.supportedLookupTypes.includes(`StartsWith`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `StartsWith`,
                  value: e.predicate.target.value
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
              if (e.predicate instanceof IE && e.predicate.source === r.lookupNodes[0] && e.predicate.target instanceof ME && r.data.supportedLookupTypes.includes(`EndsWith`)) {
                let n = Fp(r.lookupNodes.length);
                n[0] = {
                  type: `EndsWith`,
                  value: e.predicate.target.value
                };
                let i = new DE(r, n);
                this.memo.addRelational(i, t);
              }
            }
          }
        }
      }
    }
  };
  qE = class {
    constructor(e, t) {
      this.id = e;
      this.relational = t;
    }
    id;
    relational;
    nodes = [];
    winners = new Map();
    addNode(e) {
      this.nodes.push(e);
      e.setGroup(this);
    }
    getWinner(e) {
      let t = e.getHash();
      let n = this.winners.get(t);
      if (n) {
        return n;
      }
      let r = new JE();
      this.winners.set(t, r);
      return r;
    }
    getOptimized(e) {
      let t = this.getWinner(e);
      V(t.node, `Group not optimized`);
      let n = t.node.getOptimized(e);
      n.setGroup(this);
      return n;
    }
  };
  JE = class {
    node;
    cost = new $(Infinity);
    nodes = [];
    update(e, t) {
      this.nodes.push(e);
      if ($.compare(t, this.cost) < 0) {
        this.node = e;
        this.cost = t;
      }
    }
  };
  YE = class {
    constructor(e) {
      this.outputFields = e;
    }
    outputFields;
    isCompatible(e) {
      return this.outputFields.equals(e.outputFields);
    }
  };
  XE = class {
    nodes = new Map();
    groups = [];
    addGroup(e) {
      let t = new qE(Ip(this.groups.length), e);
      this.groups.push(t);
      return t;
    }
    addRelational(e, t) {
      let n = e.getHash();
      let r = this.nodes.get(n);
      if (r) {
        return r;
      }
      this.nodes.set(n, e);
      let i = new YE(e.getOutputFields());
      t ??= this.addGroup(i);
      t.addNode(e);
      V(i.isCompatible(t.relational), `Group has inconsistent relational props`);
      return e;
    }
    addScalar(e) {
      let t = e.getHash();
      return this.nodes.get(t) || (this.nodes.set(t, e), e);
    }
  };
  ZE = class e extends gE {
    constructor(e, t, n) {
      super(e.isSynchronous && t.isSynchronous && n.isSynchronous);
      this.left = e;
      this.right = t;
      this.constraint = n;
      this.leftGroup = e.getGroup();
      this.rightGroup = t.getGroup();
    }
    left;
    right;
    constraint;
    leftGroup;
    rightGroup;
    getHash() {
      return G(`RelationalLeftJoin`, this.leftGroup.id, this.rightGroup.id, this.constraint);
    }
    getOutputFields() {
      let e = new Q();
      e.merge(this.leftGroup.relational.outputFields);
      e.merge(this.rightGroup.relational.outputFields);
      return e;
    }
    canProvideOrdering() {
      return false;
    }
    canProvideResolvedFields() {
      return true;
    }
    getChildRequiredProps(e, t) {
      let n = new Q();
      let r = e.relational.outputFields;
      for (let e of t.resolvedFields) {
        if (r.has(e)) {
          n.add(e);
        }
      }
      for (let e of this.constraint.referencedFields) {
        if (r.has(e)) {
          n.add(e);
        }
      }
      return new uE(new lE(), n);
    }
    optimize(e, t) {
      let n = this.getChildRequiredProps(this.leftGroup, t);
      let r = e.optimizeGroup(this.leftGroup, n);
      let i = this.getChildRequiredProps(this.rightGroup, t);
      let a = e.optimizeGroup(this.rightGroup, i);
      let o = this.constraint.optimize(e);
      return $.max($.max(r, a), o);
    }
    getOptimized(t) {
      let n = this.getChildRequiredProps(this.leftGroup, t);
      let r = this.leftGroup.getOptimized(n);
      let i = this.getChildRequiredProps(this.rightGroup, t);
      let a = this.rightGroup.getOptimized(i);
      let o = this.constraint.getOptimized();
      return new e(r, a, o);
    }
    *evaluateScalarEquals(e, t, n, r, i) {
      let a = new Map();
      for (let e of t.tuples) {
        let t = yield* r.evaluate(i, e);
        let n = JSON.stringify(t?.value ?? null);
        let o = a.get(n) ?? [];
        o.push(e);
        a.set(n, o);
      }
      let o = new mE(this.getOutputFields());
      for (let t of e.tuples) {
        let e = yield* n.evaluate(i, t);
        let r = JSON.stringify(e?.value ?? null);
        let s = a.get(r) ?? [];
        if (s.length === 0) {
          o.push(t);
        } else {
          for (let e of s) {
            let n = new pE();
            n.merge(t);
            n.merge(e);
            o.push(n);
          }
        }
      }
      return o;
    }
    *evaluate(e) {
      let {
        left: t,
        right: n
      } = yield* jf({
        left: this.left.evaluate(e),
        right: this.right.evaluate(e)
      });
      if (this.constraint instanceof LE) {
        if (this.constraint.left.referencedFields.subsetOf(this.leftGroup.relational.outputFields) && this.constraint.right.referencedFields.subsetOf(this.rightGroup.relational.outputFields)) {
          return yield* this.evaluateScalarEquals(t, n, this.constraint.left, this.constraint.right, e);
        }
        if (this.constraint.right.referencedFields.subsetOf(this.leftGroup.relational.outputFields) && this.constraint.left.referencedFields.subsetOf(this.rightGroup.relational.outputFields)) {
          return yield* this.evaluateScalarEquals(t, n, this.constraint.right, this.constraint.left, e);
        }
      }
      let r = new mE(this.getOutputFields());
      for (let i of t.tuples) {
        let t = false;
        for (let a of n.tuples) {
          let n = new pE();
          n.merge(i);
          n.merge(a);
          if (Wf(yield* this.constraint.evaluate(e, n))) {
            r.push(n);
            t = true;
          }
        }
        if (!t) {
          r.push(i);
        }
      }
      return r;
    }
  };
  QE = class e extends gE {
    constructor(e, t, n) {
      super(e.isSynchronous && t.isSynchronous);
      this.input = e;
      this.limit = t;
      this.ordering = n;
      this.inputGroup = e.getGroup();
    }
    input;
    limit;
    ordering;
    inputGroup;
    getHash() {
      return G(`RelationalLimit`, this.inputGroup.id, this.limit);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering(e) {
      return e.equals(this.ordering);
    }
    canProvideResolvedFields() {
      return true;
    }
    getInputRequiredProps(e) {
      let t = new Q(e.resolvedFields);
      t.merge(this.limit.referencedFields);
      return new uE(this.ordering, t);
    }
    optimize(e, t) {
      let n = this.getInputRequiredProps(t);
      let r = e.optimizeGroup(this.inputGroup, n);
      let i = this.limit.optimize(e);
      return new $(0).add($.max(r, i));
    }
    getOptimized(t) {
      let n = this.getInputRequiredProps(t);
      let r = this.inputGroup.getOptimized(n);
      let i = this.limit.getOptimized();
      return new e(r, i, this.ordering);
    }
    *evaluate(e) {
      let {
        input: t,
        limit: n
      } = yield* jf({
        input: this.input.evaluate(e),
        limit: this.limit.evaluate(e, undefined)
      });
      let r = rp(n) ?? Infinity;
      if (r === Infinity) {
        return t;
      } else {
        return t.slice(0, r);
      }
    }
  };
  $E = class e extends gE {
    constructor(e, t, n) {
      super(e.isSynchronous && t.isSynchronous);
      this.input = e;
      this.offset = t;
      this.ordering = n;
      this.inputGroup = e.getGroup();
    }
    input;
    offset;
    ordering;
    inputGroup;
    getHash() {
      return G(`RelationalOffset`, this.inputGroup.id, this.offset);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering(e) {
      return e.equals(this.ordering);
    }
    canProvideResolvedFields() {
      return true;
    }
    getInputRequiredProps(e) {
      let t = new Q(e.resolvedFields);
      t.merge(this.offset.referencedFields);
      return new uE(this.ordering, t);
    }
    optimize(e, t) {
      let n = this.getInputRequiredProps(t);
      let r = e.optimizeGroup(this.inputGroup, n);
      let i = this.offset.optimize(e);
      return new $(0).add($.max(r, i));
    }
    getOptimized(t) {
      let n = this.getInputRequiredProps(t);
      let r = this.inputGroup.getOptimized(n);
      let i = this.offset.getOptimized();
      return new e(r, i, this.ordering);
    }
    *evaluate(e) {
      let {
        input: t,
        offset: n
      } = yield* jf({
        input: this.input.evaluate(e),
        offset: this.offset.evaluate(e, undefined)
      });
      let r = rp(n) ?? 0;
      if (r === 0) {
        return t;
      } else {
        return t.slice(r);
      }
    }
  };
  eD = class e extends bE {
    constructor(e, t, n, r, i) {
      super(r, i, e.isSynchronous);
      this.input = e;
      this.namedFields = t;
      this.ordering = n;
      this.referencedFields = r;
      this.referencedOuterFields = i;
      this.inputGroup = e.getGroup();
      let a = {};
      let o = Object.entries(t);
      for (let [e, t] of o) {
        a[e] = t.definition;
      }
      this.definition = {
        type: `array`,
        isNullable: false,
        definition: {
          type: `object`,
          isNullable: false,
          definitions: a
        }
      };
    }
    input;
    namedFields;
    ordering;
    referencedFields;
    referencedOuterFields;
    inputGroup;
    definition;
    getHash() {
      let e = {};
      let t = Object.entries(this.namedFields);
      for (let [n, r] of t) {
        e[n] = r.id;
      }
      return G(`ScalarArray`, this.inputGroup.id, e, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    getInputRequiredProps() {
      let e = new Q();
      let t = Object.values(this.namedFields);
      for (let n of t) {
        if (!ct(n.collection)) {
          e.add(n);
        }
      }
      return new uE(this.ordering, e);
    }
    optimize(e) {
      let t = this.getInputRequiredProps();
      let n = e.optimizeGroup(this.inputGroup, t);
      return new $(0).add(n);
    }
    getOptimized() {
      let t = this.getInputRequiredProps();
      let n = this.inputGroup.getOptimized(t);
      return new e(n, this.namedFields, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    *evaluate(e, t) {
      let n = new pE();
      if (e) {
        n.merge(e);
      }
      if (t) {
        n.merge(t);
      }
      let r = yield* this.input.evaluate(n);
      let i = Object.entries(this.namedFields);
      return {
        type: `array`,
        value: r.tuples.map(e => {
          let t = {};
          for (let [n, r] of i) {
            t[n] = e.getValue(r);
          }
          return {
            type: `object`,
            value: t
          };
        })
      };
    }
  };
  tD = class e extends bE {
    constructor(e, t) {
      super(e.referencedFields, e.referencedOuterFields, e.isSynchronous);
      this.input = e;
      this.definition = t;
      V(t.isNullable, `Unsupported non-nullable cast`);
    }
    input;
    definition;
    getHash() {
      return G(`ScalarCast`, this.input, this.definition);
    }
    optimize(e) {
      return this.input.optimize(e);
    }
    getOptimized() {
      let t = this.input.getOptimized();
      return new e(t, this.definition);
    }
    *evaluate(e, t) {
      let n = yield* this.input.evaluate(e, t);
      return JT.cast(n, this.definition);
    }
  };
  nD = class e extends bE {
    constructor(e, t, n, r, i) {
      super(r, i, e.isSynchronous);
      this.input = e;
      this.field = t;
      this.ordering = n;
      this.referencedFields = r;
      this.referencedOuterFields = i;
      this.inputGroup = e.getGroup();
      this.definition = {
        type: `array`,
        isNullable: false,
        definition: t.definition
      };
    }
    input;
    field;
    ordering;
    referencedFields;
    referencedOuterFields;
    inputGroup;
    definition;
    getHash() {
      return G(`ScalarFlatArray`, this.inputGroup.id, this.field.id, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    getInputRequiredProps() {
      let e = new Q();
      if (!ct(this.field.collection)) {
        e.add(this.field);
      }
      return new uE(this.ordering, e);
    }
    optimize(e) {
      let t = this.getInputRequiredProps();
      let n = e.optimizeGroup(this.inputGroup, t);
      return new $(0).add(n);
    }
    getOptimized() {
      let t = this.getInputRequiredProps();
      let n = this.inputGroup.getOptimized(t);
      return new e(n, this.field, this.ordering, this.referencedFields, this.referencedOuterFields);
    }
    *evaluate(e, t) {
      let n = new pE();
      if (e) {
        n.merge(e);
      }
      if (t) {
        n.merge(t);
      }
      return {
        type: `array`,
        value: (yield* this.input.evaluate(n)).tuples.map(e => e.getValue(this.field))
      };
    }
  };
  rD = {
    type: 0
  };
  iD = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarIn`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: JT.in(n, r, rD)
      };
    }
  };
  aD = {
    type: 1
  };
  oD = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.source = e;
      this.target = t;
    }
    source;
    target;
    definition = {
      type: `number`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarIndexOf`, this.source, this.target);
    }
    optimize(e) {
      let t = this.source.optimize(e);
      let n = this.target.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.source.getOptimized();
      let n = this.target.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        source: n,
        target: r
      } = yield* jf({
        source: this.source.evaluate(e, t),
        target: this.target.evaluate(e, t)
      });
      return {
        type: `number`,
        value: JT.indexOf(n, r, aD)
      };
    }
  };
  sD = class extends Error {};
  cD = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `array`,
      definition: {
        type: `string`,
        isNullable: false
      },
      isNullable: false
    };
    getHash() {
      return G(`ScalarIntersection`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      let i = Rp(n);
      let a = Rp(r);
      let o = [];
      let s = i.size < a.size ? i : a;
      let c = s === i ? a : i;
      for (let e of s) {
        if (c.has(e)) {
          o.push({
            type: `string`,
            value: e
          });
        }
      }
      return {
        type: `array`,
        value: o
      };
    }
  };
  lD = class e extends bE {
    constructor(e) {
      super(e.referencedFields, e.referencedOuterFields, e.isSynchronous);
      this.input = e;
    }
    input;
    definition = {
      type: `number`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarLength`, this.input);
    }
    optimize(e) {
      return this.input.optimize(e);
    }
    getOptimized() {
      let t = this.input.getOptimized();
      return new e(t);
    }
    *evaluate(e, t) {
      let n = yield* this.input.evaluate(e, t);
      return {
        type: `number`,
        value: JT.length(n)
      };
    }
  };
  uD = class e extends bE {
    constructor(e) {
      super(e.referencedFields, e.referencedOuterFields, e.isSynchronous);
      this.input = e;
    }
    input;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarNot`, this.input);
    }
    optimize(e) {
      return this.input.optimize(e);
    }
    getOptimized() {
      let t = this.input.getOptimized();
      return new e(t);
    }
    *evaluate(e, t) {
      return {
        type: `boolean`,
        value: !Wf(yield* this.input.evaluate(e, t))
      };
    }
  };
  dD = {
    type: 0
  };
  fD = class e extends bE {
    constructor(e, t) {
      let n = new Q();
      n.merge(e.referencedFields);
      n.merge(t.referencedFields);
      let r = new Q();
      r.merge(e.referencedOuterFields);
      r.merge(t.referencedOuterFields);
      let i = e.isSynchronous && t.isSynchronous;
      super(n, r, i);
      this.left = e;
      this.right = t;
    }
    left;
    right;
    definition = {
      type: `boolean`,
      isNullable: false
    };
    getHash() {
      return G(`ScalarNotIn`, this.left, this.right);
    }
    optimize(e) {
      let t = this.left.optimize(e);
      let n = this.right.optimize(e);
      return $.max(t, n);
    }
    getOptimized() {
      let t = this.left.getOptimized();
      let n = this.right.getOptimized();
      return new e(t, n);
    }
    *evaluate(e, t) {
      let {
        left: n,
        right: r
      } = yield* jf({
        left: this.left.evaluate(e, t),
        right: this.right.evaluate(e, t)
      });
      return {
        type: `boolean`,
        value: !JT.in(n, r, dD)
      };
    }
  };
  pD = class extends bE {
    constructor(e, t) {
      V(e.name !== nE, `Invalid field name`);
      let n = new Q();
      let r = new Q();
      if (t) {
        r.add(e);
      } else {
        n.add(e);
      }
      super(n, r, true);
      this.field = e;
      this.isOuterField = t;
      this.definition = e.definition;
    }
    field;
    isOuterField;
    definition;
    getHash() {
      return G(`ScalarVariable`, this.field.id, this.isOuterField);
    }
    optimize() {
      return new $(0);
    }
    getOptimized() {
      return this;
    }
    *evaluate(e, t) {
      if (this.isOuterField) {
        V(e, `Context must exist`);
        return e.getValue(this.field);
      } else {
        V(t, `Tuple must exist`);
        return t.getValue(this.field);
      }
    }
  };
  mD = class {
    constructor(e) {
      this.memo = e;
    }
    memo;
    finishRelational(e) {
      return this.memo.addRelational(e);
    }
    newRelationalScan(e) {
      let t = new kE(e);
      return this.finishRelational(t);
    }
    newRelationalIndexLookup(e, t) {
      let n = new DE(e, t);
      return this.finishRelational(n);
    }
    newRelationalLeftJoin(e, t, n) {
      let r = new ZE(e, t, n);
      return this.finishRelational(r);
    }
    newRelationalRightJoin(e, t, n) {
      return this.newRelationalLeftJoin(t, e, n);
    }
    newRelationalFilter(e, t) {
      if (t instanceof ME && t.value?.type === `boolean` && t.value.value === true) {
        return e;
      }
      if (e instanceof ZE && t.referencedFields.subsetOf(e.leftGroup.relational.outputFields)) {
        let n = this.newRelationalFilter(e.left, t);
        return this.newRelationalLeftJoin(n, e.right, e.constraint);
      }
      let n = new EE(e, t);
      return this.finishRelational(n);
    }
    newRelationalProject(e, t, n) {
      let r = new vE(e, t, n);
      return this.finishRelational(r);
    }
    newRelationalLimit(e, t, n) {
      if (e instanceof vE && t.referencedFields.subsetOf(e.inputGroup.relational.outputFields) && n.providedByFields(e.inputGroup.relational.outputFields)) {
        let r = this.newRelationalLimit(e.input, t, n);
        return this.newRelationalProject(r, e.projections, e.passthrough);
      }
      let r = new QE(e, t, n);
      return this.finishRelational(r);
    }
    newRelationalOffset(e, t, n) {
      let r = new $E(e, t, n);
      return this.finishRelational(r);
    }
    finishScalar(e) {
      if (!(e instanceof ME) && e.isSynchronous && e.referencedFields.size === 0 && e.referencedOuterFields.size === 0) {
        let t = e.evaluateSync();
        return this.newScalarConstant(e.definition, t);
      }
      return this.memo.addScalar(e);
    }
    removeUnknown(e, t) {
      if (e.definition.type !== `unknown` || t.type === `unknown`) {
        return e;
      }
      let n = {
        ...t,
        isNullable: true
      };
      return this.newScalarCast(e, n);
    }
    newScalarVariable(e, t) {
      let n = new pD(e, t);
      return this.finishScalar(n);
    }
    newScalarConstant(e, t) {
      let n = new ME(e, t);
      return this.finishScalar(n);
    }
    newScalarNot(e) {
      if (e instanceof uD) {
        if (e.input.definition.type === `boolean`) {
          return e.input;
        } else {
          return this.newScalarCast(e.input, {
            type: `boolean`,
            isNullable: true
          });
        }
      }
      if (e instanceof LE) {
        return this.newScalarNotEquals(e.left, e.right);
      }
      if (e instanceof HE) {
        return this.newScalarEquals(e.left, e.right);
      }
      if (e instanceof BE) {
        return this.newScalarGreaterThanOrEqual(e.left, e.right);
      }
      if (e instanceof VE) {
        return this.newScalarGreaterThan(e.left, e.right);
      }
      if (e instanceof RE) {
        return this.newScalarLessThanOrEqual(e.left, e.right);
      }
      if (e instanceof zE) {
        return this.newScalarLessThan(e.left, e.right);
      }
      if (e instanceof jE) {
        let t = this.newScalarNot(e.left);
        let n = this.newScalarNot(e.right);
        return this.newScalarOr(t, n);
      }
      if (e instanceof UE) {
        let t = this.newScalarNot(e.left);
        let n = this.newScalarNot(e.right);
        return this.newScalarAnd(t, n);
      }
      let t = new uD(e);
      return this.finishScalar(t);
    }
    newScalarAnd(e, t) {
      if (t instanceof ME && t.value?.type === `boolean` && t.value.value === true) {
        return e;
      }
      if (e instanceof ME && e.value?.type === `boolean` && e.value.value === true || t instanceof ME && t.value?.type === `boolean` && t.value.value === false) {
        return t;
      }
      if (e instanceof ME && e.value?.type === `boolean` && e.value.value === false) {
        return e;
      }
      let n = new jE(e, t);
      return this.finishScalar(n);
    }
    newScalarOr(e, t) {
      if (t instanceof ME && t.value?.type === `boolean` && t.value.value === true) {
        return t;
      }
      if (e instanceof ME && e.value?.type === `boolean` && e.value.value === true || t instanceof ME && t.value?.type === `boolean` && t.value.value === false) {
        return e;
      }
      if (e instanceof ME && e.value?.type === `boolean` && e.value.value === false) {
        return t;
      }
      let n = new UE(e, t);
      return this.finishScalar(n);
    }
    newScalarEquals(e, t) {
      let n = e instanceof pD;
      if (t instanceof pD && !n) {
        return this.newScalarEquals(t, e);
      }
      e = this.removeUnknown(e, t.definition);
      t = this.removeUnknown(t, e.definition);
      let r = new LE(e, t);
      return this.finishScalar(r);
    }
    newScalarNotEquals(e, t) {
      let n = e instanceof pD;
      if (t instanceof pD && !n) {
        return this.newScalarNotEquals(t, e);
      }
      e = this.removeUnknown(e, t.definition);
      t = this.removeUnknown(t, e.definition);
      let r = new HE(e, t);
      return this.finishScalar(r);
    }
    newScalarLessThan(e, t) {
      let n = e instanceof pD;
      if (t instanceof pD && !n) {
        return this.newScalarGreaterThan(t, e);
      }
      e = this.removeUnknown(e, t.definition);
      t = this.removeUnknown(t, e.definition);
      let r = new BE(e, t);
      return this.finishScalar(r);
    }
    newScalarLessThanOrEqual(e, t) {
      let n = e instanceof pD;
      if (t instanceof pD && !n) {
        return this.newScalarGreaterThanOrEqual(t, e);
      }
      e = this.removeUnknown(e, t.definition);
      t = this.removeUnknown(t, e.definition);
      let r = new VE(e, t);
      return this.finishScalar(r);
    }
    newScalarGreaterThan(e, t) {
      let n = e instanceof pD;
      if (t instanceof pD && !n) {
        return this.newScalarLessThan(t, e);
      }
      e = this.removeUnknown(e, t.definition);
      t = this.removeUnknown(t, e.definition);
      let r = new RE(e, t);
      return this.finishScalar(r);
    }
    newScalarGreaterThanOrEqual(e, t) {
      let n = e instanceof pD;
      if (t instanceof pD && !n) {
        return this.newScalarLessThanOrEqual(t, e);
      }
      e = this.removeUnknown(e, t.definition);
      t = this.removeUnknown(t, e.definition);
      let r = new zE(e, t);
      return this.finishScalar(r);
    }
    newScalarIn(e, t) {
      if (t.definition.type === `array`) {
        e = this.removeUnknown(e, t.definition.definition);
      }
      let n = {
        type: `array`,
        isNullable: true,
        definition: e.definition
      };
      t = this.removeUnknown(t, n);
      let r = new iD(e, t);
      return this.finishScalar(r);
    }
    newScalarNotIn(e, t) {
      if (t.definition.type === `array`) {
        e = this.removeUnknown(e, t.definition.definition);
      }
      let n = {
        type: `array`,
        isNullable: true,
        definition: e.definition
      };
      t = this.removeUnknown(t, n);
      let r = new fD(e, t);
      return this.finishScalar(r);
    }
    newScalarCase(e, t, n) {
      if (e) {
        let n = [];
        for (let {
          when: r,
          then: i
        } of t) {
          let t = new SE(this.removeUnknown(r, e.definition), i);
          n.push(t);
        }
        t = n;
      }
      let r = new CE(e, t, n);
      return this.finishScalar(r);
    }
    newScalarContains(e, t) {
      let n = new PE(e, t);
      return this.finishScalar(n);
    }
    newScalarStartsWith(e, t) {
      let n = new GE(e, t);
      return this.finishScalar(n);
    }
    newScalarEndsWith(e, t) {
      let n = new IE(e, t);
      return this.finishScalar(n);
    }
    newScalarLength(e) {
      let t = new lD(e);
      return this.finishScalar(t);
    }
    newScalarIndexOf(e, t) {
      let n = new oD(e, t);
      return this.finishScalar(n);
    }
    newScalarArray(e, t, n, r, i) {
      let a = new eD(e, t, n, r, i);
      return this.finishScalar(a);
    }
    newScalarFlatArray(e, t, n, r, i) {
      let a = new nD(e, t, n, r, i);
      return this.finishScalar(a);
    }
    newScalarIntersection(e, t) {
      let n = new cD(e, t);
      return this.finishScalar(n);
    }
    newScalarCast(e, t) {
      if (e.definition.type === t.type) {
        return e;
      }
      let n = new tD(e, t);
      return this.finishScalar(n);
    }
  };
  hD = class extends gE {};
  gD = class e extends hD {
    constructor(e, t, n) {
      super(false);
      this.input = e;
      this.fields = t;
      this.resolver = n;
      this.inputGroup = e.getGroup();
    }
    input;
    fields;
    resolver;
    inputGroup;
    getHash() {
      return G(`EnforcerResolve`, this.inputGroup.id, this.fields);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering() {
      return true;
    }
    canProvideResolvedFields(e) {
      return e.subsetOf(this.fields);
    }
    getInputRequiredProps(e) {
      let t = new Q();
      return new uE(e.ordering, t);
    }
    optimize(e, t) {
      let n = this.getInputRequiredProps(t);
      let r = e.optimizeGroup(this.inputGroup, n);
      return $.estimate(0, fE * 100).add(r);
    }
    getOptimized(t) {
      let n = this.getInputRequiredProps(t);
      let r = this.inputGroup.getOptimized(n);
      return new e(r, this.fields, this.resolver);
    }
    *evaluate(e) {
      let t = yield* this.input.evaluate(e);
      V(this.fields.subsetOf(t.fields), `Fields can't be resolved`);
      let n = new Map();
      for (let e of this.fields) {
        V(e.collection, `Collection required to resolve field`);
        let t = n.get(e.collection);
        if (!t) {
          t = new Q();
          n.set(e.collection, t);
        }
        t.add(e);
      }
      for (let e of t.tuples) {
        for (let t of this.fields) {
          zp(e.getValue(t), this.resolver);
        }
      }
      let r = yield Promise.all(Array.from(n).map(async ([e, n]) => {
        let r = [];
        for (let n of t.tuples) {
          let t = n.getPointer(e);
          if (t) {
            r.push(t);
          }
        }
        let i = await e.data.resolveItems(r, this.resolver.priority);
        V(i.length === r.length, `Invalid number of items`);
        return {
          collection: e,
          fields: n,
          items: i,
          nextItemIndex: 0
        };
      }));
      return t.map(t.fields, e => {
        let t = new pE();
        t.merge(e);
        for (let n of r) {
          let {
            collection: r,
            fields: i,
            items: a
          } = n;
          let o = e.getPointer(r);
          if (!o) {
            continue;
          }
          let s = a[n.nextItemIndex++];
          V(s, `Item not found`);
          V(s.pointer === o, `Pointer mismatch`);
          for (let e of i) {
            let n = e.getValue(s);
            t.addValue(e, n);
          }
        }
        return t;
      });
    }
  };
  _D = {
    type: 0
  };
  vD = class e extends hD {
    constructor(e, t) {
      super(e.isSynchronous);
      this.input = e;
      this.ordering = t;
      this.inputGroup = e.getGroup();
    }
    input;
    ordering;
    inputGroup;
    getHash() {
      return G(`EnforcerSort`, this.inputGroup.id, this.ordering);
    }
    getOutputFields() {
      return this.inputGroup.relational.outputFields;
    }
    canProvideOrdering(e) {
      return e.equals(this.ordering);
    }
    canProvideResolvedFields() {
      return true;
    }
    getInputRequiredProps(e) {
      let t = new Q(e.resolvedFields);
      for (let {
        field: e
      } of this.ordering.fields) {
        if (e.name !== nE) {
          if (!ct(e.collection)) {
            t.add(e);
          }
        }
      }
      return new uE(new lE(), t);
    }
    optimize(e, t) {
      let n = this.getInputRequiredProps(t);
      let r = e.optimizeGroup(this.inputGroup, n);
      return new $(0).add(r);
    }
    getOptimized(t) {
      let n = this.getInputRequiredProps(t);
      let r = this.inputGroup.getOptimized(n);
      return new e(r, this.ordering);
    }
    *evaluate(e) {
      return (yield* this.input.evaluate(e)).sort((e, t) => {
        for (let {
          field: n,
          direction: r
        } of this.ordering.fields) {
          let i = r === `asc`;
          if (n.name === nE) {
            let r = n.collection;
            V(r, `Collection required for sorting`);
            let a = e.getPointer(r);
            V(a, `Pointer required for sorting`);
            let o = {
              pointer: a,
              data: {}
            };
            let s = t.getPointer(r);
            V(s, `Pointer required for sorting`);
            let c = {
              pointer: s,
              data: {}
            };
            let l = r.data.compareItems(o, c);
            if (i) {
              return l;
            } else {
              return -l;
            }
          }
          let a = e.getValue(n);
          let o = t.getValue(n);
          if (!JT.equal(a, o, _D)) {
            if (lt(a) || JT.lessThan(a, o, _D)) {
              if (i) {
                return -1;
              } else {
                return 1;
              }
            }
            if (lt(o) || JT.greaterThan(a, o, _D)) {
              if (i) {
                return 1;
              } else {
                return -1;
              }
            }
            throw Error(`Invalid comparison`);
          }
        }
        return 0;
      });
    }
  };
  yD = class {
    constructor(e, t, n) {
      this.query = e;
      this.locale = t;
      this.resolver = n;
    }
    query;
    locale;
    resolver;
    memo = new XE();
    normalizer = new mD(this.memo);
    explorer = new KE(this.normalizer);
    optimize(e) {
      let t = new wE(this.normalizer, this.query, this.locale).build();
      let n = Df(e);
      if (n) {
        return n.then(() => this.optimizeBuiltQuery(t));
      } else {
        return this.optimizeBuiltQuery(t);
      }
    }
    optimizeBuiltQuery(e) {
      let t = e.takeNode().getGroup();
      let n = e.getRequiredProps();
      this.optimizeGroup(t, n);
      return [t.getOptimized(n), e.getNamedFields()];
    }
    optimizeGroup(e, t) {
      let n = e.getWinner(t);
      if (n.node) {
        return n.cost;
      }
      let r = e.nodes[0];
      V(r, `Normalized node not found`);
      this.createEnforcer(n, r, t);
      for (let r of e.nodes) {
        if (t.canProvide(r)) {
          let e = r.optimize(this, t);
          n.update(r, e);
        }
        if (t.isMinimal) {
          this.explorer.explore(r);
        }
      }
      return n.cost;
    }
    createEnforcer(e, t, n) {
      if (n.resolvedFields.size > 0) {
        let r = new gD(t, n.resolvedFields, this.resolver);
        let i = r.optimize(this, n);
        e.update(r, i);
      }
      if (n.ordering.length > 0) {
        let r = new vD(t, n.ordering);
        let i = r.optimize(this, n);
        e.update(r, i);
      }
    }
  };
  bD = Cf(`query-engine`);
  xD = class {
    async evalQuery(e, t, n, r) {
      if (bD.enabled) {
        bD.debug(`Query:
${Qp(e)}`);
      }
      let i = new tE(e, t, r);
      let a = new yD(e, t, i);
      let o = Df(i.priority);
      if (o) {
        await o;
      }
      let s = a.optimize(r);
      let [c, l] = mt(s) ? await s : s;
      let u = Df(r);
      if (u) {
        await u;
      }
      let d = await c.evaluateAsync(r);
      let f = Object.entries(l);
      let p = [];
      let m = [];
      for (let e of d.tuples) {
        let t = Df(r);
        if (t) {
          await t;
        }
        let a = {};
        let o = {};
        for (let [t, r] of f) {
          let s = e.getValue(r);
          a[t] = i.resolveValue(s);
          if (n) {
            o[t] = s;
          }
        }
        if (n) {
          p.push(o);
        }
        m.push(jf(a, r));
      }
      let h = Af(Mf(m, r), r);
      if (n) {
        return [mt(h) ? await h : h, p];
      } else {
        return h;
      }
    }
    async serializeableQuery(e, t, n) {
      return this.evalQuery(e, t, true, n);
    }
    async query(e, t, n) {
      return this.evalQuery(e, t, false, n);
    }
    resolveSerializableQueryResult(e, t, n, r) {
      let i = new tE(t, n, r);
      return Af(Mf(e.map(e => {
        let t = {};
        let n;
        for (n in e) {
          let r = e[n];
          t[n] = i.resolveValue(r);
        }
        return jf(t);
      })), undefined, false);
    }
  };
  SD = hv.QueryCache;
  CD = class {
    constructor(e, t = Infinity) {
      this.queryEngine = e;
      this.maxSize = t;
    }
    queryEngine;
    maxSize;
    cache = new Map();
    serializedCache = vv === undefined ? undefined : new Map();
    clear() {
      this.cache.clear();
      this.serializedCache?.clear();
    }
    prune() {
      if (!(this.cache.size <= this.maxSize)) {
        for (let [e, t] of this.cache) {
          if (this.cache.size <= this.maxSize) {
            break;
          }
          if (t.value.state !== `pending`) {
            this.cache.delete(e);
            this.serializedCache?.delete(e);
          }
        }
      }
    }
    get(e, t, n) {
      let r = tm(e, t);
      let i = this.cache.get(r);
      if (i) {
        let a = wp(n) ?? `user-visible`;
        let o = wp(i.priority);
        if (o === undefined && n !== undefined && i.value.state === `pending`) {
          this.cache.delete(r);
          return this.get(e, t, n);
        }
        if (o !== undefined && qn(a, o) && i.value.state === `pending`) {
          this.cache.delete(r);
          return this.get(e, t, a);
        }
        this.cache.delete(r);
        this.cache.set(r, i);
        if (vv !== undefined && this.serializedCache !== undefined && !_p(r) && i.value.state === `fulfilled`) {
          let e = this.serializedCache.get(r);
          if (e !== undefined) {
            vv.set(SD, r, e);
          }
        }
        return i.value;
      }
      let a = new X_(() => {
        let i = _p(r);
        let a = i ? undefined : Cn(SD, r);
        if (a) {
          try {
            return this.queryEngine.resolveSerializableQueryResult(a, e, t);
          } catch (e) {
            xn(e, r);
          }
        }
        if (vv !== undefined && !i) {
          return this.queryEngine.serializeableQuery(e, t, n).then(([e, t]) => {
            this.serializedCache?.set(r, t);
            vv.set(SD, r, t);
            return e;
          });
        } else {
          return this.queryEngine.query(e, t, n);
        }
      });
      this.cache.set(r, {
        value: a,
        priority: n
      });
      this.prune();
      return a;
    }
  };
  wD = new CD(new xD());
  TD = `style[data-framer-breakpoint-css]`;
  ED = `page`;
  DD = Symbol(`cycle`);
  AD = (() => {
    let e = a(null);
    e.displayName = `TickerContext`;
    return e;
  })();
  jD = (() => {
    let e = a(undefined);
    e.displayName = `TickerItemContext`;
    return e;
  })();
  MD = (e, t, n, r, i) => ({
    sign: 1,
    direction: i,
    lengthProp: t,
    viewportLengthProp: n,
    paddingStartProp: r,
    measureItem: n => ({
      start: n[e],
      end: n[e] + n[t]
    }),
    getCumulativeInset: t => {
      let n = 0;
      let r = t;
      while (r) {
        n += r[e];
        r = r.offsetParent;
      }
      return n;
    }
  });
  ND = MD(`offsetLeft`, `offsetWidth`, `innerWidth`, `paddingLeft`, `right`);
  PD = MD(`offsetTop`, `offsetHeight`, `innerHeight`, `paddingTop`, `bottom`);
  FD = {
    ...ND,
    sign: -1,
    direction: `left`,
    paddingStartProp: `paddingRight`,
    measureItem: (e, t) => {
      let n = e.offsetWidth;
      let r = Um(e, t);
      return {
        start: r,
        end: r + n
      };
    },
    getCumulativeInset: e => {
      let t = 0;
      let n = e;
      while (n) {
        t += Um(n, n.offsetParent);
        n = n.offsetParent;
      }
      return t;
    }
  };
  ID = {
    start: `flex-start`,
    end: `flex-end`
  };
  LD = b($m);
  RD = {
    start: 0,
    end: 0
  };
  zD = {
    display: `flex`,
    position: `relative`
  };
  BD = {
    display: `flex`,
    position: `relative`,
    willChange: `transform`,
    listStyleType: `none`,
    padding: 0,
    margin: 0,
    justifyContent: `flex-start`
  };
  VD = {
    duration: 0.2,
    ease: `linear`
  };
  HD = b(function (e, t) {
    let {
      children: n,
      as: r,
      tickerEffectVelocity: i,
      tickerEffectAlign: a,
      axis: o,
      directionModifier: s,
      hoverModifier: c,
      gap: l,
      overflow: u,
      playState: d,
      ...f
    } = e;
    let p = r ?? P.div;
    let m = Bo();
    let h = (d === `paused` ? 0 : i ?? 100) * s;
    return _(LD, {
      ref: t,
      as: p,
      ...f,
      gap: l,
      axis: o,
      align: a ?? `center`,
      isStatic: m,
      velocity: h,
      hoverFactor: c,
      itemSize: `manual`,
      overflow: u
    });
  });
  UD = b(function (e, t) {
    let {
      children: n,
      as: i,
      tickerEffectVelocity: a,
      tickerEffectAlign: o,
      axis: s,
      directionModifier: l,
      hoverModifier: u,
      gap: d,
      overflow: f,
      playState: p,
      ...m
    } = e;
    let h = i ?? P.div;
    let g = ei() === `rtl` && s === `x` ? -1 : 1;
    let v = (p === `paused` ? 0 : a ?? 100) * l * g;
    let y = se(0);
    let b = r(0);
    let x = r(false);
    let S = r(false);
    let C = r(false);
    let w = e => {
      if (C.current && e.target && e.target !== e.currentTarget) {
        e.preventDefault();
        e.stopPropagation();
      }
    };
    ce((e, t) => {
      let n = Math.abs(y.getVelocity());
      let r = S.current ? v * u : v;
      if (performance.now() > b.current && (!x.current || n < Math.abs(r))) {
        let e = t / 1000 * r;
        let n = y.get() - e;
        x.current &&= (y.stop(), false);
        y.set(n);
      }
    });
    c(() => {
      if (p === `paused`) {
        y.stop();
      }
    }, [p, y]);
    return _(LD, {
      ref: t,
      as: h,
      ...m,
      gap: d,
      axis: s,
      align: o ?? `center`,
      itemSize: `manual`,
      overflow: f,
      _dragX: s === `x` ? y : undefined,
      _dragY: s === `y` ? y : undefined,
      offset: y,
      drag: s,
      dragMomentum: true,
      onClickCapture: w,
      onDragStart: () => {
        C.current = true;
      },
      onDragEnd: () => {
        b.current = performance.now();
        x.current = true;
        setTimeout(() => {
          C.current = false;
        }, 5);
      },
      onMouseEnter: () => {
        S.current = true;
      },
      onMouseLeave: () => {
        S.current = false;
      }
    });
  });
  WD = (() => {
    let e = a(undefined);
    e.displayName = `TickerContext`;
    return e;
  })();
  GD = ({
    onPlayStateChange: e,
    children: n
  }) => {
    let r = t(() => ({
      start: () => m(() => e(`running`)),
      stop: () => m(() => e(`paused`))
    }), [e]);
    return _(WD.Provider, {
      value: r,
      children: n
    });
  };
  KD = b(function (e, t) {
    let {
      children: n,
      tickerEffectDraggable: r,
      tickerEffectStackDirection: i,
      tickerEffectXOverflow: a,
      tickerEffectYOverflow: o,
      tickerEffectOverflow: s,
      tickerEffectGap: c,
      tickerEffectDirectionModifier: l,
      tickerEffectHoverModifier: u,
      tickerEffectPosition: f,
      tickerEffectIsDataRepeater: p,
      style: m,
      ...h
    } = e;
    let g = Bo();
    let [v, y] = d(`running`);
    let b = i?.startsWith(`column`) ? `y` : `x`;
    let x = l === `reverse` ? -1 : 1;
    let S = U(u) ? u / 100 : 1;
    let C = (b === `x` ? a ?? s ?? `visible` : o ?? s ?? `visible`) === `visible`;
    let w = nh(c, b);
    let T = Lm(n);
    let E = {
      ...m,
      "--ticker-cms-total-children": p ? T.length : undefined,
      position: f
    };
    if (g || !r) {
      return _(GD, {
        onPlayStateChange: y,
        children: _(HD, {
          ...h,
          style: E,
          ref: t,
          axis: b,
          gap: w,
          overflow: C,
          directionModifier: x,
          hoverModifier: S,
          items: T,
          playState: v
        })
      });
    } else {
      return _(GD, {
        onPlayStateChange: y,
        children: _(UD, {
          ...h,
          style: E,
          ref: t,
          axis: b,
          gap: w,
          overflow: C,
          directionModifier: x,
          hoverModifier: S,
          items: T,
          playState: v
        })
      });
    }
  });
  qD = e => t => t.tickerEffectEnabled ? _(KD, {
    ...t,
    as: e
  }) : _(e, {
    ...t
  });
  JD = g.createContext(undefined);
  YD = () => g.useContext(JD);
  XD = {
    Arial: {
      Regular: {
        selector: `Arial`,
        weight: undefined
      },
      Black: {
        selector: `Arial-Black`,
        weight: undefined
      },
      Narrow: {
        selector: `Arial Narrow`,
        weight: undefined
      },
      "Rounded Bold": {
        selector: `Arial Rounded MT Bold`,
        weight: undefined
      }
    },
    Avenir: {
      Book: {
        selector: `Avenir`,
        weight: undefined
      },
      Light: {
        selector: `Avenir-Light`,
        weight: undefined
      },
      Medium: {
        selector: `Avenir-Medium`,
        weight: undefined
      },
      Heavy: {
        selector: `Avenir-Heavy`,
        weight: undefined
      },
      Black: {
        selector: `Avenir-Black`,
        weight: undefined
      }
    },
    "Avenir Next": {
      Regular: {
        selector: `Avenir Next`,
        weight: undefined
      },
      "Ultra Light": {
        selector: `AvenirNext-UltraLight`,
        weight: undefined
      },
      Medium: {
        selector: `AvenirNext-Medium`,
        weight: undefined
      },
      "Demi Bold": {
        selector: `AvenirNext-DemiBold`,
        weight: undefined
      },
      Heavy: {
        selector: `AvenirNext-Heavy`,
        weight: undefined
      }
    },
    "Avenir Next Condensed": {
      Regular: {
        selector: `Avenir Next Condensed`,
        weight: undefined
      },
      "Ultra Light": {
        selector: `AvenirNextCondensed-UltraLight`,
        weight: undefined
      },
      Medium: {
        selector: `AvenirNextCondensed-Medium`,
        weight: undefined
      },
      "Demi Bold": {
        selector: `AvenirNextCondensed-DemiBold`,
        weight: undefined
      },
      Heavy: {
        selector: `AvenirNextCondensed-Heavy`,
        weight: undefined
      }
    },
    Baskerville: {
      Regular: {
        selector: `Baskerville`,
        weight: undefined
      },
      "Semi Bold": {
        selector: `Baskerville-SemiBold`,
        weight: undefined
      }
    },
    "Bodoni 72": {
      Book: {
        selector: `Bodoni 72`,
        weight: undefined
      },
      Oldstyle: {
        selector: `Bodoni 72 Oldstyle`,
        weight: undefined
      },
      Smallcaps: {
        selector: `Bodoni 72 Smallcaps`,
        weight: undefined
      }
    },
    Courier: {
      Regular: {
        selector: `Courier`,
        weight: undefined
      }
    },
    "Courier New": {
      Regular: {
        selector: `Courier New`,
        weight: undefined
      }
    },
    Futura: {
      Medium: {
        selector: `Futura`,
        weight: undefined
      },
      Condensed: {
        selector: `Futura-CondensedMedium`,
        weight: undefined
      },
      "Condensed ExtraBold": {
        selector: `Futura-CondensedExtraBold`,
        weight: undefined
      }
    },
    Georgia: {
      Regular: {
        selector: `Georgia`,
        weight: undefined
      }
    },
    "Gill Sans": {
      Regular: {
        selector: `Gill Sans`,
        weight: undefined
      },
      Light: {
        selector: `GillSans-Light`,
        weight: undefined
      },
      SemiBold: {
        selector: `GillSans-SemiBold`,
        weight: undefined
      },
      UltraBold: {
        selector: `GillSans-UltraBold`,
        weight: undefined
      }
    },
    Helvetica: {
      Regular: {
        selector: `Helvetica`,
        weight: undefined
      },
      Light: {
        selector: `Helvetica-Light`,
        weight: undefined
      },
      Bold: {
        selector: `Helvetica-Bold`,
        weight: undefined
      },
      Oblique: {
        selector: `Helvetica-Oblique`,
        weight: undefined
      },
      "Light Oblique": {
        selector: `Helvetica-LightOblique`,
        weight: undefined
      },
      "Bold Oblique": {
        selector: `Helvetica-BoldOblique`,
        weight: undefined
      }
    },
    "Helvetica Neue": {
      Regular: {
        selector: `Helvetica Neue`,
        weight: undefined
      },
      UltraLight: {
        selector: `HelveticaNeue-UltraLight`,
        weight: undefined
      },
      Thin: {
        selector: `HelveticaNeue-Thin`,
        weight: undefined
      },
      Light: {
        selector: `HelveticaNeue-Light`,
        weight: undefined
      },
      Medium: {
        selector: `HelveticaNeue-Medium`,
        weight: undefined
      },
      Bold: {
        selector: `HelveticaNeue-Bold`,
        weight: undefined
      },
      Italic: {
        selector: `HelveticaNeue-Italic`,
        weight: undefined
      },
      "UltraLight Italic": {
        selector: `HelveticaNeue-UltraLightItalic`,
        weight: undefined
      },
      "Thin Italic": {
        selector: `HelveticaNeue-ThinItalic`,
        weight: undefined
      },
      "Light Italic": {
        selector: `HelveticaNeue-LightItalic`,
        weight: undefined
      },
      "Medium Italic": {
        selector: `HelveticaNeue-MediumItalic`,
        weight: undefined
      },
      "Bold Italic": {
        selector: `HelveticaNeue-BoldItalic`,
        weight: undefined
      },
      "Condensed Bold": {
        selector: `HelveticaNeue-CondensedBold`,
        weight: undefined
      },
      "Condensed Black": {
        selector: `HelveticaNeue-CondensedBlack`,
        weight: undefined
      }
    },
    "Hoefler Text": {
      Regular: {
        selector: `Hoefler Text`,
        weight: undefined
      }
    },
    Impact: {
      Regular: {
        selector: `Impact`,
        weight: undefined
      }
    },
    "Lucida Grande": {
      Regular: {
        selector: `Lucida Grande`,
        weight: undefined
      }
    },
    Menlo: {
      Regular: {
        selector: `Menlo`,
        weight: undefined
      }
    },
    Monaco: {
      Regular: {
        selector: `Monaco`,
        weight: undefined
      }
    },
    Optima: {
      Regular: {
        selector: `Optima`,
        weight: undefined
      },
      ExtraBlack: {
        selector: `Optima-ExtraBlack`,
        weight: undefined
      }
    },
    Palatino: {
      Regular: {
        selector: `Palatino`,
        weight: undefined
      }
    },
    "SF Pro Display": {
      Regular: {
        selector: `__SF-UI-Display-Regular__`,
        weight: 400
      },
      Ultralight: {
        selector: `__SF-UI-Display-Ultralight__`,
        weight: 100
      },
      Thin: {
        selector: `__SF-UI-Display-Thin__`,
        weight: 200
      },
      Light: {
        selector: `__SF-UI-Display-Light__`,
        weight: 300
      },
      Medium: {
        selector: `__SF-UI-Display-Medium__`,
        weight: 500
      },
      Semibold: {
        selector: `__SF-UI-Display-Semibold__`,
        weight: 600
      },
      Bold: {
        selector: `__SF-UI-Display-Bold__`,
        weight: 700
      },
      Heavy: {
        selector: `__SF-UI-Display-Heavy__`,
        weight: 800
      },
      Black: {
        selector: `__SF-UI-Display-Black__`,
        weight: 900
      },
      Italic: {
        selector: `__SF-UI-Display-Italic__`,
        weight: 400
      },
      "Ultralight Italic": {
        selector: `__SF-UI-Display-Ultralight-Italic__`,
        weight: 100
      },
      "Thin Italic": {
        selector: `__SF-UI-Display-Thin-Italic__`,
        weight: 200
      },
      "Light Italic": {
        selector: `__SF-UI-Display-Light-Italic__`,
        weight: 300
      },
      "Medium Italic": {
        selector: `__SF-UI-Display-Medium-Italic__`,
        weight: 500
      },
      "Semibold Italic": {
        selector: `__SF-UI-Display-Semibold-Italic__`,
        weight: 600
      },
      "Bold Italic": {
        selector: `__SF-UI-Display-Bold-Italic__`,
        weight: 700
      },
      "Heavy Italic": {
        selector: `__SF-UI-Display-Heavy-Italic__`,
        weight: 800
      },
      "Black Italic": {
        selector: `__SF-UI-Display-Black-Italic__`,
        weight: 900
      }
    },
    "SF Pro Display Condensed": {
      Regular: {
        selector: `__SF-UI-Display-Condensed-Regular__`,
        weight: 400
      },
      Ultralight: {
        selector: `__SF-UI-Display-Condensed-Ultralight__`,
        weight: 100
      },
      Thin: {
        selector: `__SF-UI-Display-Condensed-Thin__`,
        weight: 200
      },
      Light: {
        selector: `__SF-UI-Display-Condensed-Light__`,
        weight: 300
      },
      Medium: {
        selector: `__SF-UI-Display-Condensed-Medium__`,
        weight: 500
      },
      Semibold: {
        selector: `__SF-UI-Display-Condensed-Semibold__`,
        weight: 600
      },
      Bold: {
        selector: `__SF-UI-Display-Condensed-Bold__`,
        weight: 700
      },
      Heavy: {
        selector: `__SF-UI-Display-Condensed-Heavy__`,
        weight: 800
      },
      Black: {
        selector: `__SF-UI-Display-Condensed-Black__`,
        weight: 900
      }
    },
    "SF Pro Text": {
      Regular: {
        selector: `__SF-UI-Text-Regular__`,
        weight: 400
      },
      Light: {
        selector: `__SF-UI-Text-Light__`,
        weight: 200
      },
      Medium: {
        selector: `__SF-UI-Text-Medium__`,
        weight: 500
      },
      Semibold: {
        selector: `__SF-UI-Text-Semibold__`,
        weight: 600
      },
      Bold: {
        selector: `__SF-UI-Text-Bold__`,
        weight: 700
      },
      Heavy: {
        selector: `__SF-UI-Text-Heavy__`,
        weight: 800
      },
      Italic: {
        selector: `__SF-UI-Text-Italic__`,
        weight: 400
      },
      "Light Italic": {
        selector: `__SF-UI-Text-Light-Italic__`,
        weight: 200
      },
      "Medium Italic": {
        selector: `__SF-UI-Text-Medium-Italic__`,
        weight: 500
      },
      "Semibold Italic": {
        selector: `__SF-UI-Text-Semibold-Italic__`,
        weight: 600
      },
      "Bold Italic": {
        selector: `__SF-UI-Text-Bold-Italic__`,
        weight: 700
      },
      "Heavy Italic": {
        selector: `__SF-UI-Text-Heavy-Italic__`,
        weight: 800
      }
    },
    "SF Pro Text Condensed": {
      Regular: {
        selector: `__SF-UI-Text-Condensed-Regular__`,
        weight: 400
      },
      Light: {
        selector: `__SF-UI-Text-Condensed-Light__`,
        weight: 200
      },
      Medium: {
        selector: `__SF-UI-Text-Condensed-Medium__`,
        weight: 500
      },
      Semibold: {
        selector: `__SF-UI-Text-Condensed-Semibold__`,
        weight: 600
      },
      Bold: {
        selector: `__SF-UI-Text-Condensed-Bold__`,
        weight: 700
      },
      Heavy: {
        selector: `__SF-UI-Text-Condensed-Heavy__`,
        weight: 800
      }
    },
    Tahoma: {
      Regular: {
        selector: `Tahoma`,
        weight: undefined
      }
    },
    Times: {
      Regular: {
        selector: `Times`,
        weight: undefined
      }
    },
    "Times New Roman": {
      Regular: {
        selector: `Times New Roman`,
        weight: undefined
      }
    },
    Trebuchet: {
      Regular: {
        selector: `Trebuchet MS`,
        weight: undefined
      }
    },
    Verdana: {
      Regular: {
        selector: `Verdana`,
        weight: undefined
      }
    }
  };
  ZD = {
    "__SF-Compact-Display-Regular__": `SFCompactDisplay-Regular|.SFCompactDisplay-Regular`,
    "__SF-Compact-Display-Ultralight__": `SFCompactDisplay-Ultralight|.SFCompactDisplay-Ultralight`,
    "__SF-Compact-Display-Thin__": `SFCompactDisplay-Thin|.SFCompactDisplay-Thin`,
    "__SF-Compact-Display-Light__": `SFCompactDisplay-Light|.SFCompactDisplay-Light`,
    "__SF-Compact-Display-Medium__": `SFCompactDisplay-Medium|.SFCompactDisplay-Medium`,
    "__SF-Compact-Display-Semibold__": `SFCompactDisplay-Semibold|.SFCompactDisplay-Semibold`,
    "__SF-Compact-Display-Heavy__": `SFCompactDisplay-Heavy|.SFCompactDisplay-Heavy`,
    "__SF-Compact-Display-Black__": `SFCompactDisplay-Black|.SFCompactDisplay-Black`,
    "__SF-Compact-Display-Bold__": `SFCompactDisplay-Bold|.SFCompactDisplay-Bold`,
    "__SF-UI-Text-Regular__": `.SFNSText|SFProText-Regular|SFUIText-Regular|.SFUIText`,
    "__SF-UI-Text-Light__": `.SFNSText-Light|SFProText-Light|SFUIText-Light|.SFUIText-Light`,
    "__SF-UI-Text-Medium__": `.SFNSText-Medium|SFProText-Medium|SFUIText-Medium|.SFUIText-Medium`,
    "__SF-UI-Text-Semibold__": `.SFNSText-Semibold|SFProText-Semibold|SFUIText-Semibold|.SFUIText-Semibold`,
    "__SF-UI-Text-Bold__": `.SFNSText-Bold|SFProText-Bold|SFUIText-Bold|.SFUIText-Bold`,
    "__SF-UI-Text-Heavy__": `.SFNSText-Heavy|SFProText-Heavy|.SFUIText-Heavy`,
    "__SF-UI-Text-Italic__": `.SFNSText-Italic|SFProText-Italic|SFUIText-Italic|.SFUIText-Italic`,
    "__SF-UI-Text-Light-Italic__": `.SFNSText-LightItalic|SFProText-LightItalic|SFUIText-LightItalic|.SFUIText-LightItalic`,
    "__SF-UI-Text-Medium-Italic__": `.SFNSText-MediumItalic|SFProText-MediumItalic|SFUIText-MediumItalic|.SFUIText-MediumItalic`,
    "__SF-UI-Text-Semibold-Italic__": `.SFNSText-SemiboldItalic|SFProText-SemiboldItalic|SFUIText-SemiboldItalic|.SFUIText-SemiboldItalic`,
    "__SF-UI-Text-Bold-Italic__": `.SFNSText-BoldItalic|SFProText-BoldItalic|SFUIText-BoldItalic|.SFUIText-BoldItalic`,
    "__SF-UI-Text-Heavy-Italic__": `.SFNSText-HeavyItalic|SFProText-HeavyItalic|.SFUIText-HeavyItalic`,
    "__SF-Compact-Text-Regular__": `SFCompactText-Regular|.SFCompactText-Regular`,
    "__SF-Compact-Text-Light__": `SFCompactText-Light|.SFCompactText-Light`,
    "__SF-Compact-Text-Medium__": `SFCompactText-Medium|.SFCompactText-Medium`,
    "__SF-Compact-Text-Semibold__": `SFCompactText-Semibold|.SFCompactText-Semibold`,
    "__SF-Compact-Text-Bold__": `SFCompactText-Bold|.SFCompactText-Bold`,
    "__SF-Compact-Text-Heavy__": `SFCompactText-Heavy|.SFCompactText-Heavy`,
    "__SF-Compact-Text-Italic__": `SFCompactText-Italic|.SFCompactText-Italic`,
    "__SF-Compact-Text-Light-Italic__": `SFCompactText-LightItalic|.SFCompactText-LightItalic`,
    "__SF-Compact-Text-Medium-Italic__": `SFCompactText-MediumItalic|.SFCompactText-MediumItalic`,
    "__SF-Compact-Text-Semibold-Italic__": `SFCompactText-SemiboldItalic|.SFCompactText-SemiboldItalic`,
    "__SF-Compact-Text-Bold-Italic__": `SFCompactText-BoldItalic|.SFCompactText-BoldItalic`,
    "__SF-Compact-Text-Heavy-Italic__": `SFCompactText-HeavyItalic|.SFCompactText-HeavyItalic`,
    "__SF-UI-Display-Condensed-Regular__": `.SFNSDisplayCondensed-Regular|SFUIDisplayCondensed-Regular|.SFUIDisplayCondensed-Regular`,
    "__SF-UI-Display-Condensed-Ultralight__": `.SFNSDisplayCondensed-Ultralight|SFUIDisplayCondensed-Ultralight|.SFUIDisplayCondensed-Ultralight`,
    "__SF-UI-Display-Condensed-Thin__": `.SFNSDisplayCondensed-Thin|SFUIDisplayCondensed-Thin|.SFUIDisplayCondensed-Thin`,
    "__SF-UI-Display-Condensed-Light__": `.SFNSDisplayCondensed-Light|SFUIDisplayCondensed-Light|.SFUIDisplayCondensed-Light`,
    "__SF-UI-Display-Condensed-Medium__": `.SFNSDisplayCondensed-Medium|SFUIDisplayCondensed-Medium|.SFUIDisplayCondensed-Medium`,
    "__SF-UI-Display-Condensed-Semibold__": `.SFNSDisplayCondensed-Semibold|SFUIDisplayCondensed-Semibold|.SFUIDisplayCondensed-Semibold`,
    "__SF-UI-Display-Condensed-Bold__": `.SFNSDisplayCondensed-Bold|SFUIDisplayCondensed-Bold|.SFUIDisplayCondensed-Bold`,
    "__SF-UI-Display-Condensed-Heavy__": `.SFNSDisplayCondensed-Heavy|SFUIDisplayCondensed-Heavy|.SFUIDisplayCondensed-Heavy`,
    "__SF-UI-Display-Condensed-Black__": `.SFNSDisplayCondensed-Black|.SFUIDisplayCondensed-Black`,
    "__SF-UI-Display-Regular__": `.SFNSDisplay|SFProDisplay-Regular|SFUIDisplay-Regular|.SFUIDisplay`,
    "__SF-UI-Display-Ultralight__": `.SFNSDisplay-Ultralight|SFProDisplay-Ultralight|SFUIDisplay-Ultralight|.SFUIDisplay-Ultralight`,
    "__SF-UI-Display-Thin__": `.SFNSDisplay-Thin|SFProDisplay-Thin|SFUIDisplay-Thin|.SFUIDisplay-Thin`,
    "__SF-UI-Display-Light__": `.SFNSDisplay-Light|SFProDisplay-Light|SFUIDisplay-Light|.SFUIDisplay-Light`,
    "__SF-UI-Display-Medium__": `.SFNSDisplay-Medium|SFProDisplay-Medium|SFUIDisplay-Medium|.SFUIDisplay-Medium`,
    "__SF-UI-Display-Semibold__": `.SFNSDisplay-Semibold|SFProDisplay-Semibold|SFUIDisplay-Semibold|.SFUIDisplay-Semibold`,
    "__SF-UI-Display-Bold__": `.SFNSDisplay-Bold|SFProDisplay-Bold|SFUIDisplay-Bold|.SFUIDisplay-Bold`,
    "__SF-UI-Display-Heavy__": `.SFNSDisplay-Heavy|SFProDisplay-Heavy|SFUIDisplay-Heavy|.SFUIDisplay-Heavy`,
    "__SF-UI-Display-Black__": `.SFNSDisplay-Black|SFProDisplay-Black|.SFUIDisplay-Black`,
    "__SF-UI-Display-Italic__": `.SFNSDisplay-Italic|SFProDisplay-Italic|SFUIDisplay-Italic`,
    "__SF-UI-Display-Ultralight-Italic__": `.SFNSDisplay-UltralightItalic|SFProDisplay-UltralightItalic|SFUIDisplay-UltralightItalic|.SFUIDisplay-UltralightItalic`,
    "__SF-UI-Display-Thin-Italic__": `.SFNSDisplay-ThinItalic|SFProDisplay-ThinItalic|SFUIDisplay-ThinItalic|.SFUIDisplay-ThinItalic`,
    "__SF-UI-Display-Light-Italic__": `.SFNSDisplay-LightItalic|SFProDisplay-LightItalic|SFUIDisplay-LightItalic|.SFUIDisplay-LightItalic`,
    "__SF-UI-Display-Medium-Italic__": `.SFNSDisplay-MediumItalic|SFProDisplay-MediumItalic|SFUIDisplay-MediumItalic|.SFUIDisplay-MediumItalic`,
    "__SF-UI-Display-Semibold-Italic__": `.SFNSDisplay-SemiboldItalic|SFProDisplay-SemiboldItalic|SFUIDisplay-SemiboldItalic|.SFUIDisplay-SemiboldItalic`,
    "__SF-UI-Display-Bold-Italic__": `.SFNSDisplay-BoldItalic|SFProDisplay-BoldItalic|SFUIDisplay-BoldItalic|.SFUIDisplay-BoldItalic`,
    "__SF-UI-Display-Heavy-Italic__": `.SFNSDisplay-HeavyItalic|SFProDisplay-HeavyItalic|SFUIDisplay-HeavyItalic|.SFUIDisplay-HeavyItalic`,
    "__SF-UI-Display-Black-Italic__": `.SFNSDisplay-BlackItalic|SFProDisplay-BlackItalic|.SFUIDisplay-BlackItalic`,
    "__SF-UI-Text-Condensed-Regular__": `.SFNSTextCondensed-Regular|SFUITextCondensed-Regular|.SFUITextCondensed-Regular`,
    "__SF-UI-Text-Condensed-Light__": `.SFNSTextCondensed-Light|SFUITextCondensed-Light|.SFUITextCondensed-Light`,
    "__SF-UI-Text-Condensed-Medium__": `.SFNSTextCondensed-Medium|SFUITextCondensed-Medium|.SFUITextCondensed-Medium`,
    "__SF-UI-Text-Condensed-Semibold__": `.SFNSTextCondensed-Semibold|SFUITextCondensed-Semibold|.SFUITextCondensed-Semibold`,
    "__SF-UI-Text-Condensed-Bold__": `.SFNSTextCondensed-Bold|SFUITextCondensed-Bold|.SFUITextCondensed-Bold`,
    "__SF-UI-Text-Condensed-Heavy__": `.SFNSTextCondensed-Heavy|.SFUITextCondensed-Heavy`,
    "__SF-Compact-Rounded-Regular__": `SFCompactRounded-Regular|.SFCompactRounded-Regular`,
    "__SF-Compact-Rounded-Ultralight__": `SFCompactRounded-Ultralight|.SFCompactRounded-Ultralight`,
    "__SF-Compact-Rounded-Thin__": `SFCompactRounded-Thin|.SFCompactRounded-Thin`,
    "__SF-Compact-Rounded-Light__": `SFCompactRounded-Light|.SFCompactRounded-Light`,
    "__SF-Compact-Rounded-Medium__": `SFCompactRounded-Medium|.SFCompactRounded-Medium`,
    "__SF-Compact-Rounded-Semibold__": `SFCompactRounded-Semibold|.SFCompactRounded-Semibold`,
    "__SF-Compact-Rounded-Bold__": `SFCompactRounded-Bold|.SFCompactRounded-Bold`,
    "__SF-Compact-Rounded-Heavy__": `SFCompactRounded-Heavy|.SFCompactRounded-Heavy`,
    "__SF-Compact-Rounded-Black__": `SFCompactRounded-Black|.SFCompactRounded-Black`
  };
  QD = XD;
  $D = `System Default`;
  eO = class {
    name = `local`;
    fontFamilies = [];
    byFamilyName = new Map();
    fontAliasBySelector = new Map();
    fontAliases = new Map();
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) ?? null;
    }
    createFontFamily(e) {
      let t = {
        name: e,
        fonts: [],
        source: this.name
      };
      this.addFontFamily(t);
      return t;
    }
    addFontFamily(e) {
      this.fontFamilies.push(e);
      this.byFamilyName.set(e.name, e);
    }
    importFonts() {
      let e = [];
      for (let t of Object.keys(QD)) {
        let n = QD[t];
        if (!n) {
          continue;
        }
        let r = this.createFontFamily(t);
        for (let e of Object.keys(n)) {
          let t = n[e];
          if (!t) {
            continue;
          }
          let {
            selector: i,
            weight: a
          } = t;
          let o = {
            variant: e,
            selector: i,
            weight: a,
            family: r,
            cssFamilyName: r.name
          };
          r.fonts.push(o);
        }
        e.push(...r.fonts);
      }
      for (let [e, t] of Object.entries(ZD)) {
        this.addFontAlias(e, t);
      }
      let {
        fontFamily: t,
        aliases: n
      } = this.getSystemFontFamily();
      this.addFontFamily(t);
      for (let [e, t] of n) {
        this.addFontAlias(e, t);
      }
      e.push(...t.fonts);
      return e;
    }
    addFontAlias(e, t) {
      this.fontAliases.set(e, t);
      this.fontAliasBySelector.set(t, e);
    }
    getSystemFontFamily() {
      let e = {
        name: $D,
        fonts: [],
        source: this.name
      };
      let t = new Map();
      let n = [400, 100, 200, 300, 500, 600, 700, 800, 900];
      for (let r of [`normal`, `italic`]) {
        for (let i of n) {
          let n = ah(i, r);
          let a = `__SystemDefault-${i}-${r}__`;
          let o = {
            variant: n,
            selector: a,
            style: r,
            weight: i,
            family: e,
            cssFamilyName: e.name
          };
          e.fonts.push(o);
          t.set(a, `system-ui|-apple-system|BlinkMacSystemFont|Segoe UI|Roboto|Oxygen|Ubuntu|Cantarell|Fira Sans|Droid Sans|Helvetica Neue|sans-serif`);
        }
      }
      return {
        fontFamily: e,
        aliases: t
      };
    }
    getFontAliasBySelector(e) {
      return this.fontAliasBySelector.get(e) || null;
    }
    getFontSelectorByAlias(e) {
      return this.fontAliases.get(e) || null;
    }
    isFontFamilyAlias(e) {
      return !!e && !!/^__.*__$/u.exec(e);
    }
  };
  tO = {
    100: `Thin`,
    200: `Extra Light`,
    300: `Light`,
    400: `Normal`,
    500: `Medium`,
    600: `Semi Bold`,
    700: `Bold`,
    800: `Extra Bold`,
    900: `Black`
  };
  nO = class extends Map {
    _hash = 0;
    get hash() {
      return this._hash;
    }
    set(e, t) {
      this._hash++;
      return super.set(e, t);
    }
    delete(e) {
      this._hash++;
      return super.delete(e);
    }
    clear() {
      this._hash++;
      return super.clear();
    }
  };
  iO = `Variable`;
  aO = `BI;`;
  oO = class {
    name = `builtIn`;
    fontFamilies = [];
    byFamilyName = new Map();
    assetByKey = new Map();
    importFonts(e) {
      this.fontFamilies.length = 0;
      this.byFamilyName.clear();
      this.assetByKey.clear();
      let t = [];
      for (let n of e) {
        if (!this.isValidBuiltInFont(n)) {
          continue;
        }
        let {
          properties: e
        } = n;
        let r = e.font.fontFamily;
        let i = this.createFontFamily(r, e.font.foundryName, e.font.fontVersion);
        let a = e.font.openTypeData;
        let o = e.font.variationAxes;
        let s = Array.isArray(o);
        let c = s ? `variable` : e.font.fontSubFamily || `regular`;
        let l = uh(n);
        let u = mh(o);
        let d = {
          assetKey: n.key,
          family: i,
          selector: this.createSelector(r, c, e.font.fontVersion),
          variant: c,
          file: l,
          hasOpenTypeFeatures: ph(a),
          variationAxes: u,
          category: e.font.fontCategory,
          weight: s ? vh(u, e.font.faceDescriptors?.weight) : _h(c),
          style: bh(c),
          cssFamilyName: dh(r, s)
        };
        i.fonts.push(d);
        this.assetByKey.set(n.key, n);
        t.push(d);
      }
      for (let e of this.fontFamilies) {
        e.fonts.sort((e, t) => {
          let n = _h(e.variant);
          let r = _h(t.variant);
          if (!n || !r) {
            return 1;
          } else {
            return n - r;
          }
        });
      }
      return t;
    }
    static parseVariant(e) {
      let t = yh(e);
      return {
        weight: t === `variable` || t === `variable-italic` ? 400 : sO[t],
        style: bh(e)
      };
    }
    getFontBySelector(e) {
      let t = this.parseSelector(e);
      if (!t) {
        return;
      }
      let n = this.getFontFamilyByName(t.name);
      if (n) {
        return n.fonts.find(t => t.selector === e);
      }
    }
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) ?? null;
    }
    createFontFamily(e, t, n) {
      let r = this.byFamilyName.get(e);
      if (r && r.version === n) {
        return r;
      }
      let i = {
        source: this.name,
        name: e,
        fonts: [],
        foundryName: t,
        version: n
      };
      this.addFontFamily(i);
      return i;
    }
    getOpenTypeFeatures(e) {
      V(e.assetKey, `Font must have an asset key`);
      let t = this.assetByKey.get(e.assetKey)?.properties?.font?.openTypeData;
      if (ph(t)) {
        return t?.map(e => {
          if (hh(e)) {
            return {
              tag: e.tag,
              coverage: e.coverage
            };
          }
        });
      } else {
        return [];
      }
    }
    isValidBuiltInFont(e) {
      if (!e.mimeType.startsWith(`font/`) || e.properties?.kind !== `font` || !e.properties.font || !e.properties.font.fontVersion || !e.properties.font.fontFamily) {
        return false;
      } else {
        return `fontFamily` in e.properties.font;
      }
    }
    createSelector(e, t, n) {
      return `${aO}${e}/${t}/${n}`;
    }
    parseSelector(e) {
      if (!e.startsWith(aO)) {
        return null;
      }
      let [t, n] = e.split(aO);
      if (n === undefined) {
        return null;
      }
      let [r, i, a] = n.split(`/`);
      if (!r || !i || !a) {
        return null;
      } else {
        return {
          name: r,
          variant: i,
          source: this.name,
          isVariable: i.toLowerCase().includes(`variable`)
        };
      }
    }
    addFontFamily(e) {
      this.fontFamilies.push(e);
      this.byFamilyName.set(e.name, e);
    }
  };
  sO = {
    ultralight: 100,
    "ultralight-italic": 100,
    thin: 200,
    "thin-italic": 200,
    demi: 200,
    light: 300,
    "light-italic": 300,
    normal: 350,
    base: 400,
    regular: 400,
    classic: 400,
    "regular-slanted": 400,
    italic: 400,
    oblique: 400,
    dense: 400,
    brukt: 300,
    book: 400,
    "book-italic": 400,
    text: 400,
    "text-italic": 400,
    medium: 500,
    solid: 500,
    "medium-oblique": 500,
    "medium-italic": 500,
    mittel: 500,
    semibold: 600,
    "semibold-italic": 600,
    bold: 700,
    "bold-italic": 700,
    "bold-oblique": 700,
    fett: 700,
    ultrabold: 800,
    "ultrabold-italic": 800,
    extrabold: 800,
    "extrabold-italic": 800,
    black: 900,
    extralight: 100,
    "extralight-italic": 100,
    "black-italic": 900,
    "extra-italic": 900,
    "extra-italic-bold": 900,
    satt: 900,
    heavy: 900,
    "heavy-italic": 900,
    serif: 100,
    school: 200,
    expanded: 300,
    gothique: 500,
    "dense-light": 200,
    "dense-regular": 300,
    "dense-medium": 400,
    "dense-bold": 500,
    "solid-light": 600,
    "solid-regular": 700,
    "solid-medium": 800,
    "solid-bold": 900,
    53: 400,
    55: 600,
    "narrow-regular": 350,
    "narrow-black": 850,
    variable: 1000,
    "variable-italic": 1000
  };
  cO = Cf(`custom-font-source`);
  lO = `CUSTOM;`;
  uO = `CUSTOMV2;`;
  dO = class e {
    name = `custom`;
    fontFamilies = [];
    byFamilyName = new Map();
    assetsByKey = new Map();
    debugByFamily = new Map();
    debugFamilies;
    importFonts(t) {
      this.fontFamilies.length = 0;
      this.byFamilyName.clear();
      this.assetsByKey.clear();
      let n = {};
      let r = new Map();
      for (let i of t) {
        if (!this.isValidCustomFontAsset(i)) {
          continue;
        }
        let {
          family: t,
          variant: a,
          weight: o,
          style: s
        } = Ah(i.properties.font);
        let c = i.properties.font.variationAxes;
        let l = Array.isArray(c);
        let u = i.properties.font.openTypeData;
        let d = uh(i);
        let f = Nh(i);
        let p = kh(i.properties);
        let m = e.createLegacySelector(p);
        let h = this.createFontFamily(t);
        let g = e.createSelector(h.name, a);
        let _ = {
          assetKey: i.key,
          family: h,
          selector: g,
          variant: a,
          weight: o,
          style: s,
          file: d,
          hasOpenTypeFeatures: ph(u),
          variationAxes: mh(c),
          owner: f,
          alternativeSelectors: {
            [m]: {
              variant: l ? `variable` : this.inferVariantName(p),
              cssFamilyName: e.cssFontFamilyFromSelector(m)
            }
          },
          cssFamilyName: e.cssFontFamilyFromSelector(g)
        };
        let v = Oh(h.fonts, _);
        if (v?.projectDuplicate) {
          if (_.owner === `team`) {
            h.fonts[v.index] = _;
            n[g] = _;
          }
        } else if (v) {
          cO.debug(`Duplicate font found for:`, _, `with existing font:`, v.existingFont);
          let e = v.existingFont;
          let t = _.file?.endsWith(`.woff2`) ?? false;
          let r = e.file?.endsWith(`.woff2`) ?? false;
          let i = t && !r;
          let a = t === r;
          let o = _.owner === `team` || e.owner !== `team`;
          if (i || a && o) {
            h.fonts[v.index] = _;
            n[g] = _;
          }
        } else {
          h.fonts.push(_);
          n[g] = _;
        }
        this.assetsByKey.set(i.key, i);
        Ph(r, t, a).fonts.push({
          font: _,
          asset: i,
          selected: false
        });
      }
      for (let e of this.fontFamilies) {
        if (e.fonts.length > 0) {
          Mh(e);
        }
      }
      this.debugByFamily = r;
      this.debugFamilies = undefined;
      return Object.values(n);
    }
    getDebugFamilies() {
      if (this.debugFamilies) {
        return this.debugFamilies;
      }
      let e = new Set();
      for (let t of this.fontFamilies) {
        for (let n of t.fonts) {
          if (n.assetKey && n.owner) {
            e.add(`${n.assetKey}:${n.owner}`);
          }
        }
      }
      this.debugFamilies = Fh(this.debugByFamily, e);
      return this.debugFamilies;
    }
    static createSelector(e, t) {
      return `${uO}${e}${t ? ` ${t}` : ``}`;
    }
    static createLegacySelector(e) {
      return `${lO}${e}`;
    }
    static cssFontFamilyFromSelector(e) {
      V(Th(e), `Selector must be a custom font selector`);
      if (Dh(e)) {
        return e.slice(lO.length);
      } else {
        return e.slice(uO.length);
      }
    }
    isValidCustomFontAsset(e) {
      if (!e.mimeType.startsWith(`font/`) || e.properties?.kind !== `font` || !e.properties.font) {
        return false;
      } else {
        return `fontFamily` in e.properties.font;
      }
    }
    getOpenTypeFeatures(e) {
      V(e.assetKey, `Font must have an asset key`);
      let t = this.assetsByKey.get(e.assetKey)?.properties?.font?.openTypeData;
      if (ph(t)) {
        return t?.map(e => {
          if (hh(e)) {
            return {
              tag: e.tag,
              coverage: e.coverage
            };
          }
        });
      } else {
        return [];
      }
    }
    inferVariantName(e) {
      let t = [`thin`, `ultra light`, `extra light`, `light`, `normal`, `medium`, `semi bold`, `bold`, `extra bold`, `black`];
      let n = [...t.map(e => `${e} italic`), ...t];
      let r = e.toLowerCase();
      let i = [...r.split(` `), ...r.split(`-`), ...r.split(`_`)];
      let a = n.find(e => i.includes(e) || i.includes(e.replace(/\s+/gu, ``)));
      if (a) {
        return a.replace(/^\w|\s\w/gu, e => e.toUpperCase());
      } else {
        return `Regular`;
      }
    }
    createFontFamily(e) {
      let t = this.byFamilyName.get(e);
      if (t) {
        return t;
      }
      let n = {
        source: this.name,
        name: e,
        fonts: []
      };
      this.addFontFamily(n);
      return n;
    }
    addFontFamily(e) {
      this.fontFamilies.push(e);
      this.byFamilyName.set(e.name, e);
    }
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) || null;
    }
  };
  fO = [`display`, `sans`, `serif`, `slab`, `handwritten`, `script`];
  pO = `FS;`;
  mO = {
    thin: 100,
    hairline: 100,
    extralight: 200,
    light: 300,
    regular: 400,
    medium: 500,
    semibold: 600,
    bold: 700,
    extrabold: 800,
    ultra: 800,
    black: 900,
    heavy: 900
  };
  hO = Object.keys(mO);
  gO = RegExp(`^(?:${[...hO, `italic`, `variable`].join(`|`)})`, `u`);
  _O = class e {
    name = `fontshare`;
    fontFamilies = [];
    byFamilyName = new Map();
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) ?? null;
    }
    static parseVariant(e) {
      let t = e.toLowerCase().split(` `);
      let n = hO.find(e => t.includes(e));
      let r = e.toLowerCase().includes(`italic`) ? `italic` : `normal`;
      return {
        weight: n && mO[n] || 400,
        style: r === `italic` ? r : `normal`
      };
    }
    parseSelector(e) {
      if (!e.startsWith(pO)) {
        return null;
      }
      let t = e.split(`-`);
      if (t.length !== 2) {
        return null;
      }
      let [n, r] = t;
      if (!n || !r) {
        return null;
      } else {
        return {
          name: n.replace(pO, ``),
          variant: r,
          source: this.name,
          isVariable: r.toLowerCase().includes(`variable`)
        };
      }
    }
    static createSelector(e, t) {
      return `${pO}${e}-${t.toLowerCase()}`;
    }
    static createMetadataSelector(e) {
      return `${pO}${e}`;
    }
    addFontFamily(e) {
      this.fontFamilies.push(e);
      this.byFamilyName.set(e.name, e);
    }
    async importFonts(t, n) {
      this.fontFamilies.length = 0;
      this.byFamilyName.clear();
      let r = await Ih(`fontshare`);
      let i = [];
      for (let a of t) {
        let t = a.font_styles.filter(e => {
          let t = e.name.toLowerCase();
          return !!gO.exec(t) && !t.split(` `).includes(`wide`);
        }).map(t => ({
          ...e.parseVariant(t.name),
          selector: e.createSelector(a.name, t.name),
          isVariable: t.is_variable,
          fontshareVariantName: t.name,
          file: t.file
        }));
        let o = e.createMetadataSelector(a.name);
        let s = n?.[o];
        let c = a.name;
        let l = this.getFontFamilyByName(c);
        if (!l) {
          l = {
            name: c,
            fonts: [],
            source: this.name
          };
          this.addFontFamily(l);
        }
        let u = r[e.createMetadataSelector(a.name)];
        for (let e of t) {
          let {
            variantBold: n,
            variantBoldItalic: r,
            variantItalic: o,
            variantVariable: c,
            variantVariableItalic: d
          } = xh(e, t);
          let f = {
            family: l,
            variant: e.fontshareVariantName.toLowerCase(),
            selector: e.selector,
            selectorBold: n?.selector,
            selectorBoldItalic: r?.selector,
            selectorItalic: o?.selector,
            selectorVariable: c?.selector,
            selectorVariableItalic: d?.selector,
            weight: e.weight,
            style: e.style,
            file: e.file,
            category: Bh(a.category),
            hasOpenTypeFeatures: u,
            variationAxes: e.isVariable ? s : undefined,
            cssFamilyName: dh(l.name, e.isVariable)
          };
          l.fonts.push(f);
          i.push(f);
        }
      }
      return i;
    }
    async getOpenTypeFeatures(t) {
      return (await Lh(`fontshare`))[e.createMetadataSelector(t.family.name)];
    }
  };
  vO = `Inter`;
  yO = `FR;`;
  bO = {
    Thin: 100,
    ExtraLight: 200,
    Light: 300,
    "": 400,
    Medium: 500,
    SemiBold: 600,
    Bold: 700,
    ExtraBold: 800,
    Black: 900
  };
  xO = class e {
    name = `framer`;
    fontFamilies = [];
    byFamilyName = new Map();
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) ?? null;
    }
    addFontFamily(e) {
      let t = {
        name: e,
        fonts: [],
        source: this.name
      };
      this.fontFamilies.push(t);
      this.byFamilyName.set(t.name, t);
      return t;
    }
    static getDraftFontPropertiesBySelector(e) {
      if (!e.startsWith(yO) && !e.startsWith(vO)) {
        return null;
      }
      let [t, n = ``] = e.split(`-`);
      if (!t) {
        return null;
      }
      let r = n.includes(`Italic`) ? `italic` : `normal`;
      let i = n.replace(`Italic`, ``);
      return {
        cssFamilyName: t,
        style: r,
        weight: i && bO[i] || 400,
        source: `framer`,
        variant: undefined,
        category: `sans-serif`
      };
    }
    static createMetadataSelector(e) {
      return `${yO}${e}`;
    }
    importFonts(t, n) {
      this.fontFamilies.length = 0;
      this.byFamilyName.clear();
      let r = [];
      t.forEach(t => {
        let {
          uiFamilyName: i,
          ...a
        } = t;
        let o = e.createMetadataSelector(t.uiFamilyName);
        let s = n?.[o];
        let c = this.getFontFamilyByName(i);
        c ||= this.addFontFamily(i);
        let l = t.selector === t.selectorVariable || t.selector === t.selectorVariableItalic;
        let u = {
          ...a,
          family: c,
          variationAxes: l ? s : undefined
        };
        c.fonts.push(u);
        r.push(u);
      });
      return r;
    }
    async getOpenTypeFeatures(t) {
      return (await Lh(`framer`))[e.createMetadataSelector(t.family.name)];
    }
  };
  SO = `GF;`;
  CO = class e {
    name = `google`;
    fontFamilies = [];
    byFamilyName = new Map();
    supportedSubsetsByFamilyName = new Map();
    getFontFamilyByName(e) {
      return this.byFamilyName.get(e) ?? null;
    }
    getSupportedSubsetsByFamilyName(e) {
      return this.supportedSubsetsByFamilyName.get(e) ?? [];
    }
    static parseVariant(e) {
      if (e === `regular`) {
        return {
          style: `normal`,
          weight: 400
        };
      }
      let t = /(\d*)(normal|italic)?/u.exec(e);
      if (t) {
        return {
          weight: parseInt(t[1] || `400`),
          style: t[2] === `italic` ? `italic` : `normal`
        };
      } else {
        return {};
      }
    }
    parseSelector(e) {
      if (!e.startsWith(SO)) {
        return null;
      }
      let t = e.includes(`-variable-`);
      let n = t ? e.split(`-variable-`) : e.split(`-`);
      if (n.length !== 2) {
        return null;
      }
      let [r, i] = n;
      if (!r || !i) {
        return null;
      } else {
        return {
          name: r.replace(SO, ``),
          variant: i,
          source: this.name,
          isVariable: t
        };
      }
    }
    static createSelector(e, t, n) {
      return `${SO}${e}-${n ? `variable-` : ``}${t}`;
    }
    static createMetadataSelector(e) {
      return `${SO}${e}`;
    }
    addFontFamily(e) {
      let t = {
        name: e,
        fonts: [],
        source: this.name
      };
      this.fontFamilies.push(t);
      this.byFamilyName.set(t.name, t);
      return t;
    }
    async importFonts(t, n, r) {
      this.fontFamilies.length = 0;
      this.byFamilyName.clear();
      this.supportedSubsetsByFamilyName.clear();
      let i = await Ih(`google`);
      let a = [];
      let o = Hh(t, e => e.family);
      let s = Hh(n, e => e.family);
      for (let t in o) {
        let n = o[t];
        if (!n) {
          continue;
        }
        this.supportedSubsetsByFamilyName.set(n.family, n.subsets ?? []);
        let c = this.getFontFamilyByName(n.family);
        c ||= this.addFontFamily(n.family);
        let l = n.variants.map(r => ({
          ...e.parseVariant(r),
          googleFontsVariantName: r,
          selector: e.createSelector(t, r, false),
          isVariable: false,
          file: n.files[r]
        }));
        let u = s[t];
        let d = u?.axes ? u.variants.map(n => ({
          ...e.parseVariant(n),
          googleFontsVariantName: n,
          selector: e.createSelector(t, n, true),
          isVariable: true,
          file: u.files[n]
        })) : [];
        let f = e.createMetadataSelector(n.family);
        let p = r?.[f];
        let m = [...l, ...d];
        let h = m.filter(ih);
        let g = i[e.createMetadataSelector(t)];
        for (let e of m) {
          let {
            weight: t,
            style: r,
            selector: i,
            googleFontsVariantName: o
          } = e;
          let {
            variantBold: s,
            variantItalic: l,
            variantBoldItalic: u,
            variantVariable: d,
            variantVariableItalic: f
          } = (ih(e) ? xh(e, h) : undefined) ?? {};
          let m = {
            family: c,
            variant: o,
            selector: i,
            selectorBold: s?.selector,
            selectorBoldItalic: u?.selector,
            selectorItalic: l?.selector,
            selectorVariable: d?.selector,
            selectorVariableItalic: f?.selector,
            weight: t,
            style: r,
            category: Vh(n.category),
            file: e.file?.replace(`http://`, `https://`),
            variationAxes: e.isVariable ? p : undefined,
            hasOpenTypeFeatures: g,
            cssFamilyName: dh(c.name, e.isVariable)
          };
          c.fonts.push(m);
          a.push(m);
        }
      }
      return a;
    }
    async getOpenTypeFeatures(t) {
      return (await Lh(`google`))[e.createMetadataSelector(t.family.name)];
    }
  };
  wO = Xe(O_(), 1);
  TO = 5000;
  EO = 3;
  DO = class extends Error {
    constructor(e) {
      super(e);
      this.name = `FontLoadingError`;
    }
  };
  OO = new Map();
  kO = new Map();
  AO = new Map();
  jO = (e, t) => Gh(e, t);
  MO = {
    "FR;Inter": [{
      tag: `opsz`,
      minValue: 14,
      maxValue: 32,
      defaultValue: 14,
      name: `Optical size`
    }, {
      tag: `wght`,
      minValue: 100,
      maxValue: 900,
      defaultValue: 400,
      name: `Weight`
    }]
  };
  NO = class {
    enabled = false;
    bySelector = new nO();
    loadedSelectors = new Set();
    getGoogleFontsListPromise;
    getFontshareFontsListPromise;
    getBuiltInFontsListPromise;
    customFontsImportPromise = new Promise(e => {
      this.resolveCustomFontsImportPromise = e;
    });
    constructor() {
      this.local = new eO();
      this.google = new CO();
      this.fontshare = new _O();
      this.framer = new xO();
      this.custom = new dO();
      this.builtIn = new oO();
      this.importLocalFonts();
    }
    local;
    google;
    fontshare;
    builtIn;
    framer;
    custom;
    get hash() {
      return this.bySelector.hash;
    }
    addFont(e) {
      this.bySelector.set(e.selector, e);
      if (e.alternativeSelectors) {
        for (let t of Object.keys(e.alternativeSelectors)) {
          this.bySelector.set(t, e);
        }
      }
    }
    bySelectorValuesCache;
    getAvailableFonts() {
      if (!this.bySelectorValuesCache || this.bySelectorValuesCache.hash !== this.bySelector.hash) {
        let e = new Map();
        for (let t of this.bySelector.values()) {
          e.set(t, true);
        }
        this.bySelectorValuesCache = {
          result: Array.from(e.keys()),
          hash: this.bySelector.hash
        };
      }
      return this.bySelectorValuesCache.result;
    }
    importLocalFonts() {
      for (let e of this.local.importFonts()) {
        this.addFont(e);
        this.loadFont(e.selector);
      }
    }
    async importGoogleFonts() {
      this.getGoogleFontsListPromise ||= Promise.resolve().then(async () => {
        let {
          staticFonts: e,
          variableFonts: t
        } = await Qx.fetchGoogleFontsList();
        let n = await Jh(`google`);
        for (let r of await this.google.importFonts(e, t, n)) {
          this.addFont(r);
        }
        return {
          staticFonts: e,
          variableFonts: t
        };
      });
      return this.getGoogleFontsListPromise;
    }
    async importFontshareFonts() {
      if (!this.getFontshareFontsListPromise) {
        this.getFontshareFontsListPromise = Qx.fetchFontshareFontsList();
        let e = await this.getFontshareFontsListPromise;
        let t = await Jh(`fontshare`);
        for (let n of await this.fontshare.importFonts(e, t)) {
          this.addFont(n);
        }
      }
      return this.getFontshareFontsListPromise;
    }
    async importAllWebFonts() {
      await Promise.all([this.importGoogleFonts(), this.importFontshareFonts(), this.importBuiltInFonts()]);
    }
    async importBuiltInFonts() {
      if (!this.getBuiltInFontsListPromise) {
        this.getBuiltInFontsListPromise = Qx.fetchBuiltInFontsList();
        let e = await this.getBuiltInFontsListPromise;
        for (let t of await this.builtIn.importFonts(e)) {
          this.addFont(t);
        }
      }
      return this.getBuiltInFontsListPromise;
    }
    importFramerFonts(e) {
      let t = Jh(`framer`);
      this.framer.importFonts(e, t).forEach(e => {
        this.addFont(e);
      });
    }
    importCustomFonts(e) {
      let t = new Map();
      for (let e of this.loadedSelectors) {
        if (!Th(e)) {
          continue;
        }
        let n = this.getFontBySelector(e);
        if (n) {
          t.set(e, n);
        }
      }
      this.bySelector.forEach((e, t) => {
        if (Th(t)) {
          this.bySelector.delete(t);
        }
      });
      let n = this.custom.importFonts(e);
      for (let e of n) {
        this.addFont(e);
      }
      for (let [e, n] of t) {
        let t = this.getFontBySelector(e);
        if (!t || t.file !== n.file) {
          this.loadedSelectors.delete(e);
          if (n.file) {
            qh({
              family: n.cssFamilyName,
              url: n.file,
              weight: n.weight,
              style: n.style
            });
          }
        }
      }
      this.resolveCustomFontsImportPromise();
    }
    getCustomFontsImportPromise() {
      return this.customFontsImportPromise;
    }
    getCustomFontDebugFamilies() {
      return this.custom.getDebugFamilies();
    }
    getFontFamily(e) {
      return this[e.source].getFontFamilyByName(e.name);
    }
    getFontBySelector(e) {
      if (!e) {
        return;
      }
      let t;
      t = this.bySelector.get(e);
      if (t) {
        if (t.alternativeSelectors && e in t.alternativeSelectors) {
          return {
            ...t,
            ...t.alternativeSelectors[e]
          };
        } else {
          return t;
        }
      }
    }
    getDraftPropertiesBySelector(e) {
      let t = this.getFontBySelector(e);
      if (t) {
        return {
          style: t.style,
          weight: t.weight,
          variant: t.variant,
          cssFamilyName: t.cssFamilyName,
          source: t.family.source,
          category: t.category
        };
      }
      let n = this.google.parseSelector(e);
      if (n) {
        let e = CO.parseVariant(n.variant);
        if (ih(e)) {
          return {
            style: e.style,
            weight: e.weight,
            variant: n.variant,
            cssFamilyName: fh(n, `google`),
            source: `google`,
            category: undefined
          };
        }
      }
      let r = this.fontshare.parseSelector(e);
      if (r) {
        let e = _O.parseVariant(r.variant);
        if (ih(e)) {
          return {
            style: e.style,
            weight: e.weight,
            variant: r.variant,
            cssFamilyName: fh(r, `fontshare`),
            source: `fontshare`,
            category: undefined
          };
        }
      }
      let i = this.builtIn.parseSelector(e);
      if (i) {
        let e = oO.parseVariant(i.variant);
        if (ih(e)) {
          return {
            style: e.style,
            weight: e.weight,
            variant: i.variant,
            cssFamilyName: fh(i, `builtIn`),
            source: `builtIn`,
            category: undefined
          };
        }
      }
      return xO.getDraftFontPropertiesBySelector(e) || null;
    }
    isSelectorLoaded(e) {
      return this.loadedSelectors.has(e);
    }
    async loadFont(e) {
      let t = this.getFontBySelector(e);
      if (!t) {
        return 2;
      }
      if (this.loadedSelectors.has(e)) {
        return 0;
      }
      let n = t.cssFamilyName;
      let r = t.family.source;
      let i = wh(t);
      switch (r) {
        case `local`:
          this.loadedSelectors.add(e);
          return 1;
        case `framer`:
          if (!Vn()) {
            await Kh(t.family.name, t.style, t.weight);
          }
          if (i) {
            if (!t.file) {
              return Promise.reject(`Unable to load font: ${e}`);
            }
            await jO({
              family: n,
              url: t.file,
              weight: t.weight,
              style: t.style
            }, document);
          }
          this.loadedSelectors.add(e);
          return 1;
        case `google`:
        case `fontshare`:
        case `builtIn`:
        case `custom`:
          {
            if (!t.file) {
              return Promise.reject(`Unable to load font: ${e}`);
            }
            let r = t.file;
            await jO({
              family: n,
              url: r,
              weight: t.weight,
              style: t.style
            }, document);
            let i = this.getFontBySelector(e);
            if (!i || i.file !== r) {
              qh({
                family: n,
                url: r,
                weight: t.weight,
                style: t.style
              });
              return 2;
            } else {
              this.loadedSelectors.add(e);
              return 1;
            }
          }
        default:
          H(r);
      }
    }
    async loadFontsFromSelectors(e) {
      if (!this.enabled) {
        return [];
      }
      let t = [];
      if (e.some(e => e.startsWith(pO))) {
        t.push(this.importFontshareFonts().catch(e => {
          Wi(`Failed to load Fontshare fonts:`, e);
        }));
      }
      if (e.some(e => e.startsWith(SO))) {
        t.push(this.importGoogleFonts().catch(e => {
          Wi(`Failed to load Google fonts:`, e);
        }));
      }
      if (e.some(e => e.startsWith(aO))) {
        t.push(this.importBuiltInFonts().catch(e => {
          Wi(`Failed to load built-in fonts:`, e);
        }));
      }
      if (e.some(Th)) {
        t.push(this.customFontsImportPromise.catch(e => {
          Wi(`Failed to load custom fonts:`, e);
        }));
      }
      if (t.length > 0) {
        await Promise.all(t);
      }
      let n = [];
      for (let t of e) {
        n.push(this.loadFont(t));
      }
      return Promise.allSettled(n);
    }
    async loadFonts(e) {
      return {
        newlyLoadedFontCount: (await this.loadFontsFromSelectors(e)).filter(e => e.status === `fulfilled` && e.value === 1).length
      };
    }
    async loadMissingFonts(e, t) {
      let n = e.filter(e => !PO.loadedSelectors.has(e));
      if (n.length !== 0) {
        await PO.loadWebFontsFromSelectors(n);
        if (n.every(e => PO.loadedSelectors.has(e)) && t) {
          t();
        }
      }
    }
    async loadWebFontsFromSelectors(e) {
      return this.loadFontsFromSelectors(e);
    }
    get defaultFont() {
      let e = this.getFontBySelector(`Inter`);
      V(e, `Can’t find Inter font`);
      return e;
    }
    testing = {
      addFont: this.addFont.bind(this)
    };
  };
  PO = new NO();
  FO = e => e.target.value;
  IO = {
    "data-1p-ignore": true,
    "data-lpignore": true,
    "data-form-type": `other`,
    autocomplete: `off`
  };
  LO = b(function (e, t) {
    let {
      autoFocus: n,
      className: r,
      inputName: i,
      max: a,
      min: o,
      placeholder: s,
      required: c,
      step: l,
      style: u,
      type: d,
      maxLength: f,
      value: p,
      defaultValue: h,
      autofillEnabled: g,
      onChange: v,
      onBlur: y,
      onInvalid: b,
      onFocus: x,
      onValid: S,
      onClear: w,
      ...E
    } = e;
    let D = $h(p ?? h, d);
    let [O, k, A] = Qh(D ?? ``, true, v);
    let j = vi(D);
    let M = C(() => {
      k(``);
      if (w) {
        m(() => w());
      }
    }, [w, k]);
    let ee = xo(S, b, A, y, x);
    let te = C(e => {
      if (e.target === e.currentTarget) {
        j.current?.focus();
      }
    }, [j]);
    if (d === `hidden`) {
      return _(P.input, {
        type: `hidden`,
        name: i,
        defaultValue: h
      });
    }
    let N = g === false ? IO : undefined;
    let ne = !!O;
    let re = !!w && ne;
    let ie = Zc(RO, cx, r, d === `text` && zO, d === `textarea` && BO);
    return T(P.div, {
      ref: t,
      onClick: te,
      style: u,
      className: ie,
      ...E,
      children: [d === `textarea` ? _(P.textarea, {
        ref: j,
        ...N,
        ...ee,
        required: c,
        autoFocus: n,
        name: i,
        placeholder: s,
        className: sx,
        value: O,
        maxLength: f
      }) : _(P.input, {
        ref: j,
        ...N,
        ...ee,
        type: d,
        required: c,
        autoFocus: n,
        name: i,
        placeholder: s,
        className: Zc(sx, !ne && lx),
        value: O,
        min: o,
        max: a,
        step: l,
        maxLength: f
      }), re && _(`button`, {
        type: `button`,
        className: VO,
        onClick: M,
        "aria-label": `Clear`,
        children: _(eg, {})
      })]
    });
  });
  RO = `framer-form-text-input`;
  zO = `framer-form-text-input-type`;
  BO = `framer-form-textarea-input-type`;
  VO = `framer-form-text-input-clear`;
  HO = `<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`;
  UO = `<svg xmlns="http://www.w3.org/2000/svg" transform="scale(-1, 1)" width="14" height="14"><path d="m1.5 8 7-7M9 5.5l-3 3" stroke="%23999" stroke-width="1.5" stroke-linecap="round"></path></svg>`;
  WO = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="rgb(153, 153, 153)" d="M3 5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v2H3Z" opacity=".3"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M3.25 5.25a2 2 0 0 1 2-2h5.5a2 2 0 0 1 2 2v5.5a2 2 0 0 1-2 2h-5.5a2 2 0 0 1-2-2ZM3 6.75h9.5"/></svg>`;
  GO = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16"><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-width="1.5" d="M2.5 8a5.5 5.5 0 1 1 11 0 5.5 5.5 0 1 1-11 0Z"/><path fill="transparent" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M7.75 8.25v-3m0 3h2"/></svg>`;
  KO = nx(LO, [...dx, ...mx, ...fx, Z(`.${cx}`, {
    boxShadow: Z.variable(`--framer-input-box-shadow`),
    borderTopLeftRadius: Z.variable(`--framer-input-border-radius-top-left`),
    borderTopRightRadius: Z.variable(`--framer-input-border-radius-top-right`),
    borderBottomRightRadius: Z.variable(`--framer-input-border-radius-bottom-right`),
    borderBottomLeftRadius: Z.variable(`--framer-input-border-radius-bottom-left`),
    cornerShape: Z.variable(`--framer-input-corner-shape`),
    background: Z.variable(`--framer-input-background`),
    transition: Z.variable(`--framer-input-focused-transition`),
    transitionProperty: `background, box-shadow`
  }), Z(`.${RO} .${sx}::placeholder`, {
    color: Z.variable(`--framer-input-placeholder-color`)
  }), Z(`.${RO}`, {
    display: `flex`,
    alignItems: `center`,
    padding: Z.variable(`--framer-input-padding`)
  }), Z(`.${RO} .${sx}`, {
    flex: 1,
    minWidth: 0,
    width: `auto`,
    padding: 0
  }), Z(`.${RO}.${BO}`, {
    padding: 0
  }), Z(`.${RO}.${BO} textarea.${sx}`, {
    width: `100%`,
    padding: Z.variable(`--framer-input-padding`)
  }), Z(`.${RO} .${sx}[type="date"], .${RO} .${sx}[type="time"]`, {
    "-webkit-appearance": `none`,
    appearance: `none`
  }), Z(`.${RO} .${sx}::-webkit-date-and-time-value`, {
    textAlign: `start`
  }), Z(`.${RO} textarea`, {
    display: `flex`,
    resize: Z.variable(`--framer-textarea-resize`),
    overflowY: `auto`,
    minHeight: `inherit`,
    maxHeight: `inherit`,
    whiteSpace: `break-spaces`
  }), Z(`.${RO} textarea::-webkit-resizer`, {
    background: `no-repeat ${ht(HO)}`
  }), Z(`.${RO}:dir(rtl) textarea::-webkit-resizer`, {
    background: `no-repeat ${ht(UO)}`
  }), Z(`.${RO} textarea::-webkit-scrollbar`, {
    cursor: `pointer`,
    background: `transparent`
  }), Z(`.${RO} textarea::-webkit-scrollbar-thumb:window-inactive`, {
    opacity: 0
  }), Z(`.${RO} textarea::-webkit-scrollbar-corner`, {
    background: `none`,
    backgroundColor: `transparent`,
    outline: `none`
  }), Z(`.${RO} .${sx}::-webkit-datetime-edit`, {
    height: Z.variable(`--framer-input-font-line-height`)
  }), Z(`.${RO} .${sx}.${lx}::-webkit-datetime-edit`, {
    color: Z.variable(`--framer-input-placeholder-color`),
    "-webkit-text-fill-color": Z.variable(`--framer-input-placeholder-color`),
    overflow: `visible`
  }), Z(`.${RO}.${zO}::before`, {
    content: Z.variable(`--framer-input-icon-content`, `none`),
    display: `block`,
    flexShrink: 0,
    width: `${yx}px`,
    height: `${yx}px`,
    marginRight: `${vx}px`,
    ...bx,
    backgroundPosition: `center`,
    maskPosition: `center`,
    maskImage: Z.variable(`--framer-input-icon-mask-image`),
    backgroundImage: Z.variable(`--framer-input-icon-image`)
  }), Z(`.${RO} .${sx}[type="date"]::before, .${RO} .${sx}[type="time"]::before`, {
    ...xx,
    paddingLeft: `${_x}px`,
    maskPosition: `${_x}px center`,
    backgroundPosition: `${_x}px center`
  }), Z(`.${RO} .${sx}[type="date"]::before`, {
    maskImage: Z.variable(`--framer-input-icon-mask-image`, ht(WO)),
    backgroundImage: Z.variable(`--framer-input-icon-image`)
  }), Z(`.${RO} .${sx}[type="time"]::before`, {
    maskImage: Z.variable(`--framer-input-icon-mask-image`, ht(GO)),
    backgroundImage: Z.variable(`--framer-input-icon-image`)
  }), Z(`.${RO} .${sx}::-webkit-calendar-picker-indicator`, {
    opacity: 0,
    position: `absolute`,
    right: 0,
    top: 0,
    bottom: 0,
    padding: Z.variable(`--framer-input-padding`),
    paddingTop: 0,
    paddingBottom: 0,
    width: `${yx}px`,
    height: `100%`
  }), Z(`.${RO}:focus-within, .${RO}.${ux}`, {
    boxShadow: Z.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`),
    background: Z.variable(`--framer-input-focused-background`, `--framer-input-background`)
  }), Z(`.${RO}:focus-within::after, .${RO}.${ux}::after`, {
    borderColor: Z.variable(`--framer-input-focused-border-color`, `--framer-input-border-color`),
    borderStyle: Z.variable(`--framer-input-focused-border-style`, `--framer-input-border-style`),
    borderWidth: Z.variable(`--framer-input-focused-border-width`, px)
  }), Z(`.${VO}`, {
    display: `flex`,
    order: 2,
    alignItems: `center`,
    justifyContent: `center`,
    flexShrink: 0,
    width: `${yx}px`,
    height: `${yx}px`,
    marginLeft: `${vx}px`,
    padding: 0,
    border: `none`,
    background: `transparent`,
    cursor: `pointer`,
    color: Z.variable(`--framer-input-placeholder-color`),
    transition: `color 0.15s ease`,
    outline: `none`
  }), Z(`.${VO}:hover, .${VO}:focus-visible`, {
    color: Z.variable(`--framer-input-font-color`)
  })], `framer-lib-form-plain-text-input`);
  qO = g.forwardRef(function (e, t) {
    let {
      autoFocus: n,
      className: r,
      inputName: i,
      required: a,
      hidden: o,
      defaultValue: s,
      value: c,
      selectOptions: l,
      style: u,
      onValid: d,
      onChange: f,
      onBlur: p,
      onInvalid: m,
      onFocus: h,
      ...g
    } = e;
    let v = pu();
    let y = !v && c !== undefined;
    let b = c ?? ``;
    let [x,, S] = Qh(b, y, f);
    let C = vi(y ? b : s);
    let w = xo(d, m, S, p, h);
    if (o) {
      return _(P.input, {
        type: `hidden`,
        name: i,
        defaultValue: s
      });
    } else {
      return _(P.div, {
        ref: t,
        style: u,
        className: Zc(cx, JO, r),
        ...g,
        children: _(P.select, {
          ref: C,
          name: i,
          autoFocus: n,
          required: a,
          className: sx,
          defaultValue: s,
          value: y ? x : undefined,
          ...w,
          children: l?.map((e, t) => {
            switch (e.type) {
              case `divider`:
                return _(`hr`, {}, t);
              case `option`:
                return _(`option`, {
                  value: e.value ?? e.title,
                  disabled: e.disabled,
                  children: e.title ?? e.value
                }, t);
              default:
                return H(e);
            }
          })
        }, v ? tg(s) : undefined)
      });
    }
  });
  JO = `framer-form-select-wrapper`;
  YO = 16;
  XO = `data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="${YO}" height="${YO}"><path d="M 3.5 6 L 8 10.5 L 12.5 6" fill="transparent" stroke-width="1.5" stroke="rgb(153, 153, 153)" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
  ZO = nx(qO, [...dx, ...mx, ...fx, Z(`.${JO}`, {
    padding: Z.variable(`--framer-input-padding`),
    paddingTop: 0,
    paddingBottom: 0,
    paddingLeft: 0,
    background: Z.variable(`--framer-input-background`),
    borderTopLeftRadius: Z.variable(`--framer-input-border-radius-top-left`),
    borderTopRightRadius: Z.variable(`--framer-input-border-radius-top-right`),
    borderBottomRightRadius: Z.variable(`--framer-input-border-radius-bottom-right`),
    borderBottomLeftRadius: Z.variable(`--framer-input-border-radius-bottom-left`),
    cornerShape: Z.variable(`--framer-input-corner-shape`),
    boxShadow: Z.variable(`--framer-input-box-shadow`),
    transition: Z.variable(`--framer-input-focused-transition`),
    transitionProperty: `background, box-shadow`
  }), Z(`.${JO} select`, {
    appearance: `none`,
    "-webkit-appearance": `none`,
    padding: Z.variable(`--framer-input-padding`),
    background: `transparent`
  }), Z(`.${JO}::before`, {
    ...xx,
    paddingLeft: `${_x}px`,
    backgroundPosition: `${_x}px center`,
    maskPosition: `${_x}px center`,
    backgroundImage: Z.variable(`--framer-input-icon-image`),
    maskImage: Z.variable(`--framer-input-icon-mask-image`, `url('${XO}')`)
  }), Z(`.${JO} select:required:invalid`, {
    color: Z.variable(`--framer-input-invalid-text-color`)
  }), Z(`.${JO}:focus-within, .${JO}.${ux}`, {
    background: Z.variable(`--framer-input-focused-background`, `--framer-input-background`),
    boxShadow: Z.variable(`--framer-input-focused-box-shadow`, `--framer-input-box-shadow`)
  }), Z(`.${JO}:focus-within::after, .${JO}.${ux}::after`, {
    borderColor: Z.variable(`--framer-input-focused-border-color`, `--framer-input-border-color`),
    borderStyle: Z.variable(`--framer-input-focused-border-style`, `--framer-input-border-style`),
    borderWidth: Z.variable(`--framer-input-focused-border-width`, px)
  }), Z(`.${JO} select option`, {
    color: `#000`
  }), Z(`.${JO} select option:disabled`, {
    color: `rgba(0, 0, 0, 0.4)`
  })], `framer-lib-form-select`);
  QO = {
    x: undefined,
    y: undefined,
    z: 0,
    translateX: undefined,
    translateY: undefined,
    translateZ: 0,
    rotate: undefined,
    rotateX: 0,
    rotateY: 0,
    rotateZ: undefined,
    scale: 1,
    scaleX: 1,
    scaleY: 1,
    scaleZ: 1,
    skew: 0,
    skewX: 0,
    skewY: 0,
    originX: undefined,
    originY: undefined,
    originZ: undefined,
    perspective: 0,
    transformPerspective: 0
  };
  $O = {
    opacity: 0
  };
  ek = {
    opacity: 1
  };
  tk = fg(g.forwardRef(function (e, n) {
    let {
      background: r,
      children: i,
      alt: a,
      draggable: o,
      fitImageDimension: s,
      style: c,
      ...l
    } = e;
    let u = {
      ...c
    };
    let f = t(() => os(r), [r]);
    let [p, h] = d();
    g.useEffect(() => {
      if (!r?.src || !s || f) {
        return;
      }
      let e = document.createElement(`img`);
      e.onload = () => {
        if (e.naturalWidth && e.naturalHeight) {
          m(() => h({
            width: e.naturalWidth,
            height: e.naturalHeight
          }));
        }
      };
      e.src = r.src;
    }, [r?.src, s, f]);
    let v = f ?? p;
    if (s && v) {
      u[s] = `auto`;
      u.aspectRatio = v.width / v.height;
    }
    if (r) {
      delete u.background;
    }
    return T(ss(e.as), {
      ...l,
      style: u,
      ref: n,
      draggable: o,
      children: [r && _(ts, {
        image: r,
        alt: a,
        draggable: o
      }), i]
    });
  }));
  rk = !Ln() && typeof Document < `u` && typeof Document.parseHTMLUnsafe == `function`;
  ik = /(<([a-z]+)(?:\s+(?!href[\s=])[^=\s]+=(?:'[^']*'|"[^"]*"))*)(?:(\s+href\s*=)(?:'([^']*)'|"([^"]*)"))?((?:\s+[^=\s]+=(?:'[^']*'|"[^"]*"))*>)/gi;
  ak = `{{ text-placeholder }}`;
  ok = `rich-text-wrapper`;
  sk = Ao(b(function (e, n) {
    let {
      id: i,
      name: a,
      html: o,
      htmlFromDesign: s,
      text: l,
      textFromDesign: u,
      fonts: d = [],
      width: f,
      height: p,
      left: m,
      right: h,
      top: g,
      bottom: v,
      center: y,
      className: b,
      stylesPresetsClassName: x,
      visible: S = true,
      opacity: C,
      rotation: T = 0,
      verticalAlignment: E = `top`,
      isEditable: D = false,
      environment: O = J.current,
      withExternalLayout: k = false,
      positionSticky: A,
      positionStickyTop: j,
      positionStickyRight: M,
      positionStickyBottom: ee,
      positionStickyLeft: te,
      __htmlStructure: N,
      __fromCanvasComponent: ne = false,
      _forwardedOverrideId: re,
      _forwardedOverrides: ie,
      _usesDOMRect: ae,
      children: oe,
      ...se
    } = e;
    let ce = so();
    let le = ps(e);
    let ue = r(null);
    let de = n ?? ue;
    let {
      navigate: fe,
      getRoute: pe
    } = Rt();
    let me = Bt();
    Qn(e.preload ?? []);
    ys(e, de);
    let he = w(sS);
    let ge = pu();
    let F = l;
    let _e = re ?? i;
    if (_e && ie) {
      let e = ie[_e];
      if (typeof e == `string`) {
        F = e;
      }
    }
    let ve = ``;
    if (F) {
      let e = mg(F);
      ve = N ? N.replace(ak, e) : `<p>${e}</p>`;
    } else if (o) {
      ve = o;
    } else if (u) {
      let e = mg(u);
      ve = N ? N.replace(ak, e) : `<p>${e}</p>`;
    } else if (s) {
      ve = s;
    }
    let ye = Ru();
    let be = t(() => ge || !pe || !me ? ve : hg(ve, pe, me, ye), [ve, pe, me, ye]);
    c(() => {
      let e = de.current;
      if (e === null) {
        return;
      }
      function t(e) {
        let t = Mu(e.target, de.current);
        if (!Wn(e) && !!fe && !!t && t.getAttribute(`target`) !== `_blank`) {
          if (yu(fe, t, ye)) {
            e.preventDefault();
          }
        }
      }
      e.addEventListener(`click`, t);
      return () => {
        e.removeEventListener(`click`, t);
      };
    }, [fe, ye]);
    vg(d, ne, de);
    if (!S) {
      return null;
    }
    let xe = D && O() === J.canvas;
    let I = {
      outline: `none`,
      display: `flex`,
      flexDirection: `column`,
      justifyContent: _g(E),
      opacity: xe ? 0 : C,
      flexShrink: 0
    };
    let Se = J.hasRestrictions();
    let L = io(e, ce || 0, false);
    let Ce = ae && (f === `auto` || p === `auto`);
    let we = e.transformTemplate || !L || !Se || ne || Ce ? e.transformTemplate ?? fs(y) : undefined;
    if (!k) {
      if (L && Se && !Ce) {
        let e = ub.getNumber(T).toFixed(4);
        I.transform = `translate(${L.x}px, ${L.y}px) rotate(${e}deg)`;
        I.width = L.width;
        I.minWidth = L.width;
        I.height = L.height;
      } else {
        I.left = m;
        I.right = h;
        I.top = g;
        I.bottom = v;
        I.width = f;
        I.height = p;
        I.rotate = T;
      }
      if (A) {
        if (!ge || he) {
          I.position = `sticky`;
          I.willChange = `transform`;
          I.top = j;
          I.right = M;
          I.bottom = ee;
          I.left = te;
        }
      } else if (ge && (e.positionFixed || e.positionAbsolute)) {
        I.position = `absolute`;
      }
    }
    Yc(e, I);
    Kc(e, I);
    Object.assign(I, e.style);
    return _(P.div, {
      id: i,
      ref: de,
      ...se,
      style: I,
      layoutId: le,
      "data-framer-name": a,
      "data-framer-component-type": `DeprecatedRichText`,
      "data-center": y,
      className: Zc(b, x, ok),
      transformTemplate: we,
      dangerouslySetInnerHTML: {
        __html: be
      }
    });
  }));
  ck = {
    opacity: 1,
    y: 0,
    x: 0,
    scale: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    skewX: 0,
    skewY: 0,
    filter: `none`
  };
  lk = RegExp(`\\p{Regional_Indicator}{2}|\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?(?:\\u{200d}\\p{Emoji}\\p{Emoji_Modifier}?\\p{Variation_Selector}?)*|.`, `gu`);
  uk = b(function (e, t) {
    return _(`svg`, {
      ...e,
      ref: t,
      children: e.children
    });
  });
  dk = P.create(uk);
  fk = b(function ({
    viewBoxScale: e,
    viewBox: t,
    children: n,
    ...r
  }, i) {
    return _(dk, {
      ...r,
      ref: i,
      viewBox: t,
      children: _(P.foreignObject, {
        width: `100%`,
        height: `100%`,
        className: `framer-fit-text`,
        transform: `scale(${e})`,
        style: {
          overflow: `visible`,
          transformOrigin: `center center`
        },
        children: n
      })
    });
  });
  pk = [];
  mk = `RichTextContainer`;
  hk = b(function (e, n) {
    let {
      __fromCanvasComponent: i = false,
      _forwardedOverrideId: a,
      _forwardedOverrides: o,
      _usesDOMRect: s,
      anchorLinkOffsetY: c,
      as: l,
      bottom: u,
      center: d,
      children: f,
      environment: p = J.current,
      fonts: m = pk,
      height: h,
      isEditable: g = false,
      left: v,
      name: y,
      opacity: b,
      positionSticky: x,
      positionStickyBottom: S,
      positionStickyLeft: C,
      positionStickyRight: T,
      positionStickyTop: E,
      right: D,
      rotation: O = 0,
      style: k,
      _initialStyle: A,
      stylesPresetsClassNames: j,
      text: M,
      top: ee,
      verticalAlignment: te = `top`,
      visible: N = true,
      width: ne,
      withExternalLayout: P = false,
      viewBox: re,
      viewBoxScale: ie = 1,
      effect: ae,
      ...oe
    } = e;
    let se = so();
    let ce = p();
    let le = ce === J.canvas;
    let ue = le || ce === J.export;
    let de = w(sS);
    let fe = ps(e);
    let pe = r(null);
    let me = n ?? pe;
    ys(e, me);
    vg(m, i, me);
    let he = Dg(ae, me);
    let ge = t(() => {
      if (f) {
        return Fg(f, j, M, c, undefined, he.getTokenizer());
      }
    }, [f, j, M, c, he]);
    if (!N) {
      return null;
    }
    let F = {
      opacity: g && le ? 0 : b
    };
    let _e = _g(te);
    if (_e !== Tx.justifyContent) {
      F.justifyContent = _e;
    }
    let ve = {};
    let ye = J.hasRestrictions();
    let be = io(e, se || 0, false);
    let xe = s && (ne === `auto` || h === `auto`);
    let I = e.transformTemplate || !be || !ye || i || xe ? e.transformTemplate ?? fs(d) : undefined;
    if (!P) {
      if (be && ye && !xe) {
        ve.x = be.x + (z(k?.x) ? k.x : 0);
        ve.y = be.y + (z(k?.y) ? k.y : 0);
        ve.left = 0;
        ve.top = 0;
        F.rotate = ub.getNumber(O);
        F.width = be.width;
        F.minWidth = be.width;
        F.height = be.height;
      } else {
        F.left = v;
        F.right = D;
        F.top = ee;
        F.bottom = u;
        F.width = ne;
        F.height = h;
        F.rotate = O;
      }
      if (x) {
        if (!ue || de) {
          F.position = `sticky`;
          F.willChange = `transform`;
          F.top = E;
          F.right = T;
          F.bottom = S;
          F.left = C;
        }
      } else if (le && (e.positionFixed || e.positionAbsolute)) {
        F.position = `absolute`;
      }
    }
    Yc(e, F);
    Kc(e, F);
    Object.assign(F, A, k, ve);
    if (fe) {
      oe.layout = `preserve-aspect`;
    }
    let Se = ss(e.as);
    let L = oe[`data-framer-name`] ?? y;
    let Ce = le ? Mg(Gx(oe)) : oe;
    if (R(e.viewBox)) {
      if (e.as === undefined) {
        return _(fk, {
          ...Ce,
          ref: me,
          style: F,
          layoutId: fe,
          viewBox: re,
          viewBoxScale: ie,
          transformTemplate: I,
          "data-framer-name": L,
          "data-framer-component-type": mk,
          children: ge
        });
      } else {
        return _(Se, {
          ...Ce,
          ref: me,
          style: F,
          layoutId: fe,
          transformTemplate: I,
          "data-framer-name": L,
          "data-framer-component-type": mk,
          children: _(fk, {
            viewBox: re,
            viewBoxScale: ie,
            style: {
              width: `100%`,
              height: `100%`
            },
            children: ge
          })
        });
      }
    } else {
      return _(Se, {
        ...Ce,
        ref: me,
        style: F,
        layoutId: fe,
        transformTemplate: I,
        "data-framer-name": L,
        "data-framer-component-type": mk,
        children: ge
      });
    }
  });
  gk = Ao(b(function ({
    children: e,
    html: t,
    htmlFromDesign: n,
    ...r
  }, i) {
    let a = t || e || n;
    if (R(a)) {
      if (!r.stylesPresetsClassName && B(r.stylesPresetsClassNames)) {
        r.stylesPresetsClassName = Object.values(r.stylesPresetsClassNames).join(` `);
      }
      let e = {
        [R(t) ? `html` : `htmlFromDesign`]: a
      };
      return _(sk, {
        ...r,
        ...e,
        ref: i
      });
    }
    if (!r.stylesPresetsClassNames && R(r.stylesPresetsClassName)) {
      let [e, t, n, i, a] = r.stylesPresetsClassName.split(` `);
      if (e === undefined || t === undefined || n === undefined || i === undefined || a === undefined) {
        console.warn(`Encountered invalid stylesPresetsClassNames: ${r.stylesPresetsClassNames}`);
      } else {
        r.stylesPresetsClassNames = {
          h1: e,
          h2: t,
          h3: n,
          p: i,
          a
        };
      }
    }
    return _(hk, {
      ...r,
      ref: i,
      children: y(a) ? a : undefined
    });
  }));
  _k = `framer/asset-reference,`;
  vk = ({
    id: e,
    path: t,
    transform: n,
    repeat: r,
    width: i,
    height: a,
    offsetX: o,
    offsetY: s
  }) => {
    let c = Jg(t);
    return _(`pattern`, {
      id: e,
      width: r ? i : `100%`,
      height: r ? a : `100%`,
      patternContentUnits: r ? undefined : `objectBoundingBox`,
      patternUnits: r ? `userSpaceOnUse` : undefined,
      x: r ? o : undefined,
      y: r ? s : undefined,
      children: _(`image`, {
        width: r ? i : 1,
        height: r ? a : 1,
        href: c,
        preserveAspectRatio: `none`,
        transform: r ? undefined : n,
        x: r ? 0 : undefined,
        y: r ? 0 : undefined
      }, c)
    });
  };
  yk = Rn();
  bk = class {
    constructor(e, t, n, r, i = 0) {
      this.id = e;
      this.svg = t;
      this.innerHTML = n;
      this.viewBox = r;
      this.count = i;
    }
    id;
    svg;
    innerHTML;
    viewBox;
    count;
  };
  xk = `position: absolute; overflow: hidden; bottom: 0; left: 0; width: 0; height: 0; z-index: 0; contain: strict`;
  Sk = class {
    entries = new Map();
    vectorSetItems = new Map();
    debugGetEntries() {
      return this.entries;
    }
    subscribe(e, t, n, r) {
      if (!e || e === ``) {
        return ``;
      }
      let i = this.entries.get(e);
      if (!i) {
        n ||= `svg${String(hS(e))}_${String(e.length)}`;
        let a = e;
        let o;
        let s = Xg(e);
        if (s) {
          if (t) {
            Zg(s, n);
          }
          s.id = n;
          o = n_(s);
          s.removeAttribute(`xmlns`);
          s.removeAttribute(`xlink`);
          s.removeAttribute(`xmlns:xlink`);
          a = s.outerHTML;
        }
        i = this.createDOMElementFor(a, n, o, r);
        this.entries.set(e, i);
      }
      i.count += 1;
      return i.innerHTML;
    }
    getViewBox(e) {
      if (!!e && e !== ``) {
        return this.entries.get(e)?.viewBox;
      }
    }
    unsubscribe(e) {
      if (!e || e === ``) {
        return;
      }
      let t = this.entries.get(e);
      if (t) {
        --t.count;
        if (!(t.count > 0)) {
          setTimeout(() => this.maybeRemoveEntry(e), 5000);
        }
      }
    }
    maybeRemoveEntry(e) {
      let t = this.entries.get(e);
      if (t) {
        if (!(t.count > 0)) {
          this.entries.delete(e);
          this.removeDOMElement(t);
        }
      }
    }
    removeDOMElement(e) {
      if (yk) {
        document?.getElementById(e.id)?.remove();
      }
    }
    getOrCreateTemplateContainer() {
      let e = document.getElementById(`svg-templates`);
      if (e) {
        return e;
      }
      let t = document.createElement(`div`);
      t.id = `svg-templates`;
      t.ariaHidden = `true`;
      t.style.cssText = xk;
      document.body.appendChild(t);
      return t;
    }
    maybeAppendTemplate(e, t) {
      if (document.getElementById(e)) {
        return;
      }
      let n = document.createElement(`div`);
      n.innerHTML = t;
      let r = n.firstElementChild;
      if (r) {
        r.id = e;
        this.getOrCreateTemplateContainer().appendChild(r);
      }
    }
    createDOMElementFor(e, t, n, r) {
      if (yk) {
        this.maybeAppendTemplate(t, e);
      }
      let i = n ? `0 0 ${n.width} ${n.height}` : undefined;
      let a = i ? ` viewBox="${i}"` : ``;
      return new bk(t, e, `<svg style="width:100%;height:100%;${r ? `overflow: visible;` : ``}"${a}><use href="#${t}"/></svg>`, i);
    }
    template(e, t) {
      if (!this.vectorSetItems.get(e) && !(this.vectorSetItems.set(e, {
        svg: t,
        count: 0
      }), !yk)) {
        this.maybeAppendTemplate(e, t);
      }
      return `#${e}`;
    }
    subscribeToTemplate(e) {
      let t = this.vectorSetItems.get(e);
      if (t) {
        t.count++;
        return () => {
          let t = this.vectorSetItems.get(e);
          if (t) {
            t.count--;
            if (!(t.count > 0)) {
              setTimeout(() => {
                if (!this.vectorSetItems.get(e)?.count) {
                  this.vectorSetItems.delete(e);
                  if (yk) {
                    document?.getElementById(e)?.remove();
                  }
                }
              }, 5000);
            }
          }
        };
      }
    }
    clear() {
      this.entries.clear();
    }
    generateTemplates() {
      let e = [];
      e.push(`<div id="svg-templates" style="${xk}" aria-hidden="true">`);
      this.entries.forEach(t => e.push(t.svg));
      this.vectorSetItems.forEach((t, n) => {
        let r = t.svg;
        e.push(r.includes(`id="${n}"`) ? r : r.replace(/^<svg/, `<svg id="${n}"`));
      });
      e.push(`</div>`);
      return e.join(`
`);
    }
  };
  Ck = new Sk();
  wk = {
    cm: 96 / 2.54,
    mm: 96 / 2.54 / 10,
    Q: 96 / 2.54 / 40,
    in: 96,
    pc: 16,
    pt: 96 / 72,
    px: 1,
    em: 16,
    ex: 8,
    ch: 8,
    rem: 16
  };
  Tk = b(function (e, t) {
    let n = so();
    let r = ps(e);
    let i = g.useRef(null);
    let a = t ?? i;
    let o = YD();
    ys(e, i);
    return _(Dk, {
      ...e,
      innerRef: a,
      parentSize: n,
      layoutId: r,
      providedWindow: o
    });
  });
  Ek = 50000;
  Dk = class e extends mS {
    static supportsConstraints = true;
    static defaultSVGProps = {
      left: undefined,
      right: undefined,
      top: undefined,
      bottom: undefined,
      style: undefined,
      _constraints: {
        enabled: true,
        aspectRatio: null
      },
      parentSize: 0,
      rotation: 0,
      visible: true,
      svg: ``,
      shadows: []
    };
    static defaultProps = {
      ...mS.defaultProps,
      ...e.defaultSVGProps
    };
    static frame(e) {
      return io(e, e.parentSize || 0);
    }
    container = g.createRef();
    svgElement = null;
    setSVGElement = e => {
      this.svgElement = e;
      this.setLayerElement(e);
    };
    previouslyRenderedSVG = ``;
    get frame() {
      return io(this.props, this.props.parentSize || 0);
    }
    unmountedSVG = ``;
    componentDidMount() {
      if (this.unmountedSVG) {
        let {
          svgContentId: e
        } = this.props;
        let t = e ? `svg${e}` : null;
        Ck.subscribe(this.unmountedSVG, !e, t);
        this.previouslyRenderedSVG = this.unmountedSVG;
      }
      if (!this.props.svgContentId) {
        o_(this.container, this.props);
      }
    }
    componentWillUnmount() {
      Ck.unsubscribe(this.previouslyRenderedSVG);
      this.unmountedSVG = this.previouslyRenderedSVG;
      this.previouslyRenderedSVG = ``;
    }
    componentDidUpdate(e) {
      super.componentDidUpdate(e);
      if (this.props.svgContentId) {
        return;
      }
      let {
        fill: t
      } = this.props;
      if (aS.isImageObject(t) && aS.isImageObject(e.fill) && t.src !== e.fill.src) {
        ws(this.svgElement, `fill`, null, false);
      }
      o_(this.container, this.props);
    }
    collectLayout(e, t) {
      if (this.props.withExternalLayout) {
        t.width = `100%`;
        t.height = `100%`;
        t.aspectRatio = `inherit`;
        return;
      }
      let n = this.frame;
      let {
        rotation: r,
        intrinsicWidth: i,
        intrinsicHeight: a,
        width: o,
        height: s
      } = this.props;
      let c = ub.getNumber(r);
      e.opacity = U(this.props.opacity) ? this.props.opacity : 1;
      if (J.hasRestrictions() && n) {
        Object.assign(e, {
          transform: `translate(${n.x}px, ${n.y}px) rotate(${c.toFixed(4)}deg)`,
          width: `${n.width}px`,
          height: `${n.height}px`
        });
        if (to(this.props)) {
          e.position = `absolute`;
        }
        let r = n.width / (i || 1);
        let o = n.height / (a || 1);
        t.transformOrigin = `top left`;
        let {
          zoom: s,
          target: l
        } = Nb;
        if (l === J.export) {
          let e = s > 1 ? s : 1;
          t.transform = `scale(${r * e}, ${o * e})`;
          t.zoom = 1 / e;
        } else {
          t.transform = `scale(${r}, ${o})`;
        }
        if (i && a) {
          t.width = i;
          t.height = a;
        }
        return;
      }
      let {
        left: l,
        right: u,
        top: d,
        bottom: f
      } = this.props;
      Object.assign(e, {
        left: l,
        right: u,
        top: d,
        bottom: f,
        width: o,
        height: s,
        rotate: c
      });
      Object.assign(t, {
        left: 0,
        top: 0,
        bottom: 0,
        right: 0,
        position: `absolute`
      });
    }
    render() {
      let {
        id: e,
        visible: t,
        style: n,
        fill: r,
        svg: i,
        intrinsicHeight: a,
        intrinsicWidth: o,
        title: s,
        description: c,
        layoutId: l,
        className: u,
        variants: d,
        withExternalLayout: f,
        innerRef: p,
        svgContentId: m,
        height: h,
        opacity: g,
        width: v,
        requiresOverflowVisible: y,
        ...b
      } = this.props;
      if (!f && (!t || !e)) {
        return null;
      }
      let x = e ?? l ?? `svg`;
      let S = this.frame;
      let C = S || {
        width: o || 100,
        height: a || 100
      };
      let w = {
        ...n,
        imageRendering: `pixelated`,
        flexShrink: 0
      };
      let E = {};
      this.collectLayout(w, E);
      Wc(this.props, w);
      Yc(this.props, w);
      mS.applyWillChange(this.props, w, false);
      let D = null;
      if (typeof r == `string` || q.isColorObject(r)) {
        let e = q.isColorObject(r) ? r.initialValue || q.toRgbString(r) : r;
        w.fill = e;
        w.color = e;
      } else if (SS.isLinearGradient(r)) {
        let t = r;
        let n = `${encodeURI(e || ``)}g${SS.hash(t)}`;
        w.fill = `url(#${n})`;
        let {
          stops: i,
          x1: a,
          x2: o,
          y1: s,
          y2: c
        } = Bg(t, x);
        D = _(`svg`, {
          ref: this.setSVGElement,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`
          },
          role: `presentation`,
          children: _(`linearGradient`, {
            id: n,
            x1: a,
            x2: o,
            y1: s,
            y2: c,
            children: i.map((e, t) => _(`stop`, {
              offset: e.position,
              stopColor: e.color,
              stopOpacity: e.alpha
            }, t))
          })
        });
      } else if (wS.isRadialGradient(r)) {
        let t = r;
        let n = `${encodeURI(e || ``)}g${wS.hash(t)}`;
        w.fill = `url(#${n})`;
        let i = Vg(t, x);
        D = _(`svg`, {
          ref: this.setSVGElement,
          width: `100%`,
          height: `100%`,
          style: {
            position: `absolute`
          },
          role: `presentation`,
          children: _(`radialGradient`, {
            id: n,
            cy: t.centerAnchorY,
            cx: t.centerAnchorX,
            r: t.widthFactor,
            children: i.stops.map((e, t) => _(`stop`, {
              offset: e.position,
              stopColor: e.color,
              stopOpacity: e.alpha
            }, t))
          })
        });
      } else if (aS.isImageObject(r)) {
        let e = Kg(r, C, x);
        if (e) {
          w.fill = `url(#${e.id})`;
          D = _(`svg`, {
            ref: this.setSVGElement,
            width: `100%`,
            height: `100%`,
            style: {
              position: `absolute`
            },
            role: `presentation`,
            children: _(`defs`, {
              children: _(vk, {
                ...e
              })
            })
          });
        }
      }
      let k = {
        "data-framer-component-type": `SVG`
      };
      let A = !S;
      if (A) {
        Object.assign(k, ls(this.props.center));
      }
      let j = !y && !D && !w.fill && !w.background && !w.backgroundImage && i.length < Ek && !r_(i) && !i_(i);
      let M = null;
      if (j) {
        w.backgroundSize = `100% 100%`;
        w.backgroundImage = ht(i);
        Ck.unsubscribe(this.previouslyRenderedSVG);
        this.previouslyRenderedSVG = ``;
      } else {
        let e = m ? `svg${m}` : null;
        let t = Ck.subscribe(i, !m, e, y);
        Ck.unsubscribe(this.previouslyRenderedSVG);
        this.previouslyRenderedSVG = i;
        if (a_(w)) {
          w.overflow = `hidden`;
        }
        M = T(O, {
          children: [D, _(`div`, {
            className: `svgContainer`,
            style: E,
            ref: this.container,
            dangerouslySetInnerHTML: {
              __html: t
            }
          }, aS.isImageObject(r) ? r.src : ``)]
        });
      }
      let ee = ss(this.props.as);
      let {
        href: te,
        target: N,
        rel: ne,
        onClick: P,
        onTap: re
      } = this.props;
      let ie = s || c;
      return _(ee, {
        ...k,
        ...b,
        layoutId: l,
        transformTemplate: A ? fs(this.props.center) : undefined,
        id: e,
        ref: p,
        style: w,
        className: u,
        variants: d,
        tabIndex: this.props.tabIndex,
        role: ie ? `img` : undefined,
        "aria-label": s,
        "aria-description": c,
        "aria-hidden": ie ? undefined : `true`,
        onTap: re,
        onClick: P,
        href: te,
        target: N,
        rel: ne,
        children: M
      });
    }
  };
  Ok = Ao(Tk);
  kk = 1000;
  Ak = `explicitInter`;
  Ye.prototype.addChild = function ({
    transformer: e = e => e
  }) {
    let t = et(e(this.get()));
    this.onChange(n => t.set(e(n)));
    return t;
  };
}); //! Credit to Astro | MIT License
/**
* @license Emotion v11.0.0
* MIT License
*
* Copyright (c) Emotion team and other contributors
*
* Permission is hereby granted, free of charge, to any person obtaining a copy
* of this software and associated documentation files (the "Software"), to deal
* in the Software without restriction, including without limitation the rights
* to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the Software is
* furnished to do so, subject to the following conditions:
*
* The above copyright notice and this permission notice shall be included in all
* copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
* IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
* FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
* AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
* LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
* OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
* SOFTWARE.
*/
/*! Bundled license information:

react-is/cjs/react-is.production.min.js:
(** @license React v16.13.1
* react-is.production.min.js
*
* Copyright (c) Facebook, Inc. and its affiliates.
*
* This source code is licensed under the MIT license found in the
* LICENSE file in the root directory of this source tree.
*)
*/
export { V_ as $, s_ as A, qD as At, DC as B, xD as C, Yg as Ct, gk as D, $C as Dt, KT as E, Fm as Et, Zc as F, l_ as G, tx as H, PO as I, vv as J, Ro as K, S_ as L, Lo as M, Ux as N, Ok as O, ll as Ot, ix as P, Ct as Q, OC as R, xC as S, Rt as St, Su as T, nx as Tt, d_ as U, EC as V, f_ as W, bt as X, Mi as Y, jk as Z, Zw as _, $r as _t, mw as a, qv as at, xf as b, nm as bt, gT as c, sm as ct, gC as d, Bt as dt, Ci as et, zw as f, uu as ft, X_ as g, Bo as gt, Rw as h, pu as ht, nw as i, hm as it, u_ as j, Uv as jt, hw as k, b_ as kt, KO as l, Rl as lt, Fw as m, rc as mt, Nu as n, Hi as nt, Yb as o, Ck as ot, tk as p, dm as pt, rm as q, Ll as r, wD as rt, Ba as s, yi as st, ju as t, Ew as tt, ZO as u, qt as ut, ib as v, Ui as vt, J as w, Pm as wt, Vw as x, Kt as xt, cr as y, ym as yt, TC as z };
//# sourceMappingURL=framer.CWQx4mjv.mjs.map