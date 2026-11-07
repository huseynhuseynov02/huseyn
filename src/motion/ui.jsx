import { useEffect, useLayoutEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

export const MOTION_EASE = [0.22, 1, 0.36, 1];
export const SPRING_NAV = { type: "spring", stiffness: 380, damping: 30 };
export const SPRING_SOFT = { type: "spring", stiffness: 260, damping: 24 };

const EMAIL = "huseynhuseynov.contact@gmail.com";

export function LayoutPing() {
  useLayoutEffect(() => {
    window.dispatchEvent(new Event("portfolio:layout"));
  });
  return null;
}

export function Enter({ children, className, delay = 0, tag = "div" }) {
  const reduce = useReducedMotion();
  const Comp = motion[tag];
  return (
    <Comp
      className={className}
      initial={reduce ? false : { opacity: 0, y: 14, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "none" }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.55, ease: MOTION_EASE, delay }}
    >
      {children}
    </Comp>
  );
}

export function CopyEmail({ className = "copy-email", style, ...rest }) {
  const [copied, setCopied] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!copied) return undefined;
    const timer = window.setTimeout(() => setCopied(false), 1600);
    return () => window.clearTimeout(timer);
  }, [copied]);

  const onClick = async () => {
    const write = async () => {
      if (!navigator.clipboard?.writeText) throw new Error("clipboard");
      await navigator.clipboard.writeText(EMAIL);
    };
    try {
      await Promise.race([
        write(),
        new Promise((_, reject) => window.setTimeout(() => reject(new Error("timeout")), 400)),
      ]);
    } catch {
      const area = document.createElement("textarea");
      area.value = EMAIL;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.left = "-999px";
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
  };

  return (
    <button type="button" className={className} style={style} onClick={onClick} {...rest}>
      <span className="copy-address">{EMAIL}</span>
      <AnimatePresence mode="wait" initial={false}>
        <motion.span
          key={copied ? "copied" : "copy"}
          className="copy-state"
          initial={reduce ? false : { opacity: 0, scale: 0.6, filter: "blur(4px)" }}
          animate={{ opacity: 1, scale: 1, filter: "none" }}
          exit={reduce ? undefined : { opacity: 0, scale: 0.6, filter: "blur(4px)" }}
          transition={{ duration: 0.28, ease: MOTION_EASE }}
        >
          {copied ? "Copied" : "Copy"}
        </motion.span>
      </AnimatePresence>
    </button>
  );
}
