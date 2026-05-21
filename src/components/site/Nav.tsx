import { Search, ShoppingBag, User, Menu } from "lucide-react";
import { useEffect, useState } from "react";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "backdrop-blur-xl bg-background/75 border-b border-border/60" : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-4 lg:px-12">
        <button className="flex items-center gap-2 text-foreground/80 hover:text-foreground lg:hidden">
          <Menu className="h-5 w-5" />
        </button>

        <nav className="hidden items-center gap-9 text-[12px] uppercase tracking-[0.18em] text-foreground/75 lg:flex">
          <a href="/" className="hover:text-foreground transition">
            Shop
          </a>
          <a href="#collections" className="hover:text-foreground transition">
            Collections
          </a>
          <a href="#wholesale" className="hover:text-foreground transition">
            Wholesale
          </a>
          <a href="#gifting" className="hover:text-foreground transition">
            Gifting
          </a>
          <a href="#story" className="hover:text-foreground transition">
            Story
          </a>
        </nav>

        <a href="/" className="font-display text-[22px] leading-none tracking-tight">
          THE COCO <span className="italic text-coco">BOWLS</span>
        </a>

        <div className="flex items-center gap-5 text-foreground/80">
          <button aria-label="Search" className="hover:text-foreground transition">
            <Search className="h-[18px] w-[18px]" />
          </button>
          <button aria-label="Account" className="hidden hover:text-foreground transition lg:block">
            <User className="h-[18px] w-[18px]" />
          </button>
          <button aria-label="Cart" className="relative hover:text-foreground transition">
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="absolute -right-2 -top-2 grid h-4 w-4 place-items-center rounded-full bg-coco text-[10px] text-cream">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
