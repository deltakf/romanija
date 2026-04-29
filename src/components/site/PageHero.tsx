import { motion } from "framer-motion";

export function PageHero({
  label,
  title,
  subtitle,
  image,
}: {
  label: string;
  title: string;
  subtitle?: string;
  image: string;
}) {
  const easing = [0.22, 1, 0.36, 1] as const;
  return (
    <section className="relative h-[80vh] min-h-[560px] w-full overflow-hidden bg-dark text-warm-white">
      <img src={image} alt="" className="absolute inset-0 w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-dark/85 via-dark/55 to-dark/95" />
      <div className="absolute inset-0 grain" />
      <div className="relative h-full flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1.2, delay: 0.3, ease: easing }}
          className="h-px w-32 bg-gold origin-left mb-6"
        />
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="font-display italic text-gold tracking-[0.32em] uppercase text-xs mb-6"
        >
          {label}
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.95, ease: easing }}
          className="font-display text-warm-white text-5xl md:text-7xl lg:text-8xl leading-[1.05] max-w-4xl"
        >
          {title}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 1.4 }}
            className="mt-6 max-w-xl text-cream/80 text-base md:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
      </div>
    </section>
  );
}