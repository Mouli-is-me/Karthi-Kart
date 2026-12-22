import React from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const SearchBar = () => {
  return (
    <div className="border-b border-border bg-background/60 py-3">
      <div className="flex w-full items-center gap-2 px-4 sm:px-8">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search products, categories, or brands..."
            className="pl-9 bg-card"
          />
        </div>
        <Button type="button">Search</Button>
      </div>
    </div>
  );
};

export default SearchBar;
