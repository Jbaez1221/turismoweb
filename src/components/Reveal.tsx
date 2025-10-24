import { PropsWithChildren } from "react";
import { motion } from "framer-motion";

type RevealProps = {
  y?: number;
  delay?: number;
  once?: boolean;
};

export default function Reveal({
  children,
  y = 24,
  delay = 0,
  once = true,
}: PropsWithChildren<RevealProps>) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </motion.div>
  );
}
