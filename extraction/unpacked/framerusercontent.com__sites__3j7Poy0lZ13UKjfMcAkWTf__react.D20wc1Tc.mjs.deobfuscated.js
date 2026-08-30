import { n as e, t } from "./rolldown-runtime.Dh6celcD.mjs";
var n;
var r;
var i;
var a = t(() => {
  n = typeof document < `u` ? globalThis.navigator : undefined;
  r = typeof document < `u` ? globalThis.window : undefined;
  i = typeof document > `u` ? {} : undefined;
  if (typeof document > `u`) {
    let e = Object.prototype.toString;
    Object.prototype.toString = function (...t) {
      if (this === i) {
        return `[object global]`;
      } else {
        return e.call(this, ...t);
      }
    };
  }
});
var o = e({
  Children: () => Se,
  Component: () => Ce,
  Fragment: () => we,
  Profiler: () => Te,
  PureComponent: () => Ee,
  StrictMode: () => De,
  Suspense: () => Oe,
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => ke,
  cloneElement: () => Ae,
  createContext: () => je,
  createElement: () => Me,
  createFactory: () => Ne,
  createRef: () => Pe,
  default: () => y,
  forwardRef: () => Fe,
  isValidElement: () => Ie,
  lazy: () => Le,
  memo: () => Re,
  startTransition: () => ze,
  unstable_act: () => Be,
  useCallback: () => Ve,
  useContext: () => He,
  useDebugValue: () => Ue,
  useDeferredValue: () => We,
  useEffect: () => Ge,
  useId: () => Ke,
  useImperativeHandle: () => qe,
  useInsertionEffect: () => Je,
  useLayoutEffect: () => Ye,
  useMemo: () => Xe,
  useReducer: () => Ze,
  useRef: () => Qe,
  useState: () => $e,
  useSyncExternalStore: () => et,
  useTransition: () => tt,
  version: () => nt
});
function s(e) {
  if (typeof e != `object` || !e) {
    return null;
  } else {
    e = ue && e[ue] || e[`@@iterator`];
    if (typeof e == `function`) {
      return e;
    } else {
      return null;
    }
  }
}
function c(e, t, n) {
  this.props = e;
  this.context = t;
  this.refs = pe;
  this.updater = n || de;
}
function l() {}
function u(e, t, n) {
  this.props = e;
  this.context = t;
  this.refs = pe;
  this.updater = n || de;
}
function d(e, t, n) {
  var r;
  var i = {};
  var a = null;
  var o = null;
  if (t != null) {
    if (t.ref !== undefined) {
      o = t.ref;
    }
    if (t.key !== undefined) {
      a = `${t.key}`;
    }
    for (r in t) {
      if (ge.call(t, r) && !ve.hasOwnProperty(r)) {
        i[r] = t[r];
      }
    }
  }
  var s = arguments.length - 2;
  if (s === 1) {
    i.children = n;
  } else if (s > 1) {
    var c = Array(s);
    for (var l = 0; l < s; l++) {
      c[l] = arguments[l + 2];
    }
    i.children = c;
  }
  if (e && e.defaultProps) {
    s = e.defaultProps;
    for (r in s) {
      if (i[r] === undefined) {
        i[r] = s[r];
      }
    }
  }
  return {
    $$typeof: b,
    type: e,
    key: a,
    ref: o,
    props: i,
    _owner: _e.current
  };
}
function f(e, t) {
  return {
    $$typeof: b,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner
  };
}
function p(e) {
  return typeof e == `object` && !!e && e.$$typeof === b;
}
function m(e) {
  var t = {
    "=": `=0`,
    ":": `=2`
  };
  return `$${e.replace(/[=:]/g, function (e) {
    return t[e];
  })}`;
}
function h(e, t) {
  if (typeof e == `object` && e && e.key != null) {
    return m(`${e.key}`);
  } else {
    return t.toString(36);
  }
}
function g(e, t, n, r, i) {
  var a = typeof e;
  if (a === `undefined` || a === `boolean`) {
    e = null;
  }
  var o = false;
  if (e === null) {
    o = true;
  } else {
    switch (a) {
      case `string`:
      case `number`:
        o = true;
        break;
      case `object`:
        switch (e.$$typeof) {
          case b:
          case ee:
            o = true;
        }
    }
  }
  if (o) {
    o = e;
    i = i(o);
    e = r === `` ? `.${h(o, 0)}` : r;
    if (he(i)) {
      n = ``;
      if (e != null) {
        n = `${e.replace(ye, `$&/`)}/`;
      }
      g(i, t, n, ``, function (e) {
        return e;
      });
    } else if (i != null) {
      if (p(i)) {
        i = f(i, n + (!i.key || o && o.key === i.key ? `` : `${`${i.key}`.replace(ye, `$&/`)}/`) + e);
      }
      t.push(i);
    }
    return 1;
  }
  o = 0;
  r = r === `` ? `.` : `${r}:`;
  if (he(e)) {
    for (var c = 0; c < e.length; c++) {
      a = e[c];
      var l = r + h(a, c);
      o += g(a, t, n, l, i);
    }
  } else {
    l = s(e);
    if (typeof l == `function`) {
      e = l.call(e);
      c = 0;
      while (!(a = e.next()).done) {
        a = a.value;
        l = r + h(a, c++);
        o += g(a, t, n, l, i);
      }
    } else if (a === `object`) {
      t = String(e);
      throw Error(`Objects are not valid as a React child (found: ${t === `[object Object]` ? `object with keys {${Object.keys(e).join(`, `)}}` : t}). If you meant to render a collection of children, use an array instead.`);
    }
  }
  return o;
}
function _(e, t, n) {
  if (e == null) {
    return e;
  }
  var r = [];
  var i = 0;
  g(e, r, ``, ``, function (e) {
    return t.call(n, e, i++);
  });
  return r;
}
function v(e) {
  if (e._status === -1) {
    var t = e._result;
    t = t();
    t.then(function (t) {
      if (e._status === 0 || e._status === -1) {
        e._status = 1;
        e._result = t;
      }
    }, function (t) {
      if (e._status === 0 || e._status === -1) {
        e._status = 2;
        e._result = t;
      }
    });
    if (e._status === -1) {
      e._status = 0;
      e._result = t;
    }
  }
  if (e._status === 1) {
    return e._result.default;
  }
  throw e._result;
}
var y;
var b;
var ee;
var te;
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
var x;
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
var Ae;
var je;
var Me;
var Ne;
var Pe;
var Fe;
var Ie;
var Le;
var Re;
var ze;
var Be;
var Ve;
var He;
var Ue;
var We;
var Ge;
var Ke;
var qe;
var Je;
var Ye;
var Xe;
var Ze;
var Qe;
var $e;
var et;
var tt;
var nt;
var rt = t(() => {
  y = {};
  b = Symbol.for(`react.element`);
  ee = Symbol.for(`react.portal`);
  te = Symbol.for(`react.fragment`);
  ne = Symbol.for(`react.strict_mode`);
  re = Symbol.for(`react.profiler`);
  ie = Symbol.for(`react.provider`);
  ae = Symbol.for(`react.context`);
  oe = Symbol.for(`react.forward_ref`);
  se = Symbol.for(`react.suspense`);
  ce = Symbol.for(`react.memo`);
  le = Symbol.for(`react.lazy`);
  ue = Symbol.iterator;
  de = {
    isMounted: function () {
      return false;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  };
  fe = Object.assign;
  pe = {};
  c.prototype.isReactComponent = {};
  c.prototype.setState = function (e, t) {
    if (typeof e != `object` && typeof e != `function` && e != null) {
      throw Error(`setState(...): takes an object of state variables to update or a function which returns an object of state variables.`);
    }
    this.updater.enqueueSetState(this, e, t, `setState`);
  };
  c.prototype.forceUpdate = function (e) {
    this.updater.enqueueForceUpdate(this, e, `forceUpdate`);
  };
  l.prototype = c.prototype;
  me = u.prototype = new l();
  me.constructor = u;
  fe(me, c.prototype);
  me.isPureReactComponent = true;
  he = Array.isArray;
  ge = Object.prototype.hasOwnProperty;
  _e = {
    current: null
  };
  ve = {
    key: true,
    ref: true,
    __self: true,
    __source: true
  };
  ye = /\/+/g;
  x = {
    current: null
  };
  be = {
    transition: null
  };
  xe = {
    ReactCurrentDispatcher: x,
    ReactCurrentBatchConfig: be,
    ReactCurrentOwner: _e
  };
  y.Children = {
    map: _,
    forEach: function (e, t, n) {
      _(e, function () {
        t.apply(this, arguments);
      }, n);
    },
    count: function (e) {
      var t = 0;
      _(e, function () {
        t++;
      });
      return t;
    },
    toArray: function (e) {
      return _(e, function (e) {
        return e;
      }) || [];
    },
    only: function (e) {
      if (!p(e)) {
        throw Error(`React.Children.only expected to receive a single React element child.`);
      }
      return e;
    }
  };
  y.Component = c;
  y.Fragment = te;
  y.Profiler = re;
  y.PureComponent = u;
  y.StrictMode = ne;
  y.Suspense = se;
  y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = xe;
  y.cloneElement = function (e, t, n) {
    if (e == null) {
      throw Error(`React.cloneElement(...): The argument must be a React element, but you passed ${e}.`);
    }
    var r = fe({}, e.props);
    var i = e.key;
    var a = e.ref;
    var o = e._owner;
    if (t != null) {
      if (t.ref !== undefined) {
        a = t.ref;
        o = _e.current;
      }
      if (t.key !== undefined) {
        i = `${t.key}`;
      }
      if (e.type && e.type.defaultProps) {
        var s = e.type.defaultProps;
      }
      for (c in t) {
        if (ge.call(t, c) && !ve.hasOwnProperty(c)) {
          r[c] = t[c] === undefined && s !== undefined ? s[c] : t[c];
        }
      }
    }
    var c = arguments.length - 2;
    if (c === 1) {
      r.children = n;
    } else if (c > 1) {
      s = Array(c);
      for (var l = 0; l < c; l++) {
        s[l] = arguments[l + 2];
      }
      r.children = s;
    }
    return {
      $$typeof: b,
      type: e.type,
      key: i,
      ref: a,
      props: r,
      _owner: o
    };
  };
  y.createContext = function (e) {
    e = {
      $$typeof: ae,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null
    };
    e.Provider = {
      $$typeof: ie,
      _context: e
    };
    return e.Consumer = e;
  };
  y.createElement = d;
  y.createFactory = function (e) {
    var t = d.bind(null, e);
    t.type = e;
    return t;
  };
  y.createRef = function () {
    return {
      current: null
    };
  };
  y.forwardRef = function (e) {
    return {
      $$typeof: oe,
      render: e
    };
  };
  y.isValidElement = p;
  y.lazy = function (e) {
    return {
      $$typeof: le,
      _payload: {
        _status: -1,
        _result: e
      },
      _init: v
    };
  };
  y.memo = function (e, t) {
    return {
      $$typeof: ce,
      type: e,
      compare: t === undefined ? null : t
    };
  };
  y.startTransition = function (e) {
    var t = be.transition;
    be.transition = {};
    try {
      e();
    } finally {
      be.transition = t;
    }
  };
  y.unstable_act = function () {
    throw Error(`act(...) is not supported in production builds of React.`);
  };
  y.useCallback = function (e, t) {
    return x.current.useCallback(e, t);
  };
  y.useContext = function (e) {
    return x.current.useContext(e);
  };
  y.useDebugValue = function () {};
  y.useDeferredValue = function (e) {
    return x.current.useDeferredValue(e);
  };
  y.useEffect = function (e, t) {
    return x.current.useEffect(e, t);
  };
  y.useId = function () {
    return x.current.useId();
  };
  y.useImperativeHandle = function (e, t, n) {
    return x.current.useImperativeHandle(e, t, n);
  };
  y.useInsertionEffect = function (e, t) {
    return x.current.useInsertionEffect(e, t);
  };
  y.useLayoutEffect = function (e, t) {
    return x.current.useLayoutEffect(e, t);
  };
  y.useMemo = function (e, t) {
    return x.current.useMemo(e, t);
  };
  y.useReducer = function (e, t, n) {
    return x.current.useReducer(e, t, n);
  };
  y.useRef = function (e) {
    return x.current.useRef(e);
  };
  y.useState = function (e) {
    return x.current.useState(e);
  };
  y.useSyncExternalStore = function (e, t, n) {
    return x.current.useSyncExternalStore(e, t, n);
  };
  y.useTransition = function () {
    return x.current.useTransition();
  };
  y.version = `18.2.0`;
  Se = y.Children;
  Ce = y.Component;
  we = y.Fragment;
  Te = y.Profiler;
  Ee = y.PureComponent;
  De = y.StrictMode;
  Oe = y.Suspense;
  ke = y.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  Ae = y.cloneElement;
  je = y.createContext;
  Me = y.createElement;
  Ne = y.createFactory;
  Pe = y.createRef;
  Fe = y.forwardRef;
  Ie = y.isValidElement;
  Le = y.lazy;
  Re = y.memo;
  ze = y.startTransition;
  Be = y.unstable_act;
  Ve = y.useCallback;
  He = y.useContext;
  Ue = y.useDebugValue;
  We = y.useDeferredValue;
  Ge = y.useEffect;
  Ke = y.useId;
  qe = y.useImperativeHandle;
  Je = y.useInsertionEffect;
  Ye = y.useLayoutEffect;
  Xe = y.useMemo;
  Ze = y.useReducer;
  Qe = y.useRef;
  $e = y.useState;
  et = y.useSyncExternalStore;
  tt = y.useTransition;
  nt = y.version;
});
function it(e, t, n) {
  var r;
  var i = {};
  var a = null;
  var o = null;
  if (n !== undefined) {
    a = `${n}`;
  }
  if (t.key !== undefined) {
    a = `${t.key}`;
  }
  if (t.ref !== undefined) {
    o = t.ref;
  }
  for (r in t) {
    if (ut.call(t, r) && !ft.hasOwnProperty(r)) {
      i[r] = t[r];
    }
  }
  if (e && e.defaultProps) {
    t = e.defaultProps;
    for (r in t) {
      if (i[r] === undefined) {
        i[r] = t[r];
      }
    }
  }
  return {
    $$typeof: ct,
    type: e,
    key: a,
    ref: o,
    props: i,
    _owner: dt.current
  };
}
var at;
var ot;
var st;
var ct;
var lt;
var ut;
var dt;
var ft;
var pt;
var mt;
var ht;
var gt = t(() => {
  rt();
  at = `default` in o ? y : o;
  ot = {};
  st = at;
  ct = Symbol.for(`react.element`);
  lt = Symbol.for(`react.fragment`);
  ut = Object.prototype.hasOwnProperty;
  dt = st.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
  ft = {
    key: true,
    ref: true,
    __self: true,
    __source: true
  };
  ot.Fragment = lt;
  ot.jsx = it;
  ot.jsxs = it;
  pt = ot.Fragment;
  mt = ot.jsx;
  ht = ot.jsxs;
});
var _t = e({
  default: () => S,
  unstable_IdlePriority: () => Zt,
  unstable_ImmediatePriority: () => Qt,
  unstable_LowPriority: () => $t,
  unstable_NormalPriority: () => en,
  unstable_Profiling: () => tn,
  unstable_UserBlockingPriority: () => nn,
  unstable_cancelCallback: () => rn,
  unstable_continueExecution: () => an,
  unstable_forceFrameRate: () => on,
  unstable_getCurrentPriorityLevel: () => sn,
  unstable_getFirstCallbackNode: () => cn,
  unstable_next: () => ln,
  unstable_now: () => Xt,
  unstable_pauseExecution: () => un,
  unstable_requestPaint: () => dn,
  unstable_runWithPriority: () => fn,
  unstable_scheduleCallback: () => pn,
  unstable_shouldYield: () => mn,
  unstable_wrapCallback: () => hn
});
function vt(e, t) {
  var n = e.length;
  e.push(t);
  e: while (n > 0) {
    var r = n - 1 >>> 1;
    var i = e[r];
    if (!(xt(i, t) > 0)) {
      break e;
    }
    e[r] = t;
    e[n] = i;
    n = r;
  }
}
function yt(e) {
  if (e.length === 0) {
    return null;
  } else {
    return e[0];
  }
}
function bt(e) {
  if (e.length === 0) {
    return null;
  }
  var t = e[0];
  var n = e.pop();
  if (n !== t) {
    e[0] = n;
    e: for (var r = 0, i = e.length, a = i >>> 1; r < a;) {
      var o = (r + 1) * 2 - 1;
      var s = e[o];
      var c = o + 1;
      var l = e[c];
      if (xt(s, n) < 0) {
        if (c < i && xt(l, s) < 0) {
          e[r] = l;
          e[c] = n;
          r = c;
        } else {
          e[r] = s;
          e[o] = n;
          r = o;
        }
      } else {
        if (!(c < i) || !(xt(l, n) < 0)) {
          break e;
        }
        e[r] = l;
        e[c] = n;
        r = c;
      }
    }
  }
  return t;
}
function xt(e, t) {
  var n = e.sortIndex - t.sortIndex;
  if (n === 0) {
    return e.id - t.id;
  } else {
    return n;
  }
}
function St(e) {
  for (var t = yt(Nt); t !== null;) {
    if (t.callback === null) {
      bt(Nt);
    } else {
      if (!(t.startTime <= e)) {
        break;
      }
      bt(Nt);
      t.sortIndex = t.expirationTime;
      vt(Mt, t);
    }
    t = yt(Nt);
  }
}
function Ct(e) {
  Rt = false;
  St(e);
  if (!Lt) {
    if (yt(Mt) !== null) {
      Lt = true;
      Dt(wt);
    } else {
      var t = yt(Nt);
      if (t !== null) {
        Ot(Ct, t.startTime - e);
      }
    }
  }
}
function wt(e, t) {
  Lt = false;
  if (Rt) {
    Rt = false;
    Bt(Wt);
    Wt = -1;
  }
  It = true;
  var n = C;
  try {
    St(t);
    Ft = yt(Mt);
    while (Ft !== null && (!(Ft.expirationTime > t) || e && !Tt())) {
      var r = Ft.callback;
      if (typeof r == `function`) {
        Ft.callback = null;
        C = Ft.priorityLevel;
        var i = r(Ft.expirationTime <= t);
        t = S.unstable_now();
        if (typeof i == `function`) {
          Ft.callback = i;
        } else if (Ft === yt(Mt)) {
          bt(Mt);
        }
        St(t);
      } else {
        bt(Mt);
      }
      Ft = yt(Mt);
    }
    if (Ft !== null) {
      var a = true;
    } else {
      var o = yt(Nt);
      if (o !== null) {
        Ot(Ct, o.startTime - t);
      }
      a = false;
    }
    return a;
  } finally {
    Ft = null;
    C = n;
    It = false;
  }
}
function Tt() {
  return !(S.unstable_now() - Kt < Gt);
}
function Et() {
  if (Ut !== null) {
    var e = S.unstable_now();
    Kt = e;
    var t = true;
    try {
      t = Ut(true, e);
    } finally {
      if (t) {
        qt();
      } else {
        Ht = false;
        Ut = null;
      }
    }
  } else {
    Ht = false;
  }
}
function Dt(e) {
  Ut = e;
  if (!Ht) {
    Ht = true;
    qt();
  }
}
function Ot(e, t) {
  Wt = zt(function () {
    e(S.unstable_now());
  }, t);
}
var S;
var kt;
var At;
var jt;
var Mt;
var Nt;
var Pt;
var Ft;
var C;
var It;
var Lt;
var Rt;
var zt;
var Bt;
var Vt;
var Ht;
var Ut;
var Wt;
var Gt;
var Kt;
var qt;
var Jt;
var Yt;
var Xt;
var Zt;
var Qt;
var $t;
var en;
var tn;
var nn;
var rn;
var an;
var on;
var sn;
var cn;
var ln;
var un;
var dn;
var fn;
var pn;
var mn;
var hn;
var gn = t(() => {
  a();
  S = {};
  if (typeof performance == `object` && typeof performance.now == `function`) {
    kt = performance;
    S.unstable_now = function () {
      return kt.now();
    };
  } else {
    At = Date;
    jt = At.now();
    S.unstable_now = function () {
      return At.now() - jt;
    };
  }
  Mt = [];
  Nt = [];
  Pt = 1;
  Ft = null;
  C = 3;
  It = false;
  Lt = false;
  Rt = false;
  zt = typeof setTimeout == `function` ? setTimeout : null;
  Bt = typeof clearTimeout == `function` ? clearTimeout : null;
  Vt = typeof setImmediate < `u` ? setImmediate : null;
  if (n !== undefined && n.scheduling !== undefined && n.scheduling.isInputPending !== undefined) {
    n.scheduling.isInputPending.bind(n.scheduling);
  }
  Ht = false;
  Ut = null;
  Wt = -1;
  Gt = 5;
  Kt = -1;
  if (typeof Vt == `function`) {
    qt = function () {
      Vt(Et);
    };
  } else if (typeof MessageChannel < `u`) {
    Jt = new MessageChannel();
    Yt = Jt.port2;
    Jt.port1.onmessage = Et;
    qt = function () {
      Yt.postMessage(null);
    };
  } else {
    qt = function () {
      zt(Et, 0);
    };
  }
  S.unstable_IdlePriority = 5;
  S.unstable_ImmediatePriority = 1;
  S.unstable_LowPriority = 4;
  S.unstable_NormalPriority = 3;
  S.unstable_Profiling = null;
  S.unstable_UserBlockingPriority = 2;
  S.unstable_cancelCallback = function (e) {
    e.callback = null;
  };
  S.unstable_continueExecution = function () {
    if (!Lt && !It) {
      Lt = true;
      Dt(wt);
    }
  };
  S.unstable_forceFrameRate = function (e) {
    if (e < 0 || e > 125) {
      console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`);
    } else {
      Gt = e > 0 ? Math.floor(1000 / e) : 5;
    }
  };
  S.unstable_getCurrentPriorityLevel = function () {
    return C;
  };
  S.unstable_getFirstCallbackNode = function () {
    return yt(Mt);
  };
  S.unstable_next = function (e) {
    switch (C) {
      case 1:
      case 2:
      case 3:
        var t = 3;
        break;
      default:
        t = C;
    }
    var n = C;
    C = t;
    try {
      return e();
    } finally {
      C = n;
    }
  };
  S.unstable_pauseExecution = function () {};
  S.unstable_requestPaint = function () {};
  S.unstable_runWithPriority = function (e, t) {
    switch (e) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e = 3;
    }
    var n = C;
    C = e;
    try {
      return t();
    } finally {
      C = n;
    }
  };
  S.unstable_scheduleCallback = function (e, t, n) {
    var r = S.unstable_now();
    if (typeof n == `object` && n) {
      n = n.delay;
      n = typeof n == `number` && n > 0 ? r + n : r;
    } else {
      n = r;
    }
    switch (e) {
      case 1:
        var i = -1;
        break;
      case 2:
        i = 250;
        break;
      case 5:
        i = 1073741823;
        break;
      case 4:
        i = 10000;
        break;
      default:
        i = 5000;
    }
    i = n + i;
    e = {
      id: Pt++,
      callback: t,
      priorityLevel: e,
      startTime: n,
      expirationTime: i,
      sortIndex: -1
    };
    if (n > r) {
      e.sortIndex = n;
      vt(Nt, e);
      if (yt(Mt) === null && e === yt(Nt)) {
        if (Rt) {
          Bt(Wt);
          Wt = -1;
        } else {
          Rt = true;
        }
        Ot(Ct, n - r);
      }
    } else {
      e.sortIndex = i;
      vt(Mt, e);
      if (!Lt && !It) {
        Lt = true;
        Dt(wt);
      }
    }
    return e;
  };
  S.unstable_shouldYield = Tt;
  S.unstable_wrapCallback = function (e) {
    var t = C;
    return function () {
      var n = C;
      C = t;
      try {
        return e.apply(this, arguments);
      } finally {
        C = n;
      }
    };
  };
  Xt = S.unstable_now;
  Zt = S.unstable_IdlePriority;
  Qt = S.unstable_ImmediatePriority;
  $t = S.unstable_LowPriority;
  en = S.unstable_NormalPriority;
  tn = S.unstable_Profiling;
  nn = S.unstable_UserBlockingPriority;
  rn = S.unstable_cancelCallback;
  an = S.unstable_continueExecution;
  on = S.unstable_forceFrameRate;
  sn = S.unstable_getCurrentPriorityLevel;
  cn = S.unstable_getFirstCallbackNode;
  ln = S.unstable_next;
  un = S.unstable_pauseExecution;
  dn = S.unstable_requestPaint;
  fn = S.unstable_runWithPriority;
  pn = S.unstable_scheduleCallback;
  mn = S.unstable_shouldYield;
  hn = S.unstable_wrapCallback;
});
var _n = e({
  __SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED: () => hp,
  createPortal: () => gp,
  createRoot: () => _p,
  default: () => mp,
  findDOMNode: () => vp,
  flushSync: () => yp,
  hydrate: () => bp,
  hydrateRoot: () => xp,
  render: () => Sp,
  unmountComponentAtNode: () => Cp,
  unstable_batchedUpdates: () => wp,
  unstable_renderSubtreeIntoContainer: () => Tp,
  version: () => Ep
});
function w(e) {
  var t = `https://reactjs.org/docs/error-decoder.html?invariant=${e}`;
  for (var n = 1; n < arguments.length; n++) {
    t += `&args[]=${encodeURIComponent(arguments[n])}`;
  }
  return `Minified React error #${e}; visit ${t} for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
}
function vn(e, t) {
  yn(e, t);
  yn(`${e}Capture`, t);
}
function yn(e, t) {
  Wc[e] = t;
  e = 0;
  for (; e < t.length; e++) {
    Uc.add(t[e]);
  }
}
function bn(e) {
  if (Kc.call(Yc, e)) {
    return true;
  } else if (Kc.call(Jc, e)) {
    return false;
  } else if (qc.test(e)) {
    return Yc[e] = true;
  } else {
    Jc[e] = true;
    return false;
  }
}
function xn(e, t, n, r) {
  if (n !== null && n.type === 0) {
    return false;
  }
  switch (typeof t) {
    case `function`:
    case `symbol`:
      return true;
    case `boolean`:
      if (r) {
        return false;
      } else if (n === null) {
        e = e.toLowerCase().slice(0, 5);
        return e !== `data-` && e !== `aria-`;
      } else {
        return !n.acceptsBooleans;
      }
    default:
      return false;
  }
}
function Sn(e, t, n, r) {
  if (t == null || xn(e, t, n, r)) {
    return true;
  }
  if (r) {
    return false;
  }
  if (n !== null) {
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === false;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || t < 1;
    }
  }
  return false;
}
function T(e, t, n, r, i, a, o) {
  this.acceptsBooleans = t === 2 || t === 3 || t === 4;
  this.attributeName = r;
  this.attributeNamespace = i;
  this.mustUseProperty = n;
  this.propertyName = e;
  this.type = t;
  this.sanitizeURL = a;
  this.removeEmptyString = o;
}
function Cn(e) {
  return e[1].toUpperCase();
}
function wn(e, t, n, r) {
  var i = P.hasOwnProperty(t) ? P[t] : null;
  if (i === null ? r || !(t.length > 2) || t[0] !== `o` && t[0] !== `O` || t[1] !== `n` && t[1] !== `N` : i.type !== 0) {
    if (Sn(t, n, i, r)) {
      n = null;
    }
    if (r || i === null) {
      if (bn(t)) {
        if (n === null) {
          e.removeAttribute(t);
        } else {
          e.setAttribute(t, `${n}`);
        }
      }
    } else if (i.mustUseProperty) {
      e[i.propertyName] = n === null ? i.type !== 3 && `` : n;
    } else {
      t = i.attributeName;
      r = i.attributeNamespace;
      if (n === null) {
        e.removeAttribute(t);
      } else {
        i = i.type;
        n = i === 3 || i === 4 && n === true ? `` : `${n}`;
        if (r) {
          e.setAttributeNS(r, t, n);
        } else {
          e.setAttribute(t, n);
        }
      }
    }
  }
}
function Tn(e) {
  if (typeof e != `object` || !e) {
    return null;
  } else {
    e = dl && e[dl] || e[`@@iterator`];
    if (typeof e == `function`) {
      return e;
    } else {
      return null;
    }
  }
}
function En(e) {
  if (fl === undefined) {
    try {
      throw Error();
    } catch (e) {
      var t = e.stack.trim().match(/\n( *(at )?)/);
      fl = t && t[1] || ``;
    }
  }
  return `
${fl}${e}`;
}
function Dn(e, t) {
  if (!e || pl) {
    return ``;
  }
  pl = true;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = undefined;
  try {
    if (t) {
      t = function () {
        throw Error();
      };
      Object.defineProperty(t.prototype, "props", {
        set: function () {
          throw Error();
        }
      });
      if (typeof Reflect == `object` && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (e) {
          var r = e;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (e) {
          r = e;
        }
        e.call(t.prototype);
      }
    } else {
      try {
        throw Error();
      } catch (e) {
        r = e;
      }
      e();
    }
  } catch (t) {
    if (t && r && typeof t.stack == `string`) {
      for (var i = t.stack.split(`
`), a = r.stack.split(`
`), o = i.length - 1, s = a.length - 1; o >= 1 && s >= 0 && i[o] !== a[s];) {
        s--;
      }
      for (; o >= 1 && s >= 0; o--, s--) {
        if (i[o] !== a[s]) {
          if (o !== 1 || s !== 1) {
            do {
              o--;
              s--;
              if (s < 0 || i[o] !== a[s]) {
                var c = `
${i[o].replace(` at new `, ` at `)}`;
                if (e.displayName && c.includes(`<anonymous>`)) {
                  c = c.replace(`<anonymous>`, e.displayName);
                }
                return c;
              }
            } while (o >= 1 && s >= 0);
          }
          break;
        }
      }
    }
  } finally {
    pl = false;
    Error.prepareStackTrace = n;
  }
  if (e = e ? e.displayName || e.name : ``) {
    return En(e);
  } else {
    return ``;
  }
}
function On(e) {
  switch (e.tag) {
    case 5:
      return En(e.type);
    case 16:
      return En(`Lazy`);
    case 13:
      return En(`Suspense`);
    case 19:
      return En(`SuspenseList`);
    case 0:
    case 2:
    case 15:
      e = Dn(e.type, false);
      return e;
    case 11:
      e = Dn(e.type.render, false);
      return e;
    case 1:
      e = Dn(e.type, true);
      return e;
    default:
      return ``;
  }
}
function kn(e) {
  if (e == null) {
    return null;
  }
  if (typeof e == `function`) {
    return e.displayName || e.name || null;
  }
  if (typeof e == `string`) {
    return e;
  }
  switch (e) {
    case el:
      return `Fragment`;
    case $c:
      return `Portal`;
    case nl:
      return `Profiler`;
    case tl:
      return `StrictMode`;
    case ol:
      return `Suspense`;
    case sl:
      return `SuspenseList`;
  }
  if (typeof e == `object`) {
    switch (e.$$typeof) {
      case il:
        return `${e.displayName || `Context`}.Consumer`;
      case rl:
        return `${e._context.displayName || `Context`}.Provider`;
      case al:
        var t = e.render;
        e = e.displayName;
        e ||= (e = t.displayName || t.name || ``, e === `` ? `ForwardRef` : `ForwardRef(${e})`);
        return e;
      case cl:
        t = e.displayName || null;
        if (t === null) {
          return kn(e.type) || `Memo`;
        } else {
          return t;
        }
      case ll:
        t = e._payload;
        e = e._init;
        try {
          return kn(e(t));
        } catch {}
    }
  }
  return null;
}
function An(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return `Cache`;
    case 9:
      return `${t.displayName || `Context`}.Consumer`;
    case 10:
      return `${t._context.displayName || `Context`}.Provider`;
    case 18:
      return `DehydratedFragment`;
    case 11:
      e = t.render;
      e = e.displayName || e.name || ``;
      return t.displayName || (e === `` ? `ForwardRef` : `ForwardRef(${e})`);
    case 7:
      return `Fragment`;
    case 5:
      return t;
    case 4:
      return `Portal`;
    case 3:
      return `Root`;
    case 6:
      return `Text`;
    case 16:
      return kn(t);
    case 8:
      if (t === tl) {
        return `StrictMode`;
      } else {
        return `Mode`;
      }
    case 22:
      return `Offscreen`;
    case 12:
      return `Profiler`;
    case 21:
      return `Scope`;
    case 13:
      return `Suspense`;
    case 19:
      return `SuspenseList`;
    case 25:
      return `TracingMarker`;
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == `function`) {
        return t.displayName || t.name || null;
      }
      if (typeof t == `string`) {
        return t;
      }
  }
  return null;
}
function jn(e) {
  switch (typeof e) {
    case `boolean`:
    case `number`:
    case `string`:
    case `undefined`:
      return e;
    case `object`:
      return e;
    default:
      return ``;
  }
}
function Mn(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === `input` && (t === `checkbox` || t === `radio`);
}
function Nn(e) {
  var t = Mn(e) ? `checked` : `value`;
  var n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t);
  var r = `${e[t]}`;
  if (!e.hasOwnProperty(t) && n !== undefined && typeof n.get == `function` && typeof n.set == `function`) {
    var i = n.get;
    var a = n.set;
    Object.defineProperty(e, t, {
      configurable: true,
      get: function () {
        return i.call(this);
      },
      set: function (e) {
        r = `${e}`;
        a.call(this, e);
      }
    });
    Object.defineProperty(e, t, {
      enumerable: n.enumerable
    });
    return {
      getValue: function () {
        return r;
      },
      setValue: function (e) {
        r = `${e}`;
      },
      stopTracking: function () {
        e._valueTracker = null;
        delete e[t];
      }
    };
  }
}
function Pn(e) {
  e._valueTracker ||= Nn(e);
}
function Fn(e) {
  if (!e) {
    return false;
  }
  var t = e._valueTracker;
  if (!t) {
    return true;
  }
  var n = t.getValue();
  var r = ``;
  if (e) {
    r = Mn(e) ? e.checked ? `true` : `false` : e.value;
  }
  e = r;
  return e !== n && (t.setValue(e), true);
}
function In(e) {
  e ||= typeof document < `u` ? document : undefined;
  if (e === undefined) {
    return null;
  }
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Ln(e, t) {
  var n = t.checked;
  return F({}, t, {
    defaultChecked: undefined,
    defaultValue: undefined,
    value: undefined,
    checked: n ?? e._wrapperState.initialChecked
  });
}
function Rn(e, t) {
  var n = t.defaultValue == null ? `` : t.defaultValue;
  var r = t.checked == null ? t.defaultChecked : t.checked;
  n = jn(t.value == null ? n : t.value);
  e._wrapperState = {
    initialChecked: r,
    initialValue: n,
    controlled: t.type === `checkbox` || t.type === `radio` ? t.checked != null : t.value != null
  };
}
function zn(e, t) {
  t = t.checked;
  if (t != null) {
    wn(e, `checked`, t, false);
  }
}
function Bn(e, t) {
  zn(e, t);
  var n = jn(t.value);
  var r = t.type;
  if (n != null) {
    if (r === `number`) {
      if (n === 0 && e.value === `` || e.value != n) {
        e.value = `${n}`;
      }
    } else if (e.value !== `${n}`) {
      e.value = `${n}`;
    }
  } else if (r === `submit` || r === `reset`) {
    e.removeAttribute(`value`);
    return;
  }
  if (t.hasOwnProperty(`value`)) {
    Hn(e, t.type, n);
  } else if (t.hasOwnProperty(`defaultValue`)) {
    Hn(e, t.type, jn(t.defaultValue));
  }
  if (t.checked == null && t.defaultChecked != null) {
    e.defaultChecked = !!t.defaultChecked;
  }
}
function Vn(e, t, n) {
  if (t.hasOwnProperty(`value`) || t.hasOwnProperty(`defaultValue`)) {
    var r = t.type;
    if ((r === `submit` || r === `reset`) && (t.value === undefined || t.value === null)) {
      return;
    }
    t = `${e._wrapperState.initialValue}`;
    if (!n && t !== e.value) {
      e.value = t;
    }
    e.defaultValue = t;
  }
  n = e.name;
  if (n !== ``) {
    e.name = ``;
  }
  e.defaultChecked = !!e._wrapperState.initialChecked;
  if (n !== ``) {
    e.name = n;
  }
}
function Hn(e, t, n) {
  if (t !== `number` || In(e.ownerDocument) !== e) {
    if (n == null) {
      e.defaultValue = `${e._wrapperState.initialValue}`;
    } else if (e.defaultValue !== `${n}`) {
      e.defaultValue = `${n}`;
    }
  }
}
function Un(e, t, n, r) {
  e = e.options;
  if (t) {
    t = {};
    for (var i = 0; i < n.length; i++) {
      t[`$${n[i]}`] = true;
    }
    for (n = 0; n < e.length; n++) {
      i = t.hasOwnProperty(`$${e[n].value}`);
      if (e[n].selected !== i) {
        e[n].selected = i;
      }
      if (i && r) {
        e[n].defaultSelected = true;
      }
    }
  } else {
    n = `${jn(n)}`;
    t = null;
    i = 0;
    for (; i < e.length; i++) {
      if (e[i].value === n) {
        e[i].selected = true;
        if (r) {
          e[i].defaultSelected = true;
        }
        return;
      }
      if (t === null && !e[i].disabled) {
        t = e[i];
      }
    }
    if (t !== null) {
      t.selected = true;
    }
  }
}
function Wn(e, t) {
  if (t.dangerouslySetInnerHTML != null) {
    throw Error(w(91));
  }
  return F({}, t, {
    value: undefined,
    defaultValue: undefined,
    children: `${e._wrapperState.initialValue}`
  });
}
function Gn(e, t) {
  var n = t.value;
  if (n == null) {
    n = t.children;
    t = t.defaultValue;
    if (n != null) {
      if (t != null) {
        throw Error(w(92));
      }
      if (ml(n)) {
        if (n.length > 1) {
          throw Error(w(93));
        }
        n = n[0];
      }
      t = n;
    }
    t ??= ``;
    n = t;
  }
  e._wrapperState = {
    initialValue: jn(n)
  };
}
function Kn(e, t) {
  var n = jn(t.value);
  var r = jn(t.defaultValue);
  if (n != null) {
    n = `${n}`;
    if (n !== e.value) {
      e.value = n;
    }
    if (t.defaultValue == null && e.defaultValue !== n) {
      e.defaultValue = n;
    }
  }
  if (r != null) {
    e.defaultValue = `${r}`;
  }
}
function qn(e) {
  var t = e.textContent;
  if (t === e._wrapperState.initialValue && t !== `` && t !== null) {
    e.value = t;
  }
}
function Jn(e) {
  switch (e) {
    case `svg`:
      return `http://www.w3.org/2000/svg`;
    case `math`:
      return `http://www.w3.org/1998/Math/MathML`;
    default:
      return `http://www.w3.org/1999/xhtml`;
  }
}
function Yn(e, t) {
  if (e == null || e === `http://www.w3.org/1999/xhtml`) {
    return Jn(t);
  } else if (e === `http://www.w3.org/2000/svg` && t === `foreignObject`) {
    return `http://www.w3.org/1999/xhtml`;
  } else {
    return e;
  }
}
function Xn(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
function Zn(e, t, n) {
  if (t == null || typeof t == `boolean` || t === ``) {
    return ``;
  } else if (n || typeof t != `number` || t === 0 || _l.hasOwnProperty(e) && _l[e]) {
    return `${t}`.trim();
  } else {
    return `${t}px`;
  }
}
function Qn(e, t) {
  e = e.style;
  for (var n in t) {
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf(`--`) === 0;
      var i = Zn(n, t[n], r);
      if (n === `float`) {
        n = `cssFloat`;
      }
      if (r) {
        e.setProperty(n, i);
      } else {
        e[n] = i;
      }
    }
  }
}
function $n(e, t) {
  if (t) {
    if (yl[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) {
      throw Error(w(137, e));
    }
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) {
        throw Error(w(60));
      }
      if (typeof t.dangerouslySetInnerHTML != `object` || !(`__html` in t.dangerouslySetInnerHTML)) {
        throw Error(w(61));
      }
    }
    if (t.style != null && typeof t.style != `object`) {
      throw Error(w(62));
    }
  }
}
function er(e, t) {
  if (e.indexOf(`-`) === -1) {
    return typeof t.is == `string`;
  }
  switch (e) {
    case `annotation-xml`:
    case `color-profile`:
    case `font-face`:
    case `font-face-src`:
    case `font-face-uri`:
    case `font-face-format`:
    case `font-face-name`:
    case `missing-glyph`:
      return false;
    default:
      return true;
  }
}
function tr(e) {
  e = e.target || e.srcElement || r;
  if (e.correspondingUseElement) {
    e = e.correspondingUseElement;
  }
  if (e.nodeType === 3) {
    return e.parentNode;
  } else {
    return e;
  }
}
function nr(e) {
  if (e = Wi(e)) {
    if (typeof xl != `function`) {
      throw Error(w(280));
    }
    var t = e.stateNode;
    if (t) {
      t = Ki(t);
      xl(e.stateNode, e.type, t);
    }
  }
}
function rr(e) {
  if (Sl) {
    if (Cl) {
      Cl.push(e);
    } else {
      Cl = [e];
    }
  } else {
    Sl = e;
  }
}
function ir() {
  if (Sl) {
    var e = Sl;
    var t = Cl;
    Cl = Sl = null;
    nr(e);
    if (t) {
      for (e = 0; e < t.length; e++) {
        nr(t[e]);
      }
    }
  }
}
function ar(e, t) {
  return e(t);
}
function or() {}
function sr(e, t, n) {
  if (wl) {
    return e(t, n);
  }
  wl = true;
  try {
    return ar(e, t, n);
  } finally {
    wl = false;
    if (Sl !== null || Cl !== null) {
      or();
      ir();
    }
  }
}
function cr(e, t) {
  var n = e.stateNode;
  if (n === null) {
    return null;
  }
  var r = Ki(n);
  if (r === null) {
    return null;
  }
  n = r[t];
  e: switch (t) {
    case `onClick`:
    case `onClickCapture`:
    case `onDoubleClick`:
    case `onDoubleClickCapture`:
    case `onMouseDown`:
    case `onMouseDownCapture`:
    case `onMouseMove`:
    case `onMouseMoveCapture`:
    case `onMouseUp`:
    case `onMouseUpCapture`:
    case `onMouseEnter`:
      if (!(r = !r.disabled)) {
        e = e.type;
        r = e !== `button` && e !== `input` && e !== `select` && e !== `textarea`;
      }
      e = !r;
      break e;
    default:
      e = false;
  }
  if (e) {
    return null;
  }
  if (n && typeof n != `function`) {
    throw Error(w(231, t, typeof n));
  }
  return n;
}
function lr(e, t, n, r, i, a, o, s, c) {
  var l = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, l);
  } catch (e) {
    this.onError(e);
  }
}
function ur(e, t, n, r, i, a, o, s, c) {
  Dl = false;
  Ol = null;
  lr.apply(jl, arguments);
}
function dr(e, t, n, r, i, a, o, s, c) {
  ur.apply(this, arguments);
  if (Dl) {
    if (!Dl) {
      throw Error(w(198));
    }
    var l = Ol;
    Dl = false;
    Ol = null;
    if (!kl) {
      kl = true;
      Al = l;
    }
  }
}
function fr(e) {
  var t = e;
  var n = e;
  if (e.alternate) {
    while (t.return) {
      t = t.return;
    }
  } else {
    e = t;
    do {
      t = e;
      if (t.flags & 4098) {
        n = t.return;
      }
      e = t.return;
    } while (e);
  }
  if (t.tag === 3) {
    return n;
  } else {
    return null;
  }
}
function pr(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (t === null) {
      e = e.alternate;
      if (e !== null) {
        t = e.memoizedState;
      }
    }
    if (t !== null) {
      return t.dehydrated;
    }
  }
  return null;
}
function mr(e) {
  if (fr(e) !== e) {
    throw Error(w(188));
  }
}
function hr(e) {
  var t = e.alternate;
  if (!t) {
    t = fr(e);
    if (t === null) {
      throw Error(w(188));
    }
    if (t === e) {
      return e;
    } else {
      return null;
    }
  }
  var n = e;
  var r = t;
  while (true) {
    var i = n.return;
    if (i === null) {
      break;
    }
    var a = i.alternate;
    if (a === null) {
      r = i.return;
      if (r !== null) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === a.child) {
      for (a = i.child; a;) {
        if (a === n) {
          mr(i);
          return e;
        }
        if (a === r) {
          mr(i);
          return t;
        }
        a = a.sibling;
      }
      throw Error(w(188));
    }
    if (n.return !== r.return) {
      n = i;
      r = a;
    } else {
      var o = false;
      for (var s = i.child; s;) {
        if (s === n) {
          o = true;
          n = i;
          r = a;
          break;
        }
        if (s === r) {
          o = true;
          r = i;
          n = a;
          break;
        }
        s = s.sibling;
      }
      if (!o) {
        for (s = a.child; s;) {
          if (s === n) {
            o = true;
            n = a;
            r = i;
            break;
          }
          if (s === r) {
            o = true;
            r = a;
            n = i;
            break;
          }
          s = s.sibling;
        }
        if (!o) {
          throw Error(w(189));
        }
      }
    }
    if (n.alternate !== r) {
      throw Error(w(190));
    }
  }
  if (n.tag !== 3) {
    throw Error(w(188));
  }
  if (n.stateNode.current === n) {
    return e;
  } else {
    return t;
  }
}
function gr(e) {
  e = hr(e);
  if (e === null) {
    return null;
  } else {
    return _r(e);
  }
}
function _r(e) {
  if (e.tag === 5 || e.tag === 6) {
    return e;
  }
  for (e = e.child; e !== null;) {
    var t = _r(e);
    if (t !== null) {
      return t;
    }
    e = e.sibling;
  }
  return null;
}
function vr(e) {
  if (Ul && typeof Ul.onCommitFiberRoot == `function`) {
    try {
      Ul.onCommitFiberRoot(Hl, e, undefined, (e.current.flags & 128) == 128);
    } catch {}
  }
}
function yr(e) {
  e >>>= 0;
  if (e === 0) {
    return 32;
  } else {
    return 31 - (Gl(e) / Kl | 0) | 0;
  }
}
function br(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function xr(e, t) {
  var n = e.pendingLanes;
  if (n === 0) {
    return 0;
  }
  var r = 0;
  var i = e.suspendedLanes;
  var a = e.pingedLanes;
  var o = n & 268435455;
  if (o !== 0) {
    var s = o & ~i;
    if (s === 0) {
      a &= o;
      if (a !== 0) {
        r = br(a);
      }
    } else {
      r = br(s);
    }
  } else {
    o = n & ~i;
    if (o === 0) {
      if (a !== 0) {
        r = br(a);
      }
    } else {
      r = br(o);
    }
  }
  if (r === 0) {
    return 0;
  }
  if (t !== 0 && t !== r && (t & i) === 0 && (i = r & -r, a = t & -t, i >= a || i === 16 && a & 4194240)) {
    return t;
  }
  if (r & 4) {
    r |= n & 16;
  }
  t = e.entangledLanes;
  if (t !== 0) {
    e = e.entanglements;
    t &= r;
    while (t > 0) {
      n = 31 - Wl(t);
      i = 1 << n;
      r |= e[n];
      t &= ~i;
    }
  }
  return r;
}
function Sr(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5000;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Cr(e, t) {
  var n = e.suspendedLanes;
  var r = e.pingedLanes;
  var i = e.expirationTimes;
  for (var a = e.pendingLanes; a > 0;) {
    var o = 31 - Wl(a);
    var s = 1 << o;
    var c = i[o];
    if (c === -1) {
      if ((s & n) === 0 || (s & r) !== 0) {
        i[o] = Sr(s, t);
      }
    } else if (c <= t) {
      e.expiredLanes |= s;
    }
    a &= ~s;
  }
}
function wr(e) {
  e = e.pendingLanes & -1073741825;
  if (e === 0) {
    if (e & 1073741824) {
      return 1073741824;
    } else {
      return 0;
    }
  } else {
    return e;
  }
}
function Tr() {
  var e = ql;
  ql <<= 1;
  if (!(ql & 4194240)) {
    ql = 64;
  }
  return e;
}
function Er(e) {
  var t = [];
  for (var n = 0; n < 31; n++) {
    t.push(e);
  }
  return t;
}
function Dr(e, t, n) {
  e.pendingLanes |= t;
  if (t !== 536870912) {
    e.suspendedLanes = 0;
    e.pingedLanes = 0;
  }
  e = e.eventTimes;
  t = 31 - Wl(t);
  e[t] = n;
}
function Or(e, t) {
  var n = e.pendingLanes & ~t;
  e.pendingLanes = t;
  e.suspendedLanes = 0;
  e.pingedLanes = 0;
  e.expiredLanes &= t;
  e.mutableReadLanes &= t;
  e.entangledLanes &= t;
  t = e.entanglements;
  var r = e.eventTimes;
  for (e = e.expirationTimes; n > 0;) {
    var i = 31 - Wl(n);
    var a = 1 << i;
    t[i] = 0;
    r[i] = -1;
    e[i] = -1;
    n &= ~a;
  }
}
function kr(e, t) {
  var n = e.entangledLanes |= t;
  for (e = e.entanglements; n;) {
    var r = 31 - Wl(n);
    var i = 1 << r;
    if (i & t | e[r] & t) {
      e[r] |= t;
    }
    n &= ~i;
  }
}
function Ar(e) {
  e &= -e;
  if (e > 1) {
    if (e > 4) {
      if (e & 268435455) {
        return 16;
      } else {
        return 536870912;
      }
    } else {
      return 4;
    }
  } else {
    return 1;
  }
}
function jr(e, t) {
  switch (e) {
    case `focusin`:
    case `focusout`:
      nu = null;
      break;
    case `dragenter`:
    case `dragleave`:
      ru = null;
      break;
    case `mouseover`:
    case `mouseout`:
      iu = null;
      break;
    case `pointerover`:
    case `pointerout`:
      au.delete(t.pointerId);
      break;
    case `gotpointercapture`:
    case `lostpointercapture`:
      ou.delete(t.pointerId);
  }
}
function Mr(e, t, n, r, i, a) {
  if (e === null || e.nativeEvent !== a) {
    e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: r,
      nativeEvent: a,
      targetContainers: [i]
    };
    if (t !== null) {
      t = Wi(t);
      if (t !== null) {
        Xl(t);
      }
    }
    return e;
  } else {
    e.eventSystemFlags |= r;
    t = e.targetContainers;
    if (i !== null && t.indexOf(i) === -1) {
      t.push(i);
    }
    return e;
  }
}
function Nr(e, t, n, r, i) {
  switch (t) {
    case `focusin`:
      nu = Mr(nu, e, t, n, r, i);
      return true;
    case `dragenter`:
      ru = Mr(ru, e, t, n, r, i);
      return true;
    case `mouseover`:
      iu = Mr(iu, e, t, n, r, i);
      return true;
    case `pointerover`:
      var a = i.pointerId;
      au.set(a, Mr(au.get(a) || null, e, t, n, r, i));
      return true;
    case `gotpointercapture`:
      a = i.pointerId;
      ou.set(a, Mr(ou.get(a) || null, e, t, n, r, i));
      return true;
  }
  return false;
}
function Pr(e) {
  var t = Ui(e.target);
  if (t !== null) {
    var n = fr(t);
    if (n !== null) {
      t = n.tag;
      if (t === 13) {
        t = pr(n);
        if (t !== null) {
          e.blockedOn = t;
          $l(e.priority, function () {
            Zl(n);
          });
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Fr(e) {
  if (e.blockedOn !== null) {
    return false;
  }
  for (var t = e.targetContainers; t.length > 0;) {
    var n = Ur(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n !== null) {
      t = Wi(n);
      if (t !== null) {
        Xl(t);
      }
      e.blockedOn = n;
      return false;
    }
    n = e.nativeEvent;
    var r = new n.constructor(n.type, n);
    bl = r;
    n.target.dispatchEvent(r);
    bl = null;
    t.shift();
  }
  return true;
}
function Ir(e, t, n) {
  if (Fr(e)) {
    n.delete(t);
  }
}
function Lr() {
  eu = false;
  if (nu !== null && Fr(nu)) {
    nu = null;
  }
  if (ru !== null && Fr(ru)) {
    ru = null;
  }
  if (iu !== null && Fr(iu)) {
    iu = null;
  }
  au.forEach(Ir);
  ou.forEach(Ir);
}
function Rr(e, t) {
  if (e.blockedOn === t) {
    e.blockedOn = null;
    if (!eu) {
      eu = true;
      Hc.unstable_scheduleCallback(Hc.unstable_NormalPriority, Lr);
    }
  }
}
function zr(e) {
  function t(t) {
    return Rr(t, e);
  }
  if (tu.length > 0) {
    Rr(tu[0], e);
    for (var n = 1; n < tu.length; n++) {
      var r = tu[n];
      if (r.blockedOn === e) {
        r.blockedOn = null;
      }
    }
  }
  if (nu !== null) {
    Rr(nu, e);
  }
  if (ru !== null) {
    Rr(ru, e);
  }
  if (iu !== null) {
    Rr(iu, e);
  }
  au.forEach(t);
  ou.forEach(t);
  n = 0;
  for (; n < su.length; n++) {
    r = su[n];
    if (r.blockedOn === e) {
      r.blockedOn = null;
    }
  }
  while (su.length > 0 && (n = su[0], n.blockedOn === null)) {
    Pr(n);
    if (n.blockedOn === null) {
      su.shift();
    }
  }
}
function Br(e, t, n, r) {
  var i = L;
  var a = lu.transition;
  lu.transition = null;
  try {
    L = 1;
    Hr(e, t, n, r);
  } finally {
    L = i;
    lu.transition = a;
  }
}
function Vr(e, t, n, r) {
  var i = L;
  var a = lu.transition;
  lu.transition = null;
  try {
    L = 4;
    Hr(e, t, n, r);
  } finally {
    L = i;
    lu.transition = a;
  }
}
function Hr(e, t, n, r) {
  if (uu) {
    var i = Ur(e, t, n, r);
    if (i === null) {
      Ai(e, t, r, du, n);
      jr(e, r);
    } else if (Nr(i, e, t, n, r)) {
      r.stopPropagation();
    } else {
      jr(e, r);
      if (t & 4 && cu.indexOf(e) > -1) {
        while (i !== null) {
          var a = Wi(i);
          if (a !== null) {
            Yl(a);
          }
          a = Ur(e, t, n, r);
          if (a === null) {
            Ai(e, t, r, du, n);
          }
          if (a === i) {
            break;
          }
          i = a;
        }
        if (i !== null) {
          r.stopPropagation();
        }
      } else {
        Ai(e, t, r, null, n);
      }
    }
  }
}
function Ur(e, t, n, r) {
  du = null;
  e = tr(r);
  e = Ui(e);
  if (e !== null) {
    t = fr(e);
    if (t === null) {
      e = null;
    } else {
      n = t.tag;
      if (n === 13) {
        e = pr(t);
        if (e !== null) {
          return e;
        }
        e = null;
      } else if (n === 3) {
        if (t.stateNode.current.memoizedState.isDehydrated) {
          if (t.tag === 3) {
            return t.stateNode.containerInfo;
          } else {
            return null;
          }
        }
        e = null;
      } else if (t !== e) {
        e = null;
      }
    }
  }
  du = e;
  return null;
}
function Wr(e) {
  switch (e) {
    case `cancel`:
    case `click`:
    case `close`:
    case `contextmenu`:
    case `copy`:
    case `cut`:
    case `auxclick`:
    case `dblclick`:
    case `dragend`:
    case `dragstart`:
    case `drop`:
    case `focusin`:
    case `focusout`:
    case `input`:
    case `invalid`:
    case `keydown`:
    case `keypress`:
    case `keyup`:
    case `mousedown`:
    case `mouseup`:
    case `paste`:
    case `pause`:
    case `play`:
    case `pointercancel`:
    case `pointerdown`:
    case `pointerup`:
    case `ratechange`:
    case `reset`:
    case `resize`:
    case `seeked`:
    case `submit`:
    case `touchcancel`:
    case `touchend`:
    case `touchstart`:
    case `volumechange`:
    case `change`:
    case `selectionchange`:
    case `textInput`:
    case `compositionstart`:
    case `compositionend`:
    case `compositionupdate`:
    case `beforeblur`:
    case `afterblur`:
    case `beforeinput`:
    case `blur`:
    case `fullscreenchange`:
    case `focus`:
    case `hashchange`:
    case `popstate`:
    case `select`:
    case `selectstart`:
      return 1;
    case `drag`:
    case `dragenter`:
    case `dragexit`:
    case `dragleave`:
    case `dragover`:
    case `mousemove`:
    case `mouseout`:
    case `mouseover`:
    case `pointermove`:
    case `pointerout`:
    case `pointerover`:
    case `scroll`:
    case `toggle`:
    case `touchmove`:
    case `wheel`:
    case `mouseenter`:
    case `mouseleave`:
    case `pointerenter`:
    case `pointerleave`:
      return 4;
    case `message`:
      switch (Il()) {
        case Ll:
          return 1;
        case Rl:
          return 4;
        case zl:
        case Bl:
          return 16;
        case Vl:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
function Gr() {
  if (mu) {
    return mu;
  }
  var e;
  var t;
  var n = pu;
  var r = n.length;
  var i = `value` in fu ? fu.value : fu.textContent;
  var a = i.length;
  for (e = 0; e < r && n[e] === i[e]; e++);
  var o = r - e;
  for (t = 1; t <= o && n[r - t] === i[a - t]; t++);
  return mu = i.slice(e, t > 1 ? 1 - t : undefined);
}
function Kr(e) {
  var t = e.keyCode;
  if (`charCode` in e) {
    e = e.charCode;
    if (e === 0 && t === 13) {
      e = 13;
    }
  } else {
    e = t;
  }
  if (e === 10) {
    e = 13;
  }
  if (e >= 32 || e === 13) {
    return e;
  } else {
    return 0;
  }
}
function qr() {
  return true;
}
function Jr() {
  return false;
}
function Yr(e) {
  function t(t, n, r, i, a) {
    this._reactName = t;
    this._targetInst = r;
    this.type = n;
    this.nativeEvent = i;
    this.target = a;
    this.currentTarget = null;
    for (var o in e) {
      if (e.hasOwnProperty(o)) {
        t = e[o];
        this[o] = t ? t(i) : i[o];
      }
    }
    this.isDefaultPrevented = (i.defaultPrevented == null ? i.returnValue === false : i.defaultPrevented) ? qr : Jr;
    this.isPropagationStopped = Jr;
    return this;
  }
  F(t.prototype, {
    preventDefault: function () {
      this.defaultPrevented = true;
      var e = this.nativeEvent;
      if (e) {
        if (e.preventDefault) {
          e.preventDefault();
        } else if (typeof e.returnValue != `unknown`) {
          e.returnValue = false;
        }
        this.isDefaultPrevented = qr;
      }
    },
    stopPropagation: function () {
      var e = this.nativeEvent;
      if (e) {
        if (e.stopPropagation) {
          e.stopPropagation();
        } else if (typeof e.cancelBubble != `unknown`) {
          e.cancelBubble = true;
        }
        this.isPropagationStopped = qr;
      }
    },
    persist: function () {},
    isPersistent: qr
  });
  return t;
}
function Xr(e) {
  var t = this.nativeEvent;
  if (t.getModifierState) {
    return t.getModifierState(e);
  } else {
    return !!(e = ju[e]) && !!t[e];
  }
}
function Zr() {
  return Xr;
}
function Qr(e, t) {
  switch (e) {
    case `keyup`:
      return Lu.indexOf(t.keyCode) !== -1;
    case `keydown`:
      return t.keyCode !== 229;
    case `keypress`:
    case `mousedown`:
    case `focusout`:
      return true;
    default:
      return false;
  }
}
function $r(e) {
  e = e.detail;
  if (typeof e == `object` && `data` in e) {
    return e.data;
  } else {
    return null;
  }
}
function ei(e, t) {
  switch (e) {
    case `compositionend`:
      return $r(t);
    case `keypress`:
      if (t.which === 32) {
        Uu = true;
        return Hu;
      } else {
        return null;
      }
    case `textInput`:
      e = t.data;
      if (e === Hu && Uu) {
        return null;
      } else {
        return e;
      }
    default:
      return null;
  }
}
function ti(e, t) {
  if (Wu) {
    if (e === `compositionend` || !Ru && Qr(e, t)) {
      e = Gr();
      mu = pu = fu = null;
      Wu = false;
      return e;
    } else {
      return null;
    }
  }
  switch (e) {
    case `paste`:
      return null;
    case `keypress`:
      if (!t.ctrlKey && !t.altKey && !t.metaKey || t.ctrlKey && t.altKey) {
        if (t.char && t.char.length > 1) {
          return t.char;
        }
        if (t.which) {
          return String.fromCharCode(t.which);
        }
      }
      return null;
    case `compositionend`:
      if (Vu && t.locale !== `ko`) {
        return null;
      } else {
        return t.data;
      }
    default:
      return null;
  }
}
function ni(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  if (t === `input`) {
    return !!Gu[e.type];
  } else {
    return t === `textarea`;
  }
}
function ri(e, t, n, r) {
  rr(r);
  t = Mi(t, `onChange`);
  if (t.length > 0) {
    n = new yu(`onChange`, `change`, null, n, r);
    e.push({
      event: n,
      listeners: t
    });
  }
}
function ii(e) {
  Ei(e, 0);
}
function ai(e) {
  if (Fn(Gi(e))) {
    return e;
  }
}
function oi(e, t) {
  if (e === `change`) {
    return t;
  }
}
function si() {
  if (Ku) {
    Ku.detachEvent(`onpropertychange`, ci);
    qu = Ku = null;
  }
}
function ci(e) {
  if (e.propertyName === `value` && ai(qu)) {
    var t = [];
    ri(t, qu, e, tr(e));
    sr(ii, t);
  }
}
function li(e, t, n) {
  if (e === `focusin`) {
    si();
    Ku = t;
    qu = n;
    Ku.attachEvent(`onpropertychange`, ci);
  } else if (e === `focusout`) {
    si();
  }
}
function ui(e) {
  if (e === `selectionchange` || e === `keyup` || e === `keydown`) {
    return ai(qu);
  }
}
function di(e, t) {
  if (e === `click`) {
    return ai(t);
  }
}
function fi(e, t) {
  if (e === `input` || e === `change`) {
    return ai(t);
  }
}
function pi(e, t) {
  return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
}
function mi(e, t) {
  if (Qu(e, t)) {
    return true;
  }
  if (typeof e != `object` || !e || typeof t != `object` || !t) {
    return false;
  }
  var n = Object.keys(e);
  var r = Object.keys(t);
  if (n.length !== r.length) {
    return false;
  }
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Kc.call(t, i) || !Qu(e[i], t[i])) {
      return false;
    }
  }
  return true;
}
function hi(e) {
  while (e && e.firstChild) {
    e = e.firstChild;
  }
  return e;
}
function gi(e, t) {
  var n = hi(e);
  e = 0;
  var r;
  for (; n;) {
    if (n.nodeType === 3) {
      r = e + n.textContent.length;
      if (e <= t && r >= t) {
        return {
          node: n,
          offset: t - e
        };
      }
      e = r;
    }
    e: {
      while (n) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = undefined;
    }
    n = hi(n);
  }
}
function _i(e, t) {
  return !!e && !!t && (e === t || (!e || e.nodeType !== 3) && (t && t.nodeType === 3 ? _i(e, t.parentNode) : `contains` in e ? e.contains(t) : !!e.compareDocumentPosition && !!(e.compareDocumentPosition(t) & 16)));
}
function vi() {
  for (var e = r, t = In(); t instanceof e.HTMLIFrameElement;) {
    try {
      var n = typeof t.contentWindow.location.href == `string`;
    } catch {
      n = false;
    }
    if (!n) {
      break;
    }
    e = t.contentWindow;
    t = In(e.document);
  }
  return t;
}
function yi(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t && (t === `input` && (e.type === `text` || e.type === `search` || e.type === `tel` || e.type === `url` || e.type === `password`) || t === `textarea` || e.contentEditable === `true`);
}
function bi(e) {
  var t = vi();
  var n = e.focusedElem;
  var i = e.selectionRange;
  if (t !== n && n && n.ownerDocument && _i(n.ownerDocument.documentElement, n)) {
    if (i !== null && yi(n)) {
      t = i.start;
      e = i.end;
      if (e === undefined) {
        e = t;
      }
      if (`selectionStart` in n) {
        n.selectionStart = t;
        n.selectionEnd = Math.min(e, n.value.length);
      } else {
        e = (t = n.ownerDocument || document) && t.defaultView || r;
        if (e.getSelection) {
          e = e.getSelection();
          var a = n.textContent.length;
          var o = Math.min(i.start, a);
          i = i.end === undefined ? o : Math.min(i.end, a);
          if (!e.extend && o > i) {
            a = i;
            i = o;
            o = a;
          }
          a = gi(n, o);
          var s = gi(n, i);
          if (a && s && (e.rangeCount !== 1 || e.anchorNode !== a.node || e.anchorOffset !== a.offset || e.focusNode !== s.node || e.focusOffset !== s.offset)) {
            t = t.createRange();
            t.setStart(a.node, a.offset);
            e.removeAllRanges();
            if (o > i) {
              e.addRange(t);
              e.extend(s.node, s.offset);
            } else {
              t.setEnd(s.node, s.offset);
              e.addRange(t);
            }
          }
        }
      }
    }
    t = [];
    e = n;
    while (e = e.parentNode) {
      if (e.nodeType === 1) {
        t.push({
          element: e,
          left: e.scrollLeft,
          top: e.scrollTop
        });
      }
    }
    if (typeof n.focus == `function`) {
      n.focus();
    }
    n = 0;
    for (; n < t.length; n++) {
      e = t[n];
      e.element.scrollLeft = e.left;
      e.element.scrollTop = e.top;
    }
  }
}
function xi(e, t, n) {
  var i = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  if (!rd && ed != null && ed === In(i)) {
    i = ed;
    if (`selectionStart` in i && yi(i)) {
      i = {
        start: i.selectionStart,
        end: i.selectionEnd
      };
    } else {
      i = (i.ownerDocument && i.ownerDocument.defaultView || r).getSelection();
      i = {
        anchorNode: i.anchorNode,
        anchorOffset: i.anchorOffset,
        focusNode: i.focusNode,
        focusOffset: i.focusOffset
      };
    }
    if (!nd || !mi(nd, i)) {
      nd = i;
      i = Mi(td, `onSelect`);
      if (i.length > 0) {
        t = new yu(`onSelect`, `select`, null, t, n);
        e.push({
          event: t,
          listeners: i
        });
        t.target = ed;
      }
    }
  }
}
function Si(e, t) {
  var n = {};
  n[e.toLowerCase()] = t.toLowerCase();
  n[`Webkit${e}`] = `webkit${t}`;
  n[`Moz${e}`] = `moz${t}`;
  return n;
}
function Ci(e) {
  if (ad[e]) {
    return ad[e];
  }
  if (!id[e]) {
    return e;
  }
  var t;
  var n = id[e];
  for (t in n) {
    if (n.hasOwnProperty(t) && t in od) {
      return ad[e] = n[t];
    }
  }
  return e;
}
function wi(e, t) {
  dd.set(e, t);
  vn(t, [e]);
}
function Ti(e, t, n) {
  var r = e.type || `unknown-event`;
  e.currentTarget = n;
  dr(r, t, undefined, e);
  e.currentTarget = null;
}
function Ei(e, t) {
  t = (t & 4) != 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n];
    var i = r.event;
    r = r.listeners;
    e: {
      var a = undefined;
      if (t) {
        for (var o = r.length - 1; o >= 0; o--) {
          var s = r[o];
          var c = s.instance;
          var l = s.currentTarget;
          s = s.listener;
          if (c !== a && i.isPropagationStopped()) {
            break e;
          }
          Ti(i, s, l);
          a = c;
        }
      } else {
        for (o = 0; o < r.length; o++) {
          s = r[o];
          c = s.instance;
          l = s.currentTarget;
          s = s.listener;
          if (c !== a && i.isPropagationStopped()) {
            break e;
          }
          Ti(i, s, l);
          a = c;
        }
      }
    }
  }
  if (kl) {
    e = Al;
    kl = false;
    Al = null;
    throw e;
  }
}
function E(e, t) {
  var n = t[Ad];
  if (n === undefined) {
    n = t[Ad] = new Set();
  }
  var r = `${e}__bubble`;
  if (!n.has(r)) {
    ki(t, e, 2, false);
    n.add(r);
  }
}
function Di(e, t, n) {
  var r = 0;
  if (t) {
    r |= 4;
  }
  ki(n, e, r, t);
}
function Oi(e) {
  if (!e[_d]) {
    e[_d] = true;
    Uc.forEach(function (t) {
      if (t !== `selectionchange`) {
        if (!gd.has(t)) {
          Di(t, false, e);
        }
        Di(t, true, e);
      }
    });
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    if (t !== null && !t[_d]) {
      t[_d] = true;
      Di(`selectionchange`, false, t);
    }
  }
}
function ki(e, t, n, r) {
  switch (Wr(t)) {
    case 1:
      var i = Br;
      break;
    case 4:
      i = Vr;
      break;
    default:
      i = Hr;
  }
  n = i.bind(null, t, n, e);
  i = undefined;
  if (!!Tl && (t === `touchstart` || t === `touchmove` || t === `wheel`)) {
    i = true;
  }
  if (r) {
    if (i === undefined) {
      e.addEventListener(t, n, true);
    } else {
      e.addEventListener(t, n, {
        capture: true,
        passive: i
      });
    }
  } else if (i === undefined) {
    e.addEventListener(t, n, false);
  } else {
    e.addEventListener(t, n, {
      passive: i
    });
  }
}
function Ai(e, t, n, i, a) {
  var o = i;
  if (!(t & 1) && !(t & 2) && i !== null) {
    e: while (true) {
      if (i === null) {
        return;
      }
      var s = i.tag;
      if (s === 3 || s === 4) {
        var c = i.stateNode.containerInfo;
        if (c === a || c.nodeType === 8 && c.parentNode === a) {
          break;
        }
        if (s === 4) {
          for (s = i.return; s !== null;) {
            var l = s.tag;
            if ((l === 3 || l === 4) && (l = s.stateNode.containerInfo, l === a || l.nodeType === 8 && l.parentNode === a)) {
              return;
            }
            s = s.return;
          }
        }
        while (c !== null) {
          s = Ui(c);
          if (s === null) {
            return;
          }
          l = s.tag;
          if (l === 5 || l === 6) {
            i = o = s;
            continue e;
          }
          c = c.parentNode;
        }
      }
      i = i.return;
    }
  }
  sr(function () {
    var i = o;
    var a = tr(n);
    var s = [];
    e: {
      var c = dd.get(e);
      if (c !== undefined) {
        var l = yu;
        var u = e;
        switch (e) {
          case `keypress`:
            if (Kr(n) === 0) {
              break e;
            }
          case `keydown`:
          case `keyup`:
            l = Mu;
            break;
          case `focusin`:
            u = `focus`;
            l = Tu;
            break;
          case `focusout`:
            u = `blur`;
            l = Tu;
            break;
          case `beforeblur`:
          case `afterblur`:
            l = Tu;
            break;
          case `click`:
            if (n.button === 2) {
              break e;
            }
          case `auxclick`:
          case `dblclick`:
          case `mousedown`:
          case `mousemove`:
          case `mouseup`:
          case `mouseout`:
          case `mouseover`:
          case `contextmenu`:
            l = Cu;
            break;
          case `drag`:
          case `dragend`:
          case `dragenter`:
          case `dragexit`:
          case `dragleave`:
          case `dragover`:
          case `dragstart`:
          case `drop`:
            l = wu;
            break;
          case `touchcancel`:
          case `touchend`:
          case `touchmove`:
          case `touchstart`:
            l = Pu;
            break;
          case sd:
          case cd:
          case ld:
            l = Eu;
            break;
          case ud:
            l = Fu;
            break;
          case `scroll`:
            l = xu;
            break;
          case `wheel`:
            l = Iu;
            break;
          case `copy`:
          case `cut`:
          case `paste`:
            l = Du;
            break;
          case `gotpointercapture`:
          case `lostpointercapture`:
          case `pointercancel`:
          case `pointerdown`:
          case `pointermove`:
          case `pointerout`:
          case `pointerover`:
          case `pointerup`:
            l = Nu;
        }
        var d = (t & 4) != 0;
        var f = !d && e === `scroll`;
        var p = d ? c === null ? null : `${c}Capture` : c;
        d = [];
        for (var m, h = i; h !== null;) {
          m = h;
          var g = m.stateNode;
          if (m.tag === 5 && g !== null) {
            m = g;
            if (p !== null) {
              g = cr(h, p);
              if (g != null) {
                d.push(ji(h, g, m));
              }
            }
          }
          if (f) {
            break;
          }
          h = h.return;
        }
        if (d.length > 0) {
          c = new l(c, u, null, n, a);
          s.push({
            event: c,
            listeners: d
          });
        }
      }
    }
    if (!(t & 7)) {
      c = e === `mouseover` || e === `pointerover`;
      l = e === `mouseout` || e === `pointerout`;
      if ((!c || n === bl || !(u = n.relatedTarget || n.fromElement) || !Ui(u) && !u[kd]) && (l || c) && (c = a.window === a ? a : (c = a.ownerDocument) ? c.defaultView || c.parentWindow : r, l ? (u = n.relatedTarget || n.toElement, l = i, u = u ? Ui(u) : null, u !== null && (f = fr(u), u !== f || u.tag !== 5 && u.tag !== 6)) && (u = null) : (l = null, u = i), l !== u)) {
        d = Cu;
        g = `onMouseLeave`;
        p = `onMouseEnter`;
        h = `mouse`;
        if (e === `pointerout` || e === `pointerover`) {
          d = Nu;
          g = `onPointerLeave`;
          p = `onPointerEnter`;
          h = `pointer`;
        }
        f = l == null ? c : Gi(l);
        m = u == null ? c : Gi(u);
        c = new d(g, `${h}leave`, l, n, a);
        c.target = f;
        c.relatedTarget = m;
        g = null;
        if (Ui(a) === i) {
          d = new d(p, `${h}enter`, u, n, a);
          d.target = m;
          d.relatedTarget = f;
          g = d;
        }
        f = g;
        if (l && u) {
          e: {
            d = l;
            p = u;
            h = 0;
            m = d;
            for (; m; m = Ni(m)) {
              h++;
            }
            m = 0;
            g = p;
            for (; g; g = Ni(g)) {
              m++;
            }
            while (h - m > 0) {
              d = Ni(d);
              h--;
            }
            while (m - h > 0) {
              p = Ni(p);
              m--;
            }
            while (h--) {
              if (d === p || p !== null && d === p.alternate) {
                break e;
              }
              d = Ni(d);
              p = Ni(p);
            }
            d = null;
          }
        } else {
          d = null;
        }
        if (l !== null) {
          Pi(s, c, l, d, false);
        }
        if (u !== null && f !== null) {
          Pi(s, f, u, d, true);
        }
      }
      c = i ? Gi(i) : r;
      l = c.nodeName && c.nodeName.toLowerCase();
      if (l === `select` || l === `input` && c.type === `file`) {
        var _ = oi;
      } else if (ni(c)) {
        if (Ju) {
          _ = fi;
        } else {
          _ = ui;
          var v = li;
        }
      } else if ((l = c.nodeName) && l.toLowerCase() === `input` && (c.type === `checkbox` || c.type === `radio`)) {
        _ = di;
      }
      if (_ &&= _(e, i)) {
        ri(s, _, n, a);
      } else {
        if (v) {
          v(e, c, i);
        }
        if (e === `focusout` && (v = c._wrapperState) && v.controlled && c.type === `number`) {
          Hn(c, `number`, c.value);
        }
      }
      v = i ? Gi(i) : r;
      switch (e) {
        case `focusin`:
          if (ni(v) || v.contentEditable === `true`) {
            ed = v;
            td = i;
            nd = null;
          }
          break;
        case `focusout`:
          nd = td = ed = null;
          break;
        case `mousedown`:
          rd = true;
          break;
        case `contextmenu`:
        case `mouseup`:
        case `dragend`:
          rd = false;
          xi(s, n, a);
          break;
        case `selectionchange`:
          if ($u) {
            break;
          }
        case `keydown`:
        case `keyup`:
          xi(s, n, a);
      }
      var y;
      if (Ru) {
        e: {
          switch (e) {
            case `compositionstart`:
              var b = `onCompositionStart`;
              break e;
            case `compositionend`:
              b = `onCompositionEnd`;
              break e;
            case `compositionupdate`:
              b = `onCompositionUpdate`;
              break e;
          }
          b = undefined;
        }
      } else if (Wu) {
        if (Qr(e, n)) {
          b = `onCompositionEnd`;
        }
      } else if (e === `keydown` && n.keyCode === 229) {
        b = `onCompositionStart`;
      }
      if (b) {
        if (Vu && n.locale !== `ko`) {
          if (Wu || b !== `onCompositionStart`) {
            if (b === `onCompositionEnd` && Wu) {
              y = Gr();
            }
          } else {
            fu = a;
            pu = `value` in fu ? fu.value : fu.textContent;
            Wu = true;
          }
        }
        v = Mi(i, b);
        if (v.length > 0) {
          b = new Ou(b, e, null, n, a);
          s.push({
            event: b,
            listeners: v
          });
          if (y) {
            b.data = y;
          } else {
            y = $r(n);
            if (y !== null) {
              b.data = y;
            }
          }
        }
      }
      if (y = Bu ? ei(e, n) : ti(e, n)) {
        i = Mi(i, `onBeforeInput`);
        if (i.length > 0) {
          a = new Ou(`onBeforeInput`, `beforeinput`, null, n, a);
          s.push({
            event: a,
            listeners: i
          });
          a.data = y;
        }
      }
    }
    Ei(s, t);
  });
}
function ji(e, t, n) {
  return {
    instance: e,
    listener: t,
    currentTarget: n
  };
}
function Mi(e, t) {
  var n = `${t}Capture`;
  var r = [];
  for (; e !== null;) {
    var i = e;
    var a = i.stateNode;
    if (i.tag === 5 && a !== null) {
      i = a;
      a = cr(e, n);
      if (a != null) {
        r.unshift(ji(e, a, i));
      }
      a = cr(e, t);
      if (a != null) {
        r.push(ji(e, a, i));
      }
    }
    e = e.return;
  }
  return r;
}
function Ni(e) {
  if (e === null) {
    return null;
  }
  do {
    e = e.return;
  } while (e && e.tag !== 5);
  return e || null;
}
function Pi(e, t, n, r, i) {
  var a = t._reactName;
  var o = [];
  for (; n !== null && n !== r;) {
    var s = n;
    var c = s.alternate;
    var l = s.stateNode;
    if (c !== null && c === r) {
      break;
    }
    if (s.tag === 5 && l !== null) {
      s = l;
      if (i) {
        c = cr(n, a);
        if (c != null) {
          o.unshift(ji(n, c, s));
        }
      } else if (!i) {
        c = cr(n, a);
        if (c != null) {
          o.push(ji(n, c, s));
        }
      }
    }
    n = n.return;
  }
  if (o.length !== 0) {
    e.push({
      event: t,
      listeners: o
    });
  }
}
function Fi(e) {
  return (typeof e == `string` ? e : `${e}`).replace(vd, `
`).replace(yd, ``);
}
function Ii(e, t, n) {
  t = Fi(t);
  if (Fi(e) !== t && n) {
    throw Error(w(425));
  }
}
function Li() {}
function Ri(e, t) {
  return e === `textarea` || e === `noscript` || typeof t.children == `string` || typeof t.children == `number` || typeof t.dangerouslySetInnerHTML == `object` && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
}
function zi(e) {
  setTimeout(function () {
    throw e;
  });
}
function Bi(e, t) {
  var n = t;
  var r = 0;
  do {
    var i = n.nextSibling;
    e.removeChild(n);
    if (i && i.nodeType === 8) {
      n = i.data;
      if (n === `/$`) {
        if (r === 0) {
          e.removeChild(i);
          zr(t);
          return;
        }
        r--;
      } else if (n === `$` || n === `$?` || n === `$!`) {
        r++;
      }
    }
    n = i;
  } while (n);
  zr(t);
}
function Vi(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) {
      break;
    }
    if (t === 8) {
      t = e.data;
      if (t === `$` || t === `$!` || t === `$?`) {
        break;
      }
      if (t === `/$`) {
        return null;
      }
    }
  }
  return e;
}
function Hi(e) {
  e = e.previousSibling;
  var t = 0;
  for (; e;) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === `$` || n === `$!` || n === `$?`) {
        if (t === 0) {
          return e;
        }
        t--;
      } else if (n === `/$`) {
        t++;
      }
    }
    e = e.previousSibling;
  }
  return null;
}
function Ui(e) {
  var t = e[Dd];
  if (t) {
    return t;
  }
  for (var n = e.parentNode; n;) {
    if (t = n[kd] || n[Dd]) {
      n = t.alternate;
      if (t.child !== null || n !== null && n.child !== null) {
        for (e = Hi(e); e !== null;) {
          if (n = e[Dd]) {
            return n;
          }
          e = Hi(e);
        }
      }
      return t;
    }
    e = n;
    n = e.parentNode;
  }
  return null;
}
function Wi(e) {
  e = e[Dd] || e[kd];
  if (!e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) {
    return null;
  } else {
    return e;
  }
}
function Gi(e) {
  if (e.tag === 5 || e.tag === 6) {
    return e.stateNode;
  }
  throw Error(w(33));
}
function Ki(e) {
  return e[Od] || null;
}
function qi(e) {
  return {
    current: e
  };
}
function D(e) {
  if (!(Pd < 0)) {
    e.current = Nd[Pd];
    Nd[Pd] = null;
    Pd--;
  }
}
function O(e, t) {
  Pd++;
  Nd[Pd] = e.current;
  e.current = t;
}
function Ji(e, t) {
  var n = e.type.contextTypes;
  if (!n) {
    return Fd;
  }
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) {
    return r.__reactInternalMemoizedMaskedChildContext;
  }
  var i;
  var a = {};
  for (i in n) {
    a[i] = t[i];
  }
  if (r) {
    e = e.stateNode;
    e.__reactInternalMemoizedUnmaskedChildContext = t;
    e.__reactInternalMemoizedMaskedChildContext = a;
  }
  return a;
}
function Yi(e) {
  e = e.childContextTypes;
  return e != null;
}
function Xi() {
  D(z);
  D(R);
}
function Zi(e, t, n) {
  if (R.current !== Fd) {
    throw Error(w(168));
  }
  O(R, t);
  O(z, n);
}
function Qi(e, t, n) {
  var r = e.stateNode;
  t = t.childContextTypes;
  if (typeof r.getChildContext != `function`) {
    return n;
  }
  r = r.getChildContext();
  for (var i in r) {
    if (!(i in t)) {
      throw Error(w(108, An(e) || `Unknown`, i));
    }
  }
  return F({}, n, r);
}
function $i(e) {
  e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Fd;
  Id = R.current;
  O(R, e);
  O(z, z.current);
  return true;
}
function ea(e, t, n) {
  var r = e.stateNode;
  if (!r) {
    throw Error(w(169));
  }
  if (n) {
    e = Qi(e, t, Id);
    r.__reactInternalMemoizedMergedChildContext = e;
    D(z);
    D(R);
    O(R, e);
  } else {
    D(z);
  }
  O(z, n);
}
function ta(e) {
  if (Ld === null) {
    Ld = [e];
  } else {
    Ld.push(e);
  }
}
function na(e) {
  Rd = true;
  ta(e);
}
function ra() {
  if (!zd && Ld !== null) {
    zd = true;
    var e = 0;
    var t = L;
    try {
      var n = Ld;
      for (L = 1; e < n.length; e++) {
        var r = n[e];
        do {
          r = r(true);
        } while (r !== null);
      }
      Ld = null;
      Rd = false;
    } catch (t) {
      if (Ld !== null) {
        Ld = Ld.slice(e + 1);
      }
      Ml(Ll, ra);
      throw t;
    } finally {
      L = t;
      zd = false;
    }
  }
  return null;
}
function ia(e, t) {
  Bd[Vd++] = Ud;
  Bd[Vd++] = Hd;
  Hd = e;
  Ud = t;
}
function aa(e, t, n) {
  Wd[Gd++] = qd;
  Wd[Gd++] = Jd;
  Wd[Gd++] = Kd;
  Kd = e;
  var r = qd;
  e = Jd;
  var i = 32 - Wl(r) - 1;
  r &= ~(1 << i);
  n += 1;
  var a = 32 - Wl(t) + i;
  if (a > 30) {
    var o = i - i % 5;
    a = (r & (1 << o) - 1).toString(32);
    r >>= o;
    i -= o;
    qd = 1 << 32 - Wl(t) + i | n << i | r;
    Jd = a + e;
  } else {
    qd = 1 << a | n << i | r;
    Jd = e;
  }
}
function oa(e) {
  if (e.return !== null) {
    ia(e, 1);
    aa(e, 1, 0);
  }
}
function sa(e) {
  while (e === Hd) {
    Hd = Bd[--Vd];
    Bd[Vd] = null;
    Ud = Bd[--Vd];
    Bd[Vd] = null;
  }
  while (e === Kd) {
    Kd = Wd[--Gd];
    Wd[Gd] = null;
    Jd = Wd[--Gd];
    Wd[Gd] = null;
    qd = Wd[--Gd];
    Wd[Gd] = null;
  }
}
function ca(e, t) {
  var n = dc(5, null, null, 0);
  n.elementType = `DELETED`;
  n.stateNode = t;
  n.return = e;
  t = e.deletions;
  if (t === null) {
    e.deletions = [n];
    e.flags |= 16;
  } else {
    t.push(n);
  }
}
function la(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t;
      return t !== null && (e.stateNode = t, Yd = e, Xd = Vi(t.firstChild), true);
    case 6:
      t = e.pendingProps === `` || t.nodeType !== 3 ? null : t;
      return t !== null && (e.stateNode = t, Yd = e, Xd = null, true);
    case 13:
      t = t.nodeType === 8 ? t : null;
      return t !== null && (n = Kd === null ? null : {
        id: qd,
        overflow: Jd
      }, e.memoizedState = {
        dehydrated: t,
        treeContext: n,
        retryLane: 1073741824
      }, n = dc(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, Yd = e, Xd = null, true);
    default:
      return false;
  }
}
function ua(e) {
  return (e.mode & 1) != 0 && (e.flags & 128) == 0;
}
function da(e) {
  if (B) {
    var t = Xd;
    if (t) {
      var n = t;
      if (!la(e, t)) {
        if (ua(e)) {
          throw Error(w(418));
        }
        t = Vi(n.nextSibling);
        var r = Yd;
        if (t && la(e, t)) {
          ca(r, n);
        } else {
          e.flags = e.flags & -4097 | 2;
          B = false;
          Yd = e;
        }
      }
    } else {
      if (ua(e)) {
        throw Error(w(418));
      }
      e.flags = e.flags & -4097 | 2;
      B = false;
      Yd = e;
    }
  }
}
function fa(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) {
    e = e.return;
  }
  Yd = e;
}
function pa(e) {
  if (e !== Yd) {
    return false;
  }
  if (!B) {
    fa(e);
    B = true;
    return false;
  }
  var t;
  if ((t = e.tag !== 3) && !(t = e.tag !== 5)) {
    t = e.type;
    t = t !== `head` && t !== `body` && !Ri(e.type, e.memoizedProps);
  }
  if (t &&= Xd) {
    if (ua(e)) {
      ma();
      throw Error(w(418));
    }
    while (t) {
      ca(e, t);
      t = Vi(t.nextSibling);
    }
  }
  fa(e);
  if (e.tag === 13) {
    e = e.memoizedState;
    e = e === null ? null : e.dehydrated;
    if (!e) {
      throw Error(w(317));
    }
    e: {
      e = e.nextSibling;
      t = 0;
      while (e) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === `/$`) {
            if (t === 0) {
              Xd = Vi(e.nextSibling);
              break e;
            }
            t--;
          } else if (n === `$` || n === `$!` || n === `$?`) {
            t++;
          }
        }
        e = e.nextSibling;
      }
      Xd = null;
    }
  } else {
    Xd = Yd ? Vi(e.stateNode.nextSibling) : null;
  }
  return true;
}
function ma() {
  for (var e = Xd; e;) {
    e = Vi(e.nextSibling);
  }
}
function ha() {
  Xd = Yd = null;
  B = false;
}
function ga(e) {
  if (Zd === null) {
    Zd = [e];
  } else {
    Zd.push(e);
  }
}
function _a(e, t) {
  if (e && e.defaultProps) {
    t = F({}, t);
    e = e.defaultProps;
    for (var n in e) {
      if (t[n] === undefined) {
        t[n] = e[n];
      }
    }
    return t;
  }
  return t;
}
function va() {
  nf = tf = ef = null;
}
function ya(e) {
  var t = $d.current;
  D($d);
  e._currentValue = t;
}
function ba(e, t, n) {
  while (e !== null) {
    var r = e.alternate;
    if ((e.childLanes & t) === t) {
      if (r !== null && (r.childLanes & t) !== t) {
        r.childLanes |= t;
      }
    } else {
      e.childLanes |= t;
      if (r !== null) {
        r.childLanes |= t;
      }
    }
    if (e === n) {
      break;
    }
    e = e.return;
  }
}
function xa(e, t) {
  ef = e;
  nf = tf = null;
  e = e.dependencies;
  if (e !== null && e.firstContext !== null) {
    if ((e.lanes & t) !== 0) {
      G = true;
    }
    e.firstContext = null;
  }
}
function Sa(e) {
  var t = e._currentValue;
  if (nf !== e) {
    e = {
      context: e,
      memoizedValue: t,
      next: null
    };
    if (tf === null) {
      if (ef === null) {
        throw Error(w(308));
      }
      tf = e;
      ef.dependencies = {
        lanes: 0,
        firstContext: e
      };
    } else {
      tf = tf.next = e;
    }
  }
  return t;
}
function Ca(e) {
  if (rf === null) {
    rf = [e];
  } else {
    rf.push(e);
  }
}
function wa(e, t, n, r) {
  var i = t.interleaved;
  if (i === null) {
    n.next = n;
    Ca(t);
  } else {
    n.next = i.next;
    i.next = n;
  }
  t.interleaved = n;
  return Ta(e, r);
}
function Ta(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  if (n !== null) {
    n.lanes |= t;
  }
  n = e;
  e = e.return;
  while (e !== null) {
    e.childLanes |= t;
    n = e.alternate;
    if (n !== null) {
      n.childLanes |= t;
    }
    n = e;
    e = e.return;
  }
  if (n.tag === 3) {
    return n.stateNode;
  } else {
    return null;
  }
}
function Ea(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: {
      pending: null,
      interleaved: null,
      lanes: 0
    },
    effects: null
  };
}
function Da(e, t) {
  e = e.updateQueue;
  if (t.updateQueue === e) {
    t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      effects: e.effects
    };
  }
}
function Oa(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  };
}
function ka(e, t, n) {
  var r = e.updateQueue;
  if (r === null) {
    return null;
  }
  r = r.shared;
  if (Y & 2) {
    var i = r.pending;
    if (i === null) {
      t.next = t;
    } else {
      t.next = i.next;
      i.next = t;
    }
    r.pending = t;
    return Ta(e, n);
  }
  i = r.interleaved;
  if (i === null) {
    t.next = t;
    Ca(r);
  } else {
    t.next = i.next;
    i.next = t;
  }
  r.interleaved = t;
  return Ta(e, n);
}
function Aa(e, t, n) {
  t = t.updateQueue;
  if (t !== null && (t = t.shared, n & 4194240)) {
    var r = t.lanes;
    r &= e.pendingLanes;
    n |= r;
    t.lanes = n;
    kr(e, n);
  }
}
function ja(e, t) {
  var n = e.updateQueue;
  var r = e.alternate;
  if (r === null || (r = r.updateQueue, n !== r)) {
    e = n.lastBaseUpdate;
    if (e === null) {
      n.firstBaseUpdate = t;
    } else {
      e.next = t;
    }
    n.lastBaseUpdate = t;
  } else {
    var i = null;
    var a = null;
    n = n.firstBaseUpdate;
    if (n !== null) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null
        };
        if (a === null) {
          i = a = o;
        } else {
          a = a.next = o;
        }
        n = n.next;
      } while (n !== null);
      if (a === null) {
        i = a = t;
      } else {
        a = a.next = t;
      }
    } else {
      i = a = t;
    }
    n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: a,
      shared: r.shared,
      effects: r.effects
    };
    e.updateQueue = n;
  }
}
function Ma(e, t, n, r) {
  var i = e.updateQueue;
  af = false;
  var a = i.firstBaseUpdate;
  var o = i.lastBaseUpdate;
  var s = i.shared.pending;
  if (s !== null) {
    i.shared.pending = null;
    var c = s;
    var l = c.next;
    c.next = null;
    if (o === null) {
      a = l;
    } else {
      o.next = l;
    }
    o = c;
    var u = e.alternate;
    if (u !== null) {
      u = u.updateQueue;
      s = u.lastBaseUpdate;
      if (s !== o) {
        if (s === null) {
          u.firstBaseUpdate = l;
        } else {
          s.next = l;
        }
        u.lastBaseUpdate = c;
      }
    }
  }
  if (a !== null) {
    var d = i.baseState;
    o = 0;
    u = l = c = null;
    s = a;
    do {
      var f = s.lane;
      var p = s.eventTime;
      if ((r & f) === f) {
        if (u !== null) {
          u = u.next = {
            eventTime: p,
            lane: 0,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null
          };
        }
        e: {
          var m = e;
          var h = s;
          f = t;
          p = n;
          switch (h.tag) {
            case 1:
              m = h.payload;
              if (typeof m == `function`) {
                d = m.call(p, d, f);
                break e;
              }
              d = m;
              break e;
            case 3:
              m.flags = m.flags & -65537 | 128;
            case 0:
              m = h.payload;
              f = typeof m == `function` ? m.call(p, d, f) : m;
              if (f == null) {
                break e;
              }
              d = F({}, d, f);
              break e;
            case 2:
              af = true;
          }
        }
        if (s.callback !== null && s.lane !== 0) {
          e.flags |= 64;
          f = i.effects;
          if (f === null) {
            i.effects = [s];
          } else {
            f.push(s);
          }
        }
      } else {
        p = {
          eventTime: p,
          lane: f,
          tag: s.tag,
          payload: s.payload,
          callback: s.callback,
          next: null
        };
        if (u === null) {
          l = u = p;
          c = d;
        } else {
          u = u.next = p;
        }
        o |= f;
      }
      s = s.next;
      if (s === null) {
        s = i.shared.pending;
        if (s === null) {
          break;
        }
        f = s;
        s = f.next;
        f.next = null;
        i.lastBaseUpdate = f;
        i.shared.pending = null;
      }
    } while (1);
    if (u === null) {
      c = d;
    }
    i.baseState = c;
    i.firstBaseUpdate = l;
    i.lastBaseUpdate = u;
    t = i.shared.interleaved;
    if (t !== null) {
      i = t;
      do {
        o |= i.lane;
        i = i.next;
      } while (i !== t);
    } else if (a === null) {
      i.shared.lanes = 0;
    }
    Uf |= o;
    e.lanes = o;
    e.memoizedState = d;
  }
}
function Na(e, t, n) {
  e = t.effects;
  t.effects = null;
  if (e !== null) {
    for (t = 0; t < e.length; t++) {
      var r = e[t];
      var i = r.callback;
      if (i !== null) {
        r.callback = null;
        r = n;
        if (typeof i != `function`) {
          throw Error(w(191, i));
        }
        i.call(r);
      }
    }
  }
}
function Pa(e, t, n, r) {
  t = e.memoizedState;
  n = n(r, t);
  n = n == null ? t : F({}, t, n);
  e.memoizedState = n;
  if (e.lanes === 0) {
    e.updateQueue.baseState = n;
  }
}
function Fa(e, t, n, r, i, a, o) {
  e = e.stateNode;
  if (typeof e.shouldComponentUpdate == `function`) {
    return e.shouldComponentUpdate(r, a, o);
  } else {
    return !t.prototype || !t.prototype.isPureReactComponent || !mi(n, r) || !mi(i, a);
  }
}
function Ia(e, t, n) {
  var r = false;
  var i = Fd;
  var a = t.contextType;
  if (typeof a == `object` && a) {
    a = Sa(a);
  } else {
    i = Yi(t) ? Id : R.current;
    r = t.contextTypes;
    a = (r = r != null) ? Ji(e, i) : Fd;
  }
  t = new t(n, a);
  e.memoizedState = t.state ?? null;
  t.updater = sf;
  e.stateNode = t;
  t._reactInternals = e;
  if (r) {
    e = e.stateNode;
    e.__reactInternalMemoizedUnmaskedChildContext = i;
    e.__reactInternalMemoizedMaskedChildContext = a;
  }
  return t;
}
function La(e, t, n, r) {
  e = t.state;
  if (typeof t.componentWillReceiveProps == `function`) {
    t.componentWillReceiveProps(n, r);
  }
  if (typeof t.UNSAFE_componentWillReceiveProps == `function`) {
    t.UNSAFE_componentWillReceiveProps(n, r);
  }
  if (t.state !== e) {
    sf.enqueueReplaceState(t, t.state, null);
  }
}
function Ra(e, t, n, r) {
  var i = e.stateNode;
  i.props = n;
  i.state = e.memoizedState;
  i.refs = of;
  Ea(e);
  var a = t.contextType;
  if (typeof a == `object` && a) {
    i.context = Sa(a);
  } else {
    a = Yi(t) ? Id : R.current;
    i.context = Ji(e, a);
  }
  i.state = e.memoizedState;
  a = t.getDerivedStateFromProps;
  if (typeof a == `function`) {
    Pa(e, t, a, n);
    i.state = e.memoizedState;
  }
  if (typeof t.getDerivedStateFromProps != `function` && typeof i.getSnapshotBeforeUpdate != `function` && (typeof i.UNSAFE_componentWillMount == `function` || typeof i.componentWillMount == `function`)) {
    t = i.state;
    if (typeof i.componentWillMount == `function`) {
      i.componentWillMount();
    }
    if (typeof i.UNSAFE_componentWillMount == `function`) {
      i.UNSAFE_componentWillMount();
    }
    if (t !== i.state) {
      sf.enqueueReplaceState(i, i.state, null);
    }
    Ma(e, n, i, r);
    i.state = e.memoizedState;
  }
  if (typeof i.componentDidMount == `function`) {
    e.flags |= 4194308;
  }
}
function za(e, t, n) {
  e = n.ref;
  if (e !== null && typeof e != `function` && typeof e != `object`) {
    if (n._owner) {
      n = n._owner;
      if (n) {
        if (n.tag !== 1) {
          throw Error(w(309));
        }
        var r = n.stateNode;
      }
      if (!r) {
        throw Error(w(147, e));
      }
      var i = r;
      var a = `${e}`;
      if (t !== null && t.ref !== null && typeof t.ref == `function` && t.ref._stringRef === a) {
        return t.ref;
      } else {
        t = function (e) {
          var t = i.refs;
          if (t === of) {
            t = i.refs = {};
          }
          if (e === null) {
            delete t[a];
          } else {
            t[a] = e;
          }
        };
        t._stringRef = a;
        return t;
      }
    }
    if (typeof e != `string`) {
      throw Error(w(284));
    }
    if (!n._owner) {
      throw Error(w(290, e));
    }
  }
  return e;
}
function Ba(e, t) {
  e = Object.prototype.toString.call(t);
  throw Error(w(31, e === `[object Object]` ? `object with keys {${Object.keys(t).join(`, `)}}` : e));
}
function Va(e) {
  var t = e._init;
  return t(e._payload);
}
function Ha(e) {
  function t(t, n) {
    if (e) {
      var r = t.deletions;
      if (r === null) {
        t.deletions = [n];
        t.flags |= 16;
      } else {
        r.push(n);
      }
    }
  }
  function n(n, r) {
    if (!e) {
      return null;
    }
    while (r !== null) {
      t(n, r);
      r = r.sibling;
    }
    return null;
  }
  function r(e, t) {
    for (e = new Map(); t !== null;) {
      if (t.key === null) {
        e.set(t.index, t);
      } else {
        e.set(t.key, t);
      }
      t = t.sibling;
    }
    return e;
  }
  function i(e, t) {
    e = mc(e, t);
    e.index = 0;
    e.sibling = null;
    return e;
  }
  function a(t, n, r) {
    t.index = r;
    if (e) {
      r = t.alternate;
      if (r === null) {
        t.flags |= 2;
        return n;
      } else {
        r = r.index;
        if (r < n) {
          t.flags |= 2;
          return n;
        } else {
          return r;
        }
      }
    } else {
      t.flags |= 1048576;
      return n;
    }
  }
  function o(t) {
    if (e && t.alternate === null) {
      t.flags |= 2;
    }
    return t;
  }
  function s(e, t, n, r) {
    if (t === null || t.tag !== 6) {
      t = vc(n, e.mode, r);
      t.return = e;
      return t;
    } else {
      t = i(t, n);
      t.return = e;
      return t;
    }
  }
  function c(e, t, n, r) {
    var a = n.type;
    if (a === el) {
      return u(e, t, n.props.children, r, n.key);
    } else if (t !== null && (t.elementType === a || typeof a == `object` && a && a.$$typeof === ll && Va(a) === t.type)) {
      r = i(t, n.props);
      r.ref = za(e, t, n);
      r.return = e;
      return r;
    } else {
      r = hc(n.type, n.key, n.props, null, e.mode, r);
      r.ref = za(e, t, n);
      r.return = e;
      return r;
    }
  }
  function l(e, t, n, r) {
    if (t === null || t.tag !== 4 || t.stateNode.containerInfo !== n.containerInfo || t.stateNode.implementation !== n.implementation) {
      t = yc(n, e.mode, r);
      t.return = e;
      return t;
    } else {
      t = i(t, n.children || []);
      t.return = e;
      return t;
    }
  }
  function u(e, t, n, r, a) {
    if (t === null || t.tag !== 7) {
      t = gc(n, e.mode, r, a);
      t.return = e;
      return t;
    } else {
      t = i(t, n);
      t.return = e;
      return t;
    }
  }
  function d(e, t, n) {
    if (typeof t == `string` && t !== `` || typeof t == `number`) {
      t = vc(`${t}`, e.mode, n);
      t.return = e;
      return t;
    }
    if (typeof t == `object` && t) {
      switch (t.$$typeof) {
        case Qc:
          n = hc(t.type, t.key, t.props, null, e.mode, n);
          n.ref = za(e, null, t);
          n.return = e;
          return n;
        case $c:
          t = yc(t, e.mode, n);
          t.return = e;
          return t;
        case ll:
          var r = t._init;
          return d(e, r(t._payload), n);
      }
      if (ml(t) || Tn(t)) {
        t = gc(t, e.mode, n, null);
        t.return = e;
        return t;
      }
      Ba(e, t);
    }
    return null;
  }
  function f(e, t, n, r) {
    var i = t === null ? null : t.key;
    if (typeof n == `string` && n !== `` || typeof n == `number`) {
      if (i === null) {
        return s(e, t, `${n}`, r);
      } else {
        return null;
      }
    }
    if (typeof n == `object` && n) {
      switch (n.$$typeof) {
        case Qc:
          if (n.key === i) {
            return c(e, t, n, r);
          } else {
            return null;
          }
        case $c:
          if (n.key === i) {
            return l(e, t, n, r);
          } else {
            return null;
          }
        case ll:
          i = n._init;
          return f(e, t, i(n._payload), r);
      }
      if (ml(n) || Tn(n)) {
        if (i === null) {
          return u(e, t, n, r, null);
        } else {
          return null;
        }
      }
      Ba(e, n);
    }
    return null;
  }
  function p(e, t, n, r, i) {
    if (typeof r == `string` && r !== `` || typeof r == `number`) {
      e = e.get(n) || null;
      return s(t, e, `${r}`, i);
    }
    if (typeof r == `object` && r) {
      switch (r.$$typeof) {
        case Qc:
          e = e.get(r.key === null ? n : r.key) || null;
          return c(t, e, r, i);
        case $c:
          e = e.get(r.key === null ? n : r.key) || null;
          return l(t, e, r, i);
        case ll:
          var a = r._init;
          return p(e, t, n, a(r._payload), i);
      }
      if (ml(r) || Tn(r)) {
        e = e.get(n) || null;
        return u(t, e, r, i, null);
      }
      Ba(t, r);
    }
    return null;
  }
  function m(i, o, s, c) {
    var l = null;
    var u = null;
    for (var m = o, h = o = 0, g = null; m !== null && h < s.length; h++) {
      if (m.index > h) {
        g = m;
        m = null;
      } else {
        g = m.sibling;
      }
      var _ = f(i, m, s[h], c);
      if (_ === null) {
        if (m === null) {
          m = g;
        }
        break;
      }
      if (e && m && _.alternate === null) {
        t(i, m);
      }
      o = a(_, o, h);
      if (u === null) {
        l = _;
      } else {
        u.sibling = _;
      }
      u = _;
      m = g;
    }
    if (h === s.length) {
      n(i, m);
      if (B) {
        ia(i, h);
      }
      return l;
    }
    if (m === null) {
      for (; h < s.length; h++) {
        m = d(i, s[h], c);
        if (m !== null) {
          o = a(m, o, h);
          if (u === null) {
            l = m;
          } else {
            u.sibling = m;
          }
          u = m;
        }
      }
      if (B) {
        ia(i, h);
      }
      return l;
    }
    for (m = r(i, m); h < s.length; h++) {
      g = p(m, i, h, s[h], c);
      if (g !== null) {
        if (e && g.alternate !== null) {
          m.delete(g.key === null ? h : g.key);
        }
        o = a(g, o, h);
        if (u === null) {
          l = g;
        } else {
          u.sibling = g;
        }
        u = g;
      }
    }
    if (e) {
      m.forEach(function (e) {
        return t(i, e);
      });
    }
    if (B) {
      ia(i, h);
    }
    return l;
  }
  function h(i, o, s, c) {
    var l = Tn(s);
    if (typeof l != `function`) {
      throw Error(w(150));
    }
    s = l.call(s);
    if (s == null) {
      throw Error(w(151));
    }
    var u = l = null;
    for (var m = o, h = o = 0, g = null, _ = s.next(); m !== null && !_.done; h++, _ = s.next()) {
      if (m.index > h) {
        g = m;
        m = null;
      } else {
        g = m.sibling;
      }
      var v = f(i, m, _.value, c);
      if (v === null) {
        if (m === null) {
          m = g;
        }
        break;
      }
      if (e && m && v.alternate === null) {
        t(i, m);
      }
      o = a(v, o, h);
      if (u === null) {
        l = v;
      } else {
        u.sibling = v;
      }
      u = v;
      m = g;
    }
    if (_.done) {
      n(i, m);
      if (B) {
        ia(i, h);
      }
      return l;
    }
    if (m === null) {
      for (; !_.done; h++, _ = s.next()) {
        _ = d(i, _.value, c);
        if (_ !== null) {
          o = a(_, o, h);
          if (u === null) {
            l = _;
          } else {
            u.sibling = _;
          }
          u = _;
        }
      }
      if (B) {
        ia(i, h);
      }
      return l;
    }
    for (m = r(i, m); !_.done; h++, _ = s.next()) {
      _ = p(m, i, h, _.value, c);
      if (_ !== null) {
        if (e && _.alternate !== null) {
          m.delete(_.key === null ? h : _.key);
        }
        o = a(_, o, h);
        if (u === null) {
          l = _;
        } else {
          u.sibling = _;
        }
        u = _;
      }
    }
    if (e) {
      m.forEach(function (e) {
        return t(i, e);
      });
    }
    if (B) {
      ia(i, h);
    }
    return l;
  }
  function g(e, r, a, s) {
    if (typeof a == `object` && a && a.type === el && a.key === null) {
      a = a.props.children;
    }
    if (typeof a == `object` && a) {
      switch (a.$$typeof) {
        case Qc:
          e: {
            var c = a.key;
            for (var l = r; l !== null;) {
              if (l.key === c) {
                c = a.type;
                if (c === el) {
                  if (l.tag === 7) {
                    n(e, l.sibling);
                    r = i(l, a.props.children);
                    r.return = e;
                    e = r;
                    break e;
                  }
                } else if (l.elementType === c || typeof c == `object` && c && c.$$typeof === ll && Va(c) === l.type) {
                  n(e, l.sibling);
                  r = i(l, a.props);
                  r.ref = za(e, l, a);
                  r.return = e;
                  e = r;
                  break e;
                }
                n(e, l);
                break;
              }
              t(e, l);
              l = l.sibling;
            }
            if (a.type === el) {
              r = gc(a.props.children, e.mode, s, a.key);
              r.return = e;
              e = r;
            } else {
              s = hc(a.type, a.key, a.props, null, e.mode, s);
              s.ref = za(e, r, a);
              s.return = e;
              e = s;
            }
          }
          return o(e);
        case $c:
          e: {
            for (l = a.key; r !== null;) {
              if (r.key === l) {
                if (r.tag === 4 && r.stateNode.containerInfo === a.containerInfo && r.stateNode.implementation === a.implementation) {
                  n(e, r.sibling);
                  r = i(r, a.children || []);
                  r.return = e;
                  e = r;
                  break e;
                }
                n(e, r);
                break;
              }
              t(e, r);
              r = r.sibling;
            }
            r = yc(a, e.mode, s);
            r.return = e;
            e = r;
          }
          return o(e);
        case ll:
          l = a._init;
          return g(e, r, l(a._payload), s);
      }
      if (ml(a)) {
        return m(e, r, a, s);
      }
      if (Tn(a)) {
        return h(e, r, a, s);
      }
      Ba(e, a);
    }
    if (typeof a == `string` && a !== `` || typeof a == `number`) {
      a = `${a}`;
      if (r !== null && r.tag === 6) {
        n(e, r.sibling);
        r = i(r, a);
        r.return = e;
        e = r;
      } else {
        n(e, r);
        r = vc(a, e.mode, s);
        r.return = e;
        e = r;
      }
      return o(e);
    } else {
      return n(e, r);
    }
  }
  return g;
}
function Ua(e) {
  if (e === uf) {
    throw Error(w(174));
  }
  return e;
}
function Wa(e, t) {
  O(pf, t);
  O(ff, e);
  O(df, uf);
  e = t.nodeType;
  switch (e) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Yn(null, ``);
      break;
    default:
      e = e === 8 ? t.parentNode : t;
      t = e.namespaceURI || null;
      e = e.tagName;
      t = Yn(t, e);
  }
  D(df);
  O(df, t);
}
function Ga() {
  D(df);
  D(ff);
  D(pf);
}
function Ka(e) {
  Ua(pf.current);
  var t = Ua(df.current);
  var n = Yn(t, e.type);
  if (t !== n) {
    O(ff, e);
    O(df, n);
  }
}
function qa(e) {
  if (ff.current === e) {
    D(df);
    D(ff);
  }
}
function Ja(e) {
  for (var t = e; t !== null;) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && (n = n.dehydrated, n === null || n.data === `$?` || n.data === `$!`)) {
        return t;
      }
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== undefined) {
      if (t.flags & 128) {
        return t;
      }
    } else if (t.child !== null) {
      t.child.return = t;
      t = t.child;
      continue;
    }
    if (t === e) {
      break;
    }
    while (t.sibling === null) {
      if (t.return === null || t.return === e) {
        return null;
      }
      t = t.return;
    }
    t.sibling.return = t.return;
    t = t.sibling;
  }
  return null;
}
function Ya() {
  for (var e = 0; e < mf.length; e++) {
    mf[e]._workInProgressVersionPrimary = null;
  }
  mf.length = 0;
}
function k() {
  throw Error(w(321));
}
function Xa(e, t) {
  if (t === null) {
    return false;
  }
  for (var n = 0; n < t.length && n < e.length; n++) {
    if (!Qu(e[n], t[n])) {
      return false;
    }
  }
  return true;
}
function Za(e, t, n, r, i, a) {
  _f = a;
  H = t;
  t.memoizedState = null;
  t.updateQueue = null;
  t.lanes = 0;
  hf.current = e === null || e.memoizedState === null ? Cf : wf;
  e = n(r, i);
  if (yf) {
    a = 0;
    do {
      yf = false;
      bf = 0;
      if (a >= 25) {
        throw Error(w(301));
      }
      a += 1;
      W = U = null;
      t.updateQueue = null;
      hf.current = Tf;
      e = n(r, i);
    } while (yf);
  }
  hf.current = Sf;
  t = U !== null && U.next !== null;
  _f = 0;
  W = U = H = null;
  vf = false;
  if (t) {
    throw Error(w(300));
  }
  return e;
}
function Qa() {
  var e = bf !== 0;
  bf = 0;
  return e;
}
function $a() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  if (W === null) {
    H.memoizedState = W = e;
  } else {
    W = W.next = e;
  }
  return W;
}
function eo() {
  if (U === null) {
    var e = H.alternate;
    e = e === null ? null : e.memoizedState;
  } else {
    e = U.next;
  }
  var t = W === null ? H.memoizedState : W.next;
  if (t !== null) {
    W = t;
    U = e;
  } else {
    if (e === null) {
      throw Error(w(310));
    }
    U = e;
    e = {
      memoizedState: U.memoizedState,
      baseState: U.baseState,
      baseQueue: U.baseQueue,
      queue: U.queue,
      next: null
    };
    if (W === null) {
      H.memoizedState = W = e;
    } else {
      W = W.next = e;
    }
  }
  return W;
}
function to(e, t) {
  if (typeof t == `function`) {
    return t(e);
  } else {
    return t;
  }
}
function no(e) {
  var t = eo();
  var n = t.queue;
  if (n === null) {
    throw Error(w(311));
  }
  n.lastRenderedReducer = e;
  var r = U;
  var i = r.baseQueue;
  var a = n.pending;
  if (a !== null) {
    if (i !== null) {
      var o = i.next;
      i.next = a.next;
      a.next = o;
    }
    r.baseQueue = i = a;
    n.pending = null;
  }
  if (i !== null) {
    a = i.next;
    r = r.baseState;
    var s = o = null;
    var c = null;
    var l = a;
    do {
      var u = l.lane;
      if ((_f & u) === u) {
        if (c !== null) {
          c = c.next = {
            lane: 0,
            action: l.action,
            hasEagerState: l.hasEagerState,
            eagerState: l.eagerState,
            next: null
          };
        }
        r = l.hasEagerState ? l.eagerState : e(r, l.action);
      } else {
        var d = {
          lane: u,
          action: l.action,
          hasEagerState: l.hasEagerState,
          eagerState: l.eagerState,
          next: null
        };
        if (c === null) {
          s = c = d;
          o = r;
        } else {
          c = c.next = d;
        }
        H.lanes |= u;
        Uf |= u;
      }
      l = l.next;
    } while (l !== null && l !== a);
    if (c === null) {
      o = r;
    } else {
      c.next = s;
    }
    if (!Qu(r, t.memoizedState)) {
      G = true;
    }
    t.memoizedState = r;
    t.baseState = o;
    t.baseQueue = c;
    n.lastRenderedState = r;
  }
  e = n.interleaved;
  if (e !== null) {
    i = e;
    do {
      a = i.lane;
      H.lanes |= a;
      Uf |= a;
      i = i.next;
    } while (i !== e);
  } else if (i === null) {
    n.lanes = 0;
  }
  return [t.memoizedState, n.dispatch];
}
function ro(e) {
  var t = eo();
  var n = t.queue;
  if (n === null) {
    throw Error(w(311));
  }
  n.lastRenderedReducer = e;
  var r = n.dispatch;
  var i = n.pending;
  var a = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = i = i.next;
    do {
      a = e(a, o.action);
      o = o.next;
    } while (o !== i);
    if (!Qu(a, t.memoizedState)) {
      G = true;
    }
    t.memoizedState = a;
    if (t.baseQueue === null) {
      t.baseState = a;
    }
    n.lastRenderedState = a;
  }
  return [a, r];
}
function io() {}
function ao(e, t) {
  var n = H;
  var r = eo();
  var i = t();
  var a = !Qu(r.memoizedState, i);
  if (a) {
    r.memoizedState = i;
    G = true;
  }
  r = r.queue;
  vo(co.bind(null, n, r, e), [e]);
  if (r.getSnapshot !== t || a || W !== null && W.memoizedState.tag & 1) {
    n.flags |= 2048;
    po(9, so.bind(null, n, r, i, t), undefined, null);
    if (X === null) {
      throw Error(w(349));
    }
    if (!(_f & 30)) {
      oo(n, t, i);
    }
  }
  return i;
}
function oo(e, t, n) {
  e.flags |= 16384;
  e = {
    getSnapshot: t,
    value: n
  };
  t = H.updateQueue;
  if (t === null) {
    t = {
      lastEffect: null,
      stores: null
    };
    H.updateQueue = t;
    t.stores = [e];
  } else {
    n = t.stores;
    if (n === null) {
      t.stores = [e];
    } else {
      n.push(e);
    }
  }
}
function so(e, t, n, r) {
  t.value = n;
  t.getSnapshot = r;
  if (lo(t)) {
    uo(e);
  }
}
function co(e, t, n) {
  return n(function () {
    if (lo(t)) {
      uo(e);
    }
  });
}
function lo(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Qu(e, n);
  } catch {
    return true;
  }
}
function uo(e) {
  var t = Ta(e, 1);
  if (t !== null) {
    Fs(t, e, 1, -1);
  }
}
function fo(e) {
  var t = $a();
  if (typeof e == `function`) {
    e = e();
  }
  t.memoizedState = t.baseState = e;
  e = {
    pending: null,
    interleaved: null,
    lanes: 0,
    dispatch: null,
    lastRenderedReducer: to,
    lastRenderedState: e
  };
  t.queue = e;
  e = e.dispatch = Ao.bind(null, H, e);
  return [t.memoizedState, e];
}
function po(e, t, n, r) {
  e = {
    tag: e,
    create: t,
    destroy: n,
    deps: r,
    next: null
  };
  t = H.updateQueue;
  if (t === null) {
    t = {
      lastEffect: null,
      stores: null
    };
    H.updateQueue = t;
    t.lastEffect = e.next = e;
  } else {
    n = t.lastEffect;
    if (n === null) {
      t.lastEffect = e.next = e;
    } else {
      r = n.next;
      n.next = e;
      e.next = r;
      t.lastEffect = e;
    }
  }
  return e;
}
function mo() {
  return eo().memoizedState;
}
function ho(e, t, n, r) {
  var i = $a();
  H.flags |= e;
  i.memoizedState = po(t | 1, n, undefined, r === undefined ? null : r);
}
function go(e, t, n, r) {
  var i = eo();
  r = r === undefined ? null : r;
  var a = undefined;
  if (U !== null) {
    var o = U.memoizedState;
    a = o.destroy;
    if (r !== null && Xa(r, o.deps)) {
      i.memoizedState = po(t, n, a, r);
      return;
    }
  }
  H.flags |= e;
  i.memoizedState = po(t | 1, n, a, r);
}
function _o(e, t) {
  return ho(8390656, 8, e, t);
}
function vo(e, t) {
  return go(2048, 8, e, t);
}
function yo(e, t) {
  return go(4, 2, e, t);
}
function bo(e, t) {
  return go(4, 4, e, t);
}
function xo(e, t) {
  if (typeof t == `function`) {
    e = e();
    t(e);
    return function () {
      t(null);
    };
  } else if (t == null) {
    return undefined;
  } else {
    e = e();
    t.current = e;
    return function () {
      t.current = null;
    };
  }
}
function So(e, t, n) {
  n = n == null ? null : n.concat([e]);
  return go(4, 4, xo.bind(null, t, e), n);
}
function Co() {}
function wo(e, t) {
  var n = eo();
  t = t === undefined ? null : t;
  var r = n.memoizedState;
  if (r !== null && t !== null && Xa(t, r[1])) {
    return r[0];
  } else {
    n.memoizedState = [e, t];
    return e;
  }
}
function To(e, t) {
  var n = eo();
  t = t === undefined ? null : t;
  var r = n.memoizedState;
  if (r !== null && t !== null && Xa(t, r[1])) {
    return r[0];
  } else {
    e = e();
    n.memoizedState = [e, t];
    return e;
  }
}
function Eo(e, t, n) {
  if (_f & 21) {
    if (!Qu(n, t)) {
      n = Tr();
      H.lanes |= n;
      Uf |= n;
      e.baseState = true;
    }
    return t;
  } else {
    if (e.baseState) {
      e.baseState = false;
      G = true;
    }
    return e.memoizedState = n;
  }
}
function Do(e, t) {
  var n = L;
  L = n !== 0 && n < 4 ? n : 4;
  e(true);
  var r = gf.transition;
  gf.transition = {};
  try {
    e(false);
    t();
  } finally {
    L = n;
    gf.transition = r;
  }
}
function Oo() {
  return eo().memoizedState;
}
function ko(e, t, n) {
  var r = Ps(e);
  n = {
    lane: r,
    action: n,
    hasEagerState: false,
    eagerState: null,
    next: null
  };
  if (jo(e)) {
    Mo(t, n);
  } else {
    n = wa(e, t, n, r);
    if (n !== null) {
      var i = M();
      Fs(n, e, r, i);
      No(n, t, r);
    }
  }
}
function Ao(e, t, n) {
  var r = Ps(e);
  var i = {
    lane: r,
    action: n,
    hasEagerState: false,
    eagerState: null,
    next: null
  };
  if (jo(e)) {
    Mo(t, i);
  } else {
    var a = e.alternate;
    if (e.lanes === 0 && (a === null || a.lanes === 0) && (a = t.lastRenderedReducer, a !== null)) {
      try {
        var o = t.lastRenderedState;
        var s = a(o, n);
        i.hasEagerState = true;
        i.eagerState = s;
        if (Qu(s, o)) {
          var c = t.interleaved;
          if (c === null) {
            i.next = i;
            Ca(t);
          } else {
            i.next = c.next;
            c.next = i;
          }
          t.interleaved = i;
          return;
        }
      } catch {}
    }
    n = wa(e, t, i, r);
    if (n !== null) {
      i = M();
      Fs(n, e, r, i);
      No(n, t, r);
    }
  }
}
function jo(e) {
  var t = e.alternate;
  return e === H || t !== null && t === H;
}
function Mo(e, t) {
  yf = vf = true;
  var n = e.pending;
  if (n === null) {
    t.next = t;
  } else {
    t.next = n.next;
    n.next = t;
  }
  e.pending = t;
}
function No(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    r &= e.pendingLanes;
    n |= r;
    t.lanes = n;
    kr(e, n);
  }
}
function Po(e, t) {
  try {
    var n = ``;
    var r = t;
    do {
      n += On(r);
      r = r.return;
    } while (r);
    var i = n;
  } catch (e) {
    i = `
Error generating stack: ${e.message}
${e.stack}`;
  }
  return {
    value: e,
    source: t,
    stack: i,
    digest: null
  };
}
function Fo(e, t, n) {
  return {
    value: e,
    source: null,
    stack: n ?? null,
    digest: t ?? null
  };
}
function Io(e, t) {
  try {
    console.error(t.value);
  } catch (e) {
    setTimeout(function () {
      throw e;
    });
  }
}
function Lo(e, t, n) {
  n = Oa(-1, n);
  n.tag = 3;
  n.payload = {
    element: null
  };
  var r = t.value;
  n.callback = function () {
    if (!Zf) {
      Zf = true;
      Qf = r;
    }
    Io(e, t);
  };
  return n;
}
function Ro(e, t, n) {
  n = Oa(-1, n);
  n.tag = 3;
  var r = e.type.getDerivedStateFromError;
  if (typeof r == `function`) {
    var i = t.value;
    n.payload = function () {
      return r(i);
    };
    n.callback = function () {
      Io(e, t);
    };
  }
  var a = e.stateNode;
  if (a !== null && typeof a.componentDidCatch == `function`) {
    n.callback = function () {
      Io(e, t);
      if (typeof r != `function`) {
        if ($f === null) {
          $f = new Set([this]);
        } else {
          $f.add(this);
        }
      }
      var n = t.stack;
      this.componentDidCatch(t.value, {
        componentStack: n === null ? `` : n
      });
    };
  }
  return n;
}
function zo(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ef();
    var i = new Set();
    r.set(t, i);
  } else {
    i = r.get(t);
    if (i === undefined) {
      i = new Set();
      r.set(t, i);
    }
  }
  if (!i.has(n)) {
    i.add(n);
    e = ac.bind(null, e, t, n);
    t.then(e, e);
  }
}
function Bo(e) {
  do {
    var t;
    if (t = e.tag === 13) {
      t = e.memoizedState;
      t = t === null || t.dehydrated !== null;
    }
    if (t) {
      return e;
    }
    e = e.return;
  } while (e !== null);
  return null;
}
function Vo(e, t, n, r, i) {
  if (e.mode & 1) {
    e.flags |= 65536;
    e.lanes = i;
    return e;
  } else {
    if (e === t) {
      e.flags |= 65536;
    } else {
      e.flags |= 128;
      n.flags |= 131072;
      n.flags &= -52805;
      if (n.tag === 1) {
        if (n.alternate === null) {
          n.tag = 17;
        } else {
          t = Oa(-1, 1);
          t.tag = 2;
          ka(n, t, 1);
        }
      }
      n.lanes |= 1;
    }
    return e;
  }
}
function A(e, t, n, r) {
  t.child = e === null ? lf(t, null, n, r) : cf(t, e.child, n, r);
}
function Ho(e, t, n, r, i) {
  n = n.render;
  var a = t.ref;
  xa(t, i);
  r = Za(e, t, n, r, a, i);
  n = Qa();
  if (e !== null && !G) {
    t.updateQueue = e.updateQueue;
    t.flags &= -2053;
    e.lanes &= ~i;
    return ss(e, t, i);
  } else {
    if (B && n) {
      oa(t);
    }
    t.flags |= 1;
    A(e, t, r, i);
    return t.child;
  }
}
function Uo(e, t, n, r, i) {
  if (e === null) {
    var a = n.type;
    if (typeof a == `function` && !fc(a) && a.defaultProps === undefined && n.compare === null && n.defaultProps === undefined) {
      t.tag = 15;
      t.type = a;
      return Wo(e, t, a, r, i);
    } else {
      e = hc(n.type, null, r, t, t.mode, i);
      e.ref = t.ref;
      e.return = t;
      return t.child = e;
    }
  }
  a = e.child;
  if ((e.lanes & i) === 0) {
    var o = a.memoizedProps;
    n = n.compare;
    n = n === null ? mi : n;
    if (n(o, r) && e.ref === t.ref) {
      return ss(e, t, i);
    }
  }
  t.flags |= 1;
  e = mc(a, r);
  e.ref = t.ref;
  e.return = t;
  return t.child = e;
}
function Wo(e, t, n, r, i) {
  if (e !== null) {
    var a = e.memoizedProps;
    if (mi(a, r) && e.ref === t.ref) {
      G = false;
      t.pendingProps = r = a;
      if ((e.lanes & i) === 0) {
        t.lanes = e.lanes;
        return ss(e, t, i);
      }
      if (e.flags & 131072) {
        G = true;
      }
    }
  }
  return qo(e, t, n, r, i);
}
function Go(e, t, n) {
  var r = t.pendingProps;
  var i = r.children;
  var a = e === null ? null : e.memoizedState;
  if (r.mode === `hidden`) {
    if (!(t.mode & 1)) {
      t.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null
      };
      O(Vf, Bf);
      Bf |= n;
    } else {
      if (!(n & 1073741824)) {
        e = a === null ? n : a.baseLanes | n;
        t.lanes = t.childLanes = 1073741824;
        t.memoizedState = {
          baseLanes: e,
          cachePool: null,
          transitions: null
        };
        t.updateQueue = null;
        O(Vf, Bf);
        Bf |= e;
        return null;
      }
      t.memoizedState = {
        baseLanes: 0,
        cachePool: null,
        transitions: null
      };
      r = a === null ? n : a.baseLanes;
      O(Vf, Bf);
      Bf |= r;
    }
  } else {
    if (a === null) {
      r = n;
    } else {
      r = a.baseLanes | n;
      t.memoizedState = null;
    }
    O(Vf, Bf);
    Bf |= r;
  }
  A(e, t, i, n);
  return t.child;
}
function Ko(e, t) {
  var n = t.ref;
  if (e === null && n !== null || e !== null && e.ref !== n) {
    t.flags |= 512;
    t.flags |= 2097152;
  }
}
function qo(e, t, n, r, i) {
  var a = Yi(n) ? Id : R.current;
  a = Ji(t, a);
  xa(t, i);
  n = Za(e, t, n, r, a, i);
  r = Qa();
  if (e !== null && !G) {
    t.updateQueue = e.updateQueue;
    t.flags &= -2053;
    e.lanes &= ~i;
    return ss(e, t, i);
  } else {
    if (B && r) {
      oa(t);
    }
    t.flags |= 1;
    A(e, t, n, i);
    return t.child;
  }
}
function Jo(e, t, n, r, i) {
  if (Yi(n)) {
    var a = true;
    $i(t);
  } else {
    a = false;
  }
  xa(t, i);
  if (t.stateNode === null) {
    os(e, t);
    Ia(t, n, r);
    Ra(t, n, r, i);
    r = true;
  } else if (e === null) {
    var o = t.stateNode;
    var s = t.memoizedProps;
    o.props = s;
    var c = o.context;
    var l = n.contextType;
    if (typeof l == `object` && l) {
      l = Sa(l);
    } else {
      l = Yi(n) ? Id : R.current;
      l = Ji(t, l);
    }
    var u = n.getDerivedStateFromProps;
    var d = typeof u == `function` || typeof o.getSnapshotBeforeUpdate == `function`;
    if (!d && (typeof o.UNSAFE_componentWillReceiveProps == `function` || typeof o.componentWillReceiveProps == `function`)) {
      if (s !== r || c !== l) {
        La(t, o, r, l);
      }
    }
    af = false;
    var f = t.memoizedState;
    o.state = f;
    Ma(t, r, o, i);
    c = t.memoizedState;
    if (s !== r || f !== c || z.current || af) {
      if (typeof u == `function`) {
        Pa(t, n, u, r);
        c = t.memoizedState;
      }
      if (s = af || Fa(t, n, s, r, f, c, l)) {
        if (!d && (typeof o.UNSAFE_componentWillMount == `function` || typeof o.componentWillMount == `function`)) {
          if (typeof o.componentWillMount == `function`) {
            o.componentWillMount();
          }
          if (typeof o.UNSAFE_componentWillMount == `function`) {
            o.UNSAFE_componentWillMount();
          }
        }
        if (typeof o.componentDidMount == `function`) {
          t.flags |= 4194308;
        }
      } else {
        if (typeof o.componentDidMount == `function`) {
          t.flags |= 4194308;
        }
        t.memoizedProps = r;
        t.memoizedState = c;
      }
      o.props = r;
      o.state = c;
      o.context = l;
      r = s;
    } else {
      if (typeof o.componentDidMount == `function`) {
        t.flags |= 4194308;
      }
      r = false;
    }
  } else {
    o = t.stateNode;
    Da(e, t);
    s = t.memoizedProps;
    l = t.type === t.elementType ? s : _a(t.type, s);
    o.props = l;
    d = t.pendingProps;
    f = o.context;
    c = n.contextType;
    if (typeof c == `object` && c) {
      c = Sa(c);
    } else {
      c = Yi(n) ? Id : R.current;
      c = Ji(t, c);
    }
    var p = n.getDerivedStateFromProps;
    if (!(u = typeof p == `function` || typeof o.getSnapshotBeforeUpdate == `function`) && (typeof o.UNSAFE_componentWillReceiveProps == `function` || typeof o.componentWillReceiveProps == `function`)) {
      if (s !== d || f !== c) {
        La(t, o, r, c);
      }
    }
    af = false;
    f = t.memoizedState;
    o.state = f;
    Ma(t, r, o, i);
    var m = t.memoizedState;
    if (s !== d || f !== m || z.current || af) {
      if (typeof p == `function`) {
        Pa(t, n, p, r);
        m = t.memoizedState;
      }
      if (l = af || Fa(t, n, l, r, f, m, c) || false) {
        if (!u && (typeof o.UNSAFE_componentWillUpdate == `function` || typeof o.componentWillUpdate == `function`)) {
          if (typeof o.componentWillUpdate == `function`) {
            o.componentWillUpdate(r, m, c);
          }
          if (typeof o.UNSAFE_componentWillUpdate == `function`) {
            o.UNSAFE_componentWillUpdate(r, m, c);
          }
        }
        if (typeof o.componentDidUpdate == `function`) {
          t.flags |= 4;
        }
        if (typeof o.getSnapshotBeforeUpdate == `function`) {
          t.flags |= 1024;
        }
      } else {
        if (typeof o.componentDidUpdate == `function` && (s !== e.memoizedProps || f !== e.memoizedState)) {
          t.flags |= 4;
        }
        if (typeof o.getSnapshotBeforeUpdate == `function` && (s !== e.memoizedProps || f !== e.memoizedState)) {
          t.flags |= 1024;
        }
        t.memoizedProps = r;
        t.memoizedState = m;
      }
      o.props = r;
      o.state = m;
      o.context = c;
      r = l;
    } else {
      if (typeof o.componentDidUpdate == `function` && (s !== e.memoizedProps || f !== e.memoizedState)) {
        t.flags |= 4;
      }
      if (typeof o.getSnapshotBeforeUpdate == `function` && (s !== e.memoizedProps || f !== e.memoizedState)) {
        t.flags |= 1024;
      }
      r = false;
    }
  }
  return Yo(e, t, n, r, a, i);
}
function Yo(e, t, n, r, i, a) {
  Ko(e, t);
  var o = (t.flags & 128) != 0;
  if (!r && !o) {
    if (i) {
      ea(t, n, false);
    }
    return ss(e, t, a);
  }
  r = t.stateNode;
  Df.current = t;
  var s = o && typeof n.getDerivedStateFromError != `function` ? null : r.render();
  t.flags |= 1;
  if (e !== null && o) {
    t.child = cf(t, e.child, null, a);
    t.child = cf(t, null, s, a);
  } else {
    A(e, t, s, a);
  }
  t.memoizedState = r.state;
  if (i) {
    ea(t, n, true);
  }
  return t.child;
}
function Xo(e) {
  var t = e.stateNode;
  if (t.pendingContext) {
    Zi(e, t.pendingContext, t.pendingContext !== t.context);
  } else if (t.context) {
    Zi(e, t.context, false);
  }
  Wa(e, t.containerInfo);
}
function Zo(e, t, n, r, i) {
  ha();
  ga(i);
  t.flags |= 256;
  A(e, t, n, r);
  return t.child;
}
function Qo(e) {
  return {
    baseLanes: e,
    cachePool: null,
    transitions: null
  };
}
function $o(e, t, n) {
  var r;
  var i = t.pendingProps;
  var a = V.current;
  var o = false;
  var s = (t.flags & 128) != 0;
  if (!(r = s)) {
    r = (e === null || e.memoizedState !== null) && (a & 2) != 0;
  }
  if (r) {
    o = true;
    t.flags &= -129;
  } else if (e === null || e.memoizedState !== null) {
    a |= 1;
  }
  O(V, a & 1);
  if (e === null) {
    da(t);
    e = t.memoizedState;
    if (e !== null && (e = e.dehydrated, e !== null)) {
      if (t.mode & 1) {
        if (e.data === `$!`) {
          t.lanes = 8;
        } else {
          t.lanes = 1073741824;
        }
      } else {
        t.lanes = 1;
      }
      return null;
    } else {
      s = i.children;
      e = i.fallback;
      if (o) {
        i = t.mode;
        o = t.child;
        s = {
          mode: `hidden`,
          children: s
        };
        if (!(i & 1) && o !== null) {
          o.childLanes = 0;
          o.pendingProps = s;
        } else {
          o = _c(s, i, 0, null);
        }
        e = gc(e, i, n, null);
        o.return = t;
        e.return = t;
        o.sibling = e;
        t.child = o;
        t.child.memoizedState = Qo(n);
        t.memoizedState = Of;
        return e;
      } else {
        return es(t, s);
      }
    }
  }
  a = e.memoizedState;
  if (a !== null && (r = a.dehydrated, r !== null)) {
    return ns(e, t, s, i, r, a, n);
  }
  if (o) {
    o = i.fallback;
    s = t.mode;
    a = e.child;
    r = a.sibling;
    var c = {
      mode: `hidden`,
      children: i.children
    };
    if (!(s & 1) && t.child !== a) {
      i = t.child;
      i.childLanes = 0;
      i.pendingProps = c;
      t.deletions = null;
    } else {
      i = mc(a, c);
      i.subtreeFlags = a.subtreeFlags & 14680064;
    }
    if (r === null) {
      o = gc(o, s, n, null);
      o.flags |= 2;
    } else {
      o = mc(r, o);
    }
    o.return = t;
    i.return = t;
    i.sibling = o;
    t.child = i;
    i = o;
    o = t.child;
    s = e.child.memoizedState;
    s = s === null ? Qo(n) : {
      baseLanes: s.baseLanes | n,
      cachePool: null,
      transitions: s.transitions
    };
    o.memoizedState = s;
    o.childLanes = e.childLanes & ~n;
    t.memoizedState = Of;
    return i;
  }
  o = e.child;
  e = o.sibling;
  i = mc(o, {
    mode: `visible`,
    children: i.children
  });
  if (!(t.mode & 1)) {
    i.lanes = n;
  }
  i.return = t;
  i.sibling = null;
  if (e !== null) {
    n = t.deletions;
    if (n === null) {
      t.deletions = [e];
      t.flags |= 16;
    } else {
      n.push(e);
    }
  }
  t.child = i;
  t.memoizedState = null;
  return i;
}
function es(e, t) {
  t = _c({
    mode: `visible`,
    children: t
  }, e.mode, 0, null);
  t.return = e;
  return e.child = t;
}
function ts(e, t, n, r) {
  if (r !== null) {
    ga(r);
  }
  cf(t, e.child, null, n);
  e = es(t, t.pendingProps.children);
  e.flags |= 2;
  t.memoizedState = null;
  return e;
}
function ns(e, t, n, r, i, a, o) {
  if (n) {
    if (t.flags & 256) {
      t.flags &= -257;
      r = Fo(Error(w(422)));
      return ts(e, t, o, r);
    } else if (t.memoizedState === null) {
      a = r.fallback;
      i = t.mode;
      r = _c({
        mode: `visible`,
        children: r.children
      }, i, 0, null);
      a = gc(a, i, o, null);
      a.flags |= 2;
      r.return = t;
      a.return = t;
      r.sibling = a;
      t.child = r;
      if (t.mode & 1) {
        cf(t, e.child, null, o);
      }
      t.child.memoizedState = Qo(o);
      t.memoizedState = Of;
      return a;
    } else {
      t.child = e.child;
      t.flags |= 128;
      return null;
    }
  }
  if (!(t.mode & 1)) {
    return ts(e, t, o, null);
  }
  if (i.data === `$!`) {
    r = i.nextSibling && i.nextSibling.dataset;
    if (r) {
      var s = r.dgst;
    }
    r = s;
    a = Error(w(419));
    r = Fo(a, r, undefined);
    return ts(e, t, o, r);
  }
  s = (o & e.childLanes) !== 0;
  if (G || s) {
    r = X;
    if (r !== null) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      i = (i & (r.suspendedLanes | o)) === 0 ? i : 0;
      if (i !== 0 && i !== a.retryLane) {
        a.retryLane = i;
        Ta(e, i);
        Fs(r, e, i, -1);
      }
    }
    Ys();
    r = Fo(Error(w(421)));
    return ts(e, t, o, r);
  }
  if (i.data === `$?`) {
    t.flags |= 128;
    t.child = e.child;
    t = sc.bind(null, e);
    i._reactRetry = t;
    return null;
  } else {
    e = a.treeContext;
    Xd = Vi(i.nextSibling);
    Yd = t;
    B = true;
    Zd = null;
    if (e !== null) {
      Wd[Gd++] = qd;
      Wd[Gd++] = Jd;
      Wd[Gd++] = Kd;
      qd = e.id;
      Jd = e.overflow;
      Kd = t;
    }
    t = es(t, r.children);
    t.flags |= 4096;
    return t;
  }
}
function rs(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  if (r !== null) {
    r.lanes |= t;
  }
  ba(e.return, t, n);
}
function is(e, t, n, r, i) {
  var a = e.memoizedState;
  if (a === null) {
    e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: r,
      tail: n,
      tailMode: i
    };
  } else {
    a.isBackwards = t;
    a.rendering = null;
    a.renderingStartTime = 0;
    a.last = r;
    a.tail = n;
    a.tailMode = i;
  }
}
function as(e, t, n) {
  var r = t.pendingProps;
  var i = r.revealOrder;
  var a = r.tail;
  A(e, t, r.children, n);
  r = V.current;
  if (r & 2) {
    r = r & 1 | 2;
    t.flags |= 128;
  } else {
    if (e !== null && e.flags & 128) {
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) {
          if (e.memoizedState !== null) {
            rs(e, n, t);
          }
        } else if (e.tag === 19) {
          rs(e, n, t);
        } else if (e.child !== null) {
          e.child.return = e;
          e = e.child;
          continue;
        }
        if (e === t) {
          break e;
        }
        while (e.sibling === null) {
          if (e.return === null || e.return === t) {
            break e;
          }
          e = e.return;
        }
        e.sibling.return = e.return;
        e = e.sibling;
      }
    }
    r &= 1;
  }
  O(V, r);
  if (!(t.mode & 1)) {
    t.memoizedState = null;
  } else {
    switch (i) {
      case `forwards`:
        n = t.child;
        i = null;
        while (n !== null) {
          e = n.alternate;
          if (e !== null && Ja(e) === null) {
            i = n;
          }
          n = n.sibling;
        }
        n = i;
        if (n === null) {
          i = t.child;
          t.child = null;
        } else {
          i = n.sibling;
          n.sibling = null;
        }
        is(t, false, i, n, a);
        break;
      case `backwards`:
        n = null;
        i = t.child;
        t.child = null;
        while (i !== null) {
          e = i.alternate;
          if (e !== null && Ja(e) === null) {
            t.child = i;
            break;
          }
          e = i.sibling;
          i.sibling = n;
          n = i;
          i = e;
        }
        is(t, true, n, null, a);
        break;
      case `together`:
        is(t, false, null, null, undefined);
        break;
      default:
        t.memoizedState = null;
    }
  }
  return t.child;
}
function os(e, t) {
  if (!(t.mode & 1) && e !== null) {
    e.alternate = null;
    t.alternate = null;
    t.flags |= 2;
  }
}
function ss(e, t, n) {
  if (e !== null) {
    t.dependencies = e.dependencies;
  }
  Uf |= t.lanes;
  if ((n & t.childLanes) === 0) {
    return null;
  }
  if (e !== null && t.child !== e.child) {
    throw Error(w(153));
  }
  if (t.child !== null) {
    e = t.child;
    n = mc(e, e.pendingProps);
    t.child = n;
    n.return = t;
    while (e.sibling !== null) {
      e = e.sibling;
      n = n.sibling = mc(e, e.pendingProps);
      n.return = t;
    }
    n.sibling = null;
  }
  return t.child;
}
function cs(e, t, n) {
  switch (t.tag) {
    case 3:
      Xo(t);
      ha();
      break;
    case 5:
      Ka(t);
      break;
    case 1:
      if (Yi(t.type)) {
        $i(t);
      }
      break;
    case 4:
      Wa(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context;
      var i = t.memoizedProps.value;
      O($d, r._currentValue);
      r._currentValue = i;
      break;
    case 13:
      r = t.memoizedState;
      if (r !== null) {
        if (r.dehydrated === null) {
          if ((n & t.child.childLanes) === 0) {
            O(V, V.current & 1);
            e = ss(e, t, n);
            if (e === null) {
              return null;
            } else {
              return e.sibling;
            }
          } else {
            return $o(e, t, n);
          }
        } else {
          O(V, V.current & 1);
          t.flags |= 128;
          return null;
        }
      }
      O(V, V.current & 1);
      break;
    case 19:
      r = (n & t.childLanes) !== 0;
      if (e.flags & 128) {
        if (r) {
          return as(e, t, n);
        }
        t.flags |= 128;
      }
      i = t.memoizedState;
      if (i !== null) {
        i.rendering = null;
        i.tail = null;
        i.lastEffect = null;
      }
      O(V, V.current);
      if (r) {
        break;
      }
      return null;
    case 22:
    case 23:
      t.lanes = 0;
      return Go(e, t, n);
  }
  return ss(e, t, n);
}
function ls(e, t) {
  if (!B) {
    switch (e.tailMode) {
      case `hidden`:
        t = e.tail;
        var n = null;
        for (; t !== null;) {
          if (t.alternate !== null) {
            n = t;
          }
          t = t.sibling;
        }
        if (n === null) {
          e.tail = null;
        } else {
          n.sibling = null;
        }
        break;
      case `collapsed`:
        n = e.tail;
        var r = null;
        for (; n !== null;) {
          if (n.alternate !== null) {
            r = n;
          }
          n = n.sibling;
        }
        if (r === null) {
          if (t || e.tail === null) {
            e.tail = null;
          } else {
            e.tail.sibling = null;
          }
        } else {
          r.sibling = null;
        }
    }
  }
}
function j(e) {
  var t = e.alternate !== null && e.alternate.child === e.child;
  var n = 0;
  var r = 0;
  if (t) {
    for (var i = e.child; i !== null;) {
      n |= i.lanes | i.childLanes;
      r |= i.subtreeFlags & 14680064;
      r |= i.flags & 14680064;
      i.return = e;
      i = i.sibling;
    }
  } else {
    for (i = e.child; i !== null;) {
      n |= i.lanes | i.childLanes;
      r |= i.subtreeFlags;
      r |= i.flags;
      i.return = e;
      i = i.sibling;
    }
  }
  e.subtreeFlags |= r;
  e.childLanes = n;
  return t;
}
function us(e, t, n) {
  var r = t.pendingProps;
  sa(t);
  switch (t.tag) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      j(t);
      return null;
    case 1:
      if (Yi(t.type)) {
        Xi();
      }
      j(t);
      return null;
    case 3:
      r = t.stateNode;
      Ga();
      D(z);
      D(R);
      Ya();
      if (r.pendingContext) {
        r.context = r.pendingContext;
        r.pendingContext = null;
      }
      if (e === null || e.child === null) {
        if (pa(t)) {
          t.flags |= 4;
        } else if (e !== null && (!e.memoizedState.isDehydrated || !!(t.flags & 256))) {
          t.flags |= 1024;
          if (Zd !== null) {
            zs(Zd);
            Zd = null;
          }
        }
      }
      j(t);
      return null;
    case 5:
      qa(t);
      var i = Ua(pf.current);
      n = t.type;
      if (e !== null && t.stateNode != null) {
        Af(e, t, n, r, i);
        if (e.ref !== t.ref) {
          t.flags |= 512;
          t.flags |= 2097152;
        }
      } else {
        if (!r) {
          if (t.stateNode === null) {
            throw Error(w(166));
          }
          j(t);
          return null;
        }
        e = Ua(df.current);
        if (pa(t)) {
          r = t.stateNode;
          n = t.type;
          var a = t.memoizedProps;
          r[Dd] = t;
          r[Od] = a;
          e = (t.mode & 1) != 0;
          switch (n) {
            case `dialog`:
              E(`cancel`, r);
              E(`close`, r);
              break;
            case `iframe`:
            case `object`:
            case `embed`:
              E(`load`, r);
              break;
            case `video`:
            case `audio`:
              for (i = 0; i < hd.length; i++) {
                E(hd[i], r);
              }
              break;
            case `source`:
              E(`error`, r);
              break;
            case `img`:
            case `image`:
            case `link`:
              E(`error`, r);
              E(`load`, r);
              break;
            case `details`:
              E(`toggle`, r);
              break;
            case `input`:
              Rn(r, a);
              E(`invalid`, r);
              break;
            case `select`:
              r._wrapperState = {
                wasMultiple: !!a.multiple
              };
              E(`invalid`, r);
              break;
            case `textarea`:
              Gn(r, a);
              E(`invalid`, r);
          }
          $n(n, a);
          i = null;
          for (var o in a) {
            if (a.hasOwnProperty(o)) {
              var s = a[o];
              if (o === `children`) {
                if (typeof s == `string`) {
                  if (r.textContent !== s) {
                    if (a.suppressHydrationWarning !== true) {
                      Ii(r.textContent, s, e);
                    }
                    i = [`children`, s];
                  }
                } else if (typeof s == `number` && r.textContent !== `${s}`) {
                  if (a.suppressHydrationWarning !== true) {
                    Ii(r.textContent, s, e);
                  }
                  i = [`children`, `${s}`];
                }
              } else if (Wc.hasOwnProperty(o) && s != null && o === `onScroll`) {
                E(`scroll`, r);
              }
            }
          }
          switch (n) {
            case `input`:
              Pn(r);
              Vn(r, a, true);
              break;
            case `textarea`:
              Pn(r);
              qn(r);
              break;
            case `select`:
            case `option`:
              break;
            default:
              if (typeof a.onClick == `function`) {
                r.onclick = Li;
              }
          }
          r = i;
          t.updateQueue = r;
          if (r !== null) {
            t.flags |= 4;
          }
        } else {
          o = i.nodeType === 9 ? i : i.ownerDocument;
          if (e === `http://www.w3.org/1999/xhtml`) {
            e = Jn(n);
          }
          if (e === `http://www.w3.org/1999/xhtml`) {
            if (n === `script`) {
              e = o.createElement(`div`);
              e.innerHTML = `<script><\/script>`;
              e = e.removeChild(e.firstChild);
            } else if (typeof r.is == `string`) {
              e = o.createElement(n, {
                is: r.is
              });
            } else {
              e = o.createElement(n);
              if (n === `select`) {
                o = e;
                if (r.multiple) {
                  o.multiple = true;
                } else if (r.size) {
                  o.size = r.size;
                }
              }
            }
          } else {
            e = o.createElementNS(e, n);
          }
          e[Dd] = t;
          e[Od] = r;
          kf(e, t, false, false);
          t.stateNode = e;
          e: {
            o = er(n, r);
            switch (n) {
              case `dialog`:
                E(`cancel`, e);
                E(`close`, e);
                i = r;
                break;
              case `iframe`:
              case `object`:
              case `embed`:
                E(`load`, e);
                i = r;
                break;
              case `video`:
              case `audio`:
                for (i = 0; i < hd.length; i++) {
                  E(hd[i], e);
                }
                i = r;
                break;
              case `source`:
                E(`error`, e);
                i = r;
                break;
              case `img`:
              case `image`:
              case `link`:
                E(`error`, e);
                E(`load`, e);
                i = r;
                break;
              case `details`:
                E(`toggle`, e);
                i = r;
                break;
              case `input`:
                Rn(e, r);
                i = Ln(e, r);
                E(`invalid`, e);
                break;
              case `option`:
                i = r;
                break;
              case `select`:
                e._wrapperState = {
                  wasMultiple: !!r.multiple
                };
                i = F({}, r, {
                  value: undefined
                });
                E(`invalid`, e);
                break;
              case `textarea`:
                Gn(e, r);
                i = Wn(e, r);
                E(`invalid`, e);
                break;
              default:
                i = r;
            }
            $n(n, i);
            s = i;
            for (a in s) {
              if (s.hasOwnProperty(a)) {
                var c = s[a];
                if (a === `style`) {
                  Qn(e, c);
                } else if (a === `dangerouslySetInnerHTML`) {
                  c = c ? c.__html : undefined;
                  if (c != null) {
                    gl(e, c);
                  }
                } else if (a === `children`) {
                  if (typeof c == `string`) {
                    if (n !== `textarea` || c !== ``) {
                      Xn(e, c);
                    }
                  } else if (typeof c == `number`) {
                    Xn(e, `${c}`);
                  }
                } else if (a !== `suppressContentEditableWarning` && a !== `suppressHydrationWarning` && a !== `autoFocus`) {
                  if (Wc.hasOwnProperty(a)) {
                    if (c != null && a === `onScroll`) {
                      E(`scroll`, e);
                    }
                  } else if (c != null) {
                    wn(e, a, c, o);
                  }
                }
              }
            }
            switch (n) {
              case `input`:
                Pn(e);
                Vn(e, r, false);
                break;
              case `textarea`:
                Pn(e);
                qn(e);
                break;
              case `option`:
                if (r.value != null) {
                  e.setAttribute(`value`, `${jn(r.value)}`);
                }
                break;
              case `select`:
                e.multiple = !!r.multiple;
                a = r.value;
                if (a == null) {
                  if (r.defaultValue != null) {
                    Un(e, !!r.multiple, r.defaultValue, true);
                  }
                } else {
                  Un(e, !!r.multiple, a, false);
                }
                break;
              default:
                if (typeof i.onClick == `function`) {
                  e.onclick = Li;
                }
            }
            switch (n) {
              case `button`:
              case `input`:
              case `select`:
              case `textarea`:
                r = !!r.autoFocus;
                break e;
              case `img`:
                r = true;
                break e;
              default:
                r = false;
            }
          }
          if (r) {
            t.flags |= 4;
          }
        }
        if (t.ref !== null) {
          t.flags |= 512;
          t.flags |= 2097152;
        }
      }
      j(t);
      return null;
    case 6:
      if (e && t.stateNode != null) {
        jf(e, t, e.memoizedProps, r);
      } else {
        if (typeof r != `string` && t.stateNode === null) {
          throw Error(w(166));
        }
        n = Ua(pf.current);
        Ua(df.current);
        if (pa(t)) {
          r = t.stateNode;
          n = t.memoizedProps;
          r[Dd] = t;
          if ((a = r.nodeValue !== n) && (e = Yd, e !== null)) {
            switch (e.tag) {
              case 3:
                Ii(r.nodeValue, n, (e.mode & 1) != 0);
                break;
              case 5:
                if (e.memoizedProps.suppressHydrationWarning !== true) {
                  Ii(r.nodeValue, n, (e.mode & 1) != 0);
                }
            }
          }
          if (a) {
            t.flags |= 4;
          }
        } else {
          r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r);
          r[Dd] = t;
          t.stateNode = r;
        }
      }
      j(t);
      return null;
    case 13:
      D(V);
      r = t.memoizedState;
      if (e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
        if (B && Xd !== null && t.mode & 1 && !(t.flags & 128)) {
          ma();
          ha();
          t.flags |= 98560;
          a = false;
        } else {
          a = pa(t);
          if (r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!a) {
                throw Error(w(318));
              }
              a = t.memoizedState;
              a = a === null ? null : a.dehydrated;
              if (!a) {
                throw Error(w(317));
              }
              a[Dd] = t;
            } else {
              ha();
              if (!(t.flags & 128)) {
                t.memoizedState = null;
              }
              t.flags |= 4;
            }
            j(t);
            a = false;
          } else {
            if (Zd !== null) {
              zs(Zd);
              Zd = null;
            }
            a = true;
          }
        }
        if (!a) {
          if (t.flags & 65536) {
            return t;
          } else {
            return null;
          }
        }
      }
      if (t.flags & 128) {
        t.lanes = n;
        return t;
      } else {
        r = r !== null;
        if (r !== (e !== null && e.memoizedState !== null) && r) {
          t.child.flags |= 8192;
          if (t.mode & 1) {
            if (e === null || V.current & 1) {
              if ($ === 0) {
                $ = 3;
              }
            } else {
              Ys();
            }
          }
        }
        if (t.updateQueue !== null) {
          t.flags |= 4;
        }
        j(t);
        return null;
      }
    case 4:
      Ga();
      if (e === null) {
        Oi(t.stateNode.containerInfo);
      }
      j(t);
      return null;
    case 10:
      ya(t.type._context);
      j(t);
      return null;
    case 17:
      if (Yi(t.type)) {
        Xi();
      }
      j(t);
      return null;
    case 19:
      D(V);
      a = t.memoizedState;
      if (a === null) {
        j(t);
        return null;
      }
      r = (t.flags & 128) != 0;
      o = a.rendering;
      if (o === null) {
        if (r) {
          ls(a, false);
        } else {
          if ($ !== 0 || e !== null && e.flags & 128) {
            for (e = t.child; e !== null;) {
              o = Ja(e);
              if (o !== null) {
                t.flags |= 128;
                ls(a, false);
                r = o.updateQueue;
                if (r !== null) {
                  t.updateQueue = r;
                  t.flags |= 4;
                }
                t.subtreeFlags = 0;
                r = n;
                n = t.child;
                while (n !== null) {
                  a = n;
                  e = r;
                  a.flags &= 14680066;
                  o = a.alternate;
                  if (o === null) {
                    a.childLanes = 0;
                    a.lanes = e;
                    a.child = null;
                    a.subtreeFlags = 0;
                    a.memoizedProps = null;
                    a.memoizedState = null;
                    a.updateQueue = null;
                    a.dependencies = null;
                    a.stateNode = null;
                  } else {
                    a.childLanes = o.childLanes;
                    a.lanes = o.lanes;
                    a.child = o.child;
                    a.subtreeFlags = 0;
                    a.deletions = null;
                    a.memoizedProps = o.memoizedProps;
                    a.memoizedState = o.memoizedState;
                    a.updateQueue = o.updateQueue;
                    a.type = o.type;
                    e = o.dependencies;
                    a.dependencies = e === null ? null : {
                      lanes: e.lanes,
                      firstContext: e.firstContext
                    };
                  }
                  n = n.sibling;
                }
                O(V, V.current & 1 | 2);
                return t.child;
              }
              e = e.sibling;
            }
          }
          if (a.tail !== null && I() > Yf) {
            t.flags |= 128;
            r = true;
            ls(a, false);
            t.lanes = 4194304;
          }
        }
      } else {
        if (!r) {
          e = Ja(o);
          if (e !== null) {
            t.flags |= 128;
            r = true;
            n = e.updateQueue;
            if (n !== null) {
              t.updateQueue = n;
              t.flags |= 4;
            }
            ls(a, true);
            if (a.tail === null && a.tailMode === `hidden` && !o.alternate && !B) {
              j(t);
              return null;
            }
          } else if (I() * 2 - a.renderingStartTime > Yf && n !== 1073741824) {
            t.flags |= 128;
            r = true;
            ls(a, false);
            t.lanes = 4194304;
          }
        }
        if (a.isBackwards) {
          o.sibling = t.child;
          t.child = o;
        } else {
          n = a.last;
          if (n === null) {
            t.child = o;
          } else {
            n.sibling = o;
          }
          a.last = o;
        }
      }
      if (a.tail === null) {
        j(t);
        return null;
      } else {
        t = a.tail;
        a.rendering = t;
        a.tail = t.sibling;
        a.renderingStartTime = I();
        t.sibling = null;
        n = V.current;
        O(V, r ? n & 1 | 2 : n & 1);
        return t;
      }
    case 22:
    case 23:
      Gs();
      r = t.memoizedState !== null;
      if (e !== null && e.memoizedState !== null !== r) {
        t.flags |= 8192;
      }
      if (r && t.mode & 1) {
        if (Bf & 1073741824) {
          j(t);
          if (t.subtreeFlags & 6) {
            t.flags |= 8192;
          }
        }
      } else {
        j(t);
      }
      return null;
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(w(156, t.tag));
}
function ds(e, t) {
  sa(t);
  switch (t.tag) {
    case 1:
      if (Yi(t.type)) {
        Xi();
      }
      e = t.flags;
      if (e & 65536) {
        t.flags = e & -65537 | 128;
        return t;
      } else {
        return null;
      }
    case 3:
      Ga();
      D(z);
      D(R);
      Ya();
      e = t.flags;
      if (e & 65536 && !(e & 128)) {
        t.flags = e & -65537 | 128;
        return t;
      } else {
        return null;
      }
    case 5:
      qa(t);
      return null;
    case 13:
      D(V);
      e = t.memoizedState;
      if (e !== null && e.dehydrated !== null) {
        if (t.alternate === null) {
          throw Error(w(340));
        }
        ha();
      }
      e = t.flags;
      if (e & 65536) {
        t.flags = e & -65537 | 128;
        return t;
      } else {
        return null;
      }
    case 19:
      D(V);
      return null;
    case 4:
      Ga();
      return null;
    case 10:
      ya(t.type._context);
      return null;
    case 22:
    case 23:
      Gs();
      return null;
    case 24:
      return null;
    default:
      return null;
  }
}
function fs(e, t) {
  var n = e.ref;
  if (n !== null) {
    if (typeof n == `function`) {
      try {
        n(null);
      } catch (n) {
        N(e, t, n);
      }
    } else {
      n.current = null;
    }
  }
}
function ps(e, t, n) {
  try {
    n();
  } catch (n) {
    N(e, t, n);
  }
}
function ms(e, t) {
  bd = uu;
  e = vi();
  if (yi(e)) {
    if (`selectionStart` in e) {
      var n = {
        start: e.selectionStart,
        end: e.selectionEnd
      };
    } else {
      e: {
        n = (n = e.ownerDocument) && n.defaultView || r;
        var i = n.getSelection && n.getSelection();
        if (i && i.rangeCount !== 0) {
          n = i.anchorNode;
          var a = i.anchorOffset;
          var o = i.focusNode;
          i = i.focusOffset;
          try {
            n.nodeType;
            o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var s = 0;
          var c = -1;
          var l = -1;
          var u = 0;
          var d = 0;
          var f = e;
          var p = null;
          n: while (true) {
            for (var m; f !== n || a !== 0 && f.nodeType !== 3 || (c = s + a), f !== o || i !== 0 && f.nodeType !== 3 || (l = s + i), f.nodeType === 3 && (s += f.nodeValue.length), (m = f.firstChild) !== null;) {
              p = f;
              f = m;
            }
            while (true) {
              if (f === e) {
                break n;
              }
              if (p === n && ++u === a) {
                c = s;
              }
              if (p === o && ++d === i) {
                l = s;
              }
              if ((m = f.nextSibling) !== null) {
                break;
              }
              f = p;
              p = f.parentNode;
            }
            f = m;
          }
          n = c === -1 || l === -1 ? null : {
            start: c,
            end: l
          };
        } else {
          n = null;
        }
      }
    }
    n ||= {
      start: 0,
      end: 0
    };
  } else {
    n = null;
  }
  xd = {
    focusedElem: e,
    selectionRange: n
  };
  uu = false;
  q = t;
  while (q !== null) {
    t = q;
    e = t.child;
    if (t.subtreeFlags & 1028 && e !== null) {
      e.return = t;
      q = e;
    } else {
      while (q !== null) {
        t = q;
        try {
          var h = t.alternate;
          if (t.flags & 1024) {
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (h !== null) {
                  var g = h.memoizedProps;
                  var _ = h.memoizedState;
                  var v = t.stateNode;
                  v.__reactInternalSnapshotBeforeUpdate = v.getSnapshotBeforeUpdate(t.elementType === t.type ? g : _a(t.type, g), _);
                }
                break;
              case 3:
                var y = t.stateNode.containerInfo;
                if (y.nodeType === 1) {
                  y.textContent = ``;
                } else if (y.nodeType === 9 && y.documentElement) {
                  y.removeChild(y.documentElement);
                }
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(w(163));
            }
          }
        } catch (e) {
          N(t, t.return, e);
        }
        e = t.sibling;
        if (e !== null) {
          e.return = t.return;
          q = e;
          break;
        }
        q = t.return;
      }
    }
  }
  h = Pf;
  Pf = false;
  return h;
}
function hs(e, t, n) {
  var r = t.updateQueue;
  r = r === null ? null : r.lastEffect;
  if (r !== null) {
    var i = r = r.next;
    do {
      if ((i.tag & e) === e) {
        var a = i.destroy;
        i.destroy = undefined;
        if (a !== undefined) {
          ps(t, n, a);
        }
      }
      i = i.next;
    } while (i !== r);
  }
}
function gs(e, t) {
  t = t.updateQueue;
  t = t === null ? null : t.lastEffect;
  if (t !== null) {
    var n = t = t.next;
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function _s(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    if (typeof t == `function`) {
      t(e);
    } else {
      t.current = e;
    }
  }
}
function vs(e) {
  var t = e.alternate;
  if (t !== null) {
    e.alternate = null;
    vs(t);
  }
  e.child = null;
  e.deletions = null;
  e.sibling = null;
  if (e.tag === 5) {
    t = e.stateNode;
    if (t !== null) {
      delete t[Dd];
      delete t[Od];
      delete t[Ad];
      delete t[jd];
      delete t[Md];
    }
  }
  e.stateNode = null;
  e.return = null;
  e.dependencies = null;
  e.memoizedProps = null;
  e.memoizedState = null;
  e.pendingProps = null;
  e.stateNode = null;
  e.updateQueue = null;
}
function ys(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function bs(e) {
  e: while (true) {
    while (e.sibling === null) {
      if (e.return === null || ys(e.return)) {
        return null;
      }
      e = e.return;
    }
    e.sibling.return = e.return;
    e = e.sibling;
    while (e.tag !== 5 && e.tag !== 6 && e.tag !== 18) {
      if (e.flags & 2 || e.child === null || e.tag === 4) {
        continue e;
      }
      e.child.return = e;
      e = e.child;
    }
    if (!(e.flags & 2)) {
      return e.stateNode;
    }
  }
}
function xs(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) {
    e = e.stateNode;
    if (t) {
      if (n.nodeType === 8) {
        n.parentNode.insertBefore(e, t);
      } else {
        n.insertBefore(e, t);
      }
    } else {
      if (n.nodeType === 8) {
        t = n.parentNode;
        t.insertBefore(e, n);
      } else {
        t = n;
        t.appendChild(e);
      }
      n = n._reactRootContainer;
      if (n == null && t.onclick === null) {
        t.onclick = Li;
      }
    }
  } else if (r !== 4 && (e = e.child, e !== null)) {
    xs(e, t, n);
    e = e.sibling;
    while (e !== null) {
      xs(e, t, n);
      e = e.sibling;
    }
  }
}
function Ss(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) {
    e = e.stateNode;
    if (t) {
      n.insertBefore(e, t);
    } else {
      n.appendChild(e);
    }
  } else if (r !== 4 && (e = e.child, e !== null)) {
    Ss(e, t, n);
    e = e.sibling;
    while (e !== null) {
      Ss(e, t, n);
      e = e.sibling;
    }
  }
}
function Cs(e, t, n) {
  for (n = n.child; n !== null;) {
    ws(e, t, n);
    n = n.sibling;
  }
}
function ws(e, t, n) {
  if (Ul && typeof Ul.onCommitFiberUnmount == `function`) {
    try {
      Ul.onCommitFiberUnmount(Hl, n);
    } catch {}
  }
  switch (n.tag) {
    case 5:
      if (!K) {
        fs(n, t);
      }
    case 6:
      var r = J;
      var i = Ff;
      J = null;
      Cs(e, t, n);
      J = r;
      Ff = i;
      if (J !== null) {
        if (Ff) {
          e = J;
          n = n.stateNode;
          if (e.nodeType === 8) {
            e.parentNode.removeChild(n);
          } else {
            e.removeChild(n);
          }
        } else {
          J.removeChild(n.stateNode);
        }
      }
      break;
    case 18:
      if (J !== null) {
        if (Ff) {
          e = J;
          n = n.stateNode;
          if (e.nodeType === 8) {
            Bi(e.parentNode, n);
          } else if (e.nodeType === 1) {
            Bi(e, n);
          }
          zr(e);
        } else {
          Bi(J, n.stateNode);
        }
      }
      break;
    case 4:
      r = J;
      i = Ff;
      J = n.stateNode.containerInfo;
      Ff = true;
      Cs(e, t, n);
      J = r;
      Ff = i;
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!K && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
        i = r = r.next;
        do {
          var a = i;
          var o = a.destroy;
          a = a.tag;
          if (o !== undefined && (a & 2 || a & 4)) {
            ps(n, t, o);
          }
          i = i.next;
        } while (i !== r);
      }
      Cs(e, t, n);
      break;
    case 1:
      if (!K && (fs(n, t), r = n.stateNode, typeof r.componentWillUnmount == `function`)) {
        try {
          r.props = n.memoizedProps;
          r.state = n.memoizedState;
          r.componentWillUnmount();
        } catch (e) {
          N(n, t, e);
        }
      }
      Cs(e, t, n);
      break;
    case 21:
      Cs(e, t, n);
      break;
    case 22:
      if (n.mode & 1) {
        K = (r = K) || n.memoizedState !== null;
        Cs(e, t, n);
        K = r;
      } else {
        Cs(e, t, n);
      }
      break;
    default:
      Cs(e, t, n);
  }
}
function Ts(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    if (n === null) {
      n = e.stateNode = new Nf();
    }
    t.forEach(function (t) {
      var r = cc.bind(null, e, t);
      if (!n.has(t)) {
        n.add(t);
        t.then(r, r);
      }
    });
  }
}
function Es(e, t) {
  var n = t.deletions;
  if (n !== null) {
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var a = e;
        var o = t;
        var s = o;
        e: while (s !== null) {
          switch (s.tag) {
            case 5:
              J = s.stateNode;
              Ff = false;
              break e;
            case 3:
              J = s.stateNode.containerInfo;
              Ff = true;
              break e;
            case 4:
              J = s.stateNode.containerInfo;
              Ff = true;
              break e;
          }
          s = s.return;
        }
        if (J === null) {
          throw Error(w(160));
        }
        ws(a, o, i);
        J = null;
        Ff = false;
        var c = i.alternate;
        if (c !== null) {
          c.return = null;
        }
        i.return = null;
      } catch (e) {
        N(i, t, e);
      }
    }
  }
  if (t.subtreeFlags & 12854) {
    for (t = t.child; t !== null;) {
      Ds(t, e);
      t = t.sibling;
    }
  }
}
function Ds(e, t) {
  var n = e.alternate;
  var r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      Es(t, e);
      Os(e);
      if (r & 4) {
        try {
          hs(3, e, e.return);
          gs(3, e);
        } catch (t) {
          N(e, e.return, t);
        }
        try {
          hs(5, e, e.return);
        } catch (t) {
          N(e, e.return, t);
        }
      }
      break;
    case 1:
      Es(t, e);
      Os(e);
      if (r & 512 && n !== null) {
        fs(n, n.return);
      }
      break;
    case 5:
      Es(t, e);
      Os(e);
      if (r & 512 && n !== null) {
        fs(n, n.return);
      }
      if (e.flags & 32) {
        var i = e.stateNode;
        try {
          Xn(i, ``);
        } catch (t) {
          N(e, e.return, t);
        }
      }
      if (r & 4 && (i = e.stateNode, i != null)) {
        var a = e.memoizedProps;
        var o = n === null ? a : n.memoizedProps;
        var s = e.type;
        var c = e.updateQueue;
        e.updateQueue = null;
        if (c !== null) {
          try {
            if (s === `input` && a.type === `radio` && a.name != null) {
              zn(i, a);
            }
            er(s, o);
            var l = er(s, a);
            for (o = 0; o < c.length; o += 2) {
              var u = c[o];
              var d = c[o + 1];
              if (u === `style`) {
                Qn(i, d);
              } else if (u === `dangerouslySetInnerHTML`) {
                gl(i, d);
              } else if (u === `children`) {
                Xn(i, d);
              } else {
                wn(i, u, d, l);
              }
            }
            switch (s) {
              case `input`:
                Bn(i, a);
                break;
              case `textarea`:
                Kn(i, a);
                break;
              case `select`:
                var f = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!a.multiple;
                var p = a.value;
                if (p == null) {
                  if (f !== !!a.multiple) {
                    if (a.defaultValue == null) {
                      Un(i, !!a.multiple, a.multiple ? [] : ``, false);
                    } else {
                      Un(i, !!a.multiple, a.defaultValue, true);
                    }
                  }
                } else {
                  Un(i, !!a.multiple, p, false);
                }
            }
            i[Od] = a;
          } catch (t) {
            N(e, e.return, t);
          }
        }
      }
      break;
    case 6:
      Es(t, e);
      Os(e);
      if (r & 4) {
        if (e.stateNode === null) {
          throw Error(w(162));
        }
        i = e.stateNode;
        a = e.memoizedProps;
        try {
          i.nodeValue = a;
        } catch (t) {
          N(e, e.return, t);
        }
      }
      break;
    case 3:
      Es(t, e);
      Os(e);
      if (r & 4 && n !== null && n.memoizedState.isDehydrated) {
        try {
          zr(t.containerInfo);
        } catch (t) {
          N(e, e.return, t);
        }
      }
      break;
    case 4:
      Es(t, e);
      Os(e);
      break;
    case 13:
      Es(t, e);
      Os(e);
      i = e.child;
      if (i.flags & 8192) {
        a = i.memoizedState !== null;
        i.stateNode.isHidden = a;
        if (!!a && (i.alternate === null || i.alternate.memoizedState === null)) {
          Jf = I();
        }
      }
      if (r & 4) {
        Ts(e);
      }
      break;
    case 22:
      u = n !== null && n.memoizedState !== null;
      if (e.mode & 1) {
        K = (l = K) || u;
        Es(t, e);
        K = l;
      } else {
        Es(t, e);
      }
      Os(e);
      if (r & 8192) {
        l = e.memoizedState !== null;
        if ((e.stateNode.isHidden = l) && !u && e.mode & 1) {
          q = e;
          u = e.child;
          while (u !== null) {
            for (d = q = u; q !== null;) {
              f = q;
              p = f.child;
              switch (f.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  hs(4, f, f.return);
                  break;
                case 1:
                  fs(f, f.return);
                  var m = f.stateNode;
                  if (typeof m.componentWillUnmount == `function`) {
                    r = f;
                    n = f.return;
                    try {
                      t = r;
                      m.props = t.memoizedProps;
                      m.state = t.memoizedState;
                      m.componentWillUnmount();
                    } catch (e) {
                      N(r, n, e);
                    }
                  }
                  break;
                case 5:
                  fs(f, f.return);
                  break;
                case 22:
                  if (f.memoizedState !== null) {
                    Ms(d);
                    continue;
                  }
              }
              if (p === null) {
                Ms(d);
              } else {
                p.return = f;
                q = p;
              }
            }
            u = u.sibling;
          }
        }
        u = null;
        d = e;
        e: while (true) {
          if (d.tag === 5) {
            if (u === null) {
              u = d;
              try {
                i = d.stateNode;
                if (l) {
                  a = i.style;
                  if (typeof a.setProperty == `function`) {
                    a.setProperty(`display`, `none`, `important`);
                  } else {
                    a.display = `none`;
                  }
                } else {
                  s = d.stateNode;
                  c = d.memoizedProps.style;
                  o = c != null && c.hasOwnProperty(`display`) ? c.display : null;
                  s.style.display = Zn(`display`, o);
                }
              } catch (t) {
                N(e, e.return, t);
              }
            }
          } else if (d.tag === 6) {
            if (u === null) {
              try {
                d.stateNode.nodeValue = l ? `` : d.memoizedProps;
              } catch (t) {
                N(e, e.return, t);
              }
            }
          } else if ((d.tag !== 22 && d.tag !== 23 || d.memoizedState === null || d === e) && d.child !== null) {
            d.child.return = d;
            d = d.child;
            continue;
          }
          if (d === e) {
            break e;
          }
          while (d.sibling === null) {
            if (d.return === null || d.return === e) {
              break e;
            }
            if (u === d) {
              u = null;
            }
            d = d.return;
          }
          if (u === d) {
            u = null;
          }
          d.sibling.return = d.return;
          d = d.sibling;
        }
      }
      break;
    case 19:
      Es(t, e);
      Os(e);
      if (r & 4) {
        Ts(e);
      }
      break;
    case 21:
      break;
    default:
      Es(t, e);
      Os(e);
  }
}
function Os(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null;) {
          if (ys(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(w(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          if (r.flags & 32) {
            Xn(i, ``);
            r.flags &= -33;
          }
          Ss(e, bs(e), i);
          break;
        case 3:
        case 4:
          var a = r.stateNode.containerInfo;
          xs(e, bs(e), a);
          break;
        default:
          throw Error(w(161));
      }
    } catch (t) {
      N(e, e.return, t);
    }
    e.flags &= -3;
  }
  if (t & 4096) {
    e.flags &= -4097;
  }
}
function ks(e, t, n) {
  q = e;
  As(e, t, n);
}
function As(e, t, n) {
  var r = (e.mode & 1) != 0;
  for (; q !== null;) {
    var i = q;
    var a = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || Mf;
      if (!o) {
        var s = i.alternate;
        var c = s !== null && s.memoizedState !== null || K;
        s = Mf;
        var l = K;
        Mf = o;
        if ((K = c) && !l) {
          for (q = i; q !== null;) {
            o = q;
            c = o.child;
            if (o.tag === 22 && o.memoizedState !== null || c === null) {
              Ns(i);
            } else {
              c.return = o;
              q = c;
            }
          }
        }
        while (a !== null) {
          q = a;
          As(a, t, n);
          a = a.sibling;
        }
        q = i;
        Mf = s;
        K = l;
      }
      js(e, t, n);
    } else if (i.subtreeFlags & 8772 && a !== null) {
      a.return = i;
      q = a;
    } else {
      js(e, t, n);
    }
  }
}
function js(e) {
  while (q !== null) {
    var t = q;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772) {
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              if (!K) {
                gs(5, t);
              }
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !K) {
                if (n === null) {
                  r.componentDidMount();
                } else {
                  var i = t.elementType === t.type ? n.memoizedProps : _a(t.type, n.memoizedProps);
                  r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
                }
              }
              var a = t.updateQueue;
              if (a !== null) {
                Na(t, a, r);
              }
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                n = null;
                if (t.child !== null) {
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                }
                Na(t, o, n);
              }
              break;
            case 5:
              var s = t.stateNode;
              if (n === null && t.flags & 4) {
                n = s;
                var c = t.memoizedProps;
                switch (t.type) {
                  case `button`:
                  case `input`:
                  case `select`:
                  case `textarea`:
                    if (c.autoFocus) {
                      n.focus();
                    }
                    break;
                  case `img`:
                    if (c.src) {
                      n.src = c.src;
                    }
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var l = t.alternate;
                if (l !== null) {
                  var u = l.memoizedState;
                  if (u !== null) {
                    var d = u.dehydrated;
                    if (d !== null) {
                      zr(d);
                    }
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(w(163));
          }
        }
        if (!K) {
          if (t.flags & 512) {
            _s(t);
          }
        }
      } catch (e) {
        N(t, t.return, e);
      }
    }
    if (t === e) {
      q = null;
      break;
    }
    n = t.sibling;
    if (n !== null) {
      n.return = t.return;
      q = n;
      break;
    }
    q = t.return;
  }
}
function Ms(e) {
  while (q !== null) {
    var t = q;
    if (t === e) {
      q = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      n.return = t.return;
      q = n;
      break;
    }
    q = t.return;
  }
}
function Ns(e) {
  while (q !== null) {
    var t = q;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            gs(4, t);
          } catch (e) {
            N(t, n, e);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == `function`) {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (e) {
              N(t, i, e);
            }
          }
          var a = t.return;
          try {
            _s(t);
          } catch (e) {
            N(t, a, e);
          }
          break;
        case 5:
          var o = t.return;
          try {
            _s(t);
          } catch (e) {
            N(t, o, e);
          }
      }
    } catch (e) {
      N(t, t.return, e);
    }
    if (t === e) {
      q = null;
      break;
    }
    var s = t.sibling;
    if (s !== null) {
      s.return = t.return;
      q = s;
      break;
    }
    q = t.return;
  }
}
function M() {
  if (Y & 6) {
    return I();
  } else if (ap === -1) {
    return ap = I();
  } else {
    return ap;
  }
}
function Ps(e) {
  if (e.mode & 1) {
    if (Y & 2 && Q !== 0) {
      return Q & -Q;
    } else if (Qd.transition === null) {
      e = L;
      if (e === 0) {
        e = r.event;
        e = e === undefined ? 16 : Wr(e.type);
        return e;
      } else {
        return e;
      }
    } else {
      if (op === 0) {
        op = Tr();
      }
      return op;
    }
  } else {
    return 1;
  }
}
function Fs(e, t, n, r) {
  if (rp > 50) {
    rp = 0;
    ip = null;
    throw Error(w(185));
  }
  Dr(e, n, r);
  if (!(Y & 2) || e !== X) {
    if (e === X) {
      if (!(Y & 2)) {
        Wf |= n;
      }
      if ($ === 4) {
        Vs(e, Q);
      }
    }
    Is(e, r);
    if (n === 1 && Y === 0 && !(t.mode & 1)) {
      Yf = I() + 500;
      if (Rd) {
        ra();
      }
    }
  }
}
function Is(e, t) {
  var n = e.callbackNode;
  Cr(e, t);
  var r = xr(e, e === X ? Q : 0);
  if (r === 0) {
    if (n !== null) {
      Nl(n);
    }
    e.callbackNode = null;
    e.callbackPriority = 0;
  } else {
    t = r & -r;
    if (e.callbackPriority !== t) {
      if (n != null) {
        Nl(n);
      }
      if (t === 1) {
        if (e.tag === 0) {
          na(Hs.bind(null, e));
        } else {
          ta(Hs.bind(null, e));
        }
        Td(function () {
          if (!(Y & 6)) {
            ra();
          }
        });
        n = null;
      } else {
        switch (Ar(r)) {
          case 1:
            n = Ll;
            break;
          case 4:
            n = Rl;
            break;
          case 16:
            n = zl;
            break;
          case 536870912:
            n = Vl;
            break;
          default:
            n = zl;
        }
        n = lc(n, Ls.bind(null, e));
      }
      e.callbackPriority = t;
      e.callbackNode = n;
    }
  }
}
function Ls(e, t) {
  ap = -1;
  op = 0;
  if (Y & 6) {
    throw Error(w(327));
  }
  var n = e.callbackNode;
  if (rc() && e.callbackNode !== n) {
    return null;
  }
  var r = xr(e, e === X ? Q : 0);
  if (r === 0) {
    return null;
  }
  if (r & 30 || (r & e.expiredLanes) !== 0 || t) {
    t = Xs(e, r);
  } else {
    t = r;
    var i = Y;
    Y |= 2;
    var a = Js();
    if (X !== e || Q !== t) {
      Xf = null;
      Yf = I() + 500;
      Ks(e, t);
    }
    do {
      try {
        Qs();
        break;
      } catch (t) {
        qs(e, t);
      }
    } while (1);
    va();
    Lf.current = a;
    Y = i;
    if (Z === null) {
      X = null;
      Q = 0;
      t = $;
    } else {
      t = 0;
    }
  }
  if (t !== 0) {
    if (t === 2) {
      i = wr(e);
      if (i !== 0) {
        r = i;
        t = Rs(e, i);
      }
    }
    if (t === 1) {
      n = Hf;
      Ks(e, 0);
      Vs(e, r);
      Is(e, I());
      throw n;
    }
    if (t === 6) {
      Vs(e, r);
    } else {
      i = e.current.alternate;
      if (!(r & 30) && !Bs(i) && (t = Xs(e, r), t === 2 && (a = wr(e), a !== 0 && (r = a, t = Rs(e, a))), t === 1)) {
        n = Hf;
        Ks(e, 0);
        Vs(e, r);
        Is(e, I());
        throw n;
      }
      e.finishedWork = i;
      e.finishedLanes = r;
      switch (t) {
        case 0:
        case 1:
          throw Error(w(345));
        case 2:
          tc(e, qf, Xf);
          break;
        case 3:
          Vs(e, r);
          if ((r & 130023424) === r && (t = Jf + 500 - I(), t > 10)) {
            if (xr(e, 0) !== 0) {
              break;
            }
            i = e.suspendedLanes;
            if ((i & r) !== r) {
              M();
              e.pingedLanes |= e.suspendedLanes & i;
              break;
            }
            e.timeoutHandle = Sd(tc.bind(null, e, qf, Xf), t);
            break;
          }
          tc(e, qf, Xf);
          break;
        case 4:
          Vs(e, r);
          if ((r & 4194240) === r) {
            break;
          }
          t = e.eventTimes;
          i = -1;
          while (r > 0) {
            var o = 31 - Wl(r);
            a = 1 << o;
            o = t[o];
            if (o > i) {
              i = o;
            }
            r &= ~a;
          }
          r = i;
          r = I() - r;
          r = (r < 120 ? 120 : r < 480 ? 480 : r < 1080 ? 1080 : r < 1920 ? 1920 : r < 3000 ? 3000 : r < 4320 ? 4320 : If(r / 1960) * 1960) - r;
          if (r > 10) {
            e.timeoutHandle = Sd(tc.bind(null, e, qf, Xf), r);
            break;
          }
          tc(e, qf, Xf);
          break;
        case 5:
          tc(e, qf, Xf);
          break;
        default:
          throw Error(w(329));
      }
    }
  }
  Is(e, I());
  if (e.callbackNode === n) {
    return Ls.bind(null, e);
  } else {
    return null;
  }
}
function Rs(e, t) {
  var n = Kf;
  if (e.current.memoizedState.isDehydrated) {
    Ks(e, t).flags |= 256;
  }
  e = Xs(e, t);
  if (e !== 2) {
    t = qf;
    qf = n;
    if (t !== null) {
      zs(t);
    }
  }
  return e;
}
function zs(e) {
  if (qf === null) {
    qf = e;
  } else {
    qf.push.apply(qf, e);
  }
}
function Bs(e) {
  var t = e;
  for (;;) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && (n = n.stores, n !== null)) {
        for (var r = 0; r < n.length; r++) {
          var i = n[r];
          var a = i.getSnapshot;
          i = i.value;
          try {
            if (!Qu(a(), i)) {
              return false;
            }
          } catch {
            return false;
          }
        }
      }
    }
    n = t.child;
    if (t.subtreeFlags & 16384 && n !== null) {
      n.return = t;
      t = n;
    } else {
      if (t === e) {
        break;
      }
      while (t.sibling === null) {
        if (t.return === null || t.return === e) {
          return true;
        }
        t = t.return;
      }
      t.sibling.return = t.return;
      t = t.sibling;
    }
  }
  return true;
}
function Vs(e, t) {
  t &= ~Gf;
  t &= ~Wf;
  e.suspendedLanes |= t;
  e.pingedLanes &= ~t;
  e = e.expirationTimes;
  while (t > 0) {
    var n = 31 - Wl(t);
    var r = 1 << n;
    e[n] = -1;
    t &= ~r;
  }
}
function Hs(e) {
  if (Y & 6) {
    throw Error(w(327));
  }
  rc();
  var t = xr(e, 0);
  if (!(t & 1)) {
    Is(e, I());
    return null;
  }
  var n = Xs(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = wr(e);
    if (r !== 0) {
      t = r;
      n = Rs(e, r);
    }
  }
  if (n === 1) {
    n = Hf;
    Ks(e, 0);
    Vs(e, t);
    Is(e, I());
    throw n;
  }
  if (n === 6) {
    throw Error(w(345));
  }
  e.finishedWork = e.current.alternate;
  e.finishedLanes = t;
  tc(e, qf, Xf);
  Is(e, I());
  return null;
}
function Us(e, t) {
  var n = Y;
  Y |= 1;
  try {
    return e(t);
  } finally {
    Y = n;
    if (Y === 0) {
      Yf = I() + 500;
      if (Rd) {
        ra();
      }
    }
  }
}
function Ws(e) {
  if (tp !== null && tp.tag === 0 && !(Y & 6)) {
    rc();
  }
  var t = Y;
  Y |= 1;
  var n = zf.transition;
  var r = L;
  try {
    zf.transition = null;
    L = 1;
    if (e) {
      return e();
    }
  } finally {
    L = r;
    zf.transition = n;
    Y = t;
    if (!(Y & 6)) {
      ra();
    }
  }
}
function Gs() {
  Bf = Vf.current;
  D(Vf);
}
function Ks(e, t) {
  e.finishedWork = null;
  e.finishedLanes = 0;
  var n = e.timeoutHandle;
  if (n !== -1) {
    e.timeoutHandle = -1;
    Cd(n);
  }
  if (Z !== null) {
    for (n = Z.return; n !== null;) {
      var r = n;
      sa(r);
      switch (r.tag) {
        case 1:
          r = r.type.childContextTypes;
          if (r != null) {
            Xi();
          }
          break;
        case 3:
          Ga();
          D(z);
          D(R);
          Ya();
          break;
        case 5:
          qa(r);
          break;
        case 4:
          Ga();
          break;
        case 13:
          D(V);
          break;
        case 19:
          D(V);
          break;
        case 10:
          ya(r.type._context);
          break;
        case 22:
        case 23:
          Gs();
      }
      n = n.return;
    }
  }
  X = e;
  Z = e = mc(e.current, null);
  Q = Bf = t;
  $ = 0;
  Hf = null;
  Gf = Wf = Uf = 0;
  qf = Kf = null;
  if (rf !== null) {
    for (t = 0; t < rf.length; t++) {
      n = rf[t];
      r = n.interleaved;
      if (r !== null) {
        n.interleaved = null;
        var i = r.next;
        var a = n.pending;
        if (a !== null) {
          var o = a.next;
          a.next = i;
          r.next = o;
        }
        n.pending = r;
      }
    }
    rf = null;
  }
  return e;
}
function qs(e, t) {
  do {
    var n = Z;
    try {
      va();
      hf.current = Sf;
      if (vf) {
        for (var r = H.memoizedState; r !== null;) {
          var i = r.queue;
          if (i !== null) {
            i.pending = null;
          }
          r = r.next;
        }
        vf = false;
      }
      _f = 0;
      W = U = H = null;
      yf = false;
      bf = 0;
      Rf.current = null;
      if (n === null || n.return === null) {
        $ = 1;
        Hf = t;
        Z = null;
        break;
      }
      e: {
        var a = e;
        var o = n.return;
        var s = n;
        var c = t;
        t = Q;
        s.flags |= 32768;
        if (typeof c == `object` && c && typeof c.then == `function`) {
          var l = c;
          var u = s;
          var d = u.tag;
          if (!(u.mode & 1) && (d === 0 || d === 11 || d === 15)) {
            var f = u.alternate;
            if (f) {
              u.updateQueue = f.updateQueue;
              u.memoizedState = f.memoizedState;
              u.lanes = f.lanes;
            } else {
              u.updateQueue = null;
              u.memoizedState = null;
            }
          }
          var p = Bo(o);
          if (p !== null) {
            p.flags &= -257;
            Vo(p, o, s, a, t);
            if (p.mode & 1) {
              zo(a, l, t);
            }
            t = p;
            c = l;
            var m = t.updateQueue;
            if (m === null) {
              var h = new Set();
              h.add(c);
              t.updateQueue = h;
            } else {
              m.add(c);
            }
            break e;
          }
          if (!(t & 1)) {
            zo(a, l, t);
            Ys();
            break e;
          }
          c = Error(w(426));
        } else if (B && s.mode & 1) {
          var g = Bo(o);
          if (g !== null) {
            if (!(g.flags & 65536)) {
              g.flags |= 256;
            }
            Vo(g, o, s, a, t);
            ga(Po(c, s));
            break e;
          }
        }
        a = c = Po(c, s);
        if ($ !== 4) {
          $ = 2;
        }
        if (Kf === null) {
          Kf = [a];
        } else {
          Kf.push(a);
        }
        a = o;
        do {
          switch (a.tag) {
            case 3:
              a.flags |= 65536;
              t &= -t;
              a.lanes |= t;
              var _ = Lo(a, c, t);
              ja(a, _);
              break e;
            case 1:
              s = c;
              var v = a.type;
              var y = a.stateNode;
              if (!(a.flags & 128) && (typeof v.getDerivedStateFromError == `function` || y !== null && typeof y.componentDidCatch == `function` && ($f === null || !$f.has(y)))) {
                a.flags |= 65536;
                t &= -t;
                a.lanes |= t;
                var b = Ro(a, s, t);
                ja(a, b);
                break e;
              }
          }
          a = a.return;
        } while (a !== null);
      }
      ec(n);
    } catch (e) {
      t = e;
      if (Z === n && n !== null) {
        Z = n = n.return;
      }
      continue;
    }
    break;
  } while (1);
}
function Js() {
  var e = Lf.current;
  Lf.current = Sf;
  if (e === null) {
    return Sf;
  } else {
    return e;
  }
}
function Ys() {
  if ($ === 0 || $ === 3 || $ === 2) {
    $ = 4;
  }
  if (X !== null && (!!(Uf & 268435455) || !!(Wf & 268435455))) {
    Vs(X, Q);
  }
}
function Xs(e, t) {
  var n = Y;
  Y |= 2;
  var r = Js();
  if (X !== e || Q !== t) {
    Xf = null;
    Ks(e, t);
  }
  do {
    try {
      Zs();
      break;
    } catch (t) {
      qs(e, t);
    }
  } while (1);
  va();
  Y = n;
  Lf.current = r;
  if (Z !== null) {
    throw Error(w(261));
  }
  X = null;
  Q = 0;
  return $;
}
function Zs() {
  while (Z !== null) {
    $s(Z);
  }
}
function Qs() {
  while (Z !== null && !Pl()) {
    $s(Z);
  }
}
function $s(e) {
  var t = sp(e.alternate, e, Bf);
  e.memoizedProps = e.pendingProps;
  if (t === null) {
    ec(e);
  } else {
    Z = t;
  }
  Rf.current = null;
}
function ec(e) {
  var t = e;
  do {
    var n = t.alternate;
    e = t.return;
    if (t.flags & 32768) {
      n = ds(n, t);
      if (n !== null) {
        n.flags &= 32767;
        Z = n;
        return;
      }
      if (e === null) {
        $ = 6;
        Z = null;
        return;
      }
      e.flags |= 32768;
      e.subtreeFlags = 0;
      e.deletions = null;
    } else {
      n = us(n, t, Bf);
      if (n !== null) {
        Z = n;
        return;
      }
    }
    t = t.sibling;
    if (t !== null) {
      Z = t;
      return;
    }
    Z = t = e;
  } while (t !== null);
  if ($ === 0) {
    $ = 5;
  }
}
function tc(e, t, n) {
  var r = L;
  var i = zf.transition;
  try {
    zf.transition = null;
    L = 1;
    nc(e, t, n, r);
  } finally {
    zf.transition = i;
    L = r;
  }
  return null;
}
function nc(e, t, n, r) {
  do {
    rc();
  } while (tp !== null);
  if (Y & 6) {
    throw Error(w(327));
  }
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) {
    return null;
  }
  e.finishedWork = null;
  e.finishedLanes = 0;
  if (n === e.current) {
    throw Error(w(177));
  }
  e.callbackNode = null;
  e.callbackPriority = 0;
  var a = n.lanes | n.childLanes;
  Or(e, a);
  if (e === X) {
    Z = X = null;
    Q = 0;
  }
  if ((!!(n.subtreeFlags & 2064) || !!(n.flags & 2064)) && !ep) {
    ep = true;
    lc(zl, function () {
      rc();
      return null;
    });
  }
  a = (n.flags & 15990) != 0;
  if (n.subtreeFlags & 15990 || a) {
    a = zf.transition;
    zf.transition = null;
    var o = L;
    L = 1;
    var s = Y;
    Y |= 4;
    Rf.current = null;
    ms(e, n);
    Ds(n, e);
    bi(xd);
    uu = !!bd;
    xd = bd = null;
    e.current = n;
    ks(n, e, i);
    Fl();
    Y = s;
    L = o;
    zf.transition = a;
  } else {
    e.current = n;
  }
  if (ep) {
    ep = false;
    tp = e;
    np = i;
  }
  a = e.pendingLanes;
  if (a === 0) {
    $f = null;
  }
  vr(n.stateNode, r);
  Is(e, I());
  if (t !== null) {
    r = e.onRecoverableError;
    n = 0;
    for (; n < t.length; n++) {
      i = t[n];
      r(i.value, {
        componentStack: i.stack,
        digest: i.digest
      });
    }
  }
  if (Zf) {
    Zf = false;
    e = Qf;
    Qf = null;
    throw e;
  }
  if (np & 1 && e.tag !== 0) {
    rc();
  }
  a = e.pendingLanes;
  if (a & 1) {
    if (e === ip) {
      rp++;
    } else {
      rp = 0;
      ip = e;
    }
  } else {
    rp = 0;
  }
  ra();
  return null;
}
function rc() {
  if (tp !== null) {
    var e = Ar(np);
    var t = zf.transition;
    var n = L;
    try {
      zf.transition = null;
      L = e < 16 ? 16 : e;
      if (tp === null) {
        var r = false;
      } else {
        e = tp;
        tp = null;
        np = 0;
        if (Y & 6) {
          throw Error(w(331));
        }
        var i = Y;
        Y |= 4;
        q = e.current;
        while (q !== null) {
          var a = q;
          var o = a.child;
          if (q.flags & 16) {
            var s = a.deletions;
            if (s !== null) {
              for (var c = 0; c < s.length; c++) {
                var l = s[c];
                for (q = l; q !== null;) {
                  var u = q;
                  switch (u.tag) {
                    case 0:
                    case 11:
                    case 15:
                      hs(8, u, a);
                  }
                  var d = u.child;
                  if (d !== null) {
                    d.return = u;
                    q = d;
                  } else {
                    while (q !== null) {
                      u = q;
                      var f = u.sibling;
                      var p = u.return;
                      vs(u);
                      if (u === l) {
                        q = null;
                        break;
                      }
                      if (f !== null) {
                        f.return = p;
                        q = f;
                        break;
                      }
                      q = p;
                    }
                  }
                }
              }
              var m = a.alternate;
              if (m !== null) {
                var h = m.child;
                if (h !== null) {
                  m.child = null;
                  do {
                    var g = h.sibling;
                    h.sibling = null;
                    h = g;
                  } while (h !== null);
                }
              }
              q = a;
            }
          }
          if (a.subtreeFlags & 2064 && o !== null) {
            o.return = a;
            q = o;
          } else {
            e: while (q !== null) {
              a = q;
              if (a.flags & 2048) {
                switch (a.tag) {
                  case 0:
                  case 11:
                  case 15:
                    hs(9, a, a.return);
                }
              }
              var _ = a.sibling;
              if (_ !== null) {
                _.return = a.return;
                q = _;
                break e;
              }
              q = a.return;
            }
          }
        }
        var v = e.current;
        for (q = v; q !== null;) {
          o = q;
          var y = o.child;
          if (o.subtreeFlags & 2064 && y !== null) {
            y.return = o;
            q = y;
          } else {
            e: for (o = v; q !== null;) {
              s = q;
              if (s.flags & 2048) {
                try {
                  switch (s.tag) {
                    case 0:
                    case 11:
                    case 15:
                      gs(9, s);
                  }
                } catch (e) {
                  N(s, s.return, e);
                }
              }
              if (s === o) {
                q = null;
                break e;
              }
              var b = s.sibling;
              if (b !== null) {
                b.return = s.return;
                q = b;
                break e;
              }
              q = s.return;
            }
          }
        }
        Y = i;
        ra();
        if (Ul && typeof Ul.onPostCommitFiberRoot == `function`) {
          try {
            Ul.onPostCommitFiberRoot(Hl, e);
          } catch {}
        }
        r = true;
      }
      return r;
    } finally {
      L = n;
      zf.transition = t;
    }
  }
  return false;
}
function ic(e, t, n) {
  t = Po(n, t);
  t = Lo(e, t, 1);
  e = ka(e, t, 1);
  t = M();
  if (e !== null) {
    Dr(e, 1, t);
    Is(e, t);
  }
}
function N(e, t, n) {
  if (e.tag === 3) {
    ic(e, e, n);
  } else {
    while (t !== null) {
      if (t.tag === 3) {
        ic(t, e, n);
        break;
      }
      if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == `function` || typeof r.componentDidCatch == `function` && ($f === null || !$f.has(r))) {
          e = Po(n, e);
          e = Ro(t, e, 1);
          t = ka(t, e, 1);
          e = M();
          if (t !== null) {
            Dr(t, 1, e);
            Is(t, e);
          }
          break;
        }
      }
      t = t.return;
    }
  }
}
function ac(e, t, n) {
  var r = e.pingCache;
  if (r !== null) {
    r.delete(t);
  }
  t = M();
  e.pingedLanes |= e.suspendedLanes & n;
  if (X === e && (Q & n) === n) {
    if ($ === 4 || $ === 3 && (Q & 130023424) === Q && I() - Jf < 500) {
      Ks(e, 0);
    } else {
      Gf |= n;
    }
  }
  Is(e, t);
}
function oc(e, t) {
  if (t === 0) {
    if (e.mode & 1) {
      t = Jl;
      Jl <<= 1;
      if (!(Jl & 130023424)) {
        Jl = 4194304;
      }
    } else {
      t = 1;
    }
  }
  var n = M();
  e = Ta(e, t);
  if (e !== null) {
    Dr(e, t, n);
    Is(e, n);
  }
}
function sc(e) {
  var t = e.memoizedState;
  var n = 0;
  if (t !== null) {
    n = t.retryLane;
  }
  oc(e, n);
}
function cc(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode;
      var i = e.memoizedState;
      if (i !== null) {
        n = i.retryLane;
      }
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(w(314));
  }
  if (r !== null) {
    r.delete(t);
  }
  oc(e, n);
}
function lc(e, t) {
  return Ml(e, t);
}
function uc(e, t, n, r) {
  this.tag = e;
  this.key = n;
  this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
  this.index = 0;
  this.ref = null;
  this.pendingProps = t;
  this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
  this.mode = r;
  this.subtreeFlags = this.flags = 0;
  this.deletions = null;
  this.childLanes = this.lanes = 0;
  this.alternate = null;
}
function dc(e, t, n, r) {
  return new uc(e, t, n, r);
}
function fc(e) {
  e = e.prototype;
  return !!e && !!e.isReactComponent;
}
function pc(e) {
  if (typeof e == `function`) {
    return +!!fc(e);
  }
  if (e != null) {
    e = e.$$typeof;
    if (e === al) {
      return 11;
    }
    if (e === cl) {
      return 14;
    }
  }
  return 2;
}
function mc(e, t) {
  var n = e.alternate;
  if (n === null) {
    n = dc(e.tag, t, e.key, e.mode);
    n.elementType = e.elementType;
    n.type = e.type;
    n.stateNode = e.stateNode;
    n.alternate = e;
    e.alternate = n;
  } else {
    n.pendingProps = t;
    n.type = e.type;
    n.flags = 0;
    n.subtreeFlags = 0;
    n.deletions = null;
  }
  n.flags = e.flags & 14680064;
  n.childLanes = e.childLanes;
  n.lanes = e.lanes;
  n.child = e.child;
  n.memoizedProps = e.memoizedProps;
  n.memoizedState = e.memoizedState;
  n.updateQueue = e.updateQueue;
  t = e.dependencies;
  n.dependencies = t === null ? null : {
    lanes: t.lanes,
    firstContext: t.firstContext
  };
  n.sibling = e.sibling;
  n.index = e.index;
  n.ref = e.ref;
  return n;
}
function hc(e, t, n, r, i, a) {
  var o = 2;
  r = e;
  if (typeof e == `function`) {
    if (fc(e)) {
      o = 1;
    }
  } else if (typeof e == `string`) {
    o = 5;
  } else {
    e: switch (e) {
      case el:
        return gc(n.children, i, a, t);
      case tl:
        o = 8;
        i |= 8;
        break;
      case nl:
        e = dc(12, n, t, i | 2);
        e.elementType = nl;
        e.lanes = a;
        return e;
      case ol:
        e = dc(13, n, t, i);
        e.elementType = ol;
        e.lanes = a;
        return e;
      case sl:
        e = dc(19, n, t, i);
        e.elementType = sl;
        e.lanes = a;
        return e;
      case ul:
        return _c(n, i, a, t);
      default:
        if (typeof e == `object` && e) {
          switch (e.$$typeof) {
            case rl:
              o = 10;
              break e;
            case il:
              o = 9;
              break e;
            case al:
              o = 11;
              break e;
            case cl:
              o = 14;
              break e;
            case ll:
              o = 16;
              r = null;
              break e;
          }
        }
        throw Error(w(130, e == null ? e : typeof e, ``));
    }
  }
  t = dc(o, n, t, i);
  t.elementType = e;
  t.type = r;
  t.lanes = a;
  return t;
}
function gc(e, t, n, r) {
  e = dc(7, e, r, t);
  e.lanes = n;
  return e;
}
function _c(e, t, n, r) {
  e = dc(22, e, r, t);
  e.elementType = ul;
  e.lanes = n;
  e.stateNode = {
    isHidden: false
  };
  return e;
}
function vc(e, t, n) {
  e = dc(6, e, null, t);
  e.lanes = n;
  return e;
}
function yc(e, t, n) {
  t = dc(4, e.children === null ? [] : e.children, e.key, t);
  t.lanes = n;
  t.stateNode = {
    containerInfo: e.containerInfo,
    pendingChildren: null,
    implementation: e.implementation
  };
  return t;
}
function bc(e, t, n, r, i) {
  this.tag = t;
  this.containerInfo = e;
  this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
  this.timeoutHandle = -1;
  this.callbackNode = this.pendingContext = this.context = null;
  this.callbackPriority = 0;
  this.eventTimes = Er(0);
  this.expirationTimes = Er(-1);
  this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
  this.entanglements = Er(0);
  this.identifierPrefix = r;
  this.onRecoverableError = i;
  this.mutableSourceEagerHydrationData = null;
}
function xc(e, t, n, r, i, a, o, s, c) {
  e = new bc(e, t, n, s, c);
  if (t === 1) {
    t = 1;
    if (a === true) {
      t |= 8;
    }
  } else {
    t = 0;
  }
  a = dc(3, null, null, t);
  e.current = a;
  a.stateNode = e;
  a.memoizedState = {
    element: r,
    isDehydrated: n,
    cache: null,
    transitions: null,
    pendingSuspenseBoundaries: null
  };
  Ea(a);
  return e;
}
function Sc(e, t, n, r = null) {
  return {
    $$typeof: $c,
    key: r == null ? null : `${r}`,
    children: e,
    containerInfo: t,
    implementation: n
  };
}
function Cc(e) {
  if (!e) {
    return Fd;
  }
  e = e._reactInternals;
  e: {
    if (fr(e) !== e || e.tag !== 1) {
      throw Error(w(170));
    }
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Yi(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(w(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Yi(n)) {
      return Qi(e, n, t);
    }
  }
  return t;
}
function wc(e, t, n, r, i, a, o, s, c) {
  e = xc(n, r, true, e, i, a, o, s, c);
  e.context = Cc(null);
  n = e.current;
  r = M();
  i = Ps(n);
  a = Oa(r, i);
  a.callback = t ?? null;
  ka(n, a, i);
  e.current.lanes = i;
  Dr(e, i, r);
  Is(e, r);
  return e;
}
function Tc(e, t, n, r) {
  var i = t.current;
  var a = M();
  var o = Ps(i);
  n = Cc(n);
  if (t.context === null) {
    t.context = n;
  } else {
    t.pendingContext = n;
  }
  t = Oa(a, o);
  t.payload = {
    element: e
  };
  r = r === undefined ? null : r;
  if (r !== null) {
    t.callback = r;
  }
  e = ka(i, t, o);
  if (e !== null) {
    Fs(e, i, o, a);
    Aa(e, i, o);
  }
  return o;
}
function Ec(e) {
  e = e.current;
  if (!e.child) {
    return null;
  }
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Dc(e, t) {
  e = e.memoizedState;
  if (e !== null && e.dehydrated !== null) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Oc(e, t) {
  Dc(e, t);
  if (e = e.alternate) {
    Dc(e, t);
  }
}
function kc() {
  return null;
}
function Ac(e) {
  this._internalRoot = e;
}
function jc(e) {
  this._internalRoot = e;
}
function Mc(e) {
  return !!e && (e.nodeType === 1 || e.nodeType === 9 || e.nodeType === 11);
}
function Nc(e) {
  return !!e && (e.nodeType === 1 || e.nodeType === 9 || e.nodeType === 11 || e.nodeType === 8 && e.nodeValue === ` react-mount-point-unstable `);
}
function Pc() {}
function Fc(e, t, n, r, i) {
  if (i) {
    if (typeof r == `function`) {
      var a = r;
      r = function () {
        var e = Ec(o);
        a.call(e);
      };
    }
    var o = wc(t, r, e, 0, null, false, false, ``, Pc);
    e._reactRootContainer = o;
    e[kd] = o.current;
    Oi(e.nodeType === 8 ? e.parentNode : e);
    Ws();
    return o;
  }
  while (i = e.lastChild) {
    e.removeChild(i);
  }
  if (typeof r == `function`) {
    var s = r;
    r = function () {
      var e = Ec(c);
      s.call(e);
    };
  }
  var c = xc(e, 0, false, null, null, false, false, ``, Pc);
  e._reactRootContainer = c;
  e[kd] = c.current;
  Oi(e.nodeType === 8 ? e.parentNode : e);
  Ws(function () {
    Tc(t, c, n, r);
  });
  return c;
}
function Ic(e, t, n, r, i) {
  var a = n._reactRootContainer;
  if (a) {
    var o = a;
    if (typeof i == `function`) {
      var s = i;
      i = function () {
        var e = Ec(o);
        s.call(e);
      };
    }
    Tc(t, o, e, i);
  } else {
    o = Fc(n, t, e, i, r);
  }
  return Ec(o);
}
function Lc() {
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) {
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Lc);
    } catch (e) {
      console.error(e);
    }
  }
}
var Rc;
var zc;
var Bc;
var Vc;
var Hc;
var Uc;
var Wc;
var Gc;
var Kc;
var qc;
var Jc;
var Yc;
var P;
var Xc;
var Zc;
var Qc;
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
var F;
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
var I;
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
var L;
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
var R;
var z;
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
var B;
var Zd;
var Qd;
var $d;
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
var V;
var mf;
var hf;
var gf;
var _f;
var H;
var U;
var W;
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
var G;
var Of;
var kf;
var Af;
var jf;
var Mf;
var K;
var Nf;
var q;
var Pf;
var J;
var Ff;
var If;
var Lf;
var Rf;
var zf;
var Y;
var X;
var Z;
var Q;
var Bf;
var Vf;
var $;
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
var Dp = t(() => {
  a();
  rt();
  gn();
  Rc = `default` in o ? y : o;
  zc = `default` in _t ? S : _t;
  Bc = {};
  Vc = Rc;
  Hc = zc;
  Uc = new Set();
  Wc = {};
  Gc = r !== undefined && r.document !== undefined && r.document.createElement !== undefined;
  Kc = Object.prototype.hasOwnProperty;
  qc = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
  Jc = {};
  Yc = {};
  P = {};
  `children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style`.split(` `).forEach(function (e) {
    P[e] = new T(e, 0, false, e, null, false, false);
  });
  [[`acceptCharset`, `accept-charset`], [`className`, `class`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`]].forEach(function (e) {
    var t = e[0];
    P[t] = new T(t, 1, false, e[1], null, false, false);
  });
  [`contentEditable`, `draggable`, `spellCheck`, `value`].forEach(function (e) {
    P[e] = new T(e, 2, false, e.toLowerCase(), null, false, false);
  });
  [`autoReverse`, `externalResourcesRequired`, `focusable`, `preserveAlpha`].forEach(function (e) {
    P[e] = new T(e, 2, false, e, null, false, false);
  });
  `allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope`.split(` `).forEach(function (e) {
    P[e] = new T(e, 3, false, e.toLowerCase(), null, false, false);
  });
  [`checked`, `multiple`, `muted`, `selected`].forEach(function (e) {
    P[e] = new T(e, 3, true, e, null, false, false);
  });
  [`capture`, `download`].forEach(function (e) {
    P[e] = new T(e, 4, false, e, null, false, false);
  });
  [`cols`, `rows`, `size`, `span`].forEach(function (e) {
    P[e] = new T(e, 6, false, e, null, false, false);
  });
  [`rowSpan`, `start`].forEach(function (e) {
    P[e] = new T(e, 5, false, e.toLowerCase(), null, false, false);
  });
  Xc = /[\-:]([a-z])/g;
  `accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height`.split(` `).forEach(function (e) {
    var t = e.replace(Xc, Cn);
    P[t] = new T(t, 1, false, e, null, false, false);
  });
  `xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type`.split(` `).forEach(function (e) {
    var t = e.replace(Xc, Cn);
    P[t] = new T(t, 1, false, e, `http://www.w3.org/1999/xlink`, false, false);
  });
  [`xml:base`, `xml:lang`, `xml:space`].forEach(function (e) {
    var t = e.replace(Xc, Cn);
    P[t] = new T(t, 1, false, e, `http://www.w3.org/XML/1998/namespace`, false, false);
  });
  [`tabIndex`, `crossOrigin`].forEach(function (e) {
    P[e] = new T(e, 1, false, e.toLowerCase(), null, false, false);
  });
  P.xlinkHref = new T(`xlinkHref`, 1, false, `xlink:href`, `http://www.w3.org/1999/xlink`, true, false);
  [`src`, `href`, `action`, `formAction`].forEach(function (e) {
    P[e] = new T(e, 1, false, e.toLowerCase(), null, true, true);
  });
  Zc = Vc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  Qc = Symbol.for(`react.element`);
  $c = Symbol.for(`react.portal`);
  el = Symbol.for(`react.fragment`);
  tl = Symbol.for(`react.strict_mode`);
  nl = Symbol.for(`react.profiler`);
  rl = Symbol.for(`react.provider`);
  il = Symbol.for(`react.context`);
  al = Symbol.for(`react.forward_ref`);
  ol = Symbol.for(`react.suspense`);
  sl = Symbol.for(`react.suspense_list`);
  cl = Symbol.for(`react.memo`);
  ll = Symbol.for(`react.lazy`);
  ul = Symbol.for(`react.offscreen`);
  dl = Symbol.iterator;
  F = Object.assign;
  pl = false;
  ml = Array.isArray;
  gl = function (e) {
    if (typeof MSApp < `u` && MSApp.execUnsafeLocalFunction) {
      return function (t, n, r, i) {
        MSApp.execUnsafeLocalFunction(function () {
          return e(t, n, r, i);
        });
      };
    } else {
      return e;
    }
  }(function (e, t) {
    if (e.namespaceURI !== `http://www.w3.org/2000/svg` || `innerHTML` in e) {
      e.innerHTML = t;
    } else {
      hl ||= document.createElement(`div`);
      hl.innerHTML = `<svg>${t.valueOf().toString()}</svg>`;
      t = hl.firstChild;
      while (e.firstChild) {
        e.removeChild(e.firstChild);
      }
      while (t.firstChild) {
        e.appendChild(t.firstChild);
      }
    }
  });
  _l = {
    animationIterationCount: true,
    aspectRatio: true,
    borderImageOutset: true,
    borderImageSlice: true,
    borderImageWidth: true,
    boxFlex: true,
    boxFlexGroup: true,
    boxOrdinalGroup: true,
    columnCount: true,
    columns: true,
    flex: true,
    flexGrow: true,
    flexPositive: true,
    flexShrink: true,
    flexNegative: true,
    flexOrder: true,
    gridArea: true,
    gridRow: true,
    gridRowEnd: true,
    gridRowSpan: true,
    gridRowStart: true,
    gridColumn: true,
    gridColumnEnd: true,
    gridColumnSpan: true,
    gridColumnStart: true,
    fontWeight: true,
    lineClamp: true,
    lineHeight: true,
    opacity: true,
    order: true,
    orphans: true,
    tabSize: true,
    widows: true,
    zIndex: true,
    zoom: true,
    fillOpacity: true,
    floodOpacity: true,
    stopOpacity: true,
    strokeDasharray: true,
    strokeDashoffset: true,
    strokeMiterlimit: true,
    strokeOpacity: true,
    strokeWidth: true
  };
  vl = [`Webkit`, `ms`, `Moz`, `O`];
  Object.keys(_l).forEach(function (e) {
    vl.forEach(function (t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1);
      _l[t] = _l[e];
    });
  });
  yl = F({
    menuitem: true
  }, {
    area: true,
    base: true,
    br: true,
    col: true,
    embed: true,
    hr: true,
    img: true,
    input: true,
    keygen: true,
    link: true,
    meta: true,
    param: true,
    source: true,
    track: true,
    wbr: true
  });
  bl = null;
  xl = null;
  Sl = null;
  Cl = null;
  wl = false;
  Tl = false;
  if (Gc) {
    try {
      El = {};
      Object.defineProperty(El, "passive", {
        get: function () {
          Tl = true;
        }
      });
      r.addEventListener(`test`, El, El);
      r.removeEventListener(`test`, El, El);
    } catch {
      Tl = false;
    }
  }
  Dl = false;
  Ol = null;
  kl = false;
  Al = null;
  jl = {
    onError: function (e) {
      Dl = true;
      Ol = e;
    }
  };
  Ml = Hc.unstable_scheduleCallback;
  Nl = Hc.unstable_cancelCallback;
  Pl = Hc.unstable_shouldYield;
  Fl = Hc.unstable_requestPaint;
  I = Hc.unstable_now;
  Il = Hc.unstable_getCurrentPriorityLevel;
  Ll = Hc.unstable_ImmediatePriority;
  Rl = Hc.unstable_UserBlockingPriority;
  zl = Hc.unstable_NormalPriority;
  Bl = Hc.unstable_LowPriority;
  Vl = Hc.unstable_IdlePriority;
  Hl = null;
  Ul = null;
  Wl = Math.clz32 ? Math.clz32 : yr;
  Gl = Math.log;
  Kl = Math.LN2;
  ql = 64;
  Jl = 4194304;
  L = 0;
  eu = false;
  tu = [];
  nu = null;
  ru = null;
  iu = null;
  au = new Map();
  ou = new Map();
  su = [];
  cu = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit`.split(` `);
  lu = Zc.ReactCurrentBatchConfig;
  uu = true;
  du = null;
  fu = null;
  pu = null;
  mu = null;
  vu = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  };
  yu = Yr(vu);
  bu = F({}, vu, {
    view: 0,
    detail: 0
  });
  xu = Yr(bu);
  Su = F({}, bu, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: Zr,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      if (e.relatedTarget === undefined) {
        if (e.fromElement === e.srcElement) {
          return e.toElement;
        } else {
          return e.fromElement;
        }
      } else {
        return e.relatedTarget;
      }
    },
    movementX: function (e) {
      if (`movementX` in e) {
        return e.movementX;
      } else {
        if (e !== _u) {
          if (_u && e.type === `mousemove`) {
            hu = e.screenX - _u.screenX;
            gu = e.screenY - _u.screenY;
          } else {
            gu = hu = 0;
          }
          _u = e;
        }
        return hu;
      }
    },
    movementY: function (e) {
      if (`movementY` in e) {
        return e.movementY;
      } else {
        return gu;
      }
    }
  });
  Cu = Yr(Su);
  wu = Yr(F({}, Su, {
    dataTransfer: 0
  }));
  Tu = Yr(F({}, bu, {
    relatedTarget: 0
  }));
  Eu = Yr(F({}, vu, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }));
  Du = Yr(F({}, vu, {
    clipboardData: function (e) {
      if (`clipboardData` in e) {
        return e.clipboardData;
      } else {
        return r.clipboardData;
      }
    }
  }));
  Ou = Yr(F({}, vu, {
    data: 0
  }));
  ku = {
    Esc: `Escape`,
    Spacebar: ` `,
    Left: `ArrowLeft`,
    Up: `ArrowUp`,
    Right: `ArrowRight`,
    Down: `ArrowDown`,
    Del: `Delete`,
    Win: `OS`,
    Menu: `ContextMenu`,
    Apps: `ContextMenu`,
    Scroll: `ScrollLock`,
    MozPrintableKey: `Unidentified`
  };
  Au = {
    8: `Backspace`,
    9: `Tab`,
    12: `Clear`,
    13: `Enter`,
    16: `Shift`,
    17: `Control`,
    18: `Alt`,
    19: `Pause`,
    20: `CapsLock`,
    27: `Escape`,
    32: ` `,
    33: `PageUp`,
    34: `PageDown`,
    35: `End`,
    36: `Home`,
    37: `ArrowLeft`,
    38: `ArrowUp`,
    39: `ArrowRight`,
    40: `ArrowDown`,
    45: `Insert`,
    46: `Delete`,
    112: `F1`,
    113: `F2`,
    114: `F3`,
    115: `F4`,
    116: `F5`,
    117: `F6`,
    118: `F7`,
    119: `F8`,
    120: `F9`,
    121: `F10`,
    122: `F11`,
    123: `F12`,
    144: `NumLock`,
    145: `ScrollLock`,
    224: `Meta`
  };
  ju = {
    Alt: `altKey`,
    Control: `ctrlKey`,
    Meta: `metaKey`,
    Shift: `shiftKey`
  };
  Mu = Yr(F({}, bu, {
    key: function (e) {
      if (e.key) {
        var t = ku[e.key] || e.key;
        if (t !== `Unidentified`) {
          return t;
        }
      }
      if (e.type === `keypress`) {
        e = Kr(e);
        if (e === 13) {
          return `Enter`;
        } else {
          return String.fromCharCode(e);
        }
      } else if (e.type === `keydown` || e.type === `keyup`) {
        return Au[e.keyCode] || `Unidentified`;
      } else {
        return ``;
      }
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Zr,
    charCode: function (e) {
      if (e.type === `keypress`) {
        return Kr(e);
      } else {
        return 0;
      }
    },
    keyCode: function (e) {
      if (e.type === `keydown` || e.type === `keyup`) {
        return e.keyCode;
      } else {
        return 0;
      }
    },
    which: function (e) {
      if (e.type === `keypress`) {
        return Kr(e);
      } else if (e.type === `keydown` || e.type === `keyup`) {
        return e.keyCode;
      } else {
        return 0;
      }
    }
  }));
  Nu = Yr(F({}, Su, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }));
  Pu = Yr(F({}, bu, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Zr
  }));
  Fu = Yr(F({}, vu, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }));
  Iu = Yr(F({}, Su, {
    deltaX: function (e) {
      if (`deltaX` in e) {
        return e.deltaX;
      } else if (`wheelDeltaX` in e) {
        return -e.wheelDeltaX;
      } else {
        return 0;
      }
    },
    deltaY: function (e) {
      if (`deltaY` in e) {
        return e.deltaY;
      } else if (`wheelDeltaY` in e) {
        return -e.wheelDeltaY;
      } else if (`wheelDelta` in e) {
        return -e.wheelDelta;
      } else {
        return 0;
      }
    },
    deltaZ: 0,
    deltaMode: 0
  }));
  Lu = [9, 13, 27, 32];
  Ru = Gc && `CompositionEvent` in r;
  zu = null;
  if (Gc && `documentMode` in document) {
    zu = document.documentMode;
  }
  Bu = Gc && `TextEvent` in r && !zu;
  Vu = Gc && (!Ru || zu && zu > 8 && zu <= 11);
  Hu = ` `;
  Uu = false;
  Wu = false;
  Gu = {
    color: true,
    date: true,
    datetime: true,
    "datetime-local": true,
    email: true,
    month: true,
    number: true,
    password: true,
    range: true,
    search: true,
    tel: true,
    text: true,
    time: true,
    url: true,
    week: true
  };
  Ku = null;
  qu = null;
  Ju = false;
  if (Gc) {
    if (Gc) {
      Xu = `oninput` in document;
      Xu ||= (Zu = document.createElement(`div`), Zu.setAttribute(`oninput`, `return;`), typeof Zu.oninput == `function`);
      Yu = Xu;
    } else {
      Yu = false;
    }
    Ju = Yu && (!document.documentMode || document.documentMode > 9);
  }
  Qu = typeof Object.is == `function` ? Object.is : pi;
  $u = Gc && `documentMode` in document && document.documentMode <= 11;
  ed = null;
  td = null;
  nd = null;
  rd = false;
  id = {
    animationend: Si(`Animation`, `AnimationEnd`),
    animationiteration: Si(`Animation`, `AnimationIteration`),
    animationstart: Si(`Animation`, `AnimationStart`),
    transitionend: Si(`Transition`, `TransitionEnd`)
  };
  ad = {};
  od = {};
  if (Gc) {
    od = document.createElement(`div`).style;
    if (!(`AnimationEvent` in r)) {
      delete id.animationend.animation;
      delete id.animationiteration.animation;
      delete id.animationstart.animation;
    }
    if (!(`TransitionEvent` in r)) {
      delete id.transitionend.transition;
    }
  }
  sd = Ci(`animationend`);
  cd = Ci(`animationiteration`);
  ld = Ci(`animationstart`);
  ud = Ci(`transitionend`);
  dd = new Map();
  fd = `abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
  pd = 0;
  for (; pd < fd.length; pd++) {
    md = fd[pd];
    wi(md.toLowerCase(), `on${md[0].toUpperCase() + md.slice(1)}`);
  }
  wi(sd, `onAnimationEnd`);
  wi(cd, `onAnimationIteration`);
  wi(ld, `onAnimationStart`);
  wi(`dblclick`, `onDoubleClick`);
  wi(`focusin`, `onFocus`);
  wi(`focusout`, `onBlur`);
  wi(ud, `onTransitionEnd`);
  yn(`onMouseEnter`, [`mouseout`, `mouseover`]);
  yn(`onMouseLeave`, [`mouseout`, `mouseover`]);
  yn(`onPointerEnter`, [`pointerout`, `pointerover`]);
  yn(`onPointerLeave`, [`pointerout`, `pointerover`]);
  vn(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `));
  vn(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `));
  vn(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]);
  vn(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `));
  vn(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `));
  vn(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
  hd = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `);
  gd = new Set(`cancel close invalid load scroll toggle`.split(` `).concat(hd));
  _d = `_reactListening${Math.random().toString(36).slice(2)}`;
  vd = /\r\n?/g;
  yd = /\u0000|\uFFFD/g;
  bd = null;
  xd = null;
  Sd = typeof setTimeout == `function` ? setTimeout : undefined;
  Cd = typeof clearTimeout == `function` ? clearTimeout : undefined;
  wd = typeof Promise == `function` ? Promise : undefined;
  Td = typeof queueMicrotask == `function` ? queueMicrotask : wd === undefined ? Sd : function (e) {
    return wd.resolve(null).then(e).catch(zi);
  };
  Ed = Math.random().toString(36).slice(2);
  Dd = `__reactFiber$${Ed}`;
  Od = `__reactProps$${Ed}`;
  kd = `__reactContainer$${Ed}`;
  Ad = `__reactEvents$${Ed}`;
  jd = `__reactListeners$${Ed}`;
  Md = `__reactHandles$${Ed}`;
  Nd = [];
  Pd = -1;
  Fd = {};
  R = qi(Fd);
  z = qi(false);
  Id = Fd;
  Ld = null;
  Rd = false;
  zd = false;
  Bd = [];
  Vd = 0;
  Hd = null;
  Ud = 0;
  Wd = [];
  Gd = 0;
  Kd = null;
  qd = 1;
  Jd = ``;
  Yd = null;
  Xd = null;
  B = false;
  Zd = null;
  Qd = Zc.ReactCurrentBatchConfig;
  $d = qi(null);
  ef = null;
  tf = null;
  nf = null;
  rf = null;
  af = false;
  of = new Vc.Component().refs;
  sf = {
    isMounted: function (e) {
      return !!(e = e._reactInternals) && fr(e) === e;
    },
    enqueueSetState: function (e, t, n) {
      e = e._reactInternals;
      var r = M();
      var i = Ps(e);
      var a = Oa(r, i);
      a.payload = t;
      if (n != null) {
        a.callback = n;
      }
      t = ka(e, a, i);
      if (t !== null) {
        Fs(t, e, i, r);
        Aa(t, e, i);
      }
    },
    enqueueReplaceState: function (e, t, n) {
      e = e._reactInternals;
      var r = M();
      var i = Ps(e);
      var a = Oa(r, i);
      a.tag = 1;
      a.payload = t;
      if (n != null) {
        a.callback = n;
      }
      t = ka(e, a, i);
      if (t !== null) {
        Fs(t, e, i, r);
        Aa(t, e, i);
      }
    },
    enqueueForceUpdate: function (e, t) {
      e = e._reactInternals;
      var n = M();
      var r = Ps(e);
      var i = Oa(n, r);
      i.tag = 2;
      if (t != null) {
        i.callback = t;
      }
      t = ka(e, i, r);
      if (t !== null) {
        Fs(t, e, r, n);
        Aa(t, e, r);
      }
    }
  };
  cf = Ha(true);
  lf = Ha(false);
  uf = {};
  df = qi(uf);
  ff = qi(uf);
  pf = qi(uf);
  V = qi(0);
  mf = [];
  hf = Zc.ReactCurrentDispatcher;
  gf = Zc.ReactCurrentBatchConfig;
  _f = 0;
  H = null;
  U = null;
  W = null;
  vf = false;
  yf = false;
  bf = 0;
  xf = 0;
  Sf = {
    readContext: Sa,
    useCallback: k,
    useContext: k,
    useEffect: k,
    useImperativeHandle: k,
    useInsertionEffect: k,
    useLayoutEffect: k,
    useMemo: k,
    useReducer: k,
    useRef: k,
    useState: k,
    useDebugValue: k,
    useDeferredValue: k,
    useTransition: k,
    useMutableSource: k,
    useSyncExternalStore: k,
    useId: k,
    unstable_isNewReconciler: false
  };
  Cf = {
    readContext: Sa,
    useCallback: function (e, t) {
      $a().memoizedState = [e, t === undefined ? null : t];
      return e;
    },
    useContext: Sa,
    useEffect: _o,
    useImperativeHandle: function (e, t, n) {
      n = n == null ? null : n.concat([e]);
      return ho(4194308, 4, xo.bind(null, t, e), n);
    },
    useLayoutEffect: function (e, t) {
      return ho(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return ho(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = $a();
      t = t === undefined ? null : t;
      e = e();
      n.memoizedState = [e, t];
      return e;
    },
    useReducer: function (e, t, n) {
      var r = $a();
      t = n === undefined ? t : n(t);
      r.memoizedState = r.baseState = t;
      e = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: t
      };
      r.queue = e;
      e = e.dispatch = ko.bind(null, H, e);
      return [r.memoizedState, e];
    },
    useRef: function (e) {
      var t = $a();
      e = {
        current: e
      };
      return t.memoizedState = e;
    },
    useState: fo,
    useDebugValue: Co,
    useDeferredValue: function (e) {
      return $a().memoizedState = e;
    },
    useTransition: function () {
      var e = fo(false);
      var t = e[0];
      e = Do.bind(null, e[1]);
      $a().memoizedState = e;
      return [t, e];
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = H;
      var i = $a();
      if (B) {
        if (n === undefined) {
          throw Error(w(407));
        }
        n = n();
      } else {
        n = t();
        if (X === null) {
          throw Error(w(349));
        }
        if (!(_f & 30)) {
          oo(r, t, n);
        }
      }
      i.memoizedState = n;
      var a = {
        value: n,
        getSnapshot: t
      };
      i.queue = a;
      _o(co.bind(null, r, a, e), [e]);
      r.flags |= 2048;
      po(9, so.bind(null, r, a, n, t), undefined, null);
      return n;
    },
    useId: function () {
      var e = $a();
      var t = X.identifierPrefix;
      if (B) {
        var n = Jd;
        var r = qd;
        n = (r & ~(1 << 32 - Wl(r) - 1)).toString(32) + n;
        t = `:${t}R${n}`;
        n = bf++;
        if (n > 0) {
          t += `H${n.toString(32)}`;
        }
        t += `:`;
      } else {
        n = xf++;
        t = `:${t}r${n.toString(32)}:`;
      }
      return e.memoizedState = t;
    },
    unstable_isNewReconciler: false
  };
  wf = {
    readContext: Sa,
    useCallback: wo,
    useContext: Sa,
    useEffect: vo,
    useImperativeHandle: So,
    useInsertionEffect: yo,
    useLayoutEffect: bo,
    useMemo: To,
    useReducer: no,
    useRef: mo,
    useState: function () {
      return no(to);
    },
    useDebugValue: Co,
    useDeferredValue: function (e) {
      return Eo(eo(), U.memoizedState, e);
    },
    useTransition: function () {
      return [no(to)[0], eo().memoizedState];
    },
    useMutableSource: io,
    useSyncExternalStore: ao,
    useId: Oo,
    unstable_isNewReconciler: false
  };
  Tf = {
    readContext: Sa,
    useCallback: wo,
    useContext: Sa,
    useEffect: vo,
    useImperativeHandle: So,
    useInsertionEffect: yo,
    useLayoutEffect: bo,
    useMemo: To,
    useReducer: ro,
    useRef: mo,
    useState: function () {
      return ro(to);
    },
    useDebugValue: Co,
    useDeferredValue: function (e) {
      var t = eo();
      if (U === null) {
        return t.memoizedState = e;
      } else {
        return Eo(t, U.memoizedState, e);
      }
    },
    useTransition: function () {
      return [ro(to)[0], eo().memoizedState];
    },
    useMutableSource: io,
    useSyncExternalStore: ao,
    useId: Oo,
    unstable_isNewReconciler: false
  };
  Ef = typeof WeakMap == `function` ? WeakMap : Map;
  Df = Zc.ReactCurrentOwner;
  G = false;
  Of = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0
  };
  kf = function (e, t) {
    for (var n = t.child; n !== null;) {
      if (n.tag === 5 || n.tag === 6) {
        e.appendChild(n.stateNode);
      } else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n;
        n = n.child;
        continue;
      }
      if (n === t) {
        break;
      }
      while (n.sibling === null) {
        if (n.return === null || n.return === t) {
          return;
        }
        n = n.return;
      }
      n.sibling.return = n.return;
      n = n.sibling;
    }
  };
  Af = function (e, t, n, r) {
    var i = e.memoizedProps;
    if (i !== r) {
      e = t.stateNode;
      Ua(df.current);
      var a = null;
      switch (n) {
        case `input`:
          i = Ln(e, i);
          r = Ln(e, r);
          a = [];
          break;
        case `select`:
          i = F({}, i, {
            value: undefined
          });
          r = F({}, r, {
            value: undefined
          });
          a = [];
          break;
        case `textarea`:
          i = Wn(e, i);
          r = Wn(e, r);
          a = [];
          break;
        default:
          if (typeof i.onClick != `function` && typeof r.onClick == `function`) {
            e.onclick = Li;
          }
      }
      $n(n, r);
      var o;
      n = null;
      for (l in i) {
        if (!r.hasOwnProperty(l) && i.hasOwnProperty(l) && i[l] != null) {
          if (l === `style`) {
            var s = i[l];
            for (o in s) {
              if (s.hasOwnProperty(o)) {
                n ||= {};
                n[o] = ``;
              }
            }
          } else if (l !== `dangerouslySetInnerHTML` && l !== `children` && l !== `suppressContentEditableWarning` && l !== `suppressHydrationWarning` && l !== `autoFocus`) {
            if (Wc.hasOwnProperty(l)) {
              a ||= [];
            } else {
              (a ||= []).push(l, null);
            }
          }
        }
      }
      for (l in r) {
        var c = r[l];
        s = i?.[l];
        if (r.hasOwnProperty(l) && c !== s && (c != null || s != null)) {
          if (l === `style`) {
            if (s) {
              for (o in s) {
                if (!!s.hasOwnProperty(o) && (!c || !c.hasOwnProperty(o))) {
                  n ||= {};
                  n[o] = ``;
                }
              }
              for (o in c) {
                if (c.hasOwnProperty(o) && s[o] !== c[o]) {
                  n ||= {};
                  n[o] = c[o];
                }
              }
            } else {
              if (!n) {
                a ||= [];
                a.push(l, n);
              }
              n = c;
            }
          } else if (l === `dangerouslySetInnerHTML`) {
            c = c ? c.__html : undefined;
            s = s ? s.__html : undefined;
            if (c != null && s !== c) {
              (a ||= []).push(l, c);
            }
          } else if (l === `children`) {
            if (typeof c == `string` || typeof c == `number`) {
              (a ||= []).push(l, `${c}`);
            }
          } else if (l !== `suppressContentEditableWarning` && l !== `suppressHydrationWarning`) {
            if (Wc.hasOwnProperty(l)) {
              if (c != null && l === `onScroll`) {
                E(`scroll`, e);
              }
              if (!a && s !== c) {
                a = [];
              }
            } else {
              (a ||= []).push(l, c);
            }
          }
        }
      }
      if (n) {
        (a ||= []).push(`style`, n);
      }
      var l = a;
      if (t.updateQueue = l) {
        t.flags |= 4;
      }
    }
  };
  jf = function (e, t, n, r) {
    if (n !== r) {
      t.flags |= 4;
    }
  };
  Mf = false;
  K = false;
  Nf = typeof WeakSet == `function` ? WeakSet : Set;
  q = null;
  Pf = false;
  J = null;
  Ff = false;
  If = Math.ceil;
  Lf = Zc.ReactCurrentDispatcher;
  Rf = Zc.ReactCurrentOwner;
  zf = Zc.ReactCurrentBatchConfig;
  Y = 0;
  X = null;
  Z = null;
  Q = 0;
  Bf = 0;
  Vf = qi(0);
  $ = 0;
  Hf = null;
  Uf = 0;
  Wf = 0;
  Gf = 0;
  Kf = null;
  qf = null;
  Jf = 0;
  Yf = Infinity;
  Xf = null;
  Zf = false;
  Qf = null;
  $f = null;
  ep = false;
  tp = null;
  np = 0;
  rp = 0;
  ip = null;
  ap = -1;
  op = 0;
  sp = function (e, t, n) {
    if (e !== null) {
      if (e.memoizedProps !== t.pendingProps || z.current) {
        G = true;
      } else {
        if ((e.lanes & n) === 0 && !(t.flags & 128)) {
          G = false;
          return cs(e, t, n);
        }
        G = (e.flags & 131072) != 0;
      }
    } else {
      G = false;
      if (B && t.flags & 1048576) {
        aa(t, Ud, t.index);
      }
    }
    t.lanes = 0;
    switch (t.tag) {
      case 2:
        var r = t.type;
        os(e, t);
        e = t.pendingProps;
        var i = Ji(t, R.current);
        xa(t, n);
        i = Za(null, t, r, e, i, n);
        var a = Qa();
        t.flags |= 1;
        if (typeof i == `object` && i && typeof i.render == `function` && i.$$typeof === undefined) {
          t.tag = 1;
          t.memoizedState = null;
          t.updateQueue = null;
          if (Yi(r)) {
            a = true;
            $i(t);
          } else {
            a = false;
          }
          t.memoizedState = i.state ?? null;
          Ea(t);
          i.updater = sf;
          t.stateNode = i;
          i._reactInternals = t;
          Ra(t, r, e, n);
          t = Yo(null, t, r, true, a, n);
        } else {
          t.tag = 0;
          if (B && a) {
            oa(t);
          }
          A(null, t, i, n);
          t = t.child;
        }
        return t;
      case 16:
        r = t.elementType;
        e: {
          os(e, t);
          e = t.pendingProps;
          i = r._init;
          r = i(r._payload);
          t.type = r;
          i = t.tag = pc(r);
          e = _a(r, e);
          switch (i) {
            case 0:
              t = qo(null, t, r, e, n);
              break e;
            case 1:
              t = Jo(null, t, r, e, n);
              break e;
            case 11:
              t = Ho(null, t, r, e, n);
              break e;
            case 14:
              t = Uo(null, t, r, _a(r.type, e), n);
              break e;
          }
          throw Error(w(306, r, ``));
        }
        return t;
      case 0:
        r = t.type;
        i = t.pendingProps;
        i = t.elementType === r ? i : _a(r, i);
        return qo(e, t, r, i, n);
      case 1:
        r = t.type;
        i = t.pendingProps;
        i = t.elementType === r ? i : _a(r, i);
        return Jo(e, t, r, i, n);
      case 3:
        e: {
          Xo(t);
          if (e === null) {
            throw Error(w(387));
          }
          r = t.pendingProps;
          a = t.memoizedState;
          i = a.element;
          Da(e, t);
          Ma(t, r, null, n);
          var o = t.memoizedState;
          r = o.element;
          if (a.isDehydrated) {
            a = {
              element: r,
              isDehydrated: false,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions
            };
            t.updateQueue.baseState = a;
            t.memoizedState = a;
            if (t.flags & 256) {
              i = Po(Error(w(423)), t);
              t = Zo(e, t, r, n, i);
              break e;
            }
            if (r !== i) {
              i = Po(Error(w(424)), t);
              t = Zo(e, t, r, n, i);
              break e;
            }
            Xd = Vi(t.stateNode.containerInfo.firstChild);
            Yd = t;
            B = true;
            Zd = null;
            n = lf(t, null, r, n);
            t.child = n;
            while (n) {
              n.flags = n.flags & -3 | 4096;
              n = n.sibling;
            }
          } else {
            ha();
            if (r === i) {
              t = ss(e, t, n);
              break e;
            }
            A(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        Ka(t);
        if (e === null) {
          da(t);
        }
        r = t.type;
        i = t.pendingProps;
        a = e === null ? null : e.memoizedProps;
        o = i.children;
        if (Ri(r, i)) {
          o = null;
        } else if (a !== null && Ri(r, a)) {
          t.flags |= 32;
        }
        Ko(e, t);
        A(e, t, o, n);
        return t.child;
      case 6:
        if (e === null) {
          da(t);
        }
        return null;
      case 13:
        return $o(e, t, n);
      case 4:
        Wa(t, t.stateNode.containerInfo);
        r = t.pendingProps;
        if (e === null) {
          t.child = cf(t, null, r, n);
        } else {
          A(e, t, r, n);
        }
        return t.child;
      case 11:
        r = t.type;
        i = t.pendingProps;
        i = t.elementType === r ? i : _a(r, i);
        return Ho(e, t, r, i, n);
      case 7:
        A(e, t, t.pendingProps, n);
        return t.child;
      case 8:
        A(e, t, t.pendingProps.children, n);
        return t.child;
      case 12:
        A(e, t, t.pendingProps.children, n);
        return t.child;
      case 10:
        e: {
          r = t.type._context;
          i = t.pendingProps;
          a = t.memoizedProps;
          o = i.value;
          O($d, r._currentValue);
          r._currentValue = o;
          if (a !== null) {
            if (Qu(a.value, o)) {
              if (a.children === i.children && !z.current) {
                t = ss(e, t, n);
                break e;
              }
            } else {
              a = t.child;
              if (a !== null) {
                a.return = t;
              }
              while (a !== null) {
                var s = a.dependencies;
                if (s !== null) {
                  o = a.child;
                  for (var c = s.firstContext; c !== null;) {
                    if (c.context === r) {
                      if (a.tag === 1) {
                        c = Oa(-1, n & -n);
                        c.tag = 2;
                        var l = a.updateQueue;
                        if (l !== null) {
                          l = l.shared;
                          var u = l.pending;
                          if (u === null) {
                            c.next = c;
                          } else {
                            c.next = u.next;
                            u.next = c;
                          }
                          l.pending = c;
                        }
                      }
                      a.lanes |= n;
                      c = a.alternate;
                      if (c !== null) {
                        c.lanes |= n;
                      }
                      ba(a.return, n, t);
                      s.lanes |= n;
                      break;
                    }
                    c = c.next;
                  }
                } else if (a.tag === 10) {
                  o = a.type === t.type ? null : a.child;
                } else if (a.tag === 18) {
                  o = a.return;
                  if (o === null) {
                    throw Error(w(341));
                  }
                  o.lanes |= n;
                  s = o.alternate;
                  if (s !== null) {
                    s.lanes |= n;
                  }
                  ba(o, n, t);
                  o = a.sibling;
                } else {
                  o = a.child;
                }
                if (o !== null) {
                  o.return = a;
                } else {
                  for (o = a; o !== null;) {
                    if (o === t) {
                      o = null;
                      break;
                    }
                    a = o.sibling;
                    if (a !== null) {
                      a.return = o.return;
                      o = a;
                      break;
                    }
                    o = o.return;
                  }
                }
                a = o;
              }
            }
          }
          A(e, t, i.children, n);
          t = t.child;
        }
        return t;
      case 9:
        i = t.type;
        r = t.pendingProps.children;
        xa(t, n);
        i = Sa(i);
        r = r(i);
        t.flags |= 1;
        A(e, t, r, n);
        return t.child;
      case 14:
        r = t.type;
        i = _a(r, t.pendingProps);
        i = _a(r.type, i);
        return Uo(e, t, r, i, n);
      case 15:
        return Wo(e, t, t.type, t.pendingProps, n);
      case 17:
        r = t.type;
        i = t.pendingProps;
        i = t.elementType === r ? i : _a(r, i);
        os(e, t);
        t.tag = 1;
        if (Yi(r)) {
          e = true;
          $i(t);
        } else {
          e = false;
        }
        xa(t, n);
        Ia(t, r, i);
        Ra(t, r, i, n);
        return Yo(null, t, r, true, e, n);
      case 19:
        return as(e, t, n);
      case 22:
        return Go(e, t, n);
    }
    throw Error(w(156, t.tag));
  };
  cp = typeof reportError == `function` ? reportError : function (e) {
    console.error(e);
  };
  jc.prototype.render = Ac.prototype.render = function (e) {
    var t = this._internalRoot;
    if (t === null) {
      throw Error(w(409));
    }
    Tc(e, t, null, null);
  };
  jc.prototype.unmount = Ac.prototype.unmount = function () {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ws(function () {
        Tc(null, e, null, null);
      });
      t[kd] = null;
    }
  };
  jc.prototype.unstable_scheduleHydration = function (e) {
    if (e) {
      var t = Ql();
      e = {
        blockedOn: null,
        target: e,
        priority: t
      };
      for (var n = 0; n < su.length && t !== 0 && t < su[n].priority; n++);
      su.splice(n, 0, e);
      if (n === 0) {
        Pr(e);
      }
    }
  };
  Yl = function (e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = br(t.pendingLanes);
          if (n !== 0) {
            kr(t, n | 1);
            Is(t, I());
            if (!(Y & 6)) {
              Yf = I() + 500;
              ra();
            }
          }
        }
        break;
      case 13:
        Ws(function () {
          var t = Ta(e, 1);
          if (t !== null) {
            Fs(t, e, 1, M());
          }
        });
        Oc(e, 1);
    }
  };
  Xl = function (e) {
    if (e.tag === 13) {
      var t = Ta(e, 134217728);
      if (t !== null) {
        Fs(t, e, 134217728, M());
      }
      Oc(e, 134217728);
    }
  };
  Zl = function (e) {
    if (e.tag === 13) {
      var t = Ps(e);
      var n = Ta(e, t);
      if (n !== null) {
        Fs(n, e, t, M());
      }
      Oc(e, t);
    }
  };
  Ql = function () {
    return L;
  };
  $l = function (e, t) {
    var n = L;
    try {
      L = e;
      return t();
    } finally {
      L = n;
    }
  };
  xl = function (e, t, n) {
    switch (t) {
      case `input`:
        Bn(e, n);
        t = n.name;
        if (n.type === `radio` && t != null) {
          for (n = e; n.parentNode;) {
            n = n.parentNode;
          }
          n = n.querySelectorAll(`input[name=${JSON.stringify(`${t}`)}][type="radio"]`);
          t = 0;
          for (; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var i = Ki(r);
              if (!i) {
                throw Error(w(90));
              }
              Fn(r);
              Bn(r, i);
            }
          }
        }
        break;
      case `textarea`:
        Kn(e, n);
        break;
      case `select`:
        t = n.value;
        if (t != null) {
          Un(e, !!n.multiple, t, false);
        }
    }
  };
  ar = Us;
  or = Ws;
  lp = {
    usingClientEntryPoint: false,
    Events: [Wi, Gi, Ki, rr, ir, Us]
  };
  up = {
    findFiberByHostInstance: Ui,
    bundleType: 0,
    version: `18.2.0`,
    rendererPackageName: `react-dom`
  };
  dp = {
    bundleType: up.bundleType,
    version: up.version,
    rendererPackageName: up.rendererPackageName,
    rendererConfig: up.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Zc.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      e = gr(e);
      if (e === null) {
        return null;
      } else {
        return e.stateNode;
      }
    },
    findFiberByHostInstance: up.findFiberByHostInstance || kc,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: `18.2.0-next-9e3b772b8-20220608`
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && (fp = __REACT_DEVTOOLS_GLOBAL_HOOK__, !fp.isDisabled && fp.supportsFiber)) {
    try {
      Hl = fp.inject(dp);
      Ul = fp;
    } catch {}
  }
  Bc.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = lp;
  Bc.createPortal = function (e, t, n = null) {
    if (!Mc(t)) {
      throw Error(w(200));
    }
    return Sc(e, t, null, n);
  };
  Bc.createRoot = function (e, t) {
    if (!Mc(e)) {
      throw Error(w(299));
    }
    var n = false;
    var r = ``;
    var i = cp;
    if (t != null) {
      if (t.unstable_strictMode === true) {
        n = true;
      }
      if (t.identifierPrefix !== undefined) {
        r = t.identifierPrefix;
      }
      if (t.onRecoverableError !== undefined) {
        i = t.onRecoverableError;
      }
    }
    t = xc(e, 1, false, null, null, n, false, r, i);
    e[kd] = t.current;
    Oi(e.nodeType === 8 ? e.parentNode : e);
    return new Ac(t);
  };
  Bc.findDOMNode = function (e) {
    if (e == null) {
      return null;
    }
    if (e.nodeType === 1) {
      return e;
    }
    var t = e._reactInternals;
    if (t === undefined) {
      throw typeof e.render == `function` ? Error(w(188)) : (e = Object.keys(e).join(`,`), Error(w(268, e)));
    }
    e = gr(t);
    e = e === null ? null : e.stateNode;
    return e;
  };
  Bc.flushSync = function (e) {
    return Ws(e);
  };
  Bc.hydrate = function (e, t, n) {
    if (!Nc(t)) {
      throw Error(w(200));
    }
    return Ic(null, e, t, true, n);
  };
  Bc.hydrateRoot = function (e, t, n) {
    if (!Mc(e)) {
      throw Error(w(405));
    }
    var r = n != null && n.hydratedSources || null;
    var i = false;
    var a = ``;
    var o = cp;
    if (n != null) {
      if (n.unstable_strictMode === true) {
        i = true;
      }
      if (n.identifierPrefix !== undefined) {
        a = n.identifierPrefix;
      }
      if (n.onRecoverableError !== undefined) {
        o = n.onRecoverableError;
      }
    }
    t = wc(t, null, e, 1, n ?? null, i, false, a, o);
    e[kd] = t.current;
    Oi(e);
    if (r) {
      for (e = 0; e < r.length; e++) {
        n = r[e];
        i = n._getVersion;
        i = i(n._source);
        if (t.mutableSourceEagerHydrationData == null) {
          t.mutableSourceEagerHydrationData = [n, i];
        } else {
          t.mutableSourceEagerHydrationData.push(n, i);
        }
      }
    }
    return new jc(t);
  };
  Bc.render = function (e, t, n) {
    if (!Nc(t)) {
      throw Error(w(200));
    }
    return Ic(null, e, t, false, n);
  };
  Bc.unmountComponentAtNode = function (e) {
    if (!Nc(e)) {
      throw Error(w(40));
    }
    return !!e._reactRootContainer && (Ws(function () {
      Ic(null, null, e, false, function () {
        e._reactRootContainer = null;
        e[kd] = null;
      });
    }), true);
  };
  Bc.unstable_batchedUpdates = Us;
  Bc.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
    if (!Nc(n)) {
      throw Error(w(200));
    }
    if (e == null || e._reactInternals === undefined) {
      throw Error(w(38));
    }
    return Ic(e, t, n, false, r);
  };
  Bc.version = `18.2.0-next-9e3b772b8-20220608`;
  Lc();
  pp = Bc;
  mp = pp;
  hp = pp.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  gp = pp.createPortal;
  _p = pp.createRoot;
  vp = pp.findDOMNode;
  yp = pp.flushSync;
  bp = pp.hydrate;
  xp = pp.hydrateRoot;
  Sp = pp.render;
  Cp = pp.unmountComponentAtNode;
  wp = pp.unstable_batchedUpdates;
  Tp = pp.unstable_renderSubtreeIntoContainer;
  Ep = pp.version;
});
var Op;
var kp;
var Ap;
var jp;
var Mp;
var Np = t(() => {
  Dp();
  Op = `default` in _n ? mp : _n;
  kp = {};
  Ap = Op;
  kp.createRoot = Ap.createRoot;
  kp.hydrateRoot = Ap.hydrateRoot;
  jp = kp.createRoot;
  Mp = kp.hydrateRoot;
});
export { Xe as A, rt as C, Qe as D, We as E, je as F, a as I, n as L, Ge as M, we as N, Ae as O, $e as P, r as R, Je as S, o as T, ze as _, Dp as a, y as b, mt as c, Ce as d, Ie as f, Fe as g, Re as h, gp as i, Ve as j, He as k, ht as l, Oe as m, Np as n, gt as o, Le as p, jp as r, pt as s, Mp as t, Me as u, Ke as v, Se as w, Ye as x, et as y };
//# sourceMappingURL=react.D20wc1Tc.mjs.map