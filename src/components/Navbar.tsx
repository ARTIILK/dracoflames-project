const navItems = ["Home", "About", "Servers", "Skills", "Contact"];

const Navbar = () => (
  <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
    <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
      <a href="#home" className="flex items-center gap-2 font-display text-xl tracking-wide-custom text-primary text-glow">
        🔥 <span>DracoFlames</span>
      </a>
      <div className="hidden md:flex items-center gap-8">
        {navItems.map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className="font-mono-custom text-sm tracking-epic uppercase text-muted-foreground hover:text-primary transition-colors duration-300"
          >
            {item}
          </a>
        ))}
      </div>
    </div>
  </nav>
);

export default Navbar;
