import { useEffect, useState } from "react";
import { sanityClient } from "@/lib/sanity";
import { SanityProduct } from "@/lib/sanityTypes";
import { ProductCard } from "@/components/ProductCard";
import { Skeleton } from "@/components/ui/skeleton";
import { Package } from "lucide-react";

export default function Catalogo() {
  const [products, setProducts] = useState<SanityProduct[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const query = `*[_type == "product"]{ _id, name, description, image, stock, colors, category }`;
        const data = await sanityClient.fetch(query);
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("No se pudieron cargar los productos. Si ves un error de CORS, debés agregar tu dominio en Sanity: sanity.io/manage → proyecto hwujeebe → API → CORS Origins.");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl animate-in fade-in duration-500">
      <div className="mb-10 text-center space-y-4">
        <h1 className="text-4xl md:text-5xl font-bold text-primary tracking-tight">Catálogo</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
          Descubre nuestra selección de productos importados de alta calidad.
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="flex flex-col space-y-3">
              <Skeleton className="h-[250px] w-full rounded-xl" />
              <div className="space-y-2">
                <Skeleton className="h-4 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
              </div>
              <Skeleton className="h-10 w-full mt-4" />
            </div>
          ))}
        </div>
      ) : error ? (
        <div className="text-center py-20 bg-destructive/5 rounded-xl border border-destructive/20">
          <p className="text-destructive font-medium">{error}</p>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-32 flex flex-col items-center bg-muted/30 rounded-2xl border border-border/50">
          <Package className="h-16 w-16 text-muted-foreground/50 mb-4" />
          <h2 className="text-2xl font-semibold text-foreground mb-2">No hay productos</h2>
          <p className="text-muted-foreground">Actualmente no tenemos productos en el catálogo.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product._id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}