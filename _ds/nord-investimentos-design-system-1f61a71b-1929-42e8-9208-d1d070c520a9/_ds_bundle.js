/* @ds-bundle: {"format":4,"namespace":"NordInvestimentosDesignSystem_1f61a7","components":[{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Button","sourcePath":"components/core/Button.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"Tag","sourcePath":"components/core/Tag.jsx"},{"name":"Callout","sourcePath":"components/feedback/Callout.jsx"},{"name":"StatCard","sourcePath":"components/feedback/StatCard.jsx"},{"name":"Checkbox","sourcePath":"components/forms/Checkbox.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"Radio","sourcePath":"components/forms/Radio.jsx"},{"name":"Select","sourcePath":"components/forms/Select.jsx"},{"name":"Switch","sourcePath":"components/forms/Switch.jsx"},{"name":"Accordion","sourcePath":"components/navigation/Accordion.jsx"},{"name":"Tabs","sourcePath":"components/navigation/Tabs.jsx"}],"sourceHashes":{"components/core/Badge.jsx":"a021cf863e04","components/core/Button.jsx":"b005c705056c","components/core/Card.jsx":"569d7bc647d0","components/core/Tag.jsx":"114dd9860264","components/feedback/Callout.jsx":"83f6b7318015","components/feedback/StatCard.jsx":"86b18d1389d9","components/forms/Checkbox.jsx":"339490d015fa","components/forms/Input.jsx":"5def0c9b34c1","components/forms/Radio.jsx":"c1dc80e9a974","components/forms/Select.jsx":"1399d5e3d750","components/forms/Switch.jsx":"9772df4b7e08","components/navigation/Accordion.jsx":"d5d1afc43296","components/navigation/Tabs.jsx":"df626bc765ae","ui_kits/site/App.jsx":"3f831bbc7f3a","ui_kits/site/Home.jsx":"aa55f2cbf403","ui_kits/site/Plans.jsx":"ee61acda846e","ui_kits/site/Research.jsx":"fab7c67102f5"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.NordInvestimentosDesignSystem_1f61a7 = window.NordInvestimentosDesignSystem_1f61a7 || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/core/Badge.jsx
try { (() => {
const tones = {
  neutral: {
    background: "var(--gray-100)",
    color: "var(--text-body)"
  },
  brand: {
    background: "var(--blue-900)",
    color: "#fff"
  },
  accent: {
    background: "var(--cyan-100)",
    color: "var(--blue-900)"
  },
  success: {
    background: "#e4f5ec",
    color: "var(--success-500)"
  },
  warning: {
    background: "#fbf1de",
    color: "#8a6412"
  },
  danger: {
    background: "#fbe9e9",
    color: "var(--danger-500)"
  }
};
function Badge({
  children,
  tone = "neutral"
}) {
  const t = tones[tone] || tones.neutral;
  return /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "var(--text-xs)",
      padding: "4px 12px",
      borderRadius: "var(--radius-pill)",
      display: "inline-block",
      letterSpacing: "0.01em",
      ...t
    }
  }, children);
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Button.jsx
try { (() => {
const sizes = {
  sm: {
    padding: "8px 16px",
    fontSize: "var(--text-sm)"
  },
  md: {
    padding: "11px 22px",
    fontSize: "var(--text-base)"
  },
  lg: {
    padding: "14px 28px",
    fontSize: "var(--text-lg)"
  }
};
const variants = {
  primary: {
    background: "var(--brand-primary)",
    color: "#fff",
    border: "none"
  },
  accent: {
    background: "var(--brand-accent-strong)",
    color: "var(--blue-950)",
    border: "none"
  },
  secondary: {
    background: "transparent",
    color: "var(--brand-primary)",
    border: "1px solid var(--border-strong)"
  },
  ghost: {
    background: "transparent",
    color: "var(--brand-primary)",
    border: "none"
  }
};
function Button({
  children,
  variant = "primary",
  size = "md",
  disabled = false,
  onClick
}) {
  const v = variants[variant] || variants.primary;
  const s = sizes[size] || sizes.md;
  return /*#__PURE__*/React.createElement("button", {
    onClick: disabled ? undefined : onClick,
    disabled: disabled,
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      borderRadius: "var(--radius-pill)",
      cursor: disabled ? "not-allowed" : "pointer",
      opacity: disabled ? 0.45 : 1,
      transition: "filter var(--duration-fast) var(--ease-standard), transform var(--duration-fast) var(--ease-standard)",
      ...v,
      ...s
    },
    onMouseDown: e => {
      if (!disabled) e.currentTarget.style.transform = "scale(0.97)";
    },
    onMouseUp: e => {
      e.currentTarget.style.transform = "scale(1)";
    },
    onMouseEnter: e => {
      if (!disabled) e.currentTarget.style.filter = "brightness(1.08)";
    },
    onMouseLeave: e => {
      e.currentTarget.style.filter = "none";
      e.currentTarget.style.transform = "scale(1)";
    }
  }, children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Button.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function Card({
  children,
  elevated = false,
  padding = "var(--space-5)"
}) {
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      borderRadius: "var(--radius-lg)",
      border: elevated ? "none" : "1px solid var(--border-subtle)",
      boxShadow: elevated ? "var(--shadow-md)" : "none",
      padding
    }
  }, children);
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/Tag.jsx
try { (() => {
function Tag({
  children,
  onRemove
}) {
  return /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "6px",
      fontFamily: "var(--font-body)",
      fontSize: "var(--text-sm)",
      fontWeight: 500,
      color: "var(--text-body)",
      background: "var(--gray-100)",
      borderRadius: "var(--radius-pill)",
      padding: "5px 10px 5px 14px"
    }
  }, children, onRemove && /*#__PURE__*/React.createElement("span", {
    onClick: onRemove,
    style: {
      cursor: "pointer",
      color: "var(--text-muted)",
      fontWeight: 700
    }
  }, "\xD7"));
}
Object.assign(__ds_scope, { Tag });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Tag.jsx", error: String((e && e.message) || e) }); }

