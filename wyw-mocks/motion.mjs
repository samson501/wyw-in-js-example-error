// Build-time stub for `motion/react`, used ONLY while wyw-in-js (Linaria) evaluates `styled(...)`
// calls to extract their CSS. It is wired up via `importOverrides` in next.config.ts. The real
// `motion` library is still bundled and runs in the browser - this stub never ships to runtime.
//
// Why a stub is needed: real motion components are objects keyed with Symbol(motionComponentSymbol),
// which wyw-in-js cannot serialize across its evaluation worker. The Proxy below returns plain,
// serializable placeholders instead.
//
// Why this tiny stub is enough, and why it's effectively zero-maintenance:
//   * The only part of `motion/react` that reaches CSS extraction is `motion` itself, used as
//     `styled(motion.div)`, `motion(Component)`, or `motion.create(Component)`. The Proxy handles
//     ALL of those generically, so new tags/components never require changes here.
//   * Every other export (AnimatePresence, MotionConfig, the hooks, the types, anything added
//     later) is only used at runtime and gets tree-shaken out of the evaluated code, so it never
//     needs to exist in this mock.
//
// If a build ever fails with `does not provide an export named "X"`, it means X somehow reached
// evaluation (e.g. used directly inside a styled() definition). The fix is one line:
//   export const X = () => null
//
// NB: this must be a real ES module with static exports, wyw links named imports statically, so a
// Proxy over the whole module namespace cannot satisfy `import { X } from "motion/react"`.

const identity = value => value

export const motion = new Proxy(
  function motion(Component) {
    return Component
  },
  {
    // motion.div -> "div" (any unknown string key), motion.create -> identity passthrough
    get: (target, key) => (key === "create" ? identity : key in target ? target[key] : key),
    // motion(Component) -> Component
    apply: (_target, _thisArg, args) => args[0],
  }
)

export default motion
