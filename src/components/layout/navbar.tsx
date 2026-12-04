"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import { NAV_ITEMS } from "@/data/navigation";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { ThemeToggle } from "./theme-toggle";

export function Navbar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const navItems = NAV_ITEMS;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!isHome) { setActive(""); return; }
    const ids = navItems.map((n) => n.href.replace("/#", ""));
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    if (!els.length) return;
    const obs = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible?.target.id) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-20% 0px -55% 0px", threshold: [0.15, 0.35, 0.6] }
    );
    els.forEach((el) => obs.observe(el));
    const onScroll = () => { if (window.scrollY < 80) setActive(""); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { obs.disconnect(); window.removeEventListener("scroll", onScroll); };
  }, [isHome, navItems]);

  const scrollToHash = (hash: string) => {
    const id = hash.replace("#", "");
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const onNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (!href.startsWith("/#")) return;
    const hash = href.replace("/", "");
    if (isHome) {
      e.preventDefault();
      setMobileOpen(false);
      window.history.pushState(null, "", href);
      setActive(hash);
      window.setTimeout(() => scrollToHash(hash), 120);
    } else {
      setMobileOpen(false);
    }
  };

  const isActive = (item: (typeof NAV_ITEMS)[number]) => {
    if (isHome) return active === item.href.replace("/", "");
    return !!item.activePaths?.includes(pathname);
  };

  return (
    <motion.header initial={false} animate={undefined} className={cn("fixed inset-x-0 top-0 z-50 transition-all duration-300", scrolled ? "py-2 sm:py-3" : "py-3 sm:py-5")}>
      <div className="container-site">
        <nav aria-label="Main navigation" className={cn("flex items-center justify-between rounded-2xl border px-3 sm:px-6 transition-all duration-300", scrolled ? "h-16 border-border/70 bg-background/80 shadow-lg shadow-black/5 backdrop-blur-xl" : "h-16 border-transparent bg-transparent")}>
          <Link href="/" onClick={(e) => { if (isHome) { e.preventDefault(); window.history.pushState(null, "", "/"); window.scrollTo({ top: 0, behavior: "smooth" }); setActive(""); } }} className="logo-glow inline-flex items-center rounded-lg bg-white p-1 shrink-0">
            <Image src="/logo.png" alt="DAAFK Ventures" width={180} height={48} priority className="h-9 w-auto sm:h-10 lg:h-12" sizes="(max-width: 1024px) 120px, 160px" />
          </Link>

          <div className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const activeItem = isActive(item);
              return (
                <Link key={item.href} href={item.href} onClick={(e) => onNavClick(e, item.href)} className={cn("relative rounded-full px-4 py-2 text-sm font-medium transition-colors min-h-[44px] inline-flex items-center", activeItem ? "text-primary" : "text-muted-foreground hover:text-foreground hover:bg-muted")}>
                  {activeItem && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-primary/10" transition={{ type: "spring", stiffness: 380, damping: 30 }} />}
                  <span className="relative">{item.label}</span>
                </Link>
              );
            })}
          </div>

          <div className="hidden items-center gap-2 lg:flex">
            <ThemeToggle />
            <Button asChild><Link href="/#contact" onClick={(e) => onNavClick(e, "/#contact")}>Book Free Demo <ArrowUpRight className="h-4 w-4 shrink-0" width={16} height={16} aria-hidden="true" /></Link></Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <ThemeToggle />
            <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
              <SheetTrigger asChild><Button variant="outline" size="icon" aria-label="Open menu"><Menu className="h-5 w-5 shrink-0" width={20} height={20} aria-hidden="true" /></Button></SheetTrigger>
              <SheetContent className="w-full max-w-sm pb-[env(safe-area-inset-bottom)]">
                <div className="mt-10 flex h-full flex-col gap-2">
                  <SheetClose asChild><Link href="/" onClick={() => { setMobileOpen(false); if (isHome) window.scrollTo({ top: 0, behavior: "smooth" }); }} className="logo-glow mb-6 inline-flex items-center rounded-lg bg-white p-1 self-start"><Image src="/logo.png" alt="DAAFK Ventures" width={180} height={48} priority className="h-9 w-auto sm:h-10" sizes="120px" /></Link></SheetClose>
                  {navItems.map((item, i) => (
                    <SheetClose asChild key={item.href}>
                      <motion.div initial={false} animate={undefined} transition={{ delay: i * 0.04, duration: 0.35 }}>
                        <Link href={item.href} onClick={(e) => { onNavClick(e, item.href); }} className={cn("rounded-xl px-4 py-3 text-base font-medium hover:bg-muted hover:text-foreground min-h-[44px] flex items-center", isActive(item) ? "bg-primary/10 text-primary" : "text-muted-foreground")}>{item.label}</Link>
                      </motion.div>
                    </SheetClose>
                  ))}
                  <div className="mt-auto pt-6 flex flex-col gap-3">
                    <SheetClose asChild><Button asChild className="w-full"><Link href="/#contact" onClick={(e) => { onNavClick(e, "/#contact"); setMobileOpen(false); }}>Book Free Demo</Link></Button></SheetClose>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </nav>
      </div>
    </motion.header>
  );
}