// components/feedback/Callout.jsx
try { (() => {
const tones = {
  info: {
    background: "var(--cyan-100)",
    border: "var(--cyan-300)",
    color: "var(--blue-900)"
  },
  success: {
    background: "#e4f5ec",
    border: "#bfe6d3",
    color: "#166943"
  },
  warning: {
    background: "#fbf1de",
    border: "#f0dcab",
    color: "#8a6412"
  },
  danger: {
    background: "#fbe9e9",
    border: "#f0c2c2",
    color: "#a02f2f"
  }
};
function Callout({
  children,
  tone = "info",
  title
}) {
  const t = tones[tone] || tones.info;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: t.background,
      border: `1px solid ${t.border}`,
      borderRadius: "var(--radius-md)",
      padding: "16px 18px",
      fontFamily: "var(--font-body)"
    }
  }, title && /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      color: t.color,
      marginBottom: "4px"
    }
  }, title), /*#__PURE__*/React.createElement("div", {
    style: {
      color: t.color,
      fontSize: "var(--text-sm)",
      lineHeight: "var(--leading-normal)"
    }
  }, children));
}
Object.assign(__ds_scope, { Callout });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/Callout.jsx", error: String((e && e.message) || e) }); }

// components/feedback/StatCard.jsx
try { (() => {
function StatCard({
  label,
  value,
  delta,
  deltaTone = "success"
}) {
  const deltaColor = deltaTone === "success" ? "var(--success-500)" : deltaTone === "danger" ? "var(--danger-500)" : "var(--text-muted)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-card)",
      border: "1px solid var(--border-subtle)",
      borderRadius: "var(--radius-lg)",
      padding: "var(--space-5)",
      fontFamily: "var(--font-body)",
      minWidth: "160px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      color: "var(--text-muted)",
      fontWeight: 500
    }
  }, label), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontSize: "var(--text-3xl)",
      fontWeight: 800,
      color: "var(--text-heading)",
      marginTop: "6px"
    }
  }, value), delta && /*#__PURE__*/React.createElement("div", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: deltaColor,
      marginTop: "4px"
    }
  }, delta));
}
Object.assign(__ds_scope, { StatCard });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/feedback/StatCard.jsx", error: String((e && e.message) || e) }); }

