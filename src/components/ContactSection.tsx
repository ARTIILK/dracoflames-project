import { motion } from "framer-motion";

const ContactSection = () => (
  <section id="contact" className="py-24 px-4 max-w-3xl mx-auto text-center">
    <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
      <p className="font-mono-custom text-sm tracking-epic text-primary text-glow mb-2">✦ Hire & Contact ✦</p>
      <h2 className="font-display text-4xl md:text-5xl font-bold mb-8">Let's Work Together</h2>
    </motion.div>

    <motion.div
      initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className="bg-card border border-border rounded-2xl p-8 md:p-12"
    >
      <div className="text-5xl mb-6">🌿</div>
      <p className="text-muted-foreground leading-relaxed mb-6">
        Looking for a professional Minecraft developer or configurator? I'm open to serious and long-term server projects. Let's build something epic together.
      </p>
      <p className="font-mono-custom text-primary text-glow text-lg mb-2">SkullMC#0000</p>
      <p className="text-muted-foreground text-sm italic mb-8">"I am open to serious and long-term server development roles."</p>
      <a
        href="https://discord.com/"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-block font-mono-custom text-sm tracking-epic uppercase bg-primary text-primary-foreground px-8 py-3 rounded-full box-glow hover:box-glow-strong transition-shadow duration-300"
      >
        📩 Reach Out on Discord
      </a>
    </motion.div>

    <p className="text-muted-foreground/40 text-xs mt-16 font-mono-custom">© DracoFlames — All rights reserved</p>
  </section>
);

export default ContactSection;
