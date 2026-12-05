import {
    j as e
} from "./jsx-runtime.D3GSbgeI.js";
import {
    r as t
} from "./index.Cs-REvGi.js";
import {
    g as C
} from "./index.CB87Sc6I.js";
import {
    c as I
} from "./utils.BX0YfC8U.js";
import {
    A,
    F
} from "./following-pointer.Bk7JbzKb.js";
import {
    m as L
} from "./use-motion-value.B9IytmIb.js";
import "./index.yBjzXJbu.js";
const z = ({
    words: i,
    duration: o = 3e3,
    className: s
}) => {
    const [r, p] = t.useState(i[0]), [a, l] = t.useState(!1), d = t.useCallback(() => {
        const u = i[i.indexOf(r) + 1] || i[0];
        p(u), l(!0)
    }, [r, i]);
    return t.useEffect(() => {
        a || setTimeout(() => {
            d()
        }, o)
    }, [a, o, d]), e.jsx(A, {
        onExitComplete: () => l(!1),
        children: e.jsx(L.span, {
            initial: {
                opacity: 0,
                y: 10
            },
            animate: {
                opacity: 1,
                y: 0
            },
            transition: {
                type: "spring",
                stiffness: 100,
                damping: 10
            },
            exit: {
                opacity: 0,
                y: -20,
                filter: "blur(4px)",
                position: "absolute"
            },
            className: I("inline-block relative", s),
            style: {
                color: "#F97316",
                marginLeft: "0.25em"
            },
            children: r
        }, r)
    })
};

function W({
    src: i,
    alt: o
}) {
    const s = t.useRef(null),
        [r, p] = t.useState(!1);
    return t.useEffect(() => {
        s.current ? .complete && p(!0)
    }, []), e.jsxs("div", {
        style: {
            position: "relative",
            width: "100%"
        },
        children: [e.jsx("div", {
            "aria-hidden": "true",
            style: {
                position: "absolute",
                inset: 0,
                background: "linear-gradient(90deg, #ececec 25%, #ddd 37%, #ececec 63%)",
                backgroundSize: "400% 100%",
                animation: r ? "none" : "hg-shimmer 1.4s ease infinite",
                opacity: r ? 0 : 1,
                transition: "opacity 0.3s ease",
                borderRadius: "inherit",
                pointerEvents: "none"
            }
        }), e.jsx("img", {
            ref: s,
            src: i,
            alt: o,
            fetchpriority: "high",
            loading: "eager",
            decoding: "async",
            onLoad: () => p(!0),
            style: {
                display: "block",
                width: "100%",
                height: "auto",
                opacity: 1
            }
        })]
    })
}

function n(i, o, s) {
    return i + (o - i) * s
}

