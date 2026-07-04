import { motion } from "framer-motion";

const Card = ({ children, className = "" }) => {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      transition={{ duration: 0.3 }}
      className={`
        bg-slate-900/70
        backdrop-blur-lg
        border border-slate-700
        rounded-2xl
        p-6
        shadow-lg
        hover:border-blue-500
        hover:shadow-blue-500/20
        transition-all
        duration-300
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
};

export default Card;