// components/forms/Checkbox.jsx
try { (() => {
function Checkbox({
  label,
  checked,
  onChange
}) {
  const [on, setOn] = React.useState(!!checked);
  const toggle = () => {
    const v = !on;
    setOn(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("label", {
    onClick: toggle,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      fontFamily: "var(--font-body)",
      fontSize: "var(--text-base)",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: "var(--radius-sm)",
      border: `1.5px solid ${on ? "var(--brand-primary)" : "var(--border-strong)"}`,
      background: on ? "var(--brand-primary)" : "transparent",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      transition: "background var(--duration-fast) var(--ease-standard)"
    }
  }, on && /*#__PURE__*/React.createElement("svg", {
    width: "12",
    height: "10",
    viewBox: "0 0 12 10"
  }, /*#__PURE__*/React.createElement("path", {
    d: "M1 5L4.5 8.5L11 1",
    stroke: "white",
    strokeWidth: "2",
    fill: "none",
    strokeLinecap: "round",
    strokeLinejoin: "round"
  }))), label);
}
Object.assign(__ds_scope, { Checkbox });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Checkbox.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function Input({
  label,
  placeholder,
  type = "text",
  disabled = false,
  error
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      fontFamily: "var(--font-body)",
      width: "100%"
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, label), /*#__PURE__*/React.createElement("input", {
    type: type,
    placeholder: placeholder,
    disabled: disabled,
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--text-base)",
      padding: "11px 14px",
      borderRadius: "var(--radius-md)",
      border: `1px solid ${error ? "var(--danger-500)" : "var(--border-subtle)"}`,
      outline: "none",
      background: disabled ? "var(--surface-sunken)" : "var(--white)",
      color: "var(--text-body)"
    },
    onFocus: e => e.target.style.borderColor = "var(--focus-ring)",
    onBlur: e => e.target.style.borderColor = error ? "var(--danger-500)" : "var(--border-subtle)"
  }), error && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-xs)",
      color: "var(--danger-500)"
    }
  }, error));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/forms/Radio.jsx
