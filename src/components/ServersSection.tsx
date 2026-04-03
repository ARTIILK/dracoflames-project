import { motion } from "framer-motion";

const servers = [
  { emoji: "💀", name: "SkullMC", role: "Owner & Founder", desc: "Founded and built from scratch. Full network architecture, custom Skript systems, plugin development and configuration." },
  { emoji: "⚗️", name: "Trial MC", role: "Developer & Configurator", desc: "Handled plugin configuration, Skript development, hologram setup and server optimization." },
  { emoji: "🔮", name: "Cryzn MC", role: "Server Developer", desc: "Set up Velocity proxy, economy systems, ShopGUI+, and configured LuckPerms permission trees." },
  { emoji: "🗿", name: "Totem MC", role: "Plugin Expert", desc: "Citizens NPC setup, ZNPC+, WorldGuard regions, advanced hologram displays with FancyHolograms." },
  { emoji: "👑", name: "VIP MC", role: "Technical Configurator", desc: "Full ShopGUI+ store build, Vault economy integration, rank system and player experience design." },
  { emoji: "🌐", name: "+ More Servers", role: "Various Roles", desc: "Worked on numerous additional Minecraft networks as developer, configurator and technical consultant." },
];

const ServersSection = () => (
  <section id="servers" className="py-24 px-4 max-w-6xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
      <p className="font-mono-custom text-sm tracking-epic text-primary text-glow mb-2">✦ Experience ✦</p>
      <h2 className="font-display text-4xl md:text-5xl font-bold">Servers Worked On</h2>
    </motion.div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
      {servers.map((s, i) => (
        <motion.div
          key={s.name}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: i * 0.08 }}
          className="bg-card border border-border rounded-2xl p-6 hover:border-primary/40 hover:box-glow transition-all duration-300"
        >
          <div className="text-4xl mb-3">{s.emoji}</div>
          <h3 className="font-display text-xl font-semibold text-primary">{s.name}</h3>
          <p className="font-mono-custom text-xs text-muted-foreground tracking-wide-custom uppercase mt-1">{s.role}</p>
          <p className="text-muted-foreground text-sm mt-3 leading-relaxed">{s.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ServersSection;
