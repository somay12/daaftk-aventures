export type NavItem = { label: string; href: string; activePaths?: string[] };

export const NAV_ITEMS: NavItem[] = [
  { label: "About", href: "/#about", activePaths: ["/about"] },
  { label: "Services", href: "/#services", activePaths: ["/ecommerce-management", "/oms-software"] },
  { label: "Clients", href: "/#clients", activePaths: ["/clients"] },
  { label: "Contact", href: "/#contact", activePaths: ["/contact"] },
];
