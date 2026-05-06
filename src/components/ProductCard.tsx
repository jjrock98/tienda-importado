import { SanityProduct } from "@/lib/sanityTypes";
import { urlFor } from "@/lib/sanity";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Package } from "lucide-react";

interface ProductCardProps {
  product: SanityProduct;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAddToCart = (type: "docena" | "mediaDocena") => {
    addItem({
      productId: product._id,
      productName: product.name,
      productImage: product.image ? urlFor(product.image).width(200).url() : "",
      quantity: 1,
      type,
    });
    
    toast({
      title: "Agregado al carrito",
      description: `${product.name} (${type === "docena" ? "Docena" : "Media Docena"}) agregado.`,
      duration: 2000,
    });
  };

  const handleWhatsAppInquiry = () => {
    const text = encodeURIComponent(`Hola! Quiero consultar por un pedido anticipado del producto: ${product.name}`);
    window.open(`https://wa.me/5491164730523?text=${text}`, "_blank");
  };

  return (
    <Card className="flex flex-col h-full overflow-hidden group hover:shadow-lg transition-all duration-300 border-border/50" data-testid={`card-product-${product._id}`}>
      <div className="relative aspect-square overflow-hidden bg-muted">
        {product.image ? (
          <img
            src={urlFor(product.image).width(600).height(600).url()}
            alt={product.name}
            className="object-cover w-full h-full transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-muted-foreground">
            <Package className="h-12 w-12 opacity-20" />
          </div>
        )}
        
        {/* Colors overlay */}
        {product.colors && product.colors.length > 0 && (
          <div className="absolute top-3 left-3 flex gap-1.5 p-1.5 bg-background/80 backdrop-blur-md rounded-full shadow-sm">
            {product.colors.map((color, idx) => (
              <div
                key={idx}
                className="w-4 h-4 rounded-full border border-border shadow-inner"
                style={{ backgroundColor: color }}
                title={`Color: ${color}`}
              />
            ))}
          </div>
        )}
      </div>

      <CardContent className="flex-1 p-5">
        <h3 className="font-semibold text-lg leading-tight mb-2 line-clamp-2 text-foreground">
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="p-5 pt-0 flex flex-col gap-3">
        {product.stock > 0 && (
          <div className="w-full space-y-3">
            <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
              En stock: {product.stock}
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                className="w-full text-xs sm:text-sm hover:bg-primary hover:text-primary-foreground transition-colors"
                onClick={() => handleAddToCart("mediaDocena")}
                data-testid={`btn-add-half-${product._id}`}
              >
                Media (6)
              </Button>
              <Button
                className="w-full text-xs sm:text-sm bg-primary hover:bg-primary/90 text-primary-foreground shadow-sm transition-all"
                onClick={() => handleAddToCart("docena")}
                data-testid={`btn-add-full-${product._id}`}
              >
                Docena (12)
              </Button>
            </div>
          </div>
        )}

        {product.stock === 0 && (
          <div className="w-full py-3 text-center bg-destructive/10 rounded-md border border-destructive/20">
            <span className="text-sm font-medium text-destructive">Sin stock</span>
          </div>
        )}

        {product.stock === -1 && (
          <div className="w-full space-y-3">
            <div className="text-xs font-medium text-amber-600 uppercase tracking-wider">
              Por pedido
            </div>
            <Button
              variant="default"
              className="w-full bg-[#25D366] hover:bg-[#20bd5a] text-white border-none shadow-sm"
              onClick={handleWhatsAppInquiry}
              data-testid={`btn-whatsapp-${product._id}`}
            >
              Consultar por WhatsApp
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}