function $() {
    const i = t.useRef(null),
        o = t.useRef(null),
        s = t.useRef(null),
        r = t.useRef(null),
        p = t.useRef(null),
        a = t.useRef(null),
        l = t.useRef(null),
        d = t.useRef(18),
        u = ["Maths", "Coding", "Music", "Science", "English", "Chess"];
    return t.useEffect(() => {
        let f, x = 18,
            y = .88,
            b = .5,
            v = 40,
            m = .88,
            h = .5,
            g = 40;
        const w = () => {
                const c = Math.min(window.scrollY / 650, 1);
                x = n(18, 0, c), y = n(.88, 1, c), b = n(.5, 1, c), v = n(40, 0, c)
            },
            j = () => {
                if (d.current = n(d.current, x, .07), m = n(m, y, .07), h = n(h, b, .07), g = n(g, v, .07), a.current) {
                    const c = `perspective(1200px) rotateX(${d.current.toFixed(3)}deg) scale(${m.toFixed(4)}) translateY(${g.toFixed(2)}px)`,
                        R = h.toFixed(3),
                        S = n(20, 80, 1 - d.current / 18),
                        E = n(-10, -20, 1 - d.current / 18),
                        k = `0 ${S.toFixed(0)}px ${(S*1.6).toFixed(0)}px ${E.toFixed(0)}px rgba(0,0,0,0.28), 0 0 0 1px rgba(255,255,255,0.05)`;
                    a.current.style.transform = c, a.current.style.opacity = R, a.current.style.boxShadow = k, l.current && (l.current.style.transform = c, l.current.style.opacity = R, l.current.style.boxShadow = k)
                }
                f = requestAnimationFrame(j)
            };
        return window.addEventListener("scroll", w, {
            passive: !0
        }), f = requestAnimationFrame(j), () => {
            window.removeEventListener("scroll", w), cancelAnimationFrame(f)
        }
    }, []), t.useEffect(() => {
        C.timeline({
            defaults: {
                ease: "power3.out"
            }
        }).from(i.current, {
            opacity: 0,
            scale: .5,
            y: 10,
            duration: 1,
            delay: .2
        }).from(o.current, {
            opacity: 0,
            y: 20,
            duration: .8
        }, "-=0.6").from(s.current, {
            opacity: 0,
            y: 30,
            duration: 1
        }, "-=0.5").from(r.current, {
            opacity: 0,
            y: 20,
            duration: .8
        }, "-=0.6").from(p.current, {
            opacity: 0,
            scale: .95,
            y: 10,
            duration: .7
        }, "-=0.4")
    }, []), e.jsxs("section", {
        style: {
            position: "relative",
            display: "flex",
            flexDirection: "column",
            paddingTop: "clamp(110px, 20vw, 180px)",
            paddingBottom: "clamp(40px, 6vw, 80px)",
            overflow: "visible"
        },
        children: [e.jsx("div", {
            style: {
                position: "absolute",
                top: "35%",
                left: "50%",
                transform: "translate(-50%, -50%)",
                width: "min(600px, 80vw)",
                height: "min(400px, 50vw)",
                background: "radial-gradient(ellipse, #A5BBFC 0%, #D5E2FF 40%, transparent 70%)",
                opacity: .35,
                filter: "blur(100px)",
                pointerEvents: "none"
            }
        }), e.jsxs("div", {
            style: {
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                width: "90%",
                maxWidth: "800px",
                margin: "0 auto",
                position: "relative",
                zIndex: 10
            },
            children: [e.jsxs("div", {
                ref: o,
                style: {
                    display: "inline-flex",
                    alignItems: "center",
                    gap: 8,
                    border: "1px solid rgba(249,115,22,0.2)",
                    background: "#FFF7ED",
                    borderRadius: 999,
                    padding: "7px 16px",
                    marginBottom: 28
                },
                children: [e.jsx("div", {
                    style: {
                        width: 18,
                        height: 18,
                        borderRadius: "50%",
                        background: "#F97316",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        color: "#fff",
                        fontSize: 9,
                        fontWeight: 700
                    },
                    children: "✦"
                }), e.jsxs("p", {
                    className: "font-matter",
                    style: {
                        fontSize: 11,
                        fontWeight: 500,
                        color: "#92400E",
                        whiteSpace: "nowrap",
                        margin: 0
                    },
                    children: ["India's ", e.jsx("span", {
                        style: {
                            color: "#111",
                            fontWeight: 700
                        },
                        children: "#1"
                    }), " One-on-One Learning Platform"]
                })]
            }), e.jsxs("h1", {
                ref: s,
                className: "font-season-mix",
                style: {
                    fontSize: "clamp(32px, 7.5vw, 72px)",
                    textAlign: "center",
                    lineHeight: 1.12,
                    letterSpacing: "-0.025em",
                    color: "#111",
                    margin: "0 0 16px"
                },
                children: [e.jsxs("span", {
                    style: {
                        display: "block"
                    },
                    children: ["Learn", e.jsx(z, {
                        words: u,
                        duration: 2500
                    })]
                }), e.jsxs("span", {
                    style: {
                        display: "block"
                    },
                    children: ["1 ", e.jsx("span", {
                        style: {
                            color: "#F97316"
                        },
                        children: "on"
                    }), " 1 With the Right Tutor."]
                })]
            }), e.jsx("p", {
                ref: r,
                className: "font-matter",
                style: {
                    fontSize: "clamp(13px, 2.2vw, 20px)",
                    textAlign: "center",
                    lineHeight: 1.6,
                    color: "#888",
                    maxWidth: 500,
                    margin: "0 auto 32px",
                    padding: "0 12px"
                },
                children: "Personalised global learning platform for every age, every skill."
            }), e.jsxs("div", {
                ref: p,
                style: {
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 12,
                    justifyContent: "center",
                    marginBottom: 28
                },
                children: [e.jsx("a", {
                    href: "/find-tutor",
                    style: {
                        textDecoration: "none"
                    },
                    children: e.jsxs("button", {
                        className: "font-matter",
                        style: {
                            display: "inline-flex",
                            alignItems: "center",
                            gap: 10,
                            padding: "14px 28px",
                            borderRadius: 999,
                            border: "none",
                            background: "#F97316",
                            color: "#fff",
                            fontSize: "clamp(13px, 2vw, 15px)",
                            fontWeight: 700,
                            cursor: "pointer",
                            boxShadow: "0 4px 20px rgba(249,115,22,0.35)",
                            whiteSpace: "nowrap"
                        },
                        children: ["Find Your Tutor ", e.jsx("svg", {
                            width: "16",
                            height: "16",
                            viewBox: "0 0 16 16",
                            fill: "none",
                            children: e.jsx("path", {
                                d: "M2.5 8H13.5M13.5 8L8 2.5M13.5 8L8 13.5",
                                stroke: "white",
                                strokeWidth: "2",
                                strokeLinecap: "round",
                                strokeLinejoin: "round"
                            })
                        })]
                    })
                }), e.jsx("a", {
                    href: "/become-a-tutor",
                    style: {
                        textDecoration: "none"
                    },
                    children: e.jsx("button", {
                        className: "font-matter",
                        style: {
                            display: "inline-flex",
                            alignItems: "center",
                            padding: "14px 28px",
                            borderRadius: 999,
                            border: "1px solid #E0E0E0",
                            background: "#fff",
                            color: "#1d1d1f",
                            fontSize: "clamp(13px, 2vw, 15px)",
                            fontWeight: 600,
                            cursor: "pointer",
                            whiteSpace: "nowrap"
                        },
                        children: "Become a Tutor"
                    })
                })]
            }), e.jsxs("div", {
                style: {
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    flexWrap: "wrap"
                },
                children: [e.jsx("div", {
                    style: {
                        display: "flex",
                        alignItems: "center"
                    },
                    children: ["https://img.freepik.com/free-photo/portrait-young-indian-girl_23-2150913044.jpg", "https://img.freepik.com/free-photo/young-bearded-man-with-striped-shirt_273609-5677.jpg", "https://img.freepik.com/free-photo/portrait-smiling-young-woman_23-2149155767.jpg", "https://img.freepik.com/free-photo/close-up-portrait-young-indian-man-with-beard_155003-21680.jpg"].map((f, x) => e.jsx("img", {
                        src: f,
                        alt: "HomeGuru student",
                        width: 28,
                        height: 28,
                        loading: "lazy",
                        decoding: "async",
                        style: {
                            width: 28,
                            height: 28,
                            borderRadius: "50%",
                            border: "2px solid white",
                            objectFit: "cover",
                            position: "relative",
                            zIndex: 4 - x,
                            marginRight: x < 3 ? -8 : 0
                        }
                    }, x))
                }), e.jsxs("p", {
                    className: "font-matter",
                    style: {
                        fontSize: 13,
                        color: "#888",
                        fontWeight: 500,
                        margin: 0
                    },
                    children: ["Loved by ", e.jsx("span", {
                        style: {
                            fontWeight: 700,
                            color: "#555"
                        },
                        children: "30,000+"
                    }), " students"]
                })]
            })]
        }), e.jsx("div", {
            style: {
                width: "100%",
                display: "flex",
                justifyContent: "center",
                paddingTop: "clamp(32px, 6vw, 80px)",
                perspective: "1200px",
                perspectiveOrigin: "50% 0%"
            },
            children: e.jsxs("div", {
                className: "hero-devices",
                style: {
                    width: "90%",
                    maxWidth: "960px",
                    display: "flex",
                    alignItems: "flex-end",
                    gap: "20px",
                    justifyContent: "center"
                },
                children: [e.jsx("div", {
                    style: {
                        flex: "1 1 0",
                        minWidth: 0
                    },
                    children: e.jsx(F, {
                        title: "Homeguru Student Dashboard",
                        children: e.jsx("div", {
                            ref: a,
                            style: {
                                position: "relative",
                                width: "100%",
                                borderRadius: "16px",
                                overflow: "visible",
                                boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.06)",
                                background: "#f0f0f0",
                                transform: "perspective(1200px) rotateX(18deg)",
                                transformOrigin: "50% 0%",
                                willChange: "transform"
                            },
                            children: e.jsx("div", {
                                style: {
                                    borderRadius: "16px",
                                    overflow: "hidden"
                                },
                                children: e.jsx(W, {
                                    src: "/desktop.png",
                                    alt: "Homeguru Student Dashboard"
                                })
                            })
                        })
                    })
                }), e.jsx("div", {
                    className: "hero-phone",
                    style: {
                        flex: "0 0 180px"
                    },
                    children: e.jsx(F, {
                        title: "HomeGuru Mobile App",
                        children: e.jsx("div", {
                            ref: l,
                            style: {
                                position: "relative",
                                width: "100%",
                                borderRadius: "28px",
                                overflow: "visible",
                                boxShadow: "0 40px 80px -20px rgba(0,0,0,0.35), 0 0 0 1px rgba(255,255,255,0.06)",
                                background: "#f0f0f0",
                                transform: "perspective(1200px) rotateX(18deg)",
                                transformOrigin: "50% 0%",
                                willChange: "transform"
                            },
                            children: e.jsx("div", {
                                style: {
                                    borderRadius: "28px",
                                    overflow: "hidden"
                                },
                                children: e.jsx(W, {
                                    src: "/phone.png",
                                    alt: "HomeGuru Mobile App"
                                })
                            })
                        })
                    })
                })]
            })
        }), e.jsx("style", {
            children: `
        @keyframes hg-shimmer {
          0% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .hero-devices { gap: 20px; }
        .hero-phone { flex: 0 0 160px; }
        @media (max-width: 768px) {
          .hero-devices { gap: 14px !important; }
          .hero-phone { flex: 0 0 100px !important; display: none !important; }
        }
      `
        })]
    })
}
export {
    $ as
    default
};