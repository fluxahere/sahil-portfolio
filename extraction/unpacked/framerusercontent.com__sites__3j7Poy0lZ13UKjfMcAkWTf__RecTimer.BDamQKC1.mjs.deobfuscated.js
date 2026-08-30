import { t as e } from "./rolldown-runtime.Dh6celcD.mjs";
import { A as t, C as n, D as r, I as i, M as a, P as o, R as s, c, h as l, j as u, l as d, o as f } from "./react.D20wc1Tc.mjs";
import { C as p, t as m } from "./motion.BKNsybgV.mjs";
import { I as h, M as g, Z as _, gt as v, o as y, w as b } from "./framer.CWQx4mjv.mjs";
function x(e, t) {
  let n = M(t, 0, 1);
  if (!e) {
    return `rgba(0,0,0,${n})`;
  }
  let r = e.trim();
  if (r.startsWith(`rgba(`)) {
    return r.replace(/,\s*[\d.]+\)$/, `,${n})`);
  }
  if (r.startsWith(`rgb(`)) {
    return r.replace(`rgb(`, `rgba(`).replace(`)`, `,${n})`);
  }
  let i = r.replace(`#`, ``);
  let a = i.length === 3;
  let o = parseInt(a ? i[0] + i[0] : i.slice(0, 2), 16);
  let s = parseInt(a ? i[1] + i[1] : i.slice(2, 4), 16);
  let c = parseInt(a ? i[2] + i[2] : i.slice(4, 6), 16);
  if (Number.isNaN(o) || Number.isNaN(s) || Number.isNaN(c)) {
    return `rgba(0,0,0,${n})`;
  } else {
    return `rgba(${o},${s},${c},${n})`;
  }
}
function S(e) {
  if (!Number.isFinite(e) || e < 0) {
    return `0:00`;
  }
  let t = Math.floor(e / 60);
  let n = Math.floor(e % 60);
  return `${t}:${String(n).padStart(2, `0`)}`;
}
function C(e) {
  if (!e) {
    return null;
  }
  let t = e.trim();
  if (P.test(t)) {
    return t;
  }
  try {
    let e = new URL(t);
    if (e.hostname.includes(`youtu.be`)) {
      let t = e.pathname.slice(1).split(`?`)[0];
      if (P.test(t)) {
        return t;
      }
    }
    let n = e.searchParams.get(`v`);
    if (n && P.test(n)) {
      return n;
    }
    let r = e.pathname.split(`/`).filter(Boolean);
    for (let e of [`embed`, `shorts`, `live`]) {
      let t = r.indexOf(e);
      if (t >= 0) {
        let e = r[t + 1]?.split(`?`)[0];
        if (e && P.test(e)) {
          return e;
        }
      }
    }
  } catch {}
  return t.match(F)?.[1] ?? null;
}
function w(e) {
  if (!e) {
    return null;
  }
  let t = e.trim();
  if (/^\d+$/.test(t)) {
    return t;
  }
  try {
    let e = new URL(t).pathname.split(`/`).filter(Boolean);
    for (let t = e.length - 1; t >= 0; t--) {
      if (/^\d+$/.test(e[t])) {
        return e[t];
      }
    }
  } catch {}
  return t.match(/vimeo\.com\/(?:video\/)?(\d+)/)?.[1] ?? null;
}
function T(e) {
  if (L.has(e)) {
    return;
  }
  L.add(e);
  let t = document.createElement(`link`);
  t.rel = `preconnect`;
  t.href = e;
  t.crossOrigin = `anonymous`;
  document.head.appendChild(t);
}
function E({
  onTap: e,
  label: t,
  extraStyle: n,
  children: r
}) {
  return c(`button`, {
    title: t,
    onClick: t => {
      t.stopPropagation();
      e();
    },
    style: {
      background: `none`,
      border: `none`,
      padding: 4,
      cursor: `pointer`,
      color: `#fff`,
      display: `flex`,
      alignItems: `center`,
      justifyContent: `center`,
      lineHeight: 1,
      flexShrink: 0,
      ...n
    },
    children: r
  });
}
function D({
  config: e,
  isHovered: t
}) {
  let {
    style: n,
    customIcon: r,
    diameter: i,
    iconSize: a,
    radius: o,
    bgColor: s,
    bgOpacity: l,
    bgBlur: u,
    borderWidth: d,
    borderColor: f,
    glyphColor: p,
    hoverScale: m
  } = e;
  let h = n === "default" || !r;
  return c(`div`, {
    style: {
      width: i,
      height: i,
      borderRadius: o,
      background: x(s, l),
      backdropFilter: u > 0 ? `blur(${u}px)` : `none`,
      WebkitBackdropFilter: u > 0 ? `blur(${u}px)` : `none`,
      border: d > 0 ? `${d}px solid ${f}` : `none`,
      display: `grid`,
      placeItems: `center`,
      transform: t ? `scale(${m})` : `scale(1)`,
      transition: `transform 160ms ease`,
      color: p
    },
    children: c(`div`, {
      style: {
        width: Math.round(i * a),
        height: Math.round(i * a),
        display: `flex`,
        alignItems: `center`,
        justifyContent: `center`,
        transform: h ? `translateX(-1%)` : `none`
      },
      children: h ? c(R, {}) : c(`img`, {
        src: r,
        alt: `Play`,
        style: {
          width: `100%`,
          height: `100%`,
          objectFit: `contain`
        }
      })
    })
  });
}
function O({
  videoRef: e,
  rootRef: t,
  visible: n
}) {
  let [i, s] = o(false);
  let [l, u] = o(false);
  let [f, p] = o(1);
  let [m, h] = o(false);
  let [g, _] = o(0);
  let [v, y] = o(0);
  let [b, x] = o(1);
  let [C, w] = o(0);
  let [T, D] = o(false);
  let [O, k] = o(false);
  let A = C > 0;
  let ee = v > 0 ? g / v * 100 : 0;
  let j = r(0);
  let M = r(false);
  M.current = A;
  a(() => {
    let t = e.current;
    if (!t) {
      return;
    }
    let n = () => s(true);
    let r = () => s(false);
    let i = () => {
      if (!M.current && !j.current) {
        j.current = requestAnimationFrame(() => {
          j.current = 0;
          if (t && !M.current) {
            _(t.currentTime);
          }
        });
      }
    };
    let a = () => {
      y(t.duration);
      u(t.muted);
      p(t.volume);
      h(t.loop);
    };
    let o = () => {
      u(t.muted);
      p(t.volume);
    };
    t.addEventListener(`play`, n);
    t.addEventListener(`pause`, r);
    t.addEventListener(`timeupdate`, i);
    t.addEventListener(`loadedmetadata`, a);
    t.addEventListener(`volumechange`, o);
    return () => {
      t.removeEventListener(`play`, n);
      t.removeEventListener(`pause`, r);
      t.removeEventListener(`timeupdate`, i);
      t.removeEventListener(`loadedmetadata`, a);
      t.removeEventListener(`volumechange`, o);
      if (j.current) {
        cancelAnimationFrame(j.current);
      }
    };
  }, [e]);
  let N = () => {
    let t = e.current;
    if (t) {
      if (t.paused) {
        t.play();
      } else {
        t.pause();
      }
    }
  };
  let P = () => {
    let t = e.current;
    if (t) {
      if (t.muted || t.volume === 0) {
        t.muted = false;
        if (t.volume === 0) {
          t.volume = 1;
        }
      } else {
        t.muted = true;
      }
    }
  };
  let F = () => {
    let t = e.current;
    if (t) {
      t.loop = !t.loop;
      h(t.loop);
    }
  };
  let I = t => {
    let n = e.current;
    if (!n) {
      return;
    }
    let r = Number(t.target.value);
    n.currentTime = r;
    _(r);
  };
  let L = t => {
    let n = e.current;
    if (n) {
      n.playbackRate = t;
    }
    x(t);
    D(false);
  };
  return d(`div`, {
    style: {
      position: `absolute`,
      left: 0,
      right: 0,
      bottom: 0,
      background: `linear-gradient(180deg, rgba(0,0,0,0) 0%, rgba(0,0,0,0.75) 100%)`,
      padding: `26px 14px 12px`,
      display: `flex`,
      flexDirection: `column`,
      gap: 8,
      opacity: +!!n,
      transform: n ? `translateY(0)` : `translateY(6px)`,
      transition: `opacity 180ms ease, transform 180ms ease`,
      pointerEvents: n ? `all` : `none`,
      userSelect: `none`
    },
    children: [d(`div`, {
      style: {
        position: `relative`,
        height: 3,
        cursor: `pointer`
      },
      children: [c(`div`, {
        style: {
          position: `absolute`,
          inset: 0,
          background: `rgba(255,255,255,0.25)`
        }
      }), c(`div`, {
        style: {
          position: `absolute`,
          top: 0,
          left: 0,
          bottom: 0,
          width: `${ee}%`,
          background: `#fff`,
          transition: A ? `none` : `width 150ms linear`
        }
      }), c(`input`, {
        type: `range`,
        min: 0,
        max: v || 100,
        step: 0.05,
        value: g,
        onMouseDown: () => w(e => e + 1),
        onMouseUp: () => w(e => Math.max(0, e - 1)),
        onChange: I,
        style: {
          position: `absolute`,
          inset: `-10px 0`,
          width: `100%`,
          opacity: 0,
          cursor: `pointer`,
          margin: 0
        }
      })]
    }), d(`div`, {
      style: {
        display: `flex`,
        alignItems: `center`,
        gap: 10,
        color: `#fff`
      },
      children: [c(E, {
        onTap: N,
        label: i ? `Pause` : `Play`,
        children: c(`div`, {
          style: {
            width: 16,
            height: 16
          },
          children: c(i ? z : R, {})
        })
      }), d(`div`, {
        style: {
          display: `flex`,
          alignItems: `center`
        },
        onMouseEnter: () => k(true),
        onMouseLeave: () => k(false),
        children: [c(E, {
          onTap: P,
          label: l || f === 0 ? `Unmute` : `Mute`,
          children: c(`div`, {
            style: {
              width: 18,
              height: 18
            },
            children: c(l || f === 0 ? V : B, {})
          })
        }), c(`div`, {
          style: {
            width: O ? 52 : 0,
            opacity: +!!O,
            transition: `width 150ms ease, opacity 150ms ease`,
            overflow: `hidden`,
            display: `flex`,
            alignItems: `center`
          },
          children: c(`input`, {
            type: `range`,
            min: 0,
            max: 1,
            step: 0.05,
            value: l ? 0 : f,
            onChange: t => {
              let n = e.current;
              if (!n) {
                return;
              }
              let r = Number(t.target.value);
              n.volume = r;
              n.muted = r === 0;
            },
            style: {
              width: 48,
              cursor: `pointer`,
              margin: `0 0 0 4px`,
              accentColor: `#fff`
            }
          })
        })]
      }), d(`span`, {
        style: {
          fontSize: 11,
          fontVariantNumeric: `tabular-nums`,
          fontFamily: `ui-monospace,monospace`,
          color: `rgba(255,255,255,0.7)`,
          whiteSpace: `nowrap`,
          marginLeft: 2
        },
        children: [S(g), `\xA0/\xA0`, S(v)]
      }), c(`div`, {
        style: {
          flex: 1,
          minWidth: 0
        }
      }), d(`div`, {
        style: {
          position: `relative`,
          flexShrink: 0
        },
        children: [T && c(`div`, {
          style: {
            position: `absolute`,
            bottom: `calc(100% + 8px)`,
            right: 0,
            background: `#111`,
            border: `1px solid rgba(255,255,255,0.1)`,
            overflow: `hidden`,
            minWidth: 70
          },
          children: [0.5, 0.75, 1, 1.25, 1.5, 2].map(e => d(`div`, {
            onClick: () => L(e),
            style: {
              padding: `7px 14px`,
              fontSize: 12,
              textAlign: `center`,
              color: e === b ? `#fff` : `rgba(255,255,255,0.5)`,
              background: e === b ? `rgba(255,255,255,0.08)` : `transparent`,
              cursor: `pointer`
            },
            children: [e, `×`]
          }, e))
        }), d(E, {
          onTap: () => D(e => !e),
          extraStyle: {
            padding: `3px 8px`,
            fontSize: 11,
            fontWeight: 600,
            color: `rgba(255,255,255,0.85)`
          },
          children: [b, `×`]
        })]
      }), c(E, {
        onTap: F,
        label: `Loop`,
        children: c(`div`, {
          style: {
            width: 18,
            height: 18
          },
          children: c(H, {
            active: m
          })
        })
      }), c(E, {
        onTap: () => {
          let e = t.current;
          if (e) {
            if (document.fullscreenElement) {
              document.exitFullscreen();
            } else {
              e.requestFullscreen?.();
            }
          }
        },
        label: `Fullscreen`,
        children: c(`div`, {
          style: {
            width: 18,
            height: 18
          },
          children: c(U, {})
        })
      })]
    })]
  });
}
function k({
  src: e,
  autoStart: t,
  startMuted: n,
  repeat: i,
  showCustomUI: a,
  launcherConfig: s,
  focalPoint: l
}) {
  let f = r(null);
  let p = r(null);
  let m = r(null);
  let [h, g] = o(false);
  let [_, v] = o(t);
  let [y, b] = o(false);
  let x = u(() => {
    if (a) {
      g(true);
      if (m.current) {
        clearTimeout(m.current);
      }
      m.current = setTimeout(() => g(false), 2600);
    }
  }, [a]);
  let S = u(() => {
    if (m.current) {
      clearTimeout(m.current);
    }
    g(false);
  }, []);
  let C = u(() => {
    if (m.current) {
      clearTimeout(m.current);
    }
  }, []);
  let w = u(() => {
    if (m.current) {
      clearTimeout(m.current);
    }
    m.current = setTimeout(() => g(false), 2600);
  }, []);
  let T = u(() => {
    let e = f.current;
    if (e) {
      if (e.paused) {
        e.play();
      } else {
        e.pause();
      }
    }
  }, []);
  return d(`div`, {
    ref: p,
    style: {
      position: `absolute`,
      inset: 0,
      background: `#000`
    },
    onMouseMove: a ? x : undefined,
    onMouseEnter: () => b(true),
    onMouseLeave: () => {
      if (a) {
        S();
      }
      b(false);
    },
    children: [c(`video`, {
      ref: f,
      src: e,
      style: {
        width: `100%`,
        height: `100%`,
        objectFit: `cover`,
        objectPosition: l,
        display: `block`,
        cursor: a ? `pointer` : `default`,
        pointerEvents: a ? `auto` : `none`
      },
      autoPlay: t,
      muted: n,
      loop: i,
      playsInline: true,
      controls: false,
      onClick: a ? T : undefined,
      onPlay: () => v(true),
      onPause: () => v(false)
    }), !_ && a && s.visible && c(`div`, {
      onClick: T,
      style: {
        position: `absolute`,
        inset: 0,
        display: `grid`,
        placeItems: `center`,
        cursor: `pointer`
      },
      children: c(D, {
        config: s,
        isHovered: y
      })
    }), a && c(`div`, {
      onMouseEnter: C,
      onMouseLeave: w,
      style: {
        position: `absolute`,
        inset: 0,
        pointerEvents: `none`
      },
      children: c(O, {
        videoRef: f,
        rootRef: p,
        visible: h
      })
    })]
  });
}
function A(e) {
  let [t, n] = o(false);
  return d(`div`, {
    style: {
      position: `absolute`,
      inset: 0,
      cursor: e.interactive ? `pointer` : `default`,
      userSelect: `none`
    },
    role: e.interactive ? `button` : undefined,
    tabIndex: e.interactive ? 0 : undefined,
    onClick: e.interactive ? e.onLaunch : undefined,
    onKeyDown: t => {
      if (e.interactive && (t.key === `Enter` || t.key === ` `)) {
        t.preventDefault();
        e.onLaunch();
      }
    },
    onMouseEnter: () => n(true),
    onMouseLeave: () => n(false),
    "aria-label": e.interactive ? `Play video` : undefined,
    children: [e.thumbSrc ? c(`img`, {
      src: e.thumbSrc,
      alt: ``,
      draggable: false,
      decoding: `async`,
      loading: e.nativeLazy ? `lazy` : `eager`,
      ...(e.nativeLazy ? {} : {
        fetchPriority: `high`
      }),
      style: {
        position: `absolute`,
        inset: 0,
        width: `100%`,
        height: `100%`,
        objectFit: `cover`,
        objectPosition: e.focalPoint
      }
    }) : c(`div`, {
      style: {
        position: `absolute`,
        inset: 0,
        background: `#181818`
      }
    }), c(`div`, {
      style: {
        position: `absolute`,
        inset: 0,
        background: e.tintCss
      }
    }), e.showLauncher && c(`div`, {
      style: {
        position: `absolute`,
        inset: 0,
        display: `grid`,
        placeItems: `center`,
        pointerEvents: `none`
      },
      children: c(D, {
        config: e.launcherConfig,
        isHovered: t
      })
    })]
  });
}
function ee({
  kind: e
}) {
  return c(`div`, {
    style: {
      position: `absolute`,
      inset: 0,
      display: `grid`,
      placeItems: `center`,
      padding: 20,
      textAlign: `center`,
      color: `rgba(255,255,255,0.35)`,
      fontSize: 12,
      lineHeight: `20px`,
      background: `rgba(255,255,255,0.03)`
    },
    children: N[e]
  });
}
function j(e) {
  let {
    sourceKind: n,
    sourceUrl: i,
    sourceFile: s,
    ytThumbRes: l,
    autoGeneratePoster: d = false,
    poster: f,
    loading: p,
    style: m,
    launcher: h,
    focalPoint: g = `center center`,
    showNativeUI: _ = true,
    autoStart: v = false,
    startMuted: y = true,
    repeat: S = false
  } = e;
  let {
    triggerMode: E = `view`,
    preloadMargin: D = 300,
    nativeLazy: O = true,
    releaseOffscreen: j = true
  } = p ?? {};
  let {
    cornerRadius: M = 18,
    strokeWidth: N = 1,
    strokeColor: P = `rgba(255,255,255,0.15)`,
    elevation: F = 18,
    tintAlpha: L = 0.2,
    tintColor: R = `#000000`
  } = m ?? {};
  let z = {
    visible: true,
    style: `default`,
    customIcon: ``,
    diameter: 64,
    iconSize: 0.4,
    radius: 999,
    bgColor: `#000000`,
    bgOpacity: 0.7,
    bgBlur: 0,
    borderWidth: 0,
    borderColor: `rgba(255,255,255,0.1)`,
    glyphColor: `#ffffff`,
    hoverScale: 1.06,
    ...h
  };
  let B = b.current() === b.canvas;
  let V = r(null);
  let [H, U] = o(false);
  let [W, G] = o(false);
  let [K, q] = o(false);
  let [J, Y] = o(``);
  let X = t(() => n === `upload` ? s?.trim() || null : i?.trim() ? n === `youtube` ? C(i) : n === `vimeo` ? w(i) : i.trim() : null, [n, i, s]);
  a(() => {
    Y(``);
  }, [X, n]);
  let Z = !!X;
  let Q = n === `cdn` || n === `upload`;
  let $ = n === `youtube` || n === `vimeo`;
  let te = !$ && !d && f?.useCustom && f?.image ? f.image : J;
  let ne = t(() => !Z || B ? false : E === `click` ? W : H, [Z, E, H, W, B]);
  a(() => {
    if (!!Z && !!H && !B && !Q) {
      if (n === `youtube`) {
        T(`https://www.youtube-nocookie.com`);
        T(`https://www.youtube.com`);
        T(`https://i.ytimg.com`);
      }
      if (n === `vimeo`) {
        T(`https://player.vimeo.com`);
        T(`https://i.vimeocdn.com`);
      }
    }
  }, [Z, H, B, n, Q]);
  let re = t(() => {
    if (!X || Q) {
      return ``;
    }
    if (n === `youtube`) {
      let e = new URLSearchParams({
        playsinline: `1`,
        rel: `0`,
        controls: _ ? `1` : `0`
      });
      if (v || K) {
        e.set(`autoplay`, `1`);
      }
      if (y) {
        e.set(`mute`, `1`);
      }
      if (S) {
        e.set(`loop`, `1`);
        e.set(`playlist`, X);
      }
      return `https://www.youtube-nocookie.com/embed/${X}?${e}`;
    }
    if (n === `vimeo`) {
      let e = new URLSearchParams({
        playsinline: `1`,
        controls: _ ? `1` : `0`
      });
      if (v || K) {
        e.set(`autoplay`, `1`);
      }
      if (y) {
        e.set(`muted`, `1`);
      }
      if (S) {
        e.set(`loop`, `1`);
      }
      return `https://player.vimeo.com/video/${X}?${e}`;
    }
    return ``;
  }, [X, n, v, y, S, _, K, Q]);
  a(() => {
    let e = V.current;
    if (!e) {
      return;
    }
    let t = Math.max(0, D);
    let n = Math.max(t + 500, 1000);
    let r = new IntersectionObserver(([e]) => {
      if (e?.isIntersecting) {
        U(true);
      }
    }, {
      threshold: 0.1,
      rootMargin: `${t}px 0px ${t}px 0px`
    });
    let i = new IntersectionObserver(([e]) => {
      if (!e?.isIntersecting && j) {
        U(false);
        G(false);
        q(false);
      }
    }, {
      threshold: 0,
      rootMargin: `${n}px 0px ${n}px 0px`
    });
    r.observe(e);
    i.observe(e);
    return () => {
      r.disconnect();
      i.disconnect();
    };
  }, [D, j]);
  a(() => {
    if (!Z || !Q || !$ && f?.useCustom && f?.image && !d || !B && !d) {
      return;
    }
    let e = I.get(X);
    if (e) {
      Y(e);
      return;
    }
    let t = document.createElement(`video`);
    t.src = X;
    t.muted = true;
    t.playsInline = true;
    t.preload = `metadata`;
    t.crossOrigin = `anonymous`;
    let n = () => {
      try {
        let e = document.createElement(`canvas`);
        e.width = t.videoWidth || 640;
        e.height = t.videoHeight || 360;
        let n = e.getContext(`2d`);
        if (n) {
          n.drawImage(t, 0, 0, e.width, e.height);
          let r = e.toDataURL(`image/jpeg`, 0.85);
          if (r && r !== `data:,`) {
            I.set(X, r);
            Y(r);
          }
        }
      } catch {}
      t.src = ``;
    };
    let r = () => {
      t.currentTime = 0.001;
    };
    t.addEventListener(`loadedmetadata`, r);
    t.addEventListener(`seeked`, n);
    t.load();
    return () => {
      t.removeEventListener(`loadedmetadata`, r);
      t.removeEventListener(`seeked`, n);
      t.src = ``;
    };
  }, [Z, Q, B, X, f, $, d]);
  a(() => {
    if (!!Z && !!H && !Q && (n === `youtube` && X && Y(`https://i.ytimg.com/vi/${X}/${l ?? `hqdefault`}.jpg`), n === `vimeo` && X)) {
      let e = new AbortController();
      (async () => {
        try {
          let t = await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${X}`, {
            signal: e.signal
          });
          if (t.ok) {
            let e = await t.json();
            if (e?.thumbnail_url) {
              Y(e.thumbnail_url);
            }
          }
        } catch {}
      })();
      return () => e.abort();
    }
  }, [Z, H, n, X, l, Q]);
  let ie = u((e = false) => {
    if (Z) {
      if (e) {
        q(true);
      }
      G(true);
    }
  }, [Z]);
  return c(`div`, {
    ref: V,
    style: {
      position: `relative`,
      width: `100%`,
      height: `100%`,
      minWidth: 240,
      minHeight: 135,
      borderRadius: M,
      overflow: `hidden`,
      border: N > 0 ? `${N}px solid ${P}` : `none`,
      boxShadow: F > 0 ? `0 ${F}px ${F * 2}px rgba(0,0,0,0.22)` : `none`,
      background: `#0d0d0d`,
      WebkitTapHighlightColor: `transparent`,
      contain: `layout style paint`
    },
    children: c(`div`, {
      style: {
        position: `relative`,
        width: `100%`,
        height: `100%`
      },
      children: c(`div`, {
        style: {
          position: `absolute`,
          inset: 0
        },
        children: Z ? ne ? Q ? c(k, {
          src: X,
          autoStart: v || K,
          startMuted: y,
          repeat: S,
          showCustomUI: _,
          launcherConfig: z,
          focalPoint: g
        }, X) : c(`iframe`, {
          src: re,
          style: {
            position: `absolute`,
            inset: 0,
            width: `100%`,
            height: `100%`,
            border: `none`,
            display: `block`
          },
          allow: `accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share`,
          allowFullScreen: true,
          loading: `lazy`,
          title: `Video player`
        }, re) : c(A, {
          thumbSrc: te,
          tintCss: x(R, L),
          showLauncher: z.visible && !$ && E === `click`,
          launcherConfig: z,
          nativeLazy: O,
          interactive: E === `click` && Z,
          focalPoint: g,
          onLaunch: () => ie(true)
        }) : c(ee, {
          kind: n
        })
      })
    })
  });
}
var M;
var N;
var P;
var F;
var I;
var L;
var R;
var z;
var B;
var V;
var H;
var U;
var W = e(() => {
  f();
  n();
  _();
  M = (e, t, n) => Math.max(t, Math.min(n, e));
  N = {
    youtube: `Paste a YouTube link or video ID in the side panel`,
    vimeo: `Paste a Vimeo link or video ID in the side panel`,
    cdn: `Paste a direct video URL in the side panel`,
    upload: `Upload a video file in the side panel`
  };
  P = /^[a-zA-Z0-9_-]{11}$/;
  F = /(?:v=|\/embed\/|youtu\.be\/|\/shorts\/|\/live\/)([a-zA-Z0-9_-]{11})/;
  I = new Map();
  L = new Set();
  R = l(() => c(`svg`, {
    viewBox: `0 0 24 24`,
    width: `100%`,
    height: `100%`,
    fill: `currentColor`,
    children: c(`path`, {
      d: `M8.5 6.5v11c0 .83.94 1.3 1.6.8l8-5.5c.57-.39.57-1.21 0-1.6l-8-5.5c-.66-.5-1.6-.03-1.6.8Z`
    })
  }));
  z = l(() => c(`svg`, {
    viewBox: `0 0 24 24`,
    width: `100%`,
    height: `100%`,
    fill: `currentColor`,
    children: c(`path`, {
      d: `M7 5h3v14H7zm7 0h3v14h-3z`
    })
  }));
  B = l(() => c(`svg`, {
    viewBox: `0 0 24 24`,
    width: `100%`,
    height: `100%`,
    fill: `currentColor`,
    children: c(`path`, {
      d: `M3 9v6h4l5 5V4L7 9H3zm13.5 3A4.5 4.5 0 0 0 14 7.97v8.05c1.48-.73 2.5-2.25 2.5-4.02z`
    })
  }));
  V = l(() => c(`svg`, {
    viewBox: `0 0 24 24`,
    width: `100%`,
    height: `100%`,
    fill: `currentColor`,
    children: c(`path`, {
      d: `M16.5 12A4.5 4.5 0 0 0 14 7.97v2.21l2.45 2.45c.03-.2.05-.41.05-.63zm2.5 0c0 .94-.2 1.82-.54 2.64l1.51 1.51A8.796 8.796 0 0 0 21 12c0-4.28-3-7.86-7-8.77v2.06c2.89.86 5 3.54 5 6.71zM4.27 3 3 4.27 7.73 9H3v6h4l5 5v-6.73l4.25 4.25c-.67.52-1.42.93-2.25 1.18v2.06A8.99 8.99 0 0 0 17.73 18L19 19.27 20.27 18 5.27 3 4.27 3zM12 4 9.91 6.09 12 8.18V4z`
    })
  }));
  H = l(({
    active: e
  }) => c(`svg`, {
    viewBox: `0 0 24 24`,
    width: `100%`,
    height: `100%`,
    fill: `currentColor`,
    opacity: e ? 1 : 0.45,
    children: c(`path`, {
      d: `M7 7h10v3l4-4-4-4v3H5v6h2V7zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2v4z`
    })
  }));
  U = l(() => c(`svg`, {
    viewBox: `0 0 24 24`,
    width: `100%`,
    height: `100%`,
    fill: `currentColor`,
    children: c(`path`, {
      d: `M7 14H5v5h5v-2H7v-3zm-2-4h2V7h3V5H5v5zm12 7h-3v2h5v-5h-2v3zM14 5v2h3v3h2V5h-5z`
    })
  }));
  j.defaultProps = {
    sourceKind: `youtube`,
    sourceUrl: ``,
    sourceFile: ``,
    ytThumbRes: `hqdefault`,
    autoGeneratePoster: false,
    poster: {
      useCustom: false,
      image: ``
    },
    loading: {
      triggerMode: `view`,
      preloadMargin: 300,
      nativeLazy: true,
      releaseOffscreen: true
    },
    style: {
      cornerRadius: 18,
      strokeWidth: 1,
      strokeColor: `rgba(255,255,255,0.15)`,
      elevation: 18,
      tintAlpha: 0.2,
      tintColor: `#000000`
    },
    launcher: {
      visible: true,
      style: `default`,
      customIcon: ``,
      diameter: 64,
      iconSize: 0.4,
      radius: 999,
      bgColor: `#000000`,
      bgOpacity: 0.7,
      bgBlur: 0,
      borderWidth: 0,
      borderColor: `rgba(255,255,255,0.1)`,
      glyphColor: `#ffffff`,
      hoverScale: 1.06
    },
    focalPoint: `center center`,
    showNativeUI: true,
    autoStart: false,
    startMuted: true,
    repeat: false
  };
  g(j, {
    sourceKind: {
      type: y.Enum,
      title: `Source`,
      options: [`youtube`, `vimeo`, `cdn`, `upload`],
      optionTitles: [`YouTube`, `Vimeo`, `Direct URL`, `Upload`]
    },
    sourceUrl: {
      type: y.String,
      title: `Link`,
      placeholder: `Paste link or ID`,
      hidden: e => e.sourceKind === `upload`
    },
    sourceFile: {
      type: y.File,
      title: `File`,
      allowedFileTypes: [`mp4`, `webm`, `mov`, `m4v`, `ogg`],
      hidden: e => e.sourceKind !== `upload`
    },
    ytThumbRes: {
      type: y.Enum,
      title: `YT Thumb`,
      options: [`hqdefault`, `mqdefault`, `maxresdefault`],
      optionTitles: [`HQ`, `MQ`, `Max`],
      defaultValue: `hqdefault`,
      hidden: e => e.sourceKind !== `youtube`
    },
    autoGeneratePoster: {
      type: y.Boolean,
      title: `Auto Poster`,
      defaultValue: false,
      hidden: e => e.sourceKind === `youtube` || e.sourceKind === `vimeo`
    },
    poster: {
      type: y.Object,
      title: `Poster`,
      hidden: e => e.sourceKind === `youtube` || e.sourceKind === `vimeo` || e.autoGeneratePoster === true,
      controls: {
        useCustom: {
          type: y.Boolean,
          title: `Custom`,
          defaultValue: false
        },
        image: {
          type: y.Image,
          title: `Image`,
          hidden: e => !e.useCustom
        }
      }
    },
    loading: {
      type: y.Object,
      title: `Performance`,
      controls: {
        triggerMode: {
          type: y.Enum,
          title: `Trigger`,
          options: [`view`, `click`],
          optionTitles: [`On View`, `On Click`],
          displaySegmentedControl: true,
          defaultValue: `view`
        },
        preloadMargin: {
          type: y.Number,
          title: `Preload px`,
          min: 0,
          max: 1200,
          step: 25,
          displayStepper: true,
          defaultValue: 300
        },
        nativeLazy: {
          type: y.Boolean,
          title: `Lazy Image`,
          defaultValue: true
        },
        releaseOffscreen: {
          type: y.Boolean,
          title: `Unload Offscreen`,
          defaultValue: true
        }
      }
    },
    style: {
      type: y.Object,
      title: `Frame`,
      controls: {
        cornerRadius: {
          type: y.Number,
          title: `Radius`,
          min: 0,
          max: 64,
          step: 1,
          defaultValue: 18
        },
        elevation: {
          type: y.Number,
          title: `Shadow`,
          min: 0,
          max: 60,
          step: 1,
          defaultValue: 18
        },
        strokeWidth: {
          type: y.Number,
          title: `Stroke`,
          min: 0,
          max: 6,
          step: 1,
          defaultValue: 1
        },
        strokeColor: {
          type: y.Color,
          title: `Stroke Color`,
          defaultValue: `rgba(255,255,255,0.15)`
        },
        tintAlpha: {
          type: y.Number,
          title: `Tint`,
          min: 0,
          max: 0.9,
          step: 0.01,
          defaultValue: 0.2
        },
        tintColor: {
          type: y.Color,
          title: `Tint Color`,
          defaultValue: `#000000`
        }
      }
    },
    launcher: {
      type: y.Object,
      title: `Play Button`,
      hidden: e => e.sourceKind === `youtube` || e.sourceKind === `vimeo`,
      controls: {
        visible: {
          type: y.Boolean,
          title: `Visible`,
          defaultValue: true
        },
        style: {
          type: y.Enum,
          title: `Icon Style`,
          options: [`default`, `custom`],
          optionTitles: [`Default`, `Img`],
          displaySegmentedControl: true,
          defaultValue: `default`
        },
        customIcon: {
          type: y.Image,
          title: `Image`,
          hidden: e => e.style !== `custom`
        },
        diameter: {
          type: y.Number,
          title: `Size`,
          min: 36,
          max: 180,
          step: 1,
          defaultValue: 64
        },
        iconSize: {
          type: y.Number,
          title: `Icon Scale`,
          min: 0.1,
          max: 1,
          step: 0.01,
          defaultValue: 0.4
        },
        radius: {
          type: y.Number,
          title: `Radius`,
          min: 0,
          max: 999,
          step: 1,
          defaultValue: 999
        },
        bgColor: {
          type: y.Color,
          title: `BG Color`,
          defaultValue: `#000000`
        },
        bgOpacity: {
          type: y.Number,
          title: `BG Opacity`,
          min: 0,
          max: 1,
          step: 0.01,
          defaultValue: 0.7
        },
        bgBlur: {
          type: y.Number,
          title: `BG Blur`,
          min: 0,
          max: 40,
          step: 1,
          defaultValue: 0
        },
        borderWidth: {
          type: y.Number,
          title: `Border`,
          min: 0,
          max: 10,
          step: 1,
          defaultValue: 0
        },
        borderColor: {
          type: y.Color,
          title: `Border Color`,
          defaultValue: `rgba(255,255,255,0.1)`
        },
        glyphColor: {
          type: y.Color,
          title: `Icon Tint`,
          defaultValue: `#ffffff`,
          hidden: e => e.style === `custom`
        },
        hoverScale: {
          type: y.Number,
          title: `Hover Scale`,
          min: 1,
          max: 1.5,
          step: 0.01,
          defaultValue: 1.06
        }
      }
    },
    focalPoint: {
      type: y.Enum,
      title: `Focal Point`,
      options: [`center center`, `center top`, `center bottom`, `left center`, `right center`, `left top`, `right top`, `left bottom`, `right bottom`],
      optionTitles: [`Center`, `Top`, `Bottom`, `Left`, `Right`, `Top Left`, `Top Right`, `Bottom Left`, `Bottom Right`],
      defaultValue: `center center`
    },
    showNativeUI: {
      type: y.Boolean,
      title: `Controls`,
      defaultValue: true
    },
    autoStart: {
      type: y.Boolean,
      title: `Autoplay`,
      defaultValue: false
    },
    startMuted: {
      type: y.Boolean,
      title: `Muted`,
      defaultValue: true
    },
    repeat: {
      type: y.Boolean,
      title: `Loop`,
      defaultValue: false
    }
  });
});
var G;
var K;
var q;
var J;
var Y = e(() => {
  _();
  h.loadFonts([`BI;BDO Grotesk/variable/v0`, `Inter-Black`, `Inter-BlackItalic`, `Inter-BoldItalic`]);
  G = [{
    defaultValue: 400,
    maxValue: 900,
    minValue: 300,
    name: `Weight`,
    tag: `wght`
  }];
  K = [{
    explicitInter: true,
    fonts: [{
      cssFamilyName: `BDO Grotesk Variable`,
      source: `builtIn`,
      style: `normal`,
      uiFamilyName: `BDO Grotesk`,
      url: `https://framerusercontent.com/assets/FcybOZJ2ipUdK2dQmwN3gFVAvuk.woff2`,
      variationAxes: G,
      weight: `400`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/mkY5Sgyq51ik0AMrSBwhm9DJg.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/X5hj6qzcHUYv7h1390c8Rhm6550.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/gQhNpS3tN86g8RcVKYUUaKt2oMQ.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/cugnVhSraaRyANCaUtI5FV17wk.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/5HcVoGak8k5agFJSaKa4floXVu0.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/rZ5DdENNqIdFTIyQQiP5isO7M.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `normal`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/P2Bw01CtL0b9wqygO0sSVogWbo.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0460-052F, U+1C80-1C88, U+20B4, U+2DE0-2DFF, U+A640-A69F, U+FE2E-FE2F`,
      url: `https://framerusercontent.com/assets/05KsVHGDmqXSBXM4yRZ65P8i0s.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0301, U+0400-045F, U+0490-0491, U+04B0-04B1, U+2116`,
      url: `https://framerusercontent.com/assets/ky8ovPukK4dJ1Pxq74qGhOqCYI.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+1F00-1FFF`,
      url: `https://framerusercontent.com/assets/vvNSqIj42qeQ2bvCRBIWKHscrc.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0370-03FF`,
      url: `https://framerusercontent.com/assets/3ZmXbBKToJifDV9gwcifVd1tEY.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0100-024F, U+0259, U+1E00-1EFF, U+2020, U+20A0-20AB, U+20AD-20CF, U+2113, U+2C60-2C7F, U+A720-A7FF`,
      url: `https://framerusercontent.com/assets/FNfhX3dt4ChuLJq2PwdlxHO7PU.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0000-00FF, U+0131, U+0152-0153, U+02BB-02BC, U+02C6, U+02DA, U+02DC, U+2000-206F, U+2070, U+2074-207E, U+2080-208E, U+20AC, U+2122, U+2191, U+2193, U+2212, U+2215, U+FEFF, U+FFFD`,
      url: `https://framerusercontent.com/assets/gcnfba68tfm7qAyrWRCf9r34jg.woff2`,
      weight: `900`
    }, {
      cssFamilyName: `Inter`,
      source: `framer`,
      style: `italic`,
      uiFamilyName: `Inter`,
      unicodeRange: `U+0102-0103, U+0110-0111, U+0128-0129, U+0168-0169, U+01A0-01A1, U+01AF-01B0, U+1EA0-1EF9, U+20AB`,
      url: `https://framerusercontent.com/assets/efTfQcBJ53kM2pB1hezSZ3RDUFs.woff2`,
      weight: `900`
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
    }]
  }];
  q = [`.framer-9vETw .framer-styles-preset-qd9pbg:not(.rich-text-wrapper), .framer-9vETw .framer-styles-preset-qd9pbg.rich-text-wrapper h3 { --framer-font-family: "BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.05em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; }`, `@media (max-width: 1199px) and (min-width: 810px) { .framer-9vETw .framer-styles-preset-qd9pbg:not(.rich-text-wrapper), .framer-9vETw .framer-styles-preset-qd9pbg.rich-text-wrapper h3 { --framer-font-family: "BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 24px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.05em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`, `@media (max-width: 809px) and (min-width: 0px) { .framer-9vETw .framer-styles-preset-qd9pbg:not(.rich-text-wrapper), .framer-9vETw .framer-styles-preset-qd9pbg.rich-text-wrapper h3 { --framer-font-family: "BDO Grotesk Variable", "BDO Grotesk Variable Placeholder", sans-serif; --framer-font-family-bold: "Inter", sans-serif; --framer-font-family-bold-italic: "Inter", sans-serif; --framer-font-family-italic: "Inter", "Inter Placeholder", sans-serif; --framer-font-open-type-features: normal; --framer-font-size: 21px; --framer-font-style: normal; --framer-font-style-bold: normal; --framer-font-style-bold-italic: italic; --framer-font-style-italic: italic; --framer-font-variation-axes: normal; --framer-font-weight: 400; --framer-font-weight-bold: 900; --framer-font-weight-bold-italic: 900; --framer-font-weight-italic: 700; --framer-letter-spacing: -0.05em; --framer-line-height: 1.2em; --framer-paragraph-spacing: 40px; --framer-text-alignment: start; --framer-text-color: var(--token-40ef7a33-051b-4737-bc29-b96a310be4d5); --framer-text-decoration: none; --framer-text-stroke-color: initial; --framer-text-stroke-width: initial; --framer-text-transform: none; } }`];
  J = `framer-9vETw`;
});
function X(e) {
  if (e < 10) {
    return `0${e}`;
  } else {
    return `${e}`;
  }
}
function Z(e, t, n, r) {
  let i = Math.floor(e / t);
  let a = e % t;
  let o = i % 60;
  let s = Math.floor(i / 60) % 60;
  let c = Math.floor(i / 3600);
  let l = [];
  if (r) {
    l.push(X(c));
  }
  l.push(X(s));
  l.push(X(o));
  let u = l.join(`:`);
  if (n) {
    u += `:${X(a)}`;
  }
  return u;
}
function Q(e) {
  let {
    label: t = `REC`,
    startSeconds: n = 848,
    loop: i = true,
    loopSeconds: l = 30,
    fps: u = 24,
    showFrames: f = true,
    showHours: m = true,
    dotColor: h = `#DB3903`,
    textColor: g = `rgba(244, 242, 237, 0.7)`,
    dotSize: _ = 8,
    dotNudge: y = 3,
    gap: b = 8,
    font: x
  } = e;
  let S = v();
  let C = Math.floor(n * u);
  let w = Math.max(1, Math.floor(l * u));
  let [T, E] = o(C);
  let D = r(0);
  a(() => {
    if (S || s === undefined) {
      return;
    }
    let e = 0;
    D.current = performance.now();
    let t = () => {
      let n = (performance.now() - D.current) / 1000;
      let r = Math.floor(n * u);
      let a = i ? C + r % w : C + r;
      E(e => e === a ? e : a);
      e = requestAnimationFrame(t);
    };
    e = requestAnimationFrame(t);
    return () => cancelAnimationFrame(e);
  }, [S, C, u, i, w]);
  let O = Z(T, u, f, m);
  let k = {
    fontFamily: x && x.fontFamily || `BDO Grotesk, sans-serif`,
    fontSize: x && x.fontSize || 12,
    fontWeight: x && x.fontWeight || 500,
    letterSpacing: x && x.letterSpacing || `0.04em`,
    lineHeight: x && x.lineHeight || `1em`,
    fontStyle: x && x.fontStyle || `normal`,
    color: g,
    fontVariantNumeric: `tabular-nums`,
    whiteSpace: `nowrap`
  };
  return d(`div`, {
    style: {
      position: `relative`,
      display: `flex`,
      alignItems: `center`,
      gap: b,
      minWidth: `max-content`,
      ...e.style
    },
    children: [c(p.div, {
      "aria-hidden": true,
      style: {
        width: _,
        height: _,
        borderRadius: _,
        backgroundColor: h,
        marginBottom: y,
        flexShrink: 0
      },
      animate: S ? {
        opacity: 1
      } : {
        opacity: [1, 1, 0.15, 0.15, 1]
      },
      transition: S ? undefined : {
        duration: 1.6,
        repeat: Infinity,
        times: [0, 0.45, 0.5, 0.95, 1],
        ease: `linear`
      }
    }), d(`span`, {
      style: k,
      children: [t ? `${t} ` : ``, O]
    })]
  });
}
var $ = e(() => {
  i();
  f();
  _();
  n();
  m();
  g(Q, {
    label: {
      type: y.String,
      title: `Label`,
      defaultValue: `REC`
    },
    startSeconds: {
      type: y.Number,
      title: `Start (s)`,
      defaultValue: 848,
      min: 0,
      max: 86400,
      step: 1
    },
    loop: {
      type: y.Boolean,
      title: `Loop`,
      defaultValue: true
    },
    loopSeconds: {
      type: y.Number,
      title: `Loop Length (s)`,
      defaultValue: 30,
      min: 1,
      max: 600,
      step: 1,
      hidden: e => !e.loop
    },
    fps: {
      type: y.Number,
      title: `FPS`,
      defaultValue: 24,
      min: 1,
      max: 120,
      step: 1
    },
    showHours: {
      type: y.Boolean,
      title: `Hours`,
      defaultValue: true
    },
    showFrames: {
      type: y.Boolean,
      title: `Frames`,
      defaultValue: true
    },
    dotColor: {
      type: y.Color,
      title: `Dot`,
      defaultValue: `#DB3903`
    },
    textColor: {
      type: y.Color,
      title: `Text`,
      defaultValue: `rgba(244, 242, 237, 0.7)`
    },
    dotSize: {
      type: y.Number,
      title: `Dot Size`,
      defaultValue: 8,
      min: 2,
      max: 24,
      step: 1
    },
    dotNudge: {
      type: y.Number,
      title: `Dot Nudge`,
      defaultValue: 3,
      min: -10,
      max: 10,
      step: 1,
      unit: `px`
    },
    gap: {
      type: y.Number,
      title: `Gap`,
      defaultValue: 8,
      min: 0,
      max: 40,
      step: 1
    },
    font: {
      type: y.Font,
      title: `Font`,
      controls: `extended`,
      defaultFontType: `sans-serif`,
      defaultValue: {
        variant: `Medium`,
        fontSize: 12,
        letterSpacing: `0.04em`,
        lineHeight: `1em`
      }
    }
  });
});
export { K as a, W as c, q as i, $ as n, Y as o, J as r, j as s, Q as t };
//# sourceMappingURL=RecTimer.BDamQKC1.mjs.map