import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import { A as t, C as n, D as r, I as i, M as a, N as o, P as s, R as c, _ as l, c as u, g as d, j as f, k as p, l as m, o as h, v as ee } from "./react.D20wc1Tc.mjs";
import { C as g, a as _, r as te, t as ne } from "./motion.BKNsybgV.mjs";
import { D as v, Dt as re, F as y, I as b, M as x, Tt as S, W as ie, Z as C, _ as ae, _t as oe, j as w, lt as se, o as T, w as E, wt as ce } from "./framer.CWQx4mjv.mjs";
var D;
var O;
var le;
var ue;
var k = e(() => {
  C();
  b.loadFonts([`BI;BDO Grotesk/variable/v0`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]);
  D = [{
    defaultValue: 400,
    maxValue: 900,
    minValue: 300,
    name: `Weight`,
    tag: `wght`
  }];
  O = [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: D,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
      weight: `400`
    }]
  }];
  le = [`.framer-VGkRY .framer-styles-preset-133opzl:not(.rich-text-wrapper), .framer-VGkRY .framer-styles-preset-133opzl.rich-text-wrapper p { --framer-font-family: "BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 11px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.05em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-976f1e54-5ebf-4616-8520-75ce55533f3f); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`];
  ue = `framer-VGkRY`;
});
function A(e, ...t) {
  let n = {};
  t?.forEach(t => t && Object.assign(n, e[t]));
  return n;
}
var de;
var j;
var M;
var fe;
var pe;
var N;
var me;
var P;
var he;
var F;
var ge = e(() => {
  h();
  C();
  ne();
  n();
  de = {
    R3bzOQFCW: {
      hover: true
    }
  };
  j = `framer-Heb67`;
  M = {
    R3bzOQFCW: `framer-v-5wyson`
  };
  fe = {
    delay: 0,
    duration: 0.4,
    ease: [0.42, 0, 0.58, 1],
    type: `tween`
  };
  pe = (e, t) => `translateX(-50%) ${t}`;
  N = ({
    value: e,
    children: n
  }) => {
    let r = p(_);
    let i = e ?? r.transition;
    let a = t(() => ({
      ...r,
      transition: i
    }), [JSON.stringify(i)]);
    return u(_.Provider, {
      value: a,
      children: n
    });
  };
  me = g.create(o);
  P = ({
    height: e,
    id: t,
    link: n,
    width: r,
    ...i
  }) => ({
    ...i,
    NVPnDHS03: n ?? i.NVPnDHS03
  });
  he = (e, t) => e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`);
  F = S(d(function (e, t) {
    let n = r(null);
    let i = t ?? n;
    let a = ee();
    let {
      activeLocale: s,
      setLocale: c
    } = oe();
    se();
    let {
      style: l,
      className: d,
      layoutId: f,
      variant: p,
      NVPnDHS03: h,
      ..._
    } = P(e);
    let {
      baseVariant: ne,
      classNames: re,
      clearLoadingGesture: b,
      gestureHandlers: x,
      gestureVariant: S,
      isLoading: ie,
      setGestureState: C,
      setVariant: w,
      variants: T
    } = ce({
      defaultVariant: `R3bzOQFCW`,
      enabledGestures: de,
      ref: i,
      variant: p,
      variantClassNames: M
    });
    let E = he(e, T);
    let D = y(j);
    return u(te, {
      id: f ?? a,
      children: u(me, {
        animate: T,
        initial: false,
        children: u(N, {
          value: fe,
          children: u(ae, {
            href: h,
            motionChild: true,
            nodeId: `R3bzOQFCW`,
            openInNewTab: false,
            scopeId: `KyOl8ReqQ`,
            smoothScroll: true,
            children: m(g.a, {
              ..._,
              ...x,
              className: `${y(D, `framer-5wyson`, d, re)} framer-pq9xsi`,
              "data-framer-name": `Default`,
              "data-reset": `button`,
              layoutDependency: E,
              layoutId: `R3bzOQFCW`,
              ref: i,
              style: {
                backgroundColor: `var(--token-2c24b3dc-e328-4bf7-8cda-5d32f6fcebca, rgb(219, 57, 3))`,
                borderBottomLeftRadius: 100,
                borderBottomRightRadius: 100,
                borderTopLeftRadius: 100,
                borderTopRightRadius: 100,
                ...l
              },
              variants: {
                "R3bzOQFCW-hover": {
                  backgroundColor: `var(--token-fbec743a-d1aa-4cc2-a204-f93d2b0ca378, rgb(239, 0, 8))`
                }
              },
              ...A({
                "R3bzOQFCW-hover": {
                  "data-framer-name": undefined
                }
              }, ne, S),
              children: [u(g.div, {
                className: `framer-12yq7d4`,
                "data-framer-name": `Dot`,
                layoutDependency: E,
                layoutId: `FmFqduJYS`,
                style: {
                  backgroundColor: `var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5)`,
                  borderBottomLeftRadius: 100,
                  borderBottomRightRadius: 100,
                  borderTopLeftRadius: 100,
                  borderTopRightRadius: 100
                }
              }), m(g.div, {
                className: `framer-188a5vf`,
                "data-framer-name": `Text`,
                layoutDependency: E,
                layoutId: `FfPcCbibg`,
                children: [u(v, {
                  __fromCanvasComponent: true,
                  children: u(o, {
                    children: u(g.p, {
                      dir: `auto`,
                      style: {
                        "--font-selector": `Qkk7QkRPIEdyb3Rlc2svdmFyaWFibGUvdjA=`,
                        "--framer-font-family": `"BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif`,
                        "--framer-font-size": `13px`,
                        "--framer-letter-spacing": `-0.05em`,
                        "--framer-line-height": `20px`,
                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5))`
                      },
                      children: `Book a call`
                    })
                  }),
                  className: `framer-17dffc0`,
                  fonts: [`BI;BDO Grotesk/variable/v0`],
                  layoutDependency: E,
                  layoutId: `IHHk2Bcnb`,
                  style: {
                    "--extracted-r6o4lv": `var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5)`
                  },
                  verticalAlignment: `top`,
                  withExternalLayout: true
                }), u(v, {
                  __fromCanvasComponent: true,
                  children: u(o, {
                    children: u(g.p, {
                      dir: `auto`,
                      style: {
                        "--font-selector": `Qkk7QkRPIEdyb3Rlc2svdmFyaWFibGUvdjA=`,
                        "--framer-font-family": `"BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif`,
                        "--framer-font-size": `15px`,
                        "--framer-letter-spacing": `-0.05em`,
                        "--framer-line-height": `20px`,
                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5))`
                      },
                      children: `Let’s roll`
                    })
                  }),
                  className: `framer-460ut6`,
                  fonts: [`BI;BDO Grotesk/variable/v0`],
                  layoutDependency: E,
                  layoutId: `o1OC0iWKd`,
                  style: {
                    "--extracted-r6o4lv": `var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5)`
                  },
                  transformTemplate: pe,
                  verticalAlignment: `top`,
                  withExternalLayout: true
                })]
              }), u(g.div, {
                className: `framer-1tio0g8`,
                "data-framer-name": `Dot`,
                layoutDependency: E,
                layoutId: `dhP1yfw1O`,
                style: {
                  backgroundColor: `var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5)`,
                  borderBottomLeftRadius: 100,
                  borderBottomRightRadius: 100,
                  borderTopLeftRadius: 100,
                  borderTopRightRadius: 100
                }
              })]
            })
          })
        })
      })
    });
  }), [`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`, `.framer-Heb67.framer-pq9xsi, .framer-Heb67 .framer-pq9xsi { display: block; }`, `.framer-Heb67.framer-5wyson { align-content: center; align-items: center; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: center; overflow: var(--overflow-clip-fallback, clip); padding: 6px 14px 5px 14px; position: relative; text-decoration: none; width: 107px; will-change: var(--framer-will-change-override, transform); }`, `.framer-Heb67 .framer-12yq7d4 { flex: none; height: 8px; position: relative; width: 8px; }`, `.framer-Heb67 .framer-188a5vf { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 10px; height: min-content; justify-content: center; overflow: visible; padding: 0px; position: relative; width: min-content; }`, `.framer-Heb67 .framer-17dffc0 { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`, `.framer-Heb67 .framer-460ut6 { bottom: -40px; flex: none; height: auto; left: 34%; position: absolute; white-space: pre; width: auto; z-index: 1; }`, `.framer-Heb67 .framer-1tio0g8 { flex: none; height: 8px; position: absolute; right: -24px; top: calc(51.61290322580647% - 8px / 2); width: 8px; z-index: 1; }`, `.framer-Heb67.framer-v-5wyson.hover .framer-12yq7d4 { left: -24px; position: absolute; top: calc(51.61290322580647% - 8px / 2); z-index: 1; }`, `.framer-Heb67.framer-v-5wyson.hover .framer-1tio0g8 { position: relative; right: unset; top: unset; }`], `framer-Heb67`);
  F.displayName = `Book Button`;
  F.defaultProps = {
    height: 31,
    width: 107
  };
  x(F, {
    NVPnDHS03: {
      title: `Link`,
      type: T.Link
    }
  });
  w(F, [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: [{
        defaultValue: 400,
        maxValue: 900,
        minValue: 300,
        name: `Weight`,
        tag: `wght`
      }],
      weight: `400`
    }]
  }], {
    supportsExplicitInterCodegen: true
  });
});
function _e(e, ...t) {
  let n = {};
  t?.forEach(t => t && Object.assign(n, e[t]));
  return n;
}
var ve;
var ye;
var be;
var xe;
var Se;
var Ce;
var we;
var Te;
var Ee;
var I;
var De = e(() => {
  h();
  C();
  ne();
  n();
  ve = {
    UMdlKqyYj: {
      hover: true
    }
  };
  ye = `framer-7SHbk`;
  be = {
    UMdlKqyYj: `framer-v-1fn0uak`
  };
  xe = {
    bounce: 0.2,
    delay: 0,
    duration: 0.4,
    type: `spring`
  };
  Se = {
    delay: 0,
    duration: 0.2,
    ease: [0.42, 0, 0.58, 1],
    type: `tween`
  };
  Ce = ({
    value: e,
    children: n
  }) => {
    let r = p(_);
    let i = e ?? r.transition;
    let a = t(() => ({
      ...r,
      transition: i
    }), [JSON.stringify(i)]);
    return u(_.Provider, {
      value: a,
      children: n
    });
  };
  we = g.create(o);
  Te = ({
    height: e,
    id: t,
    index: n,
    label: r,
    link: i,
    width: a,
    ...o
  }) => ({
    ...o,
    aSn9dfh1C: r ?? o.aSn9dfh1C ?? `Work`,
    E13QQRAQh: n ?? o.E13QQRAQh ?? `01`,
    VJj1i0OmX: i ?? o.VJj1i0OmX
  });
  Ee = (e, t) => e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`);
  I = S(d(function (e, t) {
    let n = r(null);
    let i = t ?? n;
    let a = ee();
    let {
      activeLocale: s,
      setLocale: c
    } = oe();
    se();
    let {
      style: l,
      className: d,
      layoutId: f,
      variant: p,
      aSn9dfh1C: h,
      E13QQRAQh: _,
      VJj1i0OmX: ne,
      ...re
    } = Te(e);
    let {
      baseVariant: b,
      classNames: x,
      clearLoadingGesture: S,
      gestureHandlers: ie,
      gestureVariant: C,
      isLoading: w,
      setGestureState: T,
      setVariant: E,
      variants: D
    } = ce({
      defaultVariant: `UMdlKqyYj`,
      enabledGestures: ve,
      ref: i,
      variant: p,
      variantClassNames: be
    });
    let O = Ee(e, D);
    let le = y(ye);
    return u(te, {
      id: f ?? a,
      children: u(we, {
        animate: D,
        initial: false,
        children: u(Ce, {
          value: xe,
          children: u(ae, {
            href: ne,
            motionChild: true,
            nodeId: `UMdlKqyYj`,
            scopeId: `yRtlJwbNw`,
            smoothScroll: true,
            children: m(g.a, {
              ...re,
              ...ie,
              className: `${y(le, `framer-1fn0uak`, d, x)} framer-13oho15`,
              "data-framer-name": `Nav Link`,
              layoutDependency: O,
              layoutId: `UMdlKqyYj`,
              ref: i,
              style: {
                ...l
              },
              ..._e({
                "UMdlKqyYj-hover": {
                  "data-framer-name": undefined
                }
              }, b, C),
              children: [u(v, {
                __fromCanvasComponent: true,
                children: u(o, {
                  children: u(g.p, {
                    dir: `auto`,
                    style: {
                      "--font-selector": `Qkk7QkRPIEdyb3Rlc2svdmFyaWFibGUvdjA=`,
                      "--framer-font-family": `"BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif`,
                      "--framer-font-size": `13px`,
                      "--framer-letter-spacing": `-0.05em`,
                      "--framer-text-color": `var(--extracted-r6o4lv, var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5))`
                    },
                    children: `Label`
                  })
                }),
                className: `framer-1xr6ghp`,
                fonts: [`BI;BDO Grotesk/variable/v0`],
                layoutDependency: O,
                layoutId: `hGtfbF9sq`,
                style: {
                  "--extracted-r6o4lv": `var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5)`
                },
                text: h,
                verticalAlignment: `top`,
                withExternalLayout: true
              }), u(Ce, {
                value: Se,
                children: u(v, {
                  __fromCanvasComponent: true,
                  children: u(o, {
                    children: u(g.p, {
                      dir: `auto`,
                      style: {
                        "--font-selector": `Qkk7QkRPIEdyb3Rlc2svdmFyaWFibGUvdjA=`,
                        "--framer-font-family": `"BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif`,
                        "--framer-font-size": `10px`,
                        "--framer-letter-spacing": `-0.05em`,
                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-8b646fb5-b879-4bf8-90db-43941db912e6))`
                      },
                      children: `01`
                    })
                  }),
                  className: `framer-yf9q7m`,
                  fonts: [`BI;BDO Grotesk/variable/v0`],
                  layoutDependency: O,
                  layoutId: `zyDv3mc8D`,
                  style: {
                    "--extracted-r6o4lv": `var(--token-8b646fb5-b879-4bf8-90db-43941db912e6)`
                  },
                  text: _,
                  variants: {
                    "UMdlKqyYj-hover": {
                      "--extracted-r6o4lv": `var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5)`
                    }
                  },
                  verticalAlignment: `top`,
                  withExternalLayout: true,
                  ..._e({
                    "UMdlKqyYj-hover": {
                      children: u(o, {
                        children: u(g.p, {
                          dir: `auto`,
                          style: {
                            "--font-selector": `Qkk7QkRPIEdyb3Rlc2svdmFyaWFibGUvdjA=`,
                            "--framer-font-family": `"BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif`,
                            "--framer-font-size": `10px`,
                            "--framer-letter-spacing": `-0.05em`,
                            "--framer-text-color": `var(--extracted-r6o4lv, var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5))`
                          },
                          children: `01`
                        })
                      })
                    }
                  }, b, C)
                })
              })]
            })
          })
        })
      })
    });
  }), [`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`, `.framer-7SHbk.framer-13oho15, .framer-7SHbk .framer-13oho15 { display: block; }`, `.framer-7SHbk.framer-1fn0uak { align-content: flex-start; align-items: flex-start; cursor: pointer; display: flex; flex-direction: row; flex-wrap: nowrap; gap: 6px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; text-decoration: none; width: min-content; }`, `.framer-7SHbk .framer-1xr6ghp, .framer-7SHbk .framer-yf9q7m { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`], `framer-7SHbk`);
  I.displayName = `Nav Link`;
  I.defaultProps = {
    height: 16,
    width: 46
  };
  x(I, {
    aSn9dfh1C: {
      defaultValue: `Work`,
      title: `Label`,
      type: T.String
    },
    onaSn9dfh1CChange: {
      changes: `aSn9dfh1C`,
      type: T.ChangeHandler
    },
    E13QQRAQh: {
      defaultValue: `01`,
      title: `Index`,
      type: T.String
    },
    onE13QQRAQhChange: {
      changes: `E13QQRAQh`,
      type: T.ChangeHandler
    },
    VJj1i0OmX: {
      title: `Link`,
      type: T.Link
    }
  });
  w(I, [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: [{
        defaultValue: 400,
        maxValue: 900,
        minValue: 300,
        name: `Weight`,
        tag: `wght`
      }],
      weight: `400`
    }]
  }], {
    supportsExplicitInterCodegen: true
  });
});
var Oe;
var ke;
var Ae;
var je;
var Me = e(() => {
  C();
  b.loadFonts([`BI;BDO Grotesk/variable/v0`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]);
  Oe = [{
    defaultValue: 400,
    maxValue: 900,
    minValue: 300,
    name: `Weight`,
    tag: `wght`
  }];
  ke = [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: Oe,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
      weight: `400`
    }]
  }];
  Ae = [`.framer-8fd1z .framer-styles-preset-1krdf94:not(.rich-text-wrapper), .framer-8fd1z .framer-styles-preset-1krdf94.rich-text-wrapper p { --framer-font-family: "BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 12px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-355ecbff-efda-4623-97c4-59c719f5d594); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`];
  je = `framer-8fd1z`;
});
var Ne;
var L;
var Pe;
var Fe = e(() => {
  C();
  b.loadFonts([]);
  Ne = [{
    explicitInter: true,
    fonts: []
  }];
  L = [`.framer-krtpN .framer-styles-preset-1r0z97i:not(.rich-text-wrapper), .framer-krtpN .framer-styles-preset-1r0z97i.rich-text-wrapper a { --framer-link-hover-text-color: var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5); --framer-link-text-color: var(--token-355ecbff-efda-4623-97c4-59c719f5d594); --framer-link-text-decoration: underline; --framer-link-text-decoration-color: var(--token-7aa5e6da-bd2c-4c60-9b70-102add5a2815); --framer-link-text-decoration-offset: 4px; transition-delay: 0s; transition-duration: 0.3s; transition-property: color,text-decoration-color,text-decoration-thickness,text-underline-offset; transition-timing-function: cubic-bezier(0.42, 0, 0.58, 1); }`];
  Pe = `framer-krtpN`;
});
var Ie;
var Le;
var Re;
var R;
var z = e(() => {
  C();
  b.loadFonts([`BI;BDO Grotesk/variable/v0`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]);
  Ie = [{
    defaultValue: 400,
    maxValue: 900,
    minValue: 300,
    name: `Weight`,
    tag: `wght`
  }];
  Le = [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: Ie,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
      weight: `400`
    }]
  }];
  Re = [`.framer-oat5y .framer-styles-preset-1rkt4j7:not(.rich-text-wrapper), .framer-oat5y .framer-styles-preset-1rkt4j7.rich-text-wrapper p { --framer-font-family: "BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 17px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: -0.05em; --framer-line-height: 1.45em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`];
  R = `framer-oat5y`;
});
var B;
var V;
var H;
var U;
var ze = e(() => {
  C();
  b.loadFonts([`BI;BDO Grotesk/variable/v0`, `Inter-Bold`, `Inter-BoldItalic`, `Inter-Italic`]);
  B = [{
    defaultValue: 400,
    maxValue: 900,
    minValue: 300,
    name: `Weight`,
    tag: `wght`
  }];
  V = [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: B,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/DpPBYI0sL4fYLgAkX8KXOPVt7c.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/4RAEQdEOrcnDkhHiiCbJOw92Lk.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/1K3W8DizY3v4emK8Mb08YHxTbs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/tUSCtfYVM1I1IchuyCwz9gDdQ.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/VgYFWiwsAC5OYxAycRXXvhze58.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/syRNPWzAMIrcJ3wIlPIP43KjQs.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/GIryZETIX4IFypco5pYZONKhJIo.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/H89BbHkbHDzlxZzxi8uPzTsp90.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/u6gJwDuwB143kpNK1T1MDKDWkMc.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/43sJ6MfOPh1LCJt46OvyDuSbA6o.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/wccHG0r4gBDAIRhfHiOlq6oEkqw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/WZ367JPwf9bRW6LdTHN8rXgSjw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/ia3uin3hQWqDrVloC1zEtYHWw.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/2A4Xx7CngadFGlVV4xrO06OBHY.woff2`,
      weight: `700`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/CfMzU8w2e7tHgF4T4rATMPuWosA.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/867QObYax8ANsfX4TGEVU9YiCM.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/Oyn2ZbENFdnW7mt2Lzjk1h9Zb9k.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/cdAe8hgZ1cMyLu9g005pAW3xMo.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/DOfvtmE1UplCq161m6Hj8CSQYg.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/pKRFNWFoZl77qYCAIp84lN1h944.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/tKtBcDnBMevsEEJKdNGhhkLzYo.woff2`,
      weight: `400`
    }]
  }];
  H = [`.framer-kDput .framer-styles-preset-1f50659:not(.rich-text-wrapper), .framer-kDput .framer-styles-preset-1f50659.rich-text-wrapper p { --framer-font-family: "BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif; --framer-font-family-bold: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-bold-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 11px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 700; --framer-font-weight-bold-italic: 700; --framer-font-weight-italic: 400; --framer-letter-spacing: 0em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 20px; --framer-text-alignment: start; --framer-text-color: var(--token-355ecbff-efda-4623-97c4-59c719f5d594); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: uppercase; }`];
  U = `framer-kDput`;
});
function Be(e, ...t) {
  let n = {};
  t?.forEach(t => t && Object.assign(n, e[t]));
  return n;
}
var W;
var Ve;
var He;
var Ue;
var We;
var G;
var K;
var q;
var Ge;
var Ke;
var qe;
var Je;
var Ye;
var Xe;
var Ze;
var Qe;
var J;
var Y;
var X;
var $e;
var Z;
var et;
var tt;
var nt;
var Q;
var $;
var rt = e(() => {
  h();
  C();
  ne();
  n();
  ze();
  W = re(g.div);
  Ve = [`kKckAl74f`, `Kw8lCK_uy`];
  He = `framer-92w9P`;
  Ue = {
    kKckAl74f: `framer-v-15scvjm`,
    Kw8lCK_uy: `framer-v-d9s88u`
  };
  We = {
    opacity: 0,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    x: 0,
    y: 14
  };
  G = {
    delay: 0,
    duration: 1.8,
    ease: [0.16, 1, 0.3, 1],
    type: `tween`
  };
  K = {
    opacity: 0,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    transition: G,
    x: 0,
    y: 14
  };
  q = {
    bounce: 0.2,
    delay: 0,
    duration: 0.4,
    type: `spring`
  };
  Ge = {
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 0,
    skewX: 0,
    skewY: 0,
    x: 0,
    y: 0
  };
  Ke = {
    delay: 0,
    duration: 1.4,
    ease: [0.16, 1, 0.3, 1],
    type: `tween`
  };
  qe = {
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 0,
    skewX: 0,
    skewY: 0,
    transition: Ke,
    x: 0,
    y: 0
  };
  Je = {
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    x: 0,
    y: 12
  };
  Ye = {
    delay: 0.1,
    duration: 1.7,
    ease: [0.16, 1, 0.3, 1],
    type: `tween`
  };
  Xe = {
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    transition: Ye,
    x: 0,
    y: 12
  };
  Ze = {
    opacity: 0,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 0.6,
    skewX: 0,
    skewY: 0,
    x: 0,
    y: 0
  };
  Qe = {
    delay: 0.2,
    duration: 1.7,
    ease: [0.16, 1, 0.3, 1],
    type: `tween`
  };
  J = {
    opacity: 0,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 0.6,
    skewX: 0,
    skewY: 0,
    transition: Qe,
    x: 0,
    y: 0
  };
  Y = (e, t) => `translateX(-50%) ${t}`;
  X = {
    delay: 0.3,
    duration: 1.7,
    ease: [0.16, 1, 0.3, 1],
    type: `tween`
  };
  $e = {
    opacity: 1,
    rotate: 0,
    rotateX: 0,
    rotateY: 0,
    scale: 1,
    skewX: 0,
    skewY: 0,
    transition: X,
    x: 0,
    y: 12
  };
  Z = ({
    value: e,
    children: n
  }) => {
    let r = p(_);
    let i = e ?? r.transition;
    let a = t(() => ({
      ...r,
      transition: i
    }), [JSON.stringify(i)]);
    return u(_.Provider, {
      value: a,
      children: n
    });
  };
  et = {
    Eyebrow: `kKckAl74f`,
    Phone: `Kw8lCK_uy`
  };
  tt = g.create(o);
  nt = ({
    eyebrowLeft: e,
    eyebrowRight: t,
    height: n,
    id: r,
    width: i,
    ...a
  }) => ({
    ...a,
    GB2wjAge3: e ?? a.GB2wjAge3 ?? `(02) — EDITED FOR`,
    variant: et[a.variant] ?? a.variant ?? `kKckAl74f`,
    ZARAHkuAK: t ?? a.ZARAHkuAK ?? `00:02:00:00`
  });
  Q = (e, t) => e.layoutDependency ? t.join(`-`) + e.layoutDependency : t.join(`-`);
  $ = S(d(function (e, t) {
    let n = r(null);
    let i = t ?? n;
    let a = ee();
    let {
      activeLocale: s,
      setLocale: c
    } = oe();
    se();
    let {
      style: l,
      className: d,
      layoutId: f,
      variant: p,
      GB2wjAge3: h,
      ZARAHkuAK: _,
      ...ne
    } = nt(e);
    let {
      baseVariant: re,
      classNames: b,
      clearLoadingGesture: x,
      gestureHandlers: S,
      gestureVariant: ie,
      isLoading: C,
      setGestureState: ae,
      setVariant: w,
      variants: T
    } = ce({
      cycleOrder: Ve,
      defaultVariant: `kKckAl74f`,
      ref: i,
      variant: p,
      variantClassNames: Ue
    });
    let E = Q(e, T);
    let D = y(He, U);
    let O = () => re !== `Kw8lCK_uy`;
    return u(te, {
      id: f ?? a,
      children: u(tt, {
        animate: T,
        initial: false,
        children: u(Z, {
          value: q,
          children: m(W, {
            ...ne,
            ...S,
            __framer__animate: {
              transition: G
            },
            __framer__animateOnce: true,
            __framer__enter: We,
            __framer__exit: K,
            __framer__styleAppearEffectEnabled: true,
            __framer__threshold: 0.5,
            __perspectiveFX: false,
            __smartComponentFX: true,
            __targetOpacity: 1,
            className: y(D, `framer-15scvjm`, d, b),
            "data-framer-name": `Eyebrow`,
            layoutDependency: E,
            layoutId: `kKckAl74f`,
            ref: i,
            style: {
              ...l
            },
            ...Be({
              Kw8lCK_uy: {
                "data-framer-name": `Phone`
              }
            }, re, ie),
            children: [u(g.div, {
              className: `framer-1y37smp`,
              "data-framer-name": `Eyebrow Line`,
              layoutDependency: E,
              layoutId: `ZGshDk9pS`,
              children: u(W, {
                __framer__animate: {
                  transition: Ke
                },
                __framer__animateOnce: true,
                __framer__enter: Ge,
                __framer__exit: qe,
                __framer__styleAppearEffectEnabled: true,
                __framer__threshold: 0.1,
                __perspectiveFX: false,
                __smartComponentFX: true,
                __targetOpacity: 1,
                className: `framer-182ymac`,
                "data-framer-name": `Line Fill`,
                layoutDependency: E,
                layoutId: `epEXig4_T`,
                style: {
                  backgroundColor: `var(--token-7aa5e6da-bd2c-4c60-9b70-102add5a2815)`
                }
              })
            }), m(g.div, {
              className: `framer-1r25lei`,
              layoutDependency: E,
              layoutId: `tc20bLRIv`,
              children: [m(W, {
                __framer__animate: {
                  transition: Ye
                },
                __framer__animateOnce: true,
                __framer__enter: Je,
                __framer__exit: Xe,
                __framer__styleAppearEffectEnabled: true,
                __framer__threshold: 0.5,
                __perspectiveFX: false,
                __smartComponentFX: true,
                __targetOpacity: 1,
                className: `framer-p98o79`,
                layoutDependency: E,
                layoutId: `alpKMhcoW`,
                children: [u(g.div, {
                  className: `framer-16dxd5z`,
                  layoutDependency: E,
                  layoutId: `RgWvsgVWP`,
                  style: {
                    backgroundColor: `var(--token-355ecbff-efda-4623-97c4-59c719f5d594, rgba(244, 242, 237, 0.6))`
                  }
                }), u(v, {
                  __fromCanvasComponent: true,
                  children: u(o, {
                    children: u(g.p, {
                      className: `framer-styles-preset-1f50659`,
                      "data-styles-preset": `gXOiZJ8Yq`,
                      dir: `auto`,
                      children: `(02) — EDITED FOR`
                    })
                  }),
                  className: `framer-1dye3q9`,
                  fonts: [`Inter`],
                  layoutDependency: E,
                  layoutId: `CXDKOKfk3`,
                  text: h,
                  verticalAlignment: `top`,
                  withExternalLayout: true
                })]
              }), O() && u(W, {
                __framer__animate: {
                  transition: Qe
                },
                __framer__animateOnce: true,
                __framer__enter: Ze,
                __framer__exit: J,
                __framer__styleAppearEffectEnabled: true,
                __framer__threshold: 0.5,
                __perspectiveFX: false,
                __smartComponentFX: true,
                __targetOpacity: 1,
                className: `framer-eu4qye`,
                layoutDependency: E,
                layoutId: `B3pXgjqjy`,
                transformTemplate: Y,
                children: u(v, {
                  __fromCanvasComponent: true,
                  children: u(o, {
                    children: u(g.p, {
                      dir: `auto`,
                      style: {
                        "--font-selector": `Qkk7QkRPIEdyb3Rlc2svdmFyaWFibGUvdjA=`,
                        "--framer-font-family": `"BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif`,
                        "--framer-text-color": `var(--extracted-r6o4lv, var(--token-355ecbff-efda-4623-97c4-59c719f5d594, rgba(244, 242, 237, 0.6)))`
                      },
                      children: `+`
                    })
                  }),
                  className: `framer-ypvb0n`,
                  fonts: [`BI;BDO Grotesk/variable/v0`],
                  layoutDependency: E,
                  layoutId: `SZZkVdrc4`,
                  style: {
                    "--extracted-r6o4lv": `var(--token-355ecbff-efda-4623-97c4-59c719f5d594, rgba(244, 242, 237, 0.6))`
                  },
                  verticalAlignment: `top`,
                  withExternalLayout: true
                })
              }), m(W, {
                __framer__animate: {
                  transition: X
                },
                __framer__animateOnce: true,
                __framer__enter: Je,
                __framer__exit: $e,
                __framer__styleAppearEffectEnabled: true,
                __framer__threshold: 0.5,
                __perspectiveFX: false,
                __smartComponentFX: true,
                __targetOpacity: 1,
                className: `framer-5x5rad`,
                layoutDependency: E,
                layoutId: `y5iuW9IOc`,
                children: [u(g.div, {
                  className: `framer-dvz1mu`,
                  layoutDependency: E,
                  layoutId: `ila1T7Kzl`,
                  style: {
                    backgroundColor: `var(--token-355ecbff-efda-4623-97c4-59c719f5d594, rgba(244, 242, 237, 0.6))`
                  }
                }), u(v, {
                  __fromCanvasComponent: true,
                  children: u(o, {
                    children: u(g.p, {
                      className: `framer-styles-preset-1f50659`,
                      "data-styles-preset": `gXOiZJ8Yq`,
                      dir: `auto`,
                      children: `00:02:00:00`
                    })
                  }),
                  className: `framer-lv6nuw`,
                  fonts: [`Inter`],
                  layoutDependency: E,
                  layoutId: `c6JCmkTYm`,
                  text: _,
                  verticalAlignment: `top`,
                  withExternalLayout: true
                })]
              })]
            })]
          })
        })
      })
    });
  }), [`@supports (aspect-ratio: 1) { body { --framer-aspect-ratio-supported: auto; } }`, `.framer-92w9P.framer-q4k0ry, .framer-92w9P .framer-q4k0ry { display: block; }`, `.framer-92w9P.framer-15scvjm { align-content: flex-start; align-items: flex-start; display: flex; flex-direction: column; flex-wrap: nowrap; gap: 0px; height: min-content; justify-content: flex-start; padding: 0px; position: relative; width: 1200px; }`, `.framer-92w9P .framer-1y37smp { flex: none; height: 1px; overflow: var(--overflow-clip-fallback, clip); position: relative; width: 100%; }`, `.framer-92w9P .framer-182ymac { flex: none; height: 100%; left: 0px; position: absolute; top: 0px; width: 100%; }`, `.framer-92w9P .framer-1r25lei { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: row; flex-wrap: nowrap; height: min-content; justify-content: space-between; padding: 0px 40px 0px 40px; position: relative; width: 100%; }`, `.framer-92w9P .framer-p98o79 { align-content: flex-start; align-items: flex-start; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 8px 0px 0px 0px; position: relative; width: min-content; }`, `.framer-92w9P .framer-16dxd5z, .framer-92w9P .framer-dvz1mu { flex: none; height: 10px; position: relative; width: 1px; }`, `.framer-92w9P .framer-1dye3q9, .framer-92w9P .framer-ypvb0n, .framer-92w9P .framer-lv6nuw { flex: none; height: auto; position: relative; white-space: pre; width: auto; }`, `.framer-92w9P .framer-eu4qye { align-content: center; align-items: center; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 8px; height: min-content; justify-content: flex-start; left: 50%; padding: 8px 0px 0px 0px; position: absolute; top: 0px; width: min-content; z-index: 1; }`, `.framer-92w9P .framer-5x5rad { align-content: flex-end; align-items: flex-end; display: flex; flex: none; flex-direction: column; flex-wrap: nowrap; gap: 12px; height: min-content; justify-content: flex-start; padding: 8px 0px 0px 0px; position: relative; width: min-content; }`, `.framer-92w9P.framer-v-d9s88u .framer-1r25lei { padding: 0px 20px 0px 20px; }`, ...H], `framer-92w9P`);
  $.displayName = `Section Eyebrow`;
  $.defaultProps = {
    height: 44,
    width: 1200
  };
  x($, {
    variant: {
      options: [`kKckAl74f`, `Kw8lCK_uy`],
      optionTitles: [`Eyebrow`, `Phone`],
      title: `Variant`,
      type: T.Enum
    },
    GB2wjAge3: {
      defaultValue: `(02) — EDITED FOR`,
      title: `Eyebrow Left`,
      type: T.String
    },
    onGB2wjAge3Change: {
      changes: `GB2wjAge3`,
      type: T.ChangeHandler
    },
    ZARAHkuAK: {
      defaultValue: `00:02:00:00`,
      title: `Eyebrow Right`,
      type: T.String
    },
    onZARAHkuAKChange: {
      changes: `ZARAHkuAK`,
      type: T.ChangeHandler
    }
  });
  w($, [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/5vvr9Vy74if2I6bQbJvbw7SY1pQ.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/EOr0mi4hNtlgWNn9if640EZzXCo.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/Y9k9QrlZAqio88Klkmbd8VoMQc.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/OYrD2tBIBPvoJXiIHnLoOXnY9M.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/JeYwfuaPfZHQhEG8U5gtPDZ7WQ.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/GrgcKwrN6d3Uz8EwcLHZxwEfC4.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/b6Y37FthZeALduNqHicBT6FutY.woff2`,
      weight: `400`
    }, {
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: [{
        defaultValue: 400,
        maxValue: 900,
        minValue: 300,
        name: `Weight`,
        tag: `wght`
      }],
      weight: `400`
    }]
  }, ...ie(V)], {
    supportsExplicitInterCodegen: true
  });
});
function it(e) {
  return String(Math.max(0, Math.floor(e))).padStart(4, `0`);
}
function at(e, t, n) {
  let r = [`reel`, `clapper`, `stand`, `popcorn`, `tripod`];
  let i = r[Math.floor(Math.random() * r.length)];
  let a = lt[i];
  let o = Math.round(Math.max(12, Math.min(n, a.minHeight + Math.random() * (a.maxHeight - a.minHeight))));
  return {
    id: e,
    x: t,
    width: i === `reel` ? o : a.width,
    height: o,
    type: i
  };
}
function ot(e, t) {
  let n = [`reel`, `clapper`, `stand`, `popcorn`, `tripod`];
  let r = e + 40;
  let i = t - 40;
  let a = n.length > 1 ? (i - r) / (n.length - 1) : 0;
  return n.map((e, t) => {
    let n = lt[e];
    let i = Math.round((n.minHeight + n.maxHeight) / 2);
    return {
      id: -(t + 1),
      x: r + t * a,
      width: e === `reel` ? i : n.width,
      height: i,
      type: e
    };
  });
}
function st(e) {
  let {
    boardWidth: n,
    boardHeight: i,
    speed: o,
    characterColor: d,
    obstacleColor: p,
    accentColor: h,
    groundColor: ee,
    boardBackground: g,
    borderColor: _,
    borderTop: te,
    borderRight: ne,
    borderBottom: v,
    borderLeft: re,
    cornerRadius: y,
    showScore: b,
    showScanlines: x,
    showGroundLine: S,
    groundOpacity: ie,
    groundFade: C,
    fontFamily: ae,
    coinsEnabled: oe,
    coinColor: w,
    coinSize: se,
    jumpHoldMs: T,
    jumpSustainGravity: ce,
    jumpCutStrength: D,
    difficulty: O
  } = e;
  let [le, ue] = s(null);
  a(() => {
    if (c === undefined) {
      return;
    }
    let e = () => ue(c.innerWidth);
    e();
    c.addEventListener(`resize`, e);
    return () => c.removeEventListener(`resize`, e);
  }, []);
  let k = E.current() !== E.canvas && (le ?? Infinity) <= 480;
  let A = k ? Math.max(150, Math.min(160, Math.floor(n))) : Math.max(180, Math.floor(n));
  let de = k ? Math.max(90, Math.min(96, Math.floor(i))) : Math.max(90, Math.floor(i));
  let j = de - 16;
  let M = Math.max(16, Math.min(72, Math.floor(se)));
  let [fe, pe] = s(false);
  let [N, me] = s(false);
  let [P, he] = s(false);
  let [F, ge] = s(false);
  let [_e, ve] = s(false);
  let [ye, be] = s(0);
  let [xe, Se] = s(0);
  let [Ce, we] = s(0);
  let [Te, Ee] = s([]);
  let [I, De] = s([]);
  let [Oe, ke] = s([]);
  let [Ae, je] = s([]);
  let [Me, Ne] = s(0);
  let [L, Pe] = s(0);
  let [Fe, Ie] = s(0);
  let Le = r(null);
  let Re = r(1);
  let R = r(0);
  let z = r(0);
  let B = r(0);
  let V = r([]);
  let H = r([]);
  let U = r([]);
  let ze = r(0);
  let Be = r(0);
  let W = r(850);
  let Ve = r(0);
  let He = r(900);
  let Ue = r(1);
  let We = r(1);
  let G = r(0);
  let K = r(false);
  let q = r(0);
  let Ge = r(0);
  let Ke = r(0);
  let qe = r(0);
  let Je = r(false);
  let Ye = r(1);
  let Xe = r([]);
  let Ze = r(0);
  let Qe = r(0);
  let J = t(() => {
    let e = O || `Easy`;
    if (e === `Easy`) {
      return {
        speedMultiplier: 0.72,
        rampMultiplier: 0.45,
        obstacleSpacingMultiplier: 1.45,
        jumpVelocityMultiplier: 1.08
      };
    } else if (e === `Medium`) {
      return {
        speedMultiplier: 0.88,
        rampMultiplier: 0.7,
        obstacleSpacingMultiplier: 1.2,
        jumpVelocityMultiplier: 1.03
      };
    } else {
      return {
        speedMultiplier: 1,
        rampMultiplier: 1,
        obstacleSpacingMultiplier: 1,
        jumpVelocityMultiplier: 1
      };
    }
  }, [O]);
  let Y = J.jumpVelocityMultiplier * 350;
  let X = f(e => {
    Re.current = 1;
    R.current = 0;
    z.current = 0;
    B.current = 0;
    V.current = [];
    H.current = [];
    U.current = [];
    ze.current = 0;
    Be.current = 0;
    W.current = J.obstacleSpacingMultiplier * 800;
    Ve.current = 0;
    He.current = 900;
    G.current = 0;
    K.current = false;
    q.current = 0;
    Ge.current = 0;
    Je.current = false;
    Xe.current = [];
    Ze.current = 0;
    Qe.current = 0;
    l(() => {
      we(0);
      Ee([]);
      De([]);
      ke([]);
      je([]);
      Ne(0);
      be(0);
      Pe(0);
      Ie(0);
      he(false);
      pe(e);
      me(e);
    });
  }, [J.obstacleSpacingMultiplier]);
  let $e = f(() => {
    if (!!N && !P) {
      if (R.current > 0.5 || z.current > 0) {
        Ge.current = 130;
        return;
      }
      q.current = 0;
      z.current = Y;
    }
  }, [P, N, Y]);
  let Z = f(() => {
    if (N && !P && z.current > 0) {
      let e = Y * Math.max(0, Math.min(1, D));
      z.current = Math.min(z.current, e);
    }
    K.current = false;
  }, [P, N, D, Y]);
  let et = f(() => {
    if (P) {
      if (Date.now() - qe.current < 350) {
        return;
      }
      X(true);
      Le.current?.focus();
      return;
    }
    if (!fe) {
      X(true);
      Le.current?.focus();
      return;
    }
    $e();
  }, [P, fe, X, $e]);
  a(() => {
    X(false);
  }, [de, A, X]);
  a(() => {
    if (c !== undefined) {
      try {
        let e = Number(c.localStorage.getItem(`filmRunnerBest`));
        if (Number.isFinite(e) && e > 0) {
          Ke.current = Math.floor(e);
          Se(Ke.current);
        }
      } catch {}
    }
  }, []);
  a(() => {
    if (c === undefined || !N || P) {
      return;
    }
    let e = Math.max(80, o) * J.speedMultiplier;
    let t = t => {
      let n = t / 1000;
      let r = e + B.current * 0.9 * J.rampMultiplier;
      let i = Math.max(0, T) / 1000;
      let a = Math.max(0.15, Math.min(1, ce));
      let o = K.current && q.current < i && z.current > 0;
      let s = o ? a * 900 : 900;
      if (o) {
        q.current += n;
      }
      z.current -= s * n;
      R.current = Math.max(0, R.current + z.current * n);
      if (R.current <= 0) {
        z.current = Math.max(0, z.current);
      }
      let c = R.current <= 0.5 && z.current <= 0;
      if (c && Je.current) {
        Xe.current.push({
          id: Ye.current++,
          x: 33,
          createdAt: Date.now()
        });
      }
      Je.current = !c;
      if (Ge.current > 0) {
        Ge.current -= t;
        if (c) {
          Ge.current = 0;
          q.current = 0;
          z.current = Y;
        }
      }
      Xe.current = Xe.current.filter(e => Date.now() - e.createdAt < 450);
      B.current += n * (10 + r * 0.02);
      Be.current += t;
      if (Be.current >= W.current) {
        let e = A + 10;
        if (H.current.some(t => t.x + t.size > e - 24 && t.x < e + 40)) {
          Be.current = W.current;
        } else {
          Be.current = 0;
          W.current = (620 + Math.random() * 720) * J.obstacleSpacingMultiplier;
          let t = at(Re.current++, e, Math.max(18, de - 56));
          V.current = [...V.current, t];
        }
      }
      V.current = V.current.map(e => ({
        ...e,
        x: e.x - r * n
      })).filter(e => e.x + e.width > -20);
      H.current = H.current.map(e => ({
        ...e,
        x: e.x - r * n
      })).filter(e => e.x + e.size > -20);
      ze.current = (ze.current + r * n) % 24;
      Ze.current = (Ze.current + r * 0.55 * n) % 24;
      if (oe) {
        Ve.current += t;
        if (Ve.current >= He.current && (Ve.current = 0, He.current = 1300 + Math.random() * 1000, H.current.length <= 3)) {
          let e = Math.random() < 0.35 ? 2 + Math.floor(Math.random() * 2) : 1;
          let t = Math.max(0, T) / 1000;
          let n = Math.max(0.15, Math.min(1, ce)) * 900;
          let r = Y;
          let i = Math.min(t, r / n);
          let a = r * i - n * 0.5 * i * i;
          let o = Math.max(0, r - n * i);
          let s = a + o * o / 1800;
          let c = j - 20;
          let l = j - M - 2;
          let u = Math.min(s * 0.7, j - 30 - M);
          let d = Math.min(l, Math.max(26, Math.round(c - u)));
          let f = Math.random() < 0.5 ? l : d;
          let p = A + 14;
          let m = p + e * (M + 14);
          if (!V.current.some(e => p < e.x + e.width + 24 && m > e.x - 24)) {
            for (let t = 0; t < e; t++) {
              H.current.push({
                id: Ue.current++,
                x: p + t * (M + 14),
                y: f,
                size: M,
                spinDelay: -Math.random() * 0.9
              });
            }
          }
        }
      } else {
        H.current = [];
        U.current = [];
      }
      let l = {
        x: 26,
        y: j - 20 - R.current + 2,
        w: 14,
        h: 18
      };
      let u = {
        x: 22,
        y: j - 20 - R.current - 2,
        w: 22,
        h: 24
      };
      let d = V.current.some(e => {
        let t = {
          x: e.x + 2.5,
          y: j - e.height + 2.5,
          w: Math.max(2, e.width - 5),
          h: Math.max(2, e.height - 2.5)
        };
        return l.x < t.x + t.w && l.x + l.w > t.x && l.y < t.y + t.h && l.y + l.h > t.y;
      });
      let f = [];
      for (let e of H.current) {
        if (u.x < e.x + e.size && u.x + u.w > e.x && u.y < e.y + e.size && u.y + u.h > e.y) {
          B.current += 25;
          U.current.push({
            id: We.current++,
            x: e.x,
            y: e.y,
            size: e.size,
            createdAt: Date.now()
          });
        } else {
          f.push(e);
        }
      }
      H.current = f;
      U.current = U.current.filter(e => Date.now() - e.createdAt < 500);
      G.current += t;
      if (G.current >= 120) {
        G.current = 0;
        Qe.current += 1;
      }
      return d;
    };
    let n = () => {
      qe.current = Date.now();
      let e = Math.floor(B.current);
      let t = Math.max(Ke.current, e);
      Ke.current = t;
      try {
        c.localStorage.setItem(`filmRunnerBest`, String(t));
      } catch {}
      me(false);
      he(true);
      Se(t);
    };
    let r = () => {
      we(R.current);
      Ee(V.current);
      De(H.current);
      ke(U.current);
      je(Xe.current);
      Ne(Ze.current);
      be(Math.floor(B.current));
      Ie(ze.current);
      Pe(Qe.current);
    };
    let i = 0;
    let a = performance.now();
    let s = e => {
      let o = Math.min(100, e - a);
      a = e;
      let l = false;
      while (o > 0 && !l) {
        let e = Math.min(o, 20);
        o -= e;
        l = t(e);
      }
      r();
      if (l) {
        n();
        return;
      }
      i = c.requestAnimationFrame(s);
    };
    i = c.requestAnimationFrame(s);
    return () => c.cancelAnimationFrame(i);
  }, [se, J.jumpVelocityMultiplier, J.obstacleSpacingMultiplier, J.rampMultiplier, J.speedMultiplier, j, P, N, T, ce, 20, de, A, M, o, Y]);
  a(() => {
    if (c === undefined) {
      return;
    }
    let e = e => {
      if (e.code === `Space` && (F || _e)) {
        e.preventDefault();
        if (!K.current) {
          et();
        }
        K.current = true;
      }
    };
    let t = e => {
      if (e.code === `Space`) {
        Z();
      }
    };
    c.addEventListener(`keydown`, e, {
      passive: false
    });
    c.addEventListener(`keyup`, t);
    return () => {
      c.removeEventListener(`keydown`, e);
      c.removeEventListener(`keyup`, t);
    };
  }, [et, F, _e, N, Z]);
  let tt = t(() => it(ye), [ye]);
  let nt = t(() => it(xe), [xe]);
  let Q = Ce > 0.5;
  let $ = t(() => `"${ae}", sans-serif`, [ae]);
  let rt = E.current() === E.canvas && !fe ? ot(24, A) : Te;
  let st = N && !P && ye >= 100 && ye % 100 < 8;
  return u(`div`, {
    style: {
      position: `relative`,
      width: A,
      display: `flex`,
      flexDirection: `column`,
      userSelect: `none`,
      WebkitUserSelect: `none`,
      gap: 8,
      WebkitTextSizeAdjust: `100%`,
      textSizeAdjust: `100%`
    },
    children: m(`div`, {
      ref: Le,
      role: `button`,
      "aria-label": `Film runner game board`,
      tabIndex: 0,
      onFocus: () => l(() => ge(true)),
      onBlur: () => {
        Z();
        l(() => ge(false));
      },
      onMouseEnter: () => l(() => ve(true)),
      onMouseLeave: () => {
        Z();
        l(() => ve(false));
      },
      onPointerDown: () => {
        et();
        if (N && !P) {
          K.current = true;
        }
      },
      onPointerUp: Z,
      onPointerCancel: Z,
      onPointerLeave: Z,
      style: {
        position: `relative`,
        width: A,
        height: de,
        borderRadius: y,
        borderTop: te ? `1px solid ${_}` : `none`,
        borderRight: ne ? `1px solid ${_}` : `none`,
        borderBottom: v ? `1px solid ${_}` : `none`,
        borderLeft: re ? `1px solid ${_}` : `none`,
        background: g,
        overflow: `hidden`,
        boxSizing: `border-box`,
        cursor: `pointer`,
        touchAction: `manipulation`,
        outline: `none`,
        WebkitTapHighlightColor: `transparent`,
        animation: P ? `filmRunnerShake 0.28s ease-out` : `none`
      },
      children: [u(`style`, {
        children: `
                        @keyframes filmRunnerCoinSpin {
                            0% { transform: rotateY(0deg); }
                            100% { transform: rotateY(360deg); }
                        }
                        @keyframes filmRunnerCoinBurst {
                            0% { transform: scale(1); opacity: 1; }
                            100% { transform: scale(1.8); opacity: 0; }
                        }
                        @keyframes filmRunnerScorePop {
                            0% { transform: translate(-50%, 0px); opacity: 1; }
                            100% { transform: translate(-50%, -14px); opacity: 0; }
                        }
                        @keyframes filmRunnerShake {
                            0%, 100% { transform: translate(0px, 0px); }
                            20% { transform: translate(-3px, 1px); }
                            40% { transform: translate(3px, -1px); }
                            60% { transform: translate(-2px, -1px); }
                            80% { transform: translate(2px, 1px); }
                        }
                        @keyframes filmRunnerFlash {
                            0% { opacity: 0.5; }
                            100% { opacity: 0; }
                        }
                        @keyframes filmRunnerFadeUp {
                            0% { opacity: 0; transform: translateY(5px); }
                            100% { opacity: 1; transform: translateY(0px); }
                        }
                        @keyframes filmRunnerPuff {
                            0% { transform: translateX(0px) scale(0.6); opacity: 0.6; }
                            100% { transform: translateX(-12px) scale(1.9); opacity: 0; }
                        }
                    `
      }), m(`div`, {
        style: {
          position: `absolute`,
          inset: 0,
          opacity: P ? 0.1 : 1,
          transition: `opacity 0.45s ease`
        },
        children: [x && u(`div`, {
          "aria-hidden": true,
          style: {
            position: `absolute`,
            inset: 0,
            backgroundImage: `repeating-linear-gradient(to bottom, rgba(244,242,237,0.03) 0px, rgba(244,242,237,0.03) 1px, transparent 2px, transparent 4px)`,
            opacity: 0.32,
            pointerEvents: `none`
          }
        }), b && (!k || !P) && m(`div`, {
          style: {
            position: `absolute`,
            top: 8,
            left: `50%`,
            transform: `translateX(-50%)`,
            zIndex: 6,
            color: st ? h : `rgba(244,242,237,0.6)`,
            transition: `color 0.25s ease`,
            fontFamily: $,
            fontWeight: 400,
            fontSize: `12px`,
            letterSpacing: `0em`,
            lineHeight: `1.2em`,
            textTransform: `uppercase`
          },
          children: [`FRAME `, tt]
        }), N && !P && !k && m(`div`, {
          "aria-hidden": true,
          style: {
            position: `absolute`,
            top: 8,
            left: 10,
            zIndex: 6,
            display: `flex`,
            alignItems: `center`,
            gap: 5,
            opacity: L % 2 == 0 ? 1 : 0.45
          },
          children: [u(`div`, {
            style: {
              width: 6,
              height: 6,
              borderRadius: `50%`,
              background: `rgb(219,57,3)`
            }
          }), u(`div`, {
            style: {
              color: `rgba(244,242,237,0.6)`,
              fontFamily: $,
              fontSize: 11,
              fontWeight: 400,
              letterSpacing: `-0.05em`,
              textTransform: `uppercase`
            },
            children: `REC`
          })]
        }), S && u(`div`, {
          "aria-hidden": true,
          style: {
            position: `absolute`,
            left: 0,
            right: 0,
            top: j - 2,
            height: 4,
            backgroundColor: ee,
            backgroundImage: `repeating-linear-gradient(to right, transparent 0px, transparent 8px, rgba(10,10,10,0.45) 8px, rgba(10,10,10,0.45) 10px, transparent 10px, transparent 16px), linear-gradient(to bottom, rgba(244,242,237,0.18), rgba(244,242,237,0.08))`,
            backgroundPosition: `${-Fe}px 0px, 0px 0px`,
            backgroundSize: `24px 4px, 100% 100%`,
            backgroundRepeat: `repeat, no-repeat`,
            opacity: Math.max(0, Math.min(1, ie)),
            maskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(0, Math.min(45, C))}%, black ${Math.max(55, Math.min(100, 100 - Math.max(0, Math.min(45, C))))}%, transparent 100%)`,
            WebkitMaskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(0, Math.min(45, C))}%, black ${Math.max(55, Math.min(100, 100 - Math.max(0, Math.min(45, C))))}%, transparent 100%)`,
            zIndex: 3
          }
        }), S && u(`div`, {
          "aria-hidden": true,
          style: {
            position: `absolute`,
            left: 0,
            right: 0,
            top: j + 7,
            height: 2,
            backgroundImage: `repeating-linear-gradient(to right, rgba(244,242,237,0.22) 0px, rgba(244,242,237,0.22) 4px, transparent 4px, transparent 24px)`,
            backgroundPosition: `${-Me}px 0px`,
            opacity: Math.max(0, Math.min(1, ie)) * 0.55,
            maskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(0, Math.min(45, C))}%, black ${Math.max(55, Math.min(100, 100 - Math.max(0, Math.min(45, C))))}%, transparent 100%)`,
            WebkitMaskImage: `linear-gradient(to right, transparent 0%, black ${Math.max(0, Math.min(45, C))}%, black ${Math.max(55, Math.min(100, 100 - Math.max(0, Math.min(45, C))))}%, transparent 100%)`,
            pointerEvents: `none`,
            zIndex: 2
          }
        }), Ae.map(e => u(`div`, {
          "aria-hidden": true,
          style: {
            position: `absolute`,
            left: e.x - 18,
            top: j - 6,
            width: 20,
            height: 5,
            borderRadius: `50%`,
            background: `rgba(244,242,237,0.45)`,
            animation: `filmRunnerPuff 0.42s ease-out forwards`,
            pointerEvents: `none`,
            zIndex: 4
          }
        }, e.id)), u(`div`, {
          style: {
            position: `absolute`,
            left: 24,
            top: j - 20,
            width: 18,
            height: 20,
            zIndex: 4,
            transform: `translate3d(0px, ${-Ce}px, 0px)`,
            willChange: `transform`
          },
          children: m(`svg`, {
            viewBox: `0 0 18 20`,
            width: `100%`,
            height: `100%`,
            style: {
              display: `block`,
              overflow: `visible`,
              transform: Q ? `rotate(-8deg)` : L % 2 == 0 ? `none` : `translateY(-1px)`,
              transformOrigin: `50% 100%`
            },
            children: [u(`circle`, {
              cx: `5`,
              cy: `4.2`,
              r: `3`,
              fill: `none`,
              stroke: d,
              strokeWidth: `1.8`
            }), u(`circle`, {
              cx: `11.6`,
              cy: `4.2`,
              r: `3`,
              fill: `none`,
              stroke: d,
              strokeWidth: `1.8`
            }), u(`circle`, {
              cx: `5`,
              cy: `4.2`,
              r: `0.9`,
              fill: d
            }), u(`circle`, {
              cx: `11.6`,
              cy: `4.2`,
              r: `0.9`,
              fill: d
            }), u(`rect`, {
              x: `2`,
              y: `7.2`,
              width: `11.2`,
              height: `6.8`,
              rx: `1.5`,
              fill: d
            }), u(`rect`, {
              x: `13.2`,
              y: `8.6`,
              width: `4.3`,
              height: `4`,
              rx: `1`,
              fill: d
            }), u(`circle`, {
              cx: `4`,
              cy: `9.4`,
              r: `1`,
              fill: h
            }), u(`rect`, {
              x: `5`,
              y: Q ? 16.5 : L % 2 == 0 ? 14 : 16,
              width: `2.2`,
              height: Q ? 3.5 : L % 2 == 0 ? 6 : 4,
              rx: `1.1`,
              fill: d
            }), u(`rect`, {
              x: `9.6`,
              y: Q ? 16.5 : L % 2 == 0 ? 16 : 14,
              width: `2.2`,
              height: Q ? 3.5 : L % 2 == 0 ? 4 : 6,
              rx: `1.1`,
              fill: d
            })]
          })
        }), rt.map(e => u(`div`, {
          style: {
            position: `absolute`,
            left: 0,
            top: j - e.height,
            width: e.width,
            height: e.height,
            zIndex: 4,
            transform: `translate3d(${e.x}px, 0px, 0px)`,
            willChange: `transform`
          },
          children: ct(e, p, h)
        }, e.id)), oe && I.map(e => u(`div`, {
          "aria-hidden": true,
          style: {
            position: `absolute`,
            left: 0,
            top: e.y,
            width: e.size,
            height: e.size,
            zIndex: 5,
            perspective: 400,
            transformStyle: `preserve-3d`,
            pointerEvents: `none`,
            transform: `translate3d(${e.x}px, 0px, 0px)`,
            willChange: `transform`
          },
          children: u(`div`, {
            style: {
              width: `100%`,
              height: `100%`,
              animation: `filmRunnerCoinSpin 1s linear infinite`,
              animationDelay: `${e.spinDelay}s`,
              transformOrigin: `50% 50%`
            },
            children: m(`svg`, {
              viewBox: `0 0 140 140`,
              width: `100%`,
              height: `100%`,
              style: {
                display: `block`
              },
              children: [u(`circle`, {
                cx: `70`,
                cy: `70`,
                r: `60`,
                fill: `rgba(14,20,22,0.92)`,
                stroke: w,
                strokeWidth: `8`
              }), u(`path`, {
                d: `M 44.65 33.992 L 95.35 33.992 L 95.35 59.341 L 70 59.341 Z M 44.65 59.341 L 70 59.341 L 95.35 84.691 L 44.65 84.691 Z M 44.65 84.691 L 70 84.691 L 70 110.041 Z`,
                fill: w
              })]
            })
          })
        }, e.id)), Oe.map(e => m(`div`, {
          "aria-hidden": true,
          style: {
            position: `absolute`,
            left: e.x,
            top: e.y,
            width: e.size,
            height: e.size,
            zIndex: 5,
            pointerEvents: `none`
          },
          children: [m(`svg`, {
            viewBox: `0 0 140 140`,
            width: `100%`,
            height: `100%`,
            style: {
              display: `block`,
              animation: `filmRunnerCoinBurst 0.35s ease-out forwards`
            },
            children: [u(`circle`, {
              cx: `70`,
              cy: `70`,
              r: `60`,
              fill: `rgba(14,20,22,0.92)`,
              stroke: w,
              strokeWidth: `8`
            }), u(`path`, {
              d: `M 44.65 33.992 L 95.35 33.992 L 95.35 59.341 L 70 59.341 Z M 44.65 59.341 L 70 59.341 L 95.35 84.691 L 44.65 84.691 Z M 44.65 84.691 L 70 84.691 L 70 110.041 Z`,
              fill: w
            })]
          }), u(`div`, {
            style: {
              position: `absolute`,
              left: `50%`,
              top: -6,
              fontSize: 11,
              letterSpacing: `-0.05em`,
              color: w,
              fontFamily: $,
              whiteSpace: `nowrap`,
              animation: `filmRunnerScorePop 0.5s ease-out forwards`
            },
            children: `+25`
          })]
        }, e.id))]
      }), !fe && u(`div`, {
        style: {
          ...dt,
          fontFamily: $
        },
        children: u(`div`, {
          style: {
            borderRadius: 999,
            padding: `5px 14px`,
            background: `rgba(244,242,237,0.08)`,
            border: `1px solid rgba(244,242,237,0.6)`,
            color: `rgb(244,242,237)`,
            fontSize: 11,
            letterSpacing: `-0.05em`,
            fontFamily: $,
            lineHeight: 1
          },
          children: `Play`
        })
      }), P && u(`div`, {
        "aria-hidden": true,
        style: {
          position: `absolute`,
          inset: 0,
          background: h,
          opacity: 0,
          animation: `filmRunnerFlash 0.35s ease-out`,
          pointerEvents: `none`,
          zIndex: 6
        }
      }), P && u(`div`, {
        style: {
          ...ft,
          fontFamily: $
        },
        children: m(`div`, {
          style: {
            position: `relative`,
            display: `flex`,
            flexDirection: `column`,
            alignItems: `center`
          },
          children: [u(`div`, {
            style: {
              fontSize: k ? 10 : 12,
              letterSpacing: `0em`,
              lineHeight: 1.2,
              textTransform: `uppercase`,
              color: `rgba(244,242,237,0.6)`,
              animation: `filmRunnerFadeUp 0.3s ease-out 0.08s backwards`
            },
            children: `CUT`
          }), u(`div`, {
            style: {
              fontSize: k ? 22 : 28,
              letterSpacing: `-0.05em`,
              lineHeight: 1.15,
              fontFeatureSettings: `"tnum"`,
              marginTop: 2,
              animation: `filmRunnerFadeUp 0.3s ease-out 0.18s backwards`
            },
            children: tt
          }), m(`div`, {
            style: {
              fontSize: k ? 10 : 11,
              letterSpacing: `-0.05em`,
              lineHeight: 1.2,
              color: `rgba(244,242,237,0.6)`,
              marginTop: k ? 2 : 4,
              animation: `filmRunnerFadeUp 0.3s ease-out 0.28s backwards`
            },
            children: [`FRAMES · BEST `, nt]
          }), u(`div`, {
            style: {
              fontSize: k ? 10 : 11,
              letterSpacing: `-0.05em`,
              lineHeight: 1.2,
              color: `rgba(244,242,237,0.3)`,
              marginTop: k ? 6 : 16,
              animation: `filmRunnerFadeUp 0.3s ease-out 0.4s backwards`
            },
            children: `TAP FOR ANOTHER TAKE`
          })]
        })
      })]
    })
  });
}
function ct(e, t, n) {
  if (e.type === `reel`) {
    return m(`svg`, {
      viewBox: `0 0 20 20`,
      width: `100%`,
      height: `100%`,
      preserveAspectRatio: `xMidYMax meet`,
      style: {
        display: `block`,
        overflow: `visible`
      },
      children: [u(`circle`, {
        cx: `10`,
        cy: `10`,
        r: `8.6`,
        fill: `none`,
        stroke: t,
        strokeWidth: `2`
      }), u(`circle`, {
        cx: `10`,
        cy: `10`,
        r: `1.7`,
        fill: t
      }), u(`line`, {
        x1: `10`,
        y1: `8.3`,
        x2: `10`,
        y2: `2.6`,
        stroke: t,
        strokeWidth: `1.2`
      }), u(`line`, {
        x1: `8.5`,
        y1: `10.9`,
        x2: `3.6`,
        y2: `13.7`,
        stroke: t,
        strokeWidth: `1.2`
      }), u(`line`, {
        x1: `11.5`,
        y1: `10.9`,
        x2: `16.4`,
        y2: `13.7`,
        stroke: t,
        strokeWidth: `1.2`
      })]
    });
  } else if (e.type === `clapper`) {
    return m(`svg`, {
      viewBox: `0 0 16 14`,
      width: `100%`,
      height: `100%`,
      preserveAspectRatio: `xMidYMax meet`,
      style: {
        display: `block`,
        overflow: `visible`
      },
      children: [m(`g`, {
        transform: `rotate(-14 1.2 6)`,
        children: [u(`rect`, {
          x: `0.9`,
          y: `3`,
          width: `14.2`,
          height: `3`,
          rx: `0.7`,
          fill: t,
          opacity: `0.35`
        }), u(`path`, {
          d: `M 2.2 6 L 3.4 3 L 5.2 3 L 4 6 Z`,
          fill: t
        }), u(`path`, {
          d: `M 5.8 6 L 7 3 L 8.8 3 L 7.6 6 Z`,
          fill: t
        }), u(`path`, {
          d: `M 9.4 6 L 10.6 3 L 12.4 3 L 11.2 6 Z`,
          fill: t
        }), u(`path`, {
          d: `M 13 6 L 14.2 3 L 15.1 3 L 15.1 4.2 L 14.3 6 Z`,
          fill: t
        })]
      }), u(`rect`, {
        x: `0.9`,
        y: `6`,
        width: `14.2`,
        height: `7.6`,
        rx: `1`,
        fill: t
      }), u(`rect`, {
        x: `2.4`,
        y: `7.8`,
        width: `6.5`,
        height: `1.1`,
        rx: `0.55`,
        fill: `rgba(10,14,16,0.55)`
      }), u(`rect`, {
        x: `2.4`,
        y: `10`,
        width: `4`,
        height: `1.1`,
        rx: `0.55`,
        fill: `rgba(10,14,16,0.55)`
      }), u(`circle`, {
        cx: `2`,
        cy: `6.9`,
        r: `0.7`,
        fill: n
      })]
    });
  } else if (e.type === `stand`) {
    return m(`svg`, {
      viewBox: `0 0 12 24`,
      width: `100%`,
      height: `100%`,
      preserveAspectRatio: `xMidYMax meet`,
      style: {
        display: `block`,
        overflow: `visible`
      },
      children: [u(`rect`, {
        x: `2`,
        y: `0.5`,
        width: `8`,
        height: `5`,
        rx: `1`,
        fill: t
      }), u(`rect`, {
        x: `3.4`,
        y: `1.8`,
        width: `5.2`,
        height: `2.4`,
        rx: `0.4`,
        fill: `rgba(10,14,16,0.55)`
      }), u(`circle`, {
        cx: `9`,
        cy: `1.7`,
        r: `0.7`,
        fill: n
      }), u(`rect`, {
        x: `5.3`,
        y: `5.5`,
        width: `1.4`,
        height: `12.5`,
        rx: `0.7`,
        fill: t
      }), u(`path`, {
        d: `M 6 17.5 L 2.2 23.4`,
        stroke: t,
        strokeWidth: `1.4`,
        strokeLinecap: `round`,
        fill: `none`
      }), u(`path`, {
        d: `M 6 17.5 L 9.8 23.4`,
        stroke: t,
        strokeWidth: `1.4`,
        strokeLinecap: `round`,
        fill: `none`
      }), u(`path`, {
        d: `M 6 17.5 L 6 23.4`,
        stroke: t,
        strokeWidth: `1.4`,
        strokeLinecap: `round`,
        fill: `none`
      })]
    });
  } else if (e.type === `tripod`) {
    return m(`svg`, {
      viewBox: `0 0 16 22`,
      width: `100%`,
      height: `100%`,
      preserveAspectRatio: `xMidYMax meet`,
      style: {
        display: `block`,
        overflow: `visible`
      },
      children: [u(`rect`, {
        x: `4`,
        y: `0.5`,
        width: `7.6`,
        height: `4.6`,
        rx: `1`,
        fill: t
      }), u(`rect`, {
        x: `11.6`,
        y: `1.5`,
        width: `2.6`,
        height: `2.6`,
        rx: `0.5`,
        fill: t,
        opacity: `0.8`
      }), u(`circle`, {
        cx: `5.4`,
        cy: `1.7`,
        r: `0.7`,
        fill: n
      }), u(`rect`, {
        x: `7`,
        y: `5.1`,
        width: `1.6`,
        height: `2.4`,
        fill: t
      }), u(`path`, {
        d: `M 7.8 7.5 L 3.2 21.4`,
        stroke: t,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        fill: `none`
      }), u(`path`, {
        d: `M 7.8 7.5 L 12.4 21.4`,
        stroke: t,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        fill: `none`
      }), u(`path`, {
        d: `M 7.8 7.5 L 7.8 21.4`,
        stroke: t,
        strokeWidth: `1.5`,
        strokeLinecap: `round`,
        fill: `none`
      })]
    });
  } else {
    return m(`svg`, {
      viewBox: `0 0 14 16`,
      width: `100%`,
      height: `100%`,
      preserveAspectRatio: `xMidYMax meet`,
      style: {
        display: `block`,
        overflow: `visible`
      },
      children: [u(`circle`, {
        cx: `4.4`,
        cy: `4.6`,
        r: `1.9`,
        fill: t
      }), u(`circle`, {
        cx: `7`,
        cy: `3.4`,
        r: `2.2`,
        fill: t
      }), u(`circle`, {
        cx: `9.6`,
        cy: `4.6`,
        r: `1.9`,
        fill: t
      }), u(`path`, {
        d: `M 2.6 6.2 L 11.4 6.2 L 10.4 15.7 L 3.6 15.7 Z`,
        fill: t
      }), u(`path`, {
        d: `M 5 6.2 L 5.45 15.7`,
        stroke: n,
        strokeWidth: `1.5`,
        fill: `none`,
        opacity: `0.9`
      }), u(`path`, {
        d: `M 8.8 6.2 L 8.4 15.7`,
        stroke: n,
        strokeWidth: `1.5`,
        fill: `none`,
        opacity: `0.9`
      })]
    });
  }
}
var lt;
var ut;
var dt;
var ft;
var pt = e(() => {
  i();
  h();
  n();
  C();
  lt = {
    reel: {
      width: 16,
      minHeight: 14,
      maxHeight: 18
    },
    clapper: {
      width: 16,
      minHeight: 12,
      maxHeight: 14
    },
    stand: {
      width: 12,
      minHeight: 20,
      maxHeight: 26
    },
    popcorn: {
      width: 14,
      minHeight: 14,
      maxHeight: 17
    },
    tripod: {
      width: 16,
      minHeight: 17,
      maxHeight: 22
    }
  };
  ut = {
    position: `absolute`,
    inset: 0,
    zIndex: 7,
    color: `rgb(244,242,237)`,
    display: `flex`,
    alignItems: `center`,
    justifyContent: `center`,
    textAlign: `center`,
    fontSize: 12,
    lineHeight: 1.6,
    letterSpacing: `0.06em`,
    padding: 8,
    pointerEvents: `none`
  };
  dt = {
    ...ut,
    background: `transparent`,
    textShadow: `0 1px 8px rgba(0,0,0,0.45)`
  };
  ft = {
    ...ut,
    background: `transparent`,
    textShadow: `0 1px 8px rgba(0,0,0,0.45)`
  };
  x(st, {
    boardWidth: {
      type: T.Number,
      title: `Board Width`,
      defaultValue: 250,
      min: 180,
      max: 640,
      step: 2,
      unit: `px`
    },
    boardHeight: {
      type: T.Number,
      title: `Board Height`,
      defaultValue: 120,
      min: 90,
      max: 360,
      step: 2,
      unit: `px`
    },
    speed: {
      type: T.Number,
      title: `Speed`,
      defaultValue: 180,
      min: 80,
      max: 360,
      step: 5
    },
    characterColor: {
      type: T.Color,
      title: `Character`,
      defaultValue: `rgb(244,242,237)`
    },
    obstacleColor: {
      type: T.Color,
      title: `Obstacle`,
      defaultValue: `rgba(244,242,237,0.6)`
    },
    accentColor: {
      type: T.Color,
      title: `Accent`,
      defaultValue: `rgb(219,57,3)`
    },
    groundColor: {
      type: T.Color,
      title: `Ground`,
      defaultValue: `rgba(244,242,237,0.3)`
    },
    boardBackground: {
      type: T.Color,
      title: `Board BG`,
      defaultValue: `rgba(0,0,0,0)`
    },
    borderColor: {
      type: T.Color,
      title: `Border`,
      defaultValue: `rgba(244,242,237,0.08)`
    },
    borderTop: {
      type: T.Boolean,
      title: `Top Border`,
      defaultValue: false,
      enabledTitle: `On`,
      disabledTitle: `Off`
    },
    borderRight: {
      type: T.Boolean,
      title: `Right Border`,
      defaultValue: false,
      enabledTitle: `On`,
      disabledTitle: `Off`
    },
    borderBottom: {
      type: T.Boolean,
      title: `Bottom Border`,
      defaultValue: false,
      enabledTitle: `On`,
      disabledTitle: `Off`
    },
    borderLeft: {
      type: T.Boolean,
      title: `Left Border`,
      defaultValue: false,
      enabledTitle: `On`,
      disabledTitle: `Off`
    },
    cornerRadius: {
      type: T.Number,
      title: `Radius`,
      defaultValue: 16,
      min: 0,
      max: 40,
      step: 1,
      unit: `px`
    },
    showScore: {
      type: T.Boolean,
      title: `Score`,
      defaultValue: true,
      enabledTitle: `Show`,
      disabledTitle: `Hide`
    },
    showScanlines: {
      type: T.Boolean,
      title: `Scanlines`,
      defaultValue: false,
      enabledTitle: `On`,
      disabledTitle: `Off`
    },
    showGroundLine: {
      type: T.Boolean,
      title: `Ground Line`,
      defaultValue: true,
      enabledTitle: `Show`,
      disabledTitle: `Hide`
    },
    groundOpacity: {
      type: T.Number,
      title: `Ground Opacity`,
      defaultValue: 0.9,
      min: 0,
      max: 1,
      step: 0.05
    },
    groundFade: {
      type: T.Number,
      title: `Ground Fade`,
      defaultValue: 14,
      min: 0,
      max: 45,
      step: 1,
      unit: `%`
    },
    fontFamily: {
      type: T.String,
      title: `Font Family`,
      defaultValue: `BDO Grotesk`,
      placeholder: `BDO Grotesk`
    },
    coinsEnabled: {
      type: T.Boolean,
      title: `Coins`,
      defaultValue: true,
      enabledTitle: `Show`,
      disabledTitle: `Hide`
    },
    coinSize: {
      type: T.Number,
      title: `Coin Size`,
      defaultValue: 28,
      min: 16,
      max: 72,
      step: 1,
      unit: `px`
    },
    coinColor: {
      type: T.Color,
      title: `Coin`,
      defaultValue: `rgb(255,255,255)`
    },
    jumpHoldMs: {
      type: T.Number,
      title: `Jump Hold`,
      defaultValue: 150,
      min: 0,
      max: 320,
      step: 5,
      unit: `ms`
    },
    jumpSustainGravity: {
      type: T.Number,
      title: `Jump Boost`,
      defaultValue: 0.45,
      min: 0.15,
      max: 1,
      step: 0.05
    },
    jumpCutStrength: {
      type: T.Number,
      title: `Jump Cut`,
      defaultValue: 0.4,
      min: 0,
      max: 1,
      step: 0.05
    },
    difficulty: {
      type: T.Enum,
      title: `Difficulty`,
      defaultValue: `Easy`,
      options: [`Easy`, `Medium`, `Hard`],
      optionTitles: [`Easy`, `Medium`, `Hard`],
      displaySegmentedControl: true
    }
  });
});
export { O as C, le as S, I as _, R as a, ge as b, z as c, Ne as d, Fe as f, Me as g, ke as h, rt as i, Pe as l, Ae as m, pt as n, Re as o, je as p, $ as r, Le as s, st as t, L as u, De as v, k as w, ue as x, F as y };
//# sourceMappingURL=shared-lib.Cvw2yV8X.mjs.map