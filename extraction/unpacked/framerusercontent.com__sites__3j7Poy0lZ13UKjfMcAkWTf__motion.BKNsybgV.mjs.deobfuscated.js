import { r as e, t } from "./rolldown-runtime.Dh6celcD.mjs";
import { A as n, C as r, D as i, F as a, I as o, L as s, M as c, N as l, O as u, P as d, R as f, S as p, c as m, d as h, f as g, g as _, j as v, k as y, l as b, o as x, s as S, u as C, v as w, w as ee, x as T } from "./react.D20wc1Tc.mjs";
var te;
var E;
var ne;
var re;
var ie;
var ae;
var oe;
var se;
var ce;
var le;
var ue;
var de;
var fe;
var pe;
var me;
var he;
var ge;
var _e;
var ve;
var ye;
var be;
var xe;
var Se;
var Ce;
var we;
var Te;
var Ee;
var De;
var Oe;
var ke;
var Ae = t(() => {
  te = Object.create;
  E = Object.defineProperty;
  ne = Object.getOwnPropertyDescriptor;
  re = Object.getOwnPropertyNames;
  ie = Object.getPrototypeOf;
  ae = Object.prototype.hasOwnProperty;
  oe = (e, t) => (t = Symbol[e]) ? t : Symbol.for(`Symbol.${e}`);
  se = e => {
    throw TypeError(e);
  };
  ce = (e, t, n) => t in e ? E(e, t, {
    enumerable: true,
    configurable: true,
    writable: true,
    value: n
  }) : e[t] = n;
  le = (e, t) => E(e, `name`, {
    value: t,
    configurable: true
  });
  ue = (t => e === undefined ? typeof Proxy < `u` ? new Proxy(t, {
    get: (t, n) => (e === undefined ? t : e)[n]
  }) : t : e)(function (t) {
    if (e !== undefined) {
      return e.apply(this, arguments);
    }
    throw Error(`Dynamic require of "${t}" is not supported`);
  });
  de = (e, t) => function () {
    try {
      if (!t) {
        (0, e[re(e)[0]])((t = {
          exports: {}
        }).exports, t);
      }
      return t.exports;
    } catch (e) {
      t = 0;
      throw e;
    }
  };
  fe = (e, t) => {
    for (var n in t) {
      E(e, n, {
        get: t[n],
        enumerable: true
      });
    }
  };
  pe = (e, t, n, r) => {
    if (t && typeof t == `object` || typeof t == `function`) {
      for (let i of re(t)) {
        if (!ae.call(e, i) && i !== n) {
          E(e, i, {
            get: () => t[i],
            enumerable: !(r = ne(t, i)) || r.enumerable
          });
        }
      }
    }
    return e;
  };
  me = (e, t, n) => {
    n = e == null ? {} : te(ie(e));
    return pe(t || !e || !e.__esModule ? E(n, `default`, {
      value: e,
      enumerable: true
    }) : n, e);
  };
  he = e => [,,, te(e?.[oe(`metadata`)] ?? null)];
  ge = [`class`, `method`, `getter`, `setter`, `accessor`, `field`, `value`, `get`, `set`];
  _e = e => e !== undefined && typeof e != `function` ? se(`Function expected`) : e;
  ve = (e, t, n, r, i) => ({
    kind: ge[e],
    name: t,
    metadata: r,
    addInitializer: e => n._ ? se(`Already initialized`) : i.push(_e(e || null))
  });
  ye = (e, t) => ce(t, oe(`metadata`), e[3]);
  be = (e, t, n, r) => {
    for (var i = 0, a = e[t >> 1], o = a && a.length; i < o; i++) {
      if (t & 1) {
        a[i].call(n);
      } else {
        r = a[i].call(n, r);
      }
    }
    return r;
  };
  xe = (e, t, n, r, i, a) => {
    var o;
    var s;
    var c;
    var l;
    var u;
    var d = t & 7;
    var f = !!(t & 8);
    var p = !!(t & 16);
    var m = d > 3 ? e.length + 1 : d ? f ? 1 : 2 : 0;
    var h = ge[d + 5];
    var g = d > 3 && (e[m - 1] = []);
    var _ = e[m] ||= [];
    var v = d && (!p && !f && (i = i.prototype), d < 5 && (d > 3 || !p) && ne(d < 4 ? i : {
      get [n]() {
        return Te(this, a);
      },
      set [n](e) {
        return Ee(this, a, e);
      }
    }, n));
    if (d) {
      if (p && d < 4) {
        le(a, (d > 2 ? `set ` : d > 1 ? `get ` : ``) + n);
      }
    } else {
      le(i, n);
    }
    for (var y = r.length - 1; y >= 0; y--) {
      l = ve(d, n, c = {}, e[3], _);
      if (d) {
        l.static = f;
        l.private = p;
        u = l.access = {
          has: p ? e => we(i, e) : e => n in e
        };
        if (d ^ 3) {
          u.get = p ? e => (d ^ 1 ? Te : De)(e, i, d ^ 4 ? a : v.get) : e => e[n];
        }
        if (d > 2) {
          u.set = p ? (e, t) => Ee(e, i, t, d ^ 4 ? a : v.set) : (e, t) => e[n] = t;
        }
      }
      s = (0, r[y])(d ? d < 4 ? p ? a : v[h] : d > 4 ? undefined : {
        get: v.get,
        set: v.set
      } : i, l);
      c._ = 1;
      if (d ^ 4 || s === undefined) {
        if (_e(s)) {
          if (d > 4) {
            g.unshift(s);
          } else if (d) {
            if (p) {
              a = s;
            } else {
              v[h] = s;
            }
          } else {
            i = s;
          }
        }
      } else if (typeof s != `object` || !s) {
        se(`Object expected`);
      } else {
        if (_e(o = s.get)) {
          v.get = o;
        }
        if (_e(o = s.set)) {
          v.set = o;
        }
        if (_e(o = s.init)) {
          g.unshift(o);
        }
      }
    }
    if (!d) {
      ye(e, i);
    }
    if (v) {
      E(i, n, v);
    }
    if (p) {
      if (d ^ 4) {
        return a;
      } else {
        return v;
      }
    } else {
      return i;
    }
  };
  Se = (e, t, n) => ce(e, typeof t == `symbol` ? t : `${t}`, n);
  Ce = (e, t, n) => t.has(e) || se(`Cannot ${n}`);
  we = (e, t) => Object(t) === t ? e.has(t) : se(`Cannot use the "in" operator on this value`);
  Te = (e, t, n) => {
    Ce(e, t, `read from private field`);
    if (n) {
      return n.call(e);
    } else {
      return t.get(e);
    }
  };
  Ee = (e, t, n, r) => {
    Ce(e, t, `write to private field`);
    if (r) {
      r.call(e, n);
    } else {
      t.set(e, n);
    }
    return n;
  };
  De = (e, t, n) => {
    Ce(e, t, `access private method`);
    return n;
  };
  Oe = (e, t, n) => {
    if (t != null) {
      if (typeof t != `object` && typeof t != `function`) {
        se(`Object expected`);
      }
      var r;
      var i;
      if (n) {
        r = t[oe(`asyncDispose`)];
      }
      if (r === undefined) {
        r = t[oe(`dispose`)];
        if (n) {
          i = r;
        }
      }
      if (typeof r != `function`) {
        se(`Object not disposable`);
      }
      if (i) {
        r = function () {
          try {
            i.call(this);
          } catch (e) {
            return Promise.reject(e);
          }
        };
      }
      e.push([n, r, t]);
    } else if (n) {
      e.push([n]);
    }
    return t;
  };
  ke = (e, t, n) => {
    var r = typeof SuppressedError == `function` ? SuppressedError : function (e, t, n, r) {
      r = Error(n);
      r.name = `SuppressedError`;
      r.error = e;
      r.suppressed = t;
      return r;
    };
    var i = e => t = n ? new r(e, t, `An error was suppressed during disposal`) : (n = true, e);
    var a = r => {
      while (r = e.pop()) {
        try {
          var o = r[1] && r[1].call(r[2]);
          if (r[0]) {
            return Promise.resolve(o).then(a, e => {
              i(e);
              return a();
            });
          }
        } catch (e) {
          i(e);
        }
      }
      if (n) {
        throw t;
      }
    };
    return a();
  };
});
function je(e, t) {
  if (e.indexOf(t) === -1) {
    e.push(t);
  }
}
function Me(e, t) {
  let n = e.indexOf(t);
  if (n > -1) {
    e.splice(n, 1);
  }
}
function Ne([...e], t, n) {
  let r = t < 0 ? e.length + t : t;
  if (r >= 0 && r < e.length) {
    let r = n < 0 ? e.length + n : n;
    let [i] = e.splice(t, 1);
    e.splice(r, 0, i);
  }
  return e;
}
function Pe(e) {
  let t;
  return () => {
    if (t === undefined) {
      t = e();
    }
    return t;
  };
}
function Fe(e, t, n, r, i) {
  let a;
  let o;
  let s = 0;
  do {
    o = t + (n - t) / 2;
    a = Ws(o, r, i) - e;
    if (a > 0) {
      n = o;
    } else {
      t = o;
    }
  } while (Math.abs(a) > Gs && ++s < Ks);
  return o;
}
function Ie(e, t, n, r) {
  if (e === t && n === r) {
    return I;
  }
  let i = t => Fe(t, 0, 1, e, n);
  return e => e === 0 || e === 1 ? e : Ws(i(e), t, r);
}
function Le(e, t) {
  if (ac(e)) {
    return e[Us(0, e.length, t)];
  } else {
    return e;
  }
}
function Re(e) {
  let t = new Set();
  let n = new Set();
  let r = false;
  let i = false;
  let a = new WeakSet();
  let o = {
    delta: 0,
    timestamp: 0,
    isProcessing: false
  };
  function s(t) {
    if (a.has(t)) {
      c.schedule(t);
      e();
    }
    t(o);
  }
  let c = {
    schedule: (e, i = false, o = false) => {
      let s = o && r ? t : n;
      if (i) {
        a.add(e);
      }
      s.add(e);
      return e;
    },
    cancel: e => {
      n.delete(e);
      a.delete(e);
    },
    process: e => {
      o = e;
      if (r) {
        i = true;
        return;
      }
      r = true;
      let a = t;
      t = n;
      n = a;
      t.forEach(s);
      t.clear();
      r = false;
      if (i) {
        i = false;
        c.process(e);
      }
    }
  };
  return c;
}
function ze(e, t) {
  let n = false;
  let r = true;
  let i = {
    delta: 0,
    timestamp: 0,
    isProcessing: false
  };
  let a = () => n = true;
  let o = uc.reduce((e, t) => {
    e[t] = Re(a);
    return e;
  }, {});
  let {
    setup: s,
    read: c,
    resolveKeyframes: l,
    preUpdate: u,
    update: d,
    preRender: f,
    render: p,
    postRender: m
  } = o;
  let h = () => {
    let a = F.useManualTiming;
    let o = a ? i.timestamp : performance.now();
    n = false;
    if (!a) {
      i.delta = r ? 1000 / 60 : Math.max(Math.min(o - i.timestamp, dc), 1);
    }
    i.timestamp = o;
    i.isProcessing = true;
    s.process(i);
    c.process(i);
    l.process(i);
    u.process(i);
    d.process(i);
    f.process(i);
    p.process(i);
    m.process(i);
    i.isProcessing = false;
    if (n && t) {
      r = false;
      e(h);
    }
  };
  let g = () => {
    n = true;
    r = true;
    if (!i.isProcessing) {
      e(h);
    }
  };
  return {
    schedule: uc.reduce((e, t) => {
      let r = o[t];
      e[t] = (e, t = false, i = false) => {
        if (!n) {
          g();
        }
        return r.schedule(e, t, i);
      };
      return e;
    }, {}),
    cancel: e => {
      for (let t = 0; t < uc.length; t++) {
        o[uc[t]].cancel(e);
      }
    },
    state: i,
    steps: o
  };
}
function Be() {
  pc = undefined;
}
function Ve(e) {
  return typeof e == `string` && e.split(`/*`)[0].includes(`var(--`);
}
function He(e) {
  return e == null;
}
function Ue(e) {
  let t = ``;
  let n = ``;
  let r = ``;
  let i = ``;
  if (e.length > 5) {
    t = e.substring(1, 3);
    n = e.substring(3, 5);
    r = e.substring(5, 7);
    i = e.substring(7, 9);
  } else {
    t = e.substring(1, 2);
    n = e.substring(2, 3);
    r = e.substring(3, 4);
    i = e.substring(4, 5);
    t += t;
    n += n;
    r += r;
    i += i;
  }
  return {
    red: parseInt(t, 16),
    green: parseInt(n, 16),
    blue: parseInt(r, 16),
    alpha: i ? parseInt(i, 16) / 255 : 1
  };
}
function We(e) {
  return isNaN(e) && typeof e == `string` && (e.match(Cc)?.length || 0) + (e.match(Ic)?.length || 0) > 0;
}
function Ge(e) {
  let t = e.toString();
  let n = [];
  let r = {
    color: [],
    number: [],
    var: []
  };
  let i = [];
  let a = 0;
  return {
    values: n,
    split: t.replace(Hc, e => {
      if (K.test(e)) {
        r.color.push(a);
        i.push(Rc);
        n.push(K.parse(e));
      } else if (e.startsWith(Bc)) {
        r.var.push(a);
        i.push(zc);
        n.push(e);
      } else {
        r.number.push(a);
        i.push(Lc);
        n.push(parseFloat(e));
      }
      ++a;
      return Vc;
    }).split(Vc),
    indexes: r,
    types: i
  };
}
function Ke(e) {
  return Ge(e).values;
}
function qe({
  split: e,
  types: t
}) {
  let n = e.length;
  return r => {
    let i = ``;
    for (let a = 0; a < n; a++) {
      i += e[a];
      if (r[a] !== undefined) {
        let e = t[a];
        if (e === Lc) {
          i += Sc(r[a]);
        } else if (e === Rc) {
          i += K.transform(r[a]);
        } else {
          i += r[a];
        }
      }
    }
    return i;
  };
}
function Je(e) {
  return qe(Ge(e));
}
function Ye(e) {
  let t = Ge(e);
  return qe(t)(t.values.map((e, n) => Wc(e, t.split[n])));
}
function Xe(e, t, n) {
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
function Ze({
  hue: e,
  saturation: t,
  lightness: n,
  alpha: r
}) {
  e /= 360;
  t /= 100;
  n /= 100;
  let i = 0;
  let a = 0;
  let o = 0;
  if (!t) {
    i = a = o = n;
  } else {
    let r = n < 0.5 ? n * (1 + t) : n + t - n * t;
    let s = n * 2 - r;
    i = Xe(s, r, e + 1 / 3);
    a = Xe(s, r, e);
    o = Xe(s, r, e - 1 / 3);
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(a * 255),
    blue: Math.round(o * 255),
    alpha: r
  };
}
function Qe(e, t) {
  return n => n > 0 ? t : e;
}
function $e(e) {
  let t = qc(e);
  `${e}`;
  if (!t) {
    return false;
  }
  let n = t.parse(e);
  if (t === Fc) {
    n = Ze(n);
  }
  return n;
}
function et(e, t) {
  if (Yc.has(e)) {
    return n => n <= 0 ? e : t;
  } else {
    return n => n >= 1 ? t : e;
  }
}
function tt(e, t) {
  return n => J(e, t, n);
}
function nt(e) {
  if (typeof e == `number`) {
    return tt;
  } else if (typeof e == `string`) {
    if (_c(e)) {
      return Qe;
    } else if (K.test(e)) {
      return Jc;
    } else {
      return Xc;
    }
  } else if (Array.isArray(e)) {
    return rt;
  } else if (typeof e == `object`) {
    if (K.test(e)) {
      return Jc;
    } else {
      return it;
    }
  } else {
    return Qe;
  }
}
function rt(e, t) {
  let n = [...e];
  let r = n.length;
  let i = e.map((e, n) => nt(e)(e, t[n]));
  return e => {
    for (let t = 0; t < r; t++) {
      n[t] = i[t](e);
    }
    return n;
  };
}
function it(e, t) {
  let n = {
    ...e,
    ...t
  };
  let r = {};
  for (let i in n) {
    if (e[i] !== undefined && t[i] !== undefined) {
      r[i] = nt(e[i])(e[i], t[i]);
    }
  }
  return e => {
    for (let t in r) {
      n[t] = r[t](e);
    }
    return n;
  };
}
function at(e, t) {
  let n = [];
  let r = {
    color: 0,
    var: 0,
    number: 0
  };
  for (let i = 0; i < t.values.length; i++) {
    let a = t.types[i];
    let o = e.indexes[a][r[a]];
    n[i] = e.values[o] ?? 0;
    r[a]++;
  }
  return n;
}
function ot(e, t, n) {
  if (typeof e == `number` && typeof t == `number` && typeof n == `number`) {
    return J(e, t, n);
  } else {
    return nt(e)(e, t);
  }
}
function st(e) {
  let t = 0;
  let n = e.next(t);
  while (!n.done && t < 20000) {
    t += 50;
    n = e.next(t);
  }
  if (t >= 20000) {
    return Infinity;
  } else {
    return t;
  }
}
function ct(e, t = 100, n) {
  let r = n({
    ...e,
    keyframes: [0, t]
  });
  let i = Math.min(st(r), Qc);
  return {
    type: `keyframes`,
    ease: e => r.next(i * e).value / t,
    duration: R(i)
  };
}
function lt(e, t) {
  return e * Math.sqrt(1 - t * t);
}
function ut(e, t, n) {
  let r = n;
  for (let n = 1; n < $c; n++) {
    r -= e(r) / t(r);
  }
  return r;
}
function dt({
  duration: e = Y.duration,
  bounce: t = Y.bounce,
  velocity: n = Y.velocity,
  mass: r = Y.mass
}) {
  let i;
  let a;
  Y.maxDuration;
  let o = 1 - t;
  o = P(Y.minDamping, Y.maxDamping, o);
  e = P(Y.minDuration, Y.maxDuration, R(e));
  if (o < 1) {
    i = t => {
      let r = t * o;
      let i = r * e;
      let a = r - n;
      let s = lt(t, o);
      let c = Math.exp(-i);
      return el - a / s * c;
    };
    a = t => {
      let r = t * o * e;
      let a = r * n + n;
      let s = o ** 2 * t ** 2 * e;
      let c = Math.exp(-r);
      let l = lt(t ** 2, o);
      return (-i(t) + el > 0 ? -1 : 1) * ((a - s) * c) / l;
    };
  } else {
    i = t => {
      let r = Math.exp(-t * e);
      let i = (t - n) * e + 1;
      return -el + r * i;
    };
    a = t => Math.exp(-t * e) * ((n - t) * (e * e));
  }
  let s = 5 / e;
  let c = ut(i, a, s);
  e = L(e);
  if (isNaN(c)) {
    return {
      stiffness: Y.stiffness,
      damping: Y.damping,
      duration: e
    };
  }
  {
    let t = c ** 2 * r;
    return {
      stiffness: t,
      damping: o * 2 * Math.sqrt(r * t),
      duration: e
    };
  }
}
function ft(e, t) {
  return t.some(t => e[t] !== undefined);
}
function pt(e) {
  let t = {
    velocity: Y.velocity,
    stiffness: Y.stiffness,
    damping: Y.damping,
    mass: Y.mass,
    isResolvedFromDuration: false,
    ...e
  };
  if (!ft(e, nl) && ft(e, tl)) {
    t.velocity = 0;
    if (e.visualDuration) {
      let n = e.visualDuration;
      let r = Math.PI * 2 / (n * 1.2);
      let i = r * r;
      let a = P(0.05, 1, 1 - (e.bounce || 0)) * 2 * Math.sqrt(i);
      t = {
        ...t,
        mass: Y.mass,
        stiffness: i,
        damping: a
      };
    } else {
      let n = dt({
        ...e,
        velocity: 0
      });
      t = {
        ...t,
        ...n,
        mass: Y.mass
      };
      t.isResolvedFromDuration = true;
    }
  }
  return t;
}
function mt(e = Y.visualDuration, t = Y.bounce) {
  let n = typeof e == `object` ? e : {
    visualDuration: e,
    keyframes: [0, 1],
    bounce: t
  };
  let {
    restSpeed: r,
    restDelta: i
  } = n;
  let a = n.keyframes[0];
  let o = n.keyframes[n.keyframes.length - 1];
  let s = {
    done: false,
    value: a
  };
  let {
    stiffness: c,
    damping: l,
    mass: u,
    duration: d,
    velocity: f,
    isResolvedFromDuration: p
  } = pt({
    ...n,
    velocity: -R(n.velocity || 0)
  });
  let m = f || 0;
  let h = l / (Math.sqrt(c * u) * 2);
  let g = o - a;
  let _ = R(Math.sqrt(c / u));
  let v = Math.abs(g) < 5;
  r ||= v ? Y.restSpeed.granular : Y.restSpeed.default;
  i ||= v ? Y.restDelta.granular : Y.restDelta.default;
  let y;
  let b;
  let x;
  let S;
  let C;
  let w;
  if (h < 1) {
    x = lt(_, h);
    S = (m + h * _ * g) / x;
    y = e => {
      let t = Math.exp(-h * _ * e);
      return o - t * (S * Math.sin(x * e) + g * Math.cos(x * e));
    };
    C = h * _ * S + g * x;
    w = h * _ * g - S * x;
    b = e => Math.exp(-h * _ * e) * (C * Math.sin(x * e) + w * Math.cos(x * e));
  } else if (h === 1) {
    y = e => o - Math.exp(-_ * e) * (g + (m + _ * g) * e);
    let e = m + _ * g;
    b = t => Math.exp(-_ * t) * (_ * e * t - m);
  } else {
    let e = _ * Math.sqrt(h * h - 1);
    y = t => {
      let n = Math.exp(-h * _ * t);
      let r = Math.min(e * t, 300);
      return o - n * ((m + h * _ * g) * Math.sinh(r) + e * g * Math.cosh(r)) / e;
    };
    let t = (m + h * _ * g) / e;
    let n = h * _ * t - g * e;
    let r = h * _ * g - t * e;
    b = t => {
      let i = Math.exp(-h * _ * t);
      let a = Math.min(e * t, 300);
      return i * (n * Math.sinh(a) + r * Math.cosh(a));
    };
  }
  let ee = {
    calculatedDuration: p && d || null,
    velocity: e => L(b(e)),
    next: e => {
      if (!p && h < 1) {
        let t = Math.exp(-h * _ * e);
        let n = Math.sin(x * e);
        let a = Math.cos(x * e);
        let c = o - t * (S * n + g * a);
        let l = L(t * (C * n + w * a));
        s.done = Math.abs(l) <= r && Math.abs(o - c) <= i;
        s.value = s.done ? o : c;
        return s;
      }
      let t = y(e);
      if (p) {
        s.done = e >= d;
      } else {
        let n = L(b(e));
        s.done = Math.abs(n) <= r && Math.abs(o - t) <= i;
      }
      s.value = s.done ? o : t;
      return s;
    },
    toString: () => {
      let e = Math.min(st(ee), Qc);
      let t = Zc(t => ee.next(e * t).value, e, 30);
      return `${e}ms ${t}`;
    },
    toTransition: () => {}
  };
  return ee;
}
function ht(e, t, n) {
  let r = Math.max(t - rl, 0);
  return Hs(n - e(r), t - r);
}
function gt({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: a = 500,
  modifyTarget: o,
  min: s,
  max: c,
  restDelta: l = 0.5,
  restSpeed: u
}) {
  let d = e[0];
  let f = {
    done: false,
    value: d
  };
  let p = e => s !== undefined && e < s || c !== undefined && e > c;
  let m = e => s === undefined ? c : c === undefined || Math.abs(s - e) < Math.abs(c - e) ? s : c;
  let h = n * t;
  let g = d + h;
  let _ = o === undefined ? g : o(g);
  if (_ !== g) {
    h = _ - d;
  }
  let v = e => -h * Math.exp(-e / r);
  let y = e => _ + v(e);
  let b = e => {
    let t = v(e);
    let n = y(e);
    f.done = Math.abs(t) <= l;
    f.value = f.done ? _ : n;
  };
  let x;
  let S;
  let C = e => {
    if (p(f.value)) {
      x = e;
      S = mt({
        keyframes: [f.value, m(f.value)],
        velocity: ht(y, e, f.value),
        damping: i,
        stiffness: a,
        restDelta: l,
        restSpeed: u
      });
    }
  };
  C(0);
  return {
    calculatedDuration: null,
    next: e => {
      let t = false;
      if (!S && x === undefined) {
        t = true;
        b(e);
        C(e);
      }
      if (x !== undefined && e >= x) {
        return S.next(e - x);
      } else {
        if (!t) {
          b(e);
        }
        return f;
      }
    }
  };
}
function _t(e, t, n) {
  let r = [];
  let i = n || F.mix || ot;
  let a = e.length - 1;
  for (let n = 0; n < a; n++) {
    let a = i(e[n], e[n + 1]);
    if (t) {
      a = zs(Array.isArray(t) ? t[n] || I : t, a);
    }
    r.push(a);
  }
  return r;
}
function vt(e, t, {
  clamp: n = true,
  ease: r,
  mixer: i
} = {}) {
  let a = e.length;
  t.length;
  if (a === 1) {
    return () => t[0];
  }
  if (a === 2 && t[0] === t[1]) {
    return () => t[1];
  }
  let o = e[0] === e[1];
  if (e[0] > e[a - 1]) {
    e = [...e].reverse();
    t = [...t].reverse();
  }
  let s = _t(t, r, i);
  let c = s.length;
  let l = n => {
    if (o && n < e[0]) {
      return t[0];
    }
    let r = 0;
    if (c > 1) {
      for (; r < e.length - 2 && !(n < e[r + 1]); r++);
    }
    let i = Bs(e[r], e[r + 1], n);
    return s[r](i);
  };
  if (n) {
    return t => l(P(e[0], e[a - 1], t));
  } else {
    return l;
  }
}
function yt(e, t) {
  let n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    let i = Bs(0, t, r);
    e.push(J(n, 1, i));
  }
}
function bt(e) {
  let t = [0];
  yt(t, e.length - 1);
  return t;
}
function xt(e, t) {
  return e.map(e => e * t);
}
function St(e, t) {
  return e.map(() => t || ic).splice(0, e.length - 1);
}
function Ct({
  duration: e = 300,
  keyframes: t,
  times: n,
  ease: r = `easeInOut`
}) {
  let i = ac(r) ? r.map(lc) : lc(r);
  let a = {
    done: false,
    value: t[0]
  };
  let o = vt(xt(n && n.length === t.length ? n : bt(t), e), t, {
    ease: Array.isArray(i) ? i : St(t, i)
  });
  return {
    calculatedDuration: e,
    next: t => {
      a.value = o(t);
      a.done = t >= e;
      return a;
    }
  };
}
function wt(e, {
  repeat: t,
  repeatType: n = `loop`
}, r, i = 1) {
  let a = e.filter(il);
  let o = i < 0 || t && n !== `loop` && t % 2 == 1 ? 0 : a.length - 1;
  if (!o || r === undefined) {
    return a[o];
  } else {
    return r;
  }
}
function Tt(e) {
  if (typeof e.type == `string`) {
    e.type = ol[e.type];
  }
}
function Et(e) {
  return new ll(e);
}
function Dt(e) {
  for (let t = 1; t < e.length; t++) {
    e[t] ??= e[t - 1];
  }
}
function Ot(e) {
  return +!!e.includes(`scale`);
}
function kt(e, t) {
  if (!e || e === `none`) {
    return Ot(t);
  }
  let n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r;
  let i;
  if (n) {
    r = _l;
    i = n;
  } else {
    let t = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    r = fl;
    i = t;
  }
  if (!i) {
    return Ot(t);
  }
  let a = r[t];
  let o = i[1].split(`,`).map(At);
  if (typeof a == `function`) {
    return a(o);
  } else {
    return o[a];
  }
}
function At(e) {
  return parseFloat(e.trim());
}
function jt(e) {
  let t = [];
  Cl.forEach(n => {
    let r = e.getValue(n);
    if (r !== undefined) {
      t.push([n, r.get()]);
      r.set(+!!n.startsWith(`scale`));
    }
  });
  return t;
}
function Mt() {
  if (Dl) {
    let e = Array.from(Tl).filter(e => e.needsMeasurement);
    let t = new Set(e.map(e => e.element));
    let n = new Map();
    t.forEach(e => {
      let t = jt(e);
      if (t.length) {
        n.set(e, t);
        e.render();
      }
    });
    e.forEach(e => e.measureInitialState());
    t.forEach(e => {
      e.render();
      let t = n.get(e);
      if (t) {
        t.forEach(([t, n]) => {
          e.getValue(t)?.set(n);
        });
      }
    });
    e.forEach(e => e.measureEndState());
    e.forEach(e => {
      if (e.suspendedScrollY !== undefined) {
        f.scrollTo(0, e.suspendedScrollY);
      }
    });
  }
  Dl = false;
  El = false;
  Tl.forEach(e => e.complete(Ol));
  Tl.clear();
}
function Nt() {
  Tl.forEach(e => {
    e.readKeyframes();
    if (e.needsMeasurement) {
      Dl = true;
    }
  });
}
function Pt() {
  Ol = true;
  Nt();
  Mt();
  Ol = false;
}
function Ft(e, t, n) {
  if (Al(t)) {
    e.style.setProperty(t, n);
  } else {
    e.style[t] = n;
  }
}
function It(e, t) {
  let n = Pe(e);
  return () => jl[t] ?? n();
}
function Lt(e, t) {
  if (e) {
    if (typeof e == `function`) {
      if (Pl()) {
        return Zc(e, t);
      } else {
        return `ease-out`;
      }
    } else if (oc(e)) {
      return Fl(e);
    } else if (Array.isArray(e)) {
      return e.map(e => Lt(e, t) || Il.easeOut);
    } else {
      return Il[e];
    }
  }
}
function Rt(e, t, n, {
  delay: r = 0,
  duration: i = 300,
  repeat: a = 0,
  repeatType: o = `loop`,
  ease: s = `easeOut`,
  times: c
} = {}, l = undefined) {
  let u = {
    [t]: n
  };
  if (c) {
    u.offset = c;
  }
  let d = Lt(s, i);
  if (Array.isArray(d)) {
    u.easing = d;
  }
  let f = {
    delay: r,
    duration: i,
    easing: Array.isArray(d) ? `linear` : d,
    fill: `both`,
    iterations: a + 1,
    direction: o === `reverse` ? `alternate` : `normal`
  };
  if (l) {
    f.pseudoElement = l;
  }
  return e.animate(u, f);
}
function zt(e) {
  return typeof e == `function` && `applyToOptions` in e;
}
function Bt({
  type: e,
  ...t
}) {
  if (zt(e) && Pl()) {
    return e.applyToOptions(t);
  } else {
    t.duration ??= 300;
    t.ease ??= `easeOut`;
    return t;
  }
}
function Vt(e) {
  return e in Rl;
}
function Ht(e) {
  if (typeof e.ease == `string` && Vt(e.ease)) {
    e.ease = Rl[e.ease];
  }
}
function Ut(e) {
  e.duration = 0;
  e.type = `keyframes`;
}
function Wt(e) {
  for (let t = 0; t < e.length; t++) {
    if (typeof e[t] == `string` && Hl.test(e[t])) {
      return true;
    }
  }
  return false;
}
function Gt(e) {
  let {
    motionValue: t,
    name: n,
    repeatDelay: r,
    repeatType: i,
    damping: a,
    type: o,
    keyframes: s
  } = e;
  if (!(t?.owner?.current instanceof HTMLElement)) {
    return false;
  }
  let {
    onUpdate: c,
    transformTemplate: l
  } = t.owner.getProps();
  return Wl() && n && (Vl.has(n) || Ul.has(n) && Wt(s)) && (n !== `transform` || !l) && !c && !r && i !== `mirror` && a !== 0 && o !== `inertia`;
}
function Kt(e) {
  let t = e[0];
  if (e.length === 1) {
    return true;
  }
  for (let n = 0; n < e.length; n++) {
    if (e[n] !== t) {
      return true;
    }
  }
}
function qt(e, t, n, r) {
  let i = e[0];
  if (i === null) {
    return false;
  }
  if (t === `display` || t === `visibility`) {
    return true;
  }
  let a = e[e.length - 1];
  let o = Gl(i, t);
  let s = Gl(a, t);
  `${t}${i}${a}${o ? a : i}`;
  if (!o || !s) {
    return false;
  } else {
    return Kt(e) || (n === `spring` || zt(n)) && r;
  }
}
function Jt(e, t) {
  let n = 0;
  for (let r = 0; r < e.length; r++) {
    let i = e[r][t];
    if (i !== null && i > n) {
      n = i;
    }
  }
  return n;
}
function Yt(e, t, n, r = 0, i = 1) {
  let a = Array.from(e).sort((e, t) => e.sortNodePosition(t)).indexOf(t);
  let o = e.size;
  let s = (o - 1) * r;
  if (typeof n == `function`) {
    return n(a, o);
  } else if (i === 1) {
    return a * r;
  } else {
    return s - a * r;
  }
}
function D(e, t) {
  return new $l(e, t);
}
function Xt(e, t) {
  if (e?.inherit && t) {
    let {
      inherit: n,
      ...r
    } = e;
    return {
      ...t,
      ...r
    };
  }
  return e;
}
function Zt(e, t) {
  let n = e?.[t] ?? e?.default ?? e;
  if (n === e) {
    return n;
  } else {
    return Xt(n, e);
  }
}
function Qt(e) {
  for (let t in e) {
    if (!au.has(t)) {
      return true;
    }
  }
  return false;
}
function $t(e) {
  let t = su.exec(e);
  if (!t) {
    return [,];
  }
  let [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function en(e, t, n = 1) {
  `${e}`;
  let [r, i] = $t(e);
  if (!r) {
    return;
  }
  let a = f.getComputedStyle(t).getPropertyValue(r);
  if (a) {
    let e = a.trim();
    if (Is(e)) {
      return parseFloat(e);
    } else {
      return e;
    }
  }
  if (_c(i)) {
    return en(i, t, n + 1);
  } else {
    return i;
  }
}
function tn(e) {
  let t = [{}, {}];
  e?.values.forEach((e, n) => {
    t[0][n] = e.get();
    t[1][n] = e.getVelocity();
  });
  return t;
}
function nn(e, t, n, r) {
  if (typeof t == `function`) {
    let [i, a] = tn(r);
    t = t(n === undefined ? e.custom : n, i, a);
  }
  if (typeof t == `string`) {
    t = e.variants && e.variants[t];
  }
  if (typeof t == `function`) {
    let [i, a] = tn(r);
    t = t(n === undefined ? e.custom : n, i, a);
  }
  return t;
}
function rn(e, t, n) {
  let r = e.getProps();
  return nn(r, t, n === undefined ? r.custom : n, e);
}
function an(e, t, n) {
  if (e.hasValue(t)) {
    e.getValue(t).set(n);
  } else {
    e.addValue(t, D(n));
  }
}
function on(e) {
  if (lu(e)) {
    return e[e.length - 1] || 0;
  } else {
    return e;
  }
}
function sn(e, t) {
  let {
    transitionEnd: n = {},
    transition: r = {},
    ...i
  } = rn(e, t) || {};
  i = {
    ...i,
    ...n
  };
  for (let t in i) {
    an(e, t, on(i[t]));
  }
}
function cn(e) {
  return !!X(e) && !!e.add;
}
function ln(e, t) {
  let n = e.getValue(`willChange`);
  if (cn(n)) {
    return n.add(t);
  }
  if (!n && F.WillChange) {
    let n = new F.WillChange(`auto`);
    e.addValue(`willChange`, n);
    n.add(t);
  }
}
function un(e) {
  return e.replace(/([A-Z])/g, e => `-${e.toLowerCase()}`);
}
function dn(e) {
  return e.props[du];
}
function fn({
  protectedKeys: e,
  needsAnimating: t
}, n) {
  let r = e.hasOwnProperty(n) && t[n] !== true;
  t[n] = false;
  return r;
}
function pn(e, t, {
  delay: n = 0,
  transitionOverride: r,
  type: i
} = {}) {
  let {
    transition: a,
    transitionEnd: o,
    ...s
  } = t;
  let c = e.getDefaultTransition();
  a = a ? Xt(a, c) : c;
  let l = a?.reduceMotion;
  let u = a?.skipAnimations;
  if (r) {
    a = r;
  }
  let d = [];
  let p = i && e.animationState && e.animationState.getState()[i];
  let m = a?.path;
  if (m) {
    m.animateVisualElement(e, s, a, n, d);
  }
  for (let t in s) {
    let r = e.getValue(t, e.latestValues[t] ?? null);
    let i = s[t];
    if (i === undefined || p && fn(p, t)) {
      continue;
    }
    let o = {
      delay: n,
      ...Zt(a || {}, t)
    };
    if (u) {
      o.skipAnimations = true;
    }
    let c = r.get();
    if (c !== undefined && !r.isAnimating() && !Array.isArray(i) && i === c && !o.velocity) {
      z.update(() => r.set(i));
      continue;
    }
    let m = false;
    if (f.MotionHandoffAnimation) {
      let n = dn(e);
      if (n) {
        let e = f.MotionHandoffAnimation(n, t, z);
        if (e !== null) {
          o.startTime = e;
          m = true;
        }
      }
    }
    ln(e, t);
    let h = l ?? e.shouldReduceMotion;
    r.start(ou(t, r, i, h && cu.has(t) ? {
      type: false
    } : o, e, m));
    let g = r.animation;
    if (g) {
      d.push(g);
    }
  }
  if (o) {
    let t = () => z.update(() => {
      if (o) {
        sn(e, o);
      }
    });
    if (d.length) {
      Promise.all(d).then(t);
    } else {
      t();
    }
  }
  return d;
}
function mn(e, t, n = {}) {
  let r = rn(e, t, n.type === `exit` ? e.presenceContext?.custom : undefined);
  let {
    transition: i = e.getDefaultTransition() || {}
  } = r || {};
  if (n.transitionOverride) {
    i = n.transitionOverride;
  }
  let a = r ? () => Promise.all(pn(e, r, n)) : () => Promise.resolve();
  let o = e.variantChildren && e.variantChildren.size ? (r = 0) => {
    let {
      delayChildren: a = 0,
      staggerChildren: o,
      staggerDirection: s
    } = i;
    return hn(e, t, r, a, o, s, n);
  } : () => Promise.resolve();
  let {
    when: s
  } = i;
  if (s) {
    let [e, t] = s === `beforeChildren` ? [a, o] : [o, a];
    return e().then(() => t());
  } else {
    return Promise.all([a(), o(n.delay)]);
  }
}
function hn(e, t, n = 0, r = 0, i = 0, a = 1, o) {
  let s = [];
  for (let c of e.variantChildren) {
    c.notify(`AnimationStart`, t);
    s.push(mn(c, t, {
      ...o,
      delay: n + (typeof r == `function` ? 0 : r) + Yt(e.variantChildren, c, r, i, a)
    }).then(() => c.notify(`AnimationComplete`, t)));
  }
  return Promise.all(s);
}
function gn(e, t, n = {}) {
  e.notify(`AnimationStart`, t);
  let r;
  if (Array.isArray(t)) {
    let i = t.map(t => mn(e, t, n));
    r = Promise.all(i);
  } else if (typeof t == `string`) {
    r = mn(e, t, n);
  } else {
    let i = typeof t == `function` ? rn(e, t, n.custom) : t;
    r = Promise.all(pn(e, i, n));
  }
  return r.then(() => {
    e.notify(`AnimationComplete`, t);
  });
}
function _n(e) {
  let [t, n] = e.slice(0, -1).split(`(`);
  if (t === `drop-shadow`) {
    return e;
  }
  let [r] = n.match(Cc) || [];
  if (!r) {
    return e;
  }
  let i = n.replace(r, ``);
  let a = +!!vu.has(t);
  if (r !== n) {
    a *= 100;
  }
  return `${t}(${a}${i})`;
}
function vn(e, t) {
  let n = Cu(e);
  if (!wu.has(n)) {
    n = q;
  }
  if (n.getAnimatableNone) {
    return n.getAnimatableNone(t);
  } else {
    return undefined;
  }
}
function yn(e) {
  if (typeof e == `number`) {
    return e === 0;
  } else {
    return e === null || e === `none` || e === `0` || Rs(e);
  }
}
function bn(e, t, n) {
  let r = 0;
  let i;
  while (r < e.length && !i) {
    let t = e[r];
    if (typeof t == `string` && !Tu.has(t) && Ge(t).values.length) {
      i = e[r];
    }
    r++;
  }
  if (i && n) {
    for (let r of t) {
      e[r] = vn(n, i);
    }
  }
}
function xn(e, t, n) {
  if (e == null) {
    return [];
  }
  if (e instanceof EventTarget) {
    return [e];
  }
  if (typeof e == `string`) {
    let r = document;
    if (t) {
      r = t.current;
    }
    let i = n?.[e] ?? r.querySelectorAll(e);
    if (i) {
      return Array.from(i);
    } else {
      return [];
    }
  }
  return Array.from(e).filter(e => e != null);
}
function Sn(e) {
  return Ls(e) && `offsetHeight` in e && !(`ownerSVGElement` in e);
}
function Cn() {
  return Z.x || Z.y;
}
function wn(e) {
  if (e === `x` || e === `y`) {
    if (Z[e]) {
      return null;
    } else {
      Z[e] = true;
      return () => {
        Z[e] = false;
      };
    }
  } else if (Z.x || Z.y) {
    return null;
  } else {
    Z.x = Z.y = true;
    return () => {
      Z.x = Z.y = false;
    };
  }
}
function Tn(e, t) {
  let n = xn(e);
  let r = new AbortController();
  return [n, {
    passive: true,
    ...t,
    signal: r.signal
  }, () => r.abort()];
}
function En(e) {
  return e.pointerType !== `touch` && !Cn();
}
function Dn(e, t, n = {}) {
  let [r, i, a] = Tn(e, n);
  r.forEach(e => {
    let n = false;
    let r = false;
    let a;
    let o = () => {
      e.removeEventListener(`pointerleave`, u);
    };
    let s = e => {
      a &&= (a(e), undefined);
      o();
    };
    let c = e => {
      n = false;
      f.removeEventListener(`pointerup`, c);
      f.removeEventListener(`pointercancel`, c);
      if (r) {
        r = false;
        s(e);
      }
    };
    let l = () => {
      n = true;
      f.addEventListener(`pointerup`, c, i);
      f.addEventListener(`pointercancel`, c, i);
    };
    let u = e => {
      if (e.pointerType !== `touch`) {
        if (n) {
          r = true;
          return;
        }
        s(e);
      }
    };
    e.addEventListener(`pointerenter`, n => {
      if (!En(n)) {
        return;
      }
      r = false;
      let o = t(e, n);
      if (typeof o == `function`) {
        a = o;
        e.addEventListener(`pointerleave`, u, i);
      }
    }, i);
    e.addEventListener(`pointerdown`, l, i);
  });
  return a;
}
function On(e) {
  return Nu.has(e.tagName) || e.isContentEditable === true;
}
function kn(e) {
  return Pu.has(e.tagName) || e.isContentEditable === true;
}
function An(e) {
  return t => {
    if (t.key === `Enter`) {
      e(t);
    }
  };
}
function jn(e, t) {
  e.dispatchEvent(new PointerEvent(`pointer${t}`, {
    isPrimary: true,
    bubbles: true
  }));
}
function Mn(e) {
  return Mu(e) && !Cn();
}
function Nn(e, t, n = {}) {
  let [r, i, a] = Tn(e, n);
  let o = e => {
    let r = e.currentTarget;
    if (!Mn(e) || Lu.has(e)) {
      return;
    }
    Fu.add(r);
    if (n.stopPropagation) {
      Lu.add(e);
    }
    let a = t(r, e);
    let o = {
      ...i,
      capture: true
    };
    let s = (e, t) => {
      f.removeEventListener(`pointerup`, c, o);
      f.removeEventListener(`pointercancel`, l, o);
      if (Fu.has(r)) {
        Fu.delete(r);
      }
      if (Mn(e) && typeof a == `function`) {
        a(e, {
          success: t
        });
      }
    };
    let c = e => {
      s(e, r === f || r === document || n.useGlobalTarget || ju(r, e.target));
    };
    let l = e => {
      s(e, false);
    };
    f.addEventListener(`pointerup`, c, o);
    f.addEventListener(`pointercancel`, l, o);
  };
  r.forEach(e => {
    (n.useGlobalTarget ? f : e).addEventListener(`pointerdown`, o, i);
    if (Sn(e)) {
      e.addEventListener(`focus`, e => Iu(e, i));
      if (!On(e) && !e.hasAttribute(`tabindex`)) {
        e.tabIndex = 0;
      }
    }
  });
  return a;
}
function Pn(e) {
  return Ls(e) && `ownerSVGElement` in e;
}
function Fn({
  target: e,
  borderBoxSize: t
}) {
  Ru.get(e)?.forEach(n => {
    n(e, {
      get width() {
        return Vu(e, t);
      },
      get height() {
        return Hu(e, t);
      }
    });
  });
}
function In(e) {
  e.forEach(Fn);
}
function Ln() {
  if (!(typeof ResizeObserver > `u`)) {
    zu = new ResizeObserver(In);
  }
}
function Rn(e, t) {
  if (!zu) {
    Ln();
  }
  let n = xn(e);
  n.forEach(e => {
    let n = Ru.get(e);
    if (!n) {
      n = new Set();
      Ru.set(e, n);
    }
    n.add(t);
    zu?.observe(e);
  });
  return () => {
    n.forEach(e => {
      let n = Ru.get(e);
      n?.delete(t);
      if (!n?.size) {
        zu?.unobserve(e);
      }
    });
  };
}
function zn() {
  Wu = () => {
    let e = {
      get width() {
        return f.innerWidth;
      },
      get height() {
        return f.innerHeight;
      }
    };
    Uu.forEach(t => t(e));
  };
  f.addEventListener(`resize`, Wu);
}
function Bn(e) {
  Uu.add(e);
  if (!Wu) {
    zn();
  }
  return () => {
    Uu.delete(e);
    if (!Uu.size && typeof Wu == `function`) {
      f.removeEventListener(`resize`, Wu);
      Wu = undefined;
    }
  };
}
function Vn(e, t) {
  if (typeof e == `function`) {
    return Bn(e);
  } else {
    return Rn(e, t);
  }
}
function Hn(e, t) {
  let n;
  let r = () => {
    let {
      currentTime: r
    } = t;
    let i = (r === null ? 0 : r.value) / 100;
    if (n !== i) {
      e(i);
    }
    n = i;
  };
  z.preUpdate(r, true);
  return () => B(r);
}
function Un(e) {
  return Pn(e) && e.tagName === `svg`;
}
function Wn(e, t) {
  if (e === `first`) {
    return 0;
  }
  {
    let n = t - 1;
    if (e === `last`) {
      return n;
    } else {
      return n / 2;
    }
  }
}
function Gn(e = 0.1, {
  startDelay: t = 0,
  from: n = 0,
  ease: r
} = {}) {
  return (i, a) => {
    let o = typeof n == `number` ? n : Wn(n, a);
    let s = e * Math.abs(o - i);
    if (r) {
      let t = a * e;
      s = lc(r)(s / t) * t;
    }
    return t + s;
  };
}
function Kn(...e) {
  let t = !Array.isArray(e[0]);
  let n = t ? 0 : -1;
  let r = e[0 + n];
  let i = e[1 + n];
  let a = e[2 + n];
  let o = e[3 + n];
  let s = vt(i, a, o);
  if (t) {
    return s(r);
  } else {
    return s;
  }
}
function qn(e, t, n = {}) {
  let r = e.get();
  let i = null;
  let a = r;
  let o;
  let s = typeof r == `string` ? r.replace(/[\d.-]/g, ``) : undefined;
  let c = () => {
    i &&= (i.stop(), null);
    e.animation = undefined;
  };
  let l = () => {
    let t = Yn(e.get());
    let r = Yn(a);
    if (t === r) {
      c();
      return;
    }
    let s = i ? i.getGeneratorVelocity() : e.getVelocity();
    c();
    i = new ll({
      keyframes: [t, r],
      velocity: s,
      type: `spring`,
      restDelta: 0.001,
      restSpeed: 0.01,
      ...n,
      onUpdate: o
    });
  };
  let u = () => {
    l();
    e.animation = i ?? undefined;
    e.events.animationStart?.notify();
    i?.then(() => {
      e.animation = undefined;
      e.events.animationComplete?.notify();
    });
  };
  e.attach((e, t) => {
    a = e;
    o = e => t(Jn(e, s));
    z.postRender(u);
  }, c);
  if (X(t)) {
    let r = n.skipInitialAnimation === true;
    let i = t.on(`change`, t => {
      if (r) {
        r = false;
        e.jump(Jn(t, s), false);
      } else {
        e.set(Jn(t, s));
      }
    });
    let a = e.on(`destroy`, i);
    return () => {
      i();
      a();
    };
  }
  return c;
}
function Jn(e, t) {
  if (t) {
    return e + t;
  } else {
    return e;
  }
}
function Yn(e) {
  if (typeof e == `number`) {
    return e;
  } else {
    return parseFloat(e);
  }
}
function Xn(e, t, n) {
  let r = () => t.set(n());
  let i = () => z.preRender(r, false, true);
  let a = e.map(e => e.on(`change`, i));
  t.on(`destroy`, () => {
    a.forEach(e => e());
    B(r);
  });
}
function Zn(e) {
  let t = [];
  Ql.current = t;
  let n = e();
  Ql.current = undefined;
  let r = D(n);
  Xn(t, r, e);
  return r;
}
function Qn(e) {
  return typeof e == `object` && !!e && typeof e.start == `function`;
}
function $n(e) {
  return typeof e == `string` || Array.isArray(e);
}
function er(e) {
  return Qn(e.animate) || $u.some(t => $n(e[t]));
}
function tr(e) {
  return !!er(e) || !!e.variants;
}
function nr(e, t, n) {
  for (let r in t) {
    let i = t[r];
    let a = n[r];
    if (X(i)) {
      e.addValue(r, i);
    } else if (X(a)) {
      e.addValue(r, D(i, {
        owner: e
      }));
    } else if (a !== i) {
      if (e.hasValue(r)) {
        let t = e.getValue(r);
        if (t.liveStyle === true) {
          t.jump(i);
        } else if (!t.hasAnimated) {
          t.set(i);
        }
      } else {
        let t = e.getStaticValue(r);
        e.addValue(r, D(t === undefined ? i : t, {
          owner: e
        }));
      }
    }
  }
  for (let r in n) {
    if (t[r] === undefined) {
      e.removeValue(r);
    }
  }
  return t;
}
function rr() {
  td.current = true;
  if (nd) {
    if (f.matchMedia) {
      let e = f.matchMedia(`(prefers-reduced-motion)`);
      let t = () => ed.current = e.matches;
      e.addEventListener(`change`, t);
      t();
    } else {
      ed.current = false;
    }
  }
}
function ir(e) {
  id = e;
}
function ar() {
  return id;
}
function or({
  top: e,
  left: t,
  right: n,
  bottom: r
}) {
  return {
    x: {
      min: t,
      max: n
    },
    y: {
      min: e,
      max: r
    }
  };
}
function sr({
  x: e,
  y: t
}) {
  return {
    top: t.min,
    right: e.max,
    bottom: t.max,
    left: e.min
  };
}
function cr(e, t) {
  if (!t) {
    return e;
  }
  let n = t({
    x: e.left,
    y: e.top
  });
  let r = t({
    x: e.right,
    y: e.bottom
  });
  return {
    top: n.y,
    left: n.x,
    bottom: r.y,
    right: r.x
  };
}
function lr(e) {
  return e === undefined || e === 1;
}
function ur({
  scale: e,
  scaleX: t,
  scaleY: n
}) {
  return !lr(e) || !lr(t) || !lr(n);
}
function dr(e) {
  return ur(e) || fr(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function fr(e) {
  return pr(e.x) || pr(e.y);
}
function pr(e) {
  return e && e !== `0%`;
}
function mr(e, t, n) {
  return n + t * (e - n);
}
function hr(e, t, n, r, i) {
  if (i !== undefined) {
    e = mr(e, i, r);
  }
  return mr(e, n, r) + t;
}
function gr(e, t = 0, n = 1, r, i) {
  e.min = hr(e.min, t, n, r, i);
  e.max = hr(e.max, t, n, r, i);
}
function _r(e, {
  x: t,
  y: n
}) {
  gr(e.x, t.translate, t.scale, t.originPoint);
  gr(e.y, n.translate, n.scale, n.originPoint);
}
function vr(e, t, n, r = false) {
  let i = n.length;
  if (!i) {
    return;
  }
  t.x = t.y = 1;
  let a;
  let o;
  for (let s = 0; s < i; s++) {
    a = n[s];
    o = a.projectionDelta;
    let {
      visualElement: i
    } = a.options;
    if (!i || !i.props.style || i.props.style.display !== `contents`) {
      if (r && a.options.layoutScroll && a.scroll && a !== a.root) {
        O(e.x, -a.scroll.offset.x);
        O(e.y, -a.scroll.offset.y);
      }
      if (o) {
        t.x *= o.x.scale;
        t.y *= o.y.scale;
        _r(e, o);
      }
      if (r && dr(a.latestValues)) {
        xr(e, a.latestValues, a.layout?.layoutBox);
      }
    }
  }
  if (t.x < ld && t.x > cd) {
    t.x = 1;
  }
  if (t.y < ld && t.y > cd) {
    t.y = 1;
  }
}
function O(e, t) {
  e.min += t;
  e.max += t;
}
function yr(e, t, n, r, i = 0.5) {
  gr(e, t, n, J(e.min, e.max, i), r);
}
function br(e, t) {
  if (typeof e == `string`) {
    return parseFloat(e) / 100 * (t.max - t.min);
  } else {
    return e;
  }
}
function xr(e, t, n) {
  let r = n ?? e;
  yr(e.x, br(t.x, r.x), t.scaleX, t.scale, t.originX);
  yr(e.y, br(t.y, r.y), t.scaleY, t.scale, t.originY);
}
function Sr(e, t) {
  return or(cr(e.getBoundingClientRect(), t));
}
function Cr(e, t, n) {
  let r = Sr(e, n);
  let {
    scroll: i
  } = t;
  if (i) {
    O(r.x, i.offset.x);
    O(r.y, i.offset.y);
  }
  return r;
}
function wr(e, t, n) {
  let r = ``;
  let i = true;
  for (let a = 0; a < dd; a++) {
    let o = yl[a];
    let s = e[o];
    if (s === undefined) {
      continue;
    }
    let c = true;
    if (typeof s == `number`) {
      c = s === +!!o.startsWith(`scale`);
    } else {
      let e = parseFloat(s);
      c = o.startsWith(`scale`) ? e === 1 : e === 0;
    }
    if (!c || n) {
      let e = Ou(s, _u[o]);
      if (!c) {
        i = false;
        let t = ud[o] || o;
        r += `${t}(${e}) `;
      }
      if (n) {
        t[o] = e;
      }
    }
  }
  let a = e.pathRotation;
  if (a) {
    i = false;
    r += `rotate(${Ou(a, _u.pathRotation)}) `;
  }
  r = r.trim();
  if (n) {
    r = n(t, i ? `` : r);
  } else if (i) {
    r = `none`;
  }
  return r;
}
function Tr(e, t, n) {
  let {
    style: r,
    vars: i,
    transformOrigin: a
  } = e;
  let o = false;
  let s = false;
  for (let e in t) {
    let n = t[e];
    if (bl.has(e)) {
      o = true;
      continue;
    } else if (hc(e)) {
      i[e] = n;
      continue;
    } else {
      let t = Ou(n, _u[e]);
      if (e.startsWith(`origin`)) {
        s = true;
        a[e] = t;
      } else {
        r[e] = t;
      }
    }
  }
  if (!t.transform) {
    if (o || n) {
      r.transform = wr(t, e.transform, n);
    } else {
      r.transform &&= `none`;
    }
  }
  if (s) {
    let {
      originX: e = `50%`,
      originY: t = `50%`,
      originZ: n = 0
    } = a;
    r.transformOrigin = `${e} ${t} ${n}`;
  }
}
function Er(e, {
  style: t,
  vars: n
}, r, i) {
  let a = e.style;
  let o;
  for (o in t) {
    a[o] = t[o];
  }
  i?.applyProjectionStyles(a, r);
  for (o in n) {
    a.setProperty(o, n[o]);
  }
}
function Dr(e, t) {
  if (t.max === t.min) {
    return 0;
  } else {
    return e / (t.max - t.min) * 100;
  }
}
function Or(e) {
  for (let t in e) {
    md[t] = e[t];
    if (hc(t)) {
      md[t].isCSSVariable = true;
    }
  }
}
function kr(e, {
  layout: t,
  layoutId: n
}) {
  return bl.has(e) || e.startsWith(`origin`) || (t || n !== undefined) && (!!md[e] || e === `opacity`);
}
function Ar(e, t, n) {
  let r = e.style;
  let i = t?.style;
  let a = {};
  if (!r) {
    return a;
  }
  for (let t in r) {
    if (X(r[t]) || i && X(i[t]) || kr(t, e) || n?.getValue(t)?.liveStyle !== undefined) {
      a[t] = r[t];
    }
  }
  return a;
}
function jr(e) {
  return f.getComputedStyle(e);
}
function Mr(e, t) {
  return e in t;
}
function Nr(e, t, n = 1, r = 0, i = true) {
  e.pathLength = 1;
  let a = i ? _d : vd;
  e[a.offset] = `${-r}`;
  e[a.array] = `${t} ${n}`;
}
function Pr(e, {
  attrX: t,
  attrY: n,
  attrScale: r,
  pathLength: i,
  pathSpacing: a = 1,
  pathOffset: o = 0,
  ...s
}, c, l, u) {
  Tr(e, s, l);
  if (c) {
    if (e.style.viewBox) {
      e.attrs.viewBox = e.style.viewBox;
    }
    return;
  }
  e.attrs = e.style;
  e.style = {};
  let {
    attrs: d,
    style: f
  } = e;
  if (d.transform) {
    f.transform = d.transform;
    delete d.transform;
  }
  if (f.transform || d.transformOrigin) {
    f.transformOrigin = d.transformOrigin ?? `50% 50%`;
    delete d.transformOrigin;
  }
  if (f.transform) {
    f.transformBox = u?.transformBox ?? `fill-box`;
    delete d.transformBox;
  }
  for (let e of yd) {
    if (d[e] !== undefined) {
      f[e] = d[e];
      delete d[e];
    }
  }
  if (t !== undefined) {
    d.x = t;
  }
  if (n !== undefined) {
    d.y = n;
  }
  if (r !== undefined) {
    d.scale = r;
  }
  if (i !== undefined) {
    Nr(d, i, a, o, false);
  }
}
function Fr(e, t, n, r) {
  Er(e, t, undefined, r);
  for (let n in t.attrs) {
    e.setAttribute(bd.has(n) ? n : un(n), t.attrs[n]);
  }
}
function Ir(e, t, n) {
  let r = Ar(e, t, n);
  for (let n in e) {
    if (X(e[n]) || X(t[n])) {
      let t = yl.indexOf(n) === -1 ? n : `attr${n.charAt(0).toUpperCase()}${n.substring(1)}`;
      r[t] = e[n];
    }
  }
  return r;
}
function Lr(e) {
  if (!e) {
    return;
  }
  if (!e.isControllingVariants) {
    let t = e.parent && Lr(e.parent) || {};
    if (e.props.initial !== undefined) {
      t.initial = e.props.initial;
    }
    return t;
  }
  let t = {};
  for (let n = 0; n < Cd; n++) {
    let r = $u[n];
    let i = e.props[r];
    if ($n(i) || i === false) {
      t[r] = i;
    }
  }
  return t;
}
function Rr(e, t) {
  if (!Array.isArray(t)) {
    return false;
  }
  let n = t.length;
  if (n !== e.length) {
    return false;
  }
  for (let r = 0; r < n; r++) {
    if (t[r] !== e[r]) {
      return false;
    }
  }
  return true;
}
function zr(e) {
  return t => Promise.all(t.map(({
    animation: t,
    options: n
  }) => gn(e, t, n)));
}
function Br(e) {
  let t = zr(e);
  let n = Ur();
  let r = true;
  let i = false;
  let a = t => (n, r) => {
    let i = rn(e, r, t === `exit` ? e.presenceContext?.custom : undefined);
    if (i) {
      let {
        transition: e,
        transitionEnd: t,
        ...r
      } = i;
      n = {
        ...n,
        ...r,
        ...t
      };
    }
    return n;
  };
  function o(n) {
    t = n(e);
  }
  function s(o) {
    let {
      props: s
    } = e;
    let c = Lr(e.parent) || {};
    let l = [];
    let u = new Set();
    let d = {};
    let f = Infinity;
    for (let t = 0; t < Td; t++) {
      let p = wd[t];
      let m = n[p];
      let h = s[p] === undefined ? c[p] : s[p];
      let g = $n(h);
      let _ = p === o ? m.isActive : null;
      if (_ === false) {
        f = t;
      }
      let v = h === c[p] && h !== s[p] && g;
      if (v && (r || i) && e.manuallyAnimateOnMount) {
        v = false;
      }
      m.protectedKeys = {
        ...d
      };
      if (!m.isActive && _ === null || !h && !m.prevProp || Qn(h) || typeof h == `boolean`) {
        continue;
      }
      if (p === `exit` && m.isActive && _ !== true) {
        if (m.prevResolvedValues) {
          d = {
            ...d,
            ...m.prevResolvedValues
          };
        }
        continue;
      }
      let y = Vr(m.prevProp, h);
      let b = y || p === o && m.isActive && !v && g || t > f && g;
      let x = false;
      let S = Array.isArray(h) ? h : [h];
      let C = S.reduce(a(p), {});
      if (_ === false) {
        C = {};
      }
      let {
        prevResolvedValues: w = {}
      } = m;
      let ee = {
        ...w,
        ...C
      };
      let T = t => {
        b = true;
        if (u.has(t)) {
          x = true;
          u.delete(t);
        }
        m.needsAnimating[t] = true;
        let n = e.getValue(t);
        if (n) {
          n.liveStyle = false;
        }
      };
      for (let e in ee) {
        let t = C[e];
        let n = w[e];
        if (d.hasOwnProperty(e)) {
          continue;
        }
        let r = false;
        r = lu(t) && lu(n) ? !Rr(t, n) || y : t !== n;
        if (r) {
          if (t == null) {
            u.add(e);
          } else {
            T(e);
          }
        } else if (t !== undefined && u.has(e)) {
          T(e);
        } else {
          m.protectedKeys[e] = true;
        }
      }
      m.prevProp = h;
      m.prevResolvedValues = C;
      if (m.isActive) {
        d = {
          ...d,
          ...C
        };
      }
      if ((r || i) && e.blockInitialAnimation) {
        b = false;
      }
      let te = v && y;
      if (b && (!te || x)) {
        l.push(...S.map(t => {
          let n = {
            type: p
          };
          if (typeof t == `string` && (r || i) && !te && e.manuallyAnimateOnMount && e.parent) {
            let {
              parent: r
            } = e;
            let i = rn(r, t);
            if (r.enteringChildren && i) {
              let {
                delayChildren: t
              } = i.transition || {};
              n.delay = Yt(r.enteringChildren, e, t);
            }
          }
          return {
            animation: t,
            options: n
          };
        }));
      }
    }
    if (u.size) {
      let t = {};
      if (typeof s.initial != `boolean`) {
        let n = rn(e, Array.isArray(s.initial) ? s.initial[0] : s.initial);
        if (n && n.transition) {
          t.transition = n.transition;
        }
      }
      u.forEach(n => {
        let r = e.getBaseTarget(n);
        let i = e.getValue(n);
        if (i) {
          i.liveStyle = true;
        }
        t[n] = r ?? null;
      });
      l.push({
        animation: t
      });
    }
    let p = !!l.length;
    if (r && (s.initial === false || s.initial === s.animate) && !e.manuallyAnimateOnMount) {
      p = false;
    }
    r = false;
    i = false;
    if (p) {
      return t(l);
    } else {
      return Promise.resolve();
    }
  }
  function c(t, r) {
    if (n[t].isActive === r) {
      return Promise.resolve();
    }
    e.variantChildren?.forEach(e => e.animationState?.setActive(t, r));
    n[t].isActive = r;
    let i = s(t);
    for (let e in n) {
      n[e].protectedKeys = {};
    }
    return i;
  }
  return {
    animateChanges: s,
    setActive: c,
    setAnimateFunction: o,
    getState: () => n,
    reset: () => {
      n = Ur();
      i = true;
    }
  };
}
function Vr(e, t) {
  if (typeof t == `string`) {
    return t !== e;
  } else if (Array.isArray(t)) {
    return !Rr(t, e);
  } else {
    return false;
  }
}
function Hr(e = false) {
  return {
    isActive: e,
    protectedKeys: {},
    needsAnimating: {},
    prevResolvedValues: {}
  };
}
function Ur() {
  return {
    animate: Hr(true),
    whileInView: Hr(),
    whileHover: Hr(),
    whileTap: Hr(),
    whileDrag: Hr(),
    whileFocus: Hr(),
    exit: Hr()
  };
}
function Wr(e, t) {
  e.min = t.min;
  e.max = t.max;
}
function k(e, t) {
  Wr(e.x, t.x);
  Wr(e.y, t.y);
}
function Gr(e, t) {
  e.translate = t.translate;
  e.scale = t.scale;
  e.originPoint = t.originPoint;
  e.origin = t.origin;
}
function A(e) {
  return e.max - e.min;
}
function Kr(e, t, n) {
  return Math.abs(e - t) <= n;
}
function qr(e, t, n, r = 0.5) {
  e.origin = r;
  e.originPoint = J(t.min, t.max, e.origin);
  e.scale = A(n) / A(t);
  e.translate = J(n.min, n.max, e.origin) - e.originPoint;
  if (e.scale >= Dd && e.scale <= Od || isNaN(e.scale)) {
    e.scale = 1;
  }
  if (e.translate >= Ad && e.translate <= jd || isNaN(e.translate)) {
    e.translate = 0;
  }
}
function Jr(e, t, n, r) {
  qr(e.x, t.x, n.x, r ? r.originX : undefined);
  qr(e.y, t.y, n.y, r ? r.originY : undefined);
}
function Yr(e, t, n, r = 0) {
  e.min = (r ? J(n.min, n.max, r) : n.min) + t.min;
  e.max = e.min + A(t);
}
function Xr(e, t, n, r) {
  Yr(e.x, t.x, n.x, r?.x);
  Yr(e.y, t.y, n.y, r?.y);
}
function Zr(e, t, n, r = 0) {
  let i = r ? J(n.min, n.max, r) : n.min;
  e.min = t.min - i;
  e.max = e.min + A(t);
}
function Qr(e, t, n, r) {
  Zr(e.x, t.x, n.x, r?.x);
  Zr(e.y, t.y, n.y, r?.y);
}
function $r(e, t, n, r, i) {
  e -= t;
  e = mr(e, 1 / n, r);
  if (i !== undefined) {
    e = mr(e, 1 / i, r);
  }
  return e;
}
function ei(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
  if (W.test(t)) {
    t = parseFloat(t);
    t = J(o.min, o.max, t / 100) - o.min;
  }
  if (typeof t != `number`) {
    return;
  }
  let s = J(a.min, a.max, r);
  if (e === a) {
    s -= t;
  }
  e.min = $r(e.min, t, n, s, i);
  e.max = $r(e.max, t, n, s, i);
}
function ti(e, t, [n, r, i], a, o) {
  ei(e, t[n], t[r], t[i], t.scale, a, o);
}
function ni(e, t, n, r) {
  ti(e.x, t, Md, n ? n.x : undefined, r ? r.x : undefined);
  ti(e.y, t, Nd, n ? n.y : undefined, r ? r.y : undefined);
}
function ri(e) {
  return e.translate === 0 && e.scale === 1;
}
function ii(e) {
  return ri(e.x) && ri(e.y);
}
function ai(e, t) {
  return e.min === t.min && e.max === t.max;
}
function oi(e, t) {
  return ai(e.x, t.x) && ai(e.y, t.y);
}
function si(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function ci(e, t) {
  return si(e.x, t.x) && si(e.y, t.y);
}
function li(e) {
  return A(e.x) / A(e.y);
}
function ui(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
function j(e) {
  return [e(`x`), e(`y`)];
}
function di(e, t, n) {
  let r = ``;
  let i = e.x.translate / t.x;
  let a = e.y.translate / t.y;
  let o = n?.z || 0;
  if (i || a || o) {
    r = `translate3d(${i}px, ${a}px, ${o}px) `;
  }
  if (t.x !== 1 || t.y !== 1) {
    r += `scale(${1 / t.x}, ${1 / t.y}) `;
  }
  if (n) {
    let {
      transformPerspective: e,
      rotate: t,
      pathRotation: i,
      rotateX: a,
      rotateY: o,
      skewX: s,
      skewY: c
    } = n;
    if (e) {
      r = `perspective(${e}px) ${r}`;
    }
    if (t) {
      r += `rotate(${t}deg) `;
    }
    if (i) {
      r += `rotate(${i}deg) `;
    }
    if (a) {
      r += `rotateX(${a}deg) `;
    }
    if (o) {
      r += `rotateY(${o}deg) `;
    }
    if (s) {
      r += `skewX(${s}deg) `;
    }
    if (c) {
      r += `skewY(${c}deg) `;
    }
  }
  let s = e.x.scale * t.x;
  let c = e.y.scale * t.y;
  if (s !== 1 || c !== 1) {
    r += `scale(${s}, ${c})`;
  }
  return r || `none`;
}
function fi(e, t, n, r, i, a) {
  if (i) {
    e.opacity = J(0, n.opacity ?? 1, Ld(r));
    e.opacityExit = J(t.opacity ?? 1, 0, Rd(r));
  } else if (a) {
    e.opacity = J(t.opacity ?? 1, n.opacity ?? 1, r);
  }
  for (let i = 0; i < Pd; i++) {
    let a = Du[i];
    let o = pi(t, a);
    let s = pi(n, a);
    if (o !== undefined || s !== undefined) {
      o ||= 0;
      s ||= 0;
      if (o === 0 || s === 0 || Id(o) === Id(s)) {
        e[a] = Math.max(J(Fd(o), Fd(s), r), 0);
        if (W.test(s) || W.test(o)) {
          e[a] += `%`;
        }
      } else {
        e[a] = s;
      }
    }
  }
  if (t.rotate || n.rotate) {
    e.rotate = J(t.rotate || 0, n.rotate || 0, r);
  }
}
function pi(e, t) {
  if (e[t] === undefined) {
    return e.borderRadius;
  } else {
    return e[t];
  }
}
function mi(e, t, n) {
  return r => r < e ? 0 : r > t ? 1 : n(Bs(e, t, r));
}
function hi(e, t, n) {
  let r = X(e) ? e : D(e);
  r.start(ou(``, r, t, n));
  return r.animation;
}
function gi(e, t, n, r = {
  passive: true
}) {
  e.addEventListener(t, n, r);
  return () => e.removeEventListener(t, n, r);
}
function _i(e, t) {
  let n = H.now();
  let r = ({
    timestamp: i
  }) => {
    let a = i - n;
    if (a >= t) {
      B(r);
      e(a - t);
    }
  };
  z.setup(r, true);
  return () => B(r);
}
function vi(e) {
  if (X(e)) {
    return e.get();
  } else {
    return e;
  }
}
function yi(e, t, n, r) {
  let {
    latestValues: i
  } = t;
  if (i[e]) {
    n[e] = i[e];
    t.setStaticValue(e, 0);
    if (r) {
      r[e] = 0;
    }
  }
}
function bi(e) {
  e.hasCheckedOptimisedAppear = true;
  if (e.root === e) {
    return;
  }
  let {
    visualElement: t
  } = e.options;
  if (!t) {
    return;
  }
  let n = dn(t);
  if (f.MotionHasOptimisedAnimation(n, `transform`)) {
    let {
      layout: t,
      layoutId: r
    } = e.options;
    f.MotionCancelOptimisedAnimation(n, `transform`, z, !t && !r);
  }
  let {
    parent: r
  } = e;
  if (r && !r.hasCheckedOptimisedAppear) {
    bi(r);
  }
}
function xi({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i
}) {
  return class {
    constructor(e = {}, n = t?.()) {
      this.id = Kd++;
      this.animationId = 0;
      this.animationCommitId = 0;
      this.children = new Set();
      this.options = {};
      this.isTreeAnimating = false;
      this.isAnimationBlocked = false;
      this.isLayoutDirty = false;
      this.isProjectionDirty = false;
      this.isSharedProjectionDirty = false;
      this.isTransformDirty = false;
      this.updateManuallyBlocked = false;
      this.updateBlockedByResize = false;
      this.isUpdating = false;
      this.isSVG = false;
      this.needsReset = false;
      this.shouldResetTransform = false;
      this.hasCheckedOptimisedAppear = false;
      this.treeScale = {
        x: 1,
        y: 1
      };
      this.eventHandlers = new Map();
      this.hasTreeAnimated = false;
      this.layoutVersion = 0;
      this.updateScheduled = false;
      this.scheduleUpdate = () => this.update();
      this.projectionUpdateScheduled = false;
      this.checkUpdateFailed = () => {
        if (this.isUpdating) {
          this.isUpdating = false;
          this.clearAllSnapshots();
        }
      };
      this.updateProjection = () => {
        this.projectionUpdateScheduled = false;
        if (Gu.value) {
          Ud.nodes = Ud.calculatedTargetDeltas = Ud.calculatedProjections = 0;
        }
        this.nodes.forEach(wi);
        this.nodes.forEach(Ni);
        this.nodes.forEach(Pi);
        this.nodes.forEach(Ti);
        if (Gu.addProjectionMetrics) {
          Gu.addProjectionMetrics(Ud);
        }
      };
      this.resolvedRelativeTargetAt = 0;
      this.linkedParentVersion = 0;
      this.hasProjected = false;
      this.isVisible = true;
      this.animationProgress = 0;
      this.sharedNodes = new Map();
      this.latestValues = e;
      this.root = n ? n.root || n : this;
      this.path = n ? [...n.path, n] : [];
      this.parent = n;
      this.depth = n ? n.depth + 1 : 0;
      for (let e = 0; e < this.path.length; e++) {
        this.path[e].shouldResetTransform = true;
      }
      if (this.root === this) {
        this.nodes = new Bd();
      }
    }
    addEventListener(e, t) {
      if (!this.eventHandlers.has(e)) {
        this.eventHandlers.set(e, new Vs());
      }
      return this.eventHandlers.get(e).add(t);
    }
    notifyListeners(e, ...t) {
      let n = this.eventHandlers.get(e);
      if (n) {
        n.notify(...t);
      }
    }
    hasListeners(e) {
      return this.eventHandlers.has(e);
    }
    mount(t) {
      if (this.instance) {
        return;
      }
      this.isSVG = Pn(t) && !Un(t);
      this.instance = t;
      let {
        layoutId: n,
        layout: r,
        visualElement: i
      } = this.options;
      if (i && !i.current) {
        i.mount(t);
      }
      this.root.nodes.add(this);
      if (this.parent) {
        this.parent.children.add(this);
      }
      if (this.root.hasTreeAnimated && (r || n)) {
        this.isLayoutDirty = true;
      }
      if (e) {
        let n;
        let r = 0;
        let i = () => this.root.updateBlockedByResize = false;
        z.read(() => {
          r = f.innerWidth;
        });
        e(t, () => {
          let e = f.innerWidth;
          if (e !== r) {
            r = e;
            this.root.updateBlockedByResize = true;
            if (n) {
              n();
            }
            n = _i(i, 250);
            if (Hd.hasAnimatedSinceResize) {
              Hd.hasAnimatedSinceResize = false;
              this.nodes.forEach(Mi);
            }
          }
        });
      }
      if (n) {
        this.root.registerSharedNode(n, this);
      }
      if (this.options.animate !== false && i && (n || r)) {
        this.addEventListener(`didUpdate`, ({
          delta: e,
          hasLayoutChanged: t,
          hasRelativeLayoutChanged: n,
          layout: r
        }) => {
          if (this.isTreeAnimationBlocked()) {
            this.target = undefined;
            this.relativeTarget = undefined;
            return;
          }
          let a = this.options.transition || i.getDefaultTransition() || qd;
          let {
            onLayoutAnimationStart: o,
            onLayoutAnimationComplete: s
          } = i.getProps();
          let c = !this.targetLayout || !ci(this.targetLayout, r);
          let l = !t && n;
          if (this.options.layoutRoot || this.resumeFrom || l || t && (c || !this.currentAnimation)) {
            if (this.resumeFrom) {
              this.resumingFrom = this.resumeFrom;
              this.resumingFrom.resumingFrom = undefined;
            }
            let t = {
              ...Zt(a, `layout`),
              onPlay: o,
              onComplete: s
            };
            if (i.shouldReduceMotion || this.options.layoutRoot) {
              t.delay = 0;
              t.type = false;
            }
            this.startAnimation(t);
            this.setAnimationOrigin(e, l, t.path);
          } else {
            if (!t) {
              Mi(this);
            }
            if (this.isLead() && this.options.onExitComplete) {
              this.options.onExitComplete();
            }
          }
          this.targetLayout = r;
        });
      }
    }
    unmount() {
      if (this.options.layoutId) {
        this.willUpdate();
      }
      this.root.nodes.remove(this);
      let e = this.getStack();
      if (e) {
        e.remove(this);
      }
      if (this.parent) {
        this.parent.children.delete(this);
      }
      this.instance = undefined;
      this.eventHandlers.clear();
      B(this.updateProjection);
    }
    blockUpdate() {
      this.updateManuallyBlocked = true;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = false;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || this.parent && this.parent.isTreeAnimationBlocked() || false;
    }
    startUpdate() {
      if (!this.isUpdateBlocked()) {
        this.isUpdating = true;
        if (this.nodes) {
          this.nodes.forEach(Fi);
        }
        this.animationId++;
      }
    }
    getTransformTemplate() {
      let {
        visualElement: e
      } = this.options;
      return e && e.getProps().transformTemplate;
    }
    willUpdate(e = true) {
      this.root.hasTreeAnimated = true;
      if (this.root.isUpdateBlocked()) {
        if (this.options.onExitComplete) {
          this.options.onExitComplete();
        }
        return;
      }
      if (f.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear) {
        bi(this);
      }
      if (!this.root.isUpdating) {
        this.root.startUpdate();
      }
      if (this.isLayoutDirty) {
        return;
      }
      this.isLayoutDirty = true;
      for (let e = 0; e < this.path.length; e++) {
        let t = this.path[e];
        t.shouldResetTransform = true;
        if (typeof t.latestValues.x == `string` || typeof t.latestValues.y == `string`) {
          t.isLayoutDirty = true;
        }
        t.updateScroll(`snapshot`);
        if (t.options.layoutRoot) {
          t.willUpdate(false);
        }
      }
      let {
        layoutId: t,
        layout: n
      } = this.options;
      if (t === undefined && !n) {
        return;
      }
      let r = this.getTransformTemplate();
      this.prevTransformTemplateValue = r ? r(this.latestValues, ``) : undefined;
      this.updateSnapshot();
      if (e) {
        this.notifyListeners(`willUpdate`);
      }
    }
    update() {
      this.updateScheduled = false;
      if (this.isUpdateBlocked()) {
        let e = this.updateBlockedByResize;
        this.unblockUpdate();
        this.updateBlockedByResize = false;
        this.clearAllSnapshots();
        if (e) {
          this.nodes.forEach(Oi);
        }
        this.nodes.forEach(Di);
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(ki);
        return;
      }
      this.animationCommitId = this.animationId;
      if (this.isUpdating) {
        this.isUpdating = false;
        this.nodes.forEach(Ai);
        this.nodes.forEach(ji);
        this.nodes.forEach(Si);
        this.nodes.forEach(Ci);
      } else {
        this.nodes.forEach(ki);
      }
      this.clearAllSnapshots();
      let e = H.now();
      V.delta = P(0, 1000 / 60, e - V.timestamp);
      V.timestamp = e;
      V.isProcessing = true;
      fc.update.process(V);
      fc.preRender.process(V);
      fc.render.process(V);
      V.isProcessing = false;
    }
    didUpdate() {
      if (!this.updateScheduled) {
        this.updateScheduled = true;
        ku.read(this.scheduleUpdate);
      }
    }
    clearAllSnapshots() {
      this.nodes.forEach(Ei);
      this.sharedNodes.forEach(Ii);
    }
    scheduleUpdateProjection() {
      if (!this.projectionUpdateScheduled) {
        this.projectionUpdateScheduled = true;
        z.preRender(this.updateProjection, false, true);
      }
    }
    scheduleCheckAfterUnmount() {
      z.postRender(() => {
        if (this.isLayoutDirty) {
          this.root.didUpdate();
        } else {
          this.root.checkUpdateFailed();
        }
      });
    }
    updateSnapshot() {
      if (!this.snapshot && !!this.instance) {
        this.snapshot = this.measure();
        if (this.snapshot && !A(this.snapshot.measuredBox.x) && !A(this.snapshot.measuredBox.y)) {
          this.snapshot = undefined;
        }
      }
    }
    updateLayout() {
      if (!this.instance || (this.updateScroll(), (!this.options.alwaysMeasureLayout || !this.isLead()) && !this.isLayoutDirty)) {
        return;
      }
      if (this.resumeFrom && !this.resumeFrom.instance) {
        for (let e = 0; e < this.path.length; e++) {
          this.path[e].updateScroll();
        }
      }
      let e = this.layout;
      this.layout = this.measure(false);
      this.layoutVersion++;
      this.layoutCorrected ||= Q();
      this.isLayoutDirty = false;
      this.projectionDelta = undefined;
      this.notifyListeners(`measure`, this.layout.layoutBox);
      let {
        visualElement: t
      } = this.options;
      if (t) {
        t.notify(`LayoutMeasure`, this.layout.layoutBox, e ? e.layoutBox : undefined);
      }
    }
    updateScroll(e = `measure`) {
      let t = !!this.options.layoutScroll && !!this.instance;
      if (this.scroll && this.scroll.animationId === this.root.animationId && this.scroll.phase === e) {
        t = false;
      }
      if (t && this.instance) {
        let t = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: e,
          isRoot: t,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : t
        };
      }
    }
    resetTransform() {
      if (!i) {
        return;
      }
      let e = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout;
      let t = this.projectionDelta && !ii(this.projectionDelta);
      let n = this.getTransformTemplate();
      let r = n ? n(this.latestValues, ``) : undefined;
      let a = r !== this.prevTransformTemplateValue;
      if (e && this.instance && (t || dr(this.latestValues) || a)) {
        i(this.instance, r);
        this.shouldResetTransform = false;
        this.scheduleRender();
      }
    }
    measure(e = true) {
      let t = this.measurePageBox();
      let n = this.removeElementScroll(t);
      if (e) {
        n = this.removeTransform(n);
      }
      Hi(n);
      return {
        animationId: this.root.animationId,
        measuredBox: t,
        layoutBox: n,
        latestValues: {},
        source: this.id
      };
    }
    measurePageBox() {
      let {
        visualElement: e
      } = this.options;
      if (!e) {
        return Q();
      }
      let t = e.measureViewportBox();
      if (!this.scroll?.wasRoot && !this.path.some(Wi)) {
        let {
          scroll: e
        } = this.root;
        if (e) {
          O(t.x, e.offset.x);
          O(t.y, e.offset.y);
        }
      }
      return t;
    }
    removeElementScroll(e) {
      let t = Q();
      k(t, e);
      if (this.scroll?.wasRoot) {
        return t;
      }
      for (let n = 0; n < this.path.length; n++) {
        let r = this.path[n];
        let {
          scroll: i,
          options: a
        } = r;
        if (r !== this.root && i && a.layoutScroll) {
          if (i.wasRoot) {
            k(t, e);
          }
          O(t.x, i.offset.x);
          O(t.y, i.offset.y);
        }
      }
      return t;
    }
    applyTransform(e, t = false, n) {
      let r = n || Q();
      k(r, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        if (!t && n.options.layoutScroll && n.scroll && n !== n.root) {
          O(r.x, -n.scroll.offset.x);
          O(r.y, -n.scroll.offset.y);
        }
        if (dr(n.latestValues)) {
          xr(r, n.latestValues, n.layout?.layoutBox);
        }
      }
      if (dr(this.latestValues)) {
        xr(r, this.latestValues, this.layout?.layoutBox);
      }
      return r;
    }
    removeTransform(e) {
      let t = Q();
      k(t, e);
      for (let e = 0; e < this.path.length; e++) {
        let n = this.path[e];
        if (!dr(n.latestValues)) {
          continue;
        }
        let r;
        if (n.instance) {
          if (ur(n.latestValues)) {
            n.updateSnapshot();
          }
          r = Q();
          k(r, n.measurePageBox());
        }
        ni(t, n.latestValues, n.snapshot?.layoutBox, r);
      }
      if (dr(this.latestValues)) {
        ni(t, this.latestValues);
      }
      return t;
    }
    setTargetDelta(e) {
      this.targetDelta = e;
      this.root.scheduleUpdateProjection();
      this.isProjectionDirty = true;
    }
    setOptions(e) {
      this.options = {
        ...this.options,
        ...e,
        crossfade: e.crossfade === undefined || e.crossfade
      };
    }
    clearMeasurements() {
      this.scroll = undefined;
      this.layout = undefined;
      this.snapshot = undefined;
      this.prevTransformTemplateValue = undefined;
      this.targetDelta = undefined;
      this.target = undefined;
      this.isLayoutDirty = false;
    }
    forceRelativeParentToResolveTarget() {
      if (this.relativeParent && this.relativeParent.resolvedRelativeTargetAt !== V.timestamp) {
        this.relativeParent.resolveTargetDelta(true);
      }
    }
    resolveTargetDelta(e = false) {
      let t = this.getLead();
      this.isProjectionDirty ||= t.isProjectionDirty;
      this.isTransformDirty ||= t.isTransformDirty;
      this.isSharedProjectionDirty ||= t.isSharedProjectionDirty;
      let n = !!this.resumingFrom || this !== t;
      if (!e && (!n || !this.isSharedProjectionDirty) && !this.isProjectionDirty && !this.parent?.isProjectionDirty && !this.attemptToResolveRelativeTarget && !this.root.updateBlockedByResize) {
        return;
      }
      let {
        layout: r,
        layoutId: i
      } = this.options;
      if (!this.layout || !r && !i) {
        return;
      }
      this.resolvedRelativeTargetAt = V.timestamp;
      let a = this.getClosestProjectingParent();
      if (a && this.linkedParentVersion !== a.layoutVersion && !a.options.layoutRoot) {
        this.removeRelativeTarget();
      }
      if (!this.targetDelta && !this.relativeTarget) {
        if (this.options.layoutAnchor !== false && a && a.layout) {
          this.createRelativeTarget(a, this.layout.layoutBox, a.layout.layoutBox);
        } else {
          this.removeRelativeTarget();
        }
      }
      if (!!this.relativeTarget || !!this.targetDelta) {
        if (!this.target) {
          this.target = Q();
          this.targetWithTransforms = Q();
        }
        if (this.relativeTarget && this.relativeTargetOrigin && this.relativeParent && this.relativeParent.target) {
          this.forceRelativeParentToResolveTarget();
          Xr(this.target, this.relativeTarget, this.relativeParent.target, this.options.layoutAnchor || undefined);
        } else if (this.targetDelta) {
          if (this.resumingFrom) {
            this.applyTransform(this.layout.layoutBox, false, this.target);
          } else {
            k(this.target, this.layout.layoutBox);
          }
          _r(this.target, this.targetDelta);
        } else {
          k(this.target, this.layout.layoutBox);
        }
        if (this.attemptToResolveRelativeTarget) {
          this.attemptToResolveRelativeTarget = false;
          if (this.options.layoutAnchor !== false && a && !!a.resumingFrom == !!this.resumingFrom && !a.options.layoutScroll && a.target && this.animationProgress !== 1) {
            this.createRelativeTarget(a, this.target, a.target);
          } else {
            this.relativeParent = this.relativeTarget = undefined;
          }
        }
        if (Gu.value) {
          Ud.calculatedTargetDeltas++;
        }
      }
    }
    getClosestProjectingParent() {
      if (!!this.parent && !ur(this.parent.latestValues) && !fr(this.parent.latestValues)) {
        if (this.parent.isProjecting()) {
          return this.parent;
        } else {
          return this.parent.getClosestProjectingParent();
        }
      }
    }
    isProjecting() {
      return (!!this.relativeTarget || !!this.targetDelta || !!this.options.layoutRoot) && !!this.layout;
    }
    createRelativeTarget(e, t, n) {
      this.relativeParent = e;
      this.linkedParentVersion = e.layoutVersion;
      this.forceRelativeParentToResolveTarget();
      this.relativeTarget = Q();
      this.relativeTargetOrigin = Q();
      Qr(this.relativeTargetOrigin, t, n, this.options.layoutAnchor || undefined);
      k(this.relativeTarget, this.relativeTargetOrigin);
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = undefined;
    }
    calcProjection() {
      let e = this.getLead();
      let t = !!this.resumingFrom || this !== e;
      let n = true;
      if (this.isProjectionDirty || this.parent?.isProjectionDirty) {
        n = false;
      }
      if (t && (this.isSharedProjectionDirty || this.isTransformDirty)) {
        n = false;
      }
      if (this.resolvedRelativeTargetAt === V.timestamp) {
        n = false;
      }
      if (n) {
        return;
      }
      let {
        layout: r,
        layoutId: i
      } = this.options;
      this.isTreeAnimating = !!this.parent && !!this.parent.isTreeAnimating || !!this.currentAnimation || !!this.pendingAnimation;
      if (!this.isTreeAnimating) {
        this.targetDelta = this.relativeTarget = undefined;
      }
      if (!this.layout || !r && !i) {
        return;
      }
      k(this.layoutCorrected, this.layout.layoutBox);
      let a = this.treeScale.x;
      let o = this.treeScale.y;
      vr(this.layoutCorrected, this.treeScale, this.path, t);
      if (e.layout && !e.target && (this.treeScale.x !== 1 || this.treeScale.y !== 1)) {
        e.target = e.layout.layoutBox;
        e.targetWithTransforms = Q();
      }
      let {
        target: s
      } = e;
      if (!s) {
        if (this.prevProjectionDelta) {
          this.createProjectionDeltas();
          this.scheduleRender();
        }
        return;
      }
      if (!this.projectionDelta || !this.prevProjectionDelta) {
        this.createProjectionDeltas();
      } else {
        Gr(this.prevProjectionDelta.x, this.projectionDelta.x);
        Gr(this.prevProjectionDelta.y, this.projectionDelta.y);
      }
      Jr(this.projectionDelta, this.layoutCorrected, s, this.latestValues);
      if (this.treeScale.x !== a || this.treeScale.y !== o || !ui(this.projectionDelta.x, this.prevProjectionDelta.x) || !ui(this.projectionDelta.y, this.prevProjectionDelta.y)) {
        this.hasProjected = true;
        this.scheduleRender();
        this.notifyListeners(`projectionUpdate`, s);
      }
      if (Gu.value) {
        Ud.calculatedProjections++;
      }
    }
    hide() {
      this.isVisible = false;
    }
    show() {
      this.isVisible = true;
    }
    scheduleRender(e = true) {
      this.options.visualElement?.scheduleRender();
      if (e) {
        let e = this.getStack();
        if (e) {
          e.scheduleRender();
        }
      }
      if (this.resumingFrom && !this.resumingFrom.instance) {
        this.resumingFrom = undefined;
      }
    }
    createProjectionDeltas() {
      this.prevProjectionDelta = Yu();
      this.projectionDelta = Yu();
      this.projectionDeltaWithTransform = Yu();
    }
    setAnimationOrigin(e, t = false, n) {
      let r = this.snapshot;
      let i = r ? r.latestValues : {};
      let a = {
        ...this.latestValues
      };
      let o = Yu();
      if (!this.relativeParent || !this.relativeParent.options.layoutRoot) {
        this.relativeTarget = this.relativeTargetOrigin = undefined;
      }
      this.attemptToResolveRelativeTarget = !t;
      let s = Q();
      let c = (r ? r.source : undefined) !== (this.layout ? this.layout.source : undefined);
      let l = this.getStack();
      let u = !l || l.members.length <= 1;
      let d = !!c && !u && this.options.crossfade === true && !this.path.some(Bi);
      this.animationProgress = 0;
      let f;
      let p = n?.interpolateProjection(e);
      this.mixTargetDelta = t => {
        let n = t / 1000;
        let r = p?.(n);
        if (r) {
          o.x.translate = r.x;
          o.x.scale = J(e.x.scale, 1, n);
          o.x.origin = e.x.origin;
          o.x.originPoint = e.x.originPoint;
          o.y.translate = r.y;
          o.y.scale = J(e.y.scale, 1, n);
          o.y.origin = e.y.origin;
          o.y.originPoint = e.y.originPoint;
        } else {
          Li(o.x, e.x, n);
          Li(o.y, e.y, n);
        }
        this.setTargetDelta(o);
        if (this.relativeTarget && this.relativeTargetOrigin && this.layout && this.relativeParent && this.relativeParent.layout) {
          Qr(s, this.layout.layoutBox, this.relativeParent.layout.layoutBox, this.options.layoutAnchor || undefined);
          zi(this.relativeTarget, this.relativeTargetOrigin, s, n);
          if (f && oi(this.relativeTarget, f)) {
            this.isProjectionDirty = false;
          }
          f ||= Q();
          k(f, this.relativeTarget);
        }
        if (c) {
          this.animationValues = a;
          fi(a, i, this.latestValues, n, d, u);
        }
        if (r && r.rotate !== undefined) {
          this.animationValues ||= a;
          this.animationValues.pathRotation = r.rotate;
        }
        this.root.scheduleUpdateProjection();
        this.scheduleRender();
        this.animationProgress = n;
      };
      this.mixTargetDelta(this.options.layoutRoot ? 1000 : 0);
    }
    startAnimation(e) {
      this.notifyListeners(`animationStart`);
      this.currentAnimation?.stop();
      this.resumingFrom?.currentAnimation?.stop();
      this.pendingAnimation &&= (B(this.pendingAnimation), undefined);
      this.pendingAnimation = z.update(() => {
        Hd.hasAnimatedSinceResize = true;
        this.motionValue ||= D(0);
        this.motionValue.jump(0, false);
        this.currentAnimation = hi(this.motionValue, [0, 1000], {
          ...e,
          velocity: 0,
          isSync: true,
          onUpdate: t => {
            this.mixTargetDelta(t);
            if (e.onUpdate) {
              e.onUpdate(t);
            }
          },
          onComplete: () => {
            if (e.onComplete) {
              e.onComplete();
            }
            this.completeAnimation();
          }
        });
        if (this.resumingFrom) {
          this.resumingFrom.currentAnimation = this.currentAnimation;
        }
        this.pendingAnimation = undefined;
      });
    }
    completeAnimation() {
      if (this.resumingFrom) {
        this.resumingFrom.currentAnimation = undefined;
        this.resumingFrom.preserveOpacity = undefined;
      }
      let e = this.getStack();
      if (e) {
        e.exitAnimationComplete();
      }
      this.resumingFrom = this.currentAnimation = this.animationValues = undefined;
      this.notifyListeners(`animationComplete`);
    }
    finishAnimation() {
      if (this.currentAnimation) {
        if (this.mixTargetDelta) {
          this.mixTargetDelta(Gd);
        }
        this.currentAnimation.stop();
      }
      this.completeAnimation();
    }
    applyTransformsToTarget() {
      let e = this.getLead();
      let {
        targetWithTransforms: t,
        target: n,
        layout: r,
        latestValues: i
      } = e;
      if (!!t && !!n && !!r) {
        if (this !== e && this.layout && r && Ui(this.options.animationType, this.layout.layoutBox, r.layoutBox)) {
          n = this.target || Q();
          let t = A(this.layout.layoutBox.x);
          n.x.min = e.target.x.min;
          n.x.max = n.x.min + t;
          let r = A(this.layout.layoutBox.y);
          n.y.min = e.target.y.min;
          n.y.max = n.y.min + r;
        }
        k(t, n);
        xr(t, i);
        Jr(this.projectionDeltaWithTransform, this.layoutCorrected, t, i);
      }
    }
    registerSharedNode(e, t) {
      if (!this.sharedNodes.has(e)) {
        this.sharedNodes.set(e, new Vd());
      }
      this.sharedNodes.get(e).add(t);
      let n = t.options.initialPromotionConfig;
      t.promote({
        transition: n ? n.transition : undefined,
        preserveFollowOpacity: n && n.shouldPreserveFollowOpacity ? n.shouldPreserveFollowOpacity(t) : undefined
      });
    }
    isLead() {
      let e = this.getStack();
      return !e || e.lead === this;
    }
    getLead() {
      let {
        layoutId: e
      } = this.options;
      return e && this.getStack()?.lead || this;
    }
    getPrevLead() {
      let {
        layoutId: e
      } = this.options;
      if (e) {
        return this.getStack()?.prevLead;
      } else {
        return undefined;
      }
    }
    getStack() {
      let {
        layoutId: e
      } = this.options;
      if (e) {
        return this.root.sharedNodes.get(e);
      }
    }
    promote({
      needsReset: e,
      transition: t,
      preserveFollowOpacity: n
    } = {}) {
      let r = this.getStack();
      if (r) {
        r.promote(this, n);
      }
      if (e) {
        this.projectionDelta = undefined;
        this.needsReset = true;
      }
      if (t) {
        this.setOptions({
          transition: t
        });
      }
    }
    relegate() {
      let e = this.getStack();
      if (e) {
        return e.relegate(this);
      } else {
        return false;
      }
    }
    resetSkewAndRotation() {
      let {
        visualElement: e
      } = this.options;
      if (!e) {
        return;
      }
      let t = false;
      let {
        latestValues: n
      } = e;
      if (n.z || n.rotate || n.rotateX || n.rotateY || n.rotateZ || n.skewX || n.skewY) {
        t = true;
      }
      if (!t) {
        return;
      }
      let r = {};
      if (n.z) {
        yi(`z`, e, r, this.animationValues);
      }
      for (let t = 0; t < Wd.length; t++) {
        yi(`rotate${Wd[t]}`, e, r, this.animationValues);
        yi(`skew${Wd[t]}`, e, r, this.animationValues);
      }
      e.render();
      for (let t in r) {
        e.setStaticValue(t, r[t]);
        if (this.animationValues) {
          this.animationValues[t] = r[t];
        }
      }
      e.scheduleRender();
    }
    applyProjectionStyles(e, t) {
      if (!this.instance || this.isSVG) {
        return;
      }
      if (!this.isVisible) {
        e.visibility = `hidden`;
        return;
      }
      let n = this.getTransformTemplate();
      if (this.needsReset) {
        this.needsReset = false;
        e.visibility = ``;
        e.opacity = ``;
        e.pointerEvents = vi(t?.pointerEvents) || ``;
        e.transform = n ? n(this.latestValues, ``) : `none`;
        return;
      }
      let r = this.getLead();
      if (!this.projectionDelta || !this.layout || !r.target) {
        if (this.options.layoutId) {
          e.opacity = this.latestValues.opacity === undefined ? 1 : this.latestValues.opacity;
          e.pointerEvents = vi(t?.pointerEvents) || ``;
        }
        if (this.hasProjected && !dr(this.latestValues)) {
          e.transform = n ? n({}, ``) : `none`;
          this.hasProjected = false;
        }
        return;
      }
      e.visibility = ``;
      let i = r.animationValues || r.latestValues;
      this.applyTransformsToTarget();
      let a = di(this.projectionDeltaWithTransform, this.treeScale, i);
      if (n) {
        a = n(i, a);
      }
      e.transform = a;
      let {
        x: o,
        y: s
      } = this.projectionDelta;
      e.transformOrigin = `${o.origin * 100}% ${s.origin * 100}% 0`;
      if (r.animationValues) {
        e.opacity = r === this ? i.opacity ?? this.latestValues.opacity ?? 1 : this.preserveOpacity ? this.latestValues.opacity : i.opacityExit;
      } else {
        e.opacity = r === this ? i.opacity === undefined ? `` : i.opacity : i.opacityExit === undefined ? 0 : i.opacityExit;
      }
      for (let t in md) {
        if (i[t] === undefined) {
          continue;
        }
        let {
          correct: n,
          applyTo: o,
          isCSSVariable: s
        } = md[t];
        let c = a === `none` ? i[t] : n(i[t], r);
        if (o) {
          let t = o.length;
          for (let n = 0; n < t; n++) {
            e[o[n]] = c;
          }
        } else if (s) {
          this.options.visualElement.renderState.vars[t] = c;
        } else {
          e[t] = c;
        }
      }
      if (this.options.layoutId) {
        e.pointerEvents = r === this ? vi(t?.pointerEvents) || `` : `none`;
      }
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = undefined;
    }
    resetTree() {
      this.root.nodes.forEach(e => e.currentAnimation?.stop());
      this.root.nodes.forEach(Di);
      this.root.sharedNodes.clear();
    }
  };
}
function Si(e) {
  e.updateLayout();
}
function Ci(e) {
  let t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners(`didUpdate`)) {
    let {
      layoutBox: n,
      measuredBox: r
    } = e.layout;
    let {
      animationType: i
    } = e.options;
    let a = t.source !== e.layout.source;
    if (i === `size`) {
      j(e => {
        let r = a ? t.measuredBox[e] : t.layoutBox[e];
        let i = A(r);
        r.min = n[e].min;
        r.max = r.min + i;
      });
    } else if (i === `x` || i === `y`) {
      let e = i === `x` ? `y` : `x`;
      Wr(a ? t.measuredBox[e] : t.layoutBox[e], n[e]);
    } else if (Ui(i, t.layoutBox, n)) {
      j(r => {
        let i = a ? t.measuredBox[r] : t.layoutBox[r];
        let o = A(n[r]);
        i.max = i.min + o;
        if (e.relativeTarget && !e.currentAnimation) {
          e.isProjectionDirty = true;
          e.relativeTarget[r].max = e.relativeTarget[r].min + o;
        }
      });
    }
    let o = Yu();
    Jr(o, n, t.layoutBox);
    let s = Yu();
    if (a) {
      Jr(s, e.applyTransform(r, true), t.measuredBox);
    } else {
      Jr(s, n, t.layoutBox);
    }
    let c = !ii(o);
    let l = false;
    if (!e.resumeFrom) {
      let r = e.getClosestProjectingParent();
      if (r && !r.resumeFrom) {
        let {
          snapshot: i,
          layout: a
        } = r;
        if (i && a) {
          let o = e.options.layoutAnchor || undefined;
          let s = Q();
          Qr(s, t.layoutBox, i.layoutBox, o);
          let c = Q();
          Qr(c, n, a.layoutBox, o);
          if (!ci(s, c)) {
            l = true;
          }
          if (r.options.layoutRoot) {
            e.relativeTarget = c;
            e.relativeTargetOrigin = s;
            e.relativeParent = r;
          }
        }
      }
    }
    e.notifyListeners(`didUpdate`, {
      layout: n,
      snapshot: t,
      delta: s,
      layoutDelta: o,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: l
    });
  } else if (e.isLead()) {
    let {
      onExitComplete: t
    } = e.options;
    if (t) {
      t();
    }
  }
  e.options.transition = undefined;
}
function wi(e) {
  if (Gu.value) {
    Ud.nodes++;
  }
  if (e.parent) {
    if (!e.isProjecting()) {
      e.isProjectionDirty = e.parent.isProjectionDirty;
    }
    e.isSharedProjectionDirty ||= !!e.isProjectionDirty || !!e.parent.isProjectionDirty || !!e.parent.isSharedProjectionDirty;
    e.isTransformDirty ||= e.parent.isTransformDirty;
  }
}
function Ti(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = false;
}
function Ei(e) {
  e.clearSnapshot();
}
function Di(e) {
  e.clearMeasurements();
}
function Oi(e) {
  e.isLayoutDirty = true;
  e.updateLayout();
}
function ki(e) {
  e.isLayoutDirty = false;
}
function Ai(e) {
  if (e.isAnimationBlocked && e.layout && !e.isLayoutDirty) {
    e.snapshot = e.layout;
    e.isLayoutDirty = true;
  }
}
function ji(e) {
  let {
    visualElement: t
  } = e.options;
  if (t && t.getProps().onBeforeLayoutMeasure) {
    t.notify(`BeforeLayoutMeasure`);
  }
  e.resetTransform();
}
function Mi(e) {
  e.finishAnimation();
  e.targetDelta = e.relativeTarget = e.target = undefined;
  e.isProjectionDirty = true;
}
function Ni(e) {
  e.resolveTargetDelta();
}
function Pi(e) {
  e.calcProjection();
}
function Fi(e) {
  e.resetSkewAndRotation();
}
function Ii(e) {
  e.removeLeadSnapshot();
}
function Li(e, t, n) {
  e.translate = J(t.translate, 0, n);
  e.scale = J(t.scale, 1, n);
  e.origin = t.origin;
  e.originPoint = t.originPoint;
}
function Ri(e, t, n, r) {
  e.min = J(t.min, n.min, r);
  e.max = J(t.max, n.max, r);
}
function zi(e, t, n, r) {
  Ri(e.x, t.x, n.x, r);
  Ri(e.y, t.y, n.y, r);
}
function Bi(e) {
  return e.animationValues && e.animationValues.opacityExit !== undefined;
}
function Vi(e) {
  e.min = Yd(e.min);
  e.max = Yd(e.max);
}
function Hi(e) {
  Vi(e.x);
  Vi(e.y);
}
function Ui(e, t, n) {
  return e === `position` || e === `preserve-aspect` && !Kr(li(t), li(n), 0.2);
}
function Wi(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
function Gi() {
  let e = new Set();
  let t = new WeakMap();
  let n = () => e.forEach(Zd);
  return {
    add: r => {
      e.add(r);
      t.set(r, r.addEventListener(`willUpdate`, n));
    },
    remove: r => {
      e.delete(r);
      let i = t.get(r);
      if (i) {
        i();
        t.delete(r);
      }
      n();
    },
    dirty: n
  };
}
function Ki(e, t) {
  if (typeof e == `function`) {
    return e(t);
  }
  if (e != null) {
    e.current = t;
  }
}
function qi(...e) {
  return t => {
    let n = false;
    let r = e.map(e => {
      let r = Ki(e, t);
      if (!n && typeof r == `function`) {
        n = true;
      }
      return r;
    });
    if (n) {
      return () => {
        for (let t = 0; t < r.length; t++) {
          let n = r[t];
          if (typeof n == `function`) {
            n();
          } else {
            Ki(e[t], null);
          }
        }
      };
    }
  };
}
function Ji(...e) {
  return v(qi(...e), e);
}
function Yi({
  children: e,
  isPresent: t,
  anchorX: n,
  anchorY: r,
  root: a,
  pop: o
}) {
  let s = w();
  let c = i(null);
  let l = i({
    width: 0,
    height: 0,
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    direction: `ltr`
  });
  let {
    nonce: d
  } = y($);
  let f = Ji(c, e.props?.ref ?? e?.ref);
  p(() => {
    let {
      width: e,
      height: i,
      top: u,
      left: f,
      right: p,
      bottom: m,
      direction: h
    } = l.current;
    if (t || o === false || !c.current || !e || !i) {
      return;
    }
    let g = h === `rtl`;
    let _ = n === `left` ? g ? `right: ${p}` : `left: ${f}` : g ? `left: ${f}` : `right: ${p}`;
    let v = r === `bottom` ? `bottom: ${m}` : `top: ${u}`;
    c.current.dataset.motionPopId = s;
    let y = document.createElement(`style`);
    if (d) {
      y.nonce = d;
    }
    let b = a ?? document.head;
    b.appendChild(y);
    if (y.sheet) {
      y.sheet.insertRule(`
          [data-motion-pop-id="${s}"] {
            position: absolute !important;
            width: ${e}px !important;
            height: ${i}px !important;
            ${_}px !important;
            ${v}px !important;
          }
        `);
    }
    return () => {
      c.current?.removeAttribute(`data-motion-pop-id`);
      if (b.contains(y)) {
        b.removeChild(y);
      }
    };
  }, [t]);
  return m(ef, {
    isPresent: t,
    childRef: c,
    sizeRef: l,
    pop: o,
    children: o === false ? e : u(e, {
      ref: f
    })
  });
}
function M(e) {
  let t = i(null);
  if (t.current === null) {
    t.current = e();
  }
  return t.current;
}
function Xi() {
  return new Map();
}
function Zi(e = true) {
  let t = y(Fs);
  if (t === null) {
    return [true, null];
  }
  let {
    isPresent: n,
    onExitComplete: r,
    register: i
  } = t;
  let a = w();
  c(() => {
    if (e) {
      return i(a);
    }
  }, [e]);
  let o = v(() => e && r && r(a), [a, r, e]);
  if (!n && r) {
    return [false, o];
  } else {
    return [true];
  }
}
function Qi(e) {
  let t = [];
  ee.forEach(e, e => {
    if (g(e)) {
      t.push(e);
    }
  });
  return t;
}
function $i() {
  let e = i(false);
  N(() => {
    e.current = true;
    return () => {
      e.current = false;
    };
  }, []);
  return e;
}
function ea() {
  let e = $i();
  let [t, n] = d(0);
  let r = v(() => {
    if (e.current) {
      n(t + 1);
    }
  }, [t]);
  return [v(() => z.postRender(r), [r]), t];
}
function ta() {
  if (df) {
    return;
  }
  let e = {};
  for (let t in uf) {
    e[t] = {
      isEnabled: e => uf[t].some(t => !!e[t])
    };
  }
  ir(e);
  df = true;
}
function na() {
  ta();
  return ar();
}
function ra(e) {
  let t = na();
  for (let n in e) {
    t[n] = {
      ...t[n],
      ...e[n]
    };
  }
  ir(t);
}
function ia(e) {
  return e.startsWith(`while`) || e.startsWith(`drag`) && e !== `draggable` || e.startsWith(`layout`) || e.startsWith(`onTap`) || e.startsWith(`onPan`) || e.startsWith(`onLayout`) || ff.has(e);
}
function aa(e) {
  if (typeof e == `function`) {
    pf = t => t.startsWith(`on`) ? !ia(t) : e(t);
  }
}
function oa(e, t, n) {
  let r = {};
  for (let i in e) {
    if ((i !== `values` || typeof e.values != `object`) && !X(e[i])) {
      if (pf(i) || n === true && ia(i) || !t && !ia(i) || e.draggable && i.startsWith(`onDrag`)) {
        r[i] = e[i];
      }
    }
  }
  return r;
}
function sa({
  children: e,
  isValidProp: t,
  ...r
}) {
  if (t) {
    aa(t);
  }
  let i = y($);
  r = {
    ...i,
    ...r
  };
  r.transition = Xt(r.transition, i.transition);
  r.isStatic = M(() => r.isStatic);
  let a = n(() => r, [JSON.stringify(r.transition), r.transformPagePoint, r.reducedMotion, r.skipAnimations]);
  return m($.Provider, {
    value: a,
    children: e
  });
}
function ca({
  scrapeMotionValuesFromProps: e,
  createRenderState: t
}, n, r, i) {
  return {
    latestValues: la(n, r, i, e),
    renderState: t()
  };
}
function la(e, t, n, r) {
  let i = {};
  let a = r(e, {});
  for (let e in a) {
    i[e] = vi(a[e]);
  }
  let {
    initial: o,
    animate: s
  } = e;
  let c = er(e);
  let l = tr(e);
  if (t && l && !c && e.inherit !== false) {
    if (o === undefined) {
      o = t.initial;
    }
    if (s === undefined) {
      s = t.animate;
    }
  }
  let u = n ? n.initial === false : false;
  u ||= o === false;
  let d = u ? s : o;
  if (d && typeof d != `boolean` && !Qn(d)) {
    let t = Array.isArray(d) ? d : [d];
    for (let n = 0; n < t.length; n++) {
      let r = nn(e, t[n]);
      if (r) {
        let {
          transitionEnd: e,
          transition: t,
          ...n
        } = r;
        for (let e in n) {
          let t = n[e];
          if (Array.isArray(t)) {
            let e = u ? t.length - 1 : 0;
            t = t[e];
          }
          if (t !== null) {
            i[e] = t;
          }
        }
        for (let t in e) {
          i[t] = e[t];
        }
      }
    }
  }
  return i;
}
function ua(e, t) {
  if (er(e)) {
    let {
      initial: t,
      animate: n
    } = e;
    return {
      initial: t === false || $n(t) ? t : undefined,
      animate: $n(n) ? n : undefined
    };
  }
  if (e.inherit === false) {
    return {};
  } else {
    return t;
  }
}
function da(e) {
  let {
    initial: t,
    animate: r
  } = ua(e, y(mf));
  return n(() => ({
    initial: t,
    animate: r
  }), [fa(t), fa(r)]);
}
function fa(e) {
  if (Array.isArray(e)) {
    return e.join(` `);
  } else {
    return e;
  }
}
function pa(e, t, n) {
  for (let r in t) {
    if (!X(t[r]) && !kr(r, n)) {
      e[r] = t[r];
    }
  }
}
function ma({
  transformTemplate: e
}, t) {
  return n(() => {
    let n = _f();
    Tr(n, t, e);
    return Object.assign({}, n.vars, n.style);
  }, [t]);
}
function ha(e, t) {
  let n = e.style || {};
  let r = {};
  pa(r, n, e);
  Object.assign(r, ma(e, t));
  return r;
}
function ga(e, t) {
  let n = {};
  let r = ha(e, t);
  if (e.drag && e.dragListener !== false) {
    n.draggable = false;
    r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = `none`;
    r.touchAction = e.drag === true ? `none` : `pan-${e.drag === `x` ? `y` : `x`}`;
  }
  if (e.tabIndex === undefined && (e.onTap || e.onTapStart || e.whileTap)) {
    n.tabIndex = 0;
  }
  n.style = r;
  return n;
}
function _a(e, t, r, i) {
  let a = n(() => {
    let n = vf();
    Pr(n, t, xd(i), e.transformTemplate, e.style);
    return {
      ...n.attrs,
      style: {
        ...n.style
      }
    };
  }, [t]);
  if (e.style) {
    let t = {};
    pa(t, e.style, e);
    a.style = {
      ...t,
      ...a.style
    };
  }
  return a;
}
function va(e) {
  if (typeof e != `string` || e.includes(`-`)) {
    return false;
  } else {
    return !!(yf.indexOf(e) > -1) || !!/[A-Z]/u.test(e);
  }
}
function ya(e, t, r, {
  latestValues: i
}, a, o = false, s) {
  let c = (s ?? va(e) ? _a : ga)(t, i, a, e);
  let u = oa(t, typeof e == `string`, o);
  let d = e === l ? {} : {
    ...u,
    ...c,
    ref: r
  };
  let {
    children: f
  } = t;
  let p = n(() => X(f) ? f.get() : f, [f]);
  return C(e, {
    ...d,
    children: p
  });
}
function ba(e, t, n) {
  let r = i(n);
  p(() => {
    r.current = n;
  });
  let a = i(null);
  return v(n => {
    if (n) {
      e.onMount?.(n);
    }
    if (t) {
      if (n) {
        t.mount(n);
      } else {
        t.unmount();
      }
    }
    let i = r.current;
    if (typeof i == `function`) {
      if (n) {
        let e = i(n);
        if (typeof e == `function`) {
          a.current = e;
        }
      } else if (a.current) {
        a.current();
        a.current = null;
      } else {
        i(n);
      }
    } else if (i) {
      i.current = n;
    }
  }, [t]);
}
function xa(e) {
  return e && typeof e == `object` && Object.prototype.hasOwnProperty.call(e, `current`);
}
function Sa(e, t, n, r, a, o) {
  let {
    visualElement: s
  } = y(mf);
  let l = y(lf);
  let u = y(Fs);
  let d = y($);
  let m = d.reducedMotion;
  let h = d.skipAnimations;
  let g = i(null);
  let _ = i(false);
  r ||= l.renderer;
  if (!g.current && r) {
    g.current = r(e, {
      visualState: t,
      parent: s,
      props: n,
      presenceContext: u,
      blockInitialAnimation: u ? u.initial === false : false,
      reducedMotionConfig: m,
      skipAnimations: h,
      isSVG: o
    });
    if (_.current && g.current) {
      g.current.manuallyAnimateOnMount = true;
    }
  }
  let v = g.current;
  let b = y(gf);
  if (v && !v.projection && a && (v.type === `html` || v.type === `svg`)) {
    Ca(g.current, n, a, b);
  }
  let x = i(false);
  p(() => {
    if (v && x.current) {
      v.update(n, u);
    }
  });
  let S = n[du];
  let C = i(!!S && f !== undefined && !f.MotionHandoffIsComplete?.(S) && f.MotionHasOptimisedAnimation?.(S));
  N(() => {
    _.current = true;
    if (v) {
      x.current = true;
      f.MotionIsMounted = true;
      v.updateFeatures();
      v.scheduleRenderMicrotask();
      if (C.current && v.animationState) {
        v.animationState.animateChanges();
      }
    }
  });
  c(() => {
    if (v) {
      if (!C.current && v.animationState) {
        v.animationState.animateChanges();
      }
      C.current &&= (queueMicrotask(() => {
        f.MotionHandoffMarkAsComplete?.(S);
      }), false);
      v.enteringChildren = undefined;
    }
  });
  return v;
}
function Ca(e, t, n, r) {
  let {
    layoutId: i,
    layout: a,
    drag: o,
    dragConstraints: s,
    layoutScroll: c,
    layoutRoot: l,
    layoutAnchor: u,
    layoutCrossfade: d
  } = t;
  e.projection = new n(e.latestValues, t[`data-framer-portal-id`] ? undefined : wa(e.parent));
  e.projection.setOptions({
    layoutId: i,
    layout: a,
    alwaysMeasureLayout: !!o || s && xa(s),
    visualElement: e,
    animationType: typeof a == `string` ? a : `both`,
    initialPromotionConfig: r,
    crossfade: d,
    layoutScroll: c,
    layoutRoot: l,
    layoutAnchor: u
  });
}
function wa(e) {
  if (e) {
    if (e.options.allowProjection === false) {
      return wa(e.parent);
    } else {
      return e.projection;
    }
  }
}
function Ta(e, {
  forwardMotionProps: t = false,
  type: n
} = {}, r, i) {
  if (r) {
    ra(r);
  }
  let a = n ? n === `svg` : va(e);
  let o = a ? xf : bf;
  function s(n, s) {
    let c;
    let l = {
      ...y($),
      ...n,
      layoutId: Ea(n)
    };
    let {
      isStatic: u
    } = l;
    let d = da(n);
    let p = o(n, u);
    if (!u && f !== undefined) {
      Da(l, r);
      let t = Oa(l);
      c = t.MeasureLayout;
      d.visualElement = Sa(e, p, l, i, t.ProjectionNode, a);
    }
    return b(mf.Provider, {
      value: d,
      children: [c && d.visualElement ? m(c, {
        visualElement: d.visualElement,
        ...l
      }) : null, ya(e, n, ba(p, d.visualElement, s), p, u, t, a)]
    });
  }
  s.displayName = `motion.${typeof e == `string` ? e : `create(${e.displayName ?? e.name ?? ``})`}`;
  let c = _(s);
  c[Sf] = e;
  return c;
}
function Ea({
  layoutId: e
}) {
  let t = y(Ns).id;
  if (t && e !== undefined) {
    return `${t}-${e}`;
  } else {
    return e;
  }
}
function Da(e, t) {
  y(lf).strict;
}
function Oa(e) {
  let {
    drag: t,
    layout: n
  } = na();
  if (!t && !n) {
    return {};
  }
  let r = {
    ...t,
    ...n
  };
  return {
    MeasureLayout: t?.isEnabled(e) || n?.isEnabled(e) ? r.MeasureLayout : undefined,
    ProjectionNode: r.ProjectionNode
  };
}
function ka(e, t) {
  if (typeof Proxy > `u`) {
    return Ta;
  }
  let n = new Map();
  let r = (n, r) => Ta(n, r, e, t);
  return new Proxy((e, t) => r(e, t), {
    get: (i, a) => a === `create` ? r : (n.has(a) || n.set(a, Ta(a, undefined, e, t)), n.get(a))
  });
}
function Aa(e) {
  return {
    point: {
      x: e.pageX,
      y: e.pageY
    }
  };
}
function ja(e, t, n, r) {
  return gi(e, t, Df(n), r);
}
function Ma(e, t) {
  let n = Of(e.x, t.x);
  let r = Of(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
function Na(e, t) {
  if (t) {
    return {
      point: t(e.point)
    };
  } else {
    return e;
  }
}
function Pa(e, t) {
  return {
    x: e.x - t.x,
    y: e.y - t.y
  };
}
function Fa({
  point: e
}, t) {
  return {
    point: e,
    delta: Pa(e, La(t)),
    offset: Pa(e, Ia(t)),
    velocity: Ra(t, 0.1)
  };
}
function Ia(e) {
  return e[0];
}
function La(e) {
  return e[e.length - 1];
}
function Ra(e, t) {
  if (e.length < 2) {
    return {
      x: 0,
      y: 0
    };
  }
  let n = e.length - 1;
  let r = null;
  let i = La(e);
  while (n >= 0 && (r = e[n], !(i.timestamp - r.timestamp > L(t)))) {
    n--;
  }
  if (!r) {
    return {
      x: 0,
      y: 0
    };
  }
  if (r === e[0] && e.length > 2 && i.timestamp - r.timestamp > L(t) * 2) {
    r = e[1];
  }
  let a = R(i.timestamp - r.timestamp);
  if (a === 0) {
    return {
      x: 0,
      y: 0
    };
  }
  let o = {
    x: (i.x - r.x) / a,
    y: (i.y - r.y) / a
  };
  if (o.x === Infinity) {
    o.x = 0;
  }
  if (o.y === Infinity) {
    o.y = 0;
  }
  return o;
}
function za(e, {
  min: t,
  max: n
}, r) {
  if (t !== undefined && e < t) {
    e = r ? J(t, e, r.min) : Math.max(e, t);
  } else if (n !== undefined && e > n) {
    e = r ? J(n, e, r.max) : Math.min(e, n);
  }
  return e;
}
function Ba(e, t, n) {
  return {
    min: t === undefined ? undefined : e.min + t,
    max: n === undefined ? undefined : e.max + n - (e.max - e.min)
  };
}
function Va(e, {
  top: t,
  left: n,
  bottom: r,
  right: i
}) {
  return {
    x: Ba(e.x, n, i),
    y: Ba(e.y, t, r)
  };
}
function Ha(e, t) {
  let n = t.min - e.min;
  let r = t.max - e.max;
  if (t.max - t.min < e.max - e.min) {
    [n, r] = [r, n];
  }
  return {
    min: n,
    max: r
  };
}
function Ua(e, t) {
  return {
    x: Ha(e.x, t.x),
    y: Ha(e.y, t.y)
  };
}
function Wa(e, t) {
  let n = 0.5;
  let r = A(e);
  let i = A(t);
  if (i > r) {
    n = Bs(t.min, t.max - r, e.min);
  } else if (r > i) {
    n = Bs(e.min, e.max - i, t.min);
  }
  return P(0, 1, n);
}
function Ga(e, t) {
  let n = {};
  if (t.min !== undefined) {
    n.min = t.min - e.min;
  }
  if (t.max !== undefined) {
    n.max = t.max - e.min;
  }
  return n;
}
function Ka(e = Nf) {
  if (e === false) {
    e = 0;
  } else if (e === true) {
    e = Nf;
  }
  return {
    x: qa(e, `left`, `right`),
    y: qa(e, `top`, `bottom`)
  };
}
function qa(e, t, n) {
  return {
    min: Ja(e, t),
    max: Ja(e, n)
  };
}
function Ja(e, t) {
  if (typeof e == `number`) {
    return e;
  } else {
    return e[t] || 0;
  }
}
function Ya(e) {
  let t = true;
  return () => {
    if (t) {
      t = false;
      return;
    }
    e();
  };
}
function Xa(e, t, n) {
  let r = Vn(e, Ya(n));
  let i = Vn(t, Ya(n));
  return () => {
    r();
    i();
  };
}
function Za(e, t, n) {
  return (t === true || t === e) && (n === null || n === e);
}
function Qa(e, t = 10) {
  let n = null;
  if (Math.abs(e.y) > t) {
    n = `y`;
  } else if (Math.abs(e.x) > t) {
    n = `x`;
  }
  return n;
}
function $a(e) {
  let [t, n] = Zi();
  let r = y(Ns);
  return m(Bf, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: y(gf),
    isPresent: t,
    safeToRemove: n
  });
}
function eo(e, t, n) {
  let {
    props: r
  } = e;
  if (e.animationState && r.whileHover) {
    e.animationState.setActive(`whileHover`, n === `Start`);
  }
  let i = r[`onHover${n}`];
  if (i) {
    z.postRender(() => i(t, Aa(t)));
  }
}
function to(e, t, n) {
  let {
    props: r
  } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) {
    return;
  }
  if (e.animationState && r.whileTap) {
    e.animationState.setActive(`whileTap`, n === `Start`);
  }
  let i = r[`onTap${n === `End` ? `` : n}`];
  if (i) {
    z.postRender(() => i(t, Aa(t)));
  }
}
function no({
  root: e,
  ...t
}) {
  let n = e || document;
  if (!Kf.has(n)) {
    Kf.set(n, {});
  }
  let r = Kf.get(n);
  let i = JSON.stringify(t);
  r[i] ||= new IntersectionObserver(Jf, {
    root: e,
    ...t
  });
  return r[i];
}
function ro(e, t, n) {
  let r = no(t);
  Gf.set(e, n);
  r.observe(e);
  return () => {
    Gf.delete(e);
    r.unobserve(e);
  };
}
function io({
  viewport: e = {}
}, {
  viewport: t = {}
} = {}) {
  return n => e[n] !== t[n];
}
function ao(e, t, n) {
  p(() => e.on(t, n), [e, t, n]);
}
function oo(e, t, n, r) {
  let i = n[t];
  let {
    length: a,
    position: o
  } = ip[t];
  let s = i.current;
  let c = n.time;
  i.current = Math.abs(e[`scroll${o}`]);
  i.scrollLength = e[`scroll${a}`] - e[`client${a}`];
  i.offset.length = 0;
  i.offset[0] = 0;
  i.offset[1] = i.scrollLength;
  i.progress = Bs(0, i.scrollLength, i.current);
  let l = r - c;
  i.velocity = l > tp ? 0 : Hs(i.current - s, l);
}
function so(e, t, n) {
  oo(e, `x`, t, n);
  oo(e, `y`, t, n);
  t.time = n;
}
function co(e, t) {
  let n = {
    x: 0,
    y: 0
  };
  let r = e;
  while (r && r !== t) {
    if (Sn(r)) {
      n.x += r.offsetLeft;
      n.y += r.offsetTop;
      r = r.offsetParent;
    } else if (r.tagName === `svg`) {
      let e = r.getBoundingClientRect();
      r = r.parentElement;
      let t = r.getBoundingClientRect();
      n.x += e.left - t.left;
      n.y += e.top - t.top;
    } else if (r instanceof SVGGraphicsElement) {
      let {
        x: e,
        y: t
      } = r.getBBox();
      n.x += e;
      n.y += t;
      let i = null;
      let a = r.parentNode;
      while (!i) {
        if (a.tagName === `svg`) {
          i = a;
        }
        a = r.parentNode;
      }
      r = i;
    } else {
      break;
    }
  }
  return n;
}
function lo(e, t, n = 0) {
  let r = 0;
  if (e in ap) {
    e = ap[e];
  }
  if (typeof e == `string`) {
    let t = parseFloat(e);
    if (e.endsWith(`px`)) {
      r = t;
    } else if (e.endsWith(`%`)) {
      e = t / 100;
    } else if (e.endsWith(`vw`)) {
      r = t / 100 * document.documentElement.clientWidth;
    } else if (e.endsWith(`vh`)) {
      r = t / 100 * document.documentElement.clientHeight;
    } else {
      e = t;
    }
  }
  if (typeof e == `number`) {
    r = t * e;
  }
  return n + r;
}
function uo(e, t, n, r) {
  let i = Array.isArray(e) ? e : op;
  let a = 0;
  let o = 0;
  if (typeof e == `number`) {
    i = [e, e];
  } else if (typeof e == `string`) {
    e = e.trim();
    i = e.includes(` `) ? e.split(` `) : [e, ap[e] ? e : `0`];
  }
  a = lo(i[0], n, r);
  o = lo(i[1], t);
  return a - o;
}
function fo(e) {
  if (`getBBox` in e && e.tagName !== `svg`) {
    return e.getBBox();
  } else {
    return {
      width: e.clientWidth,
      height: e.clientHeight
    };
  }
}
function po(e, t, n) {
  let {
    offset: r = sp.All
  } = n;
  let {
    target: i = e,
    axis: a = `y`
  } = n;
  let o = a === `y` ? `height` : `width`;
  let s = i === e ? cp : co(i, e);
  let c = i === e ? {
    width: e.scrollWidth,
    height: e.scrollHeight
  } : fo(i);
  let l = {
    width: e.clientWidth,
    height: e.clientHeight
  };
  t[a].offset.length = 0;
  let u = !t[a].interpolate;
  let d = r.length;
  for (let e = 0; e < d; e++) {
    let n = uo(r[e], l[o], c[o], s[a]);
    if (!u && n !== t[a].interpolatorOffsets[e]) {
      u = true;
    }
    t[a].offset[e] = n;
  }
  if (u) {
    t[a].interpolate = vt(t[a].offset, bt(r), {
      clamp: false
    });
    t[a].interpolatorOffsets = [...t[a].offset];
  }
  t[a].progress = P(0, 1, t[a].interpolate(t[a].current));
}
function mo(e, t = e, n) {
  n.x.targetOffset = 0;
  n.y.targetOffset = 0;
  if (t !== e) {
    let r = t;
    while (r && r !== e) {
      n.x.targetOffset += r.offsetLeft;
      n.y.targetOffset += r.offsetTop;
      r = r.offsetParent;
    }
  }
  n.x.targetLength = t === e ? t.scrollWidth : t.clientWidth;
  n.y.targetLength = t === e ? t.scrollHeight : t.clientHeight;
  n.x.containerLength = e.clientWidth;
  n.y.containerLength = e.clientHeight;
}
function ho(e, t, n, r = {}) {
  return {
    measure: t => {
      mo(e, r.target, n);
      so(e, n, t);
      if (r.offset || r.target) {
        po(e, n, r);
      }
    },
    notify: () => t(n)
  };
}
function go(e, {
  container: t = document.scrollingElement,
  trackContentSize: n = false,
  ...r
} = {}) {
  if (!t) {
    return I;
  }
  let i = dp.get(t);
  if (!i) {
    i = new Set();
    dp.set(t, i);
  }
  let a = ho(t, e, rp(), r);
  i.add(a);
  if (!lp.has(t)) {
    let e = () => {
      for (let e of i) {
        e.measure(V.timestamp);
      }
      z.preUpdate(n);
    };
    let n = () => {
      for (let e of i) {
        e.notify();
      }
    };
    let r = () => z.read(e);
    lp.set(t, r);
    let a = mp(t);
    f.addEventListener(`resize`, r);
    if (t !== document.documentElement) {
      up.set(t, Vn(t, r));
    }
    a.addEventListener(`scroll`, r);
    r();
  }
  if (n && !pp.has(t)) {
    let e = lp.get(t);
    let n = {
      width: t.scrollWidth,
      height: t.scrollHeight
    };
    fp.set(t, n);
    let r = z.read(() => {
      let r = t.scrollWidth;
      let i = t.scrollHeight;
      if (n.width !== r || n.height !== i) {
        e();
        n.width = r;
        n.height = i;
      }
    }, true);
    pp.set(t, r);
  }
  let o = lp.get(t);
  z.read(o, false, true);
  return () => {
    B(o);
    let e = dp.get(t);
    if (!e || (e.delete(a), e.size)) {
      return;
    }
    let n = lp.get(t);
    lp.delete(t);
    if (n) {
      mp(t).removeEventListener(`scroll`, n);
      up.get(t)?.();
      f.removeEventListener(`resize`, n);
    }
    let r = pp.get(t);
    if (r) {
      B(r);
      pp.delete(t);
    }
    fp.delete(t);
  };
}
function _o(e) {
  if (f === undefined) {
    return false;
  } else if (e) {
    return Nl();
  } else {
    return Ml();
  }
}
function vo(e) {
  let t = e.trim().split(/\s+/);
  if (t.length !== 2) {
    return;
  }
  let n = gp[t[0]];
  let r = gp[t[1]];
  if (n !== undefined && r !== undefined) {
    return [n, r];
  }
}
function yo(e) {
  if (e.length !== 2) {
    return;
  }
  let t = [];
  for (let n of e) {
    if (Array.isArray(n)) {
      t.push(n);
    } else if (typeof n == `string`) {
      let e = vo(n);
      if (!e) {
        return;
      }
      t.push(e);
    } else {
      return;
    }
  }
  return t;
}
function bo(e, t) {
  let n = yo(e);
  if (!n) {
    return false;
  }
  for (let e = 0; e < 2; e++) {
    let r = n[e];
    let i = t[e];
    if (r[0] !== i[0] || r[1] !== i[1]) {
      return false;
    }
  }
  return true;
}
function xo(e) {
  if (!e) {
    return {
      rangeStart: `contain 0%`,
      rangeEnd: `contain 100%`
    };
  }
  for (let [t, n] of hp) {
    if (bo(e, t)) {
      return {
        rangeStart: `${n} 0%`,
        rangeEnd: `${n} 100%`
      };
    }
  }
}
function So(e) {
  let t = {
    value: 0
  };
  return {
    currentTime: t,
    cancel: go(n => {
      t.value = n[e.axis].progress * 100;
    }, e)
  };
}
function Co({
  source: e,
  container: t,
  ...n
}) {
  let {
    axis: r
  } = n;
  if (e) {
    t = e;
  }
  let i = _p.get(t);
  if (!i) {
    i = new Map();
    _p.set(t, i);
  }
  let a = n.target ?? `self`;
  let o = i.get(a);
  if (!o) {
    o = {};
    i.set(a, o);
  }
  let s = r + (n.offset ?? []).join(`,`);
  if (!o[s]) {
    if (n.target && _o(n.target)) {
      if (xo(n.offset)) {
        o[s] = new ViewTimeline({
          subject: n.target,
          axis: r
        });
      } else {
        o[s] = So({
          container: t,
          ...n
        });
      }
    } else if (_o()) {
      o[s] = new ScrollTimeline({
        source: t,
        axis: r
      });
    } else {
      o[s] = So({
        container: t,
        ...n
      });
    }
  }
  return o[s];
}
function wo(e, t) {
  let n = Co(t);
  let r = t.target ? xo(t.offset) : undefined;
  let i = t.target ? _o(t.target) && !!r : _o();
  return e.attachTimeline({
    timeline: i ? n : undefined,
    ...(r && i && {
      rangeStart: r.rangeStart,
      rangeEnd: r.rangeEnd
    }),
    observe: e => {
      e.pause();
      return Hn(t => {
        e.time = e.iterationDuration * t;
      }, n);
    }
  });
}
function To(e) {
  return e && (e.target || e.offset);
}
function Eo(e) {
  return e.length === 2;
}
function Do(e, t) {
  if (Eo(e) || To(t)) {
    return go(n => {
      e(n[t.axis].progress, n);
    }, t);
  } else {
    return Hn(e, Co(t));
  }
}
function Oo(e, {
  axis: t = `y`,
  container: n = document.scrollingElement,
  ...r
} = {}) {
  if (!n) {
    return I;
  }
  let i = {
    axis: t,
    container: n,
    ...r
  };
  if (typeof e == `function`) {
    return Do(e, i);
  } else {
    return wo(e, i);
  }
}
function ko(e, t, n, r) {
  return {
    factory: i => {
      let a;
      let o = () => {
        if (yp(n) || yp(r)) {
          ku.read(o);
          return;
        }
        a = Oo(i, {
          ...t,
          axis: e,
          container: n?.current || undefined,
          target: r?.current || undefined
        });
      };
      ku.read(o);
      return () => {
        Au(o);
        a?.();
      };
    },
    times: [0, 1],
    keyframes: [0, 1],
    ease: e => e,
    duration: 1
  };
}
function Ao(e, t) {
  if (f === undefined) {
    return false;
  } else if (e) {
    return Nl() && !!xo(t);
  } else {
    return Ml();
  }
}
function jo({
  container: e,
  target: t,
  ...n
} = {}) {
  let r = M(vp);
  if (Ao(t, n.offset)) {
    r.scrollXProgress.accelerate = ko(`x`, n, e, t);
    r.scrollYProgress.accelerate = ko(`y`, n, e, t);
  }
  let a = i(null);
  let o = i(false);
  let s = v(() => {
    a.current = Oo((e, {
      x: t,
      y: n
    }) => {
      r.scrollX.set(t.current);
      r.scrollXProgress.set(t.progress);
      r.scrollY.set(n.current);
      r.scrollYProgress.set(n.progress);
    }, {
      ...n,
      container: e?.current || undefined,
      target: t?.current || undefined
    });
    return () => {
      a.current?.();
    };
  }, [e, t, JSON.stringify(n.offset)]);
  N(() => {
    o.current = false;
    if (yp(e) || yp(t)) {
      o.current = true;
      return;
    } else {
      return s();
    }
  }, [s]);
  c(() => {
    if (!o.current) {
      return;
    }
    let n;
    let r = () => {
      let r = yp(e);
      let i = yp(t);
      if (!r && !i) {
        n = s();
      }
    };
    ku.read(r);
    return () => {
      Au(r);
      n?.();
    };
  }, [s]);
  return r;
}
function Mo(e) {
  let t = M(() => D(e));
  let {
    isStatic: n
  } = y($);
  if (n) {
    let [, n] = d(e);
    c(() => t.on(`change`, n), []);
  }
  return t;
}
function No(e, t) {
  let n = Mo(t());
  let r = () => n.set(t());
  r();
  N(() => {
    let t = () => z.preRender(r, false, true);
    let n = e.map(e => e.on(`change`, t));
    return () => {
      n.forEach(e => e());
      B(r);
    };
  });
  return n;
}
function Po(e) {
  Ql.current = [];
  e();
  let t = No(Ql.current, e);
  Ql.current = undefined;
  return t;
}
function Fo(e, t, n, r) {
  if (typeof e == `function`) {
    return Po(e);
  }
  if (n !== undefined && !Array.isArray(n) && typeof t != `function`) {
    return Lo(e, t, n, r);
  }
  let i = typeof t == `function` ? t : Kn(t, n, r);
  let a = Array.isArray(e) ? Io(e, i) : Io([e], ([e]) => i(e));
  let o = Array.isArray(e) ? undefined : e.accelerate;
  if (o && !o.isTransformed && typeof t != `function` && Array.isArray(n) && r?.clamp !== false) {
    a.accelerate = {
      ...o,
      times: t,
      keyframes: n,
      isTransformed: true,
      ...(r?.ease ? {
        ease: r.ease
      } : {})
    };
  }
  return a;
}
function Io(e, t) {
  let n = M(() => []);
  return No(e, () => {
    n.length = 0;
    let r = e.length;
    for (let t = 0; t < r; t++) {
      n[t] = e[t].get();
    }
    return t(n);
  });
}
function Lo(e, t, n, r) {
  let i = M(() => Object.keys(n));
  let a = M(() => ({}));
  for (let o of i) {
    a[o] = Fo(e, t, n[o], r);
  }
  return a;
}
function Ro(e, t = {}) {
  let {
    isStatic: n
  } = y($);
  let r = () => X(e) ? e.get() : e;
  if (n) {
    return Fo(r);
  }
  let i = Mo(r());
  p(() => qn(i, e, t), [i, JSON.stringify(t)]);
  return i;
}
function zo(e, t = {}) {
  return Ro(e, {
    type: `spring`,
    ...t
  });
}
function Bo(e) {
  let t = i(0);
  let {
    isStatic: n
  } = y($);
  c(() => {
    if (n) {
      return;
    }
    let r = ({
      timestamp: n,
      delta: r
    }) => {
      t.current ||= n;
      e(n - t.current, r);
    };
    z.update(r, true);
    return () => B(r);
  }, [e]);
}
function Vo() {
  if (!td.current) {
    rr();
  }
  let [e] = d(ed.current);
  return e;
}
function Ho() {
  let e = Vo();
  let {
    reducedMotion: t
  } = y($);
  if (t === `never`) {
    return false;
  } else {
    return t === `always` || e;
  }
}
function Uo(e) {
  e.values.forEach(e => e.stop());
}
function Wo(e, t) {
  [...t].reverse().forEach(n => {
    let r = e.getVariant(n);
    if (r) {
      sn(e, r);
    }
    if (e.variantChildren) {
      e.variantChildren.forEach(e => {
        Wo(e, t);
      });
    }
  });
}
function Go(e, t) {
  if (Array.isArray(t)) {
    return Wo(e, t);
  }
  if (typeof t == `string`) {
    return Wo(e, [t]);
  }
  sn(e, t);
}
function Ko() {
  let e = new Set();
  let t = {
    subscribe(t) {
      e.add(t);
      return () => void e.delete(t);
    },
    start(t, n) {
      let r = [];
      e.forEach(e => {
        r.push(gn(e, t, {
          transitionOverride: n
        }));
      });
      return Promise.all(r);
    },
    set(t) {
      return e.forEach(e => {
        Go(e, t);
      });
    },
    stop() {
      e.forEach(e => {
        Uo(e);
      });
    },
    mount() {
      return () => {
        t.stop();
      };
    }
  };
  return t;
}
function qo(e) {
  return typeof e == `object` && !Array.isArray(e);
}
function Jo(e, t, n, r) {
  if (e == null) {
    return [];
  } else if (typeof e == `string` && qo(t)) {
    return xn(e, n, r);
  } else if (e instanceof NodeList) {
    return Array.from(e);
  } else if (Array.isArray(e)) {
    return e.filter(e => e != null);
  } else {
    return [e];
  }
}
function Yo(e, t, n) {
  return e * (t + 1) + n * t;
}
function Xo(e, t, n, r) {
  if (typeof t == `number`) {
    return t;
  } else if (t.startsWith(`-`) || t.startsWith(`+`)) {
    return Math.max(0, e + parseFloat(t));
  } else if (t === `<`) {
    return n;
  } else if (t.startsWith(`<`)) {
    return Math.max(0, n + parseFloat(t.slice(1)));
  } else {
    return r.get(t) ?? e;
  }
}
function Zo(e, t, n) {
  for (let r = 0; r < e.length; r++) {
    let i = e[r];
    if (i.at > t && i.at < n) {
      Me(e, i);
      r--;
    }
  }
}
function Qo(e, t, n, r, i, a) {
  Zo(e, i, a);
  for (let o = 0; o < t.length; o++) {
    e.push({
      value: t[o],
      at: J(i, a, r[o]),
      easing: Le(n, o)
    });
  }
}
function $o(e, t, n = 0) {
  let r = t + 1 + t * n;
  for (let t = 0; t < e.length; t++) {
    e[t] = e[t] / r;
  }
}
function es(e, t) {
  if (e.at === t.at) {
    if (e.value === null) {
      return 1;
    } else if (t.value === null) {
      return -1;
    } else {
      return 0;
    }
  } else {
    return e.at - t.at;
  }
}
function ts(e, {
  defaultTransition: t = {},
  ...n
} = {}, r, i) {
  let a = t.duration || 0.3;
  let o = new Map();
  let s = new Map();
  let c = {};
  let l = new Map();
  let u = 0;
  let d = 0;
  let f = 0;
  for (let n = 0; n < e.length; n++) {
    let o = e[n];
    if (typeof o == `string`) {
      l.set(o, d);
      continue;
    } else if (!Array.isArray(o)) {
      l.set(o.name, Xo(d, o.at, u, l));
      continue;
    }
    let [p, m, h = {}] = o;
    if (h.at !== undefined) {
      d = Xo(d, h.at, u, l);
    }
    let g = 0;
    let _ = (e, n, r, o = 0, s = 0) => {
      let c = is(e);
      let {
        delay: l = 0,
        times: u = bt(c),
        type: p = t.type || `keyframes`,
        repeat: m,
        repeatType: h,
        repeatDelay: _ = 0,
        ...v
      } = n;
      let {
        ease: y = t.ease || `easeOut`,
        duration: b
      } = n;
      let x = typeof l == `function` ? l(o, s) : l;
      let S = c.length;
      let C = zt(p) ? p : i?.[p || `keyframes`];
      if (S <= 2 && C) {
        let e = 100;
        if (S === 2 && wp(c)) {
          let t = c[1] - c[0];
          e = Math.abs(t);
        }
        let n = {
          ...t,
          ...v
        };
        if (b !== undefined) {
          n.duration = L(b);
        }
        let r = ct(n, e, C);
        y = r.ease;
        b = r.duration;
      }
      b ??= a;
      let w = d + x;
      if (u.length === 1 && u[0] === 0) {
        u[1] = 1;
      }
      let ee = u.length - c.length;
      if (ee > 0) {
        yt(u, ee);
      }
      if (c.length === 1) {
        c.unshift(null);
      }
      if (m) {
        `${m}${Sp}`;
      }
      if (m && m < Sp) {
        let e = b > 0 ? _ / b : 0;
        b = Yo(b, m, _);
        let t = [...c];
        let n = [...u];
        y = Array.isArray(y) ? [...y] : [y];
        let r = [...y];
        let i = h === `reverse` || h === `mirror`;
        let a = t;
        let o = r;
        if (i) {
          a = [...t].reverse();
          if (h === `reverse`) {
            o = [...r].reverse().map(e => typeof e == `function` ? Js(e) : e);
          }
        }
        for (let s = 0; s < m; s++) {
          let l = i && s % 2 == 0;
          let d = l ? a : t;
          let f = l ? o : r;
          let p = (s + 1) * (1 + e);
          if (e > 0) {
            c.push(c[c.length - 1]);
            u.push(p);
            y.push(`linear`);
          }
          c.push(...d);
          for (let e = 0; e < d.length; e++) {
            u.push(n[e] + p);
            y.push(e === 0 ? `linear` : Le(f, e - 1));
          }
        }
        $o(u, m, e);
      }
      let T = w + b;
      Qo(r, c, y, u, w, T);
      g = Math.max(x + b, g);
      f = Math.max(T, f);
    };
    if (X(p)) {
      let e = ns(p, s);
      _(m, h, rs(`default`, e));
    } else {
      let e = Jo(p, m, r, c);
      let t = e.length;
      for (let n = 0; n < t; n++) {
        m = m;
        h = h;
        let r = e[n];
        let i = ns(r, s);
        for (let e in m) {
          _(m[e], as(h, e), rs(e, i), n, t);
        }
      }
    }
    u = d;
    d += g;
  }
  s.forEach((e, r) => {
    for (let i in e) {
      let a = e[i];
      a.sort(es);
      let s = [];
      let c = [];
      let l = [];
      for (let e = 0; e < a.length; e++) {
        let {
          at: t,
          value: n,
          easing: r
        } = a[e];
        s.push(n);
        c.push(Bs(0, f, t));
        l.push(r || `easeOut`);
      }
      if (c[0] !== 0) {
        c.unshift(0);
        s.unshift(s[0]);
        l.unshift(xp);
      }
      if (c[c.length - 1] !== 1) {
        c.push(1);
        s.push(null);
      }
      if (!o.has(r)) {
        o.set(r, {
          keyframes: {},
          transition: {}
        });
      }
      let u = o.get(r);
      u.keyframes[i] = s;
      let {
        type: d,
        ...p
      } = t;
      u.transition[i] = {
        ...p,
        duration: f,
        ease: l,
        times: c,
        ...n
      };
    }
  });
  return o;
}
function ns(e, t) {
  if (!t.has(e)) {
    t.set(e, {});
  }
  return t.get(e);
}
function rs(e, t) {
  t[e] ||= [];
  return t[e];
}
function is(e) {
  if (Array.isArray(e)) {
    return e;
  } else {
    return [e];
  }
}
function as(e, t) {
  if (e && e[t]) {
    return {
      ...e,
      ...e[t]
    };
  } else {
    return {
      ...e
    };
  }
}
function os(e) {
  let t = {
    presenceContext: null,
    props: {},
    visualState: {
      renderState: {
        transform: {},
        transformOrigin: {},
        style: {},
        vars: {},
        attrs: {}
      },
      latestValues: {}
    }
  };
  let n = Pn(e) && !Un(e) ? new Sd(t) : new hd(t);
  n.mount(e);
  Zu.set(e, n);
}
function ss(e) {
  let t = new gd({
    presenceContext: null,
    props: {},
    visualState: {
      renderState: {
        output: {}
      },
      latestValues: {}
    }
  });
  t.mount(e);
  Zu.set(e, t);
}
function cs(e, t) {
  return X(e) || typeof e == `number` || typeof e == `string` && !qo(t);
}
function ls(e, t, n, r) {
  let i = [];
  if (cs(e, t)) {
    i.push(hi(e, qo(t) && t.default || t, n && (n.default || n)));
  } else {
    if (e == null) {
      return i;
    }
    let a = Jo(e, t, r);
    let o = a.length;
    for (let e = 0; e < o; e++) {
      let r = a[e];
      let s = r instanceof Element ? os : ss;
      if (!Zu.has(r)) {
        s(r);
      }
      let c = Zu.get(r);
      let l = {
        ...n
      };
      if (`delay` in l && typeof l.delay == `function`) {
        l.delay = l.delay(e, o);
      }
      i.push(...pn(c, {
        ...t,
        transition: l
      }, {}));
    }
  }
  return i;
}
function us(e, t, n) {
  let r = [];
  ts(e.map(e => {
    if (Array.isArray(e) && typeof e[0] == `function`) {
      let t = e[0];
      let n = D(0);
      n.on(`change`, t);
      if (e.length === 1) {
        return [n, [0, 1]];
      } else if (e.length === 2) {
        return [n, [0, 1], e[1]];
      } else {
        return [n, e[1], e[2]];
      }
    }
    return e;
  }), t, n, {
    spring: mt
  }).forEach(({
    keyframes: e,
    transition: t
  }, n) => {
    r.push(...ls(n, e, t));
  });
  return r;
}
function ds(e) {
  return Array.isArray(e) && e.some(Array.isArray);
}
function fs(e = {}) {
  let {
    scope: t,
    reduceMotion: n,
    skipAnimations: r
  } = e;
  function i(e, i, a) {
    let o = [];
    let s;
    let c = {};
    if (n !== undefined) {
      c.reduceMotion = n;
    }
    if (r !== undefined) {
      c.skipAnimations = r;
    }
    if (ds(e)) {
      let {
        onComplete: n,
        ...r
      } = i || {};
      if (typeof n == `function`) {
        s = n;
      }
      o = us(e, {
        ...c,
        ...r
      }, t);
    } else {
      let {
        onComplete: n,
        ...r
      } = a || {};
      if (typeof n == `function`) {
        s = n;
      }
      o = ls(e, i, {
        ...c,
        ...r
      }, t);
    }
    let l = new Yl(o);
    if (s) {
      l.finished.then(s);
    }
    if (t) {
      t.animations.push(l);
      l.finished.then(() => {
        Me(t.animations, l);
      });
    }
    return l;
  }
  return i;
}
function ps() {
  let e = M(Ko);
  N(e.mount, []);
  return e;
}
function ms(e) {
  return typeof e == `object` && !!e && Sf in e;
}
function hs(e) {
  if (ms(e)) {
    return e[Sf];
  }
}
function gs() {
  return _s;
}
function _s(e) {
  if (Qd.current) {
    Qd.current.isUpdating = false;
    Qd.current.blockUpdate();
    if (e) {
      e();
    }
  }
}
function vs() {
  return v(() => {
    let e = Qd.current;
    if (e) {
      e.resetTree();
    }
  }, []);
}
function ys(e, t, {
  root: n,
  margin: r,
  amount: i = `some`
} = {}) {
  let a = xn(e);
  let o = new WeakMap();
  let s = new IntersectionObserver(e => {
    e.forEach(e => {
      let n = o.get(e.target);
      if (e.isIntersecting !== !!n) {
        if (e.isIntersecting) {
          let n = t(e.target, e);
          if (typeof n == `function`) {
            o.set(e.target, n);
          } else {
            s.unobserve(e.target);
          }
        } else if (typeof n == `function`) {
          n(e);
          o.delete(e.target);
        }
      }
    });
  }, {
    root: n,
    rootMargin: r,
    threshold: typeof i == `number` ? i : Dp[i]
  });
  a.forEach(e => s.observe(e));
  return () => s.disconnect();
}
function bs(e, {
  root: t,
  margin: n,
  amount: r,
  once: i = false,
  initial: a = false
} = {}) {
  let [o, s] = d(a);
  c(() => {
    if (!e.current || i && o) {
      return;
    }
    let a = () => {
      s(true);
      if (i) {
        return undefined;
      } else {
        return () => s(false);
      }
    };
    let c = {
      root: t && t.current || undefined,
      margin: n,
      amount: r
    };
    return ys(e.current, a, c);
  }, [t, e, n, i, r]);
  return o;
}
function xs() {
  let [e, t] = ea();
  let n = gs();
  let r = i(-1);
  c(() => {
    z.postRender(() => z.postRender(() => {
      if (t === r.current) {
        F.instantAnimations = false;
      }
    }));
  }, [t]);
  return i => {
    n(() => {
      F.instantAnimations = true;
      e();
      i();
      r.current = t + 1;
    });
  };
}
function Ss() {
  let [e, t] = d(true);
  c(() => {
    let e = () => t(!document.hidden);
    if (document.hidden) {
      e();
    }
    document.addEventListener(`visibilitychange`, e);
    return () => {
      document.removeEventListener(`visibilitychange`, e);
    };
  }, []);
  return e;
}
function Cs(e, t, n, r) {
  if (!r) {
    return e;
  }
  let i = e.findIndex(e => e.value === t);
  if (i === -1) {
    return e;
  }
  let a = r > 0 ? 1 : -1;
  let o = e[i + a];
  if (!o) {
    return e;
  }
  let s = e[i];
  let c = o.layout;
  let l = J(c.min, c.max, 0.5);
  if (a === 1 && s.layout.max + n > l || a === -1 && s.layout.min + n < l) {
    return Ne(e, i, i + a);
  } else {
    return e;
  }
}
function ws({
  children: e,
  as: t = `ul`,
  axis: n = `y`,
  onReorder: r,
  values: a,
  ...o
}, s) {
  let l = M(() => $f[t]);
  let u = [];
  let d = i(false);
  let f = i(null);
  let p = {
    axis: n,
    groupRef: f,
    registerItem: (e, t) => {
      let r = u.findIndex(t => e === t.value);
      if (r === -1) {
        u.push({
          value: e,
          layout: t[n]
        });
      } else {
        u[r].layout = t[n];
      }
      u.sort(Ts);
    },
    updateOrder: (e, t, n) => {
      if (d.current) {
        return;
      }
      let i = Cs(u, e, t, n);
      if (u !== i) {
        d.current = true;
        let e = [...a];
        for (let t = 0; t < i.length; t++) {
          if (u[t].value !== i[t].value) {
            let n = a.indexOf(u[t].value);
            let r = a.indexOf(i[t].value);
            if (n !== -1 && r !== -1) {
              [e[n], e[r]] = [e[r], e[n]];
            }
            break;
          }
        }
        r(e);
      }
    }
  };
  c(() => {
    d.current = false;
  });
  let h = e => {
    f.current = e;
    if (typeof s == `function`) {
      s(e);
    } else if (s) {
      s.current = e;
    }
  };
  let g = {
    overflowAnchor: `none`,
    ...o.style
  };
  return m(l, {
    ...o,
    style: g,
    ref: h,
    ignoreStrict: true,
    children: m(Ap.Provider, {
      value: p,
      children: e
    })
  });
}
function Ts(e, t) {
  return e.layout.min - t.layout.min;
}
function Es() {
  if (Lp) {
    let e = Os(Lp, `y`);
    if (e) {
      Ip.delete(e);
      Fp.delete(e);
    }
    let t = Os(Lp, `x`);
    if (t && t !== e) {
      Ip.delete(t);
      Fp.delete(t);
    }
    Lp = null;
  }
}
function Ds(e, t) {
  let n = getComputedStyle(e);
  let r = t === `x` ? n.overflowX : n.overflowY;
  let i = e === document.body || e === document.documentElement;
  return Pp.has(r) || i;
}
function Os(e, t) {
  let n = e?.parentElement;
  while (n) {
    if (Ds(n, t)) {
      return n;
    }
    n = n.parentElement;
  }
  return null;
}
function ks(e, t, n) {
  let r = t.getBoundingClientRect();
  let i = n === `x` ? Math.max(0, r.left) : Math.max(0, r.top);
  let a = n === `x` ? Math.min(f.innerWidth, r.right) : Math.min(f.innerHeight, r.bottom);
  let o = e - i;
  let s = a - e;
  if (o < Mp) {
    let e = 1 - o / Mp;
    return {
      amount: -Np * e * e,
      edge: `start`
    };
  } else if (s < Mp) {
    let e = 1 - s / Mp;
    return {
      amount: Np * e * e,
      edge: `end`
    };
  }
  return {
    amount: 0,
    edge: null
  };
}
function As(e, t, n, r) {
  if (!e) {
    return;
  }
  Lp = e;
  let i = Os(e, n);
  if (!i) {
    return;
  }
  let {
    amount: a,
    edge: o
  } = ks(t - (n === `x` ? f.scrollX : f.scrollY), i, n);
  if (o === null) {
    Ip.delete(i);
    Fp.delete(i);
    return;
  }
  let s = Ip.get(i);
  let c = i === document.body || i === document.documentElement;
  if (s !== o) {
    if ((o !== `start` || !(r < 0)) && (o !== `end` || !(r > 0))) {
      return;
    }
    Ip.set(i, o);
    let e = n === `x` ? i.scrollWidth - (c ? f.innerWidth : i.clientWidth) : i.scrollHeight - (c ? f.innerHeight : i.clientHeight);
    Fp.set(i, e);
  }
  if (a > 0) {
    let e = Fp.get(i);
    if ((n === `x` ? c ? f.scrollX : i.scrollLeft : c ? f.scrollY : i.scrollTop) >= e) {
      return;
    }
  }
  if (n === `x`) {
    if (c) {
      f.scrollBy({
        left: a
      });
    } else {
      i.scrollLeft += a;
    }
  } else if (c) {
    f.scrollBy({
      top: a
    });
  } else {
    i.scrollTop += a;
  }
}
function js(e, t = 0) {
  if (X(e)) {
    return e;
  } else {
    return Mo(t);
  }
}
function Ms({
  children: e,
  style: t = {},
  value: n,
  as: r = `li`,
  onDrag: i,
  onDragEnd: a,
  layout: o = true,
  ...s
}, c) {
  let l = M(() => $f[r]);
  let u = y(Ap);
  let d = {
    x: js(t.x),
    y: js(t.y)
  };
  let f = Fo([d.x, d.y], ([e, t]) => e || t ? 1 : `unset`);
  let {
    axis: p,
    registerItem: h,
    updateOrder: g,
    groupRef: _
  } = u;
  return m(l, {
    drag: p,
    ...s,
    dragSnapToOrigin: true,
    style: {
      ...t,
      x: d.x,
      y: d.y,
      zIndex: f
    },
    layout: o,
    onDrag: (e, t) => {
      let {
        velocity: r,
        point: a
      } = t;
      let o = d[p].get();
      g(n, o, r[p]);
      As(_.current, a[p], p, r[p]);
      if (i) {
        i(e, t);
      }
    },
    onDragEnd: (e, t) => {
      Es();
      if (a) {
        a(e, t);
      }
    },
    onLayoutMeasure: e => {
      h(n, e);
    },
    ref: c,
    ignoreStrict: true,
    children: e
  });
}
var Ns;
var Ps;
var N;
var Fs;
var P;
var F;
var Is;
var Ls;
var Rs;
var I;
var zs;
var Bs;
var Vs;
var L;
var R;
var Hs;
var Us;
var Ws;
var Gs;
var Ks;
var qs;
var Js;
var Ys;
var Xs;
var Zs;
var Qs;
var $s;
var ec;
var tc;
var nc;
var rc;
var ic;
var ac;
var oc;
var sc;
var cc;
var lc;
var uc;
var dc;
var z;
var B;
var V;
var fc;
var pc;
var H;
var mc;
var hc;
var gc;
var _c;
var vc;
var yc;
var bc;
var xc;
var Sc;
var Cc;
var wc;
var Tc;
var Ec;
var Dc;
var Oc;
var kc;
var Ac;
var jc;
var U;
var W;
var G;
var Mc;
var Nc;
var Pc;
var Fc;
var K;
var Ic;
var Lc;
var Rc;
var zc;
var Bc;
var Vc;
var Hc;
var Uc;
var Wc;
var q;
var J;
var Gc;
var Kc;
var qc;
var Jc;
var Yc;
var Xc;
var Zc;
var Qc;
var Y;
var $c;
var el;
var tl;
var nl;
var rl;
var il;
var al;
var ol;
var sl;
var cl;
var ll;
var ul;
var dl;
var fl;
var pl;
var ml;
var hl;
var gl;
var _l;
var vl;
var yl;
var bl;
var xl;
var Sl;
var Cl;
var wl;
var Tl;
var El;
var Dl;
var Ol;
var kl;
var Al;
var jl;
var Ml;
var Nl;
var Pl;
var Fl;
var Il;
var Ll;
var Rl;
var zl;
var Bl;
var Vl;
var Hl;
var Ul;
var Wl;
var Gl;
var Kl;
var ql;
var Jl;
var Yl;
var Xl;
var Zl;
var Ql;
var $l;
var eu;
var tu;
var nu;
var ru;
var iu;
var au;
var ou;
var su;
var cu;
var lu;
var X;
var uu;
var du;
var fu;
var pu;
var mu;
var hu;
var gu;
var _u;
var vu;
var yu;
var bu;
var xu;
var Su;
var Cu;
var wu;
var Tu;
var Eu;
var Du;
var Ou;
var ku;
var Au;
var Z;
var ju;
var Mu;
var Nu;
var Pu;
var Fu;
var Iu;
var Lu;
var Ru;
var zu;
var Bu;
var Vu;
var Hu;
var Uu;
var Wu;
var Gu;
var Ku;
var qu;
var Ju;
var Yu;
var Xu;
var Q;
var Zu;
var Qu;
var $u;
var ed;
var td;
var nd;
var rd;
var id;
var ad;
var od;
var sd;
var cd;
var ld;
var ud;
var dd;
var fd;
var pd;
var md;
var hd;
var gd;
var _d;
var vd;
var yd;
var bd;
var xd;
var Sd;
var Cd;
var wd;
var Td;
var Ed;
var Dd;
var Od;
var kd;
var Ad;
var jd;
var Md;
var Nd;
var Pd;
var Fd;
var Id;
var Ld;
var Rd;
var zd;
var Bd;
var Vd;
var Hd;
var Ud;
var Wd;
var Gd;
var Kd;
var qd;
var Jd;
var Yd;
var Xd;
var Zd;
var Qd;
var $d;
var $;
var ef;
var tf;
var nf;
var rf;
var af;
var of;
var sf;
var cf;
var lf;
var uf;
var df;
var ff;
var pf;
var mf;
var hf;
var gf;
var _f;
var vf;
var yf;
var bf;
var xf;
var Sf;
var Cf;
var wf;
var Tf;
var Ef;
var Df;
var Of;
var kf;
var Af;
var jf;
var Mf;
var Nf;
var Pf;
var Ff;
var If;
var Lf;
var Rf;
var zf;
var Bf;
var Vf;
var Hf;
var Uf;
var Wf;
var Gf;
var Kf;
var qf;
var Jf;
var Yf;
var Xf;
var Zf;
var Qf;
var $f;
var ep;
var tp;
var np;
var rp;
var ip;
var ap;
var op;
var sp;
var cp;
var lp;
var up;
var dp;
var fp;
var pp;
var mp;
var hp;
var gp;
var _p;
var vp;
var yp;
var bp;
var xp;
var Sp;
var Cp;
var wp;
var Tp;
var Ep;
var Dp;
var Op;
var kp;
var Ap;
var jp;
var Mp;
var Np;
var Pp;
var Fp;
var Ip;
var Lp;
var Rp;
var zp = t(() => {
  o();
  Ae();
  r();
  x();
  Ns = a({});
  Ps = f !== undefined;
  N = Ps ? T : c;
  Fs = a(null);
  P = (e, t, n) => n > t ? t : n < e ? e : n;
  F = {};
  Is = e => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
  Ls = e => typeof e == `object` && !!e;
  Rs = e => /^0[^.\s]+$/u.test(e);
  I = e => e;
  zs = (...e) => e.reduce((e, t) => n => t(e(n)));
  Bs = (e, t, n) => {
    let r = t - e;
    if (r) {
      return (n - e) / r;
    } else {
      return 1;
    }
  };
  Vs = class {
    constructor() {
      this.subscriptions = [];
    }
    add(e) {
      je(this.subscriptions, e);
      return () => Me(this.subscriptions, e);
    }
    notify(e, t, n) {
      let r = this.subscriptions.length;
      if (r) {
        if (r === 1) {
          this.subscriptions[0](e, t, n);
        } else {
          for (let i = 0; i < r; i++) {
            let r = this.subscriptions[i];
            if (r) {
              r(e, t, n);
            }
          }
        }
      }
    }
    getSize() {
      return this.subscriptions.length;
    }
    clear() {
      this.subscriptions.length = 0;
    }
  };
  L = e => e * 1000;
  R = e => e / 1000;
  Hs = (e, t) => t ? 1000 / t * e : 0;
  Us = (e, t, n) => {
    let r = t - e;
    return ((n - e) % r + r) % r + e;
  };
  Ws = (e, t, n) => (((1 - n * 3 + t * 3) * e + (n * 3 - t * 6)) * e + t * 3) * e;
  Gs = 1e-7;
  Ks = 12;
  qs = e => t => t <= 0.5 ? e(t * 2) / 2 : (2 - e((1 - t) * 2)) / 2;
  Js = e => t => 1 - e(1 - t);
  Ys = Ie(0.33, 1.53, 0.69, 0.99);
  Xs = Js(Ys);
  Zs = qs(Xs);
  Qs = e => e >= 1 ? 1 : (e *= 2) < 1 ? Xs(e) * 0.5 : (2 - 2 ** ((e - 1) * -10)) * 0.5;
  $s = e => 1 - Math.sin(Math.acos(e));
  ec = Js($s);
  tc = qs($s);
  nc = Ie(0.42, 0, 1, 1);
  rc = Ie(0, 0, 0.58, 1);
  ic = Ie(0.42, 0, 0.58, 1);
  ac = e => Array.isArray(e) && typeof e[0] != `number`;
  oc = e => Array.isArray(e) && typeof e[0] == `number`;
  sc = {
    linear: I,
    easeIn: nc,
    easeInOut: ic,
    easeOut: rc,
    circIn: $s,
    circInOut: tc,
    circOut: ec,
    backIn: Xs,
    backInOut: Zs,
    backOut: Ys,
    anticipate: Qs
  };
  cc = e => typeof e == `string`;
  lc = e => {
    if (oc(e)) {
      e.length;
      let [t, n, r, i] = e;
      return Ie(t, n, r, i);
    } else if (cc(e)) {
      sc[e];
      `${e}`;
      return sc[e];
    }
    return e;
  };
  uc = [`setup`, `read`, `resolveKeyframes`, `preUpdate`, `update`, `preRender`, `render`, `postRender`];
  dc = 40;
  ({
    schedule: z,
    cancel: B,
    state: V,
    steps: fc
  } = ze(typeof requestAnimationFrame < `u` ? requestAnimationFrame : I, true));
  H = {
    now: () => {
      if (pc === undefined) {
        H.set(V.isProcessing || F.useManualTiming ? V.timestamp : performance.now());
      }
      return pc;
    },
    set: e => {
      pc = e;
      queueMicrotask(Be);
    }
  };
  mc = e => t => typeof t == `string` && t.startsWith(e);
  hc = mc(`--`);
  gc = mc(`var(--`);
  _c = e => gc(e) ? vc.test(e.split(`/*`)[0].trim()) : false;
  vc = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
  yc = {
    test: e => typeof e == `number`,
    parse: parseFloat,
    transform: e => e
  };
  bc = {
    ...yc,
    transform: e => P(0, 1, e)
  };
  xc = {
    ...yc,
    default: 1
  };
  Sc = e => Math.round(e * 100000) / 100000;
  Cc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
  wc = /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu;
  Tc = (e, t) => n => typeof n == `string` && !!wc.test(n) && !!n.startsWith(e) || !!t && !He(n) && !!Object.prototype.hasOwnProperty.call(n, t);
  Ec = (e, t, n) => r => {
    if (typeof r != `string`) {
      return r;
    }
    let [i, a, o, s] = r.match(Cc);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(a),
      [n]: parseFloat(o),
      alpha: s === undefined ? 1 : parseFloat(s)
    };
  };
  Dc = e => P(0, 255, e);
  Oc = {
    ...yc,
    transform: e => Math.round(Dc(e))
  };
  kc = {
    test: Tc(`rgb`, `red`),
    parse: Ec(`red`, `green`, `blue`),
    transform: ({
      red: e,
      green: t,
      blue: n,
      alpha: r = 1
    }) => `rgba(${Oc.transform(e)}, ${Oc.transform(t)}, ${Oc.transform(n)}, ${Sc(bc.transform(r))})`
  };
  Ac = {
    test: Tc(`#`),
    parse: Ue,
    transform: kc.transform
  };
  jc = e => ({
    test: t => typeof t == `string` && t.endsWith(e) && t.split(` `).length === 1,
    parse: parseFloat,
    transform: t => `${t}${e}`
  });
  U = jc(`deg`);
  W = jc(`%`);
  G = jc(`px`);
  Mc = jc(`vh`);
  Nc = jc(`vw`);
  Pc = {
    ...W,
    parse: e => W.parse(e) / 100,
    transform: e => W.transform(e * 100)
  };
  Fc = {
    test: Tc(`hsl`, `hue`),
    parse: Ec(`hue`, `saturation`, `lightness`),
    transform: ({
      hue: e,
      saturation: t,
      lightness: n,
      alpha: r = 1
    }) => `hsla(${Math.round(e)}, ${W.transform(Sc(t))}, ${W.transform(Sc(n))}, ${Sc(bc.transform(r))})`
  };
  K = {
    test: e => kc.test(e) || Ac.test(e) || Fc.test(e),
    parse: e => kc.test(e) ? kc.parse(e) : Fc.test(e) ? Fc.parse(e) : Ac.parse(e),
    transform: e => typeof e == `string` ? e : e.hasOwnProperty(`red`) ? kc.transform(e) : Fc.transform(e),
    getAnimatableNone: e => {
      let t = K.parse(e);
      t.alpha = 0;
      return K.transform(t);
    }
  };
  Ic = /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
  Lc = `number`;
  Rc = `color`;
  zc = `var`;
  Bc = `var(`;
  Vc = "${}";
  Hc = /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
  Uc = e => typeof e == `number` ? 0 : K.test(e) ? K.getAnimatableNone(e) : e;
  Wc = (e, t) => typeof e == `number` ? t?.trim().endsWith(`/`) ? e : 0 : Uc(e);
  q = {
    test: We,
    parse: Ke,
    createTransformer: Je,
    getAnimatableNone: Ye
  };
  J = (e, t, n) => e + (t - e) * n;
  Gc = (e, t, n) => {
    let r = e * e;
    let i = n * (t * t - r) + r;
    if (i < 0) {
      return 0;
    } else {
      return Math.sqrt(i);
    }
  };
  Kc = [Ac, kc, Fc];
  qc = e => Kc.find(t => t.test(e));
  Jc = (e, t) => {
    let n = $e(e);
    let r = $e(t);
    if (!n || !r) {
      return Qe(e, t);
    }
    let i = {
      ...n
    };
    return e => {
      i.red = Gc(n.red, r.red, e);
      i.green = Gc(n.green, r.green, e);
      i.blue = Gc(n.blue, r.blue, e);
      i.alpha = J(n.alpha, r.alpha, e);
      return kc.transform(i);
    };
  };
  Yc = new Set([`none`, `hidden`]);
  Xc = (e, t) => {
    let n = q.createTransformer(t);
    let r = Ge(e);
    let i = Ge(t);
    if (r.indexes.var.length === i.indexes.var.length && r.indexes.color.length === i.indexes.color.length && r.indexes.number.length >= i.indexes.number.length) {
      if (Yc.has(e) && !i.values.length || Yc.has(t) && !r.values.length) {
        return et(e, t);
      } else {
        return zs(rt(at(r, i), i.values), n);
      }
    } else {
      `${e}${t}`;
      return Qe(e, t);
    }
  };
  Zc = (e, t, n = 10) => {
    let r = ``;
    let i = Math.max(Math.round(t / n), 2);
    for (let t = 0; t < i; t++) {
      r += `${Math.round(e(t / (i - 1)) * 10000) / 10000}, `;
    }
    return `linear(${r.substring(0, r.length - 2)})`;
  };
  Qc = 20000;
  Y = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: {
      granular: 0.01,
      default: 2
    },
    restDelta: {
      granular: 0.005,
      default: 0.5
    },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1
  };
  $c = 12;
  el = 0.001;
  tl = [`duration`, `bounce`];
  nl = [`stiffness`, `damping`, `mass`];
  mt.applyToOptions = e => {
    let t = ct(e, 100, mt);
    e.ease = t.ease;
    e.duration = L(t.duration);
    e.type = `keyframes`;
    return e;
  };
  rl = 5;
  il = e => e !== null;
  al = e => {
    let t = ({
      timestamp: t
    }) => e(t);
    return {
      start: (e = true) => z.update(t, e),
      stop: () => B(t),
      now: () => V.isProcessing ? V.timestamp : H.now()
    };
  };
  ol = {
    decay: gt,
    inertia: gt,
    tween: Ct,
    keyframes: Ct,
    spring: mt
  };
  sl = class {
    constructor() {
      this.updateFinished();
    }
    get finished() {
      return this._finished;
    }
    updateFinished() {
      this._finished = new Promise(e => {
        this.resolve = e;
      });
    }
    notifyFinished() {
      this.resolve();
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
  };
  cl = e => e / 100;
  ll = class extends sl {
    constructor(e) {
      super();
      this.state = `idle`;
      this.startTime = null;
      this.isStopped = false;
      this.currentTime = 0;
      this.holdTime = null;
      this.playbackSpeed = 1;
      this.delayState = {
        done: false,
        value: undefined
      };
      this.stop = () => {
        let {
          motionValue: e
        } = this.options;
        if (e && e.updatedAt !== H.now()) {
          this.tick(H.now());
        }
        this.isStopped = true;
        if (this.state !== `idle`) {
          this.teardown();
          this.options.onStop?.();
        }
      };
      this.options = e;
      this.initAnimation();
      this.play();
      if (e.autoplay === false) {
        this.pause();
      }
    }
    initAnimation() {
      let {
        options: e
      } = this;
      Tt(e);
      let {
        type: t = Ct,
        repeat: n = 0,
        repeatDelay: r = 0,
        repeatType: i,
        velocity: a = 0
      } = e;
      let {
        keyframes: o
      } = e;
      let s = t || Ct;
      if (s !== Ct && typeof o[0] != `number`) {
        this.mixKeyframes = zs(cl, ot(o[0], o[1]));
        o = [0, 100];
      }
      let c = s({
        ...e,
        keyframes: o
      });
      if (i === `mirror`) {
        this.mirroredGenerator = s({
          ...e,
          keyframes: [...o].reverse(),
          velocity: -a
        });
      }
      if (c.calculatedDuration === null) {
        c.calculatedDuration = st(c);
      }
      let {
        calculatedDuration: l
      } = c;
      this.calculatedDuration = l;
      this.resolvedDuration = l + r;
      this.totalDuration = this.resolvedDuration * (n + 1) - r;
      this.generator = c;
    }
    updateTime(e) {
      let t = Math.round(e - this.startTime) * this.playbackSpeed;
      if (this.holdTime === null) {
        this.currentTime = t;
      } else {
        this.currentTime = this.holdTime;
      }
    }
    tick(e, t = false) {
      let {
        generator: n,
        totalDuration: r,
        mixKeyframes: i,
        mirroredGenerator: a,
        resolvedDuration: o,
        calculatedDuration: s
      } = this;
      if (this.startTime === null) {
        return n.next(0);
      }
      let {
        delay: c = 0,
        keyframes: l,
        repeat: u,
        repeatType: d,
        repeatDelay: f,
        type: p,
        onUpdate: m,
        finalKeyframe: h
      } = this.options;
      if (this.speed > 0) {
        this.startTime = Math.min(this.startTime, e);
      } else if (this.speed < 0) {
        this.startTime = Math.min(e - r / this.speed, this.startTime);
      }
      if (t) {
        this.currentTime = e;
      } else {
        this.updateTime(e);
      }
      let g = this.currentTime - c * (this.playbackSpeed >= 0 ? 1 : -1);
      let _ = this.playbackSpeed >= 0 ? g < 0 : g > r;
      this.currentTime = Math.max(g, 0);
      if (this.state === `finished` && this.holdTime === null) {
        this.currentTime = r;
      }
      let v = this.currentTime;
      let y = n;
      if (u) {
        let e = Math.min(this.currentTime, r) / o;
        let t = Math.floor(e);
        let n = e % 1;
        if (!n && e >= 1) {
          n = 1;
        }
        if (n === 1) {
          t--;
        }
        t = Math.min(t, u + 1);
        if (t % 2) {
          if (d === `reverse`) {
            n = 1 - n;
            if (f) {
              n -= f / o;
            }
          } else if (d === `mirror`) {
            y = a;
          }
        }
        v = P(0, 1, n) * o;
      }
      let b;
      if (_) {
        this.delayState.value = l[0];
        b = this.delayState;
      } else {
        b = y.next(v);
      }
      if (i && !_) {
        b.value = i(b.value);
      }
      let {
        done: x
      } = b;
      if (!_ && s !== null) {
        x = this.playbackSpeed >= 0 ? this.currentTime >= r : this.currentTime <= 0;
      }
      let S = this.holdTime === null && (this.state === `finished` || this.state === `running` && x);
      if (S && p !== gt) {
        b.value = wt(l, this.options, h, this.speed);
      }
      if (m) {
        m(b.value);
      }
      if (S) {
        this.finish();
      }
      return b;
    }
    then(e, t) {
      return this.finished.then(e, t);
    }
    get duration() {
      return R(this.calculatedDuration);
    }
    get iterationDuration() {
      let {
        delay: e = 0
      } = this.options || {};
      return this.duration + R(e);
    }
    get time() {
      return R(this.currentTime);
    }
    set time(e) {
      e = L(e);
      this.currentTime = e;
      if (this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0) {
        this.holdTime = e;
      } else if (this.driver) {
        this.startTime = this.driver.now() - e / this.playbackSpeed;
      }
      if (this.driver) {
        this.driver.start(false);
      } else {
        this.startTime = 0;
        this.state = `paused`;
        this.holdTime = e;
        this.tick(e);
      }
    }
    getGeneratorVelocity() {
      let e = this.currentTime;
      if (e <= 0) {
        return this.options.velocity || 0;
      }
      if (this.generator.velocity) {
        return this.generator.velocity(e);
      }
      let t = this.generator.next(e).value;
      return ht(e => this.generator.next(e).value, e, t);
    }
    get speed() {
      return this.playbackSpeed;
    }
    set speed(e) {
      let t = this.playbackSpeed !== e;
      if (t && this.driver) {
        this.updateTime(H.now());
      }
      this.playbackSpeed = e;
      if (t && this.driver) {
        this.time = R(this.currentTime);
      }
    }
    play() {
      if (this.isStopped) {
        return;
      }
      let {
        driver: e = al,
        startTime: t
      } = this.options;
      this.driver ||= e(e => this.tick(e));
      this.options.onPlay?.();
      let n = this.driver.now();
      if (this.state === `finished`) {
        this.updateFinished();
        this.startTime = n;
      } else if (this.holdTime === null) {
        this.startTime ||= t ?? n;
      } else {
        this.startTime = n - this.holdTime;
      }
      if (this.state === `finished` && this.speed < 0) {
        this.startTime += this.calculatedDuration;
      }
      this.holdTime = null;
      this.state = `running`;
      this.driver.start();
    }
    pause() {
      this.state = `paused`;
      this.updateTime(H.now());
      this.holdTime = this.currentTime;
    }
    complete() {
      if (this.state !== `running`) {
        this.play();
      }
      this.state = `finished`;
      this.holdTime = null;
    }
    finish() {
      this.notifyFinished();
      this.teardown();
      this.state = `finished`;
      this.options.onComplete?.();
    }
    cancel() {
      this.holdTime = null;
      this.startTime = 0;
      this.tick(0);
      this.teardown();
      this.options.onCancel?.();
    }
    teardown() {
      this.state = `idle`;
      this.stopDriver();
      this.startTime = this.holdTime = null;
    }
    stopDriver() {
      this.driver &&= (this.driver.stop(), undefined);
    }
    sample(e) {
      this.startTime = 0;
      return this.tick(e, true);
    }
    attachTimeline(e) {
      if (this.options.allowFlatten) {
        this.options.type = `keyframes`;
        this.options.ease = `linear`;
        this.initAnimation();
      }
      this.driver?.stop();
      return e.observe(this);
    }
  };
  ul = e => e * 180 / Math.PI;
  dl = e => pl(ul(Math.atan2(e[1], e[0])));
  fl = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: e => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: dl,
    rotateZ: dl,
    skewX: e => ul(Math.atan(e[1])),
    skewY: e => ul(Math.atan(e[2])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[2])) / 2
  };
  pl = e => {
    e %= 360;
    if (e < 0) {
      e += 360;
    }
    return e;
  };
  ml = dl;
  hl = e => Math.sqrt(e[0] * e[0] + e[1] * e[1]);
  gl = e => Math.sqrt(e[4] * e[4] + e[5] * e[5]);
  _l = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: hl,
    scaleY: gl,
    scale: e => (hl(e) + gl(e)) / 2,
    rotateX: e => pl(ul(Math.atan2(e[6], e[5]))),
    rotateY: e => pl(ul(Math.atan2(-e[2], e[0]))),
    rotateZ: ml,
    rotate: ml,
    skewX: e => ul(Math.atan(e[4])),
    skewY: e => ul(Math.atan(e[1])),
    skew: e => (Math.abs(e[1]) + Math.abs(e[4])) / 2
  };
  vl = (e, t) => {
    let {
      transform: n = `none`
    } = getComputedStyle(e);
    return kt(n, t);
  };
  yl = [`transformPerspective`, `x`, `y`, `z`, `translateX`, `translateY`, `translateZ`, `scale`, `scaleX`, `scaleY`, `rotate`, `rotateX`, `rotateY`, `rotateZ`, `skew`, `skewX`, `skewY`];
  bl = new Set([...yl, `pathRotation`]);
  xl = e => e === yc || e === G;
  Sl = new Set([`x`, `y`, `z`]);
  Cl = yl.filter(e => !Sl.has(e));
  wl = {
    width: ({
      x: e
    }, {
      paddingLeft: t = `0`,
      paddingRight: n = `0`,
      boxSizing: r
    }) => {
      let i = e.max - e.min;
      if (r === `border-box`) {
        return i;
      } else {
        return i - parseFloat(t) - parseFloat(n);
      }
    },
    height: ({
      y: e
    }, {
      paddingTop: t = `0`,
      paddingBottom: n = `0`,
      boxSizing: r
    }) => {
      let i = e.max - e.min;
      if (r === `border-box`) {
        return i;
      } else {
        return i - parseFloat(t) - parseFloat(n);
      }
    },
    top: (e, {
      top: t
    }) => parseFloat(t),
    left: (e, {
      left: t
    }) => parseFloat(t),
    bottom: ({
      y: e
    }, {
      top: t
    }) => parseFloat(t) + (e.max - e.min),
    right: ({
      x: e
    }, {
      left: t
    }) => parseFloat(t) + (e.max - e.min),
    x: (e, {
      transform: t
    }) => kt(t, `x`),
    y: (e, {
      transform: t
    }) => kt(t, `y`)
  };
  wl.translateX = wl.x;
  wl.translateY = wl.y;
  Tl = new Set();
  El = false;
  Dl = false;
  Ol = false;
  kl = class {
    constructor(e, t, n, r, i, a = false) {
      this.state = `pending`;
      this.isAsync = false;
      this.needsMeasurement = false;
      this.unresolvedKeyframes = [...e];
      this.onComplete = t;
      this.name = n;
      this.motionValue = r;
      this.element = i;
      this.isAsync = a;
    }
    scheduleResolve() {
      this.state = `scheduled`;
      if (this.isAsync) {
        Tl.add(this);
        if (!El) {
          El = true;
          z.read(Nt);
          z.resolveKeyframes(Mt);
        }
      } else {
        this.readKeyframes();
        this.complete();
      }
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: e,
        name: t,
        element: n,
        motionValue: r
      } = this;
      if (e[0] === null) {
        let i = r?.get();
        let a = e[e.length - 1];
        if (i !== undefined) {
          e[0] = i;
        } else if (n && t) {
          let r = n.readValue(t, a);
          if (r != null) {
            e[0] = r;
          }
        }
        if (e[0] === undefined) {
          e[0] = a;
        }
        if (r && i === undefined) {
          r.set(e[0]);
        }
      }
      Dt(e);
    }
    setFinalKeyframe() {}
    measureInitialState() {}
    renderEndStyles() {}
    measureEndState() {}
    complete(e = false) {
      this.state = `complete`;
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, e);
      Tl.delete(this);
    }
    cancel() {
      if (this.state === `scheduled`) {
        Tl.delete(this);
        this.state = `pending`;
      }
    }
    resume() {
      if (this.state === `pending`) {
        this.scheduleResolve();
      }
    }
  };
  Al = e => e.startsWith(`--`);
  jl = {};
  Ml = It(() => f.ScrollTimeline !== undefined, `scrollTimeline`);
  Nl = It(() => f.ViewTimeline !== undefined, `viewTimeline`);
  Pl = It(() => {
    try {
      document.createElement(`div`).animate({
        opacity: 0
      }, {
        easing: `linear(0, 1)`
      });
    } catch {
      return false;
    }
    return true;
  }, `linearEasing`);
  Fl = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`;
  Il = {
    linear: `linear`,
    ease: `ease`,
    easeIn: `ease-in`,
    easeOut: `ease-out`,
    easeInOut: `ease-in-out`,
    circIn: Fl([0, 0.65, 0.55, 1]),
    circOut: Fl([0.55, 0, 1, 0.45]),
    backIn: Fl([0.31, 0.01, 0.66, -0.59]),
    backOut: Fl([0.33, 1.53, 0.69, 0.99])
  };
  Ll = class extends sl {
    constructor(e) {
      super();
      this.finishedTime = null;
      this.isStopped = false;
      this.manualStartTime = null;
      if (!e) {
        return;
      }
      let {
        element: t,
        name: n,
        keyframes: r,
        pseudoElement: i,
        allowFlatten: a = false,
        finalKeyframe: o,
        onComplete: s
      } = e;
      this.isPseudoElement = !!i;
      this.allowFlatten = a;
      this.options = e;
      e.type;
      let c = Bt(e);
      this.animation = Rt(t, n, r, c, i);
      if (c.autoplay === false) {
        this.animation.pause();
      }
      this.animation.onfinish = () => {
        this.finishedTime = this.time;
        if (!i) {
          let e = wt(r, this.options, o, this.speed);
          if (this.updateMotionValue) {
            this.updateMotionValue(e);
          }
          Ft(t, n, e);
          this.animation.cancel();
        }
        s?.();
        this.notifyFinished();
      };
    }
    play() {
      if (!this.isStopped) {
        this.manualStartTime = null;
        this.animation.play();
        if (this.state === `finished`) {
          this.updateFinished();
        }
      }
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.finish?.();
    }
    cancel() {
      try {
        this.animation.cancel();
      } catch {}
    }
    stop() {
      if (this.isStopped) {
        return;
      }
      this.isStopped = true;
      let {
        state: e
      } = this;
      if (e !== `idle` && e !== `finished`) {
        if (this.updateMotionValue) {
          this.updateMotionValue();
        } else {
          this.commitStyles();
        }
        if (!this.isPseudoElement) {
          this.cancel();
        }
      }
    }
    commitStyles() {
      let e = this.options?.element;
      if (!this.isPseudoElement && e?.isConnected) {
        this.animation.commitStyles?.();
      }
    }
    get duration() {
      let e = this.animation.effect?.getComputedTiming?.().duration || 0;
      return R(Number(e));
    }
    get iterationDuration() {
      let {
        delay: e = 0
      } = this.options || {};
      return this.duration + R(e);
    }
    get time() {
      return R(Number(this.animation.currentTime) || 0);
    }
    set time(e) {
      let t = this.finishedTime !== null;
      this.manualStartTime = null;
      this.finishedTime = null;
      this.animation.currentTime = L(e);
      if (t) {
        this.animation.pause();
      }
    }
    get speed() {
      return this.animation.playbackRate;
    }
    set speed(e) {
      if (e < 0) {
        this.finishedTime = null;
      }
      this.animation.playbackRate = e;
    }
    get state() {
      if (this.finishedTime === null) {
        return this.animation.playState;
      } else {
        return `finished`;
      }
    }
    get startTime() {
      return this.manualStartTime ?? Number(this.animation.startTime);
    }
    set startTime(e) {
      this.manualStartTime = this.animation.startTime = e;
    }
    attachTimeline({
      timeline: e,
      rangeStart: t,
      rangeEnd: n,
      observe: r
    }) {
      if (this.allowFlatten) {
        this.animation.effect?.updateTiming({
          easing: `linear`
        });
      }
      this.animation.onfinish = null;
      if (e && Ml()) {
        this.animation.timeline = e;
        if (t) {
          this.animation.rangeStart = t;
        }
        if (n) {
          this.animation.rangeEnd = n;
        }
        return I;
      } else {
        return r(this);
      }
    }
  };
  Rl = {
    anticipate: Qs,
    backInOut: Zs,
    circInOut: tc
  };
  zl = 10;
  Bl = class extends Ll {
    constructor(e) {
      Ht(e);
      Tt(e);
      super(e);
      if (e.startTime !== undefined && e.autoplay !== false) {
        this.startTime = e.startTime;
      }
      this.options = e;
    }
    updateMotionValue(e) {
      let {
        motionValue: t,
        onUpdate: n,
        onComplete: r,
        element: i,
        ...a
      } = this.options;
      if (!t) {
        return;
      }
      if (e !== undefined) {
        t.set(e);
        return;
      }
      let o = new ll({
        ...a,
        autoplay: false
      });
      let s = Math.max(zl, H.now() - this.startTime);
      let c = P(0, zl, s - zl);
      let l = o.sample(s).value;
      let {
        name: u
      } = this.options;
      if (i && u) {
        Ft(i, u, l);
      }
      t.setWithVelocity(o.sample(Math.max(0, s - c)).value, l, c);
      o.stop();
    }
  };
  Vl = new Set([`opacity`, `clipPath`, `filter`, `transform`]);
  Hl = /^(?:oklch|oklab|lab|lch|color|color-mix|light-dark)\(/;
  Ul = new Set([`color`, `backgroundColor`, `outlineColor`, `fill`, `stroke`, `borderColor`, `borderTopColor`, `borderRightColor`, `borderBottomColor`, `borderLeftColor`]);
  Wl = Pe(() => Object.hasOwnProperty.call(Element.prototype, `animate`));
  Gl = (e, t) => t !== `zIndex` && (typeof e == `number` || !!Array.isArray(e) || typeof e == `string` && (!!q.test(e) || e === `0`) && !e.startsWith(`url(`));
  Kl = 40;
  ql = class extends sl {
    constructor({
      autoplay: e = true,
      delay: t = 0,
      type: n = `keyframes`,
      repeat: r = 0,
      repeatDelay: i = 0,
      repeatType: a = `loop`,
      keyframes: o,
      name: s,
      motionValue: c,
      element: l,
      ...u
    }) {
      super();
      this.stop = () => {
        if (this._animation) {
          this._animation.stop();
          this.stopTimeline?.();
        }
        this.keyframeResolver?.cancel();
      };
      this.createdAt = H.now();
      let d = {
        autoplay: e,
        delay: t,
        type: n,
        repeat: r,
        repeatDelay: i,
        repeatType: a,
        name: s,
        motionValue: c,
        element: l,
        ...u
      };
      let f = l?.KeyframeResolver || kl;
      this.keyframeResolver = new f(o, (e, t, n) => this.onKeyframesResolved(e, t, d, !n), s, c, l);
      this.keyframeResolver?.scheduleResolve();
    }
    onKeyframesResolved(e, t, n, r) {
      this.keyframeResolver = undefined;
      let {
        name: i,
        type: a,
        velocity: o,
        delay: s,
        isHandoff: c,
        onUpdate: l
      } = n;
      this.resolvedAt = H.now();
      let u = true;
      if (!qt(e, i, a, o)) {
        u = false;
        if (F.instantAnimations || !s) {
          l?.(wt(e, n, t));
        }
        e[0] = e[e.length - 1];
        Ut(n);
        n.repeat = 0;
      }
      let d = {
        startTime: r ? this.resolvedAt && this.resolvedAt - this.createdAt > Kl ? this.resolvedAt : this.createdAt : undefined,
        finalKeyframe: t,
        ...n,
        keyframes: e
      };
      let f = u && !c && Gt(d);
      let p = d.motionValue?.owner?.current;
      let m;
      if (f) {
        try {
          m = new Bl({
            ...d,
            element: p
          });
        } catch {
          m = new ll(d);
        }
      } else {
        m = new ll(d);
      }
      m.finished.then(() => {
        this.notifyFinished();
      }).catch(I);
      this.pendingTimeline &&= (this.stopTimeline = m.attachTimeline(this.pendingTimeline), undefined);
      this._animation = m;
    }
    get finished() {
      if (this._animation) {
        return this.animation.finished;
      } else {
        return this._finished;
      }
    }
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
    get animation() {
      if (!this._animation) {
        this.keyframeResolver?.resume();
        Pt();
      }
      return this._animation;
    }
    get duration() {
      return this.animation.duration;
    }
    get iterationDuration() {
      return this.animation.iterationDuration;
    }
    get time() {
      return this.animation.time;
    }
    set time(e) {
      this.animation.time = e;
    }
    get speed() {
      return this.animation.speed;
    }
    get state() {
      return this.animation.state;
    }
    set speed(e) {
      this.animation.speed = e;
    }
    get startTime() {
      return this.animation.startTime;
    }
    attachTimeline(e) {
      if (this._animation) {
        this.stopTimeline = this.animation.attachTimeline(e);
      } else {
        this.pendingTimeline = e;
      }
      return () => this.stop();
    }
    play() {
      this.animation.play();
    }
    pause() {
      this.animation.pause();
    }
    complete() {
      this.animation.complete();
    }
    cancel() {
      if (this._animation) {
        this.animation.cancel();
      }
      this.keyframeResolver?.cancel();
    }
  };
  Jl = class {
    constructor(e) {
      this.stop = () => this.runAll(`stop`);
      this.animations = e.filter(Boolean);
    }
    get finished() {
      return Promise.all(this.animations.map(e => e.finished));
    }
    getAll(e) {
      return this.animations[0][e];
    }
    setAll(e, t) {
      for (let n = 0; n < this.animations.length; n++) {
        this.animations[n][e] = t;
      }
    }
    attachTimeline(e) {
      let t = this.animations.map(t => t.attachTimeline(e));
      return () => {
        t.forEach((e, t) => {
          if (e) {
            e();
          }
          this.animations[t].stop();
        });
      };
    }
    get time() {
      return this.getAll(`time`);
    }
    set time(e) {
      this.setAll(`time`, e);
    }
    get speed() {
      return this.getAll(`speed`);
    }
    set speed(e) {
      this.setAll(`speed`, e);
    }
    get state() {
      return this.getAll(`state`);
    }
    get startTime() {
      return this.getAll(`startTime`);
    }
    get duration() {
      return Jt(this.animations, `duration`);
    }
    get iterationDuration() {
      return Jt(this.animations, `iterationDuration`);
    }
    runAll(e) {
      this.animations.forEach(t => t[e]());
    }
    play() {
      this.runAll(`play`);
    }
    pause() {
      this.runAll(`pause`);
    }
    cancel() {
      this.runAll(`cancel`);
    }
    complete() {
      this.runAll(`complete`);
    }
  };
  Yl = class extends Jl {
    then(e, t) {
      return this.finished.finally(e).then(() => {});
    }
  };
  Xl = 30;
  Zl = e => !isNaN(parseFloat(e));
  Ql = {
    current: undefined
  };
  $l = class {
    constructor(e, t = {}) {
      this.canTrackVelocity = null;
      this.events = {};
      this.updateAndNotify = e => {
        let t = H.now();
        if (this.updatedAt !== t) {
          this.setPrevFrameValue();
        }
        this.prev = this.current;
        this.setCurrent(e);
        if (this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents)) {
          for (let e of this.dependents) {
            e.dirty();
          }
        }
      };
      this.hasAnimated = false;
      this.setCurrent(e);
      this.owner = t.owner;
    }
    setCurrent(e) {
      this.current = e;
      this.updatedAt = H.now();
      if (this.canTrackVelocity === null && e !== undefined) {
        this.canTrackVelocity = Zl(this.current);
      }
    }
    setPrevFrameValue(e = this.current) {
      this.prevFrameValue = e;
      this.prevUpdatedAt = this.updatedAt;
    }
    onChange(e) {
      return this.on(`change`, e);
    }
    on(e, t) {
      this.events[e] ||= new Vs();
      let n = this.events[e].add(t);
      if (e === `change`) {
        return () => {
          n();
          z.read(() => {
            if (!this.events.change.getSize()) {
              this.stop();
            }
          });
        };
      } else {
        return n;
      }
    }
    clearListeners() {
      for (let e in this.events) {
        this.events[e].clear();
      }
    }
    attach(e, t) {
      this.passiveEffect = e;
      this.stopPassiveEffect = t;
    }
    set(e) {
      if (this.passiveEffect) {
        this.passiveEffect(e, this.updateAndNotify);
      } else {
        this.updateAndNotify(e);
      }
    }
    setWithVelocity(e, t, n) {
      this.set(t);
      this.prev = undefined;
      this.prevFrameValue = e;
      this.prevUpdatedAt = this.updatedAt - n;
    }
    jump(e, t = true) {
      this.updateAndNotify(e);
      this.prev = e;
      this.prevUpdatedAt = this.prevFrameValue = undefined;
      if (t) {
        this.stop();
      }
      if (this.stopPassiveEffect) {
        this.stopPassiveEffect();
      }
    }
    dirty() {
      this.events.change?.notify(this.current);
    }
    addDependent(e) {
      this.dependents ||= new Set();
      this.dependents.add(e);
    }
    removeDependent(e) {
      if (this.dependents) {
        this.dependents.delete(e);
      }
    }
    get() {
      if (Ql.current) {
        Ql.current.push(this);
      }
      return this.current;
    }
    getPrevious() {
      return this.prev;
    }
    getVelocity() {
      let e = H.now();
      if (!this.canTrackVelocity || this.prevFrameValue === undefined || e - this.updatedAt > Xl) {
        return 0;
      }
      let t = Math.min(this.updatedAt - this.prevUpdatedAt, Xl);
      return Hs(parseFloat(this.current) - parseFloat(this.prevFrameValue), t);
    }
    start(e) {
      this.stop();
      return new Promise(t => {
        this.hasAnimated = true;
        this.animation = e(t);
        if (this.events.animationStart) {
          this.events.animationStart.notify();
        }
      }).then(() => {
        if (this.events.animationComplete) {
          this.events.animationComplete.notify();
        }
        this.clearAnimation();
      });
    }
    stop() {
      if (this.animation) {
        this.animation.stop();
        if (this.events.animationCancel) {
          this.events.animationCancel.notify();
        }
      }
      this.clearAnimation();
    }
    isAnimating() {
      return !!this.animation;
    }
    clearAnimation() {
      delete this.animation;
    }
    destroy() {
      this.dependents?.clear();
      this.events.destroy?.notify();
      this.clearListeners();
      this.stop();
      if (this.stopPassiveEffect) {
        this.stopPassiveEffect();
      }
    }
  };
  eu = {
    type: `spring`,
    stiffness: 500,
    damping: 25,
    restSpeed: 10
  };
  tu = e => ({
    type: `spring`,
    stiffness: 550,
    damping: e === 0 ? Math.sqrt(550) * 2 : 30,
    restSpeed: 10
  });
  nu = {
    type: `keyframes`,
    duration: 0.8
  };
  ru = {
    type: `keyframes`,
    ease: [0.25, 0.1, 0.35, 1],
    duration: 0.3
  };
  iu = (e, {
    keyframes: t
  }) => t.length > 2 ? nu : bl.has(e) ? e.startsWith(`scale`) ? tu(t[1]) : eu : ru;
  au = new Set([`when`, `delay`, `delayChildren`, `staggerChildren`, `staggerDirection`, `repeat`, `repeatType`, `repeatDelay`, `from`, `elapsed`]);
  ou = (e, t, n, r = {}, i, a) => o => {
    let s = Zt(r, e) || {};
    let c = s.delay || r.delay || 0;
    let {
      elapsed: l = 0
    } = r;
    l -= L(c);
    let u = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: `easeOut`,
      velocity: t.getVelocity(),
      ...s,
      delay: -l,
      onUpdate: e => {
        t.set(e);
        if (s.onUpdate) {
          s.onUpdate(e);
        }
      },
      onComplete: () => {
        o();
        if (s.onComplete) {
          s.onComplete();
        }
      },
      name: e,
      motionValue: t,
      element: a ? undefined : i
    };
    if (!Qt(s)) {
      Object.assign(u, iu(e, u));
    }
    u.duration &&= L(u.duration);
    u.repeatDelay &&= L(u.repeatDelay);
    if (u.from !== undefined) {
      u.keyframes[0] = u.from;
    }
    let d = false;
    if (u.type === false || u.duration === 0 && !u.repeatDelay) {
      Ut(u);
      if (u.delay === 0) {
        d = true;
      }
    }
    if (F.instantAnimations || F.skipAnimations || i?.shouldSkipAnimations || s.skipAnimations) {
      d = true;
      Ut(u);
      u.delay = 0;
    }
    u.allowFlatten = !s.type && !s.ease;
    if (d && !a && t.get() !== undefined) {
      let e = wt(u.keyframes, s);
      if (e !== undefined) {
        z.update(() => {
          u.onUpdate(e);
          u.onComplete();
        });
        return;
      }
    }
    if (s.isSync) {
      return new ll(u);
    } else {
      return new ql(u);
    }
  };
  su = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
  cu = new Set([`width`, `height`, `top`, `left`, `right`, `bottom`, ...yl]);
  lu = e => Array.isArray(e);
  X = e => !!e && !!e.getVelocity;
  uu = `framerAppearId`;
  du = `data-${un(uu)}`;
  fu = e => t => t.test(e);
  pu = [yc, G, W, U, Nc, Mc, {
    test: e => e === `auto`,
    parse: e => e
  }];
  mu = e => pu.find(fu(e));
  hu = {
    rotate: U,
    pathRotation: U,
    rotateX: U,
    rotateY: U,
    rotateZ: U,
    scale: xc,
    scaleX: xc,
    scaleY: xc,
    scaleZ: xc,
    skew: U,
    skewX: U,
    skewY: U,
    distance: G,
    translateX: G,
    translateY: G,
    translateZ: G,
    x: G,
    y: G,
    z: G,
    perspective: G,
    transformPerspective: G,
    opacity: bc,
    originX: Pc,
    originY: Pc,
    originZ: G
  };
  gu = {
    ...yc,
    transform: Math.round
  };
  _u = {
    borderWidth: G,
    borderTopWidth: G,
    borderRightWidth: G,
    borderBottomWidth: G,
    borderLeftWidth: G,
    borderRadius: G,
    borderTopLeftRadius: G,
    borderTopRightRadius: G,
    borderBottomRightRadius: G,
    borderBottomLeftRadius: G,
    width: G,
    maxWidth: G,
    height: G,
    maxHeight: G,
    top: G,
    right: G,
    bottom: G,
    left: G,
    inset: G,
    insetBlock: G,
    insetBlockStart: G,
    insetBlockEnd: G,
    insetInline: G,
    insetInlineStart: G,
    insetInlineEnd: G,
    padding: G,
    paddingTop: G,
    paddingRight: G,
    paddingBottom: G,
    paddingLeft: G,
    paddingBlock: G,
    paddingBlockStart: G,
    paddingBlockEnd: G,
    paddingInline: G,
    paddingInlineStart: G,
    paddingInlineEnd: G,
    margin: G,
    marginTop: G,
    marginRight: G,
    marginBottom: G,
    marginLeft: G,
    marginBlock: G,
    marginBlockStart: G,
    marginBlockEnd: G,
    marginInline: G,
    marginInlineStart: G,
    marginInlineEnd: G,
    fontSize: G,
    backgroundPositionX: G,
    backgroundPositionY: G,
    ...hu,
    zIndex: gu,
    fillOpacity: bc,
    strokeOpacity: bc,
    numOctaves: gu
  };
  vu = new Set([`brightness`, `contrast`, `saturate`, `opacity`]);
  yu = /\b([a-z-]*)\(.*?\)/gu;
  bu = {
    ...q,
    getAnimatableNone: e => {
      let t = e.match(yu);
      if (t) {
        return t.map(_n).join(` `);
      } else {
        return e;
      }
    }
  };
  xu = {
    ...q,
    getAnimatableNone: e => {
      let t = q.parse(e);
      return q.createTransformer(e)(t.map(e => typeof e == `number` ? 0 : typeof e == `object` ? {
        ...e,
        alpha: 1
      } : e));
    }
  };
  Su = {
    ..._u,
    color: K,
    backgroundColor: K,
    outlineColor: K,
    fill: K,
    stroke: K,
    borderColor: K,
    borderTopColor: K,
    borderRightColor: K,
    borderBottomColor: K,
    borderLeftColor: K,
    filter: bu,
    WebkitFilter: bu,
    mask: xu,
    WebkitMask: xu
  };
  Cu = e => Su[e];
  wu = new Set([bu, xu]);
  Tu = new Set([`auto`, `none`, `0`]);
  Eu = class extends kl {
    constructor(e, t, n, r, i) {
      super(e, t, n, r, i, true);
    }
    readKeyframes() {
      let {
        unresolvedKeyframes: e,
        element: t,
        name: n
      } = this;
      if (!t || !t.current) {
        return;
      }
      super.readKeyframes();
      for (let n = 0; n < e.length; n++) {
        let r = e[n];
        if (typeof r == `string` && (r = r.trim(), _c(r))) {
          let i = en(r, t.current);
          if (i !== undefined) {
            e[n] = i;
          }
          if (n === e.length - 1) {
            this.finalKeyframe = r;
          }
        }
      }
      this.resolveNoneKeyframes();
      if (!cu.has(n) || e.length !== 2) {
        return;
      }
      let [r, i] = e;
      let a = mu(r);
      let o = mu(i);
      if (Ve(r) !== Ve(i) && wl[n]) {
        this.needsMeasurement = true;
        return;
      }
      if (a !== o) {
        if (xl(a) && xl(o)) {
          for (let t = 0; t < e.length; t++) {
            let n = e[t];
            if (typeof n == `string`) {
              e[t] = parseFloat(n);
            }
          }
        } else if (wl[n]) {
          this.needsMeasurement = true;
        }
      }
    }
    resolveNoneKeyframes() {
      let {
        unresolvedKeyframes: e,
        name: t
      } = this;
      let n = [];
      for (let t = 0; t < e.length; t++) {
        if (e[t] === null || yn(e[t])) {
          n.push(t);
        }
      }
      if (n.length) {
        bn(e, n, t);
      }
    }
    measureInitialState() {
      let {
        element: e,
        unresolvedKeyframes: t,
        name: n
      } = this;
      if (!e || !e.current) {
        return;
      }
      if (n === `height`) {
        this.suspendedScrollY = f.pageYOffset;
      }
      this.measuredOrigin = wl[n](e.measureViewportBox(), f.getComputedStyle(e.current));
      t[0] = this.measuredOrigin;
      let r = t[t.length - 1];
      if (r !== undefined) {
        e.getValue(n, r).jump(r, false);
      }
    }
    measureEndState() {
      let {
        element: e,
        name: t,
        unresolvedKeyframes: n
      } = this;
      if (!e || !e.current) {
        return;
      }
      let r = e.getValue(t);
      if (r) {
        r.jump(this.measuredOrigin, false);
      }
      let i = n.length - 1;
      let a = n[i];
      n[i] = wl[t](e.measureViewportBox(), f.getComputedStyle(e.current));
      if (a !== null && this.finalKeyframe === undefined) {
        this.finalKeyframe = a;
      }
      if (this.removedTransforms?.length) {
        this.removedTransforms.forEach(([t, n]) => {
          e.getValue(t).set(n);
        });
      }
      this.resolveNoneKeyframes();
    }
  };
  Du = [`borderTopLeftRadius`, `borderTopRightRadius`, `borderBottomRightRadius`, `borderBottomLeftRadius`];
  [...Du];
  Ou = (e, t) => t && typeof e == `number` ? t.transform(e) : e;
  ({
    schedule: ku,
    cancel: Au
  } = ze(queueMicrotask, false));
  Z = {
    x: false,
    y: false
  };
  ju = (e, t) => t ? e === t || ju(e, t.parentElement) : false;
  Mu = e => e.pointerType === `mouse` ? typeof e.button != `number` || e.button <= 0 : e.isPrimary !== false;
  Nu = new Set([`BUTTON`, `INPUT`, `SELECT`, `TEXTAREA`, `A`]);
  Pu = new Set([`INPUT`, `SELECT`, `TEXTAREA`]);
  Fu = new WeakSet();
  Iu = (e, t) => {
    let n = e.currentTarget;
    if (!n) {
      return;
    }
    let r = An(() => {
      if (Fu.has(n)) {
        return;
      }
      jn(n, `down`);
      let e = An(() => {
        jn(n, `up`);
      });
      n.addEventListener(`keyup`, e, t);
      n.addEventListener(`blur`, () => jn(n, `cancel`), t);
    });
    n.addEventListener(`keydown`, r, t);
    n.addEventListener(`blur`, () => n.removeEventListener(`keydown`, r), t);
  };
  Lu = new WeakSet();
  Ru = new WeakMap();
  Bu = (e, t, n) => (r, i) => i && i[0] ? i[0][`${e}Size`] : Pn(r) && `getBBox` in r ? r.getBBox()[t] : r[n];
  Vu = Bu(`inline`, `width`, `offsetWidth`);
  Hu = Bu(`block`, `height`, `offsetHeight`);
  Uu = new Set();
  Gu = {
    value: null,
    addProjectionMetrics: null
  };
  Ku = [...pu, K, q];
  qu = e => Ku.find(fu(e));
  Ju = () => ({
    translate: 0,
    scale: 1,
    origin: 0,
    originPoint: 0
  });
  Yu = () => ({
    x: Ju(),
    y: Ju()
  });
  Xu = () => ({
    min: 0,
    max: 0
  });
  Q = () => ({
    x: Xu(),
    y: Xu()
  });
  Zu = new WeakMap();
  Qu = [`animate`, `whileInView`, `whileFocus`, `whileHover`, `whileTap`, `whileDrag`, `exit`];
  $u = [`initial`, ...Qu];
  ed = {
    current: null
  };
  td = {
    current: false
  };
  nd = f !== undefined;
  rd = [`AnimationStart`, `AnimationComplete`, `Update`, `BeforeLayoutMeasure`, `LayoutMeasure`, `LayoutAnimationStart`, `LayoutAnimationComplete`];
  id = {};
  ad = class {
    scrapeMotionValuesFromProps(e, t, n) {
      return {};
    }
    constructor({
      parent: e,
      props: t,
      presenceContext: n,
      reducedMotionConfig: r,
      skipAnimations: i,
      blockInitialAnimation: a,
      visualState: o
    }, s = {}) {
      this.current = null;
      this.children = new Set();
      this.isVariantNode = false;
      this.isControllingVariants = false;
      this.shouldReduceMotion = null;
      this.shouldSkipAnimations = false;
      this.values = new Map();
      this.KeyframeResolver = kl;
      this.features = {};
      this.valueSubscriptions = new Map();
      this.prevMotionValues = {};
      this.hasBeenMounted = false;
      this.events = {};
      this.propEventSubscriptions = {};
      this.notifyUpdate = () => this.notify(`Update`, this.latestValues);
      this.render = () => {
        if (this.current) {
          this.triggerBuild();
          this.renderInstance(this.current, this.renderState, this.props.style, this.projection);
        }
      };
      this.renderScheduledAt = 0;
      this.scheduleRender = () => {
        let e = H.now();
        if (this.renderScheduledAt < e) {
          this.renderScheduledAt = e;
          z.render(this.render, false, true);
        }
      };
      let {
        latestValues: c,
        renderState: l
      } = o;
      this.latestValues = c;
      this.baseTarget = {
        ...c
      };
      this.initialValues = t.initial ? {
        ...c
      } : {};
      this.renderState = l;
      this.parent = e;
      this.props = t;
      this.presenceContext = n;
      this.depth = e ? e.depth + 1 : 0;
      this.reducedMotionConfig = r;
      this.skipAnimationsConfig = i;
      this.options = s;
      this.blockInitialAnimation = !!a;
      this.isControllingVariants = er(t);
      this.isVariantNode = tr(t);
      if (this.isVariantNode) {
        this.variantChildren = new Set();
      }
      this.manuallyAnimateOnMount = !!e && !!e.current;
      let {
        willChange: u,
        ...d
      } = this.scrapeMotionValuesFromProps(t, {}, this);
      for (let e in d) {
        let t = d[e];
        if (c[e] !== undefined && X(t)) {
          t.set(c[e]);
        }
      }
    }
    mount(e) {
      if (this.hasBeenMounted) {
        for (let e in this.initialValues) {
          this.values.get(e)?.jump(this.initialValues[e]);
          this.latestValues[e] = this.initialValues[e];
        }
      }
      this.current = e;
      Zu.set(e, this);
      if (this.projection && !this.projection.instance) {
        this.projection.mount(e);
      }
      if (this.parent && this.isVariantNode && !this.isControllingVariants) {
        this.removeFromVariantTree = this.parent.addVariantChild(this);
      }
      this.values.forEach((e, t) => this.bindToMotionValue(t, e));
      if (this.reducedMotionConfig === `never`) {
        this.shouldReduceMotion = false;
      } else if (this.reducedMotionConfig === `always`) {
        this.shouldReduceMotion = true;
      } else {
        if (!td.current) {
          rr();
        }
        this.shouldReduceMotion = ed.current;
      }
      this.shouldSkipAnimations = this.skipAnimationsConfig ?? false;
      this.parent?.addChild(this);
      this.update(this.props, this.presenceContext);
      this.hasBeenMounted = true;
    }
    unmount() {
      if (this.projection) {
        this.projection.unmount();
      }
      B(this.notifyUpdate);
      B(this.render);
      this.valueSubscriptions.forEach(e => e());
      this.valueSubscriptions.clear();
      if (this.removeFromVariantTree) {
        this.removeFromVariantTree();
      }
      this.parent?.removeChild(this);
      for (let e in this.events) {
        this.events[e].clear();
      }
      for (let e in this.features) {
        let t = this.features[e];
        if (t) {
          t.unmount();
          t.isMounted = false;
        }
      }
      this.current = null;
    }
    addChild(e) {
      this.children.add(e);
      this.enteringChildren ??= new Set();
      this.enteringChildren.add(e);
    }
    removeChild(e) {
      this.children.delete(e);
      if (this.enteringChildren) {
        this.enteringChildren.delete(e);
      }
    }
    bindToMotionValue(e, t) {
      if (this.valueSubscriptions.has(e)) {
        this.valueSubscriptions.get(e)();
      }
      if (t.accelerate && Vl.has(e) && this.current instanceof HTMLElement) {
        let {
          factory: n,
          keyframes: r,
          times: i,
          ease: a,
          duration: o
        } = t.accelerate;
        let s = new Ll({
          element: this.current,
          name: e,
          keyframes: r,
          times: i,
          ease: a,
          duration: L(o)
        });
        let c = n(s);
        this.valueSubscriptions.set(e, () => {
          c();
          s.cancel();
        });
        return;
      }
      let n = bl.has(e);
      if (n && this.onBindTransform) {
        this.onBindTransform();
      }
      let r = t.on(`change`, t => {
        this.latestValues[e] = t;
        if (this.props.onUpdate) {
          z.preRender(this.notifyUpdate);
        }
        if (n && this.projection) {
          this.projection.isTransformDirty = true;
        }
        this.scheduleRender();
      });
      let i;
      if (f !== undefined && f.MotionCheckAppearSync) {
        i = f.MotionCheckAppearSync(this, e, t);
      }
      this.valueSubscriptions.set(e, () => {
        r();
        if (i) {
          i();
        }
      });
    }
    sortNodePosition(e) {
      if (!this.current || !this.sortInstanceNodePosition || this.type !== e.type) {
        return 0;
      } else {
        return this.sortInstanceNodePosition(this.current, e.current);
      }
    }
    updateFeatures() {
      let e = `animation`;
      for (e in id) {
        let t = id[e];
        if (!t) {
          continue;
        }
        let {
          isEnabled: n,
          Feature: r
        } = t;
        if (!this.features[e] && r && n(this.props)) {
          this.features[e] = new r(this);
        }
        if (this.features[e]) {
          let t = this.features[e];
          if (t.isMounted) {
            t.update();
          } else {
            t.mount();
            t.isMounted = true;
          }
        }
      }
    }
    triggerBuild() {
      this.build(this.renderState, this.latestValues, this.props);
    }
    measureViewportBox() {
      if (this.current) {
        return this.measureInstanceViewportBox(this.current, this.props);
      } else {
        return Q();
      }
    }
    getStaticValue(e) {
      return this.latestValues[e];
    }
    setStaticValue(e, t) {
      this.latestValues[e] = t;
    }
    update(e, t) {
      if (e.transformTemplate || this.props.transformTemplate) {
        this.scheduleRender();
      }
      this.prevProps = this.props;
      this.props = e;
      this.prevPresenceContext = this.presenceContext;
      this.presenceContext = t;
      for (let t = 0; t < rd.length; t++) {
        let n = rd[t];
        if (this.propEventSubscriptions[n]) {
          this.propEventSubscriptions[n]();
          delete this.propEventSubscriptions[n];
        }
        let r = e[`on${n}`];
        if (r) {
          this.propEventSubscriptions[n] = this.on(n, r);
        }
      }
      this.prevMotionValues = nr(this, this.scrapeMotionValuesFromProps(e, this.prevProps || {}, this), this.prevMotionValues);
      if (this.handleChildMotionValue) {
        this.handleChildMotionValue();
      }
    }
    getProps() {
      return this.props;
    }
    getVariant(e) {
      if (this.props.variants) {
        return this.props.variants[e];
      } else {
        return undefined;
      }
    }
    getDefaultTransition() {
      return this.props.transition;
    }
    getTransformPagePoint() {
      return this.props.transformPagePoint;
    }
    getClosestVariantNode() {
      if (this.isVariantNode) {
        return this;
      } else if (this.parent) {
        return this.parent.getClosestVariantNode();
      } else {
        return undefined;
      }
    }
    addVariantChild(e) {
      let t = this.getClosestVariantNode();
      if (t) {
        if (t.variantChildren) {
          t.variantChildren.add(e);
        }
        return () => t.variantChildren.delete(e);
      }
    }
    addValue(e, t) {
      let n = this.values.get(e);
      if (t !== n) {
        if (n) {
          this.removeValue(e);
        }
        this.bindToMotionValue(e, t);
        this.values.set(e, t);
        this.latestValues[e] = t.get();
      }
    }
    removeValue(e) {
      this.values.delete(e);
      let t = this.valueSubscriptions.get(e);
      if (t) {
        t();
        this.valueSubscriptions.delete(e);
      }
      delete this.latestValues[e];
      this.removeValueFromRenderState(e, this.renderState);
    }
    hasValue(e) {
      return this.values.has(e);
    }
    getValue(e, t) {
      if (this.props.values && this.props.values[e]) {
        return this.props.values[e];
      }
      let n = this.values.get(e);
      if (n === undefined && t !== undefined) {
        n = D(t === null ? undefined : t, {
          owner: this
        });
        this.addValue(e, n);
      }
      return n;
    }
    readValue(e, t) {
      let n = this.latestValues[e] !== undefined || !this.current ? this.latestValues[e] : this.getBaseTargetFromProps(this.props, e) ?? this.readValueFromInstance(this.current, e, this.options);
      if (n != null) {
        if (typeof n == `string` && (Is(n) || Rs(n))) {
          n = parseFloat(n);
        } else if (!qu(n) && q.test(t)) {
          n = vn(e, t);
        }
        this.setBaseTarget(e, X(n) ? n.get() : n);
      }
      if (X(n)) {
        return n.get();
      } else {
        return n;
      }
    }
    setBaseTarget(e, t) {
      this.baseTarget[e] = t;
    }
    getBaseTarget(e) {
      let {
        initial: t
      } = this.props;
      let n;
      if (typeof t == `string` || typeof t == `object`) {
        let r = nn(this.props, t, this.presenceContext?.custom);
        if (r) {
          n = r[e];
        }
      }
      if (t && n !== undefined) {
        return n;
      }
      let r = this.getBaseTargetFromProps(this.props, e);
      if (r !== undefined && !X(r)) {
        return r;
      } else if (this.initialValues[e] !== undefined && n === undefined) {
        return undefined;
      } else {
        return this.baseTarget[e];
      }
    }
    on(e, t) {
      this.events[e] ||= new Vs();
      return this.events[e].add(t);
    }
    notify(e, ...t) {
      if (this.events[e]) {
        this.events[e].notify(...t);
      }
    }
    scheduleRenderMicrotask() {
      ku.render(this.render);
    }
  };
  od = class extends ad {
    constructor() {
      super(...arguments);
      this.KeyframeResolver = Eu;
    }
    sortInstanceNodePosition(e, t) {
      if (e.compareDocumentPosition(t) & 2) {
        return 1;
      } else {
        return -1;
      }
    }
    getBaseTargetFromProps(e, t) {
      let n = e.style;
      if (n) {
        return n[t];
      } else {
        return undefined;
      }
    }
    removeValueFromRenderState(e, {
      vars: t,
      style: n
    }) {
      delete t[e];
      delete n[e];
    }
    handleChildMotionValue() {
      if (this.childSubscription) {
        this.childSubscription();
        delete this.childSubscription;
      }
      let {
        children: e
      } = this.props;
      if (X(e)) {
        this.childSubscription = e.on(`change`, e => {
          if (this.current) {
            this.current.textContent = `${e}`;
          }
        });
      }
    }
  };
  sd = class {
    constructor(e) {
      this.isMounted = false;
      this.node = e;
    }
    update() {}
  };
  cd = 0.999999999999;
  ld = 1.0000000000001;
  ud = {
    x: `translateX`,
    y: `translateY`,
    z: `translateZ`,
    transformPerspective: `perspective`
  };
  dd = yl.length;
  fd = {
    correct: (e, t) => {
      if (!t.target) {
        return e;
      }
      if (typeof e == `string`) {
        if (G.test(e)) {
          e = parseFloat(e);
        } else {
          return e;
        }
      }
      return `${Dr(e, t.target.x)}% ${Dr(e, t.target.y)}%`;
    }
  };
  pd = {
    correct: (e, {
      treeScale: t,
      projectionDelta: n
    }) => {
      let r = e;
      let i = q.parse(e);
      if (i.length > 5) {
        return r;
      }
      let a = q.createTransformer(e);
      let o = typeof i[0] == `number` ? 0 : 1;
      let s = n.x.scale * t.x;
      let c = n.y.scale * t.y;
      i[0 + o] /= s;
      i[1 + o] /= c;
      let l = J(s, c, 0.5);
      if (typeof i[2 + o] == `number`) {
        i[2 + o] /= l;
      }
      if (typeof i[3 + o] == `number`) {
        i[3 + o] /= l;
      }
      return a(i);
    }
  };
  md = {
    borderRadius: {
      ...fd,
      applyTo: [...Du]
    },
    borderTopLeftRadius: fd,
    borderTopRightRadius: fd,
    borderBottomLeftRadius: fd,
    borderBottomRightRadius: fd,
    boxShadow: pd
  };
  hd = class extends od {
    constructor() {
      super(...arguments);
      this.type = `html`;
      this.renderInstance = Er;
    }
    readValueFromInstance(e, t) {
      if (bl.has(t)) {
        if (this.projection?.isProjecting) {
          return Ot(t);
        } else {
          return vl(e, t);
        }
      }
      {
        let n = jr(e);
        let r = (hc(t) ? n.getPropertyValue(t) : n[t]) || 0;
        if (typeof r == `string`) {
          return r.trim();
        } else {
          return r;
        }
      }
    }
    measureInstanceViewportBox(e, {
      transformPagePoint: t
    }) {
      return Sr(e, t);
    }
    build(e, t, n) {
      Tr(e, t, n.transformTemplate);
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return Ar(e, t, n);
    }
  };
  gd = class extends ad {
    constructor() {
      super(...arguments);
      this.type = `object`;
    }
    readValueFromInstance(e, t) {
      if (Mr(t, e)) {
        let n = e[t];
        if (typeof n == `string` || typeof n == `number`) {
          return n;
        }
      }
    }
    getBaseTargetFromProps() {}
    removeValueFromRenderState(e, t) {
      delete t.output[e];
    }
    measureInstanceViewportBox() {
      return Q();
    }
    build(e, t) {
      Object.assign(e.output, t);
    }
    renderInstance(e, {
      output: t
    }) {
      Object.assign(e, t);
    }
    sortInstanceNodePosition() {
      return 0;
    }
  };
  _d = {
    offset: `stroke-dashoffset`,
    array: `stroke-dasharray`
  };
  vd = {
    offset: `strokeDashoffset`,
    array: `strokeDasharray`
  };
  yd = [`offsetDistance`, `offsetPath`, `offsetRotate`, `offsetAnchor`];
  bd = new Set([`baseFrequency`, `diffuseConstant`, `kernelMatrix`, `kernelUnitLength`, `keySplines`, `keyTimes`, `limitingConeAngle`, `markerHeight`, `markerWidth`, `numOctaves`, `targetX`, `targetY`, `surfaceScale`, `specularConstant`, `specularExponent`, `stdDeviation`, `tableValues`, `viewBox`, `gradientTransform`, `pathLength`, `startOffset`, `textLength`, `lengthAdjust`]);
  xd = e => typeof e == `string` && e.toLowerCase() === `svg`;
  Sd = class extends od {
    constructor() {
      super(...arguments);
      this.type = `svg`;
      this.isSVGTag = false;
      this.measureInstanceViewportBox = Q;
    }
    getBaseTargetFromProps(e, t) {
      return e[t];
    }
    readValueFromInstance(e, t) {
      if (bl.has(t)) {
        let e = Cu(t);
        return e && e.default || 0;
      }
      t = bd.has(t) ? t : un(t);
      return e.getAttribute(t);
    }
    scrapeMotionValuesFromProps(e, t, n) {
      return Ir(e, t, n);
    }
    build(e, t, n) {
      Pr(e, t, this.isSVGTag, n.transformTemplate, n.style);
    }
    renderInstance(e, t, n, r) {
      Fr(e, t, n, r);
    }
    mount(e) {
      this.isSVGTag = xd(e.tagName);
      super.mount(e);
    }
  };
  Cd = $u.length;
  wd = [...Qu].reverse();
  Td = Qu.length;
  Ed = 0.0001;
  Dd = 1 - Ed;
  Od = 1 + Ed;
  kd = 0.01;
  Ad = 0 - kd;
  jd = 0 + kd;
  Md = [`x`, `scaleX`, `originX`];
  Nd = [`y`, `scaleY`, `originY`];
  Pd = Du.length;
  Fd = e => typeof e == `string` ? parseFloat(e) : e;
  Id = e => typeof e == `number` || G.test(e);
  Ld = mi(0, 0.5, ec);
  Rd = mi(0.5, 0.95, I);
  zd = (e, t) => e.depth - t.depth;
  Bd = class {
    constructor() {
      this.children = [];
      this.isDirty = false;
    }
    add(e) {
      je(this.children, e);
      this.isDirty = true;
    }
    remove(e) {
      Me(this.children, e);
      this.isDirty = true;
    }
    forEach(e) {
      if (this.isDirty) {
        this.children.sort(zd);
      }
      this.isDirty = false;
      this.children.forEach(e);
    }
  };
  Vd = class {
    constructor() {
      this.members = [];
    }
    add(e) {
      je(this.members, e);
      for (let t = this.members.length - 1; t >= 0; t--) {
        let n = this.members[t];
        if (n === e || n === this.lead || n === this.prevLead) {
          continue;
        }
        let r = n.instance;
        if ((!r || r.isConnected === false) && !n.snapshot) {
          Me(this.members, n);
          n.unmount();
        }
      }
      e.scheduleRender();
    }
    remove(e) {
      Me(this.members, e);
      if (e === this.prevLead) {
        this.prevLead = undefined;
      }
      if (e === this.lead) {
        let e = this.members[this.members.length - 1];
        if (e) {
          this.promote(e);
        }
      }
    }
    relegate(e) {
      for (let t = this.members.indexOf(e) - 1; t >= 0; t--) {
        let e = this.members[t];
        if (e.isPresent !== false && e.instance?.isConnected !== false) {
          this.promote(e);
          return true;
        }
      }
      return false;
    }
    promote(e, t) {
      let n = this.lead;
      if (e !== n && (this.prevLead = n, this.lead = e, e.show(), n)) {
        n.updateSnapshot();
        e.scheduleRender();
        let {
          layoutDependency: r
        } = n.options;
        let {
          layoutDependency: i
        } = e.options;
        if (r === undefined || r !== i) {
          e.resumeFrom = n;
          if (t) {
            n.preserveOpacity = true;
          }
          if (n.snapshot) {
            e.snapshot = n.snapshot;
            e.snapshot.latestValues = n.animationValues || n.latestValues;
          }
          if (e.root?.isUpdating) {
            e.isLayoutDirty = true;
          }
        }
        if (e.options.crossfade === false) {
          n.hide();
        }
      }
    }
    exitAnimationComplete() {
      this.members.forEach(e => {
        e.options.onExitComplete?.();
        e.resumingFrom?.options.onExitComplete?.();
      });
    }
    scheduleRender() {
      this.members.forEach(e => e.instance && e.scheduleRender(false));
    }
    removeLeadSnapshot() {
      if (this.lead?.snapshot) {
        this.lead.snapshot = undefined;
      }
    }
  };
  Hd = {
    hasAnimatedSinceResize: true,
    hasEverUpdated: false
  };
  Ud = {
    nodes: 0,
    calculatedTargetDeltas: 0,
    calculatedProjections: 0
  };
  Wd = [``, `X`, `Y`, `Z`];
  Gd = 1000;
  Kd = 0;
  qd = {
    duration: 0.45,
    ease: [0.4, 0, 0.1, 1]
  };
  Jd = e => s !== undefined && s.userAgent && s.userAgent.toLowerCase().includes(e);
  Yd = Jd(`applewebkit/`) && !Jd(`chrome/`) ? Math.round : I;
  Xd = xi({
    attachResizeListener: (e, t) => gi(e, `resize`, t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0
    }),
    checkIsScrollRoot: () => true
  });
  Zd = e => !e.isLayoutDirty && e.willUpdate(false);
  Qd = {
    current: undefined
  };
  $d = xi({
    measureScroll: e => ({
      x: e.scrollLeft,
      y: e.scrollTop
    }),
    defaultParent: () => {
      if (!Qd.current) {
        let e = new Xd({});
        e.mount(f);
        e.setOptions({
          layoutScroll: true
        });
        Qd.current = e;
      }
      return Qd.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t === undefined ? `none` : t;
    },
    checkIsScrollRoot: e => f.getComputedStyle(e).position === `fixed`
  });
  uc.reduce((e, t) => {
    e[t] = e => B(e);
    return e;
  }, {});
  $ = a({
    transformPagePoint: e => e,
    isStatic: false,
    reducedMotion: `never`
  });
  ef = class extends h {
    getSnapshotBeforeUpdate(e) {
      let t = this.props.childRef.current;
      if (Sn(t) && e.isPresent && !this.props.isPresent && this.props.pop !== false) {
        let e = t.offsetParent;
        let n = Sn(e) && e.offsetWidth || 0;
        let r = Sn(e) && e.offsetHeight || 0;
        let i = getComputedStyle(t);
        let a = this.props.sizeRef.current;
        a.height = parseFloat(i.height);
        a.width = parseFloat(i.width);
        a.top = t.offsetTop;
        a.left = t.offsetLeft;
        a.right = n - a.width - a.left;
        a.bottom = r - a.height - a.top;
        a.direction = i.direction;
      }
      return null;
    }
    componentDidUpdate() {}
    render() {
      return this.props.children;
    }
  };
  tf = ({
    children: e,
    initial: t,
    isPresent: r,
    onExitComplete: a,
    custom: o,
    presenceAffectsLayout: s,
    mode: l,
    anchorX: u,
    anchorY: d,
    root: f
  }) => {
    let p = M(Xi);
    let h = w();
    let g = i(r);
    let _ = i(a);
    N(() => {
      g.current = r;
      _.current = a;
    });
    let v = true;
    let y = n(() => {
      v = false;
      return {
        id: h,
        initial: t,
        isPresent: r,
        custom: o,
        onExitComplete: e => {
          p.set(e, true);
          for (let e of p.values()) {
            if (!e) {
              return;
            }
          }
          if (a) {
            a();
          }
        },
        register: e => {
          p.set(e, false);
          return () => {
            p.delete(e);
            if (!g.current && !p.size) {
              _.current?.();
            }
          };
        }
      };
    }, [r, p, a]);
    if (s && v) {
      y = {
        ...y
      };
    }
    n(() => {
      p.forEach((e, t) => p.set(t, false));
    }, [r]);
    c(() => {
      if (!r && !p.size && a) {
        a();
      }
    }, [r]);
    e = m(Yi, {
      pop: l === `popLayout`,
      isPresent: r,
      anchorX: u,
      anchorY: d,
      root: f,
      children: e
    });
    return m(Fs.Provider, {
      value: y,
      children: e
    });
  };
  nf = e => e.key || ``;
  rf = ({
    children: e,
    custom: t,
    initial: r = true,
    onExitComplete: a,
    presenceAffectsLayout: o = true,
    mode: s = `sync`,
    propagate: c = false,
    anchorX: l = `left`,
    anchorY: u = `top`,
    root: f
  }) => {
    let [p, h] = Zi(c);
    let g = n(() => Qi(e), [e]);
    let _ = c && !p ? [] : g.map(nf);
    let v = i(true);
    let b = i(g);
    let x = M(() => new Map());
    let C = i(new Set());
    let [w, ee] = d(g);
    let [T, te] = d(g);
    N(() => {
      v.current = false;
      b.current = g;
      for (let e = 0; e < T.length; e++) {
        let t = nf(T[e]);
        if (_.includes(t)) {
          x.delete(t);
          C.current.delete(t);
        } else if (x.get(t) !== true) {
          x.set(t, false);
        }
      }
    }, [T, _.length, _.join(`-`)]);
    let E = [];
    if (g !== w) {
      let e = [...g];
      for (let t = 0; t < T.length; t++) {
        let n = T[t];
        let r = nf(n);
        if (!_.includes(r)) {
          e.splice(t, 0, n);
          E.push(n);
        }
      }
      if (s === `wait` && E.length) {
        e = E;
      }
      te(Qi(e));
      ee(g);
      return null;
    }
    let {
      forceRender: ne
    } = y(Ns);
    return m(S, {
      children: T.map(e => {
        let n = nf(e);
        let i = c && !p ? false : g === T || _.includes(n);
        return m(tf, {
          isPresent: i,
          initial: !v.current || r ? undefined : false,
          custom: t,
          presenceAffectsLayout: o,
          mode: s,
          root: f,
          onExitComplete: i ? undefined : () => {
            if (C.current.has(n)) {
              return;
            }
            if (x.has(n)) {
              C.current.add(n);
              x.set(n, true);
            } else {
              return;
            }
            let e = true;
            x.forEach(t => {
              if (!t) {
                e = false;
              }
            });
            if (e) {
              ne?.();
              te(b.current);
              if (c) {
                h?.();
              }
              if (a) {
                a();
              }
            }
          },
          anchorX: l,
          anchorY: u,
          children: e
        }, n);
      })
    });
  };
  af = a(null);
  of = e => e === true;
  sf = e => of(e === true) || e === `id`;
  cf = ({
    children: e,
    id: t,
    inherit: r = true
  }) => {
    let a = y(Ns);
    let o = y(af);
    let [s, c] = ea();
    let l = i(null);
    let u = a.id || o;
    if (l.current === null) {
      if (sf(r) && u) {
        t = t ? `${u}-${t}` : u;
      }
      l.current = {
        id: t,
        group: of(r) && a.group || Gi()
      };
    }
    let d = n(() => ({
      ...l.current,
      forceRender: s
    }), [c]);
    return m(Ns.Provider, {
      value: d,
      children: e
    });
  };
  lf = a({
    strict: false
  });
  uf = {
    animation: [`animate`, `variants`, `whileHover`, `whileTap`, `exit`, `whileInView`, `whileFocus`, `whileDrag`],
    exit: [`exit`],
    drag: [`drag`, `dragControls`],
    focus: [`whileFocus`],
    hover: [`whileHover`, `onHoverStart`, `onHoverEnd`],
    tap: [`whileTap`, `onTap`, `onTapStart`, `onTapCancel`],
    pan: [`onPan`, `onPanStart`, `onPanSessionStart`, `onPanEnd`],
    inView: [`whileInView`, `onViewportEnter`, `onViewportLeave`],
    layout: [`layout`, `layoutId`]
  };
  df = false;
  ff = new Set(`animate.exit.variants.initial.style.values.variants.transition.transformTemplate.custom.inherit.onBeforeLayoutMeasure.onAnimationStart.onAnimationComplete.onUpdate.onDragStart.onDrag.onDragEnd.onMeasureDragConstraints.onDirectionLock.onDragTransitionEnd._dragX._dragY.onHoverStart.onHoverEnd.onViewportEnter.onViewportLeave.globalTapTarget.propagate.ignoreStrict.viewport`.split(`.`));
  pf = e => !ia(e);
  try {
    aa(ue(`@emotion/is-prop-valid`).default);
  } catch {}
  mf = a({});
  hf = e => (t, n) => {
    let r = y(mf);
    let i = y(Fs);
    let a = () => ca(e, t, r, i);
    if (n) {
      return a();
    } else {
      return M(a);
    }
  };
  gf = a({});
  _f = () => ({
    style: {},
    transform: {},
    transformOrigin: {},
    vars: {}
  });
  vf = () => ({
    ..._f(),
    attrs: {}
  });
  yf = [`animate`, `circle`, `defs`, `desc`, `ellipse`, `g`, `image`, `line`, `filter`, `marker`, `mask`, `metadata`, `path`, `pattern`, `polygon`, `polyline`, `rect`, `stop`, `switch`, `symbol`, `svg`, `text`, `tspan`, `use`, `view`];
  bf = hf({
    scrapeMotionValuesFromProps: Ar,
    createRenderState: _f
  });
  xf = hf({
    scrapeMotionValuesFromProps: Ir,
    createRenderState: vf
  });
  Sf = Symbol.for(`motionComponentSymbol`);
  Cf = class extends sd {
    constructor(e) {
      super(e);
      e.animationState ||= Br(e);
    }
    updateAnimationControlsSubscription() {
      let {
        animate: e
      } = this.node.getProps();
      if (Qn(e)) {
        this.unmountControls = e.subscribe(this.node);
      }
    }
    mount() {
      this.updateAnimationControlsSubscription();
    }
    update() {
      let {
        animate: e
      } = this.node.getProps();
      let {
        animate: t
      } = this.node.prevProps || {};
      if (e !== t) {
        this.updateAnimationControlsSubscription();
      }
    }
    unmount() {
      this.node.animationState.reset();
      this.unmountControls?.();
    }
  };
  wf = 0;
  Tf = class extends sd {
    constructor() {
      super(...arguments);
      this.id = wf++;
      this.isExitComplete = false;
    }
    update() {
      if (!this.node.presenceContext) {
        return;
      }
      let {
        isPresent: e,
        onExitComplete: t
      } = this.node.presenceContext;
      let {
        isPresent: n
      } = this.node.prevPresenceContext || {};
      if (!this.node.animationState || e === n) {
        return;
      }
      if (e && n === false) {
        if (this.isExitComplete) {
          let {
            initial: e,
            custom: t
          } = this.node.getProps();
          if (typeof e == `string` || typeof e == `object` && e && !Array.isArray(e)) {
            let n = rn(this.node, e, t);
            if (n) {
              let {
                transition: e,
                transitionEnd: t,
                ...r
              } = n;
              for (let e in r) {
                this.node.getValue(e)?.jump(r[e]);
              }
            }
          }
          this.node.animationState.reset();
          this.node.animationState.animateChanges();
        } else {
          this.node.animationState.setActive(`exit`, false);
        }
        this.isExitComplete = false;
        return;
      }
      let r = this.node.animationState.setActive(`exit`, !e);
      if (t && !e) {
        r.then(() => {
          this.isExitComplete = true;
          t(this.id);
        });
      }
    }
    mount() {
      let {
        register: e,
        onExitComplete: t
      } = this.node.presenceContext || {};
      if (t) {
        t(this.id);
      }
      if (e) {
        this.unmount = e(this.id);
      }
    }
    unmount() {}
  };
  Ef = {
    animation: {
      Feature: Cf
    },
    exit: {
      Feature: Tf
    }
  };
  Df = e => t => Mu(t) && e(t, Aa(t));
  Of = (e, t) => Math.abs(e - t);
  kf = (e, t) => t.isSVG ?? va(e) ? new Sd(t) : new hd(t, {
    allowProjection: e !== l
  });
  Af = ({
    current: e
  }) => e ? e.ownerDocument.defaultView : null;
  jf = new Set([`auto`, `scroll`]);
  Mf = class {
    constructor(e, t, {
      transformPagePoint: n,
      contextWindow: r = f,
      dragSnapToOrigin: i = false,
      distanceThreshold: a = 3,
      element: o
    } = {}) {
      this.startEvent = null;
      this.lastMoveEvent = null;
      this.lastMoveEventInfo = null;
      this.lastRawMoveEventInfo = null;
      this.handlers = {};
      this.contextWindow = f;
      this.scrollPositions = new Map();
      this.removeScrollListeners = null;
      this.onElementScroll = e => {
        this.handleScroll(e.target);
      };
      this.onWindowScroll = () => {
        this.handleScroll(f);
      };
      this.updatePoint = () => {
        if (!this.lastMoveEvent || !this.lastMoveEventInfo) {
          return;
        }
        if (this.lastRawMoveEventInfo) {
          this.lastMoveEventInfo = Na(this.lastRawMoveEventInfo, this.transformPagePoint);
        }
        let e = Fa(this.lastMoveEventInfo, this.history);
        let t = this.startEvent !== null;
        let n = Ma(e.offset, {
          x: 0,
          y: 0
        }) >= this.distanceThreshold;
        if (!t && !n) {
          return;
        }
        let {
          point: r
        } = e;
        let {
          timestamp: i
        } = V;
        this.history.push({
          ...r,
          timestamp: i
        });
        let {
          onStart: a,
          onMove: o
        } = this.handlers;
        if (!t) {
          if (a) {
            a(this.lastMoveEvent, e);
          }
          this.startEvent = this.lastMoveEvent;
        }
        if (o) {
          o(this.lastMoveEvent, e);
        }
      };
      this.handlePointerMove = (e, t) => {
        this.lastMoveEvent = e;
        this.lastRawMoveEventInfo = t;
        this.lastMoveEventInfo = Na(t, this.transformPagePoint);
        z.update(this.updatePoint, true);
      };
      this.handlePointerUp = (e, t) => {
        this.end();
        let {
          onEnd: n,
          onSessionEnd: r,
          resumeAnimation: i
        } = this.handlers;
        if ((this.dragSnapToOrigin || !this.startEvent) && i) {
          i();
        }
        if (!this.lastMoveEvent || !this.lastMoveEventInfo) {
          return;
        }
        let a = Fa(e.type === `pointercancel` ? this.lastMoveEventInfo : Na(t, this.transformPagePoint), this.history);
        if (this.startEvent && n) {
          n(e, a);
        }
        if (r) {
          r(e, a);
        }
      };
      if (!Mu(e)) {
        return;
      }
      this.dragSnapToOrigin = i;
      this.handlers = t;
      this.transformPagePoint = n;
      this.distanceThreshold = a;
      this.contextWindow = r || f;
      let s = Na(Aa(e), this.transformPagePoint);
      let {
        point: c
      } = s;
      let {
        timestamp: l
      } = V;
      this.history = [{
        ...c,
        timestamp: l
      }];
      let {
        onSessionStart: u
      } = t;
      if (u) {
        u(e, Fa(s, this.history));
      }
      let d = {
        passive: true,
        capture: true
      };
      this.removeListeners = zs(ja(this.contextWindow, `pointermove`, this.handlePointerMove, d), ja(this.contextWindow, `pointerup`, this.handlePointerUp, d), ja(this.contextWindow, `pointercancel`, this.handlePointerUp, d));
      if (o) {
        this.startScrollTracking(o);
      }
    }
    startScrollTracking(e) {
      let t = e.parentElement;
      while (t) {
        let e = getComputedStyle(t);
        if (jf.has(e.overflowX) || jf.has(e.overflowY)) {
          this.scrollPositions.set(t, {
            x: t.scrollLeft,
            y: t.scrollTop
          });
        }
        t = t.parentElement;
      }
      this.scrollPositions.set(f, {
        x: f.scrollX,
        y: f.scrollY
      });
      f.addEventListener(`scroll`, this.onElementScroll, {
        capture: true
      });
      f.addEventListener(`scroll`, this.onWindowScroll);
      this.removeScrollListeners = () => {
        f.removeEventListener(`scroll`, this.onElementScroll, {
          capture: true
        });
        f.removeEventListener(`scroll`, this.onWindowScroll);
      };
    }
    handleScroll(e) {
      let t = this.scrollPositions.get(e);
      if (!t) {
        return;
      }
      let n = e === f;
      let r = n ? {
        x: f.scrollX,
        y: f.scrollY
      } : {
        x: e.scrollLeft,
        y: e.scrollTop
      };
      let i = {
        x: r.x - t.x,
        y: r.y - t.y
      };
      if (i.x !== 0 || i.y !== 0) {
        if (n) {
          if (this.lastMoveEventInfo) {
            this.lastMoveEventInfo.point.x += i.x;
            this.lastMoveEventInfo.point.y += i.y;
          }
        } else if (this.history.length > 0) {
          this.history[0].x -= i.x;
          this.history[0].y -= i.y;
        }
        this.scrollPositions.set(e, r);
        z.update(this.updatePoint, true);
      }
    }
    updateHandlers(e) {
      this.handlers = e;
    }
    end() {
      if (this.removeListeners) {
        this.removeListeners();
      }
      if (this.removeScrollListeners) {
        this.removeScrollListeners();
      }
      this.scrollPositions.clear();
      B(this.updatePoint);
    }
  };
  Nf = 0.35;
  Pf = new WeakMap();
  Ff = class {
    constructor(e) {
      this.openDragLock = null;
      this.isDragging = false;
      this.currentDirection = null;
      this.originPoint = {
        x: 0,
        y: 0
      };
      this.constraints = false;
      this.hasMutatedConstraints = false;
      this.elastic = Q();
      this.latestPointerEvent = null;
      this.latestPanInfo = null;
      this.visualElement = e;
    }
    start(e, {
      snapToCursor: t = false,
      distanceThreshold: n
    } = {}) {
      let {
        presenceContext: r
      } = this.visualElement;
      if (r && r.isPresent === false) {
        return;
      }
      let i = e => {
        if (t) {
          this.snapToCursor(Aa(e).point);
        }
        this.stopAnimation();
      };
      let a = (e, t) => {
        let {
          drag: n,
          dragPropagation: r,
          onDragStart: i
        } = this.getProps();
        if (n && !r && (this.openDragLock && this.openDragLock(), this.openDragLock = wn(n), !this.openDragLock)) {
          return;
        }
        this.latestPointerEvent = e;
        this.latestPanInfo = t;
        this.isDragging = true;
        this.currentDirection = null;
        this.resolveConstraints();
        if (this.visualElement.projection) {
          this.visualElement.projection.isAnimationBlocked = true;
          this.visualElement.projection.target = undefined;
        }
        j(e => {
          let t = this.getAxisMotionValue(e).get() || 0;
          if (W.test(t)) {
            let {
              projection: n
            } = this.visualElement;
            if (n && n.layout) {
              let r = n.layout.layoutBox[e];
              if (r) {
                t = A(r) * (parseFloat(t) / 100);
              }
            }
          }
          this.originPoint[e] = t;
        });
        if (i) {
          z.update(() => i(e, t), false, true);
        }
        ln(this.visualElement, `transform`);
        let {
          animationState: a
        } = this.visualElement;
        if (a) {
          a.setActive(`whileDrag`, true);
        }
      };
      let o = (e, t) => {
        this.latestPointerEvent = e;
        this.latestPanInfo = t;
        let {
          dragPropagation: n,
          dragDirectionLock: r,
          onDirectionLock: i,
          onDrag: a
        } = this.getProps();
        if (!n && !this.openDragLock) {
          return;
        }
        let {
          offset: o
        } = t;
        if (r && this.currentDirection === null) {
          this.currentDirection = Qa(o);
          if (this.currentDirection !== null && i) {
            i(this.currentDirection);
          }
          return;
        }
        this.updateAxis(`x`, t.point, o);
        this.updateAxis(`y`, t.point, o);
        this.visualElement.render();
        if (a) {
          z.update(() => a(e, t), false, true);
        }
      };
      let s = (e, t) => {
        this.latestPointerEvent = e;
        this.latestPanInfo = t;
        this.stop(e, t);
        this.latestPointerEvent = null;
        this.latestPanInfo = null;
      };
      let c = () => {
        let {
          dragSnapToOrigin: e
        } = this.getProps();
        if (e || this.constraints) {
          this.startAnimation({
            x: 0,
            y: 0
          });
        }
      };
      let {
        dragSnapToOrigin: l
      } = this.getProps();
      this.panSession = new Mf(e, {
        onSessionStart: i,
        onStart: a,
        onMove: o,
        onSessionEnd: s,
        resumeAnimation: c
      }, {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: l,
        distanceThreshold: n,
        contextWindow: Af(this.visualElement),
        element: this.visualElement.current
      });
    }
    stop(e, t) {
      let n = e || this.latestPointerEvent;
      let r = t || this.latestPanInfo;
      let i = this.isDragging;
      this.cancel();
      if (!i || !r || !n) {
        return;
      }
      let {
        velocity: a
      } = r;
      this.startAnimation(a);
      let {
        onDragEnd: o
      } = this.getProps();
      if (o) {
        z.postRender(() => o(n, r));
      }
    }
    cancel() {
      this.isDragging = false;
      let {
        projection: e,
        animationState: t
      } = this.visualElement;
      if (e) {
        e.isAnimationBlocked = false;
      }
      this.endPanSession();
      let {
        dragPropagation: n
      } = this.getProps();
      if (!n && this.openDragLock) {
        this.openDragLock();
        this.openDragLock = null;
      }
      if (t) {
        t.setActive(`whileDrag`, false);
      }
    }
    endPanSession() {
      if (this.panSession) {
        this.panSession.end();
      }
      this.panSession = undefined;
    }
    updateAxis(e, t, n) {
      let {
        drag: r
      } = this.getProps();
      if (!n || !Za(e, r, this.currentDirection)) {
        return;
      }
      let i = this.getAxisMotionValue(e);
      let a = this.originPoint[e] + n[e];
      if (this.constraints && this.constraints[e]) {
        a = za(a, this.constraints[e], this.elastic[e]);
      }
      i.set(a);
    }
    resolveConstraints() {
      let {
        dragConstraints: e,
        dragElastic: t
      } = this.getProps();
      let n = this.visualElement.projection && !this.visualElement.projection.layout ? this.visualElement.projection.measure(false) : this.visualElement.projection?.layout;
      let r = this.constraints;
      if (e && xa(e)) {
        this.constraints ||= this.resolveRefConstraints();
      } else if (e && n) {
        this.constraints = Va(n.layoutBox, e);
      } else {
        this.constraints = false;
      }
      this.elastic = Ka(t);
      if (r !== this.constraints && !xa(e) && n && this.constraints && !this.hasMutatedConstraints) {
        j(e => {
          if (this.constraints !== false && this.getAxisMotionValue(e)) {
            this.constraints[e] = Ga(n.layoutBox[e], this.constraints[e]);
          }
        });
      }
    }
    resolveRefConstraints() {
      let {
        dragConstraints: e,
        onMeasureDragConstraints: t
      } = this.getProps();
      if (!e || !xa(e)) {
        return false;
      }
      let n = e.current;
      let {
        projection: r
      } = this.visualElement;
      if (!r || !r.layout) {
        return false;
      }
      if (r.root) {
        r.root.scroll = undefined;
        r.root.updateScroll();
      }
      let i = Cr(n, r.root, this.visualElement.getTransformPagePoint());
      let a = Ua(r.layout.layoutBox, i);
      if (t) {
        let e = t(sr(a));
        this.hasMutatedConstraints = !!e;
        if (e) {
          a = or(e);
        }
      }
      return a;
    }
    startAnimation(e) {
      let {
        drag: t,
        dragMomentum: n,
        dragElastic: r,
        dragTransition: i,
        dragSnapToOrigin: a,
        onDragTransitionEnd: o
      } = this.getProps();
      let s = this.constraints || {};
      let c = j(o => {
        if (!Za(o, t, this.currentDirection)) {
          return;
        }
        let c = s && s[o] || {};
        if (a === true || a === o) {
          c = {
            min: 0,
            max: 0
          };
        }
        let l = r ? 200 : 1000000;
        let u = r ? 40 : 10000000;
        let d = {
          type: `inertia`,
          velocity: n ? e[o] : 0,
          bounceStiffness: l,
          bounceDamping: u,
          timeConstant: 750,
          restDelta: 1,
          restSpeed: 10,
          ...i,
          ...c
        };
        return this.startAxisValueAnimation(o, d);
      });
      return Promise.all(c).then(o);
    }
    startAxisValueAnimation(e, t) {
      let n = this.getAxisMotionValue(e);
      ln(this.visualElement, e);
      return n.start(ou(e, n, 0, t, this.visualElement, false));
    }
    stopAnimation() {
      j(e => this.getAxisMotionValue(e).stop());
    }
    getAxisMotionValue(e) {
      let t = `_drag${e.toUpperCase()}`;
      return this.visualElement.getProps()[t] || this.visualElement.getValue(e, this.visualElement.latestValues[e] ?? 0);
    }
    snapToCursor(e) {
      j(t => {
        let {
          drag: n
        } = this.getProps();
        if (!Za(t, n, this.currentDirection)) {
          return;
        }
        let {
          projection: r
        } = this.visualElement;
        let i = this.getAxisMotionValue(t);
        if (r && r.layout) {
          let {
            min: n,
            max: a
          } = r.layout.layoutBox[t];
          let o = i.get() || 0;
          i.set(e[t] - J(n, a, 0.5) + o);
        }
      });
    }
    scalePositionWithinConstraints() {
      if (!this.visualElement.current) {
        return;
      }
      let {
        drag: e,
        dragConstraints: t
      } = this.getProps();
      let {
        projection: n
      } = this.visualElement;
      if (!xa(t) || !n || !this.constraints) {
        return;
      }
      this.stopAnimation();
      let r = {
        x: 0,
        y: 0
      };
      j(e => {
        let t = this.getAxisMotionValue(e);
        if (t && this.constraints !== false) {
          let n = t.get();
          r[e] = Wa({
            min: n,
            max: n
          }, this.constraints[e]);
        }
      });
      let {
        transformTemplate: i
      } = this.visualElement.getProps();
      this.visualElement.current.style.transform = i ? i({}, ``) : `none`;
      if (n.root) {
        n.root.updateScroll();
      }
      n.updateLayout();
      this.constraints = false;
      this.resolveConstraints();
      j(t => {
        if (!Za(t, e, null)) {
          return;
        }
        let n = this.getAxisMotionValue(t);
        let {
          min: i,
          max: a
        } = this.constraints[t];
        n.set(J(i, a, r[t]));
      });
      this.visualElement.render();
    }
    addListeners() {
      if (!this.visualElement.current) {
        return;
      }
      Pf.set(this.visualElement, this);
      let e = this.visualElement.current;
      let t = ja(e, `pointerdown`, t => {
        let {
          drag: n,
          dragListener: r = true
        } = this.getProps();
        let i = t.target;
        let a = i !== e && kn(i);
        if (n && r && !a) {
          this.start(t);
        }
      });
      let n;
      let r = () => {
        let {
          dragConstraints: t
        } = this.getProps();
        if (xa(t) && t.current) {
          this.constraints = this.resolveRefConstraints();
          n ||= Xa(e, t.current, () => this.scalePositionWithinConstraints());
        }
      };
      let {
        projection: i
      } = this.visualElement;
      let a = i.addEventListener(`measure`, r);
      if (i && !i.layout) {
        if (i.root) {
          i.root.updateScroll();
        }
        i.updateLayout();
      }
      z.read(r);
      let o = gi(f, `resize`, () => this.scalePositionWithinConstraints());
      let s = i.addEventListener(`didUpdate`, ({
        delta: e,
        hasLayoutChanged: t
      }) => {
        if (this.isDragging && t) {
          j(t => {
            let n = this.getAxisMotionValue(t);
            if (n) {
              this.originPoint[t] += e[t].translate;
              n.set(n.get() + e[t].translate);
            }
          });
          this.visualElement.render();
        }
      });
      return () => {
        o();
        t();
        a();
        if (s) {
          s();
        }
        if (n) {
          n();
        }
      };
    }
    getProps() {
      let e = this.visualElement.getProps();
      let {
        drag: t = false,
        dragDirectionLock: n = false,
        dragPropagation: r = false,
        dragConstraints: i = false,
        dragElastic: a = Nf,
        dragMomentum: o = true
      } = e;
      return {
        ...e,
        drag: t,
        dragDirectionLock: n,
        dragPropagation: r,
        dragConstraints: i,
        dragElastic: a,
        dragMomentum: o
      };
    }
  };
  If = class extends sd {
    constructor(e) {
      super(e);
      this.removeGroupControls = I;
      this.removeListeners = I;
      this.controls = new Ff(e);
    }
    mount() {
      let {
        dragControls: e
      } = this.node.getProps();
      if (e) {
        this.removeGroupControls = e.subscribe(this.controls);
      }
      this.removeListeners = this.controls.addListeners() || I;
    }
    update() {
      let {
        dragControls: e
      } = this.node.getProps();
      let {
        dragControls: t
      } = this.node.prevProps || {};
      if (e !== t) {
        this.removeGroupControls();
        if (e) {
          this.removeGroupControls = e.subscribe(this.controls);
        }
      }
    }
    unmount() {
      this.removeGroupControls();
      this.removeListeners();
      if (!this.controls.isDragging) {
        this.controls.endPanSession();
      }
    }
  };
  Lf = e => (t, n) => {
    if (e) {
      z.update(() => e(t, n), false, true);
    }
  };
  Rf = class extends sd {
    constructor() {
      super(...arguments);
      this.removePointerDownListener = I;
    }
    onPointerDown(e) {
      this.session = new Mf(e, this.createPanHandlers(), {
        transformPagePoint: this.node.getTransformPagePoint(),
        contextWindow: Af(this.node)
      });
    }
    createPanHandlers() {
      let {
        onPanSessionStart: e,
        onPanStart: t,
        onPan: n,
        onPanEnd: r
      } = this.node.getProps();
      return {
        onSessionStart: Lf(e),
        onStart: Lf(t),
        onMove: Lf(n),
        onEnd: (e, t) => {
          delete this.session;
          if (r) {
            z.postRender(() => r(e, t));
          }
        }
      };
    }
    mount() {
      this.removePointerDownListener = ja(this.node.current, `pointerdown`, e => this.onPointerDown(e));
    }
    update() {
      if (this.session) {
        this.session.updateHandlers(this.createPanHandlers());
      }
    }
    unmount() {
      this.removePointerDownListener();
      if (this.session) {
        this.session.end();
      }
    }
  };
  zf = false;
  Bf = class extends h {
    componentDidMount() {
      let {
        visualElement: e,
        layoutGroup: t,
        switchLayoutGroup: n,
        layoutId: r
      } = this.props;
      let {
        projection: i
      } = e;
      if (i) {
        if (t.group) {
          t.group.add(i);
        }
        if (n && n.register && r) {
          n.register(i);
        }
        if (zf) {
          i.root.didUpdate();
        }
        i.addEventListener(`animationComplete`, () => {
          this.safeToRemove();
        });
        i.setOptions({
          ...i.options,
          layoutDependency: this.props.layoutDependency,
          onExitComplete: () => this.safeToRemove()
        });
      }
      Hd.hasEverUpdated = true;
    }
    getSnapshotBeforeUpdate(e) {
      let {
        layoutDependency: t,
        visualElement: n,
        drag: r,
        isPresent: i
      } = this.props;
      let {
        projection: a
      } = n;
      if (a) {
        a.isPresent = i;
        if (e.layoutDependency !== t) {
          a.setOptions({
            ...a.options,
            layoutDependency: t
          });
        }
        zf = true;
        if (r || e.layoutDependency !== t || t === undefined || e.isPresent !== i) {
          a.willUpdate();
        } else {
          this.safeToRemove();
        }
        if (e.isPresent !== i) {
          if (i) {
            a.promote();
          } else if (!a.relegate()) {
            z.postRender(() => {
              let e = a.getStack();
              if (!e || !e.members.length) {
                this.safeToRemove();
              }
            });
          }
        }
        return null;
      } else {
        return null;
      }
    }
    componentDidUpdate() {
      let {
        visualElement: e,
        layoutAnchor: t
      } = this.props;
      let {
        projection: n
      } = e;
      if (n) {
        n.options.layoutAnchor = t;
        n.root.didUpdate();
        ku.postRender(() => {
          if (!n.currentAnimation && n.isLead()) {
            this.safeToRemove();
          }
        });
      }
    }
    componentWillUnmount() {
      let {
        visualElement: e,
        layoutGroup: t,
        switchLayoutGroup: n
      } = this.props;
      let {
        projection: r
      } = e;
      zf = true;
      if (r) {
        r.scheduleCheckAfterUnmount();
        if (t && t.group) {
          t.group.remove(r);
        }
        if (n && n.deregister) {
          n.deregister(r);
        }
      }
    }
    safeToRemove() {
      let {
        safeToRemove: e
      } = this.props;
      if (e) {
        e();
      }
    }
    render() {
      return null;
    }
  };
  Vf = {
    pan: {
      Feature: Rf
    },
    drag: {
      Feature: If,
      ProjectionNode: $d,
      MeasureLayout: $a
    }
  };
  Hf = class extends sd {
    mount() {
      let {
        current: e
      } = this.node;
      if (e) {
        this.unmount = Dn(e, (e, t) => {
          eo(this.node, t, `Start`);
          return e => eo(this.node, e, `End`);
        });
      }
    }
    unmount() {}
  };
  Uf = class extends sd {
    constructor() {
      super(...arguments);
      this.isActive = false;
    }
    onFocus() {
      let e = false;
      try {
        e = this.node.current.matches(`:focus-visible`);
      } catch {
        e = true;
      }
      if (!!e && !!this.node.animationState) {
        this.node.animationState.setActive(`whileFocus`, true);
        this.isActive = true;
      }
    }
    onBlur() {
      if (!!this.isActive && !!this.node.animationState) {
        this.node.animationState.setActive(`whileFocus`, false);
        this.isActive = false;
      }
    }
    mount() {
      this.unmount = zs(gi(this.node.current, `focus`, () => this.onFocus()), gi(this.node.current, `blur`, () => this.onBlur()));
    }
    unmount() {}
  };
  Wf = class extends sd {
    mount() {
      let {
        current: e
      } = this.node;
      if (!e) {
        return;
      }
      let {
        globalTapTarget: t,
        propagate: n
      } = this.node.props;
      this.unmount = Nn(e, (e, t) => {
        to(this.node, t, `Start`);
        return (e, {
          success: t
        }) => to(this.node, e, t ? `End` : `Cancel`);
      }, {
        useGlobalTarget: t,
        stopPropagation: n?.tap === false
      });
    }
    unmount() {}
  };
  Gf = new WeakMap();
  Kf = new WeakMap();
  qf = e => {
    let t = Gf.get(e.target);
    if (t) {
      t(e);
    }
  };
  Jf = e => {
    e.forEach(qf);
  };
  Yf = {
    some: 0,
    all: 1
  };
  Xf = class extends sd {
    constructor() {
      super(...arguments);
      this.hasEnteredView = false;
      this.isInView = false;
    }
    startObserver() {
      this.stopObserver?.();
      let {
        viewport: e = {}
      } = this.node.getProps();
      let {
        root: t,
        margin: n,
        amount: r = `some`,
        once: i
      } = e;
      let a = {
        root: t ? t.current : undefined,
        rootMargin: n,
        threshold: typeof r == `number` ? r : Yf[r]
      };
      let o = e => {
        let {
          isIntersecting: t
        } = e;
        if (this.isInView === t || (this.isInView = t, i && !t && this.hasEnteredView)) {
          return;
        }
        if (t) {
          this.hasEnteredView = true;
        }
        if (this.node.animationState) {
          this.node.animationState.setActive(`whileInView`, t);
        }
        let {
          onViewportEnter: n,
          onViewportLeave: r
        } = this.node.getProps();
        let a = t ? n : r;
        if (a) {
          a(e);
        }
      };
      this.stopObserver = ro(this.node.current, a, o);
    }
    mount() {
      this.startObserver();
    }
    update() {
      if (typeof IntersectionObserver > `u`) {
        return;
      }
      let {
        props: e,
        prevProps: t
      } = this.node;
      if ([`amount`, `margin`, `root`].some(io(e, t))) {
        this.startObserver();
      }
    }
    unmount() {
      this.stopObserver?.();
      this.hasEnteredView = false;
      this.isInView = false;
    }
  };
  Zf = {
    inView: {
      Feature: Xf
    },
    tap: {
      Feature: Wf
    },
    focus: {
      Feature: Uf
    },
    hover: {
      Feature: Hf
    }
  };
  Qf = {
    layout: {
      ProjectionNode: $d,
      MeasureLayout: $a
    }
  };
  $f = ka({
    ...Ef,
    ...Zf,
    ...Vf,
    ...Qf
  }, kf);
  ep = {
    renderer: kf,
    ...Ef,
    ...Zf
  };
  ({
    ...ep,
    ...Vf,
    ...Qf
  });
  ({
    ...Ef
  });
  tp = 50;
  np = () => ({
    current: 0,
    offset: [],
    progress: 0,
    scrollLength: 0,
    targetOffset: 0,
    targetLength: 0,
    containerLength: 0,
    velocity: 0
  });
  rp = () => ({
    time: 0,
    x: np(),
    y: np()
  });
  ip = {
    x: {
      length: `Width`,
      position: `Left`
    },
    y: {
      length: `Height`,
      position: `Top`
    }
  };
  ap = {
    start: 0,
    center: 0.5,
    end: 1
  };
  op = [0, 0];
  sp = {
    Enter: [[0, 1], [1, 1]],
    Exit: [[0, 0], [1, 0]],
    Any: [[1, 0], [0, 1]],
    All: [[0, 0], [1, 1]]
  };
  cp = {
    x: 0,
    y: 0
  };
  lp = new WeakMap();
  up = new WeakMap();
  dp = new WeakMap();
  fp = new WeakMap();
  pp = new WeakMap();
  mp = e => e === document.scrollingElement ? f : e;
  hp = [[sp.Enter, `entry`], [sp.Exit, `exit`], [sp.Any, `cover`], [sp.All, `contain`]];
  gp = {
    start: 0,
    end: 1
  };
  _p = new Map();
  vp = () => ({
    scrollX: D(0),
    scrollY: D(0),
    scrollXProgress: D(0),
    scrollYProgress: D(0)
  });
  yp = e => e ? !e.current : false;
  bp = class extends $l {
    constructor() {
      super(...arguments);
      this.isEnabled = false;
    }
    add(e) {
      if (bl.has(e) || Vl.has(e)) {
        this.isEnabled = true;
        this.update();
      }
    }
    update() {
      this.set(this.isEnabled ? `transform` : `auto`);
    }
  };
  xp = `easeInOut`;
  Sp = 20;
  Cp = e => typeof e == `number`;
  wp = e => e.every(Cp);
  Tp = fs();
  Ep = ps;
  Dp = {
    some: 0,
    all: 1
  };
  Op = () => ({});
  hf({
    scrapeMotionValuesFromProps: Op,
    createRenderState: Op
  });
  kp = {};
  fe(kp, {
    Group: () => jp,
    Item: () => Rp
  });
  Ap = a(null);
  jp = _(ws);
  Mp = 50;
  Np = 25;
  Pp = new Set([`auto`, `scroll`]);
  Fp = new WeakMap();
  Ip = new WeakMap();
  Lp = null;
  Rp = _(Ms);
});
var Bp = t(() => {
  zp();
});
export { Us as $, mt as A, xs as B, $f as C, Vn as D, du as E, Ep as F, Zi as G, Mo as H, Bo as I, vs as J, Vo as K, Ji as L, Kn as M, Zn as N, vi as O, hs as P, Zu as Q, bs as R, ia as S, I as T, ao as U, N as V, Ss as W, zo as X, jo as Y, Fo as Z, ys as _, $ as a, Se as at, ms as b, Fs as c, Oe as ct, Or as d, ke as et, Tp as f, z as g, P as h, sa as i, he as it, Gn as j, Oo as k, gf as l, Ae as lt, B as m, rf as n, xe as nt, F as o, be as ot, Et as p, Ho as q, cf as r, ye as rt, $l as s, me as st, Bp as t, de as tt, bp as u, zp as v, D as w, X as x, vt as y, gs as z };
//# sourceMappingURL=motion.BKNsybgV.mjs.map