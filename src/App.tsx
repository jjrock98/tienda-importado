import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import { CartProvider } from "@/context/CartContext";
import { Navbar } from "@/components/Navbar";
import { FloatingCart } from "@/components/FloatingCart";
import Catalogo from "@/pages/Catalogo";
import Carrito from "@/pages/Carrito";
import Contactos from "@/pages/Contactos";

const queryClient = new QueryClient();

function Router() {
  return (
    <main className="flex-1 flex flex-col w-full min-h-[calc(100vh-4rem)]">
      <Switch>
        <Route path="/" component={Catalogo} />
        <Route path="/carrito" component={Carrito} />
        <Route path="/contactos" component={Contactos} />
        <Route component={NotFound} />
      </Switch>
    </main>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CartProvider>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <div className="min-h-screen flex flex-col bg-background font-sans text-foreground selection:bg-primary/20">
              <Navbar />
              <Router />
              <FloatingCart />
            </div>
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </CartProvider>
    </QueryClientProvider>
  );
}

export default App;