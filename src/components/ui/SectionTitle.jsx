import { motion } from "framer-motion";

const SectionTitle = ({ title, subtitle }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
      className="text-center mb-16"
    >
      <p className="text-cyan-400 uppercase tracking-[4px] text-sm font-semibold">
        {subtitle}
      </p>

      <h2 className="text-4xl md:text-5xl font-bold mt-3">
        {title}
      </h2>

      <div className="w-24 h-1 bg-blue-500 mx-auto rounded-full mt-5"></div>
    </motion.div>
  );
};

export default SectionTitle;