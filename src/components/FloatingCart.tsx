import { useCart } from "@/context/CartContext";
import { Link } from "wouter";
import { ShoppingCart } from "lucide-react";

export function FloatingCart() {
  const { totalItems } = useCart();

  if (totalItems === 0) return null;

  return (
    <Link href="/carrito" className="fixed bottom-6 right-6 z-50 group">
      <div 
        className="flex items-center justify-center w-16 h-16 bg-primary text-primary-foreground rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative cursor-pointer"
        data-testid="floating-cart"
      >
        <ShoppingCart className="w-7 h-7" />
        <div className="absolute -top-2 -right-2 w-7 h-7 bg-accent text-primary font-bold text-sm rounded-full flex items-center justify-center shadow-md border-2 border-background">
          {totalItems}
        </div>
      </div>
    </Link>
  );
}