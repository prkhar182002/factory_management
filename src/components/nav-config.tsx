import type { ReactNode } from "react";
import {
  LayoutDashboard,
  PackagePlus,
  Boxes,
  Factory,
  Truck,
} from "lucide-react";

export type NavItem = {
  href: string;
  label: string;
  icon: ReactNode;
};

export const navItems: NavItem[] = [
  {
    href: "/dashboard",
    label: "Dashboard",
    icon: <LayoutDashboard className="h-4 w-4" aria-hidden="true" />,
  },
  {
    href: "/material",
    label: "Material Arrival",
    icon: <PackagePlus className="h-4 w-4" aria-hidden="true" />,
  },
  {
    href: "/warehouse",
    label: "Warehouse",
    icon: <Boxes className="h-4 w-4" aria-hidden="true" />,
  },
  {
    href: "/production",
    label: "Production",
    icon: <Factory className="h-4 w-4" aria-hidden="true" />,
  },
  {
    href: "/dispatch",
    label: "Dispatch",
    icon: <Truck className="h-4 w-4" aria-hidden="true" />,
  },
];

