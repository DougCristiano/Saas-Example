"use client";

import { motion } from "framer-motion";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { useState } from "react";

import { SidebarNav } from "@/components/dashboard/sidebar-nav";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function CollapsibleSidebar() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <motion.aside
      animate={{ width: collapsed ? 72 : 240 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="hidden shrink-0 flex-col border-r bg-card md:flex"
    >
      <div
        className={cn(
          "flex h-16 items-center px-4",
          collapsed ? "justify-center" : "justify-between"
        )}
      >
        {!collapsed && <span className="text-lg font-semibold">Analytics</span>}
        <Button
          variant="ghost"
          size="icon"
          aria-label={collapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
          onClick={() => setCollapsed((prev) => !prev)}
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </Button>
      </div>
      <div className={cn(collapsed && "[&_span]:sr-only")}>
        <SidebarNav />
      </div>
    </motion.aside>
  );
}
