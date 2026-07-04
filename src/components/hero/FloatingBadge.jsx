import { motion } from "framer-motion";

const FloatingBadge = ({
  text,
  top,
  left,
  right,
  bottom,
}) => {
  return (
    <motion.div
      animate={{
        y: [0, -12, 0],
      }}
      transition={{
        duration: 4,
        repeat: Infinity,
      }}
      style={{
        top,
        left,
        right,
        bottom,
      }}
      className="absolute bg-slate-800/80 backdrop-blur-lg border border-blue-500 rounded-full px-5 py-2 shadow-xl"
    >
      <span className="text-blue-400 font-semibold">
        {text}
      </span>
    </motion.div>
  );
};

export default FloatingBadge;