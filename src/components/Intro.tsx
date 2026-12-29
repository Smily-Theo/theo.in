"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const LETTERS = "THEO A".split("");
type Phase = "dot" | "stretch" | "letters";

/*
 * Entry sequence (2.5s total, once per session):
 * 1. a dot pulses in the centre
 * 2. it stretches into a line
 * 3. the line breaks into letters that fly in and assemble "THEO A"
 * The hero renders underneath at all times, so content is never blocked.
 */
export default function Intro() {
  const [show, setShow] = useState(false);
  const [phase, setPhase] = useState<Phase>("dot");

  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem("intro-seen") === "1";
    } catch {}
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (seen || reduce) return;

    setShow(true);
    const timers = [
      setTimeout(() => setPhase("stretch"), 900),
      setTimeout(() => setPhase("letters"), 1500),
      setTimeout(() => finish(), 2500),
    ];
    return () => timers.forEach(clearTimeout);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function finish() {
    setShow(false);
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {}
  }

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          key="intro"
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
          className="fixed inset-0 z-[60] flex items-center justify-center bg-[var(--bg)]"
          aria-hidden="true"
        >
          {phase === "dot" && (
            <motion.span
              className="block rounded-full bg-[var(--accent)]"
              style={{ width: 12, height: 12 }}
              animate={{ scale: [1, 2.2, 1], opacity: [0.5, 1, 0.5], boxShadow: [
                "0 0 0px var(--accent)", "0 0 28px var(--accent)", "0 0 0px var(--accent)"
              ] }}
              transition={{ duration: 0.9, ease: "easeInOut" }}
            />
          )}

          {phase === "stretch" && (
            <motion.span
              className="block bg-[var(--accent)]"
              initial={{ width: 12, height: 12, borderRadius: 999 }}
              animate={{ width: 420, height: 2, borderRadius: 2 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          )}

          {phase === "letters" && (
            <div className="flex font-display text-6xl font-light text-[var(--heading)] md:text-[9rem]">
              {LETTERS.map((letter, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, rotate: -90, y: 60 }}
                  animate={{ opacity: 1, rotate: 0, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.55, ease: "easeOut" }}
                  className="inline-block"
                >
                  {letter === " " ? "\u00A0" : letter}
                </motion.span>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={finish}
            className="fixed bottom-6 right-6 font-mono text-xs uppercase tracking-[0.2em] text-[var(--muted)] underline-offset-4 hover:text-[var(--text)] hover:underline"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
