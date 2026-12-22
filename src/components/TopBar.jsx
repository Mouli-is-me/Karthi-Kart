import React, { useState } from "react";
import { Link } from "react-router-dom";
import { MapPin, Moon, Sun, ShoppingBag, User } from "lucide-react";
import logo from "../assets/logo.png";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Separator } from "@/components/ui/separator";

const TopBar = () => {
  const [dark, setDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    setDark((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/85 backdrop-blur-md">
      <div className="flex w-full items-center justify-between px-4 py-3 sm:px-8">
        <Link to="/" className="flex items-center gap-3">
          <img
            src={logo}
            alt="Karthi Kart"
            className="h-10 w-10 rounded-lg border border-border object-cover shadow-xs"
          />
          <div>
            <span className="font-serif text-xl font-bold tracking-tight text-foreground">
              Karthi Kart
            </span>
            <p className="text-[11px] text-muted-foreground">
              Curated Essentials
            </p>
          </div>
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <Badge
            variant="secondary"
            className="hidden items-center gap-1.5 px-3 py-1 text-xs sm:inline-flex"
          >
            <MapPin className="h-3.5 w-3.5" />
            Deliver to India
          </Badge>

          <Button
            variant="ghost"
            size="icon"
            onClick={toggleTheme}
            aria-label="Toggle theme"
          >
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>

          <Button variant="outline" size="sm" className="gap-1.5">
            <User className="h-4 w-4" />
            <span className="hidden sm:inline">Login</span>
          </Button>

          <Sheet>
            <SheetTrigger
              render={<Button size="sm" className="gap-1.5" />}
            >
              <ShoppingBag className="h-4 w-4" />
              <span>Cart</span>
            </SheetTrigger>
            <SheetContent>
              <SheetHeader>
                <SheetTitle className="font-serif">Your Cart</SheetTitle>
              </SheetHeader>
              <Separator className="my-4" />
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <ShoppingBag className="mb-3 h-10 w-10 text-muted-foreground" />
                <p className="text-sm font-medium text-foreground">
                  Your cart is empty
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Add items from the catalog to get started.
                </p>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
