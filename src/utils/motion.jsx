/**
 * Lightweight, dependency-free stand-in for the small slice of framer-motion
 * used by the home page components (motion.*, AnimatePresence, useInView).
 *
 * Motion elements are rendered as plain DOM elements. Entrance animations run
 * as CSS transitions triggered by an IntersectionObserver, looping keyframe
 * animations run as generated CSS @keyframes rules, and whileHover / whileTap
 * interactions run as generated :hover / :active rules. The JSX of the
 * consuming components stays untouched, so the rendered markup and design
 * remain identical.
 */
import React, { createContext, useContext, useEffect, useRef, useState } from "react";

/* Runtime module (not a fast-refresh component surface): exports the motion
 * proxy, AnimatePresence and useInView on purpose.
 */
/* eslint-disable react-refresh/only-export-components */

/* ------------------------------------------------------------------ */
/* Dynamic stylesheet                                                  */
/* ------------------------------------------------------------------ */

let sheet = null;
const ruleCache = new Set();

function ensureSheet() {
  if (typeof document === "undefined") return null;
  if (sheet) return sheet;

  const tag = document.createElement("style");
  tag.setAttribute("data-fmless", "");
  document.head.appendChild(tag);
  sheet = tag.sheet;
  return sheet;
}

function insertRule(rule) {
  const target = ensureSheet();
  if (!target || ruleCache.has(rule)) return;

  ruleCache.add(rule);

  try {
    target.insertRule(rule, target.cssRules.length);
  } catch {
    /* Ignore unsupported rules instead of crashing the render. */
  }
}

function hash(text) {
  let value = 5381;
  for (let index = 0; index < text.length; index += 1) {
    value = ((value << 5) + value + text.charCodeAt(index)) >>> 0;
  }
  return value.toString(36);
}

/* ------------------------------------------------------------------ */
/* Value helpers                                                       */
/* ------------------------------------------------------------------ */

const NEUTRAL = {
  x: 0,
  y: 0,
  scale: 1,
  rotate: 0,
  scaleX: 1,
  scaleY: 1,
  opacity: 1,
};

function px(value) {
  return typeof value === "number" ? `${value}px` : value;
}

function kebab(key) {
  return key.replace(/[A-Z]/g, (character) => `-${character.toLowerCase()}`);
}

function easeCss(ease) {
  if (Array.isArray(ease)) return `cubic-bezier(${ease.join(", ")})`;
  if (ease === "linear") return "linear";
  if (ease === "easeOut") return "ease-out";
  if (ease === "easeIn") return "ease-in";
  if (ease === "easeInOut" || ease === "ease") return "ease-in-out";
  return "cubic-bezier(0.22, 1, 0.36, 1)";
}

function transformCss(vals) {
  const parts = [];

  if ("x" in vals || "y" in vals) {
    parts.push(`translate(${px(vals.x ?? 0)}, ${px(vals.y ?? 0)})`);
  }
  if ("rotate" in vals) {
    parts.push(
      `rotate(${typeof vals.rotate === "number" ? `${vals.rotate}deg` : vals.rotate})`,
    );
  }
  if ("scale" in vals) parts.push(`scale(${vals.scale})`);
  if ("scaleX" in vals) parts.push(`scaleX(${vals.scaleX})`);
  if ("scaleY" in vals) parts.push(`scaleY(${vals.scaleY})`);

  return parts.length ? parts.join(" ") : null;
}

function styleFromVals(vals) {
  const style = {};
  if (!vals) return style;

  const transform = transformCss(vals);
  if (transform) style.transform = transform;

  for (const key of ["opacity", "width", "height", "backgroundColor", "color"]) {
    const value = vals[key];
    if (value === undefined || value === null || value === "") continue;
    style[key] = key === "opacity" || key === "backgroundColor" || key === "color"
      ? value
      : px(value);
  }

  return style;
}

/** Final resting values, neutralising any key that only the initial state set. */
function mergedVals(initialVals, targetVals) {
  const merged = {};

  if (initialVals) {
    for (const key of Object.keys(initialVals)) {
      merged[key] = key in NEUTRAL ? NEUTRAL[key] : "";
    }
  }

  if (targetVals) Object.assign(merged, targetVals);

  return merged;
}

