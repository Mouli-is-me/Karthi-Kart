import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Eye, Pencil, ShoppingCart, Trash2 } from "lucide-react";
import {
  Card,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { BlurFade } from "@/components/ui/blur-fade";

const ProductSection = ({ allProducts, deleteProduct, editProduct }) => {
  const navigate = useNavigate();
  const [editing, setEditing] = useState(null);

  const handleDelete = (productId) => {
    if (window.confirm("Are you sure you want to delete this product?")) {
      deleteProduct(productId);
    }
  };

  const handleSaveEdit = async (e) => {
    e.preventDefault();
    if (!editing) return;
    await editProduct(editing);
    setEditing(null);
  };

  return (
    <main className="flex w-full flex-col items-center px-4 py-8 sm:px-8">
      <div className="mb-8 flex w-full flex-col items-center justify-center gap-2 text-center">
        <h2 className="font-serif text-3xl font-semibold text-foreground">
          Featured Products
        </h2>
        <Badge variant="outline" className="font-mono text-xs">
          {allProducts.length} items
        </Badge>
      </div>

      <div className="grid w-full grid-cols-1 justify-items-center gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {allProducts.map((product, idx) => (
          <BlurFade key={product.id} delay={0.04 * idx} inView className="w-full max-w-xs">
            <Card className="group flex h-full w-full flex-col overflow-hidden border-border bg-card transition-shadow hover:shadow-md">
              <Link
                to={`/product/${product.id}`}
                className="flex aspect-square w-full items-center justify-center overflow-hidden bg-muted/40 p-4"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </Link>

              <CardContent className="flex flex-1 flex-col items-center justify-between gap-2 p-4 text-center">
                {product.offer && (
                  <Badge className="bg-primary text-primary-foreground">
                    {product.offer}% OFF
                  </Badge>
                )}

                <Link to={`/product/${product.id}`} className="w-full">
                  <h3 className="line-clamp-2 font-medium text-foreground transition-colors hover:text-primary">
                    {product.name}
                  </h3>
                </Link>

                <div className="flex items-baseline justify-center gap-2">
                  <span className="font-mono text-lg font-bold text-foreground">
                    ₹{product.price}
                  </span>
                  {product.originalPrice && (
                    <span className="font-mono text-xs text-muted-foreground line-through">
                      ₹{product.originalPrice}
                    </span>
                  )}
                </div>
              </CardContent>

              <CardFooter className="flex items-center justify-center gap-2 border-t border-border p-3">
                <Button
                  size="sm"
                  className="flex-1 gap-1.5"
                  onClick={() => navigate(`/product/${product.id}`)}
                >
                  <ShoppingCart className="h-3.5 w-3.5" />
                  View
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => setEditing({ ...product })}
                  aria-label="Edit product"
                >
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="outline"
                  onClick={() => navigate(`/product/${product.id}`)}
                  aria-label="Preview product"
                >
                  <Eye className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="destructive"
                  onClick={() => handleDelete(product.id)}
                  aria-label="Delete product"
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
          </BlurFade>
        ))}
      </div>

      <Dialog open={Boolean(editing)} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-serif">Edit Product</DialogTitle>
          </DialogHeader>
          {editing && (
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Name</label>
                <Input
                  value={editing.name || ""}
                  onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Price (₹)</label>
                <Input
                  type="number"
                  value={editing.price || ""}
                  onChange={(e) => setEditing({ ...editing, price: e.target.value })}
                  required
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Image URL</label>
                <Input
                  value={editing.image || ""}
                  onChange={(e) => setEditing({ ...editing, image: e.target.value })}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-medium text-muted-foreground">Description</label>
                <Input
                  value={editing.description || ""}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setEditing(null)}>
                  Cancel
                </Button>
                <Button type="submit">Save Changes</Button>
              </DialogFooter>
            </form>
          )}
        </DialogContent>
      </Dialog>
    </main>
  );
};

export default ProductSection;
