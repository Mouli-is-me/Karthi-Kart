import React from "react";
import { Link, useLocation } from "react-router-dom";
import { PlusCircle, Store, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";

const Navbar = () => {
  const { pathname } = useLocation();

  return (
    <nav className="border-b border-border bg-muted/40">
      <div className="flex w-full items-center justify-between px-4 py-2 sm:px-8">
        <div className="flex items-center gap-2">
          <Button
            render={<Link to="/" />}
            nativeButton={false}
            variant={pathname === "/" ? "secondary" : "ghost"}
            size="sm"
            className="gap-1.5"
          >
            <Store className="h-4 w-4" />
            All Products
          </Button>
          <Button
            render={<Link to="/add-product" />}
            nativeButton={false}
            variant={pathname === "/add-product" ? "secondary" : "ghost"}
            size="sm"
            className="gap-1.5"
          >
            <PlusCircle className="h-4 w-4" />
            Add Product
          </Button>
        </div>

        <div className="hidden items-center gap-1.5 text-xs text-muted-foreground sm:flex">
          <Sparkles className="h-3.5 w-3.5 text-primary" />
          <span>Free shipping on orders over ₹999</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