function transitionCss(transition, staggerDelay = 0) {
  const { duration = 0.5, delay = 0 } = transition || {};
  const durationMs = `${Math.round(duration * 1000)}ms`;
  const delayMs = `${Math.round((delay + staggerDelay) * 1000)}ms`;
  const easing = easeCss(transition?.ease);

  return [
    "transform",
    "translate",
    "rotate",
    "scale",
    "opacity",
    "width",
    "height",
    "background-color",
    "color",
    "border-color",
    "filter",
  ]
    .map((property) => `${property} ${durationMs} ${easing} ${delayMs}`)
    .join(", ");
}

/* ------------------------------------------------------------------ */
/* Keyframe animation classes                                          */
/* ------------------------------------------------------------------ */

function buildFrames(initialVals, targetVals) {
  const keys = Object.keys(targetVals);
  const arrayKeys = keys.filter((key) => Array.isArray(targetVals[key]));
  const constantVals = {};
  for (const key of keys) {
    if (!Array.isArray(targetVals[key])) constantVals[key] = targetVals[key];
  }

  if (!arrayKeys.length) {
    // Single-value loop target (e.g. rotate: 360 with repeat: Infinity).
    const start = {};
    for (const key of keys) {
      start[key] =
        initialVals && key in initialVals
          ? initialVals[key]
          : key in NEUTRAL
            ? NEUTRAL[key]
            : undefined;
    }
    return { frames: [start, { ...targetVals }], constantVals };
  }

  const frameCount = Math.max(...arrayKeys.map((key) => targetVals[key].length));

  const frames = Array.from({ length: frameCount }, (_, frameIndex) => {
    const vals = { ...NEUTRAL };
    for (const key of arrayKeys) {
      const values = targetVals[key];
      vals[key] = values[Math.min(frameIndex, values.length - 1)];
    }
    return vals;
  });

  return { frames, constantVals };
}

function keyframesFor(frames) {
  const steps = frames
    .map((vals, index) => {
      const percentage =
        frames.length > 1
          ? `${Math.round((index / (frames.length - 1)) * 100)}%`
          : "0%";

      const declarations = [];
      const transform = transformCss(vals);
      if (transform) declarations.push(`transform: ${transform}`);
      if ("opacity" in vals && vals.opacity !== undefined) {
        declarations.push(`opacity: ${vals.opacity}`);
      }
      if (vals.width !== undefined && vals.width !== "") {
        declarations.push(`width: ${px(vals.width)}`);
      }
      if (vals.height !== undefined && vals.height !== "") {
        declarations.push(`height: ${px(vals.height)}`);
      }
      if (vals.backgroundColor) {
        declarations.push(`background-color: ${vals.backgroundColor}`);
      }

      return `${percentage} { ${declarations.join("; ")}; }`;
    })
    .join(" ");

  const name = `fmk-${hash(steps)}`;
  insertRule(`@keyframes ${name} { ${steps} }`);
  return name;
}

function animationClass(name, transition) {
  const { duration = 0.5, delay = 0 } = transition || {};
  const repeat = transition?.repeat === Infinity
    ? "infinite"
    : String(transition?.repeat ?? 1);

  const shorthand = `${name} ${duration}s ${easeCss(transition?.ease)} ${delay}s ${repeat}`;
  const className = `fma-${hash(shorthand)}`;

  insertRule(`.${className} { animation: ${shorthand}; will-change: transform, opacity; }`);
  return className;
}

function interactionClass(kind, vals) {
  const style = styleFromVals(vals);
  const declarations = Object.entries(style)
    .map(([key, value]) => `${kebab(key)}: ${value}`)
    .join("; ");

  if (!declarations) return null;

  const className = `fm${kind}-${hash(declarations)}`;

  if (kind === "hover") {
    insertRule(`.${className}:hover, .group:hover .${className} { ${declarations}; }`);
  } else {
    insertRule(`.${className}:active { ${declarations}; }`);
  }

  return className;
}

/* ------------------------------------------------------------------ */
/* In-view detection                                                   */
/* ------------------------------------------------------------------ */

function useFmInView(ref, { once = false, amount, margin } = {}) {
  const [inView, setInView] = useState(
    () => typeof IntersectionObserver === "undefined",
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return undefined;

    const threshold = typeof amount === "number"
      ? Math.min(Math.max(amount, 0), 1)
      : 0.25;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setInView(entry.isIntersecting);
        if (entry.isIntersecting && once) observer.disconnect();
      },
      {
        threshold,
        rootMargin: typeof margin === "string" ? margin : "0px",
      },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [ref, once, amount, margin]);

  return inView;
}

export function useInView(ref, options) {
  return useFmInView(ref, {
    once: options?.once ?? false,
    amount: options?.amount,
  });
}

