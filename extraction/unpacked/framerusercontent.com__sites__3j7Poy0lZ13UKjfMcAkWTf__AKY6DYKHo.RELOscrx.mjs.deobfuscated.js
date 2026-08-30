import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import { C as t, I as n, N as r, R as i, c as a, f as o, o as s, u as c } from "./react.D20wc1Tc.mjs";
import { C as l } from "./motion.BKNsybgV.mjs";
import { C as u, M as d, Z as f, _ as ee, o as p, r as te, t as ne } from "./framer.CWQx4mjv.mjs";
function m(e) {
  return new DataView(e.buffer, e.byteOffset, e.byteLength);
}
function h(e, ...t) {
  if (!e) {
    throw Error(`Assertion Error${t.length > 0 ? `: ${t.join(` `)}` : ``}`);
  }
}
function g(e) {
  throw Error(`Unexpected value: ${e}`);
}
function _(e, t, n, r) {
  h(e >= t, e, `outside lower bound for`, r);
  h(e <= n, e, `outside upper bound for`, r);
}
function v(e) {
  return typeof e == `string`;
}
function y(e) {
  return Number.isFinite(e);
}
function b(e) {
  return e === null;
}
function x(e) {
  if (b(e)) {
    return 0;
  }
  switch (e.type) {
    case p.Array:
      return 1;
    case p.Boolean:
      return 2;
    case p.Color:
      return 3;
    case p.Date:
      return 4;
    case p.Enum:
      return 5;
    case p.File:
      return 6;
    case p.ResponsiveImage:
      return 10;
    case p.Link:
      return 7;
    case p.Number:
      return 8;
    case p.Object:
      return 9;
    case p.RichText:
      return 11;
    case p.String:
      return 12;
    case p.VectorSetItem:
      return 13;
    default:
      g(e);
  }
}
function re(e) {
  let t = e.readUint16();
  let n = [];
  for (let r = 0; r < t; r++) {
    let t = w.read(e);
    n.push(t);
  }
  return {
    type: p.Array,
    value: n
  };
}
function ie(e, t) {
  e.writeUint16(t.value.length);
  for (let n of t.value) {
    w.write(e, n);
  }
}
function ae(e, t, n) {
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
    let o = w.compare(r, a, n);
    if (o !== 0) {
      return o;
    }
  }
  return 0;
}
function oe(e) {
  return {
    type: p.Boolean,
    value: e.readUint8() !== 0
  };
}
function se(e, t) {
  e.writeUint8(+!!t.value);
}
function ce(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function le(e) {
  return {
    type: p.Color,
    value: e.readString()
  };
}
function ue(e, t) {
  e.writeString(t.value);
}
function de(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function fe(e) {
  let t = e.readInt64();
  let n = new Date(t);
  return {
    type: p.Date,
    value: n.toISOString()
  };
}
function pe(e, t) {
  let n = new Date(t.value).getTime();
  e.writeInt64(n);
}
function me(e, t) {
  let n = new Date(e.value);
  let r = new Date(t.value);
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function he(e) {
  return {
    type: p.Enum,
    value: e.readString()
  };
}
function ge(e, t) {
  e.writeString(t.value);
}
function _e(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function ve(e) {
  return {
    type: p.File,
    value: e.readString()
  };
}
function ye(e, t) {
  e.writeString(t.value);
}
function be(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function xe(e) {
  return {
    type: p.Link,
    value: e.readJson()
  };
}
function Se(e, t) {
  e.writeJson(t.value);
}
function Ce(e, t) {
  let n = JSON.stringify(e.value);
  let r = JSON.stringify(t.value);
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function we(e) {
  return {
    type: p.Number,
    value: e.readFloat64()
  };
}
function Te(e, t) {
  e.writeFloat64(t.value);
}
function Ee(e, t) {
  if (e.value < t.value) {
    return -1;
  } else {
    return +(e.value > t.value);
  }
}
function De(e) {
  let t = e.readUint16();
  let n = {};
  for (let r = 0; r < t; r++) {
    let t = e.readString();
    n[t] = w.read(e);
  }
  return {
    type: p.Object,
    value: n
  };
}
function Oe(e, t) {
  let n = Object.entries(t.value);
  e.writeUint16(n.length);
  for (let [t, r] of n) {
    e.writeString(t);
    w.write(e, r);
  }
}
function ke(e, t, n) {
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
    let c = e.value[o] ?? null;
    let l = t.value[s] ?? null;
    let u = w.compare(c, l, n);
    if (u !== 0) {
      return u;
    }
  }
  return 0;
}
function Ae(e) {
  return {
    type: p.ResponsiveImage,
    value: e.readJson()
  };
}
function je(e, t) {
  e.writeJson(t.value);
}
function Me(e, t) {
  let n = JSON.stringify(e.value);
  let r = JSON.stringify(t.value);
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
function Ne(e) {
  let t = e.readInt8();
  if (t === 0) {
    return {
      type: p.RichText,
      value: e.readUint32()
    };
  }
  if (t === 1) {
    return {
      type: p.RichText,
      value: e.readString()
    };
  }
  throw Error(`Invalid rich text pointer`);
}
function Pe(e, t) {
  if (y(t.value)) {
    e.writeInt8(0);
    e.writeUint32(t.value);
    return;
  }
  if (v(t.value)) {
    e.writeInt8(1);
    e.writeString(t.value);
    return;
  }
  throw Error(`Invalid rich text pointer`);
}
function Fe(e, t) {
  let n = e.value;
  let r = t.value;
  if (y(n) && y(r) || v(n) && v(r)) {
    if (n < r) {
      return -1;
    } else {
      return +(n > r);
    }
  }
  throw Error(`Invalid rich text pointer`);
}
function Ie(e) {
  return {
    type: p.String,
    value: e.readString()
  };
}
function Le(e, t) {
  e.writeString(t.value);
}
function Re(e, t, n) {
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
function ze(e) {
  return {
    type: p.VectorSetItem,
    value: e.readUint32()
  };
}
function Be(e, t) {
  e.writeUint32(t.value);
}
function Ve(e, t) {
  let n = e.value;
  let r = t.value;
  if (n < r) {
    return -1;
  } else {
    return +(n > r);
  }
}
async function He(e) {
  let t = Math.floor(Qe * (Math.random() + 1) * 2 ** (e - 1));
  await new Promise(e => {
    setTimeout(e, t);
  });
}
async function S(e, t) {
  let n = Ue(t);
  let r = [];
  let i = 0;
  for (let e of n) {
    r.push(`${e.from}-${e.to - 1}`);
    i += e.to - e.from;
  }
  let a = new URL(e);
  let o = r.join(`,`);
  a.searchParams.set(`range`, o);
  let s = await H(a);
  if (s.status !== 200) {
    throw Error(`Request failed: ${s.status} ${s.statusText}`);
  }
  let c = await s.arrayBuffer();
  let l = new Uint8Array(c);
  if (l.length !== i) {
    throw Error(`Request failed: Unexpected response length`);
  }
  let u = new et();
  let d = 0;
  for (let e of n) {
    let t = e.to - e.from;
    let n = d + t;
    let r = l.subarray(d, n);
    u.write(e.from, r);
    d = n;
  }
  return t.map(e => u.read(e.from, e.to - e.from));
}
function C(e, t) {
  let n = e.length + t.length;
  let r = new Uint8Array(n);
  r.set(e, 0);
  r.set(t, e.length);
  return r;
}
function Ue(e) {
  h(e.length > 0, `Must have at least one range`);
  let t = [...e].sort((e, t) => e.from - t.from);
  let n = [];
  for (let e of t) {
    let t = n.length - 1;
    let r = n[t];
    if (r && e.from <= r.to) {
      n[t] = {
        from: r.from,
        to: Math.max(r.to, e.to)
      };
    } else {
      n.push(e);
    }
  }
  return n;
}
var w;
var T;
var E;
var D;
var O;
var k;
var A;
var j;
var We;
var Ge;
var Ke;
var M;
var qe;
var N;
var P;
var Je;
var Ye;
var F;
var I;
var L;
var R;
var z;
var Xe;
var B;
var Ze;
var V;
var Qe;
var $e;
var H;
var et;
var U;
var W;
var tt;
var nt;
var rt = e(() => {
  n();
  f();
  T = Object.create;
  E = Object.defineProperty;
  D = Object.getOwnPropertyDescriptor;
  O = Object.getOwnPropertyNames;
  k = Object.getPrototypeOf;
  A = Object.prototype.hasOwnProperty;
  j = (e, t, n) => t in e ? E(e, t, {
    enumerable: true,
    configurable: true,
    writable: true,
    value: n
  }) : e[t] = n;
  We = (e, t) => function () {
    try {
      if (!t) {
        (0, e[O(e)[0]])((t = {
          exports: {}
        }).exports, t);
      }
      return t.exports;
    } catch (e) {
      t = 0;
      throw e;
    }
  };
  Ge = (e, t, n, r) => {
    if (t && typeof t == `object` || typeof t == `function`) {
      for (let i of O(t)) {
        if (!A.call(e, i) && i !== n) {
          E(e, i, {
            get: () => t[i],
            enumerable: !(r = D(t, i)) || r.enumerable
          });
        }
      }
    }
    return e;
  };
  Ke = (e, t, n) => {
    n = e == null ? {} : T(k(e));
    return Ge(!t && e && e.__esModule ? n : E(n, `default`, {
      value: e,
      enumerable: true
    }), e);
  };
  M = (e, t, n) => j(e, typeof t == `symbol` ? t : `${t}`, n);
  qe = Ke(We({
    "../../../node_modules/dataloader/index.js"(e, t) {
      var n;
      var r = function () {
        function e(e, t) {
          if (typeof e != `function`) {
            throw TypeError(`DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but got: ${e}.`);
          }
          this._batchLoadFn = e;
          this._maxBatchSize = function (e) {
            if (!!e && e.batch === false) {
              return 1;
            }
            var t = e && e.maxBatchSize;
            if (t === undefined) {
              return Infinity;
            }
            if (typeof t != `number` || t < 1) {
              throw TypeError(`maxBatchSize must be a positive number: ${t}`);
            }
            return t;
          }(t);
          this._batchScheduleFn = function (e) {
            var t = e && e.batchScheduleFn;
            if (t === undefined) {
              return i;
            }
            if (typeof t != `function`) {
              throw TypeError(`batchScheduleFn must be a function: ${t}`);
            }
            return t;
          }(t);
          this._cacheKeyFn = function (e) {
            var t = e && e.cacheKeyFn;
            if (t === undefined) {
              return function (e) {
                return e;
              };
            }
            if (typeof t != `function`) {
              throw TypeError(`cacheKeyFn must be a function: ${t}`);
            }
            return t;
          }(t);
          this._cacheMap = function (e) {
            if (!!e && e.cache === false) {
              return null;
            }
            var t = e && e.cacheMap;
            if (t === undefined) {
              return new Map();
            }
            if (t !== null) {
              var n = [`get`, `set`, `delete`, `clear`].filter(function (e) {
                return t && typeof t[e] != `function`;
              });
              if (n.length !== 0) {
                throw TypeError(`Custom cacheMap missing methods: ${n.join(`, `)}`);
              }
            }
            return t;
          }(t);
          this._batch = null;
          this.name = t && t.name ? t.name : null;
        }
        var t = e.prototype;
        t.load = function (e) {
          if (e == null) {
            throw TypeError(`The loader.load() function must be called with a value, but got: ${String(e)}.`);
          }
          var t = function (e) {
            var t = e._batch;
            if (t !== null && !t.hasDispatched && t.keys.length < e._maxBatchSize) {
              return t;
            }
            var n = {
              hasDispatched: false,
              keys: [],
              callbacks: []
            };
            e._batch = n;
            e._batchScheduleFn(function () {
              (function (e, t) {
                var n;
                t.hasDispatched = true;
                if (t.keys.length === 0) {
                  o(t);
                  return;
                }
                try {
                  n = e._batchLoadFn(t.keys);
                } catch (n) {
                  return a(e, t, TypeError(`DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function errored synchronously: ${String(n)}.`));
                }
                if (!n || typeof n.then != `function`) {
                  return a(e, t, TypeError(`DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise: ${String(n)}.`));
                }
                n.then(function (e) {
                  if (!s(e)) {
                    throw TypeError(`DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array: ${String(e)}.`);
                  }
                  if (e.length !== t.keys.length) {
                    throw TypeError(`DataLoader must be constructed with a function which accepts Array<key> and returns Promise<Array<value>>, but the function did not return a Promise of an Array of the same length as the Array of keys.

Keys:
${String(t.keys)}

Values:
${String(e)}`);
                  }
                  o(t);
                  for (var n = 0; n < t.callbacks.length; n++) {
                    var r = e[n];
                    if (r instanceof Error) {
                      t.callbacks[n].reject(r);
                    } else {
                      t.callbacks[n].resolve(r);
                    }
                  }
                }).catch(function (n) {
                  a(e, t, n);
                });
              })(e, n);
            });
            return n;
          }(this);
          var n = this._cacheMap;
          var r = this._cacheKeyFn(e);
          if (n) {
            var i = n.get(r);
            if (i) {
              var c = t.cacheHits ||= [];
              return new Promise(function (e) {
                c.push(function () {
                  e(i);
                });
              });
            }
          }
          t.keys.push(e);
          var l = new Promise(function (e, n) {
            t.callbacks.push({
              resolve: e,
              reject: n
            });
          });
          if (n) {
            n.set(r, l);
          }
          return l;
        };
        t.loadMany = function (e) {
          if (!s(e)) {
            throw TypeError(`The loader.loadMany() function must be called with Array<key> but got: ${e}.`);
          }
          var t = [];
          for (var n = 0; n < e.length; n++) {
            t.push(this.load(e[n]).catch(function (e) {
              return e;
            }));
          }
          return Promise.all(t);
        };
        t.clear = function (e) {
          var t = this._cacheMap;
          if (t) {
            var n = this._cacheKeyFn(e);
            t.delete(n);
          }
          return this;
        };
        t.clearAll = function () {
          var e = this._cacheMap;
          if (e) {
            e.clear();
          }
          return this;
        };
        t.prime = function (e, t) {
          var n = this._cacheMap;
          if (n) {
            var r;
            var i = this._cacheKeyFn(e);
            if (n.get(i) === undefined) {
              if (t instanceof Error) {
                (r = Promise.reject(t)).catch(function () {});
              } else {
                r = Promise.resolve(t);
              }
              n.set(i, r);
            }
          }
          return this;
        };
        return e;
      }();
      var i = typeof process == `object` && typeof process.nextTick == `function` ? function (e) {
        n ||= Promise.resolve();
        n.then(function () {
          process.nextTick(e);
        });
      } : typeof setImmediate == `function` ? function (e) {
        setImmediate(e);
      } : function (e) {
        setTimeout(e);
      };
      function a(e, t, n) {
        o(t);
        for (var r = 0; r < t.keys.length; r++) {
          e.clear(t.keys[r]);
          t.callbacks[r].reject(n);
        }
      }
      function o(e) {
        if (e.cacheHits) {
          for (var t = 0; t < e.cacheHits.length; t++) {
            e.cacheHits[t]();
          }
        }
      }
      function s(e) {
        return typeof e == `object` && !!e && typeof e.length == `number` && (e.length === 0 || e.length > 0 && Object.prototype.hasOwnProperty.call(e, e.length - 1));
      }
      t.exports = r;
    }
  })(), 1);
  N = {
    Uint8: 1,
    Uint16: 2,
    Uint32: 4,
    BigUint64: 8,
    Int8: 1,
    Int16: 2,
    Int32: 4,
    BigInt64: 8,
    Float32: 4,
    Float64: 8
  };
  P = class {
    getOffset() {
      return this.offset;
    }
    ensureLength(e) {
      let t = this.bytes.length;
      if (!(this.offset + e <= t)) {
        throw Error(`Reading out of bounds`);
      }
    }
    readUint8() {
      let e = N.Uint8;
      this.ensureLength(e);
      let t = this.view.getUint8(this.offset);
      this.offset += e;
      return t;
    }
    readUint16() {
      let e = N.Uint16;
      this.ensureLength(e);
      let t = this.view.getUint16(this.offset);
      this.offset += e;
      return t;
    }
    readUint32() {
      let e = N.Uint32;
      this.ensureLength(e);
      let t = this.view.getUint32(this.offset);
      this.offset += e;
      return t;
    }
    readUint64() {
      let e = this.readBigUint64();
      return Number(e);
    }
    readBigUint64() {
      let e = N.BigUint64;
      this.ensureLength(e);
      let t = this.view.getBigUint64(this.offset);
      this.offset += e;
      return t;
    }
    readInt8() {
      let e = N.Int8;
      this.ensureLength(e);
      let t = this.view.getInt8(this.offset);
      this.offset += e;
      return t;
    }
    readInt16() {
      let e = N.Int16;
      this.ensureLength(e);
      let t = this.view.getInt16(this.offset);
      this.offset += e;
      return t;
    }
    readInt32() {
      let e = N.Int32;
      this.ensureLength(e);
      let t = this.view.getInt32(this.offset);
      this.offset += e;
      return t;
    }
    readInt64() {
      let e = this.readBigInt64();
      return Number(e);
    }
    readBigInt64() {
      let e = N.BigInt64;
      this.ensureLength(e);
      let t = this.view.getBigInt64(this.offset);
      this.offset += e;
      return t;
    }
    readFloat32() {
      let e = N.Float32;
      this.ensureLength(e);
      let t = this.view.getFloat32(this.offset);
      this.offset += e;
      return t;
    }
    readFloat64() {
      let e = N.Float64;
      this.ensureLength(e);
      let t = this.view.getFloat64(this.offset);
      this.offset += e;
      return t;
    }
    readBytes(e) {
      let t = this.offset;
      let n = t + e;
      let r = this.bytes.subarray(t, n);
      this.offset = n;
      return r;
    }
    readString() {
      let e = this.readUint32();
      let t = this.readBytes(e);
      return this.decoder.decode(t);
    }
    readJson() {
      let e = this.readString();
      return JSON.parse(e);
    }
    constructor(e) {
      M(this, `bytes`, e);
      M(this, `offset`, 0);
      M(this, `view`);
      M(this, `decoder`, new TextDecoder());
      this.view = m(this.bytes);
    }
  };
  if (i !== undefined) {
    i.requestIdleCallback;
  }
  Je = 1024;
  Ye = 1.5;
  F = e => 2 ** e - 1;
  I = e => -(2 ** (e - 1));
  L = e => 2 ** (e - 1) - 1;
  R = {
    Uint8: 0,
    Uint16: 0,
    Uint32: 0,
    Uint64: 0,
    BigUint64: 0,
    Int8: I(8),
    Int16: I(16),
    Int32: I(32),
    Int64: -9007199254740991,
    BigInt64: -(BigInt(2) ** BigInt(63))
  };
  z = {
    Uint8: F(8),
    Uint16: F(16),
    Uint32: F(32),
    Uint64: 9007199254740991,
    BigUint64: BigInt(2) ** BigInt(64) - BigInt(1),
    Int8: L(8),
    Int16: L(16),
    Int32: L(32),
    Int64: 9007199254740991,
    BigInt64: BigInt(2) ** BigInt(63) - BigInt(1)
  };
  Xe = class {
    getOffset() {
      return this.offset;
    }
    slice(e = 0, t = this.offset) {
      return this.bytes.slice(e, t);
    }
    subarray(e = 0, t = this.offset) {
      return this.bytes.subarray(e, t);
    }
    ensureLength(e) {
      let t = this.bytes.length;
      if (this.offset + e <= t) {
        return;
      }
      let n = new Uint8Array(Math.ceil(t * Ye) + e);
      n.set(this.bytes);
      this.bytes = n;
      this.view = m(n);
    }
    writeUint8(e) {
      _(e, R.Uint8, z.Uint8, `Uint8`);
      let t = N.Uint8;
      this.ensureLength(t);
      this.view.setUint8(this.offset, e);
      this.offset += t;
    }
    writeUint16(e) {
      _(e, R.Uint16, z.Uint16, `Uint16`);
      let t = N.Uint16;
      this.ensureLength(t);
      this.view.setUint16(this.offset, e);
      this.offset += t;
    }
    writeUint32(e) {
      _(e, R.Uint32, z.Uint32, `Uint32`);
      let t = N.Uint32;
      this.ensureLength(t);
      this.view.setUint32(this.offset, e);
      this.offset += t;
    }
    writeUint64(e) {
      _(e, R.Uint64, z.Uint64, `Uint64`);
      let t = BigInt(e);
      this.writeBigUint64(t);
    }
    writeBigUint64(e) {
      _(e, R.BigUint64, z.BigUint64, `BigUint64`);
      let t = N.BigUint64;
      this.ensureLength(t);
      this.view.setBigUint64(this.offset, e);
      this.offset += t;
    }
    writeInt8(e) {
      _(e, R.Int8, z.Int8, `Int8`);
      let t = N.Int8;
      this.ensureLength(t);
      this.view.setInt8(this.offset, e);
      this.offset += t;
    }
    writeInt16(e) {
      _(e, R.Int16, z.Int16, `Int16`);
      let t = N.Int16;
      this.ensureLength(t);
      this.view.setInt16(this.offset, e);
      this.offset += t;
    }
    writeInt32(e) {
      _(e, R.Int32, z.Int32, `Int32`);
      let t = N.Int32;
      this.ensureLength(t);
      this.view.setInt32(this.offset, e);
      this.offset += t;
    }
    writeInt64(e) {
      _(e, R.Int64, z.Int64, `Int64`);
      let t = BigInt(e);
      this.writeBigInt64(t);
    }
    writeBigInt64(e) {
      _(e, R.BigInt64, z.BigInt64, `BigInt64`);
      let t = N.BigInt64;
      this.ensureLength(t);
      this.view.setBigInt64(this.offset, e);
      this.offset += t;
    }
    writeFloat32(e) {
      let t = N.Float32;
      this.ensureLength(t);
      this.view.setFloat32(this.offset, e);
      this.offset += t;
    }
    writeFloat64(e) {
      let t = N.Float64;
      this.ensureLength(t);
      this.view.setFloat64(this.offset, e);
      this.offset += t;
    }
    writeBytes(e) {
      let t = e.length;
      this.ensureLength(t);
      this.bytes.set(e, this.offset);
      this.offset += t;
    }
    encodeString(e) {
      let t = this.encodedStrings.get(e);
      if (t) {
        return t;
      }
      let n = this.encoder.encode(e);
      this.encodedStrings.set(e, n);
      return n;
    }
    writeString(e) {
      let t = this.encodeString(e);
      let n = t.length;
      this.writeUint32(n);
      this.writeBytes(t);
    }
    writeJson(e) {
      let t = JSON.stringify(e);
      this.writeString(t);
    }
    constructor() {
      M(this, `offset`, 0);
      M(this, `bytes`, new Uint8Array(Je));
      M(this, `view`, m(this.bytes));
      M(this, `encoder`, new TextEncoder());
      M(this, `encodedStrings`, new Map());
    }
  };
  B = class e {
    static fromString(t) {
      let [n, r, i] = t.split(`/`).map(Number);
      h(y(n), `Invalid chunkId`);
      h(y(r), `Invalid offset`);
      h(y(i), `Invalid length`);
      return new e(n, r, i);
    }
    toString() {
      return `${this.chunkId}/${this.offset}/${this.length}`;
    }
    static read(t) {
      let n = t.readUint16();
      let r = t.readUint32();
      let i = t.readUint32();
      return new e(n, r, i);
    }
    write(e) {
      e.writeUint16(this.chunkId);
      e.writeUint32(this.offset);
      e.writeUint32(this.length);
    }
    compare(e) {
      if (this.chunkId < e.chunkId) {
        return -1;
      } else if (this.chunkId > e.chunkId) {
        return 1;
      } else if (this.offset < e.offset) {
        return -1;
      } else if (this.offset > e.offset) {
        return 1;
      } else {
        h(this.length === e.length);
        return 0;
      }
    }
    constructor(e, t, n) {
      M(this, `chunkId`, e);
      M(this, `offset`, t);
      M(this, `length`, n);
    }
  };
  (e => {
    e.read = function (e) {
      let t = e.readUint8();
      switch (t) {
        case 0:
          return null;
        case 1:
          return re(e);
        case 2:
          return oe(e);
        case 3:
          return le(e);
        case 4:
          return fe(e);
        case 5:
          return he(e);
        case 6:
          return ve(e);
        case 7:
          return xe(e);
        case 8:
          return we(e);
        case 9:
          return De(e);
        case 10:
          return Ae(e);
        case 11:
          return Ne(e);
        case 12:
          return Ie(e);
        case 13:
          return ze(e);
        default:
          g(t);
      }
    };
    e.write = function (e, t) {
      let n = x(t);
      e.writeUint8(n);
      if (!b(t)) {
        switch (t.type) {
          case p.Array:
            return ie(e, t);
          case p.Boolean:
            return se(e, t);
          case p.Color:
            return ue(e, t);
          case p.Date:
            return pe(e, t);
          case p.Enum:
            return ge(e, t);
          case p.File:
            return ye(e, t);
          case p.Link:
            return Se(e, t);
          case p.Number:
            return Te(e, t);
          case p.Object:
            return Oe(e, t);
          case p.ResponsiveImage:
            return je(e, t);
          case p.RichText:
            return Pe(e, t);
          case p.VectorSetItem:
            return Be(e, t);
          case p.String:
            return Le(e, t);
          default:
            g(t);
        }
      }
    };
    e.compare = function (e, t, n) {
      let r = x(e);
      let i = x(t);
      if (r < i) {
        return -1;
      }
      if (r > i) {
        return 1;
      }
      if (b(e) || b(t)) {
        return 0;
      }
      switch (e.type) {
        case p.Array:
          h(t.type === p.Array);
          return ae(e, t, n);
        case p.Boolean:
          h(t.type === p.Boolean);
          return ce(e, t);
        case p.Color:
          h(t.type === p.Color);
          return de(e, t);
        case p.Date:
          h(t.type === p.Date);
          return me(e, t);
        case p.Enum:
          h(t.type === p.Enum);
          return _e(e, t);
        case p.File:
          h(t.type === p.File);
          return be(e, t);
        case p.Link:
          h(t.type === p.Link);
          return Ce(e, t);
        case p.Number:
          h(t.type === p.Number);
          return Ee(e, t);
        case p.Object:
          h(t.type === p.Object);
          return ke(e, t, n);
        case p.ResponsiveImage:
          h(t.type === p.ResponsiveImage);
          return Me(e, t);
        case p.RichText:
          h(t.type === p.RichText);
          return Fe(e, t);
        case p.VectorSetItem:
          h(t.type === p.VectorSetItem);
          return Ve(e, t);
        case p.String:
          h(t.type === p.String);
          return Re(e, t, n);
        default:
          g(e);
      }
    };
  })(w ||= {});
  Ze = class e {
    sortEntries() {
      this.entries.sort((e, t) => {
        for (let n = 0; n < this.fieldNames.length; n++) {
          let r = e.values[n];
          let i = t.values[n];
          let a = w.compare(r, i, this.options.collation);
          if (a !== 0) {
            return a;
          }
        }
        return e.pointer.compare(t.pointer);
      });
    }
    static deserialize(t) {
      let n = new P(t);
      let r = n.readJson();
      let i = n.readUint8();
      let a = [];
      for (let e = 0; e < i; e++) {
        let e = n.readString();
        a.push(e);
      }
      let o = new e(a, {
        collation: r
      });
      let s = n.readUint32();
      for (let e = 0; e < s; e++) {
        let e = [];
        for (let t = 0; t < i; t++) {
          let t = w.read(n);
          e.push(t);
        }
        let t = B.read(n);
        o.entries.push({
          values: e,
          pointer: t
        });
      }
      return o;
    }
    serialize() {
      let e = new Xe();
      e.writeJson(this.options.collation);
      e.writeUint8(this.fieldNames.length);
      for (let t of this.fieldNames) {
        e.writeString(t);
      }
      this.sortEntries();
      e.writeUint32(this.entries.length);
      for (let t of this.entries) {
        let {
          values: n,
          pointer: r
        } = t;
        for (let t of n) {
          w.write(e, t);
        }
        r.write(e);
      }
      return e.subarray();
    }
    addItem(e, t) {
      let n = this.fieldNames.map(t => e.getField(t) ?? null);
      this.entries.push({
        values: n,
        pointer: t
      });
    }
    constructor(e, t) {
      M(this, `fieldNames`, e);
      M(this, `options`, t);
      M(this, `entries`, []);
    }
  };
  V = 3;
  Qe = 250;
  $e = [408, 429, 500, 502, 503, 504];
  H = async (e, t) => {
    let n = 0;
    while (true) {
      try {
        let r = await fetch(e, t);
        if (!$e.includes(r.status) || ++n > V) {
          return r;
        }
      } catch (e) {
        if (t?.signal?.aborted || ++n > V) {
          throw e;
        }
      }
      await He(n);
    }
  };
  et = class {
    read(e, t) {
      for (let n of this.chunks) {
        if (e < n.start) {
          break;
        }
        if (e > n.end) {
          continue;
        }
        if (e + t > n.end) {
          break;
        }
        let r = e - n.start;
        let i = r + t;
        return n.data.slice(r, i);
      }
      throw Error(`Missing data`);
    }
    write(e, t) {
      let n = e;
      let r = n + t.length;
      let i = 0;
      let a = this.chunks.length;
      for (; i < a; i++) {
        let e = this.chunks[i];
        h(e, `Missing chunk`);
        if (!(n > e.end)) {
          if (n > e.start) {
            let r = n - e.start;
            t = C(e.data.subarray(0, r), t);
            n = e.start;
          }
          break;
        }
      }
      for (; a > i; a--) {
        let e = this.chunks[a - 1];
        h(e, `Missing chunk`);
        if (!(r < e.start)) {
          if (r < e.end) {
            let n = r - e.start;
            let i = e.data.subarray(n);
            t = C(t, i);
            r = e.end;
          }
          break;
        }
      }
      let o = {
        start: n,
        end: r,
        data: t
      };
      let s = a - i;
      this.chunks.splice(i, s, o);
    }
    constructor() {
      M(this, `chunks`, []);
    }
  };
  U = class {
    async loadModel() {
      let [e] = await S(this.options.url, [this.options.range]);
      h(e, `Failed to load model`);
      return Ze.deserialize(e);
    }
    async getModel() {
      this.modelPromise ??= this.loadModel();
      this.model ??= await this.modelPromise;
      return this.model;
    }
    async lookupItems(e) {
      h(e.length === this.fields.length, `Invalid query length`);
      let t = await this.getModel();
      let n = e.reduce((e, t, n) => e.flatMap(e => {
        switch (t.type) {
          case `All`:
            return [e];
          case `Equals`:
            return this.queryEquals(e, t, n);
          case `NotEquals`:
            return this.queryNotEquals(e, t, n);
          case `LessThan`:
            return this.queryLessThan(e, t, n);
          case `GreaterThan`:
            return this.queryGreaterThan(e, t, n);
          case `Contains`:
            return this.queryContains(e, t, n);
          case `StartsWith`:
            return this.queryStartsWith(e, t, n);
          case `EndsWith`:
            return this.queryEndsWith(e, t, n);
          default:
            g(t);
        }
      }), [t.entries]);
      let r = [];
      for (let e of n) {
        for (let t of e) {
          let e = {};
          for (let n = 0; n < this.options.fieldNames.length; n++) {
            let r = this.options.fieldNames[n];
            e[r] = t.values[n];
          }
          r.push({
            pointer: t.pointer.toString(),
            data: e
          });
        }
      }
      return r;
    }
    queryEquals(e, t, n) {
      let r = this.getLeftMost(e, n, t.value);
      let i = this.getRightMost(e, n, t.value);
      let a = e.slice(r, i + 1);
      if (a.length > 0) {
        return [a];
      } else {
        return [];
      }
    }
    queryNotEquals(e, t, n) {
      let r = this.getLeftMost(e, n, t.value);
      let i = this.getRightMost(e, n, t.value);
      let a = [];
      let o = e.slice(0, r);
      if (o.length > 0) {
        a.push(o);
      }
      let s = e.slice(i + 1);
      if (s.length > 0) {
        a.push(s);
      }
      return a;
    }
    queryLessThan(e, t, n) {
      let r = this.getRightMost(e, n, null);
      e = e.slice(r + 1);
      if (t.inclusive) {
        let r = this.getRightMost(e, n, t.value);
        let i = e.slice(0, r + 1);
        if (i.length > 0) {
          return [i];
        } else {
          return [];
        }
      }
      let i = this.getLeftMost(e, n, t.value);
      let a = e.slice(0, i);
      if (a.length > 0) {
        return [a];
      } else {
        return [];
      }
    }
    queryGreaterThan(e, t, n) {
      let r = this.getRightMost(e, n, null);
      e = e.slice(r + 1);
      if (t.inclusive) {
        let r = this.getLeftMost(e, n, t.value);
        let i = e.slice(r);
        if (i.length > 0) {
          return [i];
        } else {
          return [];
        }
      }
      let i = this.getRightMost(e, n, t.value);
      let a = e.slice(i + 1);
      if (a.length > 0) {
        return [a];
      } else {
        return [];
      }
    }
    queryContains(e, t, n) {
      return this.findItems(e, n, e => {
        if (e?.type !== p.String || t.value?.type !== p.String) {
          return false;
        }
        let n = e.value;
        let r = t.value.value;
        if (this.collation.type === 0) {
          n = n.toLowerCase();
          r = r.toLowerCase();
        }
        return n.includes(r);
      });
    }
    queryStartsWith(e, t, n) {
      return this.findItems(e, n, e => {
        if (e?.type !== p.String || t.value?.type !== p.String) {
          return false;
        }
        let n = e.value;
        let r = t.value.value;
        if (this.collation.type === 0) {
          n = n.toLowerCase();
          r = r.toLowerCase();
        }
        return n.startsWith(r);
      });
    }
    queryEndsWith(e, t, n) {
      return this.findItems(e, n, e => {
        if (e?.type !== p.String || t.value?.type !== p.String) {
          return false;
        }
        let n = e.value;
        let r = t.value.value;
        if (this.collation.type === 0) {
          n = n.toLowerCase();
          r = r.toLowerCase();
        }
        return n.endsWith(r);
      });
    }
    getLeftMost(e, t, n) {
      let r = 0;
      let i = e.length;
      while (r < i) {
        let a = r + i >> 1;
        let o = e[a].values[t];
        if (w.compare(o, n, this.collation) < 0) {
          r = a + 1;
        } else {
          i = a;
        }
      }
      return r;
    }
    getRightMost(e, t, n) {
      let r = 0;
      let i = e.length;
      while (r < i) {
        let a = r + i >> 1;
        let o = e[a].values[t];
        if (w.compare(o, n, this.collation) > 0) {
          i = a;
        } else {
          r = a + 1;
        }
      }
      return i - 1;
    }
    findItems(e, t, n) {
      let r = [];
      let i = 0;
      for (let a = 0; a < e.length; a++) {
        let o = e[a].values[t];
        if (!n(o)) {
          if (i < a) {
            let t = e.slice(i, a);
            r.push(t);
          }
          i = a + 1;
        }
      }
      if (i < e.length) {
        let t = e.slice(i);
        r.push(t);
      }
      return r;
    }
    constructor(e) {
      M(this, `options`, e);
      M(this, `schema`);
      M(this, `fields`);
      M(this, `supportedLookupTypes`, [`All`, `Equals`, `NotEquals`, `LessThan`, `GreaterThan`, `Contains`, `StartsWith`, `EndsWith`]);
      M(this, `modelPromise`);
      M(this, `model`);
      M(this, `collation`);
      let t = {};
      let n = [];
      for (let e of this.options.fieldNames) {
        let r = this.options.collectionSchema[e];
        h(r, `Missing definition for field`, e);
        t[e] = r;
        n.push({
          type: `Identifier`,
          name: e
        });
      }
      this.schema = t;
      this.fields = n;
      this.collation = this.options.collation;
    }
  };
  W = class e {
    static read(t) {
      let n = new e();
      let r = t.readUint16();
      for (let e = 0; e < r; e++) {
        let e = t.readString();
        let r = w.read(t);
        n.setField(e, r);
      }
      return n;
    }
    write(e) {
      e.writeUint16(this.fields.size);
      for (let [t, n] of this.fields) {
        e.writeString(t);
        w.write(e, n);
      }
    }
    getData() {
      let e = {};
      for (let [t, n] of this.fields) {
        e[t] = n;
      }
      return e;
    }
    setField(e, t) {
      this.fields.set(e, t);
    }
    getField(e) {
      return this.fields.get(e);
    }
    constructor() {
      M(this, `fields`, new Map());
    }
  };
  tt = class {
    scanItems() {
      this.itemsPromise ??= H(this.url).then(async e => {
        if (!e.ok) {
          throw Error(`Request failed: ${e.status} ${e.statusText}`);
        }
        let t = await e.arrayBuffer();
        let n = new P(new Uint8Array(t));
        let r = [];
        let i = n.readUint32();
        for (let e = 0; e < i; e++) {
          let e = n.getOffset();
          let t = W.read(n);
          let i = n.getOffset() - e;
          let a = new B(this.id, e, i).toString();
          let o = {
            pointer: a,
            data: t.getData()
          };
          this.itemLoader.prime(a, o);
          r.push(o);
        }
        return r;
      });
      return this.itemsPromise;
    }
    resolveItem(e) {
      return this.itemLoader.load(e);
    }
    constructor(e, t) {
      M(this, `id`, e);
      M(this, `url`, t);
      M(this, `itemsPromise`);
      M(this, `itemLoader`, new qe.default(async e => {
        let t = e.map(e => {
          let t = B.fromString(e);
          return {
            from: t.offset,
            to: t.offset + t.length
          };
        });
        return (await S(this.url, t)).map((t, n) => {
          let r = new P(t);
          let i = W.read(r);
          let a = e[n];
          h(a, `Missing pointer`);
          return {
            pointer: a,
            data: i.getData()
          };
        });
      }, {
        maxBatchSize: 250
      }));
    }
  };
  nt = class {
    async scanItems() {
      return (await Promise.all(this.chunks.map(async e => e.scanItems()))).flat();
    }
    resolveItems(e) {
      return Promise.all(e.map(e => {
        let t = B.fromString(e);
        let n = this.chunks[t.chunkId];
        h(n, `Missing chunk`);
        return n.resolveItem(e);
      }));
    }
    compareItems(e, t) {
      let n = B.fromString(e.pointer);
      let r = B.fromString(t.pointer);
      return n.compare(r);
    }
    compareValues(e, t, n) {
      return w.compare(e, t, n);
    }
    constructor(e) {
      M(this, `options`, e);
      M(this, `id`);
      M(this, `schema`);
      M(this, `indexes`);
      M(this, `resolveRichText`);
      M(this, `resolveVectorSetItem`);
      M(this, `chunks`);
      this.chunks = this.options.chunks.map((e, t) => new tt(t, e));
      this.schema = e.schema;
      this.indexes = e.indexes;
      this.resolveRichText = e.resolveRichText;
      this.resolveVectorSetItem = e.resolveVectorSetItem;
      this.id = e.id;
    }
  };
});
function it(e) {
  return typeof e == `object` && !!e && !o(e) && st in e;
}
function at(e, ...t) {
  if (!e) {
    throw Error(`Assertion Error${t.length > 0 ? `: ${t.join(` `)}` : ``}`);
  }
}
function ot(e) {
  let t = new Map();
  return n => {
    let i = t.get(n);
    if (i) {
      return i;
    }
    let o = function t(n) {
      switch (n[0]) {
        case 1:
          {
            let [, ...e] = n;
            return c(r, undefined, ...e.map(t));
          }
        case 2:
          {
            let [, e, ...r] = n;
            return c(ee, e, ...r.map(t));
          }
        case 3:
          {
            let [, r, i, o, s] = n;
            for (let e of o) {
              let n = i[e];
              if (n) {
                i[e] = t(n);
              }
            }
            for (let t of s) {
              let n = i[t];
              if (typeof n != `string`) {
                continue;
              }
              let r = e[n];
              if (r) {
                if (it(r)) {
                  r.preload();
                }
                i[t] = r;
              }
            }
            let c = e[r];
            at(c, `Module not found`);
            if (it(c)) {
              c.preload();
            }
            return a(te, {
              componentIdentifier: r,
              children: e => a(ne, {
                component: c,
                props: {
                  ...e,
                  ...i
                }
              })
            });
          }
        case 4:
          {
            let [, e, r, ...i] = n;
            let a = i.map(t);
            return c(e === `a` ? l.a : e, r, ...a);
          }
        case 5:
          {
            let [, e] = n;
            return e;
          }
      }
    }(JSON.parse(n));
    t.set(n, o);
    return o;
  };
}
var G;
var st;
var ct;
var lt = e(() => {
  n();
  s();
  f();
  t();
  if (i !== undefined) {
    i.requestIdleCallback;
  }
  st = `preload`;
  (G = ct || {})[G.Fragment = 1] = `Fragment`;
  G[G.Link = 2] = `Link`;
  G[G.Module = 3] = `Module`;
  G[G.Tag = 4] = `Tag`;
  G[G.Text = 5] = `Text`;
  ct = G;
});
var K;
var ut;
var q;
var dt;
var ft;
var pt;
var mt;
var ht;
var J;
var gt;
var _t;
var vt;
var yt;
var bt;
var xt;
var St;
var Ct;
var wt;
var Tt;
var Et;
var Dt;
var Y;
var Ot;
var kt;
var At;
var jt;
var X;
var Z;
var Q;
var Mt;
var Nt;
var $;
var Pt = e(() => {
  f();
  rt();
  lt();
  K = {
    aYWqpU4v5: {
      isNullable: true,
      type: p.String
    },
    createdAt: {
      isNullable: true,
      type: p.Date
    },
    dsJKK217i: {
      isNullable: true,
      type: p.String
    },
    hCE6YvMt0: {
      isNullable: true,
      type: p.String
    },
    id: {
      isNullable: false,
      type: p.String
    },
    illkHR6Ux: {
      isNullable: true,
      type: p.String
    },
    LM37s6vJ4: {
      isNullable: true,
      type: p.String
    },
    lW1QFDLOr: {
      isNullable: true,
      type: p.String
    },
    M7w0pUCTv: {
      isNullable: true,
      type: p.String
    },
    nextItemId: {
      isNullable: true,
      type: p.String
    },
    P4NOeBcat: {
      isNullable: true,
      type: p.String
    },
    previousItemId: {
      isNullable: true,
      type: p.String
    },
    RkeemJK4r: {
      isNullable: true,
      type: p.String
    },
    rsPRJgB5m: {
      isNullable: true,
      type: p.RichText
    },
    S_tvQofKh: {
      isNullable: true,
      type: p.String
    },
    S3ca1umTY: {
      isNullable: true,
      type: p.String
    },
    updatedAt: {
      isNullable: true,
      type: p.Date
    },
    wUlKujpxw: {
      isNullable: true,
      type: p.File
    },
    xv1r9oqnZ: {
      isNullable: true,
      type: p.Enum
    },
    ZbChU2ZyI: {
      isNullable: true,
      type: p.ResponsiveImage
    }
  };
  ut = [`id`];
  q = {
    type: 1
  };
  dt = [`previousItemId`];
  ft = [`nextItemId`];
  pt = [`id`, `illkHR6Ux`];
  mt = [`illkHR6Ux`, `id`];
  ht = [`aYWqpU4v5`];
  J = {
    type: 0
  };
  gt = [`illkHR6Ux`];
  _t = [`LM37s6vJ4`];
  vt = [`S3ca1umTY`];
  yt = [`ZbChU2ZyI`];
  bt = [`wUlKujpxw`];
  xt = [`M7w0pUCTv`];
  St = [`dsJKK217i`];
  Ct = [`xv1r9oqnZ`];
  wt = [`S_tvQofKh`];
  Tt = [`P4NOeBcat`];
  Et = [`RkeemJK4r`];
  Dt = [`rsPRJgB5m`];
  Y = [`hCE6YvMt0`];
  Ot = [`lW1QFDLOr`];
  kt = [];
  At = e => {
    let t = kt[e];
    if (t) {
      return t().then(e => e.default);
    }
  };
  jt = ot({});
  X = new u();
  Z = {
    collectionByLocaleId: {
      default: new nt({
        chunks: [new URL(`./AKY6DYKHo-chunk-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)],
        id: `596bbccf-a637-42d7-bd3c-e5efbd34e9c0default`,
        indexes: [new U({
          collation: q,
          collectionSchema: K,
          fieldNames: ut,
          range: {
            from: 0,
            to: 121
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: q,
          collectionSchema: K,
          fieldNames: dt,
          range: {
            from: 121,
            to: 241
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: q,
          collectionSchema: K,
          fieldNames: ft,
          range: {
            from: 241,
            to: 357
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: q,
          collectionSchema: K,
          fieldNames: pt,
          range: {
            from: 357,
            to: 537
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: q,
          collectionSchema: K,
          fieldNames: mt,
          range: {
            from: 537,
            to: 717
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: ht,
          range: {
            from: 717,
            to: 835
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: gt,
          range: {
            from: 835,
            to: 953
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: _t,
          range: {
            from: 953,
            to: 1126
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: vt,
          range: {
            from: 1126,
            to: 1234
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: yt,
          range: {
            from: 1234,
            to: 3816
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: bt,
          range: {
            from: 3816,
            to: 4179
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: xt,
          range: {
            from: 4179,
            to: 4320
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: St,
          range: {
            from: 4320,
            to: 4500
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: Ct,
          range: {
            from: 4500,
            to: 4628
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: wt,
          range: {
            from: 4628,
            to: 4759
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: Tt,
          range: {
            from: 4759,
            to: 4929
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: Et,
          range: {
            from: 4929,
            to: 5110
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: Dt,
          range: {
            from: 5110,
            to: 8310
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: Y,
          range: {
            from: 8310,
            to: 8574
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        }), new U({
          collation: J,
          collectionSchema: K,
          fieldNames: Ot,
          range: {
            from: 8574,
            to: 8674
          },
          url: new URL(`./AKY6DYKHo-indexes-default-0.framercms`, `https://framerusercontent.com/modules/2qmWttDgFLDl0chTsGZB/FtWT2LZRoEsKJtjAH6pF/AKY6DYKHo.js`).href.replace(`/modules/`, `/cms/`)
        })],
        resolveRichText: jt,
        resolveVectorSetItem: At,
        schema: K
      })
    },
    displayName: `Selected Work`,
    id: `596bbccf-a637-42d7-bd3c-e5efbd34e9c0`
  };
  d(Z, {
    aYWqpU4v5: {
      defaultValue: ``,
      title: `Title`,
      type: p.String
    },
    illkHR6Ux: {
      preventLocalization: false,
      title: `Slug`,
      type: p.String
    },
    LM37s6vJ4: {
      defaultValue: ``,
      title: `Project`,
      type: p.String
    },
    S3ca1umTY: {
      defaultValue: ``,
      title: `Year`,
      type: p.String
    },
    ZbChU2ZyI: {
      title: `Image`,
      type: p.ResponsiveImage
    },
    wUlKujpxw: {
      allowedFileTypes: [`.mp4`, `.webm`, `.mov`],
      title: `Clip`,
      type: p.File
    },
    M7w0pUCTv: {
      defaultValue: ``,
      title: `Discipline`,
      type: p.String
    },
    dsJKK217i: {
      defaultValue: ``,
      title: `Eyebrow`,
      type: p.String
    },
    xv1r9oqnZ: {
      defaultValue: `ygoZxNFJ7`,
      options: [`ygoZxNFJ7`, `fmrT2jdE3`, `AlO3Z2Eg3`, `zpGGP2I42`, `gEGfhEg_s`, `Kn1PVIGJ9`, `n6J3ZJH9k`, `OEMBSTMng`, `BriHNy_nS`],
      optionTitles: [`center center`, `center top`, `center bottom`, `left center`, `right center`, `left top`, `right top`, `left bottom`, `right bottom`],
      title: `Focal Point`,
      type: p.Enum
    },
    S_tvQofKh: {
      defaultValue: ``,
      title: `Client`,
      type: p.String
    },
    P4NOeBcat: {
      defaultValue: ``,
      title: `Spec`,
      type: p.String
    },
    RkeemJK4r: {
      defaultValue: ``,
      title: `Deliverables`,
      type: p.String
    },
    rsPRJgB5m: {
      defaultValue: `<p dir="auto"><br class="trailing-break"></p>`,
      title: `Story`,
      type: p.RichText
    },
    hCE6YvMt0: {
      defaultValue: ``,
      title: `Full Film`,
      type: p.String
    },
    lW1QFDLOr: {
      defaultValue: ``,
      title: `Index`,
      type: p.String
    },
    createdAt: {
      title: `Created`,
      type: p.Date
    },
    updatedAt: {
      title: `Updated`,
      type: p.Date
    },
    previousItemId: {
      dataIdentifier: `local-module:collection/AKY6DYKHo:default`,
      title: `Previous`,
      type: p.CollectionReference
    },
    nextItemId: {
      dataIdentifier: `local-module:collection/AKY6DYKHo:default`,
      title: `Next`,
      type: p.CollectionReference
    }
  });
  Q = (e, t) => {
    t?.fallback;
    switch (e) {
      case `ygoZxNFJ7`:
        return `center center`;
      case `fmrT2jdE3`:
        return `center top`;
      case `AlO3Z2Eg3`:
        return `center bottom`;
      case `zpGGP2I42`:
        return `left center`;
      case `gEGfhEg_s`:
        return `right center`;
      case `Kn1PVIGJ9`:
        return `left top`;
      case `n6J3ZJH9k`:
        return `right top`;
      case `OEMBSTMng`:
        return `left bottom`;
      case `BriHNy_nS`:
        return `right bottom`;
      default:
        return ``;
    }
  };
  Mt = {
    xv1r9oqnZ: Q
  };
  Nt = {
    async getSlugByRecordId(e, t) {
      let [n] = await X.query({
        from: {
          data: Z,
          type: `Collection`
        },
        limit: {
          type: `LiteralValue`,
          value: 1
        },
        select: [{
          name: `illkHR6Ux`,
          type: `Identifier`
        }],
        where: {
          left: {
            name: `id`,
            type: `Identifier`
          },
          operator: `==`,
          right: {
            type: `LiteralValue`,
            value: e
          },
          type: `BinaryOperation`
        }
      }, t);
      return n?.illkHR6Ux;
    },
    async getRecordIdBySlug(e, t) {
      let [n] = await X.query({
        from: {
          data: Z,
          type: `Collection`
        },
        limit: {
          type: `LiteralValue`,
          value: 1
        },
        select: [{
          name: `id`,
          type: `Identifier`
        }],
        where: {
          left: {
            name: `illkHR6Ux`,
            type: `Identifier`
          },
          operator: `==`,
          right: {
            type: `LiteralValue`,
            value: e
          },
          type: `BinaryOperation`
        }
      }, t);
      return n?.id;
    }
  };
  $ = {
    exports: {
      utils: {
        type: `variable`,
        annotations: {
          framerContractVersion: `1`
        }
      },
      xv1r9oqnZToDisplayName: {
        type: `variable`,
        annotations: {
          framerContractVersion: `1`
        }
      },
      enumToDisplayNameFunctions: {
        type: `variable`,
        annotations: {
          framerContractVersion: `1`
        }
      },
      default: {
        type: `data`,
        name: `data`,
        annotations: {
          framerEnumToDisplayNameUtils: `2`,
          framerCollectionUtils: `1`,
          framerSlug: `illkHR6Ux`,
          framerRecordIdKey: `id`,
          framerAutoSizeImages: `true`,
          framerColorSyntax: `false`,
          framerContractVersion: `1`,
          framerCollectionId: `AKY6DYKHo`,
          framerData: `true`
        }
      },
      __FramerMetadata__: {
        type: `variable`
      }
    }
  };
});
export { Nt as a, Pt as i, $ as n, Q as o, Mt as r, Z as t };
//# sourceMappingURL=AKY6DYKHo.RELOscrx.mjs.map