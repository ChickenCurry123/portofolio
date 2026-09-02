"use client";
import { motion } from "framer-motion";
import { useTransition } from "./TransitionProvider";

export default function PageReveal({ children, className }) {
  const { phase, revealDuration, ease } = useTransition();
  const revealed = phase === "reveal" || phase === "idle";

  return (
    <motion.div
      initial={{ y: 60 }}
      animate={{ y: revealed ? 0 : 60 }}
      transition={{ duration: revealDuration, ease }}
      className={className}
    >
      {children}
    </motion.div>
  );
}