try { (() => {
function Radio({
  label,
  checked,
  onChange
}) {
  return /*#__PURE__*/React.createElement("label", {
    onClick: () => onChange && onChange(),
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      fontFamily: "var(--font-body)",
      fontSize: "var(--text-base)",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 20,
      height: 20,
      borderRadius: "50%",
      border: `1.5px solid ${checked ? "var(--brand-primary)" : "var(--border-strong)"}`,
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    }
  }, checked && /*#__PURE__*/React.createElement("span", {
    style: {
      width: 10,
      height: 10,
      borderRadius: "50%",
      background: "var(--brand-primary)"
    }
  })), label);
}
Object.assign(__ds_scope, { Radio });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Radio.jsx", error: String((e && e.message) || e) }); }

// components/forms/Select.jsx
try { (() => {
function Select({
  label,
  options = [],
  disabled = false
}) {
  return /*#__PURE__*/React.createElement("label", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      fontFamily: "var(--font-body)",
      width: "100%"
    }
  }, label && /*#__PURE__*/React.createElement("span", {
    style: {
      fontSize: "var(--text-sm)",
      fontWeight: 600,
      color: "var(--text-heading)"
    }
  }, label), /*#__PURE__*/React.createElement("select", {
    disabled: disabled,
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "var(--text-base)",
      padding: "11px 14px",
      borderRadius: "var(--radius-md)",
      border: "1px solid var(--border-subtle)",
      background: disabled ? "var(--surface-sunken)" : "var(--white)",
      color: "var(--text-body)"
    }
  }, options.map(o => /*#__PURE__*/React.createElement("option", {
    key: o
  }, o))));
}
Object.assign(__ds_scope, { Select });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Select.jsx", error: String((e && e.message) || e) }); }

// components/forms/Switch.jsx
try { (() => {
function Switch({
  checked,
  onChange,
  label
}) {
  const [on, setOn] = React.useState(!!checked);
  const toggle = () => {
    const v = !on;
    setOn(v);
    onChange && onChange(v);
  };
  return /*#__PURE__*/React.createElement("label", {
    onClick: toggle,
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "10px",
      cursor: "pointer",
      fontFamily: "var(--font-body)",
      fontSize: "var(--text-base)",
      color: "var(--text-body)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      width: 40,
      height: 24,
      borderRadius: "var(--radius-pill)",
      background: on ? "var(--brand-primary)" : "var(--gray-200)",
      position: "relative",
      transition: "background var(--duration-normal) var(--ease-standard)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 3,
      left: on ? 19 : 3,
      width: 18,
      height: 18,
      borderRadius: "50%",
      background: "#fff",
      boxShadow: "var(--shadow-sm)",
      transition: "left var(--duration-normal) var(--ease-standard)"
    }
  })), label);
}
Object.assign(__ds_scope, { Switch });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Switch.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Accordion.jsx
try { (() => {
function Accordion({
  items = []
}) {
  const [openIdx, setOpenIdx] = React.useState(0);
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      display: "flex",
      flexDirection: "column",
      gap: "8px"
    }
  }, items.map((it, i) => {
    const open = openIdx === i;
    return /*#__PURE__*/React.createElement("div", {
      key: i,
      style: {
        border: "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
        overflow: "hidden"
      }
    }, /*#__PURE__*/React.createElement("div", {
      onClick: () => setOpenIdx(open ? -1 : i),
      style: {
        padding: "14px 18px",
        display: "flex",
        justifyContent: "space-between",
        cursor: "pointer",
        fontFamily: "var(--font-display)",
        fontWeight: 700,
        color: "var(--text-heading)"
      }
    }, it.title, /*#__PURE__*/React.createElement("span", {
      style: {
        color: "var(--text-muted)",
        transform: open ? "rotate(180deg)" : "none",
        transition: "transform var(--duration-normal) var(--ease-standard)"
      }
    }, "\u25BE")), open && /*#__PURE__*/React.createElement("div", {
      style: {
        padding: "0 18px 16px",
        color: "var(--text-body)",
        fontSize: "var(--text-sm)",
        lineHeight: "var(--leading-normal)"
      }
    }, it.content));
  }));
}
Object.assign(__ds_scope, { Accordion });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Accordion.jsx", error: String((e && e.message) || e) }); }

// components/navigation/Tabs.jsx
try { (() => {
function Tabs({
  tabs = [],
  active,
  onChange
}) {
  const [sel, setSel] = React.useState(active || tabs[0]);
  const pick = t => {
    setSel(t);
    onChange && onChange(t);
  };
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "var(--space-6)",
      borderBottom: "1px solid var(--border-subtle)",
      fontFamily: "var(--font-display)"
    }
  }, tabs.map(t => /*#__PURE__*/React.createElement("div", {
    key: t,
    onClick: () => pick(t),
    style: {
      paddingBottom: "12px",
      cursor: "pointer",
      fontWeight: 700,
      fontSize: "var(--text-base)",
      color: sel === t ? "var(--brand-primary)" : "var(--text-muted)",
      borderBottom: sel === t ? "2px solid var(--brand-primary)" : "2px solid transparent",
      transition: "color var(--duration-fast) var(--ease-standard)"
    }
  }, t)));
}
Object.assign(__ds_scope, { Tabs });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/navigation/Tabs.jsx", error: String((e && e.message) || e) }); }

// ui_kits/site/App.jsx
try { (() => {
function NavBar({
  page,
  setPage
}) {
  const {
    Button
  } = window.NordInvestimentosDesignSystem_1f61a7;
  const linkStyle = p => ({
    cursor: "pointer",
    fontWeight: 600,
    color: page === p ? "var(--brand-primary)" : "var(--text-body)",
    fontFamily: "var(--font-body)"
  });
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "18px 48px",
      borderBottom: "1px solid var(--border-subtle)"
    }
  }, /*#__PURE__*/React.createElement("img", {
    src: "../../assets/logos/nord-logo-horizontal.png",
    style: {
      height: 32,
      cursor: "pointer"
    },
    onClick: () => setPage("home")
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 32
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: linkStyle("home"),
    onClick: () => setPage("home")
  }, "In\xEDcio"), /*#__PURE__*/React.createElement("span", {
    style: linkStyle("research"),
    onClick: () => setPage("research")
  }, "Research"), /*#__PURE__*/React.createElement("span", {
    style: linkStyle("plans"),
    onClick: () => setPage("plans")
  }, "Planos")), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm"
  }, "Assinar agora"));
}
function App() {
  const [page, setPage] = React.useState("home");
  const Page = page === "home" ? window.HomePage : page === "research" ? window.ResearchPage : window.PlansPage;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      background: "var(--surface-page)",
      minHeight: "100vh"
    }
  }, /*#__PURE__*/React.createElement(NavBar, {
    page: page,
    setPage: setPage
  }), /*#__PURE__*/React.createElement(Page, {
    setPage: setPage
  }));
}
ReactDOM.createRoot(document.getElementById("root")).render(/*#__PURE__*/React.createElement(App, null));
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/site/App.jsx", error: String((e && e.message) || e) }); }

