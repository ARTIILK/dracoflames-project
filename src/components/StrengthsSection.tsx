import { motion } from "framer-motion";

const strengths = [
  { emoji: "⚡", title: "Fast Deployment", desc: "Rapid server setup and configuration. From zero to fully functional network in minimal time." },
  { emoji: "🔧", title: "Technical Precision", desc: "Every plugin configured with precision — no conflicts, no bugs, only smooth gameplay." },
  { emoji: "🌿", title: "Creative Systems", desc: "Custom Skript-powered mechanics that make your server unique and memorable for players." },
  { emoji: "🛡️", title: "Network Security", desc: "Velocity proxy setup, anti-bot measures, permission hardening and exploit prevention." },
  { emoji: "📊", title: "Economy Design", desc: "Balanced economy systems using Vault + ShopGUI+ + custom shops that keep players engaged." },
  { emoji: "🎯", title: "Player Experience", desc: "Hologram displays, NPC interactions and GUI menus that create a polished, immersive feel." },
];

const achievements = [
  "Owned and operated SkullMC network",
  "Configured 5+ major Minecraft servers",
  "Mastered Velocity proxy network architecture",
  "Expert in LuckPerms multi-server permission trees",
  "Built custom Skript systems from scratch",
  "Deployed ZNPC+ & Citizens for interactive NPCs",
  "Designed complex ShopGUI+ economy stores",
  "Implemented FancyHolograms & dynamic displays",
];

const StrengthsSection = () => (
  <section className="py-24 px-4 max-w-6xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
      <p className="font-mono-custom text-sm tracking-epic text-primary text-glow mb-2">✦ Core Strengths ✦</p>
      <h2 className="font-display text-4xl md:text-5xl font-bold">What I Bring</h2>
    </motion.div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
      {strengths.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="bg-card border border-border rounded-xl p-6 hover:border-primary/40 transition-colors duration-300"
        >
          <div className="text-3xl mb-3">{s.emoji}</div>
          <h3 className="font-display text-lg font-semibold text-primary mb-2">{s.title}</h3>
          <p className="text-muted-foreground text-sm leading-relaxed">{s.desc}</p>
        </motion.div>
      ))}
    </div>

    {/* Achievements */}
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mt-24 mb-12">
      <p className="font-mono-custom text-sm tracking-epic text-primary text-glow mb-2">✦ Achievements ✦</p>
    </motion.div>
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="bg-card border border-border rounded-2xl p-8 max-w-3xl mx-auto"
    >
      <div className="space-y-3">
        {achievements.map((a) => (
          <div key={a} className="flex items-start gap-3">
            <span className="text-primary mt-0.5">✔</span>
            <p className="text-muted-foreground text-sm">{a}</p>
          </div>
        ))}
      </div>
    </motion.div>
  </section>
);

export default StrengthsSection;
