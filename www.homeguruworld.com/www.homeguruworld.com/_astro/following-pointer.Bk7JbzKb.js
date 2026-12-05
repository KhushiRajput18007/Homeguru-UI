import {
    j as c
} from "./jsx-runtime.D3GSbgeI.js";
import {
    r as n,
    R as D
} from "./index.Cs-REvGi.js";
import {
    M as G,
    e as z,
    d as W,
    P as T,
    g as A,
    a as K,
    L as N,
    u as S,
    m as U
} from "./use-motion-value.B9IytmIb.js";

function $(e, o) {
    if (typeof e == "function") return e(o);
    e != null && (e.current = o)
}

function V(...e) {
    return o => {
        let t = !1;
        const i = e.map(a => {
            const l = $(a, o);
            return !t && typeof l == "function" && (t = !0), l
        });
        if (t) return () => {
            for (let a = 0; a < i.length; a++) {
                const l = i[a];
                typeof l == "function" ? l() : $(e[a], null)
            }
        }
    }
}

function X(...e) {
    return n.useCallback(V(...e), e)
}
class Y extends n.Component {
    getSnapshotBeforeUpdate(o) {
        const t = this.props.childRef.current;
        if (t && o.isPresent && !this.props.isPresent && this.props.pop !== !1) {
            const i = t.offsetParent,
                a = z(i) && i.offsetWidth || 0,
                l = z(i) && i.offsetHeight || 0,
                s = this.props.sizeRef.current;
            s.height = t.offsetHeight || 0, s.width = t.offsetWidth || 0, s.top = t.offsetTop, s.left = t.offsetLeft, s.right = a - s.width - s.left, s.bottom = l - s.height - s.top
        }
        return null
    }
    componentDidUpdate() {}
    render() {
        return this.props.children
    }
}

function Z({
    children: e,
    isPresent: o,
    anchorX: t,
    anchorY: i,
    root: a,
    pop: l
}) {
    const s = n.useId(),
        h = n.useRef(null),
        w = n.useRef({
            width: 0,
            height: 0,
            top: 0,
            left: 0,
            right: 0,
            bottom: 0
        }),
        {
            nonce: g
        } = n.useContext(G),
        f = e.props ? .ref ? ? e ? .ref,
        y = X(h, f);
    return n.useInsertionEffect(() => {
        const {
            width: u,
            height: r,
            top: m,
            left: C,
            right: v,
            bottom: L
        } = w.current;
        if (o || l === !1 || !h.current || !u || !r) return;
        const E = t === "left" ? `left: ${C}` : `right: ${v}`,
            b = i === "bottom" ? `bottom: ${L}` : `top: ${m}`;
        h.current.dataset.motionPopId = s;
        const p = document.createElement("style");
        g && (p.nonce = g);
        const R = a ? ? document.head;
        return R.appendChild(p), p.sheet && p.sheet.insertRule(`
          [data-motion-pop-id="${s}"] {
            position: absolute !important;
            width: ${u}px !important;
            height: ${r}px !important;
            ${E}px !important;
            ${b}px !important;
          }
        `), () => {
            R.contains(p) && R.removeChild(p)
        }
    }, [o]), c.jsx(Y, {
        isPresent: o,
        childRef: h,
        sizeRef: w,
        pop: l,
        children: l === !1 ? e : n.cloneElement(e, {
            ref: y
        })
    })
}
const _ = ({
    children: e,
    initial: o,
    isPresent: t,
    onExitComplete: i,
    custom: a,
    presenceAffectsLayout: l,
    mode: s,
    anchorX: h,
    anchorY: w,
    root: g
}) => {
    const f = W(q),
        y = n.useId();
    let u = !0,
        r = n.useMemo(() => (u = !1, {
            id: y,
            initial: o,
            isPresent: t,
            custom: a,
            onExitComplete: m => {
                f.set(m, !0);
                for (const C of f.values())
                    if (!C) return;
                i && i()
            },
            register: m => (f.set(m, !1), () => f.delete(m))
        }), [t, f, i]);
    return l && u && (r = { ...r
    }), n.useMemo(() => {
        f.forEach((m, C) => f.set(C, !1))
    }, [t]), n.useEffect(() => {
        !t && !f.size && i && i()
    }, [t]), e = c.jsx(Z, {
        pop: s === "popLayout",
        isPresent: t,
        anchorX: h,
        anchorY: w,
        root: g,
        children: e
    }), c.jsx(T.Provider, {
        value: r,
        children: e
    })
};

function q() {
    return new Map
}
const M = e => e.key || "";