// ui_kits/site/Home.jsx
try { (() => {
function HomePage({
  setPage
}) {
  const {
    Button,
    Badge,
    Card,
    StatCard,
    Callout
  } = window.NordInvestimentosDesignSystem_1f61a7;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      backgroundImage: "url(../../assets/backgrounds/mesh-gradient-light.png)",
      backgroundSize: "cover",
      padding: "96px 48px",
      textAlign: "center"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "brand"
  }, "Research \xB7 Wealth \xB7 Planejamento"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--text-5xl)",
      color: "var(--text-heading)",
      marginTop: 20,
      maxWidth: 760,
      marginLeft: "auto",
      marginRight: "auto",
      lineHeight: "var(--leading-tight)"
    }
  }, "organiza\xE7\xE3o financeira come\xE7a no marco zero"), /*#__PURE__*/React.createElement("div", {
    style: {
      color: "var(--text-muted)",
      fontSize: "var(--text-lg)",
      marginTop: 16,
      maxWidth: 560,
      marginLeft: "auto",
      marginRight: "auto"
    }
  }, "Research independente, gest\xE3o de patrim\xF4nio e planejamento financeiro em um s\xF3 lugar."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 12,
      justifyContent: "center",
      marginTop: 32
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: () => setPage("plans")
  }, "Ver planos"), /*#__PURE__*/React.createElement(Button, {
    variant: "secondary",
    size: "lg",
    onClick: () => setPage("research")
  }, "Explorar research"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: 20,
      padding: "56px 48px",
      justifyContent: "center"
    }
  }, /*#__PURE__*/React.createElement(StatCard, {
    label: "Assinantes ativos",
    value: "1,2M+"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Relat\xF3rios publicados",
    value: "4.800+"
  }), /*#__PURE__*/React.createElement(StatCard, {
    label: "Anos de research",
    value: "12"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0,1fr))",
      gap: 20,
      padding: "0 48px 72px",
      maxWidth: 1200,
      marginLeft: "auto",
      marginRight: "auto"
    }
  }, /*#__PURE__*/React.createElement(Card, {
    elevated: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--text-xl)",
      color: "var(--text-heading)"
    }
  }, "Research"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-body)",
      fontSize: "var(--text-sm)",
      marginTop: 8
    }
  }, "An\xE1lises independentes sobre a\xE7\xF5es, fundos imobili\xE1rios e renda fixa.")), /*#__PURE__*/React.createElement(Card, {
    elevated: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--text-xl)",
      color: "var(--text-heading)"
    }
  }, "Wealth"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-body)",
      fontSize: "var(--text-sm)",
      marginTop: 8
    }
  }, "Gest\xE3o de patrim\xF4nio para clientes que buscam consultoria dedicada.")), /*#__PURE__*/React.createElement(Card, {
    elevated: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--text-xl)",
      color: "var(--text-heading)"
    }
  }, "Planejamento"), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-body)",
      fontSize: "var(--text-sm)",
      marginTop: 8
    }
  }, "Planejamento financeiro pessoal e corretagem de seguros."))), /*#__PURE__*/React.createElement(Callout, {
    tone: "info",
    title: "Sobre esta recria\xE7\xE3o"
  }, "Tela ilustrativa, sem base em uma tela real do produto Nord \u2014 nenhum c\xF3digo ou Figma do site/app foi fornecido."));
}
window.HomePage = HomePage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/site/Home.jsx", error: String((e && e.message) || e) }); }

