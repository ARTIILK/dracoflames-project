import { motion } from "framer-motion";

const stats = [
  { value: "5+", label: "Servers Managed" },
  { value: "50+", label: "Plugins Configured" },
  { value: "100%", label: "Skript Expertise" },
  { value: "1", label: "Network Owner" },
];

const AboutSection = () => (
  <section id="about" className="py-24 px-4 max-w-5xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
      <p className="font-mono-custom text-sm tracking-epic text-primary text-glow mb-2">✦ Profile Overview ✦</p>
      <h2 className="font-display text-4xl md:text-5xl font-bold">About Me</h2>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="bg-card border border-border rounded-2xl p-8 md:p-12"
    >
      <div className="text-5xl mb-4">🎮</div>
      <h3 className="font-display text-2xl font-semibold text-primary mb-4">Who Am I?</h3>
      <p className="text-muted-foreground leading-relaxed mb-4">
        I'm a dedicated Minecraft Server Developer and expert configurator with deep expertise in building, managing, and scaling Minecraft networks.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-4">
        As the proud Owner of SkullMC, I bring servers to life with professional plugin configurations, custom Skript systems, and robust network setups using Velocity.
      </p>
      <p className="text-muted-foreground leading-relaxed mb-6">
        My passion is crafting seamless player experiences — from fancy holograms and NPC interactions to powerful economy systems and perfectly optimized permissions.
      </p>
      <p className="font-mono-custom text-sm text-primary tracking-wide-custom">▸ OPEN TO SERIOUS SERVER PROJECTS</p>
    </motion.div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="bg-card border border-border rounded-xl p-6 text-center"
        >
          <p className="font-display text-3xl font-bold text-primary text-glow">{s.value}</p>
          <p className="font-mono-custom text-xs text-muted-foreground mt-2 tracking-wide-custom uppercase">{s.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default AboutSection;
