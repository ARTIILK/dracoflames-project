import { motion } from "framer-motion";

const skills = [
  { emoji: "📜", title: "Skript Mastery", items: ["Skript", "FancyHolograms", "SkQuery", "skRayFall", "Custom Scripts", "TuSKe"] },
  { emoji: "🧍", title: "NPC & Display", items: ["Citizens", "ZNPC+", "FancyHolograms", "HolographicDisplays", "DecentHolograms"] },
  { emoji: "💰", title: "Economy & Shop", items: ["Vault", "ShopGUI+", "EconomyShopGUI", "CMI Economy", "EssentialsX Economy"] },
  { emoji: "🌍", title: "World & Protection", items: ["WorldGuard", "WorldEdit", "FastAsyncWorldEdit", "CoreProtect", "GriefPrevention"] },
  { emoji: "🔑", title: "Permissions & Ranks", items: ["LuckPerms", "PermissionsEx", "GroupManager", "PrefixedChat", "TAB"] },
  { emoji: "🌐", title: "Network & Proxy", items: ["Velocity", "BungeeCord", "Waterfall", "ViaVersion", "RedisBungee"] },
  { emoji: "⚙️", title: "Server Essentials", items: ["EssentialsX", "CMI", "LiteBans", "AdvancedBan", "ClearLag", "PlaceholderAPI"] },
  { emoji: "🎛️", title: "GUI & Interface", items: ["DeluxeMenus", "ChestCommands", "InventoryPages", "SmartInvs", "NBTAPI"] },
];

const skriptTags = ["Custom Minigames", "Economy Scripts", "GUI Systems", "Anti-Cheat", "Auto-Broadcasts", "Event Systems", "Player Data", "Crate Systems"];

const SkillsSection = () => (
  <section id="skills" className="py-24 px-4 max-w-6xl mx-auto">
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
      <p className="font-mono-custom text-sm tracking-epic text-primary text-glow mb-2">✦ Technical Skills ✦</p>
      <h2 className="font-display text-4xl md:text-5xl font-bold">Plugin Expertise</h2>
      <p className="text-muted-foreground mt-3">Mastery across every corner of the Minecraft ecosystem</p>
    </motion.div>

    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
      {skills.map((s, i) => (
        <motion.div
          key={s.title}
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          transition={{ delay: i * 0.06 }}
          className="bg-card border border-border rounded-xl p-5 hover:border-primary/40 transition-colors duration-300"
        >
          <div className="text-3xl mb-2">{s.emoji}</div>
          <h3 className="font-display text-base font-semibold text-primary mb-3">{s.title}</h3>
          <div className="flex flex-wrap gap-1.5">
            {s.items.map((item) => (
              <span key={item} className="font-mono-custom text-[10px] bg-secondary text-secondary-foreground px-2 py-0.5 rounded-md">{item}</span>
            ))}
          </div>
        </motion.div>
      ))}
    </div>

    {/* Skript Master */}
    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="mt-8 bg-card border border-primary/30 rounded-2xl p-8 box-glow"
    >
      <div className="text-4xl mb-3">📜</div>
      <h3 className="font-display text-2xl font-bold text-primary mb-3">Skript Master</h3>
      <p className="text-muted-foreground text-sm leading-relaxed mb-4">
        Deep expertise in Skript — the Minecraft scripting language. Creating custom game mechanics, automated systems, mini-game logic, admin tools, anti-cheat scripts, and complex GUI interactions entirely through Skript.
      </p>
      <div className="flex flex-wrap gap-2">
        {skriptTags.map((t) => (
          <span key={t} className="font-mono-custom text-xs border border-primary/30 text-primary px-3 py-1 rounded-full">{t}</span>
        ))}
      </div>
    </motion.div>
  </section>
);

export default SkillsSection;