function F(e) {
    const o = [];
    return n.Children.forEach(e, t => {
        n.isValidElement(t) && o.push(t)
    }), o
}
const J = ({
        children: e,
        custom: o,
        initial: t = !0,
        onExitComplete: i,
        presenceAffectsLayout: a = !0,
        mode: l = "sync",
        propagate: s = !1,
        anchorX: h = "left",
        anchorY: w = "top",
        root: g
    }) => {
        const [f, y] = A(s), u = n.useMemo(() => F(e), [e]), r = s && !f ? [] : u.map(M), m = n.useRef(!0), C = n.useRef(u), v = W(() => new Map), L = n.useRef(new Set), [E, b] = n.useState(u), [p, R] = n.useState(u);
        K(() => {
            m.current = !1, C.current = u;
            for (let x = 0; x < p.length; x++) {
                const d = M(p[x]);
                r.includes(d) ? (v.delete(d), L.current.delete(d)) : v.get(d) !== !0 && v.set(d, !1)
            }
        }, [p, r.length, r.join("-")]);
        const k = [];
        if (u !== E) {
            let x = [...u];
            for (let d = 0; d < p.length; d++) {
                const j = p[d],
                    P = M(j);
                r.includes(P) || (x.splice(d, 0, j), k.push(j))
            }
            return l === "wait" && k.length && (x = k), R(F(x)), b(u), null
        }
        const {
            forceRender: H
        } = n.useContext(N);
        return c.jsx(c.Fragment, {
            children: p.map(x => {
                const d = M(x),
                    j = s && !f ? !1 : u === p || r.includes(d),
                    P = () => {
                        if (L.current.has(d)) return;
                        if (L.current.add(d), v.has(d)) v.set(d, !0);
                        else return;
                        let I = !0;
                        v.forEach(B => {
                            B || (I = !1)
                        }), I && (H ? .(), R(C.current), s && y ? .(), i && i())
                    };
                return c.jsx(_, {
                    isPresent: j,
                    initial: !m.current || t ? void 0 : !1,
                    custom: o,
                    presenceAffectsLayout: a,
                    mode: l,
                    root: g,
                    onExitComplete: j ? void 0 : P,
                    anchorX: h,
                    anchorY: w,
                    children: x
                }, d)
            })
        })
    },
    ne = ({
        children: e,
        className: o,
        title: t
    }) => {
        const i = S(0),
            a = S(0),
            l = D.useRef(null),
            [s, h] = n.useState(null),
            [w, g] = n.useState(!1),
            [f, y] = n.useState(!1);
        n.useEffect(() => {
            y(window.matchMedia("(pointer: coarse)").matches);
            const r = () => {
                l.current && h(l.current.getBoundingClientRect())
            };
            return r(), window.addEventListener("scroll", r, {
                passive: !0
            }), window.addEventListener("resize", r), () => {
                window.removeEventListener("scroll", r), window.removeEventListener("resize", r)
            }
        }, []);
        const u = r => {
            s && (i.set(r.clientX - s.left), a.set(r.clientY - s.top))
        };
        return c.jsxs("div", {
            ref: l,
            onMouseEnter: () => g(!0),
            onMouseLeave: () => g(!1),
            onMouseMove: u,
            style: {
                cursor: f ? "auto" : "none",
                overflow: "visible"
            },
            className: `relative ${o??""}`,
            children: [f && c.jsxs("div", {
                style: {
                    position: "absolute",
                    bottom: 12,
                    right: 12,
                    zIndex: 50,
                    display: "flex",
                    alignItems: "center",
                    gap: 6,
                    pointerEvents: "none"
                },
                children: [c.jsx("svg", {
                    width: "16",
                    height: "16",
                    viewBox: "0 0 20 20",
                    fill: "none",
                    children: c.jsx("path", {
                        d: "M3 2L17 9L10 11L7 18L3 2Z",
                        fill: "#F97316",
                        stroke: "#c2410c",
                        strokeWidth: "1.2",
                        strokeLinejoin: "round"
                    })
                }), c.jsx("span", {
                    style: {
                        backgroundColor: "#F97316",
                        color: "#fff",
                        borderRadius: 999,
                        padding: "2px 10px",
                        fontSize: 11,
                        fontWeight: 500,
                        whiteSpace: "nowrap"
                    },
                    children: t || "HomeGuru"
                })]
            }), c.jsx(J, {
                children: !f && w && c.jsx(O, {
                    x: i,
                    y: a,
                    title: t
                })
            }), e]
        })
    },
    O = ({
        x: e,
        y: o,
        title: t
    }) => c.jsx(U.div, {
        className: "absolute z-[9999]",
        style: {
            top: o,
            left: e,
            pointerEvents: "none",
            transform: "translate(-2px, -2px)"
        },
        initial: {
            opacity: 0
        },
        animate: {
            opacity: 1
        },
        exit: {
            opacity: 0
        },
        children: c.jsxs("div", {
            style: {
                position: "relative",
                display: "inline-flex",
                flexDirection: "column",
                alignItems: "flex-start",
                gap: 4
            },
            children: [c.jsx("svg", {
                width: "20",
                height: "20",
                viewBox: "0 0 20 20",
                fill: "none",
                xmlns: "http://www.w3.org/2000/svg",
                children: c.jsx("path", {
                    d: "M3 2L17 9L10 11L7 18L3 2Z",
                    fill: "#F97316",
                    stroke: "#c2410c",
                    strokeWidth: "1.2",
                    strokeLinejoin: "round"
                })
            }), c.jsx("div", {
                style: {
                    marginLeft: 8,
                    backgroundColor: "#F97316",
                    color: "#fff",
                    whiteSpace: "nowrap",
                    borderRadius: 999,
                    padding: "4px 12px",
                    fontSize: 12,
                    fontWeight: 600
                },
                children: t || "HomeGuru"
            })]
        })
    });
export {
    J as A, ne as F
};