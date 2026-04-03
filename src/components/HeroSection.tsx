import { motion } from "framer-motion";

const tags = ["SkullMC Owner", "Velocity Pro", "Skript Expert", "Plugin Dev", "Server Master"];

const HeroSection = () => (
  <section id="home" className="relative min-h-screen flex flex-col items-center justify-center text-center px-4">
    {/* Radial glow */}
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
      <div className="w-[600px] h-[600px] rounded-full bg-primary/5 blur-[120px]" />
    </div>

    <motion.p
      initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
      className="font-mono-custom text-sm tracking-epic uppercase text-primary text-glow mb-6"
    >
      ✦ Minecraft Developer ✦
    </motion.p>

    <motion.h1
      initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
      className="font-display text-4xl md:text-7xl font-bold tracking-wide-custom"
    >
      <span className="text-foreground">Draco</span>
      <span className="text-primary text-glow">Flames</span>
    </motion.h1>

    <motion.p
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
      className="font-display text-lg md:text-xl tracking-epic uppercase text-muted-foreground mt-4"
    >
      Owner & Server Master
    </motion.p>

    <motion.p
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
      className="font-mono-custom text-sm text-muted-foreground mt-6"
    >
      Developer &nbsp;•&nbsp; Configurator &nbsp;•&nbsp; Skript Master &nbsp;•&nbsp; Plugin Expert
    </motion.p>

    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.9 }}
      className="flex flex-wrap justify-center gap-3 mt-8"
    >
      {tags.map((t) => (
        <span key={t} className="font-mono-custom text-xs tracking-wide-custom border border-primary/40 text-primary px-4 py-1.5 rounded-full">
          {t}
        </span>
      ))}
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.1 }}
      className="flex gap-4 mt-10"
    >
      <a href="#servers" className="font-mono-custom text-sm tracking-epic uppercase bg-primary text-primary-foreground px-8 py-3 rounded-full box-glow hover:box-glow-strong transition-shadow duration-300">
        View Work
      </a>
      <a href="#contact" className="font-mono-custom text-sm tracking-epic uppercase border border-primary/40 text-primary px-8 py-3 rounded-full hover:bg-primary/10 transition-colors duration-300">
        Contact
      </a>
    </motion.div>

    <motion.div
      animate={{ y: [0, 8, 0] }}
      transition={{ repeat: Infinity, duration: 2 }}
      className="absolute bottom-10 text-primary text-2xl"
    >
      ▾
    </motion.div>
  </section>
);

export default HeroSection;