/* ------------------------------------------------------------------ */
/* motion                                                              */
/* ------------------------------------------------------------------ */

const StaggerContext = createContext(null);
const tagComponents = new Map();

function createMotionTag(tag) {
  return React.forwardRef(function FmlessMotion(props, forwardedRef) {
    const {
      initial,
      animate,
      whileInView,
      whileHover,
      whileTap,
      variants,
      viewport,
      transition,
      exit,
      ...rest
    } = props;

    const innerRef = useRef(null);

    const setRef = (node) => {
      innerRef.current = node;
      if (typeof forwardedRef === "function") forwardedRef(node);
      else if (forwardedRef) forwardedRef.current = node;
    };

    const parentStagger = useContext(StaggerContext);

    const targetProp = animate ?? whileInView ?? null;
    const targetIsLabel = typeof targetProp === "string";
    const inheritedLabel =
      parentStagger && variants && !targetProp ? parentStagger.label : null;

    const targetLabel = targetIsLabel
      ? targetProp
      : inheritedLabel
        ? parentStagger.label
        : null;

    const targetVals = targetLabel && variants
      ? variants[targetLabel]
      : targetProp && typeof targetProp === "object"
        ? targetProp
        : null;

    const initialVals = (() => {
      if (initial === false) return null;
      if (typeof initial === "string" && variants) return variants[initial];
      if (initial && typeof initial === "object") return initial;
      if (inheritedLabel && variants) {
        return variants[parentStagger.initialLabel] || null;
      }
      return null;
    })();

    const variantTransition =
      targetVals && targetVals.transition ? targetVals.transition : {};
    const effectiveTransition = {
      ...variantTransition,
      ...(transition || {}),
    };

    const staggerChildren =
      variantTransition.staggerChildren ?? transition?.staggerChildren;

    const isStaggerContainer = Boolean(targetVals && staggerChildren);

    const usesViewport = Boolean(whileInView || targetIsLabel || inheritedLabel);
    const inView = useFmInView(innerRef, {
      once: viewport?.once ?? false,
      amount: viewport?.amount,
      margin: viewport?.margin,
    });

    let staggerDelay = 0;
    if (!isStaggerContainer && parentStagger && targetVals && variants) {
      staggerDelay = parentStagger.next() * parentStagger.stagger;
    }

    const active = usesViewport
      ? inheritedLabel
        ? parentStagger.shown
        : inView
      : true;

    const looped = Boolean(
      targetVals &&
        (Object.values(targetVals).some((value) => Array.isArray(value)) ||
          effectiveTransition.repeat === Infinity),
    );

    const classes = [];
    let motionStyle;

    if (targetVals && looped) {
      const { frames, constantVals } = buildFrames(initialVals, targetVals);
      classes.push(animationClass(keyframesFor(frames), effectiveTransition));
      motionStyle = styleFromVals(constantVals);
    } else {
      const baseStyle = styleFromVals(initialVals);
      const targetStyle = styleFromVals(mergedVals(initialVals, targetVals));

      motionStyle = active ? targetStyle : baseStyle;
      motionStyle.transition = transitionCss(effectiveTransition, staggerDelay);
    }

    const hoverClass =
      whileHover && typeof whileHover === "object"
        ? interactionClass("hover", whileHover)
        : null;
    const tapClass =
      whileTap && typeof whileTap === "object"
        ? interactionClass("tap", whileTap)
        : null;

    const className = [
      rest.className,
      ...classes,
      hoverClass,
      tapClass,
    ]
      .filter(Boolean)
      .join(" ");

    void exit;

    const element = React.createElement(tag, {
      ...rest,
      ref: setRef,
      className: className || undefined,
      style: { ...(rest.style || {}), ...motionStyle },
    });

    if (isStaggerContainer) {
      let staggerCursor = 0;

      return React.createElement(
        StaggerContext.Provider,
        {
          value: {
            stagger: staggerChildren ?? 0,
            shown: active,
            label: targetLabel || "show",
            initialLabel: typeof initial === "string" ? initial : "hidden",
            next: () => staggerCursor++,
          },
        },
        element,
      );
    }

    return element;
  });
}

export const motion = new Proxy(
  {},
  {
    get(_target, tag) {
      if (typeof tag !== "string") return undefined;
      if (!tagComponents.has(tag)) {
        tagComponents.set(tag, createMotionTag(tag));
      }
      return tagComponents.get(tag);
    },
  },
);

export const AnimatePresence = ({ children }) => children ?? null;
