import { motion } from "motion/react";

export function LoadingScreen() {
  return (
    <motion.div
      key="loader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.6, ease: "easeInOut" }}
      className="fixed inset-0 z-[99999] bg-[#0F0F0F] flex flex-col items-center justify-center"
    >
      {/* Subtle background glow */}
      <div
        className="absolute w-[300px] h-[300px] rounded-full pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, rgba(255,46,46,0.08) 0%, transparent 70%)",
        }}
      />

      {/* Logo */}
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <h1 className="text-5xl sm:text-7xl font-black tracking-tighter text-white select-none">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-block text-[#FF2E2E]"
          >
            A
          </motion.span>
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.35 }}
            className="inline-block"
          >
            darsh
          </motion.span>
          <motion.span
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, delay: 0.6, ease: "backOut" }}
            className="inline-block text-[#FFD400]"
          >
            .
          </motion.span>
        </h1>

        {/* Animated progress bar */}
        <div className="mt-6 w-40 sm:w-56 h-[2px] bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 2.6, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="h-full origin-left bg-gradient-to-r from-[#FF2E2E] to-[#FFD400]"
          />
        </div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-4 text-xs sm:text-sm tracking-[0.3em] uppercase text-gray-500"
        >
          Web Developer
        </motion.p>
      </motion.div>
    </motion.div>
  );
}