// ui_kits/site/Plans.jsx
try { (() => {
function PlansPage() {
  const {
    Card,
    Button,
    Badge,
    Accordion
  } = window.NordInvestimentosDesignSystem_1f61a7;
  const plans = [{
    name: "Research",
    price: "R$ 47/mês",
    desc: "Relatórios de ações, FIIs e renda fixa."
  }, {
    name: "Wealth",
    price: "sob consulta",
    desc: "Gestão de patrimônio com consultor dedicado.",
    highlight: true
  }, {
    name: "Planejamento",
    price: "R$ 97/mês",
    desc: "Planejamento financeiro pessoal e seguros."
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "48px",
      maxWidth: 1100,
      marginLeft: "auto",
      marginRight: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--text-3xl)",
      color: "var(--text-heading)",
      textAlign: "center"
    }
  }, "planos"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, minmax(0,1fr))",
      gap: 20,
      marginTop: 32
    }
  }, plans.map((p, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    elevated: p.highlight,
    padding: "28px"
  }, p.highlight && /*#__PURE__*/React.createElement(Badge, {
    tone: "accent"
  }, "Mais popular"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--text-xl)",
      color: "var(--text-heading)",
      marginTop: p.highlight ? 10 : 0
    }
  }, p.name), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "var(--text-2xl)",
      color: "var(--brand-primary)",
      marginTop: 8
    }
  }, p.price), /*#__PURE__*/React.createElement("p", {
    style: {
      color: "var(--text-body)",
      fontSize: "var(--text-sm)",
      marginTop: 8
    }
  }, p.desc), /*#__PURE__*/React.createElement(Button, {
    variant: p.highlight ? "primary" : "secondary",
    size: "md"
  }, "Assinar")))), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 48
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "var(--text-xl)",
      color: "var(--text-heading)",
      marginBottom: 16
    }
  }, "Perguntas frequentes"), /*#__PURE__*/React.createElement(Accordion, {
    items: [{
      title: "Posso cancelar quando quiser?",
      content: "Sim, sem multa, a qualquer momento."
    }, {
      title: "Os planos podem ser combinados?",
      content: "Sim, você pode assinar Research e Planejamento juntos."
    }]
  })));
}
window.PlansPage = PlansPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/site/Plans.jsx", error: String((e && e.message) || e) }); }

// ui_kits/site/Research.jsx
try { (() => {
function ResearchPage() {
  const {
    Tabs,
    Tag,
    Badge,
    Card
  } = window.NordInvestimentosDesignSystem_1f61a7;
  const [tab, setTab] = React.useState("Ações");
  const reports = [{
    title: "3 ações para ficar de olho neste trimestre",
    cat: "Ações",
    tag: "Gratuito"
  }, {
    title: "FIIs de papel: vale a pena entrar agora?",
    cat: "FIIs",
    tag: "Assinante"
  }, {
    title: "Como funciona a curva de juros e por que ela importa",
    cat: "Renda Fixa",
    tag: "Assinante"
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "40px 48px",
      maxWidth: 1100,
      marginLeft: "auto",
      marginRight: "auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      fontSize: "var(--text-3xl)",
      color: "var(--text-heading)"
    }
  }, "research"), /*#__PURE__*/React.createElement("div", {
    style: {
      marginTop: 20
    }
  }, /*#__PURE__*/React.createElement(Tabs, {
    tabs: ["Ações", "FIIs", "Renda Fixa"],
    active: tab,
    onChange: setTab
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: 14,
      marginTop: 24
    }
  }, reports.map((r, i) => /*#__PURE__*/React.createElement(Card, {
    key: i
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "flex-start"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement(Tag, null, r.cat), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 700,
      fontSize: "var(--text-lg)",
      color: "var(--text-heading)",
      marginTop: 10
    }
  }, r.title)), /*#__PURE__*/React.createElement(Badge, {
    tone: r.tag === "Gratuito" ? "success" : "brand"
  }, r.tag))))));
}
window.ResearchPage = ResearchPage;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/site/Research.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.Tag = __ds_scope.Tag;

__ds_ns.Callout = __ds_scope.Callout;

__ds_ns.StatCard = __ds_scope.StatCard;

__ds_ns.Checkbox = __ds_scope.Checkbox;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.Radio = __ds_scope.Radio;

__ds_ns.Select = __ds_scope.Select;

__ds_ns.Switch = __ds_scope.Switch;

__ds_ns.Accordion = __ds_scope.Accordion;

__ds_ns.Tabs = __ds_scope.Tabs;

})();
